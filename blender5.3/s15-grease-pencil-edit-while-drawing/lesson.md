---
title: Grease Pencil: Fix Lines Without Leaving Draw Mode
program: Blender 5.3
foldintro: yes
blurb: Draw a simple face with Grease Pencil, then select, move, rotate and copy strokes right in Draw Mode, new in 5.3. Flip the canvas to check your drawing. About 12 minutes.
---
Grease Pencil lets you draw in Blender. Before 5.3, fixing a line meant switching to Edit Mode and back again. Now Draw Mode has its own selection tools, so you draw, select, move and keep drawing. You draw a simple face, fix it and copy an eye. These steps are for Blender 5.3.

**The Blender 5.3 series:** [Interface 0 · Make an H Two Different Ways](../s01-sidebar-search-outliner/) · [Interface 1 · Create a Snowman: the Move, Scale and Transform Tools](../b01-snowman/) · [Rigging 0 · A Swaying Candle Flame](../r00-candle-flame/) · [Rigging 1 · An Inflatable Tube Man](../r01-tube-man/) · [Rigging 2 · A Swimming Piranha](../r02-piranha-swim/) · [Rigging 3 · A Walking Spider](../r03-spider-walk/) · [Rigging 4 · Spider Control Circles](../r04-spider-control-circles/) · [Rigging 5 · Linked Legs: the Spider Walks in a Straight Line](../r05-spider-linked-legs-walk/) · [Interface and Modelling 0 · The New Quad Sphere](../s02-quad-sphere/) · [Interface and Modelling 1 · Exact Sizes in Edit Mode and Snapping to Origins](../s03-edit-dimensions-snap-origin/) · [Interface and Modelling 2 · Round Windows with Built-in Loop Tools](../s04-round-window-looptools/) · [Interface and Modelling 3 · Sticky Notes for Your Nodes: the Comment Node](../s11-comment-node-notes/) · [Effects and Editing 0 · Glow with Scene Effects: Bloom and Vignette](../s05-bloom-vignette-effects/) · [Effects and Editing 1 · A Film Look: Grain, Chromatic Aberration and Effect Order](../s06-film-look-effect-order/) · [Effects and Editing 2 · Make Your Own Scene Effect](../s20-make-your-own-scene-effect/) · [Effects and Editing 3 · Ripple Editing in the Video Sequencer](../s07-ripple-editing/) · Grease Pencil Drawing 0 · Grease Pencil: Fix Lines Without Leaving Draw Mode (this lesson) · [Grease Pencil Drawing 1 · Grease Pencil: The Carver Cookie Cutter](../s16-grease-pencil-carver/) · [Grease Pencil Drawing 2 · Grease Pencil: Fill Many Spaces and Gradient Colours](../s17-grease-pencil-multi-fill-gradient/) · [Cameras, Light and Shading 0 · Clay Renders with Ray-Traced Shadows in Solid Mode](../s12-clay-shadows-solid-mode/) · [Cameras, Light and Shading 1 · A Sunset with the Sky Texture Sun](../s13-sunset-sky-sun-disc/) · [Cameras, Light and Shading 2 · Real-Time Cycles with the DLSS Denoiser](../s14-realtime-cycles-dlss/) · [Cameras, Light and Shading 3 · Fisheye and 360° Shots in EEVEE](../s08-eevee-fisheye-360/) · [Cameras, Light and Shading 4 · A Rainbow Prism with Glass Dispersion](../s09-glass-dispersion-rainbow/) · [Cameras, Light and Shading 5 · Frosted, Streaky Glass with Anisotropy](../s18-frosted-streaky-glass/) · [Cameras, Light and Shading 6 · Cartoon Shading with Material Lighting Nodes](../s10-toon-shading-light-nodes/) · [Animation 0 · Copy Animation from One Object to Another](../s19-copy-world-space-animation/) · [Animation 1 · Fix a Flipping Spin by Converting Rotation Modes](../s21-convert-rotation-modes/) · [Animation 2 · Spell Book 1 (Simple): Open the Cover and Light the Words](../s23-spell-book-open-glow/) · [Animation 3 · Spell Book 2 (Intermediate): Writing That Lights Up Letter by Letter](../s24-spell-book-write-on/) · [Animation 4 · Spell Book 3 (Expert): One Magic Dial, Drivers and a Rising Rune Circle](../s25-spell-book-magic-drivers/) · [Simulation and Geometry Nodes 0 · Waving Canadian Flag](../b02-waving-canadian-flag/)

### About this lesson

- **Learning objective:** We are learning to draw and edit strokes in Grease Pencil's Draw Mode.
- **Prior knowledge:** [Real-Time Cycles](../s14-realtime-cycles-dlss/) (Blender 5.3), or any earlier Blender 5.3 lesson
- **File you need:** none. Start a new 2D Animation file.
- **Time:** about 12 minutes

### Success criteria

- I can draw strokes in a 2D Animation file.
- I can select strokes in Draw Mode and move, rotate and scale them.
- I can copy a stroke and flip the view to check my drawing.

### Key vocabulary

| Word | Meaning |
| --- | --- |
| **Grease Pencil** | Blender's tool for drawing 2D lines and fills inside a 3D scene. |
| **Stroke** | One line you draw, from pen-down to pen-up. |
| **Draw Mode** | The Grease Pencil mode for drawing. In 5.3 you can also select there. |
| **Flip View** | Shows the drawing mirrored, so mistakes stand out. Artists flip to check proportions. |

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
| **Toolbar** | Left edge of the 3D Viewport: Draw, Fill, Erase and, new in 5.3, select tools and Carver |
| **Stroke** menu | 3D Viewport header in Draw Mode, new in 5.3 |
| **View** menu | 3D Viewport header |

```brief
Part 1 · Draw a face
1 · Draw | File → New → 2D Animation · Draw tool · circle head · 2 eyes · smile
Part 2 · Fix it in Draw Mode
2A · Select | Hold the top toolbar button → Select Lasso · loop the smile
2B · Move | Stroke → Transform → Move / Rotate / Scale | back to the Draw tool and keep drawing
Part 3 · Copy and check
3A · Copy | Select Circle · delete the worse eye · click the good eye · Stroke → Duplicate · move it across
3B · Flip | View → Navigation → Flip View (camera view) | check · flip back · save face_v1.blend
Extra · Finished early? (optional)
Hair | Draw 3 hairs · select all 3 · rotate them together
```

## Part 1 · Draw a face

1. Choose **File → New → 2D Animation**. You are already in **Draw Mode**, looking through the camera at a blank page.
2. Click the **Draw** tool ![Draw tool: a pencil drawing a green line](../../assets/blender5.3/icon-tool-gp-draw.png) in the toolbar. Drag with the mouse (or pen) to draw a big circle for the head.
   ![Draw Mode toolbar | The Draw Mode toolbar with each tool named: select tools, Cursor, Draw, Erase, Fill, Box, Trim, Carver, Eyedropper and Interpolate](../../assets/blender5.3/shots/gp-draw-mode-toolbar-labelled.png)
3. Draw two small eyes and a smile.
   @hint ![Finished face | A hand-drawn face: a big circle for the head, two small eyes and a curved smile](round-face-finished.png)

- [ ] A face with a head, two eyes and a smile

## Part 2 · Fix it in Draw Mode

### 2A · Select a stroke

1. Press and hold the **top button** in the toolbar until a list opens, then pick **Select Lasso** ![Select Lasso: an arrow in a dashed loop](../../assets/blender5.3/icon-tool-select-lasso.png). The small triangle in the button's corner means it holds more tools. You're still in Draw Mode.
   ![Select tools list | The list that opens when you hold the top toolbar button: Tweak, Select Lasso, Select Box, Select Circle](../../assets/blender5.3/shots/gp-draw-select-tools-list.png)
2. Draw a loop around the smile, staying inside the head. A thin orange line shows along the middle of it: that means it's selected.
   @hint ![Selected smile | A close-up of the selected smile, with a thin orange line along the middle of it](smile-selected-orange-line.png)

### 2B · Move, rotate, scale

1. Choose **Stroke → Transform → Move** (**Shortcut: G**) and slide the smile a little higher. Click to drop it.
   ![Stroke menu, Transform | The Stroke menu open at Transform: Move, Rotate and Scale at the top of the list, with Duplicate and Delete in the Stroke menu](../../assets/blender5.3/shots/gp-draw-stroke-menu-transform.png)
2. Choose **Stroke → Transform → Scale** (**Shortcut: S**). Move the mouse away from the smile to make it a little bigger, then click.
3. Choose **Stroke → Transform → Rotate** (**Shortcut: R**) and tilt it into a crooked grin. Click.
   @hint ![Tilted smile | The smile is tilted, so one end is higher. It is still selected, so the orange line still shows](round-face-tilted-smile.png)
4. Click the **Draw** tool ![Draw tool: a pencil drawing a green line](../../assets/blender5.3/icon-tool-gp-draw.png) and add a nose. You never left Draw Mode.
   @hint ![Crooked grin and nose | The face with its smile tilted into a crooked grin and a nose added](round-face-nose.png)

Before 5.3 each fix meant Mode → Edit Mode, fix, then Mode → Draw Mode again.

- [ ] The smile moved and tilted, and you drew more without changing mode

## Part 3 · Copy and check

### 3A · Copy an eye

1. Choose the eye you like less. Press and hold the **top button** in the toolbar, pick **Select Circle** ![Select Circle: an arrow in a dashed circle](../../assets/blender5.3/icon-tool-select-circle.png). Touch any part of that eye's line with the white circle and click once. The circle doesn't have to cover the eye: touching the line selects all of it, and the orange line shows.
   ![Select tools list | The list that opens when you hold the top toolbar button: Tweak, Select Lasso, Select Box, Select Circle](../../assets/blender5.3/shots/gp-draw-select-tools-list.png)
2. Choose **Stroke → Delete → Strokes**. The eye is gone.
   ![Duplicate and Delete | The Stroke menu open at Transform: Move, Rotate and Scale at the top of the list, with Duplicate and Delete in the Stroke menu](../../assets/blender5.3/shots/gp-draw-stroke-menu-transform.png)
3. Touch the good eye's line with the circle and click once to select it.
4. Choose **Stroke → Duplicate** (**Shortcut: Shift D**). Slide the copy to the empty spot and click to drop it. Now both eyes match.
   @hint ![Matching eyes | The face with two matching eyes: the good eye was copied to the other side](round-face-matching-eyes.png)

### 3B · Flip to check

1. Choose **View → Navigation → Flip View** (in camera view; it sits just under **Reset Roll**). The drawing shows mirrored. Lopsided parts are easy to spot now. Fix anything that looks off.
   @hint ![Flipped face | Before and after Flip View: the nose points the other way and the whole face is mirrored. Your own face will look different](round-face-before-after-flip.png)
   ![Flip View menu | The View menu open at Navigation, with Flip View picked just under Reset Roll](../../assets/blender5.3/shots/view-navigation-flip-view.png)
2. Choose **View → Navigation → Flip View** again to flip back. **Flip View** only changes your view. **Stroke → Mirror** changes the drawing itself, so don't use that one here.
3. Save it as `face_v1.blend`.

- [ ] You duplicated an eye and checked the face with Flip View
- [ ] **face_v1.blend** is saved

## Extra · Finished early?

Optional. Draw three hairs, draw one loop around all three with **Select Lasso** ![Select Lasso: an arrow in a dashed loop](../../assets/blender5.3/icon-tool-select-lasso.png) and rotate them together.

## Troubleshooting

| Problem | Fix |
| --- | --- |
| No select tools in the toolbar | Check Blender 5.3 and that the Mode menu says Draw Mode. |
| The orange line is on the wrong part | Draw a new loop around only the part you want. The new selection replaces the old one. |
| Select Circle picks the nose too | Make the circle smaller: lower **Radius** in the bar above the drawing, then click the eye again. |
| Dragging draws instead of selecting | Click a select tool first; the Draw tool always draws. |
| Can't find Flip View | It's inside a submenu: **View → Navigation → Flip View**. |
| Flip View does nothing | Look through the camera first (**View → Cameras → Active Camera**). |
| Strokes are invisible | Check the material colour isn't white on a white page. |
