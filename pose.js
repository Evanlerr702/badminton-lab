export function setupPose(
  state,
  {
    $,
    status,
    video,
    canvas,
    ctx,
    data,
    resetResult,
    degrees,
    saveHistoryAnalysis,
  },
) {
  const tasks = {};
  async function create(mode) {
    const base = "https://cdn.jsdelivr.net/npm/@mediapipe/tasks-vision@0.10.32";
    const { FilesetResolver, PoseLandmarker } = await import(
      base + "/vision_bundle.mjs"
    );
    return PoseLandmarker.createFromOptions(
      await FilesetResolver.forVisionTasks(base + "/wasm"),
      {
        baseOptions: {
          modelAssetPath:
            "https://storage.googleapis.com/mediapipe-models/pose_landmarker/pose_landmarker_full/float16/1/pose_landmarker_full.task",
        },
        runningMode: mode,
        numPoses: 2,
        minPoseDetectionConfidence: 0.6,
        minPosePresenceConfidence: 0.6,
      },
    );
  }
  function getModel(mode = "IMAGE") {
    return (tasks[mode] ??= create(mode).catch((e) => {
      delete tasks[mode];
      throw e;
    }));
  }
  function seek(v, time) {
    return new Promise((resolve, reject) => {
      if (v.currentTime === time && v.readyState >= 2 && !v.seeking)
        return resolve();
      const end = () => {
        clearTimeout(timer);
        v.removeEventListener("seeked", end);
        v.removeEventListener("error", end);
        if (v.readyState >= 2 && !v.seeking) resolve();
        else reject(Error("Seek failed"));
      };
      const timer = setTimeout(end, 4000);
      v.addEventListener("seeked", end);
      v.addEventListener("error", end);
      v.currentTime = time;
    });
  }
  // Fit normalized landmarks into an object-fit: contain video, including letterboxing.
  function fit(w, h, W, H) {
    const scale = Math.min(W / w, H / h);
    return { scale, ox: (W - w * scale) / 2, oy: (H - h * scale) / 2 };
  }
  function metrics(c, r, dir) {
    const visible = (...ids) => ids.every((i) => c[i]?.visibility >= 0.65);
    const mid = (a, b) => ({
      x: (c[a].x + c[b].x) / 2,
      y: (c[a].y + c[b].y) / 2,
    });
    const s = mid(11, 12),
      h = mid(23, 24),
      w = c[r ? 16 : 15];
    const trunk = (Math.atan2(Math.abs(s.x - h.x), h.y - s.y) * 180) / Math.PI;
    const knee = (...ids) =>
      visible(...ids) ? Math.round(180 - angle(...ids.map((i) => c[i]))) : null;
    const offset =
      dir === "unknown"
        ? null
        : Math.round(
            ((w.x - s.x) * (dir === "right" ? 1 : -1) * 100) /
              Math.max(1, Math.hypot(s.x - h.x, s.y - h.y)),
          );
    return {
      trunk: Math.round(trunk),
      leftKnee: knee(23, 25, 27),
      rightKnee: knee(24, 26, 28),
      offset,
    };
  }
  function extraFeedback(m, key, bent, low) {
    const tip = data[key],
      cue = low ? tip.errors[0] : bent ? tip.errors[1] : tip.tips[2];
    return (
      '<div class="measure">Torso from vertical · ' +
      m.trunk +
      "°<br>Knee bend L / R · " +
      degrees(m.leftKnee) +
      " / " +
      degrees(m.rightKnee) +
      "<br>Wrist vs. shoulder midpoint · " +
      (m.offset == null
        ? "Choose facing direction for a side view"
        : Math.abs(m.offset) +
          "% of torso length " +
          (m.offset < 0 ? "behind" : m.offset > 0 ? "ahead" : "(aligned)")) +
      "</div><p>Wrist position is a side-view estimate. It cannot locate racket contact.</p><h3>" +
      tip.title +
      " practice</h3><p>" +
      cue +
      '</p><div class="drill">' +
      tip.drill +
      "</div>"
    );
  }
  let drawing = null,
    scanStop = false;
  function redraw() {
    if (!drawing || video.hidden || !canvas.clientWidth) return;
    const { frame, coords, p, required } = drawing;
    const rect = canvas.getBoundingClientRect();
    canvas.width = rect.width * devicePixelRatio;
    canvas.height = rect.height * devicePixelRatio;
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    const { scale, ox, oy } = fit(
      frame.width,
      frame.height,
      canvas.width,
      canvas.height,
    );
    const pt = (i) => [ox + coords[i].x * scale, oy + coords[i].y * scale];
    ctx.strokeStyle = "#d9f58c";
    ctx.lineWidth = 3 * devicePixelRatio;
    for (const [a, b] of [
      [11, 12],
      [11, 13],
      [13, 15],
      [12, 14],
      [14, 16],
      [11, 23],
      [12, 24],
      [23, 24],
      [23, 25],
      [25, 27],
      [24, 26],
      [26, 28],
    ]) {
      if ((p[a].visibility ?? 0) < 0.65 || (p[b].visibility ?? 0) < 0.65)
        continue;
      ctx.beginPath();
      ctx.moveTo(...pt(a));
      ctx.lineTo(...pt(b));
      ctx.stroke();
    }
    for (const i of required) {
      ctx.beginPath();
      ctx.arc(...pt(i), 4 * devicePixelRatio, 0, 7);
      ctx.fillStyle = "#e5ffad";
      ctx.fill();
    }
  }
  new ResizeObserver(redraw).observe(video);
  async function scan() {
    if (state.busy) {
      scanStop = true;
      return;
    }
    if (
      video.hidden ||
      video.srcObject ||
      !Number.isFinite(Number(video.dataset.duration)) ||
      $("#analyze").disabled
    )
      return;
    state.busy = true;
    scanStop = false;
    video.pause();
    resetResult();
    const hand = $("#hand").value,
      key = state.shot,
      btn = $("#smart"),
      prior = video.currentTime;
    btn.textContent = "Cancel scan";
    $("#analyze").disabled = true;
    video.controls = false;
    let best = null,
      task;
    try {
      status("Preparing video analysis…");
      task = await getModel("VIDEO");
      for (let i = 0; i < Math.ceil(Number(video.dataset.duration) * 10); i++) {
        if (
          scanStop ||
          key !== state.shot ||
          hand !== $("#hand").value ||
          $("#analysis").hidden
        )
          break;
        const t = i / 10;
        await seek(video, t);
        const poses = task.detectForVideo(video, i * 100).landmarks;
        if (i % 4 === 0) {
          status(
            "Scanning " +
              t.toFixed(1) +
              " / " +
              Number(video.dataset.duration).toFixed(1) +
              " s",
          );
          await new Promise((done) => setTimeout(done, 0));
        }
        if (poses.length !== 1) continue;
        const p = poses[0],
          right = hand === "right",
          w = p[right ? 16 : 15],
          s = p[right ? 12 : 11];
        if (
          [11, 12, 23, 24, right ? 14 : 13, right ? 16 : 15].some(
            (j) => !(p[j].visibility >= 0.65),
          )
        )
          continue;
        if (w.y >= 0 && w.y < s.y - 0.04 && (!best || w.y < best.y))
          best = { y: w.y, t };
      }
      if (
        scanStop ||
        key !== state.shot ||
        hand !== $("#hand").value ||
        $("#analysis").hidden
      ) {
        await seek(video, prior);
        status("Scan canceled.");
        return;
      }
      await seek(video, best?.t ?? prior);
      if (!best) {
        status(
          "No clear overhead reach found. Crop to one player or choose a frame manually.",
        );
        return;
      }
    } catch {
      status("Scan unavailable. Try manual frame analysis.");
      return;
    } finally {
      delete tasks.VIDEO;
      task?.close();
      state.busy = false;
      video.controls = true;
      btn.textContent = "Find peak reach";
      $("#analyze").disabled = false;
    }
    $("#candidate").textContent =
      "Suggested reach at " +
      best.t.toFixed(1) +
      " s · Highest visible racket wrist. Verify contact in slow motion.";
    $("#analyze").click();
  }
  $("#smart").onclick = () => {
    if (video.hidden || video.srcObject) {
      status("Record or upload a clip first.");
      return;
    }
    return scan();
  };
  $("#facing").onchange = resetResult;

  function angle(a, b, c) {
    let u = [a.x - b.x, a.y - b.y],
      v = [c.x - b.x, c.y - b.y];
    return (
      (Math.acos(
        Math.max(
          -1,
          Math.min(
            1,
            (u[0] * v[0] + u[1] * v[1]) / (Math.hypot(...u) * Math.hypot(...v)),
          ),
        ),
      ) *
        180) /
      Math.PI
    );
  }
  $("#analyze").onclick = async () => {
    if (state.busy || video.readyState < 2) return;
    state.busy = true;
    video.pause();
    video.controls = false;
    $("#analyze").disabled = true;
    $("#replace").disabled = true;
    const frame = document.createElement("canvas");
    frame.width = video.videoWidth;
    frame.height = video.videoHeight;
    frame.getContext("2d").drawImage(video, 0, 0);
    const direction = $("#facing").value;
    const timestamp = video.currentTime,
      savedShot = state.shot,
      hand = $("#hand").value;
    try {
      status("Loading MediaPipe Full…");
      const m = await getModel();
      status("Checking joint positions in this frame…");
      const result = m.detect(frame);
      if (result.landmarks.length !== 1) {
        resetResult();
        status(
          result.landmarks.length
            ? "Multiple people detected. Crop the clip to one player and retry."
            : "No clear person detected. Choose a frame showing your full body.",
        );
        return;
      }
      const p = result.landmarks[0],
        r = hand === "right",
        ids = r ? [12, 14, 16] : [11, 13, 15],
        required = [...ids, 11, 12, 23, 24];
      if (required.some((i) => (p[i].visibility ?? 0) < 0.65)) {
        resetResult();
        status(
          "A shoulder, elbow, wrist or hip is not clearly visible. Choose a clearer frame before analyzing.",
        );
        return;
      }
      const coords = p.map((t) => ({
        ...t,
        x: t.x * frame.width,
        y: t.y * frame.height,
      }));
      const elbow = angle(...ids.map((i) => coords[i]));
      if (!Number.isFinite(elbow)) throw Error("invalid pose");
      const wristAbove = p[ids[2]].y < p[ids[0]].y - 0.04;
      const shoulderTilt =
        (Math.atan2(
          Math.abs(coords[11].y - coords[12].y),
          Math.abs(coords[11].x - coords[12].x),
        ) *
          180) /
        Math.PI;
      if (
        video.currentTime !== timestamp ||
        state.shot !== savedShot ||
        $("#hand").value !== hand ||
        !video.paused ||
        $("#analysis").hidden ||
        direction !== $("#facing").value
      ) {
        status("Selection changed. Analyze again.");
        return;
      }
      const extra = metrics(coords, r, direction);
      drawing = { frame, coords, p, required };
      redraw();
      await state.pendingSave;
      await saveHistoryAnalysis(state.activeHistoryId, {
        ...extra,
        hand,
        direction,
        timestamp,
        shot: savedShot,
        elbow: Number(elbow.toFixed(1)),
        wristAbove,
        shoulderTilt: Number(shoulderTilt.toFixed(1)),
        analyzedAt: Date.now(),
      });
      $("#results").innerHTML =
        `<div class="eyebrow">${timestamp.toFixed(2)}s · ${data[savedShot].title}</div><h3>Posture observations for this frame</h3><div class="placeholderrow">Racket-arm elbow angle<span>${elbow.toFixed(0)}°</span></div><p>${elbow < 140 ? "Your racket arm appears bent. If this is contact, check whether you reached the position early enough to extend upward." : "Your racket arm appears extended. Review contact timing and keep the extension natural without locking your elbow."}</p><div class="placeholderrow">Wrist relative to shoulder<span class="${wristAbove ? "" : "warning"}">${wristAbove ? "Above shoulder" : "Not clearly above"}</span></div><p>${wristAbove ? "An overhead reach is visible. Review the racket and incoming shuttle to check whether contact is in front of you." : "If this is overhead contact, review whether the contact point is low. This cue does not apply during preparation or follow-through."}</p><div class="placeholderrow">Shoulder-line tilt<span>${shoulderTilt.toFixed(0)}°</span></div><p>Shoulder tilt may reflect body rotation or camera angle. It does not determine correct technique by itself.</p><p class="warning">Review manually: grip, racket face, movement sequence, actual contact and landing point. These are 2D observations; 140° is a cue threshold, not a universal standard.</p>` +
        extraFeedback(extra, savedShot, elbow < 140, !wristAbove);
      status(
        `Analyzed frame at ${timestamp.toFixed(2)} seconds. Move the playhead to review another frame.`,
      );
      if (
        video.currentTime !== timestamp ||
        state.shot !== savedShot ||
        $("#hand").value !== hand
      ) {
        resetResult();
        status("The frame or shot settings changed. Please analyze again.");
      }
    } catch (e) {
      resetResult();
      status(
        "The model could not load or detect the pose. Check your connection and retry. You can still play the clip and use the technique guides.",
      );
    } finally {
      video.controls = true;
      state.busy = false;
      $("#analyze").disabled = false;
      $("#replace").disabled = false;
    }
  };

  function clearDrawing() {
    drawing = null;
  }
  function stopScan() {
    scanStop = true;
  }
  return { getModel, clearDrawing, stopScan };
}
