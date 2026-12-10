# Shuttle Lab

A English-language badminton technique learning web app, built with HTML, CSS and JavaScript as a final-project prototype.

## Problem statement

Our user wants to review their badminton movements and understand technique cues in order to practice more deliberately between coaching sessions.

## Features

- Thirteen technique guides, including clears, drops, smashes, net shots, sliced drops, serves and footwork.
- Switch between a concise basic view and an illustrated step-by-step view, with practice diagrams, common mistakes and suggestions.
- Record a short video in the browser or upload one (up to 30 seconds and 100 MB); slow playback is included.
- Save clips and analysis reviews in a personal history stored in the current browser using IndexedDB.
- Single-frame pose detection using MediaPipe, a skeleton overlay and rule-based observations of arm position.
- Responsive English interface.

## Run locally

Install Node.js, then run from this folder:

```sh
node server.cjs
```

Open http://127.0.0.1:4173 in a modern browser. No npm installation or API key is required. Internet access is needed to load the external pose library, model and optional web font.

## Use

1. Select a supported overhead shot and your racket hand.
2. Record a clip with a supported camera or upload a short, single-person practice video.
3. Pause at the suspected contact moment and analyze the frame.
4. Review the observations alongside the technique guide.

## Files and programming concepts

- `index.html`: page structure, video input and controls.
- `style.css`: layout, visual styling and responsive rules.
- `app.js`: selected-shot state, events, file validation, model loading, joint-angle calculation, conditional feedback and canvas drawing.
- `library.js`: structured guide data, loops to render cards and category filtering.
- `server.cjs`: dependency-free local static server.

## Limitations and validation status

This is a learning prototype, not a validated coaching or scoring system. Saved practice history is local to the current browser and is not an authenticated account or cross-device sync. The app analyzes a user-selected frame; it does not automatically identify a stroke or evaluate a full swing. The three overhead-shot options currently share the same posture rules. Other techniques provide instructional guidance only.

Two-dimensional measurements depend on camera angle and landmark visibility. The 140-degree elbow threshold is a heuristic, not a universal technical standard. Racket grip, racket face, contact timing, shuttle trajectory and shot quality require manual review. Real badminton footage and end-to-end model behavior still need validation.

Selected video frames are processed in the browser; the app contains no video upload endpoint. External library/model/font requests require network access.

## AI assistance and course submission

The implementation and instructional draft were developed with AI assistance. The student should explain the code, verify the guidance and document their own decisions and learning. This repository does not replace the required AI transcripts, personal narrative, design artifacts and reflection.

## References

- [MediaPipe Pose Landmarker](https://ai.google.dev/edge/mediapipe/solutions/vision/pose_landmarker/web_js)
- [Badminton Canada Shuttle Time lessons](https://shuttletime.ca/about/our-vineyard/)
- [Badminton Bible: rearcourt deception](https://www.badmintonbible.com/tactics/singles/deception/rearcourt)

External dependencies and reference material retain their respective licenses.
