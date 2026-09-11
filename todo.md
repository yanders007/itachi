# Revision checklist

- [x] Replace broken generated image URLs with validated public image URLs or project-hosted copies.
- [x] Source and validate at least eight distinct scene images for the extended narrative.
- [x] Extend the scroll sequence from the current three-part ritual into eight or more chapters.
- [x] Add reliable fallback behavior when any external image or video fails to load.
- [x] Preserve procedural lightning, storm particles, parallax, reduced-motion support, and responsive layout.
- [x] Run asset-loading checks, type checking, production build, and desktop/mobile visual verification.

## Motion smoothing pass

- [x] Add a smoothed scroll playhead that follows native scroll without chapter snapping.
- [x] Replace abrupt chapter opacity jumps with continuous neighboring crossfades.
- [x] Interpolate heading, image, silhouettes, and storm intensity from the same playhead.
- [x] Tune mobile transition timing and respect reduced-motion behavior.
- [x] Re-run build and visual checks, then save a new checkpoint.

## Launch cinematic pass

- [x] Add a prominent launch button that starts and replays the cinematic.
- [x] Add the rear Akatsuki-cloak opening and smooth eye close-up progression.
- [x] Animate normal eyes through three tomoe, rapid rotation, and Mangekyō state.
- [x] Add blood tears, Susanoo activation, moonlit pole silhouette, and disappearance.
- [x] Validate timing, reduced motion, mobile layout, and production build.

## Real-media cinematic pass

- [x] Source a real Itachi rear/cloak image or short clip for the opening.
- [x] Source a real close-up eye asset for normal-to-Sharingan-to-Mangekyō states.
- [x] Source a real Itachi/Susanoo image, GIF, or short video for the activation beat.
- [x] Download assets into project storage and validate every URL locally and through the live preview.
- [x] Remove the hand-drawn CSS eye and Susanoo placeholders.
- [x] Preserve launch timing, replay, reduced-motion, mobile playback, and fallbacks.

## Eight-chapter horizontal story pass

- [ ] Define the eight story chapters and assign the existing real media to each one.
- [ ] Replace the detached chapter imagery with the same launch-sequence media.
- [ ] Build a horizontal scroll stage where each chapter occupies a full-screen panel.
- [ ] Add narrative copy, chapter labels, and transitions that connect the scenes.
- [ ] Keep the launch button and cinematic overlay synchronized with chapter media.
- [ ] Validate desktop/mobile chapter flow, media loading, and production build.

## Itachi quote layer

- [x] Add one short Itachi quotation to each of the eight story chapters.
- [x] Fade quotes in and out with the same horizontal chapter focus value.
- [x] Keep quote contrast, attribution, and line length readable on desktop and mobile.
- [x] Respect reduced-motion behavior and validate the production build.

## Distinct Sharingan progression

- [x] Source distinct real media for normal eyes, three tomoe, Mangekyō, and blood tears.
- [x] Upload and validate each eye-state asset through the live project storage.
- [x] Bind chapters 3–6 to separate assets and preserve their visual transition order.
- [x] Remove repeated-media duplication and keep Susanoo as the next unique chapter.
- [x] Re-run responsive visual checks and production build.

## Mangekyō flash and tomoe rotation

- [x] Add a red flash exactly at the Mangekyō threshold.
- [x] Rotate only the three-tomoe chapter media with smooth accelerated easing.
- [x] Mirror the same timing in the launch cinematic eye stack.
- [x] Keep reduced-motion behavior safe and validate build/output.

## Eye-order correction

- [x] Make the normal-eye media the first close-up state.
- [x] Fade the three-tomoe Sharingan in after the normal eyes instead of before it.
- [x] Preserve the separate rotation, Mangekyō flash, and blood-tear stages.
- [x] Re-run the build and visual validation, then save a revised checkpoint.

## Eye zoom and blood distortion

- [x] Add a progressive zoom to the normal-eye layer before the tomoe transition.
- [x] Add a short screen distortion pulse at the blood-tear onset.
- [x] Keep the effects isolated from the other eye states and safe in reduced motion.
- [x] Re-run build and responsive visual validation, then save a checkpoint.

## Cinematic exit control

- [x] Add a visible exit button that closes the overlay immediately.
- [x] Preserve replay and continue controls without changing their behavior.
- [x] Support Escape-key close and clear accessible labeling.
- [x] Validate desktop/mobile placement and save a revised checkpoint.
