export function setupTour(state, { $, view }) {
  /* Local profile, collapsible navigation and first-visit walkthrough. */
  const sidebarToggle = $("#sidebarToggle");
  function setSidebarCollapsed(collapsed) {
    document.body.classList.toggle("sidebar-collapsed", collapsed);
    sidebarToggle.setAttribute("aria-expanded", String(!collapsed));
    sidebarToggle.setAttribute(
      "aria-label",
      collapsed ? "Expand sidebar" : "Collapse sidebar",
    );
    sidebarToggle.title = collapsed ? "Expand sidebar" : "Collapse sidebar";
    sidebarToggle.textContent = collapsed ? "›" : "‹";
    try {
      localStorage.setItem("shuttleSidebarCollapsed", String(collapsed));
    } catch {}
  }
  try {
    setSidebarCollapsed(
      localStorage.getItem("shuttleSidebarCollapsed") === "true",
    );
  } catch {
    setSidebarCollapsed(false);
  }
  sidebarToggle.onclick = () =>
    setSidebarCollapsed(!document.body.classList.contains("sidebar-collapsed"));

  const profileButton = $("#profileButton"),
    profilePopover = $("#profilePopover"),
    profileInput = $("#profileNameInput"),
    profileName = $("#profileName");
  function applyProfileName(value) {
    const clean =
      String(value || "")
        .trim()
        .slice(0, 32) || "Badminton player";
    profileName.textContent = clean;
    profileInput.value = clean;
    $("#profileButton .profile-avatar").textContent = clean
      .slice(0, 1)
      .toUpperCase();
    try {
      localStorage.setItem("shuttleLocalProfileName", clean);
    } catch {}
  }
  try {
    applyProfileName(
      localStorage.getItem("shuttleLocalProfileName") || "Badminton player",
    );
  } catch {}
  profileButton.onclick = () => {
    const opening = profilePopover.hidden;
    profilePopover.hidden = !opening;
    profileButton.setAttribute("aria-expanded", String(opening));
    if (opening) profileInput.focus();
  };
  $("#saveProfileName").onclick = () => {
    applyProfileName(profileInput.value);
    profilePopover.hidden = true;
    profileButton.setAttribute("aria-expanded", "false");
  };
  $("#openHistory").onclick = () => {
    profilePopover.hidden = true;
    profileButton.setAttribute("aria-expanded", "false");
    view("history");
  };
  $("#replayTour").onclick = () => {
    profilePopover.hidden = true;
    profileButton.setAttribute("aria-expanded", "false");
    startTour();
  };
  document.addEventListener("click", (event) => {
    if (!onboarding.hidden) return;
    if (!$("#profileMenu").contains(event.target)) {
      profilePopover.hidden = true;
      profileButton.setAttribute("aria-expanded", "false");
    }
  });

  const tourSteps = [
    {
      title: "Welcome to Shuttle Lab",
      text: "This quick tour shows you how to choose a shot, record or upload a clip, review a frame, and return to your practice history.",
      target: null,
    },
    {
      title: "1 · Choose a shot and add a clip",
      text: "Select Clear, Drop, or Smash. Then record a short clip with your camera or choose a video from your device. Keep your full body in view.",
      target: "#videoActions",
    },
    {
      title: "2 · Pause and analyze",
      text: "Use Find peak reach or pause near contact and choose “Analyze this frame”. MediaPipe estimates visible body landmarks and shows posture cues for that frame.",
      target: "#analysisControls",
    },
    {
      title: "3 · Find a technique breakdown",
      text: "Choose a guide for quick cues, switch to Illustrated Guide for diagrams, or open Watch & Learn for YouTube demonstrations.",
      target: "#libraryNav",
    },
    {
      title: "4 · Return to your history",
      text: "Open My history to see trends, compare two clips or export measurements. Clips stay in this browser on this device.",
      target: "#profilePopover",
    },
  ];
  const onboarding = $("#onboarding"),
    tourShade = $("#tourShade"),
    shadeTop = $("#tourShadeTop"),
    shadeLeft = $("#tourShadeLeft"),
    shadeRight = $("#tourShadeRight"),
    shadeBottom = $("#tourShadeBottom");
  let tourIndex = 0,
    activeTourTarget = null,
    tourShadeFrame = 0;
  function updateTourShade() {
    if (onboarding.hidden) return;
    if (!activeTourTarget) {
      tourShade.classList.remove("has-spotlight");
      [shadeTop, shadeLeft, shadeRight, shadeBottom].forEach(
        (el) => (el.style.cssText = ""),
      );
      return;
    }
    const box = activeTourTarget.getBoundingClientRect(),
      width = document.documentElement.clientWidth,
      height = document.documentElement.clientHeight,
      pad = 10;
    const left = Math.max(0, Math.floor(box.left - pad)),
      top = Math.max(0, Math.floor(box.top - pad)),
      right = Math.min(width, Math.ceil(box.right + pad)),
      bottom = Math.min(height, Math.ceil(box.bottom + pad));
    if (right <= left || bottom <= top) {
      activeTourTarget = null;
      updateTourShade();
      return;
    }
    tourShade.classList.add("has-spotlight");
    shadeTop.style.cssText = `left:0;top:0;right:auto;bottom:auto;width:${width}px;height:${top}px`;
    shadeLeft.style.cssText = `left:0;top:${top}px;right:auto;bottom:auto;width:${left}px;height:${bottom - top}px`;
    shadeRight.style.cssText = `left:${right}px;top:${top}px;right:auto;bottom:auto;width:${width - right}px;height:${bottom - top}px`;
    shadeBottom.style.cssText = `left:0;top:${bottom}px;right:auto;bottom:auto;width:${width}px;height:${height - bottom}px`;
  }
  window.addEventListener(
    "scroll",
    () => {
      if (!onboarding.hidden) {
        cancelAnimationFrame(tourShadeFrame);
        tourShadeFrame = requestAnimationFrame(updateTourShade);
      }
    },
    true,
  );
  window.addEventListener("resize", () => {
    if (!onboarding.hidden) updateTourShade();
  });
  function finishTour() {
    onboarding.hidden = true;
    activeTourTarget = null;
    tourShade.classList.remove("has-spotlight");
    [shadeTop, shadeLeft, shadeRight, shadeBottom].forEach(
      (el) => (el.style.cssText = ""),
    );
    document
      .querySelectorAll(".tour-focus")
      .forEach((el) => el.classList.remove("tour-focus"));
    profilePopover.hidden = true;
    profileButton.setAttribute("aria-expanded", "false");
    try {
      localStorage.setItem("shuttleTourComplete", "true");
    } catch {}
  }
  function showTourStep() {
    document
      .querySelectorAll(".tour-focus")
      .forEach((el) => el.classList.remove("tour-focus"));
    const step = tourSteps[tourIndex];
    if (tourIndex <= 2 && $("#analysis").hidden) view("analysis");
    if (tourIndex === 3 && $("#library").hidden) view("library");
    if (tourIndex === 4) {
      profilePopover.hidden = false;
      profileButton.setAttribute("aria-expanded", "true");
      window.scrollTo({ top: 0, behavior: "auto" });
    } else if (tourIndex < 4) {
      profilePopover.hidden = true;
      profileButton.setAttribute("aria-expanded", "false");
    }
    const target = step.target ? document.querySelector(step.target) : null;
    activeTourTarget = target;
    if (target) {
      target.classList.add("tour-focus");
      if (tourIndex !== 4)
        target.scrollIntoView({
          behavior: "auto",
          block: "start",
          inline: "nearest",
        });
    }
    updateTourShade();
    $("#tourTitle").textContent = step.title;
    $("#tourText").textContent = step.text;
    $("#tourProgress").textContent =
      "GETTING STARTED · " + (tourIndex + 1) + " OF " + tourSteps.length;
    $("#tourBack").hidden = tourIndex === 0;
    $("#tourNext").textContent =
      tourIndex === tourSteps.length - 1 ? "Done" : "Next";
  }
  function startTour() {
    onboarding.hidden = false;
    tourIndex = 0;
    showTourStep();
  }
  $("#tourNext").onclick = () =>
    tourIndex === tourSteps.length - 1
      ? finishTour()
      : (tourIndex++, showTourStep());
  $("#tourBack").onclick = () => {
    if (tourIndex > 0) {
      tourIndex--;
      showTourStep();
    }
  };
  $("#tourSkip").onclick = finishTour;
  onboarding.addEventListener("click", (event) => {
    if (event.target === onboarding) finishTour();
  });
  try {
    if (localStorage.getItem("shuttleTourComplete") !== "true")
      setTimeout(startTour, 450);
  } catch {
    setTimeout(startTour, 450);
  }

  return {};
}
