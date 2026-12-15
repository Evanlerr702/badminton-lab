export const data = {
  clear: {
    title: "Forehand clear",
    desc: "Send the shuttle high and deep to create time to recover.",
    tips: [
      "Turn side-on early and move behind the incoming shuttle.",
      "Reach up to meet the shuttle above and in front of you.",
      "Follow through naturally, regain balance and recover.",
    ],
    steps: [
      "Read the flight and move back side-on. Avoid leaning backward to reach a late shuttle.",
      "Use your non-racket arm to help track the shuttle. Prepare with a naturally bent elbow and relaxed shoulders.",
      "Coordinate body rotation with the swing. Contact comfortably above and in front without locking your elbow.",
      "Let the follow-through continue and regain balance. Check whether the shuttle reaches the rear court.",
    ],
    path: "M110 142 Q140 -30 239 63",
    target: [239, 63],
  },
  drop: {
    title: "Forehand drop",
    desc: "Use a familiar overhead preparation to place the shuttle in the front court.",
    tips: [
      "Prepare like a clear to avoid revealing the shot too early.",
      "Contact above and in front, controlling the racket face and pace.",
      "Keep the action fluid and recover for the next shot.",
    ],
    steps: [
      "Get into position early with a side-on preparation similar to a clear.",
      "Prepare naturally. Avoid suddenly stiffening your shoulder or elbow near contact.",
      "Contact above and in front while controlling pace and racket face. Review the racket itself to assess slicing.",
      "Follow through and recover. Watch the shuttle descend after crossing the net; body posture alone cannot confirm shot quality.",
    ],
    path: "M110 142 Q152 12 230 107",
    target: [230, 107],
  },
  smash: {
    title: "Forehand smash",
    desc: "Hit downward from a suitable high contact point while maintaining balance.",
    tips: [
      "Get into position before setting up side-on.",
      "Meet the shuttle above and in front with coordinated rotation and swing.",
      "Follow through, regain stable footing and recover.",
    ],
    steps: [
      "Check that you have time to get into position. Begin with a standing smash and stay balanced.",
      "Prepare side-on with relaxed shoulders and arms, coordinating rotation with the swing.",
      "Contact above and in front to direct the shuttle downward. Review speed and racket face separately.",
      "Complete the follow-through naturally, regain stable support and prepare for the next shot.",
    ],
    path: "M110 75 Q169 85 248 137",
    target: [248, 137],
  },
};
Object.assign(data.clear, {
  errors: [
    "Move behind the shuttle earlier to reach up without leaning back.",
    "Check your spacing before extending for a deep clear.",
  ],
  drill:
    "Hit six clears toward the rear tramlines. Reset after each shot and record the landing depth.",
});
Object.assign(data.drop, {
  errors: [
    "Try the same high preparation as a clear before softening contact.",
    "Keep the swing flowing and check for early deceleration.",
  ],
  drill:
    "Alternate a clear and a straight drop for six pairs. Compare the preparation and mark where each drop lands.",
});
Object.assign(data.smash, {
  errors: [
    "Get behind the shuttle before directing the shot down.",
    "Try a standing smash with a relaxed arm and a balanced finish.",
  ],
  drill:
    "Play six half-speed standing smashes to one target. Recover to a ready stance after each shot.",
});
