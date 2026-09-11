# Itachi — Shadow of the Crows

## Three visual directions considered

### Theme Name: Crimson Thunder Editorial
Very Brief Intro: A Japanese ink-noir treatment with the pacing of a film title sequence: near-black panels, blood-red punctuation, and violet storm light. The scroll becomes the ritual.
Probability: 0.07

### Theme Name: Moonlit Shrine Minimalism
Very Brief Intro: A quieter, museum-like interpretation with pale moonstone surfaces, ink-wash silhouettes, and deliberate stillness. The drama comes from restraint rather than volume.
Probability: 0.03

### Theme Name: Violet Signal / Night Raid
Very Brief Intro: A tense, modern tactical interface language built from coded wayfinding, scanline textures, and electric violet accents. It feels like a forbidden archive opening in real time.
Probability: 0.09

## Chosen approach: Crimson Thunder Editorial

### Design Movement
Japanese ink-noir fused with cinematic title-sequence design and a light touch of brutalist editorial typography.

### Core Principles
1. **The scroll is the ritual.** Every section must feel like a deliberate stage in the summoning: arrival, alignment, ignition, reveal.
2. **Darkness carries hierarchy.** Near-black space is never empty; it is used to make crimson, silver, and violet moments feel earned.
3. **Motion has weight.** Elements enter with inertia, hold tension, then release. No decorative bobbing or generic easing.
4. **Graphic shapes frame the myth.** Rails, corner labels, thin rules, and cropped type behave like an editorial film title system, not a dashboard.

### Color Philosophy
The base is a layered charcoal-black rather than a flat black so the page retains photographic depth. The signature color is **Kurenai Pulse** (#c5243d), a restrained crimson that implies danger, memory, and the red moon without becoming a neon accent. Violet lightning (#9e8cff) is reserved for supernatural energy and is always surrounded by cold silver to keep it luminous. Ash white (#e6e2dc) carries copy so the page feels printed rather than digitally glowing.

### Layout Paradigm
An asymmetric, full-bleed vertical stage with anchored side rails and centered ritual moments. Hero copy lives in a left editorial column, the storm scene is allowed to spill beyond the viewport, and the finale uses layered depth rather than a card grid. Each stage is a tall scroll chapter with a sticky visual plane and content that crosses the plane.

### Signature Elements
1. A thin **ritual rail** with kanji, chapter numbers, and a crimson progress needle.
2. **Cropped vertical labels** and microcopy that read like notes on a film contact sheet.
3. A **crescent / crow-feather mark** that appears in the header and closing seal.

### Interaction Philosophy
Interactions should feel like touching a controlled artifact. Hovering illuminates only the relevant label or rule. Scroll is the primary gesture: the viewer is not clicking through scenes, they are physically advancing the ritual. The scroll indicator stays visible but quiet, and the only explicit action is a “begin descent” cue that moves the viewer to the first chapter.

### Animation
The hero breathes with a slow background scale and grain drift. Hands arrive from opposite sides using scroll-linked transforms with a slight overshoot and a dark red energy trace. The hand sign holds briefly at center while a canvas lightning engine emits branching strikes, distant sheet flashes, and small particles. The temple rises at a slower parallax rate than the character, while crows and mist move at different speeds to create a layered depth stack. Respect `prefers-reduced-motion` by removing non-essential movement, keeping only opacity changes and an accessible static storm state.

### Typography System
Display: **Bebas Neue** for condensed cinematic headlines and chapter numerals. Editorial body: **DM Sans** for readable copy and UI labels. Japanese accents use the system sans stack with `font-feature-settings: "palt" 1` where supported. Headlines are uppercase, tightly tracked, and broken across lines; body copy stays sentence case with generous leading. Use italic serif sparingly for one-line vows or quotations to bring in a human, memorial tone.

### Brand Essence
**Positioning:** A scroll-driven memorial to a shinobi legend for viewers who want a cinematic, tactile web experience instead of a static character page.

**Personality:** severe, poetic, controlled.

### Brand Voice
Headlines are short, declarative, and image-led. CTAs are invitations into a scene, never sales language. Microcopy sounds like a director’s note or archive annotation.

Example headline: “THE STORM REMEMBERS.”

Example CTA: “ENTER THE RAIN.”

### Wordmark & Logo
The mark is a sharp crow feather wrapped around a small crimson eclipse, treated as a seal rather than a mascot. The wordmark uses a custom-styled narrow uppercase lockup with a split baseline so it feels typeset for a title card, never a default brand font.

### Signature Brand Color
**Kurenai Pulse — #c5243d**

## Reference notes

The provided JJK-Sakuna repository describes a vertical “domain expansion” scroll experience with a looping hero video, kanji rails, opposite-side hand assets, a large centered hand sign, code-generated lightning, and a final temple + full-body character reveal with parallax. Its README explicitly calls out a canvas lightning engine rather than image-based lightning. This project keeps that pacing and staging, but reinterprets the subject as an original Itachi-inspired shinobi memorial and uses procedural effects in the page itself.

Current browser guidance reviewed: CSS scroll-driven animations bind animation values to a scroll timeline, while `requestAnimationFrame` remains useful for a procedural canvas loop and a throttled passive scroll fallback. Background video should use `autoplay`, `muted`, `loop`, and `playsInline`; muted video is the most reliable path for autoplay across browsers.

Media sourcing note: the Mixkit storm page is accessible for reference but did not expose a direct media URL in the sandbox page markup, and common guessed asset URLs returned HTTP 403 to command-line validation. The implementation therefore keeps the hero `<video>` pointed at a public, browser-friendly remote source with a generated atmospheric image fallback, while all lightning remains canvas-generated inside the page.

Real-media replacement research: a concrete Tenor page exposes a real 9-second, 320x180 Itachi Sharingan GIF at `https://media1.tenor.com/m/pdKjJd_vR5IAAAAd/itachi-sharingan.gif`, with a related moonlit silhouette GIF at `https://media.tenor.com/6j0SImNS50UAAAAM/itachi.gif`. These are actual animated assets, not CSS drawings. The page also exposes Tenor's HD GIF and MP4 variants through its media controls; local copies should be preferred in the web project so playback does not depend on hotlink behavior.

Additional verified sources: GIPHY's Susanoo/Itachi explore page exposes real animated Itachi clips, and GIFDB exposes a direct 896×500 Susanoo GIF at `https://media.gifdb.com/itachi-uchiha-sasuke-uchiha-susanoo-ylnr4noso7s87gik.gif`. The GIFDB page preview visibly shows Itachi and Susanoo in a stormy scene and provides a direct download link, making it a strong replacement for the current CSS Susanoo drawing.

Distinct eye-state research: Tenor's `Itachi Look My Eyes` page provides `https://media1.tenor.com/m/HNKNZQRVfIsAAAAd/itachi-look-my-eyes.gif` (498×348, 2.5 seconds), a close-up eye/face transition. Tenor's `Mangekyou Sharingan Itachi Uchiha` page provides `https://media1.tenor.com/m/brABlzlHDZ8AAAAd/mangekyou-sharingan-itachi-uchiha.gif` (498×241, 2.9 seconds), a visibly distinct Mangekyō close-up. These will be stored locally as separate chapter media alongside the existing Sharingan and blood-tear GIFs.

Blood-tear research: the Tenor `Itachi Crying` results page exposes `https://media.tenor.com/G1lhzY_DD1wAAAAM/itachi-uchiha-sharingan.gif` as a distinct Itachi image of blood coming from the eyes, plus `https://media.tenor.com/abK4T-9alZQAAAAM/sasuke-itachi.gif` as a rain/blood variant. The first is the selected source for chapter 6.

Eye-order correction: Tenor's `Itachi Itachi Uchiha` page exposes `https://media1.tenor.com/m/jW9x6YlCmbUAAAAd/itachi-itachi-uchiha.gif` (300×200, 0.9 seconds), a close-up rain shot used as the new normal-eye opening state before the three-tomoe asset.
