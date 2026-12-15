export function setupRecorder(
  state,
  { $, video, status, resetResult, loadFile },
) {
  let generation = 0;
  const MAX_RECORDING_MS = 29500;
  function releaseCamera() {
    if (state.cameraStream) {
      state.cameraStream.getTracks().forEach((track) => track.stop());
      state.cameraStream = null;
    }
  }
  function setRecordingTimer() {
    const elapsed = Math.min(
      MAX_RECORDING_MS,
      Date.now() - state.recordingStartedAt,
    );
    $("#recordTimer").textContent =
      "00:" + String(Math.floor(elapsed / 1000)).padStart(2, "0");
    if (elapsed >= MAX_RECORDING_MS) stopRecording();
  }
  function leaveRecordingMode(restorePrevious) {
    generation++;
    state.busy = false;
    $("#countdown").hidden = true;
    $("#cameraPrefs").hidden = false;
    clearInterval(state.recordingTimer);
    state.recordingTimer = null;
    releaseCamera();
    video.srcObject = null;
    video.muted = false;
    video.controls = true;
    video.onloadedmetadata = null;
    video.onerror = null;
    video.onplay = resetResult;
    video.onseeking = resetResult;
    $("#recordingUi").hidden = true;
    $(".videofooter").hidden = false;
    $(".analysisbar").hidden = false;
    $(".videoPanel>.smallprint").hidden = false;
    if (restorePrevious && state.recordingHadVideo) {
      video.hidden = false;
      $("#empty").hidden = true;
      $("#videoLabel").textContent = state.recordingPreviousLabel;
      $("#analyze").disabled = state.recordingWasAnalyzeDisabled;
    } else {
      video.hidden = true;
      $("#empty").hidden = false;
      $("#videoLabel").textContent = "No video selected";
      $("#analyze").disabled = true;
    }
  }
  async function startRecording() {
    if (state.busy || state.mediaRecorder?.state === "recording") return;
    if (
      !window.isSecureContext ||
      !navigator.mediaDevices?.getUserMedia ||
      !window.MediaRecorder
    ) {
      status(
        "Camera recording is not available here. Use Upload a video instead.",
      );
      return;
    }
    state.busy = true;
    const run = ++generation;
    state.recordingHadVideo = !video.hidden && Boolean(state.url);
    state.recordingWasAnalyzeDisabled = $("#analyze").disabled;
    state.recordingPreviousLabel = $("#videoLabel").textContent;
    state.recordingDiscarded = false;
    try {
      const stream = await navigator.mediaDevices.getUserMedia({
        video: { facingMode: { ideal: $("#camera").value } },
        audio: false,
      });
      if ($("#analysis").hidden) {
        stream.getTracks().forEach((t) => t.stop());
        state.busy = false;
        return;
      }
      if (run !== generation) {
        stream.getTracks().forEach((t) => t.stop());
        return;
      }
      state.cameraStream = stream;
      resetResult();
      $("#cameraPrefs").hidden = true;
      $("#stopRecord").disabled = true;
      const types = [
        "video/webm;codecs=vp9",
        "video/webm;codecs=vp8",
        "video/webm",
        "video/mp4",
      ];
      const mimeType = types.find((type) =>
        MediaRecorder.isTypeSupported?.(type),
      );
      state.mediaRecorder = mimeType
        ? new MediaRecorder(stream, { mimeType })
        : new MediaRecorder(stream);
      state.recordingChunks = [];
      video.onloadedmetadata = null;
      video.onerror = null;
      video.onplay = null;
      video.onseeking = null;
      video.srcObject = stream;
      video.controls = false;
      video.muted = true;
      video.hidden = false;
      $("#empty").hidden = true;
      $("#recordingUi").hidden = false;
      $(".videofooter").hidden = true;
      $(".analysisbar").hidden = true;
      $(".videoPanel>.smallprint").hidden = true;
      $("#analyze").disabled = true;
      await video.play();
      const badge = $("#countdown");
      for (let n = Number($("#delay").value); n > 0; n--) {
        if (run !== generation) return;
        badge.hidden = false;
        badge.textContent = n;
        $("#recordTimer").textContent = "Starts in " + n;
        await new Promise((done) => setTimeout(done, 1000));
      }
      if (run !== generation) return;
      badge.hidden = true;
      $("#stopRecord").disabled = false;

      state.mediaRecorder.ondataavailable = (event) => {
        if (event.data?.size) state.recordingChunks.push(event.data);
      };
      state.mediaRecorder.onerror = () => {
        state.recordingDiscarded = true;
        status(
          "Recording stopped unexpectedly. Please try again or upload a video.",
        );
        if (state.mediaRecorder?.state === "recording")
          state.mediaRecorder.stop();
      };
      state.mediaRecorder.onstop = () => {
        const completedRecorder = state.mediaRecorder;
        state.mediaRecorder = null;
        const wasDiscarded = state.recordingDiscarded;
        state.recordingDiscarded = false;
        const clipType =
          completedRecorder?.mimeType ||
          state.recordingChunks[0]?.type ||
          "video/webm";
        const clip = new Blob(state.recordingChunks, { type: clipType });
        leaveRecordingMode(wasDiscarded ? recordingHadVideo : false);
        if (wasDiscarded) {
          status("Recording canceled. Your previous clip is still available.");
          return;
        }
        if (!clip.size) {
          status(
            "No video was captured. Try recording again or upload a video.",
          );
          return;
        }
        video.hidden = true;
        $("#empty").hidden = false;
        loadFile(
          clip,
          null,
          Math.min(29.99, (Date.now() - state.recordingStartedAt) / 1000),
        );
      };
      state.mediaRecorder.start(250);
      state.recordingStartedAt = Date.now();
      $("#recordTimer").textContent = "00:00";
      status(
        "Recording. Stop when you are ready; it will stop automatically before 30 seconds.",
      );
      state.recordingTimer = setInterval(setRecordingTimer, 200);
    } catch (error) {
      if (run !== generation) return;
      const hadPrevious = state.recordingHadVideo;
      leaveRecordingMode(hadPrevious);
      if (
        error?.name === "NotAllowedError" ||
        error?.name === "PermissionDeniedError"
      )
        status(
          "Camera access was not granted. You can allow it in your browser settings or upload a video instead.",
        );
      else if (
        error?.name === "NotFoundError" ||
        error?.name === "DevicesNotFoundError"
      )
        status(
          "No camera was found. Connect a camera or upload a video instead.",
        );
      else
        status(
          "Could not start camera recording. Check that your camera is available, or upload a video instead.",
        );
    }
  }
  function stopRecording() {
    if (state.mediaRecorder?.state === "recording") {
      status("Finishing your clip…");
      state.mediaRecorder.stop();
    }
  }
  function cancelRecording() {
    if (state.mediaRecorder?.state === "recording") {
      state.recordingDiscarded = true;
      state.mediaRecorder.stop();
      return;
    }
    leaveRecordingMode(state.recordingHadVideo);
    status("Recording canceled. Choose Record or Upload when you are ready.");
  }

  return { startRecording, stopRecording, cancelRecording };
}
