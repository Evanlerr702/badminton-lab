# Shuttle Lab

[Open Shuttle Lab](https://evanlerr702.github.io/badminton-lab/) · [View the source](https://github.com/Evanlerr702/badminton-lab)

Shuttle Lab helps badminton players review a practice clip and choose what to work on next. Explore 13 technique guides, watch demonstrations, or pause a recording to see a pose overlay and feedback on your racket arm.

## Practice tools

- Choose the front or rear camera before recording. A five-second countdown gives you time to move into position. Select three seconds or zero for a shorter start. Camera selection depends on hardware and browser support.
- **Find peak reach** samples roughly ten frames per second using MediaPipe Full in VIDEO mode. It selects the highest clearly visible racket wrist above the shoulder and runs the frame analysis. Verify the suggestion manually. The peak may occur away from contact, particularly with multiple swings. Crop out other players first.
- The Full model preloads after the clip opens. Manual review uses IMAGE mode. For a side view, select the direction the player faces on screen. The signed wrist offset uses projected torso length as its unit (positive means ahead). It does not locate the shuttle. Torso tilt is measured from vertical and knee bend from a straight leg. Hidden joints may have no reading.
- **My history** lists frame times and measurements. **My progress** groups elbow angles by shot and local clip date, averaging all reviewed frames for that day. Angles describe posture, not improvement scores. Old records retain their original fields.
- Choose two **Compare** boxes for side-by-side playback. Seek each clip independently before playing together. Export JSON for a portable copy of measurements and metadata only. Videos are excluded. Storage estimates cover this site. Clearing history requires confirmation and permanently removes local clips and reviews.

## Try a forehand clear

1. Open **Video analysis**, select **Clear** and choose the hand holding your racket. **Drop** and **Smash** are also supported.
2. Choose **Record a clip** or **Upload a video**. For a clear view, film one player from the side in good light. Keep the head, wrists and feet in frame. A 5–15 second clip works well.
3. Play the clip at **1×**, **0.5×** or **0.25×**. Pause as close as possible to the moment the racket meets the shuttle.
4. Click **Analyze this frame**. Compare the skeleton overlay with the video and read **Frame feedback**. Move the playhead and analyze again to compare another moment.
5. Open **View technique breakdown** to review preparation, contact and recovery. Pick one cue to try on court.

The getting-started tour runs on first use. Open the profile menu to replay it, change your display name or access **My history**.

## Technique library

Use **Choose a guide** to jump to a technique, or filter by category. **Basic** gives quick cues. **Illustrated Guide** adds step-by-step diagrams. Expand the practice sections where available for common mistakes, corrections and drills.

| Category | Guides |
| --- | --- |
| Rear court | Forehand clear, forehand drop, forehand smash, forehand sliced drop |
| Net play | Forehand and backhand net shots, spinning net shot, forehand and backhand lifts |
| Footwork | Split step, net lunge and recovery, rear-court chasse and crossover steps, six-point footwork |
| Midcourt & serving | Drives and compact returns, backhand short serve |

**Watch & Learn** links to selected tutorials. Choosing a guide updates the recommendations. Links open a video or a matching search on YouTube in a new tab.

## How frame feedback works

MediaPipe Pose Landmarker locates body landmarks in the selected frame. JavaScript uses the racket-hand selection to choose the shoulder, elbow and wrist, calculates the elbow angle, compares wrist height with shoulder height and measures shoulder-line tilt. Canvas draws the visible joints and connections over the video.

The clear, drop and smash share posture measurements and have individual practice cues and drills. You select the stroke and contact frame yourself. The 140° elbow threshold is a prompt for closer review. Camera angle and perspective affect the measurements, and a single frame cannot establish swing timing, grip, racket-face angle, shuttle flight or landing accuracy. The other ten guides support manual review.

## Video and local history

- **Files** — MP4, MOV or WebM, up to 30 seconds and 100 MB. Playback depends on browser codec support. Try H.264 MP4 if a clip will not play.
- **Camera** — Recording requests camera access and captures video without audio. If recording is unavailable or permission is denied, import an existing clip.
- **Storage** — When browser storage is available, Shuttle Lab automatically saves imported and recorded clips and their frame measurements in IndexedDB. **My history** shows the date, duration, shot and review count. Choose **Review clip** to reopen a recording or **Delete** to remove it.
- **Privacy** — Practice videos are processed in the browser. The app has no video upload endpoint. The display name is a local preference. History stays in the same browser profile on the same device and site address. Changing sites or devices does not transfer it. Clearing site data can erase it.
- **Connectivity** — The pose library, model, web font and YouTube resources load from external services. If the model fails to load, check your connection. If a pose is unclear, choose a well-lit frame with one player and unobstructed shoulders, racket arm and hips.

## Run locally

With Node.js installed, run the following from the repository root.

```sh
node server.cjs
```

Open [localhost on port 4173](http://127.0.0.1:4173/). No package installation or API key is required.

## Project structure

The entry module app.js coordinates shared state. data.js holds the common shot definitions and drills. recorder.js manages camera capture, pose.js manages both inference modes and the overlay, history.js handles IndexedDB and comparisons, and tour.js controls onboarding and profile preferences. The local server is unnecessary on GitHub Pages.


| File | Responsibility |
| --- | --- |
| [index.html](index.html) | Analysis workspace, video controls, profile, tour and history layout |
| [style.css](style.css) | Responsive layouts, guide illustrations and interface styling |
| [app.js](app.js) | Module setup, clip loading, playback and navigation |
| [library.js](library.js) | Guide data, filters, view modes and tutorial links |
| [server.cjs](server.cjs) | Local static file server |

GitHub Pages publishes the repository root from `main`. After merging or pushing changes, check [Actions](https://github.com/Evanlerr702/badminton-lab/actions) for the latest Pages deployment.

## Project background

Our user wants to understand their badminton movements in order to practice more deliberately between coaching sessions.

This course project was developed with AI assistance for implementation and drafting instructional content. The pose cues are experimental and still need validation against real practice footage and coach feedback.

## References

- [MediaPipe Pose Landmarker](https://ai.google.dev/edge/mediapipe/solutions/vision/pose_landmarker/web_js)
- [Badminton Canada Shuttle Time lessons](https://shuttletime.ca/about/our-vineyard/)
- [Badminton Bible: rearcourt deception](https://www.badmintonbible.com/tactics/singles/deception/rearcourt)

External dependencies and reference material retain their respective licenses.
