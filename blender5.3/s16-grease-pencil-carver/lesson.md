---
title: Grease Pencil: The Carver Cookie Cutter
program: Blender 5.3
foldintro: yes
blurb: Draw a filled slice of cheese with Grease Pencil, then punch clean holes in it and cut off a corner with Blender 5.3's new Carver tool. About 12 minutes.
---
The new **Carver** tool in Grease Pencil's Draw Mode works like a cookie cutter. Draw around a spot and it cuts it out of your lines and fills, making clean holes. You draw a slice of cheese and carve holes in it. These steps are for Blender 5.3.

**The Blender 5.3 series:** [Interface 0 · Make an H Two Different Ways](../s01-sidebar-search-outliner/) · [Interface 1 · Create a Snowman: the Move, Scale and Transform Tools](../b01-snowman/) · [Rigging 0 · A Swaying Candle Flame](../r00-candle-flame/) · [Rigging 1 · An Inflatable Tube Man](../r01-tube-man/) · [Rigging 2 · A Swimming Piranha](../r02-piranha-swim/) · [Rigging 3 · A Walking Spider](../r03-spider-walk/) · [Rigging 4 · Spider Control Circles](../r04-spider-control-circles/) · [Rigging 5 · Linked Legs: the Spider Walks in a Straight Line](../r05-spider-linked-legs-walk/) · [Interface and Modelling 0 · The New Quad Sphere](../s02-quad-sphere/) · [Interface and Modelling 1 · Exact Sizes in Edit Mode and Snapping to Origins](../s03-edit-dimensions-snap-origin/) · [Interface and Modelling 2 · Round Windows with Built-in Loop Tools](../s04-round-window-looptools/) · [Interface and Modelling 3 · Sticky Notes for Your Nodes: the Comment Node](../s11-comment-node-notes/) · [Effects and Editing 0 · Glow with Scene Effects: Bloom and Vignette](../s05-bloom-vignette-effects/) · [Effects and Editing 1 · A Film Look: Grain, Chromatic Aberration and Effect Order](../s06-film-look-effect-order/) · [Effects and Editing 2 · Make Your Own Scene Effect](../s20-make-your-own-scene-effect/) · [Effects and Editing 3 · Ripple Editing in the Video Sequencer](../s07-ripple-editing/) · [Grease Pencil Drawing 0 · Grease Pencil: Fix Lines Without Leaving Draw Mode](../s15-grease-pencil-edit-while-drawing/) · Grease Pencil Drawing 1 · Grease Pencil: The Carver Cookie Cutter (this lesson) · [Grease Pencil Drawing 2 · Grease Pencil: Fill Many Spaces and Gradient Colours](../s17-grease-pencil-multi-fill-gradient/) · [Cameras, Light and Shading 0 · Clay Renders with Ray-Traced Shadows in Solid Mode](../s12-clay-shadows-solid-mode/) · [Cameras, Light and Shading 1 · A Sunset with the Sky Texture Sun](../s13-sunset-sky-sun-disc/) · [Cameras, Light and Shading 2 · Real-Time Cycles with the DLSS Denoiser](../s14-realtime-cycles-dlss/) · [Cameras, Light and Shading 3 · Fisheye and 360° Shots in EEVEE](../s08-eevee-fisheye-360/) · [Cameras, Light and Shading 4 · A Rainbow Prism with Glass Dispersion](../s09-glass-dispersion-rainbow/) · [Cameras, Light and Shading 5 · Frosted, Streaky Glass with Anisotropy](../s18-frosted-streaky-glass/) · [Cameras, Light and Shading 6 · Cartoon Shading with Material Lighting Nodes](../s10-toon-shading-light-nodes/) · [Animation 0 · Copy Animation from One Object to Another](../s19-copy-world-space-animation/) · [Animation 1 · Fix a Flipping Spin by Converting Rotation Modes](../s21-convert-rotation-modes/) · [Animation 2 · Spell Book 1 (Simple): Open the Cover and Light the Words](../s23-spell-book-open-glow/) · [Animation 3 · Spell Book 2 (Intermediate): Writing That Lights Up Letter by Letter](../s24-spell-book-write-on/) · [Animation 4 · Spell Book 3 (Expert): One Magic Dial, Drivers and a Rising Rune Circle](../s25-spell-book-magic-drivers/) · [Simulation and Geometry Nodes 0 · Waving Canadian Flag](../b02-waving-canadian-flag/)

### About this lesson

- **Learning objective:** We are learning to cut shapes out of drawings with a boolean cut.
- **Prior knowledge:** [Fix Lines Without Leaving Draw Mode](../s15-grease-pencil-edit-while-drawing/) (2D Animation file, Draw Mode, selecting strokes)
- **File you need:** none. Start a new 2D Animation file.
- **Time:** about 12 minutes

### Success criteria

- I can draw a closed shape with an outline and a fill.
- I can carve holes inside it with the Carver tool.
- I can cut a piece off its edge and move the piece away.

### Key vocabulary

| Word | Meaning |
| --- | --- |
| **Fill** | The coloured inside of a closed Grease Pencil shape. |
| **Boolean cut** | Taking one shape away from another, like a cookie cutter. |
| **Carver** | The 5.3 Draw Mode tool that does a boolean cut along the loop you draw. |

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
| **Toolbar** | Left edge of the 3D Viewport. Carver is new in Draw Mode. |
| **Material Properties** ![Material Properties icon](../../assets/blender5.3/icon-tab-material.png) | Properties editor, the red ball icon. Grease Pencil materials have **Stroke** and **Fill** sections. |
| **Both** button ![Both: an outlined shape with a filled inside](../../assets/blender5.3/icon-gp-draw-both.png) | Tool settings bar above the 3D Viewport, third of the three shape buttons |

```brief
Part 1 · A slice of cheese
1A · Material | File → New → 2D Animation · Material: Stroke #8A5A00 · Fill #FFD24D
1B · Draw | Draw tool · Both button · a big closed triangle wedge | outline + yellow fill
Part 2 · Carve holes
2 · Holes | Toolbar: Carver · draw small loops inside | clean holes with outlines
Part 3 · Cut a piece off
3 · Corner | Carver loop across the tip | Select Box over the tip · Stroke → Transform → Move away · save cheese.blend
Extra · Finished early? (optional)
Donut | Big circle with fill · carve the middle
```

## Part 1 · A slice of cheese

### 1A · A filled material

| Material Properties | Value |
| --- | --- |
| Stroke → Base Color | **#8A5A00** |
| Fill → Base Color | **#FFD24D** |

1. Choose **File → New → 2D Animation**. Open **Material Properties** ![Material Properties icon](../../assets/blender5.3/icon-tab-material.png) and click the material at the top of the list.
2. Set the two colours from the table. These are the colours of the outline and the inside.

### 1B · Draw it

1. In the bar above the drawing, click **Both** ![Both: an outlined shape with a filled inside](../../assets/blender5.3/icon-gp-draw-both.png). Now each shape you draw gets an outline and a coloured inside.
   ![Both button | The three shape buttons in the tool settings bar: Stroke, Fill and Both](../../assets/blender5.3/shots/gp-draw-stroke-fill-both-buttons.png)
2. With the **Draw** tool ![Draw tool: a pencil drawing a green line](../../assets/blender5.3/icon-tool-gp-draw.png), draw a big wedge (a fat triangle) and finish where you started so it closes. It shows a brown outline and yellow fill.

- [ ] A yellow wedge with a brown outline

## Part 2 · Carve holes

1. Click the **Carver** tool ![Carver tool: scissors cutting a blob shape](../../assets/blender5.3/icon-tool-gp-carver.png) in the toolbar.
   ![Draw Mode toolbar | The Draw Mode toolbar with each tool named: select tools, Cursor, Draw, Erase, Fill, Box, Trim, Carver, Eyedropper and Interpolate](../../assets/blender5.3/shots/gp-draw-mode-toolbar-labelled.png)
2. Inside the wedge, drag a small loop where you want a hole. Let go. A hole is cut through the fill, and a new outline appears around the hole.
3. Carve three or four more holes of different sizes.

- [ ] The cheese has several clean holes, each with its own outline

## Part 3 · Cut a piece off

1. With the **Carver** tool ![Carver tool: scissors cutting a blob shape](../../assets/blender5.3/icon-tool-gp-carver.png), drag a loop across the pointy tip of the wedge so it crosses the edge. The tip is cut off as its own separate shape.
2. Press and hold the **top button** in the toolbar and pick **Select Box** ![Select Box: an arrow in a dashed square](../../assets/blender5.3/icon-tool-select-box-list.png). Drag over the tip and choose **Stroke → Transform → Move** (**Shortcut: G**). Slide it away: it's a separate bite of cheese.
   ![Select Box in the list | The list that opens when you hold the top toolbar button, with the mouse on Select Box](../../assets/blender5.3/shots/gp-draw-select-box-in-list.png)
   ![Stroke menu, Transform | The Stroke menu open at Transform: Move, Rotate and Scale at the top of the list, with Duplicate and Delete in the Stroke menu](../../assets/blender5.3/shots/gp-draw-stroke-menu-transform.png)
3. Save as `cheese.blend`.

- [ ] The tip is a separate piece moved away from the wedge
- [ ] **cheese.blend** is saved

## Extra · Finished early?

Optional. Draw a big filled circle in a donut colour (keep **Both** on) and carve out the middle. Add sprinkles with the Draw tool.

## Troubleshooting

| Problem | Fix |
| --- | --- |
| No fill colour | Click **Both** ![Both: an outlined shape with a filled inside](../../assets/blender5.3/icon-gp-draw-both.png) in the bar above the drawing, then draw the shape again. |
| The Carver cut nothing | The loop must cross or sit inside the shape. Try a bigger loop. |
| Lines are smooth curves and won't cut | The Carver doesn't cut some curve types yet. Draw with the default Draw tool. |
| Can't find Carver | Check Blender 5.3 and that you're in Draw Mode. |
