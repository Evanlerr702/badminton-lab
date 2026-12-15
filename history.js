export function setupHistory(
  state,
  { $, status, selectShot, view, loadFile, data },
) {
  const HISTORY_DB_NAME = "shuttle-lab-practice-history",
    HISTORY_STORE = "clips";
  function openHistoryDB() {
    return new Promise((resolve, reject) => {
      if (!("indexedDB" in window))
        return reject(new Error("Browser storage unavailable"));
      const request = indexedDB.open(HISTORY_DB_NAME, 1);
      request.onupgradeneeded = () => {
        const db = request.result;
        if (!db.objectStoreNames.contains(HISTORY_STORE)) {
          const store = db.createObjectStore(HISTORY_STORE, { keyPath: "id" });
          store.createIndex("createdAt", "createdAt");
        }
      };
      request.onsuccess = () => resolve(request.result);
      request.onerror = () =>
        reject(request.error || new Error("Could not open browser storage"));
    });
  }
  function historyId() {
    return crypto.randomUUID
      ? crypto.randomUUID()
      : "clip-" + Date.now() + "-" + Math.random().toString(36).slice(2);
  }
  function historyText(value) {
    return String(value).replace(
      /[&<>"']/g,
      (ch) =>
        ({
          "&": "&amp;",
          "<": "&lt;",
          ">": "&gt;",
          '"': "&quot;",
          "'": "&#39;",
        })[ch],
    );
  }
  async function saveHistoryClip(blob, shotKey, duration) {
    let db;
    try {
      db = await openHistoryDB();
      const id = historyId(),
        entry = {
          id,
          shot: shotKey,
          title: data[shotKey]?.title || "Practice clip",
          duration: Number(duration) || 0,
          createdAt: Date.now(),
          blob,
          analyses: [],
        };
      const tx = db.transaction(HISTORY_STORE, "readwrite");
      tx.objectStore(HISTORY_STORE).put(entry);
      await new Promise((resolve, reject) => {
        tx.oncomplete = resolve;
        tx.onerror = () => reject(tx.error);
        tx.onabort = () => reject(tx.error || new Error("Save canceled"));
      });
      status("Saved to My history. Pause near contact to analyze a frame.");
      if (!$("#history").hidden) renderHistory();
      return id;
    } catch (error) {
      status("Clip ready. This browser could not save it to My history.");
      return null;
    } finally {
      db?.close();
    }
  }
  async function listHistory() {
    let db;
    try {
      db = await openHistoryDB();
      const tx = db.transaction(HISTORY_STORE, "readonly"),
        request = tx.objectStore(HISTORY_STORE).getAll();
      return await new Promise((resolve, reject) => {
        request.onsuccess = () =>
          resolve(request.result.sort((a, b) => b.createdAt - a.createdAt));
        request.onerror = () => reject(request.error);
      });
    } finally {
      db?.close();
    }
  }
  async function getHistoryEntry(id) {
    let db;
    try {
      db = await openHistoryDB();
      const tx = db.transaction(HISTORY_STORE, "readonly"),
        request = tx.objectStore(HISTORY_STORE).get(id);
      return await new Promise((resolve, reject) => {
        request.onsuccess = () => resolve(request.result);
        request.onerror = () => reject(request.error);
      });
    } finally {
      db?.close();
    }
  }
  async function saveHistoryAnalysis(id, analysis) {
    if (!id) return;
    let db;
    try {
      db = await openHistoryDB();
      const tx = db.transaction(HISTORY_STORE, "readwrite"),
        store = tx.objectStore(HISTORY_STORE),
        request = store.get(id);
      request.onsuccess = () => {
        const entry = request.result;
        if (entry) {
          entry.analyses = entry.analyses || [];
          entry.analyses.push(analysis);
          store.put(entry);
        }
      };
      await new Promise((resolve, reject) => {
        tx.oncomplete = resolve;
        tx.onerror = () => reject(tx.error);
        tx.onabort = () => reject(tx.error);
      });
    } catch {
      status("Could not save review.");
    } finally {
      db?.close();
    }
  }
  const degrees = (n) => (Number.isFinite(n) ? n.toFixed(1) + "°" : "—");
  let compareURLs = [],
    renderId = 0;
  function releaseCompare() {
    for (const u of compareURLs) URL.revokeObjectURL(u);
    compareURLs = [];
    $("#pair")?.replaceChildren();
  }
  function daily(entries, key) {
    const days = new Map();
    for (const e of entries)
      for (const a of e.analyses || []) {
        if ((a.shot || e.shot) !== key || !Number.isFinite(a.elbow)) continue;
        const d = new Date(e.createdAt);
        d.setHours(0, 0, 0, 0);
        const group = days.get(+d) || [];
        group.push(a.elbow);
        days.set(+d, group);
      }
    return [...days]
      .sort(([a], [b]) => a - b)
      .map(([date, values]) => ({
        date,
        mean: values.reduce((a, b) => a + b, 0) / values.length,
        count: values.length,
      }));
  }
  function chart(entries) {
    const rows = daily(entries, $("#trendShot").value);
    if (!rows.length) {
      $("#plot").textContent =
        "Analyze a frame for this shot to start your trend.";
      return;
    }
    const x = (d) =>
      rows.length === 1
        ? 280
        : 45 +
          (490 * (d.date - rows[0].date)) / (rows.at(-1).date - rows[0].date);
    const y = (d) => 164 - d.mean * 0.8;
    const label = (d) => new Date(d.date).toLocaleDateString();
    $("#plot").innerHTML =
      '<svg viewBox="0 0 580 200" role="img" aria-label="Daily elbow angle in degrees">' +
      [0, 90, 180]
        .map(
          (n) =>
            '<path stroke="#cadbcf" d="M42 ' +
            (164 - n * 0.8) +
            'h500"/><text y="' +
            (169 - n * 0.8) +
            '">' +
            n +
            "°</text>",
        )
        .join("") +
      '<polyline fill="none" stroke="#356b50" stroke-width="3" points="' +
      rows.map((d) => x(d) + "," + y(d)).join(" ") +
      '"/>' +
      rows
        .map(
          (d) =>
            '<circle fill="#193e32" cx="' +
            x(d) +
            '" cy="' +
            y(d) +
            '" r="5"><title>' +
            label(d) +
            " · " +
            degrees(d.mean) +
            "</title></circle>",
        )
        .join("") +
      '<text x="42" y="190">' +
      label(rows[0]) +
      "</text>" +
      (rows.length > 1
        ? '<text x="540" text-anchor="end" y="190">' +
          label(rows.at(-1)) +
          "</text>"
        : "") +
      "</svg><details><summary>Daily values</summary>" +
      rows
        .map(
          (d) =>
            label(d) + " · " + degrees(d.mean) + " (" + d.count + " frames)",
        )
        .join("<br>") +
      "</details>";
  }
  function reviewList(e) {
    return (e.analyses || [])
      .map(
        (a) =>
          '<div class="measure"><b>' +
          Number(a.timestamp).toFixed(2) +
          " s · " +
          historyText(data[a.shot || e.shot]?.title || "Practice") +
          "</b><br>Elbow " +
          degrees(a.elbow) +
          " · Wrist " +
          (a.wristAbove ? "above shoulder" : "not clearly above") +
          " · Shoulder tilt " +
          degrees(a.shoulderTilt) +
          "<br>Torso " +
          degrees(a.trunk) +
          " · Knee bend L / R " +
          degrees(a.leftKnee) +
          " / " +
          degrees(a.rightKnee) +
          (Number.isFinite(a.offset)
            ? " · Wrist offset " + a.offset + "%"
            : "") +
          "</div>",
      )
      .join("");
  }
  async function renderHistory() {
    const id = ++renderId;
    releaseCompare();
    const list = $("#historyList"),
      empty = $("#historyEmpty"),
      summary = $("#historySummary");
    list.replaceChildren();
    $("#progress").hidden = true;
    try {
      const entries = await listHistory();
      if (id !== renderId || $("#history").hidden) return;
      summary.textContent =
        entries.length +
        " saved clips · " +
        (entries.reduce((s, e) => s + e.blob.size, 0) / 1048576).toFixed(1) +
        " MB of video";
      navigator.storage
        ?.estimate?.()
        .then(({ usage, quota }) => {
          if (id === renderId && quota)
            summary.textContent +=
              " · Site storage " +
              Math.round(usage / 1048576) +
              " / " +
              Math.round(quota / 1048576) +
              " MB (estimated)";
        })
        .catch(() => {});
      empty.hidden = !!entries.length;
      $("#progress").hidden = !entries.length;
      chart(entries);
      $("#trendShot").onchange = () => chart(entries);
      $("#export").onclick = () => {
        const link = document.createElement("a");
        link.href = URL.createObjectURL(
          new Blob(
            [
              JSON.stringify(
                entries.map(({ blob, ...meta }) => meta),
                null,
                2,
              ),
            ],
            { type: "application/json" },
          ),
        );
        link.download = "shuttle-reviews.json";
        link.click();
        setTimeout(() => URL.revokeObjectURL(link.href), 5000);
      };
      $("#clearAll").onclick = async () => {
        if (
          !confirm(
            "Permanently delete all saved clips and reviews in this browser?",
          )
        )
          return;
        try {
          const db = await openHistoryDB();
          await new Promise((ok, no) => {
            const tx = db.transaction(HISTORY_STORE, "readwrite");
            tx.oncomplete = ok;
            tx.onabort = no;
            tx.objectStore(HISTORY_STORE).clear();
            db.close();
          });
          state.activeHistoryId = null;
          renderHistory();
        } catch {
          summary.textContent = "Could not clear history.";
        }
      };
      entries.forEach((e) => {
        const card = document.createElement("article");
        card.className = "history-card";
        card.innerHTML =
          "<section><small>" +
          new Date(e.createdAt).toLocaleString() +
          " · " +
          Number(e.duration).toFixed(1) +
          " s</small><h3>" +
          historyText(data[e.shot]?.title || "Practice clip") +
          '</h3><label><input type="checkbox"> Compare</label></section><div class="history-card-actions"><button class="primary">Review clip</button><button class="textbutton">Delete</button></div><details><summary>' +
          (e.analyses?.length || 0) +
          " frame reviews</summary>" +
          (reviewList(e) || "No frames analyzed yet.") +
          "</details>";
        card.querySelector(".primary").onclick = () => reviewHistoryClip(e.id);
        card.querySelector(".textbutton").onclick = () =>
          deleteHistoryClip(e.id);
        list.append(card);
      });
      list.onchange = () => {
        releaseCompare();
        const boxes = [...list.querySelectorAll("input")],
          chosen = entries.filter((e, i) => boxes[i].checked);
        boxes.forEach((b) => (b.disabled = !b.checked && chosen.length === 2));
        if (chosen.length !== 2) return;
        for (const e of chosen) {
          const v = document.createElement("video"),
            box = document.createElement("div");
          v.controls = true;
          v.playsInline = true;
          v.muted = true;
          v.src = URL.createObjectURL(e.blob);
          compareURLs.push(v.src);
          box.textContent =
            (data[e.shot]?.title || "Practice") +
            " · " +
            new Date(e.createdAt).toLocaleString();
          box.append(v);
          box.insertAdjacentHTML("beforeend", reviewList(e));
          $("#pair").append(box);
        }
        const play = document.createElement("button");
        play.className = "primary";
        play.textContent = "Play / pause both";
        play.onclick = () => {
          const videos = [...$("#pair video")],
            pause = videos.some((v) => !v.paused);
          videos.forEach((v) => (pause ? v.pause() : v.play().catch(() => {})));
        };
        $("#pair").append(play);
        $("#pair").scrollIntoView({ block: "center" });
      };
    } catch {
      summary.textContent =
        "Storage unavailable. You can still analyze clips in this session.";
    }
  }

  async function reviewHistoryClip(id) {
    try {
      const entry = await getHistoryEntry(id);
      if (!entry) {
        status("This saved clip is no longer available.");
        return;
      }
      if (state.busy) return;
      selectShot(entry.shot);
      view("analysis");
      loadFile(entry.blob, entry.id, entry.duration);
    } catch {
      status("Could not open this saved clip in this browser.");
    }
  }
  async function deleteHistoryClip(id) {
    if (
      !confirm(
        "Delete this saved clip from this browser? This cannot be undone.",
      )
    )
      return;
    let db;
    try {
      db = await openHistoryDB();
      const tx = db.transaction(HISTORY_STORE, "readwrite");
      tx.objectStore(HISTORY_STORE).delete(id);
      await new Promise((resolve, reject) => {
        tx.oncomplete = resolve;
        tx.onerror = () => reject(tx.error);
      });
      if (state.activeHistoryId === id) state.activeHistoryId = null;
      renderHistory();
    } catch {
      status("Could not delete this saved clip.");
    } finally {
      db?.close();
    }
  }

  return {
    renderHistory,
    releaseCompare,
    saveHistoryClip,
    saveHistoryAnalysis,
    degrees,
  };
}
