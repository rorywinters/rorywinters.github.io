---
title: A Sunset with the Sky Texture Sun
program: Blender 5.3
foldintro: yes
blurb: In Blender 5.3 the Sky Texture's sun disc lights the scene in EEVEE too. Build a sky, lower the sun to make a sunset, and watch the shadows stretch. About 12 minutes.
---
The **Sky Texture** makes a realistic sky from a few numbers. In 5.3 its glowing sun disc now fully works in EEVEE, lighting your scene like a real sun. You make a sky, then drop the sun toward the horizon for a sunset with long orange shadows. These steps are for Blender 5.3.

**The Blender 5.3 series:** [Interface 0 · Make an H Two Different Ways](../s01-sidebar-search-outliner/) · [Interface 1 · Create a Snowman: the Move, Scale and Transform Tools](../b01-snowman/) · [Rigging 0 · A Swaying Candle Flame](../r00-candle-flame/) · [Rigging 1 · An Inflatable Tube Man](../r01-tube-man/) · [Rigging 2 · A Swimming Piranha](../r02-piranha-swim/) · [Rigging 3 · A Walking Spider](../r03-spider-walk/) · [Rigging 4 · Spider Control Circles](../r04-spider-control-circles/) · [Rigging 5 · Linked Legs: the Spider Walks in a Straight Line](../r05-spider-linked-legs-walk/) · [Interface and Modelling 0 · The New Quad Sphere](../s02-quad-sphere/) · [Interface and Modelling 1 · Exact Sizes in Edit Mode and Snapping to Origins](../s03-edit-dimensions-snap-origin/) · [Interface and Modelling 2 · Round Windows with Built-in Loop Tools](../s04-round-window-looptools/) · [Interface and Modelling 3 · Sticky Notes for Your Nodes: the Comment Node](../s11-comment-node-notes/) · [Effects and Editing 0 · Glow with Scene Effects: Bloom and Vignette](../s05-bloom-vignette-effects/) · [Effects and Editing 1 · A Film Look: Grain, Chromatic Aberration and Effect Order](../s06-film-look-effect-order/) · [Effects and Editing 2 · Make Your Own Scene Effect](../s20-make-your-own-scene-effect/) · [Effects and Editing 3 · Ripple Editing in the Video Sequencer](../s07-ripple-editing/) · [Grease Pencil Drawing 0 · Grease Pencil: Fix Lines Without Leaving Draw Mode](../s15-grease-pencil-edit-while-drawing/) · [Grease Pencil Drawing 1 · Grease Pencil: The Carver Cookie Cutter](../s16-grease-pencil-carver/) · [Grease Pencil Drawing 2 · Grease Pencil: Fill Many Spaces and Gradient Colours](../s17-grease-pencil-multi-fill-gradient/) · [Cameras, Light and Shading 0 · Clay Renders with Ray-Traced Shadows in Solid Mode](../s12-clay-shadows-solid-mode/) · Cameras, Light and Shading 1 · A Sunset with the Sky Texture Sun (this lesson) · [Cameras, Light and Shading 2 · Real-Time Cycles with the DLSS Denoiser](../s14-realtime-cycles-dlss/) · [Cameras, Light and Shading 3 · Fisheye and 360° Shots in EEVEE](../s08-eevee-fisheye-360/) · [Cameras, Light and Shading 4 · A Rainbow Prism with Glass Dispersion](../s09-glass-dispersion-rainbow/) · [Cameras, Light and Shading 5 · Frosted, Streaky Glass with Anisotropy](../s18-frosted-streaky-glass/) · [Cameras, Light and Shading 6 · Cartoon Shading with Material Lighting Nodes](../s10-toon-shading-light-nodes/) · [Animation 0 · Copy Animation from One Object to Another](../s19-copy-world-space-animation/) · [Animation 1 · Fix a Flipping Spin by Converting Rotation Modes](../s21-convert-rotation-modes/) · [Animation 2 · Spell Book 1 (Simple): Open the Cover and Light the Words](../s23-spell-book-open-glow/) · [Animation 3 · Spell Book 2 (Intermediate): Writing That Lights Up Letter by Letter](../s24-spell-book-write-on/) · [Animation 4 · Spell Book 3 (Expert): One Magic Dial, Drivers and a Rising Rune Circle](../s25-spell-book-magic-drivers/) · [Simulation and Geometry Nodes 0 · Waving Canadian Flag](../b02-waving-canadian-flag/)

### About this lesson

- **Learning objective:** We are learning to light a scene with a physical sky and control the time of day.
- **Prior knowledge:** [Clay Renders](../s12-clay-shadows-solid-mode/) (the clay scene, rendering)
- **File you need:** your clay scene, or any scene with a floor and a few objects
- **Time:** about 12 minutes

### Success criteria

- I can set the World to a Sky Texture with the sun disc on.
- I can change the sun's height and direction for midday and sunset.
- I can render a sunset in EEVEE.

### Key vocabulary

| Word | Meaning |
| --- | --- |
| **World** | The surroundings of the scene: the sky colour and light that wrap around everything. |
| **Sky Texture** | A World setting that builds a real-looking sky from the sun's position. |
| **Sun disc** | The bright circle of the sun in the sky. In 5.3 it lights the scene in EEVEE. |
| **Elevation** | How high the sun is above the horizon, in degrees. |

### Colour key

| Colour | Meaning |
| --- | --- |
| Green | Safe to change. No real effect on speed. |
| Amber | Raises the load a little. Fine at the values given. |
| Red | Use with caution. Big effect on speed or memory. |

This lesson has no amber or red settings.

### Where things are

| Thing | Where on the screen |
| --- | --- |
| **World Properties** | Properties editor, the red globe icon |
| **Viewport Shading** buttons | 3D Viewport header, top-right. The last circle is Rendered. |

```brief
Part 1 · A sky
1 · Sky | World Properties → Surface: Background → Color: Sky Texture | Sun Disc on · delete the Light
Part 2 · Midday
2 · Noon | Sun Elevation 60° · Rendered view | short shadows, blue sky
Part 3 · Sunset
3A · Low sun | Sun Elevation 3° · Sun Rotation turn toward the camera | long orange shadows
3B · Render | Render Engine EEVEE · F12 · save sunset.png
Extra · Finished early? (optional)
Night | Elevation −5° · add a Point light as a lamp
```

## Part 1 · A sky

1. Open your clay scene (or any scene with a floor and shapes). Open **Render Properties** and set **Render Engine** to **EEVEE**.
2. Click the **Light** in the Outliner and choose **Object → Delete** ![Delete icon](../../assets/blender5.3/icon-delete-x.png). The sun in the sky will light the scene instead.
3. Open **World Properties**. Under **Surface**, click the round button beside **Color** and choose **Sky Texture**.
4. Make sure **Sun Disc** is ticked.

- [ ] The World uses a Sky Texture with Sun Disc ticked

## Part 2 · Midday

| Sky Texture | Value |
| --- | --- |
| Sun Elevation | `60`° |

1. Click the **Rendered** ![Rendered icon](../../assets/blender5.3/icon-shading-rendered.png) viewport shading button. The background is a blue sky, and the scene is lit.
2. Set **Sun Elevation** to `60`. The sun is high: shadows are short and the light is white.

- [ ] Rendered view shows a blue sky and short shadows

## Part 3 · Sunset

### 3A · Drop the sun

| Sky Texture | Value |
| --- | --- |
| Sun Elevation | `3`° |
| Sun Rotation | turn until shadows point toward the camera |

1. Set **Sun Elevation** to `3`. The sky turns orange and pink near the horizon, and shadows get very long.
2. Drag **Sun Rotation** slowly. Watch the shadows swing around. Stop when they stretch toward the camera and the sun glows behind your shapes.

Before 5.3, EEVEE didn't fully use the sun disc, so the sun looked flat. Now it lights the scene the same way Cycles does.

### 3B · Render it

1. Choose **Render → Render Image**. (Shortcut: F12) Save it with **Image → Save As** as `sunset.png`.

- [ ] Long orange-lit shadows stretch across the floor
- [ ] **sunset.png** is saved

## Extra · Finished early?

Optional. Set **Sun Elevation** to `-5` (the sun has set). Add a **Point** light with a warm colour as a street lamp and render `night.png`.

## Troubleshooting

| Problem | Fix |
| --- | --- |
| No Sky Texture choice | Click the small round button beside **Color**, not the colour box itself. |
| The scene is very dark | Raise **Sun Elevation**, or check Sun Disc is ticked. |
| The sky is fine but the old Light is still lighting things | Delete the Light from the Outliner. |
| Shadows point away from the camera | Change **Sun Rotation**. |
