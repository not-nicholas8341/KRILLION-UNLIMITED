# Deepdrop motion design

## Dive Transition Animation

I played a seven-question daily round on [Krillion](https://krillion.io/) on December 16, 2026 in an isolated Chromium session via Playwright MCP. The viewport was 800 × 600 CSS pixels with motion enabled. The stage measured 800 × 510. Times start at click or Enter keydown. I sampled camera position on animation frames, read CSS effects via the Web Animations API, recorded Web Audio start calls and sampled the water canvas and overlay opacities every 100 ms.

### Layers and camera

The scene held an 800 × 600 sea canvas at z-index 0, an absolutely positioned 14,800 px world at 1 and an 800 × 510 foreground canvas at 2. The world included a surface, landmarks, question, depth markings and floor. Its inline `translate3d` moved continuously. The stage reported visible overflow. Neither the stage nor the world had a computed CSS background image.

The HUD remained anchored above the scene. The answer dock left independently. During travel the submitted answer and bubbles stayed in view as depth markings passed upward. Dim, vignette, edge, flash and scanline layers were separate elements. The in-stage SVG was the 20 × 16 sound icon.

Start and next-question movement peaked mid-travel. Submission produced an initial camera adjustment followed by score-dependent travel. The return was fastest near the beginning. A small bob continued at rest. The samples below describe the camera path. They cannot identify a unique easing equation.

### Measured sequence

| Action | World top in CSS px | Choreography |
| --- | --- | --- |
| Begin | +349 at 0 s, +336 at 1 s, +275 at 1.5 s, +196 at 2 s, +164 at 3 s, +120 at 3.28 s | Sound at 237 ms, HUD and countdown, prompt entrance at 725 ms, input at 3,276 ms |
| Submit for 100 m | +123 at 0 s, +26 at 0.5 s, +13 at 1.5 s, 0 at 3 s, −2 at 3.5 s | Dock gone by 105 ms, prompt exit at 577 ms, line flash at 2,061 ms, result at 3,545 ms, button at 3,560 ms |
| Next question | −9 at 0 s, −20 at 1 s, −43 at 1.5 s, −60 at 2.5 s, −103 at 3.25 s | Depth held at 100 m. Prompt entrance at 480 ms, input at 3,031 ms |
| Submit for 850 m | −101 at 0 s, −222 at 1 s, −603 at 2 s, −1,410 at 3 s, −1,692 at 4 s, −1,708 at 4.5 s | Dock gone by 118 ms, exit at 584 ms, five line pulses from 684 to 3,967 ms, result at 4,436 ms |
| Last answer for 300 m | −3,399 at 0 s to −3,899 at 3.25 s | Result at 3,154 ms, then a return-to-surface control |
| Return from 2,050 m | −3,902 at 0 s, −2,422 at 1 s, −1,148 at 2 s, −345 at 3 s, +101 at 4 s, +295 at 5 s, near +345 at rest | Sound at 9 ms, HUD fades over 500 ms. Results appear during ascent. Seven 500 ms ease-out entries started between 188 and 707 ms. |

### CSS and water

| Observed effect | Duration | Keyframe or transition timing |
| --- | ---: | --- |
| Prompt entry | 700 ms | Y +46 px, scale 0.92 and opacity 0 to rest with cubic-bezier(0.2, 1.5, 0.4, 1) |
| Prompt exit | 600 ms | Ease-in to Y −28 px, scale 0.9, opacity 0 and 2 px blur |
| Result entry | 800 ms | Scale 0.5 and opacity 0 to rest with cubic-bezier(0.2, 1.7, 0.4, 1) |
| Next control | 500 ms | Y +30 px and opacity 0 to rest with cubic-bezier(0.34, 1.56, 0.64, 1) |
| Peripheral motion | 280–2,000 ms | 280 ms stepped scanline pulse, 550–600 ms opacity transitions on markers and 2,000 ms ease on the vignette |

At 33% width and 46% height the sea canvas sampled approximately RGB (221,240,247) at the surface, (22,68,105) at the first question, (34,90,131) at 100 m, (9,20,38) at 950 m and (6,11,21) at 2,050 m. The first shallow move exposed brighter water at that point. The radial vignette faded from transparent at 55% to dark navy at the edge, with element opacity rising from 0.25 to 0.72. A separate dim layer reached full element opacity during the 850 m descent and cleared by the reveal. These are point samples and vary as the scene moves.

### Audio

Opening and advancing scheduled a 1.2 s buffer, a sine and two triangle oscillators, with the last triangle scheduled 220 ms later. Submission triggered an immediate oscillator, followed by a 1.4 s buffer and two tones around 80–100 ms. On the 850 m answer, tone calls at 651, 1,251, 1,868, 2,534 and 3,934 ms preceded the corresponding line pulses by about two frames. The landing had a separate cue. Return scheduled a 1.7 s buffer and a sine. These are API timestamps. Audible onset and exact waveform were not measured.

### Deepdrop implementation

Deepdrop uses its own submarine, scenery and synthesized audio. The local design keeps camera travel independent of the meters earned, so changing questions can move the water without awarding any points.

The shared clock in `dist/transition.js` drives the foreground, distant reef, question controls, depth readings and audio cues. Launch takes 2.4 seconds. A new question takes 1.95 seconds. A skip takes 1.55 seconds and a scored descent takes 2.08 seconds plus 1.35 ms per meter gained. Results become interactive while the water is still rising. Gameplay time starts when the answer field becomes available.

Deepdrop follows the system motion preference until the player chooses **Dive motion** on the title screen or **Animate dive transitions** in Help. The choice is saved for the game in that browser. Use `?motion=on` or `?motion=off` to preview either path without changing the saved setting.
