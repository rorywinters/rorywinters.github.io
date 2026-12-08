---
title: Real-Time Cycles with the DLSS Denoiser
program: Blender 5.3
foldintro: yes
blurb: On NVIDIA graphics like the lab laptops, Blender 5.3's DLSS denoiser makes the Cycles viewport almost instant. Compare it with the old denoisers in a quick race. About 10 minutes.
---
Cycles is realistic but noisy and slow to clean up while you move around. Blender 5.3 adds NVIDIA's **DLSS** denoiser for the viewport, which cleans the picture much faster on NVIDIA graphics cards like the lab laptops'. You set up a glossy scene and race the denoisers. These steps are for Blender 5.3.

**The Blender 5.3 series:** [Interface 0 · Make an H Two Different Ways](../s01-sidebar-search-outliner/) · [Interface 1 · Create a Snowman: the Move, Scale and Transform Tools](../b01-snowman/) · [Rigging 0 · A Swaying Candle Flame](../r00-candle-flame/) · [Rigging 1 · An Inflatable Tube Man](../r01-tube-man/) · [Rigging 2 · A Swimming Piranha](../r02-piranha-swim/) · [Rigging 3 · A Walking Spider](../r03-spider-walk/) · [Rigging 4 · Spider Control Circles](../r04-spider-control-circles/) · [Rigging 5 · Linked Legs: the Spider Walks in a Straight Line](../r05-spider-linked-legs-walk/) · [Interface and Modelling 0 · The New Quad Sphere](../s02-quad-sphere/) · [Interface and Modelling 1 · Exact Sizes in Edit Mode and Snapping to Origins](../s03-edit-dimensions-snap-origin/) · [Interface and Modelling 2 · Round Windows with Built-in Loop Tools](../s04-round-window-looptools/) · [Interface and Modelling 3 · Sticky Notes for Your Nodes: the Comment Node](../s11-comment-node-notes/) · [Effects and Editing 0 · Glow with Scene Effects: Bloom and Vignette](../s05-bloom-vignette-effects/) · [Effects and Editing 1 · A Film Look: Grain, Chromatic Aberration and Effect Order](../s06-film-look-effect-order/) · [Effects and Editing 2 · Make Your Own Scene Effect](../s20-make-your-own-scene-effect/) · [Effects and Editing 3 · Ripple Editing in the Video Sequencer](../s07-ripple-editing/) · [Grease Pencil Drawing 0 · Grease Pencil: Fix Lines Without Leaving Draw Mode](../s15-grease-pencil-edit-while-drawing/) · [Grease Pencil Drawing 1 · Grease Pencil: The Carver Cookie Cutter](../s16-grease-pencil-carver/) · [Grease Pencil Drawing 2 · Grease Pencil: Fill Many Spaces and Gradient Colours](../s17-grease-pencil-multi-fill-gradient/) · [Cameras, Light and Shading 0 · Clay Renders with Ray-Traced Shadows in Solid Mode](../s12-clay-shadows-solid-mode/) · [Cameras, Light and Shading 1 · A Sunset with the Sky Texture Sun](../s13-sunset-sky-sun-disc/) · Cameras, Light and Shading 2 · Real-Time Cycles with the DLSS Denoiser (this lesson) · [Cameras, Light and Shading 3 · Fisheye and 360° Shots in EEVEE](../s08-eevee-fisheye-360/) · [Cameras, Light and Shading 4 · A Rainbow Prism with Glass Dispersion](../s09-glass-dispersion-rainbow/) · [Cameras, Light and Shading 5 · Frosted, Streaky Glass with Anisotropy](../s18-frosted-streaky-glass/) · [Cameras, Light and Shading 6 · Cartoon Shading with Material Lighting Nodes](../s10-toon-shading-light-nodes/) · [Animation 0 · Copy Animation from One Object to Another](../s19-copy-world-space-animation/) · [Animation 1 · Fix a Flipping Spin by Converting Rotation Modes](../s21-convert-rotation-modes/) · [Animation 2 · Spell Book 1 (Simple): Open the Cover and Light the Words](../s23-spell-book-open-glow/) · [Animation 3 · Spell Book 2 (Intermediate): Writing That Lights Up Letter by Letter](../s24-spell-book-write-on/) · [Animation 4 · Spell Book 3 (Expert): One Magic Dial, Drivers and a Rising Rune Circle](../s25-spell-book-magic-drivers/) · [Simulation and Geometry Nodes 0 · Waving Canadian Flag](../b02-waving-canadian-flag/)

### About this lesson

- **Learning objective:** We are learning to choose a viewport denoiser and see how it changes the speed of working in Cycles.
- **Prior knowledge:** [A Sunset with the Sky Texture Sun](../s13-sunset-sky-sun-disc/) (a lit scene, Rendered view)
- **File you need:** your sunset scene, or any lit scene
- **Time:** about 10 minutes

### Success criteria

- I can switch to Cycles on the GPU and see viewport noise.
- I can choose the DLSS denoiser for the viewport.
- I can compare DLSS with OpenImageDenoise while orbiting the view.

### Key vocabulary

| Word | Meaning |
| --- | --- |
| **Noise** | The grainy speckles in a Cycles picture before it has done enough samples. |
| **Denoiser** | A smart filter that removes noise so you see a clean picture sooner. |
| **DLSS** | NVIDIA's AI denoiser. In 5.3 it can clean the Cycles viewport and reuse earlier frames. |
| **Sample** | One pass of light rays. More samples means less noise but more time. |

### Colour key

| Colour | Meaning |
| --- | --- |
| Green | Safe to change. No real effect on speed. |
| Amber | Raises the load a little. Fine at the values given. |
| Red | Use with caution. Big effect on speed or memory. |

This lesson has no amber or red settings. DLSS only appears on NVIDIA RTX cards with a recent driver.

### Where things are

| Thing | Where on the screen |
| --- | --- |
| **Render Properties → Sampling → Viewport → Denoise** | Properties editor, Render Properties, Sampling panel, the Viewport part |
| **Viewport Shading** buttons | 3D Viewport header, top-right. The last circle is Rendered. |

```brief
Part 1 · Cycles on the GPU
1 · Cycles | Render Engine Cycles · Device GPU Compute · Rendered view | Denoise off: grainy
Part 2 · DLSS on
2 · DLSS | Sampling → Viewport → Denoise on · Denoiser DLSS | orbit: picture stays clean
Part 3 · The race
3 · Compare | Denoiser OpenImageDenoise vs DLSS · orbit 5 s each | which is clean first?
Extra · Finished early? (optional)
Glass | Add the prism from the dispersion lesson · watch DLSS on glass
```

## Part 1 · Cycles on the GPU

| Render Properties | Value |
| --- | --- |
| Render Engine | Cycles |
| Device | GPU Compute |
| Sampling → Viewport → Denoise | off (for now) |

1. Open your scene. In **Render Properties**, set the values from the table.
2. Click the **Rendered** ![Rendered icon](../../assets/blender5.3/icon-shading-rendered.png) shading button. Orbit the view with the middle mouse button: the picture breaks into grainy noise each time you move, then slowly clears.

- [ ] In Rendered view, moving the view makes the picture grainy

## Part 2 · DLSS on

| Sampling → Viewport | Value |
| --- | --- |
| Denoise | on |
| Denoiser | DLSS |

1. In **Sampling → Viewport**, tick **Denoise** and set **Denoiser** to **DLSS**.
2. Orbit again. The picture stays clean while you move, and smooths out quickly when you stop.

> No DLSS in the list? This computer needs an NVIDIA RTX graphics card with a recent driver. Tell your teacher; you can still do Part 3 with the other denoisers.

- [ ] With DLSS, orbiting keeps the picture clean

## Part 3 · The race

1. Set **Denoiser** to **OpenImageDenoise**. Orbit for about 5 seconds and stop. Count how long until the picture looks clean.
2. Switch to **DLSS** and do the same.
3. Write down which one was clean first and which looked better on edges and shadows.

DLSS is only for the viewport while you work. Your final F12 render still uses the render denoiser setting.

- [ ] You compared both denoisers and noted which cleaned up first

## Extra · Finished early?

Optional. Add the glass prism from the dispersion lesson to the scene and watch how each denoiser handles glass.

## Troubleshooting

| Problem | Fix |
| --- | --- |
| No DLSS choice | Needs an NVIDIA RTX card and driver 620 or newer. Use OpenImageDenoise instead. |
| Device has no GPU Compute | Check **Edit → Preferences → System** for the NVIDIA card. |
| Still noisy with DLSS | Check **Denoise** is ticked under **Viewport**, not just under Render. |
| Very slow | You may be on CPU. Set Device to GPU Compute. |
