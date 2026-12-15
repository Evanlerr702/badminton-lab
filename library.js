const extraGuides = [
  {
    id: "net",
    group: "Net play",
    title: "Forehand & backhand net shots",
    level: "Foundation",
    intro:
      "Use a gentle touch near the net so the shuttle drops soon after crossing. Build consistency before trying to play tighter shots.",
    labels: [
      "Approach the net",
      "Reach to the shuttle",
      "Touch over the net",
      "Balance and recover",
    ],
    steps: [
      "Keep the racket head in front, read the shuttle height and approach with small steps.",
      "Adjust your grip for forehand or backhand. Lunge with the racket-side foot and meet the shuttle in front.",
      "Use a small preparation and relaxed fingers to guide the cork with a stable racket face. Avoid a large upward arm swing.",
      "Stay balanced after the lunge, push back into a ready position and adjust as you read your opponent.",
    ],
    errors: [
      [
        "The shuttle pops up",
        "Check whether the racket face is too open or the arm movement too large. Reduce the pushing motion first.",
      ],
      [
        "You reach the shuttle but cannot recover",
        "Move closer with small steps before a controlled lunge. Avoid an oversized final step.",
      ],
    ],
    drill:
      "Ask a partner to hand-feed 8 shuttles on each side. Recover after every shot and count controlled returns landing between the net and short service line.",
    check:
      "Look for an early racket preparation, contact in front and a balanced recovery. Review racket face and landing point manually.",
  },
  {
    id: "spin",
    group: "Net play",
    title: "Spinning net shot",
    level: "Progression",
    intro:
      "Once basic net shots are consistent, add a small brushing contact to make the shuttle tumble over the net.",
    labels: [
      "Arrive early",
      "Set the racket face",
      "Brush gently",
      "Review the result",
    ],
    steps: [
      "Choose a relatively high shuttle close to the net and get into position first.",
      "Keep your fingers relaxed and extend the racket toward the shuttle without a large pre-contact movement.",
      "Brush across the cork with a very small tangential action. Practice one direction first rather than a large wrist flick.",
      "Finish with minimal extra movement and recover. Check whether the shuttle tumbles while still clearing the net reliably.",
    ],
    errors: [
      [
        "You miss the cork",
        "Return to a simple net shot, then gradually add a small brushing action.",
      ],
      [
        "The shuttle goes into the net",
        "Reduce the slice and prioritize clearance. Use a simple net shot or lift when contact is too low.",
      ],
    ],
    drill:
      "With the same feed, alternate one simple net shot and one spinning net shot for 6 rounds. Compare the size of the contact action.",
    check:
      "A body skeleton cannot confirm spin, racket face or contact location. Slow down the clip and inspect the cork and racket head.",
  },
  {
    id: "lift",
    group: "Net play",
    title: "Forehand & backhand lifts",
    level: "Foundation",
    intro:
      "Send the shuttle from the net toward the opponent’s rear court to gain time to recover.",
    labels: [
      "Read the height",
      "Lunge and reach",
      "Send forward and up",
      "Recover your position",
    ],
    steps: [
      "Prepare to lift when the shuttle is below net height and difficult to attack downward.",
      "Move beside the shuttle, adjust your grip and position the racket head underneath it.",
      "Coordinate forearm and finger action to send the shuttle forward and upward. Avoid simply lifting a stiff shoulder.",
      "Follow through naturally, push back from the lunge and adjust your position to the quality of your return.",
    ],
    errors: [
      [
        "The lift is high but short",
        "Check whether you are only lifting upward. Add a controlled forward component.",
      ],
      [
        "A flat lift gets intercepted",
        "Increase the flight height and review whether you arrived late.",
      ],
    ],
    drill:
      "Have a partner alternate forehand and backhand feeds, 8 on each side. Use a rear-court target to assess depth, not just net clearance.",
    check:
      "Review contact height, the upward racket path and the landing point together. The skeleton does not track shuttle flight.",
  },
  {
    id: "slice",
    group: "Rear court",
    title: "Forehand sliced drop",
    level: "Progression",
    intro:
      "Keep an overhead preparation and use a glancing contact to change the shot. This guide covers the forehand sliced drop; regional names and variations differ.",
    labels: [
      "Keep the same setup",
      "Swing smoothly",
      "Slice at contact",
      "Check the flight",
    ],
    steps: [
      "Build a reliable ordinary drop first. Use a similar side-on preparation so you do not reveal the shot too early.",
      "Move behind the incoming shuttle and meet it above and in front. Keep the swing flowing rather than suddenly stopping it.",
      "Adjust the racket face and brush across the cork to change the return. Begin with a small amount of slice, without forcing the wrist to twist.",
      "Complete the follow-through naturally. Watch clearance, speed and landing point, practicing straight and cross-court targets separately.",
    ],
    errors: [
      [
        "Too much slice sends the shuttle into the net",
        "Reduce the slice and restore the reliable clearance of your ordinary drop.",
      ],
      [
        "The drop travels outside the sideline",
        "Use one fixed target. Adjust racket-face direction and contact timing separately rather than changing both at once.",
      ],
    ],
    drill:
      "From the same feed, alternate one ordinary drop and one sliced drop for 6 rounds. Compare preparation similarity and landing control.",
    check:
      "Review the racket face, cork contact and landing point. The elbow-angle threshold used for overhead posture cannot judge whether a slice is correct.",
  },
  {
    id: "drive",
    group: "Midcourt & serving",
    title: "Drives & compact returns",
    level: "Foundation",
    intro:
      "Use short actions for fast, flat midcourt exchanges and bring the racket back promptly after contact.",
    labels: [
      "Hold the racket ready",
      "Prepare compactly",
      "Contact in front",
      "Reset quickly",
    ],
    steps: [
      "Stay ready to move with the racket head in front and a relaxed grip.",
      "Switch between forehand and backhand as needed. Keep the backswing small instead of pulling the racket far behind you.",
      "Return the shuttle in front with compact forearm and finger action. Avoid gripping tightly throughout the exchange.",
      "Bring the racket head back promptly and keep your ready position.",
    ],
    errors: [
      [
        "You are late for the next shot",
        "Shorten both preparation and follow-through. Begin with slower continuous exchanges.",
      ],
      [
        "The flight height varies",
        "Check racket-face stability at contact and start with a fixed straight target.",
      ],
    ],
    drill:
      "Drive slowly with a partner on half a court. Aim for 10 continuous shots before increasing speed. Slow down again if control breaks down.",
    check:
      "Review backswing length, contact in front and recovery speed. Rhythm requires watching the full sequence.",
  },
  {
    id: "serve",
    group: "Midcourt & serving",
    title: "Backhand short serve",
    level: "Foundation",
    intro:
      "Use a compact, repeatable action to place the shuttle near the front of the diagonally opposite service court.",
    labels: [
      "Set your stance",
      "Line up the cork",
      "Push smoothly",
      "Prepare for the return",
    ],
    steps: [
      "Choose a comfortable, stable stance and identify your diagonal target.",
      "Use a backhand grip with the thumb helping control the face. Hold the cork in front of the racket.",
      "Make a short, continuous forward push with minimal backswing. Prioritize repeatable contact.",
      "Raise your racket after serving and prepare for the next shot.",
    ],
    errors: [
      [
        "The serve pops up",
        "Review racket-face angle and pushing force. Reduce the upward lifting action.",
      ],
      [
        "The landing direction varies",
        "Keep your starting position consistent and practice toward one target.",
      ],
    ],
    drill:
      "Mark a target in the diagonal service court and serve 10 shuttles. Count those landing in the target, then reduce its size as control improves.",
    check:
      "This guide covers movement control and does not judge service faults. Check legality against the current rules of your competition.",
  },
  {
    id: "split",
    group: "Footwork",
    title: "The split step",
    level: "Foundation",
    intro:
      "Use a light preparation step to connect reading the shot with moving. Timing matters more than jump height.",
    labels: [
      "Stay ready",
      "Time the preparation",
      "Land and push off",
      "Reset and read",
    ],
    steps: [
      "Keep your feet comfortably apart, knees and hips relaxed and racket in front.",
      "Make a small preparatory hop around the opponent’s stroke, timing your landing to read the direction near contact.",
      "Once the direction is clear, move from a stable landing into the push-off without an extra pause.",
      "After moving, return to a suitable ready position and prepare for the next decision.",
    ],
    errors: [
      [
        "A high jump makes your start slow",
        "Reduce the height and practice moving immediately after a light landing.",
      ],
      [
        "You keep guessing the wrong direction",
        "Have a partner give clear left or right cues first. Establish a read-then-push rhythm.",
      ],
    ],
    drill:
      "Have a partner point randomly left or right. Practice slowly for 20 seconds, rest and repeat. Connect each landing to the first step.",
    check:
      "Use continuous video to compare the cue, landing and push-off. A single frame cannot evaluate timing.",
  },
  {
    id: "lunge",
    group: "Footwork",
    title: "Net lunge & recovery",
    level: "Foundation",
    intro:
      "Move close to the shuttle first, then use a controlled final step to reach and decelerate.",
    labels: [
      "Start and approach",
      "Step with the racket foot",
      "Contact in balance",
      "Push back and reset",
    ],
    steps: [
      "Start from a ready position and approach the net with small steps. Avoid beginning with one huge stride.",
      "Usually finish with the racket-side foot. Point the foot toward the movement and let the knee follow that direction.",
      "Keep the torso controlled and reach the racket in front for a shadow contact instead of throwing your whole body forward.",
      "Push off the lunging leg and bring it back, then use small adjustments to regain a ready position.",
    ],
    errors: [
      [
        "You cannot stop the lunge",
        "Shorten the final step and slow down. Practice stabilizing before pushing back.",
      ],
      [
        "Your racket reaches but your feet stay behind",
        "Coordinate approach steps with the reach instead of leaning farther forward from the waist.",
      ],
    ],
    drill:
      "Make 6 slow trips to each front corner. Pause briefly in a balanced lunge before pushing back; remove the pause as control improves.",
    check:
      "Keep both feet in frame. Review foot and knee direction, deceleration and the first recovery step.",
  },
  {
    id: "rearfoot",
    group: "Footwork",
    title: "Rear-court chasse & crossover steps",
    level: "Foundation",
    intro:
      "Move side-on behind the incoming shuttle to create space for your swing.",
    labels: [
      "Turn and read",
      "Move side-on",
      "Adjust for contact",
      "Regain balance",
    ],
    steps: [
      "Read the rear-court direction and turn side-on early. Avoid running backward while facing the net throughout.",
      "Choose chasse or crossover steps according to distance. Learn the sequence slowly and avoid tangling your feet.",
      "Use small adjustments near the target rather than waiting until the shuttle is behind you to swing.",
      "After the shadow stroke, regain balance and move toward a suitable ready position.",
    ],
    errors: [
      [
        "You lean farther backward as you move",
        "Turn side-on earlier so you do not need a last-second backward lean.",
      ],
      [
        "Footwork becomes tangled and the swing rushed",
        "Practice the route without a swing first, then add shadow contact.",
      ],
    ],
    drill:
      "Move from your ready point to each rear corner 6 times. Include a shadow stroke and a complete recovery on every trip.",
    check:
      "Watch the sequence to see whether you turn early and are still retreating at contact. One knee angle cannot judge footwork quality.",
  },
  {
    id: "six",
    group: "Footwork",
    title: "Six-point footwork",
    level: "Progression",
    intro:
      "Connect movement to the front, middle and rear court into a complete arrive–contact–recover sequence.",
    labels: [
      "Set the route",
      "Move into position",
      "Shadow the shot",
      "Recover and restart",
    ],
    steps: [
      "Mark left and right targets in the front, middle and rear court. Begin from a suitable ready position.",
      "Practice each direction in order: approach and lunge at the front, adjust laterally in midcourt and turn side-on for the rear.",
      "Complete a matching shadow stroke at each target. Do not just run to the spot and turn back.",
      "Recover to a position that covers the next shot before restarting. Progress to random calls from a partner.",
    ],
    errors: [
      [
        "You move fast but lose control",
        "Reduce the speed and number of directions. Require a balanced recovery after each swing.",
      ],
      [
        "You start before reading the cue",
        "Switch from a fixed route to random target calls to train reactions rather than memorization.",
      ],
    ],
    drill:
      "Begin with one six-point circuit at a comfortable pace. Rest until breathing settles, then repeat. Add circuits after gaining control rather than chasing speed first.",
    check:
      "Film from a rear diagonal angle with the court and both feet visible. Check the full arrival, shadow contact and recovery sequence.",
  },
];
const guides = document.querySelector("#guides");
guides.querySelectorAll(".guide").forEach((card) => {
  card.dataset.group = "Rear court";
});
for (const d of extraGuides) {
  const card = document.createElement("article");
  card.className = "guide";
  card.id = "guide-" + d.id;
  card.dataset.group = d.group;
  card.innerHTML = `<div class="guideheading"><span class="eyebrow">${d.group}</span><span class="guidelevel">${d.level} · Technique guide</span></div><h2>${d.title}</h2><p class="guideintro">${d.intro}</p><div class="guidegrid">${d.steps.map((t, i) => `<div><b>0${i + 1} · ${d.labels[i]}</b><p>${t}</p></div>`).join("")}</div><details class="practice"><summary>Common mistakes & practice</summary><div class="mistakes">${d.errors.map(([a, b]) => `<div><h3>${a}</h3><p>${b}</p></div>`).join("")}</div><div class="drill"><b>Try it on court</b><p>${d.drill}</p></div><p class="reviewnote"><b>Video review: </b>${d.check}</p></details>`;
  guides.append(card);
}

const initialGuideCards = [...guides.querySelectorAll(".guide")];
initialGuideCards.forEach((card, i) => {
  if (!card.id) card.id = "guide-overhead-" + (i + 1);
});
const picker = document.createElement("div");
picker.className = "guide-picker-row";
picker.innerHTML =
  '<div class="guide-picker-copy"><b>Find a guide quickly</b><span>Select a technique to jump straight to its guide.</span></div><label class="guide-select-label" for="guidePicker"><span>Choose a guide</span><select id="guidePicker"><option value="">Show all 13 guides</option></select><span class="select-chevron" aria-hidden="true">⌄</span></label>';
const guideTotal = guides.querySelectorAll(".guide").length;
picker.querySelector("option").textContent =
  "Show all " + guideTotal + " guides";
const guidePicker = picker.querySelector("#guidePicker");
const optionGroups = [
  ...new Set(initialGuideCards.map((card) => card.dataset.group)),
];
optionGroups.forEach((group) => {
  const optgroup = document.createElement("optgroup");
  optgroup.label = group;
  initialGuideCards
    .filter((card) => card.dataset.group === group)
    .forEach((card) => {
      const option = document.createElement("option");
      option.value = card.id;
      option.textContent =
        card.querySelector("h2")?.textContent.trim() || "Technique guide";
      optgroup.append(option);
    });
  guidePicker.append(optgroup);
});
guides.before(picker);
const toolbar = document.createElement("div");
toolbar.className = "guidefilters";
toolbar.setAttribute("aria-label", "Filter technique categories");
toolbar.innerHTML =
  ["All techniques", "Net play", "Footwork", "Rear court", "Midcourt & serving"]
    .map(
      (g, i) =>
        '<button type="button" class="filter ' +
        (i === 0 ? "selected" : "") +
        '" aria-pressed="' +
        (i === 0) +
        '" data-group="' +
        g +
        '">' +
        g +
        "</button>",
    )
    .join("") +
  '<span id="guideCount" aria-live="polite">' +
  guideTotal +
  " guides</span>";
guides.before(toolbar);
let selectedGroup = "All techniques",
  selectedGuide = "";
function updateGuideList() {
  let count = 0;
  initialGuideCards.forEach((card) => {
    const visible =
      (selectedGroup === "All techniques" ||
        card.dataset.group === selectedGroup) &&
      (!selectedGuide || card.id === selectedGuide);
    card.hidden = !visible;
    if (visible) count++;
  });
  document.querySelector("#guideCount").textContent =
    count + " guide" + (count === 1 ? "" : "s");
}
function filter(group) {
  selectedGroup = group;
  selectedGuide = "";
  guidePicker.value = "";
  toolbar.querySelectorAll("button").forEach((button) => {
    const active = button.dataset.group === group;
    button.classList.toggle("selected", active);
    button.setAttribute("aria-pressed", String(active));
  });
  updateGuideList();
}
toolbar
  .querySelectorAll("button")
  .forEach((button) => (button.onclick = () => filter(button.dataset.group)));
guidePicker.onchange = () => {
  selectedGuide = guidePicker.value;
  selectedGroup = "All techniques";
  toolbar.querySelectorAll("button").forEach((button) => {
    const active = button.dataset.group === "All techniques";
    button.classList.toggle("selected", active);
    button.setAttribute("aria-pressed", String(active));
  });
  updateGuideList();
  if (selectedGuide) {
    const card = document.getElementById(selectedGuide);
    requestAnimationFrame(() =>
      card?.scrollIntoView({ behavior: "smooth", block: "start" }),
    );
  } else filter("All techniques");
};
const shortcut = document.createElement("div");
shortcut.className = "libraryshortcut";
shortcut.innerHTML =
  '<div><b>Beyond overhead shots</b><p>Explore net play and footwork with illustrated steps and video recommendations.</p></div><button class="subtle">Browse all ' +
  guideTotal +
  " guides</button>";
document.querySelector(".choose").after(shortcut);
shortcut.querySelector("button").onclick = () => {
  document.querySelector('[data-view="library"]').click();
  filter("All techniques");
};
document
  .querySelector("#more")
  .addEventListener("click", () => filter("All techniques"), true);
const note = document.querySelector("#library>.smallprint");
note.innerHTML =
  'Additional techniques include instructions and manual video-review cues. Automated posture observations are available only for the three overhead shots.<br>References: <a href="https://shuttletime.ca/about/our-vineyard/" target="_blank" rel="noopener">Badminton Canada · Shuttle Time lessons</a> · <a href="https://www.badmintonbible.com/tactics/singles/deception/rearcourt" target="_blank" rel="noopener">Badminton Bible · rearcourt slicing and deception</a>. Practice counts are starting suggestions; adjust them to your ability and comfort.';

/* Learning views: concise essentials or illustrated step-by-step guidance. */
const modeToolbar = document.createElement("div");
modeToolbar.className = "learning-modes";
modeToolbar.setAttribute("role", "group");
modeToolbar.setAttribute("aria-label", "Choose a guide view");
modeToolbar.innerHTML =
  '<span class="mode-label">Guide format</span><button type="button" class="mode-button selected" data-mode="basic" aria-pressed="true">Basic <small>Quick cues</small></button><button type="button" class="mode-button" data-mode="illustrated" aria-pressed="false">Illustrated Guide <small>Steps + diagrams</small></button><span class="mode-hint" aria-live="polite">Choose a guide to see its cues and related videos.</span>';
toolbar.before(modeToolbar);
const guideCards = [...guides.querySelectorAll(".guide")];
function guideEscape(value) {
  return String(value).replace(
    /[&<>"']/g,
    (ch) =>
      ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[
        ch
      ],
  );
}
const actionArt = {
  "guide-overhead-1": {
    name: "Forehand clear",
    r: [108, 32],
    f: [53, 77],
    l: [60, 126],
    rr: [91, 124],
    lean: 1,
    dir: [9, -16],
    sh: [132, 27],
    path: "M29 112 Q52 92 75 90",
  },
  "guide-overhead-2": {
    name: "Forehand drop shot",
    r: [103, 39],
    f: [53, 77],
    l: [60, 126],
    rr: [91, 124],
    lean: 0,
    dir: [8, -15],
    sh: [128, 39],
    path: "M39 104 Q59 84 78 83",
  },
  "guide-overhead-3": {
    name: "Overhead smash",
    r: [115, 27],
    f: [52, 81],
    l: [57, 126],
    rr: [97, 119],
    lean: 4,
    dir: [8, -17],
    sh: [137, 34],
    path: "M42 111 Q78 73 119 43",
  },
  "guide-net": {
    name: "Net shot lunge",
    r: [124, 85],
    f: [53, 75],
    l: [43, 113],
    rr: [132, 124],
    lean: 13,
    dir: [13, -7],
    sh: [143, 76],
    path: "M24 119 Q55 104 91 99",
  },
  "guide-spin": {
    name: "Spinning net shot",
    r: [121, 82],
    f: [51, 76],
    l: [45, 114],
    rr: [130, 124],
    lean: 12,
    dir: [15, 1],
    sh: [143, 74],
    path: "M24 119 Q55 104 91 99",
  },
  "guide-lift": {
    name: "Forehand & backhand lift",
    r: [118, 92],
    f: [54, 74],
    l: [45, 114],
    rr: [128, 124],
    lean: 11,
    dir: [-7, -14],
    sh: [135, 71],
    path: "M24 119 Q59 103 93 98",
  },
  "guide-slice": {
    name: "Forehand sliced drop",
    r: [109, 39],
    f: [52, 78],
    l: [59, 126],
    rr: [92, 123],
    lean: 2,
    dir: [-13, -12],
    sh: [130, 34],
    path: "M40 106 Q71 75 108 58",
  },
  "guide-drive": {
    name: "Compact drive",
    r: [111, 75],
    f: [52, 81],
    l: [62, 125],
    rr: [93, 123],
    lean: 1,
    dir: [15, -3],
    sh: [142, 70],
    path: "M37 83 Q74 73 103 74",
  },
  "guide-serve": {
    name: "Backhand short serve",
    r: [99, 91],
    f: [105, 101],
    l: [61, 125],
    rr: [96, 124],
    lean: 0,
    dir: [14, -1],
    sh: [120, 99],
    path: "M33 108 Q65 97 94 96",
  },
  "guide-split": {
    name: "Split step",
    r: [96, 79],
    f: [54, 79],
    l: [58, 117],
    rr: [94, 117],
    lean: 0,
    dir: [11, -10],
    sh: [142, 55],
    path: "M50 112 Q74 99 98 112",
  },
  "guide-lunge": {
    name: "Net lunge & recovery",
    r: [126, 83],
    f: [53, 75],
    l: [43, 113],
    rr: [132, 124],
    lean: 14,
    dir: [13, -8],
    sh: [143, 71],
    path: "M22 118 Q57 104 95 98",
  },
  "guide-rearfoot": {
    name: "Rear-court chasse & crossover",
    r: [110, 33],
    f: [53, 78],
    l: [102, 122],
    rr: [125, 112],
    lean: 7,
    dir: [9, -16],
    sh: [138, 29],
    path: "M34 117 Q70 104 103 98",
  },
  "guide-six": {
    name: "Six-point footwork",
    r: [112, 47],
    f: [52, 77],
    l: [52, 125],
    rr: [106, 119],
    lean: 4,
    dir: [10, -15],
    sh: [139, 40],
    path: "M20 117 Q60 89 101 98",
  },
};
function cueIllustration(index, guideId, title) {
  const art = actionArt[guideId] || actionArt["guide-overhead-1"];
  const phases = [
    { name: "Get ready", rx: -24, ry: 35, step: -7, reach: 0 },
    { name: "Prepare the action", rx: -10, ry: 15, step: -3, reach: 0 },
    { name: "Make the movement", rx: 0, ry: 0, step: 0, reach: 0 },
    { name: "Recover your balance", rx: -17, ry: 25, step: 5, reach: -5 },
  ];
  const phase = phases[index % phases.length];
  const sx = 75 + art.lean,
    hip = 101 + art.lean;
  const handX = art.r[0] + phase.rx,
    handY = art.r[1] + phase.ry;
  const freeX = art.f[0] + (index === 2 ? -3 : 0),
    freeY = art.f[1];
  const leftX = art.l[0] + phase.step,
    rightX = art.rr[0] - phase.step;
  const racketTipX = handX + art.dir[0],
    racketTipY = handY + art.dir[1];
  const racketEndX = racketTipX + 4,
    racketEndY = racketTipY + 7;
  const arrow =
    "M" +
    (art.r[0] - 25) +
    " " +
    Math.max(35, art.r[1] + 25) +
    " Q" +
    (art.r[0] - 2) +
    " " +
    Math.max(30, art.r[1] + 5) +
    " " +
    (handX - 3) +
    " " +
    (handY + phase.reach);
  const stepText = [
    "1 · " + (title || art.name),
    "2 · " + phase.name,
    "3 · Contact & control",
    "4 · Push off and reset",
  ][index % 4];
  const person =
    "M" +
    sx +
    " 70 L" +
    sx +
    " " +
    hip +
    " M" +
    sx +
    " 80 L" +
    freeX +
    " " +
    freeY +
    " M" +
    sx +
    " 80 L" +
    handX +
    " " +
    handY +
    " M" +
    sx +
    " " +
    hip +
    " L" +
    leftX +
    " 126 M" +
    sx +
    " " +
    hip +
    " L" +
    rightX +
    " 126";
  return (
    '<figure class="cue-figure"><svg viewBox="0 0 180 145" role="img" aria-label="' +
    guideEscape(art.name + " · " + phase.name) +
    ' illustration"><path d="M12 126H168 M32 126V119 M148 126V119" stroke="#bdcbb5" stroke-width="2"/><path d="' +
    art.path +
    '" fill="none" stroke="#8da66c" stroke-width="2.5" stroke-dasharray="4 4"/><path d="' +
    arrow +
    '" fill="none" stroke="#537c49" stroke-width="3" stroke-linecap="round"/><path d="' +
    person +
    '" fill="none" stroke="#254b3a" stroke-width="5" stroke-linecap="round" stroke-linejoin="round"/><circle cx="' +
    sx +
    '" cy="58" r="10" fill="#d9f28c" stroke="#254b3a" stroke-width="3"/><path d="M' +
    handX +
    " " +
    handY +
    " L" +
    racketTipX +
    " " +
    racketTipY +
    " M" +
    (racketTipX - 4) +
    " " +
    (racketTipY - 5) +
    " Q" +
    (racketTipX + 4) +
    " " +
    (racketTipY - 9) +
    " " +
    racketEndX +
    " " +
    racketEndY +
    '" fill="none" stroke="#9a7444" stroke-width="3" stroke-linecap="round"/><circle cx="' +
    art.sh[0] +
    '" cy="' +
    art.sh[1] +
    '" r="4" fill="#d59d45"/><path d="M128 27l2 5 5 2-5 2-2 5-2-5-5-2 5-2z" fill="#d9f28c"/><text x="12" y="18" fill="#71826b" font-size="9" font-family="sans-serif">' +
    guideEscape(stepText.toUpperCase()) +
    "</text></svg><figcaption>Action-specific sketch · use with the written steps</figcaption></figure>"
  );
}
for (const card of guideCards) {
  const steps = [...card.querySelectorAll(".guidegrid > div")];
  const basic = document.createElement("div");
  basic.className = "guidebasic";
  const cues = steps
    .slice(0, 3)
    .map((step, i) => {
      const title =
        step.querySelector("b")?.textContent.replace(/^0\d\s*·\s*/, "") ||
        "Practice cue " + (i + 1);
      const body = step.querySelector("p")?.textContent.trim() || "";
      const first = body.split(/(?<=[.!?])\s+/)[0] || body;
      return (
        "<li><b>" +
        guideEscape(title) +
        "</b><span>" +
        guideEscape(first) +
        "</span></li>"
      );
    })
    .join("");
  basic.innerHTML =
    '<p class="basic-intro">Start with these key cues. Open the illustrated guide when you want more detail.</p><ol>' +
    cues +
    "</ol>";
  const grid = card.querySelector(".guidegrid");
  if (grid) {
    card.insertBefore(basic, grid);
    grid.classList.add("illustrated-steps");
    steps.forEach((step, i) =>
      step.insertAdjacentHTML(
        "afterbegin",
        cueIllustration(
          i,
          card.id,
          step.querySelector("b")?.textContent.replace(/^0\d\s*·\s*/, ""),
        ),
      ),
    );
  }
}
function setGuideMode(mode) {
  const detailed = mode === "illustrated";
  modeToolbar.querySelectorAll(".mode-button").forEach((button) => {
    const active = button.dataset.mode === mode;
    button.classList.toggle("selected", active);
    button.setAttribute("aria-pressed", String(active));
  });
  modeToolbar.querySelector(".mode-hint").textContent = detailed
    ? "Illustrations are practice cues, not exact form measurements."
    : "Choose a guide to see its cues and related videos.";
  guideCards.forEach((card) => {
    const basic = card.querySelector(".guidebasic"),
      detail = card.querySelector(".illustrated-steps"),
      practice = card.querySelector(".practice");
    if (basic) basic.hidden = detailed;
    if (detail) detail.hidden = !detailed;
    if (practice) practice.hidden = !detailed;
  });
  try {
    localStorage.setItem("shuttleGuideMode", mode);
  } catch {}
}
modeToolbar
  .querySelectorAll(".mode-button")
  .forEach((button) =>
    button.addEventListener("click", () => setGuideMode(button.dataset.mode)),
  );
let savedGuideMode = "basic";
try {
  savedGuideMode =
    localStorage.getItem("shuttleGuideMode") === "illustrated"
      ? "illustrated"
      : "basic";
} catch {}
setGuideMode(savedGuideMode);

/* Technique-specific video recommendations. */
const videoByGuide = {
  "guide-overhead-1": {
    id: "xRv1JLg4NMM",
    tag: "FOREHAND CLEAR",
    title: "Forehand Clear Tutorial · Technique, Timing & Power",
    source: "Badminton Insight",
  },
  "guide-overhead-2": {
    id: "u--taRfMoTs",
    tag: "DROP SHOT",
    title: "Drop Shot Tutorial · Technique and Practices",
    source: "Badminton Insight",
  },
  "guide-overhead-3": {
    id: "F8corkk3GY0",
    tag: "SMASH",
    title: "How To Improve Your Smash In Badminton",
    source: "Badminton Insight",
  },
  "guide-net": {
    id: "RVybgaQYwTI",
    tag: "NET SHOT",
    title: "Forehand Net Shot Tutorial · Footwork, Grip & Contact",
    source: "Badminton tutorial",
  },
  "guide-spin": {
    id: "1p0Nv5-90e8",
    tag: "NET SHOT",
    title: "How To Play A Cross-Court Net Shot",
    source: "Badminton Insight",
  },
  "guide-lift": {
    query: "badminton forehand backhand lift shot tutorial",
    tag: "LIFT",
    title: "Find a forehand & backhand lift demonstration",
  },
  "guide-slice": {
    id: "K32fSOgKcaY",
    tag: "SLICED DROP",
    title: "Slice Drop Shot · 4 Steps To Master This Shot",
    source: "Badminton Insight",
  },
  "guide-drive": {
    id: "VICxkR6BijI",
    tag: "BACKHAND DRIVE",
    title: "How To Perfect Your Backhand Drive",
    source: "Badminton Insight",
  },
  "guide-serve": {
    id: "ZlPxYx7VRGA",
    tag: "BACKHAND SERVE",
    title: "Backhand Serve · Step-by-Step Tutorial",
    source: "Badminton Insight",
  },
  "guide-split": {
    id: "33FPDGytUI8",
    tag: "SPLIT STEP",
    title: "How To Move Faster With The Directional Split Step",
    source: "Badminton Insight",
  },
  "guide-lunge": {
    id: "jF0xTdPpqyc",
    tag: "FOOTWORK & LUNGE",
    title: "5 Tips To Improve Your Footwork In Badminton",
    source: "Badminton Insight",
  },
  "guide-rearfoot": {
    id: "jF0xTdPpqyc",
    tag: "REAR-COURT FOOTWORK",
    title: "5 Tips To Improve Your Footwork In Badminton",
    source: "Badminton Insight",
  },
  "guide-six": {
    id: "jF0xTdPpqyc",
    tag: "COURT MOVEMENT",
    title: "5 Tips To Improve Your Footwork In Badminton",
    source: "Badminton Insight",
  },
};
const generalVideos = [
  {
    id: "jF0xTdPpqyc",
    tag: "FOOTWORK",
    title: "5 Tips To Improve Your Footwork In Badminton",
    source: "Badminton Insight",
  },
  {
    id: "u--taRfMoTs",
    tag: "DROP SHOT",
    title: "Drop Shot Tutorial · Technique and Practices",
    source: "Badminton Insight",
  },
  {
    id: "F8corkk3GY0",
    tag: "SMASH",
    title: "How To Improve Your Smash In Badminton",
    source: "Badminton Insight",
  },
];
const watchSection = document.createElement("section");
watchSection.className = "watch-section";
watchSection.setAttribute("aria-labelledby", "watchHeading");
function renderTechniqueVideos(guideId = "") {
  const guide = initialGuideCards.find((card) => card.id === guideId);
  const title = guide?.querySelector("h2")?.textContent.trim();
  const videos = guideId
    ? [
        videoByGuide[guideId] || {
          query: title + " badminton technique tutorial",
          tag: "TECHNIQUE GUIDE",
          title: title + " · video demonstrations",
        },
      ]
    : generalVideos;
  const cards = videos
    .filter(Boolean)
    .map((video) => {
      const href = video.id
        ? "https://www.youtube.com/watch?v=" + video.id
        : "https://www.youtube.com/results?search_query=" +
          encodeURIComponent(video.query);
      const thumb = video.id
        ? '<span class="watch-thumb"><img src="https://img.youtube.com/vi/' +
          video.id +
          '/hqdefault.jpg" alt="" loading="lazy"><span class="watch-play" aria-hidden="true">▶</span></span>'
        : '<span class="watch-thumb watch-search-thumb" aria-hidden="true"><span>▶</span></span>';
      return (
        '<a class="watch-card" href="' +
        href +
        '" target="_blank" rel="noopener noreferrer">' +
        thumb +
        '<span class="watch-copy"><span class="watch-tag">' +
        video.tag +
        "</span><b>" +
        video.title +
        "</b><small>" +
        (video.id
          ? "Watch on YouTube ↗"
          : "Search matching videos on YouTube ↗") +
        "</small></span></a>"
      );
    })
    .join("");
  watchSection.innerHTML =
    '<div class="watch-heading"><div><div class="eyebrow">WATCH &amp; LEARN</div><h2 id="watchHeading">' +
    (title ? "Videos for " + title : "Technique, in motion") +
    "<span>.</span></h2><p>" +
    (title
      ? "A video matched to this guide. Watch the movement, then return to the practice cues."
      : "Choose any guide above to see a matching demonstration.") +
    '</p></div><span class="watch-source">' +
    (title ? "Selected technique" : "Selected Badminton Insight tutorials") +
    '</span></div><div class="watch-grid">' +
    cards +
    '</div><p class="watch-note">Videos open on YouTube in a new tab. Shuttle Lab does not host or control this content.</p>';
}
renderTechniqueVideos();
document.querySelector("#library").append(watchSection);
guidePicker.addEventListener("change", () => {
  if (selectedGuide) {
    const card = document.getElementById(selectedGuide);
    if (card) {
      card.after(watchSection);
      renderTechniqueVideos(selectedGuide);
    }
  } else {
    document.querySelector("#library").append(watchSection);
    renderTechniqueVideos();
  }
});
