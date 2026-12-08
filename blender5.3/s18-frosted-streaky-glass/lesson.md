---
title: Frosted, Streaky Glass with Anisotropy
program: Blender 5.3
foldintro: yes
blurb: Cycles in Blender 5.3 lets rough glass blur in one direction, like brushed or ribbed glass. Make a frosted glass panel and stretch its blur sideways and up. About 12 minutes.
---
Frosted glass blurs what's behind it evenly. Real ribbed or brushed glass blurs more in one direction, making streaks. In 5.3, Cycles glass can do this with **anisotropy**. You put a glass panel in front of some colourful objects and stretch the blur. These steps are for Blender 5.3.

**The Blender 5.3 series:** [Interface 0 · Make an H Two Different Ways](../s01-sidebar-search-outliner/) · [Interface 1 · Create a Snowman: the Move, Scale and Transform Tools](../b01-snowman/) · [Rigging 0 · A Swaying Candle Flame](../r00-candle-flame/) · [Rigging 1 · An Inflatable Tube Man](../r01-tube-man/) · [Rigging 2 · A Swimming Piranha](../r02-piranha-swim/) · [Rigging 3 · A Walking Spider](../r03-spider-walk/) · [Rigging 4 · Spider Control Circles](../r04-spider-control-circles/) · [Rigging 5 · Linked Legs: the Spider Walks in a Straight Line](../r05-spider-linked-legs-walk/) · [Interface and Modelling 0 · The New Quad Sphere](../s02-quad-sphere/) · [Interface and Modelling 1 · Exact Sizes in Edit Mode and Snapping to Origins](../s03-edit-dimensions-snap-origin/) · [Interface and Modelling 2 · Round Windows with Built-in Loop Tools](../s04-round-window-looptools/) · [Interface and Modelling 3 · Sticky Notes for Your Nodes: the Comment Node](../s11-comment-node-notes/) · [Effects and Editing 0 · Glow with Scene Effects: Bloom and Vignette](../s05-bloom-vignette-effects/) · [Effects and Editing 1 · A Film Look: Grain, Chromatic Aberration and Effect Order](../s06-film-look-effect-order/) · [Effects and Editing 2 · Make Your Own Scene Effect](../s20-make-your-own-scene-effect/) · [Effects and Editing 3 · Ripple Editing in the Video Sequencer](../s07-ripple-editing/) · [Grease Pencil Drawing 0 · Grease Pencil: Fix Lines Without Leaving Draw Mode](../s15-grease-pencil-edit-while-drawing/) · [Grease Pencil Drawing 1 · Grease Pencil: The Carver Cookie Cutter](../s16-grease-pencil-carver/) · [Grease Pencil Drawing 2 · Grease Pencil: Fill Many Spaces and Gradient Colours](../s17-grease-pencil-multi-fill-gradient/) · [Cameras, Light and Shading 0 · Clay Renders with Ray-Traced Shadows in Solid Mode](../s12-clay-shadows-solid-mode/) · [Cameras, Light and Shading 1 · A Sunset with the Sky Texture Sun](../s13-sunset-sky-sun-disc/) · [Cameras, Light and Shading 2 · Real-Time Cycles with the DLSS Denoiser](../s14-realtime-cycles-dlss/) · [Cameras, Light and Shading 3 · Fisheye and 360° Shots in EEVEE](../s08-eevee-fisheye-360/) · [Cameras, Light and Shading 4 · A Rainbow Prism with Glass Dispersion](../s09-glass-dispersion-rainbow/) · Cameras, Light and Shading 5 · Frosted, Streaky Glass with Anisotropy (this lesson) · [Cameras, Light and Shading 6 · Cartoon Shading with Material Lighting Nodes](../s10-toon-shading-light-nodes/) · [Animation 0 · Copy Animation from One Object to Another](../s19-copy-world-space-animation/) · [Animation 1 · Fix a Flipping Spin by Converting Rotation Modes](../s21-convert-rotation-modes/) · [Animation 2 · Spell Book 1 (Simple): Open the Cover and Light the Words](../s23-spell-book-open-glow/) · [Animation 3 · Spell Book 2 (Intermediate): Writing That Lights Up Letter by Letter](../s24-spell-book-write-on/) · [Animation 4 · Spell Book 3 (Expert): One Magic Dial, Drivers and a Rising Rune Circle](../s25-spell-book-magic-drivers/) · [Simulation and Geometry Nodes 0 · Waving Canadian Flag](../b02-waving-canadian-flag/)

### About this lesson

- **Learning objective:** We are learning to control the direction of blur in rough glass.
- **Prior knowledge:** [A Rainbow Prism with Glass Dispersion](../s09-glass-dispersion-rainbow/) (glass materials, Cycles)
- **File you need:** none. Start a new General file.
- **Time:** about 12 minutes

### Success criteria

- I can make a frosted glass panel in front of colourful objects.
- I can add anisotropy so the blur streaks one way.
- I can rotate the streaks and render a comparison.

### Key vocabulary

| Word | Meaning |
| --- | --- |
| **Frosted glass** | Rough glass that lets light through but blurs what's behind it. |
| **Anisotropy** | Roughness that is stronger in one direction, so blur and highlights stretch into streaks. |
| **Anisotropic Rotation** | Turns the direction of the streaks. |

### Colour key

| Colour | Meaning |
| --- | --- |
| Green | Safe to change. No real effect on speed. |
| Amber | Raises the load a little. Fine at the values given. |
| Red | Use with caution. Big effect on speed or memory. |

**Render Samples** is amber: `128` is fine for this.

### Where things are

| Thing | Where on the screen |
| --- | --- |
| **Material Properties** ![Material Properties icon](../../assets/blender5.3/icon-tab-material.png) | Properties editor, the red ball icon |
| **Principled BSDF → Specular** section | Inside Material Properties; click the arrow to open it. Anisotropic is there. |

```brief
Part 1 · Panel and background
1 · Setup | File → New → General · 3 Quad Spheres behind at Y 3 · colours · Plane panel: Rotation X 90 · Scale 1.5 · Y 0
Part 2 · Frosted glass
2 · Frost | Panel material: Transmission Weight 1 · Roughness 0.25 · IOR 1.5 · Cycles GPU · Samples 128 (amber)
Part 3 · Streaks
3 · Aniso | Specular → Anisotropic 0.9 | blur streaks sideways · Anisotropic Rotation 0.25 | streaks up · F12 · save frosted_streak.png
Extra · Finished early? (optional)
Shower door | Anisotropic 1 · Roughness 0.4
```

## Part 1 · Panel and background

| Object | Settings |
| --- | --- |
| 3 Quad Spheres | Y `3`, X `-1.5`, `0`, `1.5`, Z `1`, colours **#E8414F**, **#3AB54A**, **#3A6FE0** |
| Plane (the panel) | Location Y `0`, Z `1` · Rotation X `90`° · Scale `1.5` |

1. Choose **File → New → General** and delete the cube.
2. Add three Quad Spheres from the table, each with its own coloured material.
3. Add a Plane and set it from the table. It stands up between the camera and the spheres.

- [ ] Three coloured balls sit behind an upright panel

## Part 2 · Frosted glass

| Panel material | Value |
| --- | --- |
| Transmission → Weight | `1` |
| Roughness | `0.25` |
| IOR | `1.5` |

| Render Properties | Value |
| --- | --- |
| Render Engine | Cycles, GPU Compute |
| Samples | `128` (amber) |

1. Give the panel a new material and set the values from the first table.
2. Set Render Properties from the second table, and switch to **Rendered** ![Rendered icon](../../assets/blender5.3/icon-shading-rendered.png) shading.
3. The balls show through the panel as soft round blurs.

- [ ] The balls look evenly blurred through frosted glass

## Part 3 · Streaks

| Principled BSDF → Specular | Value |
| --- | --- |
| Anisotropic | `0.9` |
| Anisotropic Rotation | `0`, then `0.25` |

1. In the panel material, open **Specular** and set **Anisotropic** to `0.9`. In 5.3 this also affects glass: the blurry balls stretch into streaks in one direction.
2. Set **Anisotropic Rotation** to `0.25`. The streaks turn a quarter turn.
3. Pick the look you like and choose **Render → Render Image**. Save it as `frosted_streak.png`.

- [ ] The blur stretches into streaks, and rotation turns them
- [ ] **frosted_streak.png** is saved

## Extra · Finished early?

Optional. A shower-door look: **Anisotropic** `1` and **Roughness** `0.4`.

## Troubleshooting

| Problem | Fix |
| --- | --- |
| The panel is solid grey | Transmission Weight must be 1, and use Rendered view in Cycles. |
| No streaks | Roughness must be above 0, and Anisotropic above 0. |
| Streaks don't change when rotating | Rotation 0.5 looks like 0. Try 0.25. |
| Looks the same in EEVEE | This is a Cycles feature. Switch the engine. |
