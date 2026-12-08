---
title: Clay Renders with Ray-Traced Shadows in Solid Mode
program: Blender 5.3
foldintro: yes
blurb: Blender 5.3 can draw sharp, real shadows right in Solid mode on graphics cards like the lab's. Turn it on, light a clay scene and save a quick render. About 10 minutes.
---
Solid mode (Workbench) is Blender's quick grey view. In 5.3 it can cast real ray-traced shadows on graphics cards that support it, like the NVIDIA cards in the lab laptops. You turn it on, make a little clay scene and save a clean "clay render" in seconds. These steps are for Blender 5.3.

**The Blender 5.3 series:** [Interface 0 · Make an H Two Different Ways](../s01-sidebar-search-outliner/) · [Interface 1 · Create a Snowman: the Move, Scale and Transform Tools](../b01-snowman/) · [Rigging 0 · A Swaying Candle Flame](../r00-candle-flame/) · [Rigging 1 · An Inflatable Tube Man](../r01-tube-man/) · [Rigging 2 · A Swimming Piranha](../r02-piranha-swim/) · [Rigging 3 · A Walking Spider](../r03-spider-walk/) · [Rigging 4 · Spider Control Circles](../r04-spider-control-circles/) · [Rigging 5 · Linked Legs: the Spider Walks in a Straight Line](../r05-spider-linked-legs-walk/) · [Interface and Modelling 0 · The New Quad Sphere](../s02-quad-sphere/) · [Interface and Modelling 1 · Exact Sizes in Edit Mode and Snapping to Origins](../s03-edit-dimensions-snap-origin/) · [Interface and Modelling 2 · Round Windows with Built-in Loop Tools](../s04-round-window-looptools/) · [Interface and Modelling 3 · Sticky Notes for Your Nodes: the Comment Node](../s11-comment-node-notes/) · [Effects and Editing 0 · Glow with Scene Effects: Bloom and Vignette](../s05-bloom-vignette-effects/) · [Effects and Editing 1 · A Film Look: Grain, Chromatic Aberration and Effect Order](../s06-film-look-effect-order/) · [Effects and Editing 2 · Make Your Own Scene Effect](../s20-make-your-own-scene-effect/) · [Effects and Editing 3 · Ripple Editing in the Video Sequencer](../s07-ripple-editing/) · [Grease Pencil Drawing 0 · Grease Pencil: Fix Lines Without Leaving Draw Mode](../s15-grease-pencil-edit-while-drawing/) · [Grease Pencil Drawing 1 · Grease Pencil: The Carver Cookie Cutter](../s16-grease-pencil-carver/) · [Grease Pencil Drawing 2 · Grease Pencil: Fill Many Spaces and Gradient Colours](../s17-grease-pencil-multi-fill-gradient/) · Cameras, Light and Shading 0 · Clay Renders with Ray-Traced Shadows in Solid Mode (this lesson) · [Cameras, Light and Shading 1 · A Sunset with the Sky Texture Sun](../s13-sunset-sky-sun-disc/) · [Cameras, Light and Shading 2 · Real-Time Cycles with the DLSS Denoiser](../s14-realtime-cycles-dlss/) · [Cameras, Light and Shading 3 · Fisheye and 360° Shots in EEVEE](../s08-eevee-fisheye-360/) · [Cameras, Light and Shading 4 · A Rainbow Prism with Glass Dispersion](../s09-glass-dispersion-rainbow/) · [Cameras, Light and Shading 5 · Frosted, Streaky Glass with Anisotropy](../s18-frosted-streaky-glass/) · [Cameras, Light and Shading 6 · Cartoon Shading with Material Lighting Nodes](../s10-toon-shading-light-nodes/) · [Animation 0 · Copy Animation from One Object to Another](../s19-copy-world-space-animation/) · [Animation 1 · Fix a Flipping Spin by Converting Rotation Modes](../s21-convert-rotation-modes/) · [Animation 2 · Spell Book 1 (Simple): Open the Cover and Light the Words](../s23-spell-book-open-glow/) · [Animation 3 · Spell Book 2 (Intermediate): Writing That Lights Up Letter by Letter](../s24-spell-book-write-on/) · [Animation 4 · Spell Book 3 (Expert): One Magic Dial, Drivers and a Rising Rune Circle](../s25-spell-book-magic-drivers/) · [Simulation and Geometry Nodes 0 · Waving Canadian Flag](../b02-waving-canadian-flag/)

### About this lesson

- **Learning objective:** We are learning to make quick, good-looking clay renders with ray-traced shadows in Solid mode.
- **Prior knowledge:** [Sticky Notes for Your Nodes](../s11-comment-node-notes/) (Blender 5.3 basics)
- **File you need:** none. Start a new General file.
- **Time:** about 10 minutes

### Success criteria

- I can turn on ray-traced shadows in the Preferences.
- I can light a clay scene with shadows in Solid mode.
- I can render and save it with the Workbench engine.

### Key vocabulary

| Word | Meaning |
| --- | --- |
| **Workbench** | Blender's fastest render engine. It's what Solid mode uses. |
| **Ray-traced shadows** | Shadows worked out by tracing light rays, so they are sharp and land in the right place. |
| **Clay render** | A grey, colour-free render that shows only shapes and lighting. Artists use it to check a model. |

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
| **Preferences** ![Preferences icon](../../assets/blender5.3/icon-preferences.png) | **Edit → Preferences**, then **Viewport** on the left |
| **Viewport Shading** popover | 3D Viewport header, top-right: the ▾ beside the four shading circles |
| **Render Properties** ![Render Properties icon: a camera back](../../assets/blender/icon-render-properties.png) | Properties editor, near the top |

```brief
Part 1 · Turn it on
1 · Prefs | Edit → Preferences → Viewport → Quality | ray-traced shadows on (greyed out = not supported)
Part 2 · A clay scene
2A · Shapes | Plane Scale 5 · Monkey Z 1 · Quad Sphere X 2 Z 1 · Cone X −2 Z 1
2B · Shadows | Viewport Shading ▾ → Lighting Studio · Shadow on · Cavity on
Part 3 · Render it
3 · Render | Render Engine Workbench · same Shadow settings · F12 · save clay.png
Extra · Finished early? (optional)
Matcap | Lighting MatCap · pick a clay ball · render clay_matcap.png
```

## Part 1 · Turn it on

1. Choose **Edit → Preferences** and click **Viewport** on the left.
2. Under **Quality**, find the ray-traced shadows option and tick it. Close Preferences.

> If the option is greyed out, this computer's graphics card or settings don't support it. You can still do the lesson; the shadows will just be softer.

- [ ] Ray-traced shadows are ticked in Preferences → Viewport → Quality

## Part 2 · A clay scene

### 2A · Some shapes

| Object | Settings |
| --- | --- |
| Plane | Scale `5`, `5`, `5` |
| Monkey | Location Z `1` |
| Quad Sphere | X `2`, Z `1` |
| Cone | X `-2`, Z `1` |

1. Choose **File → New → General** and delete the cube.
2. Add each object from the table with **Add → Mesh** ![Mesh icon](../../assets/blender5.3/svg/icon-add-mesh.svg) and type its values in the Sidebar Item tab.

### 2B · Shadows in Solid mode

| Viewport Shading popover | Value |
| --- | --- |
| Lighting | Studio |
| Shadow | on |
| Cavity | on |

1. Make sure you're in **Solid** shading (the second circle, top-right).
2. Open the **Viewport Shading** ▾ popover. Set **Lighting** to **Studio**, and tick **Shadow** and **Cavity**.
3. The shapes now cast crisp shadows on the floor, and Cavity darkens creases like the monkey's eyes.

- [ ] Each shape casts a sharp shadow on the floor in Solid mode

## Part 3 · Render it

| Render Properties | Value |
| --- | --- |
| Render Engine | Workbench |
| Lighting | Studio |
| Shadow / Cavity | on |

1. Open **Render Properties** and set **Render Engine** to **Workbench**. Set the same Lighting, Shadow and Cavity options there.
2. Choose **Render → Render Image**. (Shortcut: F12) It renders almost instantly.
3. Choose **Image → Save As** and name it `clay.png`.

- [ ] **clay.png** shows grey shapes with sharp shadows

## Extra · Finished early?

Optional. In the Viewport Shading popover, set **Lighting** to **MatCap** and click the ball picture to pick a clay or metal look. Set the same in Render Properties and save `clay_matcap.png`.

## Troubleshooting

| Problem | Fix |
| --- | --- |
| No shadows at all | Tick **Shadow** in the Viewport Shading popover (and in Render Properties for the render). |
| The option in Preferences is greyed out | This laptop can't do hardware ray tracing in this mode. Shadows still work, just softer. |
| The render has no shadows but the viewport does | Set Shadow in **Render Properties** too; it's separate. |
| The render is black | Render Engine must be Workbench, and the camera must point at the shapes. |
