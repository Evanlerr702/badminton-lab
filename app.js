import { data } from "./data.js";
import { setupRecorder } from "./recorder.js";
import { setupHistory } from "./history.js";
import { setupPose } from "./pose.js";
import { setupTour } from "./tour.js";
const $ = (s) => document.querySelector(s);
// Shared session state. IndexedDB stores completed clips separately.
const state = {
  shot: "clear",
  busy: false,
  activeHistoryId: null,
  recordingChunks: [],
  recordingWasAnalyzeDisabled: true,
};
const video = $("#video"),
  canvas = $("#overlay"),
  ctx = canvas.getContext("2d");
function view(name) {
  if (name !== "history") releaseCompare();
  if (name !== "analysis") {
    video.pause();
    if (state.cameraStream) cancelRecording();
    stopScan();
  }
  $("#analysis").hidden = name !== "analysis";
  $("#library").hidden = name !== "library";
  $("#history").hidden = name !== "history";
  $("#breadcrumb").textContent =
    name === "analysis"
      ? "Video analysis"
      : name === "library"
        ? "Technique library"
        : "My history";
  document
    .querySelectorAll(".nav")
    .forEach((n) => n.classList.toggle("active", n.dataset.view === name));
  document.querySelectorAll('[data-view="analysis"]').forEach((n) => {
    if (n.tagName === "BUTTON" && !n.classList.contains("nav"))
      n.onclick = () => view("analysis");
  });
  if (name === "history") renderHistory();
  window.scrollTo({ top: 0, behavior: "smooth" });
}
document
  .querySelectorAll(".nav")
  .forEach((n) => (n.onclick = () => view(n.dataset.view)));
function selectShot(s) {
  state.shot = s;
  document
    .querySelectorAll(".shot")
    .forEach((n) => n.classList.toggle("selected", n.dataset.shot === s));
  const d = data[s];
  $("#shotTitle").textContent = d.title;
  $("#shotDesc").textContent = d.desc;
  $("#shotNumber").textContent = "0" + (Object.keys(data).indexOf(s) + 1);
  $("#tips").innerHTML = d.tips.map((t) => `<li>${t}</li>`).join("");
  $("#trajectory").setAttribute("d", d.path);
  $("#target").setAttribute("cx", d.target[0]);
  $("#target").setAttribute("cy", d.target[1]);
  resetResult();
}
document
  .querySelectorAll(".shot")
  .forEach((n) => (n.onclick = () => selectShot(n.dataset.shot)));
$("#guides").innerHTML = Object.entries(data)
  .map(
    ([s, d]) =>
      `<article class="guide"><div class="eyebrow">${s.toUpperCase()} / TECHNIQUE</div><h2>${d.title}</h2><div class="guidegrid">${d.steps.map((t, i) => `<div><b>0${i + 1} · ${["Get into position", "Prepare side-on", "Swing to contact", "Follow through and recover"][i]}</b><p>${t}</p></div>`).join("")}</div><button class="primary" data-train="${s}">Practice ${d.title}</button><details class="practice"><summary>Common mistakes &amp; practice</summary><p>${d.errors.join(" ")}</p><div class="drill">${d.drill}</div></details></article>`,
  )
  .join("");
document.querySelectorAll("[data-train]").forEach(
  (n) =>
    (n.onclick = () => {
      selectShot(n.dataset.train);
      view("analysis");
    }),
);
$("#more").onclick = () => {
  view("library");
  document
    .querySelector(`[data-train="${state.shot}"]`)
    .closest("article")
    .scrollIntoView({ behavior: "smooth", block: "center" });
};
$("#help").onclick = () => $("#helpDialog").showModal();
$(".close").onclick = $(".closeHelp").onclick = () => $("#helpDialog").close();
$("#upload").onclick = $("#replace").onclick = () => $("#file").click();
$("#record").onclick = $("#recordAgain").onclick = () => startRecording();
$("#stopRecord").onclick = () => stopRecording();
$("#cancelRecord").onclick = () => cancelRecording();
$("#stage").ondragover = (e) => e.preventDefault();
$("#stage").ondrop = (e) => {
  e.preventDefault();
  if (!state.busy) loadFile(e.dataTransfer.files[0]);
};
$("#file").onchange = (e) => loadFile(e.target.files[0]);
function status(t) {
  $("#status").textContent = t;
}
function resetResult() {
  clearDrawing();
  $("#candidate").textContent = "";
  ctx.clearRect(0, 0, canvas.width, canvas.height);
  $("#results").innerHTML =
    '<div class="resultempty">⌕</div><h3>Feedback for the frame you choose</h3><p>Pause near contact and choose Analyze this frame. MediaPipe estimates the joint positions for that moment.</p>' +
    ["Racket-arm extension", "Relative wrist height", "Shoulder tilt"]
      .map((t) => `<div class="placeholderrow">${t}<span>—</span></div>`)
      .join("");
}
function loadFile(f, historyId = null, recordedDuration = 0) {
  if (!f || state.busy) return;
  if (!f.type.startsWith("video/"))
    return status("Please choose a playable video file.");
  if (f.size > 100 * 1024 * 1024)
    return status("This video exceeds 100 MB. Trim it and try again.");
  if (state.url) URL.revokeObjectURL(state.url);
  state.url = URL.createObjectURL(f);
  state.pendingSave = null;
  state.activeHistoryId = historyId;
  const clipURL = state.url;
  const shotAtImport = state.shot;
  let historySaved = Boolean(historyId);
  video.src = state.url;
  video.hidden = false;
  $("#empty").hidden = true;
  $("#analyze").disabled = true;
  resetResult();
  video.onloadedmetadata = () => {
    const duration = Number.isFinite(video.duration)
      ? video.duration
      : recordedDuration;
    if (!duration || duration > 30) {
      status("Please use a video no longer than 30 seconds.");
      video.hidden = true;
      $("#empty").hidden = false;
      video.removeAttribute("src");
      video.load();
      return;
    }
    $("#videoLabel").textContent =
      `${duration.toFixed(1)} seconds · ${historyId ? "From history" : "Imported"}`;
    status("Use Speed to slow the clip, then pause near contact and analyze.");
    video.dataset.duration = duration;
    getModel().catch(() => {});
    $("#analyze").disabled = false;
    if (!historySaved) {
      historySaved = true;
      state.pendingSave = saveHistoryClip(f, shotAtImport, duration)
        .then((id) => {
          if (id && state.url === clipURL) state.activeHistoryId = id;
        })
        .catch(() => {});
    }
    if (!$("#speed")) {
      const label = document.createElement("label");
      label.className = "speedlabel";
      label.innerHTML =
        'Speed <select id="speed"><option value="1">1×</option><option value="0.5">0.5×</option><option value="0.25">0.25×</option></select>';
      $(".videofooter").prepend(label);
      $("#speed").onchange = (e) =>
        (video.playbackRate = Number(e.target.value));
    }
    video.playbackRate = Number($("#speed").value);
  };
  video.onerror = () => {
    status(
      "This video codec cannot be played. Convert to H.264 MP4 and try again.",
    );
    $("#analyze").disabled = true;
    video.hidden = true;
    $("#empty").hidden = false;
  };
}
video.onseeking = resetResult;
video.onplay = resetResult;
$("#hand").onchange = resetResult;

const { startRecording, stopRecording, cancelRecording } = setupRecorder(
  state,
  { $, video, status, resetResult, loadFile },
);
const {
  renderHistory,
  releaseCompare,
  saveHistoryClip,
  saveHistoryAnalysis,
  degrees,
} = setupHistory(state, { $, status, selectShot, view, loadFile, data });
const { getModel, clearDrawing, stopScan } = setupPose(state, {
  $,
  status,
  video,
  canvas,
  ctx,
  data,
  resetResult,
  degrees,
  saveHistoryAnalysis,
});
setupTour(state, { $, view });
selectShot("clear");
