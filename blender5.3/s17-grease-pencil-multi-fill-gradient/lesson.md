---
title: Grease Pencil: Fill Many Spaces and Gradient Colours
program: Blender 5.3
foldintro: yes
blurb: Colour a stained-glass window in one drag with Blender 5.3's multi-region Fill, then give it a sunset gradient using a colour ramp. About 12 minutes.
---
Colouring a drawing used to mean clicking every little space one at a time. In 5.3 you drag the Fill tool across many spaces and they all fill at once. Grease Pencil gradients also use a full colour ramp now. You make a stained-glass window and colour it fast. These steps are for Blender 5.3.

**The Blender 5.3 series:** [Interface 0 · Make an H Two Different Ways](../s01-sidebar-search-outliner/) · [Interface 1 · Create a Snowman: the Move, Scale and Transform Tools](../b01-snowman/) · [Rigging 0 · A Swaying Candle Flame](../r00-candle-flame/) · [Rigging 1 · An Inflatable Tube Man](../r01-tube-man/) · [Rigging 2 · A Swimming Piranha](../r02-piranha-swim/) · [Rigging 3 · A Walking Spider](../r03-spider-walk/) · [Rigging 4 · Spider Control Circles](../r04-spider-control-circles/) · [Rigging 5 · Linked Legs: the Spider Walks in a Straight Line](../r05-spider-linked-legs-walk/) · [Interface and Modelling 0 · The New Quad Sphere](../s02-quad-sphere/) · [Interface and Modelling 1 · Exact Sizes in Edit Mode and Snapping to Origins](../s03-edit-dimensions-snap-origin/) · [Interface and Modelling 2 · Round Windows with Built-in Loop Tools](../s04-round-window-looptools/) · [Interface and Modelling 3 · Sticky Notes for Your Nodes: the Comment Node](../s11-comment-node-notes/) · [Effects and Editing 0 · Glow with Scene Effects: Bloom and Vignette](../s05-bloom-vignette-effects/) · [Effects and Editing 1 · A Film Look: Grain, Chromatic Aberration and Effect Order](../s06-film-look-effect-order/) · [Effects and Editing 2 · Make Your Own Scene Effect](../s20-make-your-own-scene-effect/) · [Effects and Editing 3 · Ripple Editing in the Video Sequencer](../s07-ripple-editing/) · [Grease Pencil Drawing 0 · Grease Pencil: Fix Lines Without Leaving Draw Mode](../s15-grease-pencil-edit-while-drawing/) · [Grease Pencil Drawing 1 · Grease Pencil: The Carver Cookie Cutter](../s16-grease-pencil-carver/) · Grease Pencil Drawing 2 · Grease Pencil: Fill Many Spaces and Gradient Colours (this lesson) · [Cameras, Light and Shading 0 · Clay Renders with Ray-Traced Shadows in Solid Mode](../s12-clay-shadows-solid-mode/) · [Cameras, Light and Shading 1 · A Sunset with the Sky Texture Sun](../s13-sunset-sky-sun-disc/) · [Cameras, Light and Shading 2 · Real-Time Cycles with the DLSS Denoiser](../s14-realtime-cycles-dlss/) · [Cameras, Light and Shading 3 · Fisheye and 360° Shots in EEVEE](../s08-eevee-fisheye-360/) · [Cameras, Light and Shading 4 · A Rainbow Prism with Glass Dispersion](../s09-glass-dispersion-rainbow/) · [Cameras, Light and Shading 5 · Frosted, Streaky Glass with Anisotropy](../s18-frosted-streaky-glass/) · [Cameras, Light and Shading 6 · Cartoon Shading with Material Lighting Nodes](../s10-toon-shading-light-nodes/) · [Animation 0 · Copy Animation from One Object to Another](../s19-copy-world-space-animation/) · [Animation 1 · Fix a Flipping Spin by Converting Rotation Modes](../s21-convert-rotation-modes/) · [Animation 2 · Spell Book 1 (Simple): Open the Cover and Light the Words](../s23-spell-book-open-glow/) · [Animation 3 · Spell Book 2 (Intermediate): Writing That Lights Up Letter by Letter](../s24-spell-book-write-on/) · [Animation 4 · Spell Book 3 (Expert): One Magic Dial, Drivers and a Rising Rune Circle](../s25-spell-book-magic-drivers/) · [Simulation and Geometry Nodes 0 · Waving Canadian Flag](../b02-waving-canadian-flag/)

### About this lesson

- **Learning objective:** We are learning to colour drawings quickly with multi-region fills and gradients.
- **Prior knowledge:** [The Carver Cookie Cutter](../s16-grease-pencil-carver/) (drawing with Grease Pencil materials)
- **File you need:** none. Start a new 2D Animation file.
- **Time:** about 12 minutes

### Success criteria

- I can draw a window with lines that split it into many spaces.
- I can fill several spaces in one drag.
- I can give a fill material a colour-ramp gradient.

### Key vocabulary

| Word | Meaning |
| --- | --- |
| **Region** | One closed space between lines in a drawing. |
| **Multi-region fill** | Dragging the Fill tool across regions to fill them all as one shape. |
| **Gradient** | A fill that blends from one colour to another. |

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
| **Fill** tool ![Fill tool: a tipping paint bucket](../../assets/blender5.3/icon-tool-gp-fill.png) | Toolbar, the paint bucket |
| **Material Properties → Fill → Style** | Properties editor, red ball icon, Fill section |

```brief
Part 1 · Draw the window
1 · Lines | File → New → 2D Animation · Draw: an arch window · 3 lines across · 2 lines down | about 10 regions
Part 2 · Fill in one drag
2 · Multi | New material · Fill #3A6FE0 · Fill tool · drag across the top row | all fill at once
Part 3 · Gradient
3 · Ramp | New material · Fill Style Gradient · ramp #FFD24D → #FF6B3B → #8E0B20 · drag-fill the rest · save window.blend
Extra · Finished early? (optional)
Radial | Gradient type Radial · fill the arch
```

## Part 1 · Draw the window

1. Choose **File → New → 2D Animation**. With the **Draw** tool ![Draw tool: a pencil drawing a green line](../../assets/blender5.3/icon-tool-gp-draw.png), draw a tall window with a round top (an arch).
2. Draw three lines across it and two lines down, crossing the edges, so it splits into about ten spaces like stained glass.

- [ ] An arch window split into about ten spaces

## Part 2 · Fill in one drag

| New material | Value |
| --- | --- |
| Fill → Base Color | **#3A6FE0** |

1. In **Material Properties** ![Material Properties icon](../../assets/blender5.3/icon-tab-material.png), click **+** and **New** to add a second material. Set its **Fill → Base Color** from the table. The **Fill** tool uses only this colour, so leave the **Stroke** section alone.
2. Click the **Fill** tool ![Fill tool: a tipping paint bucket](../../assets/blender5.3/icon-tool-gp-fill.png) in the toolbar.
   ![Draw Mode toolbar | The Draw Mode toolbar with each tool named: select tools, Cursor, Draw, Erase, Fill, Box, Trim, Carver, Eyedropper and Interpolate](../../assets/blender5.3/shots/gp-draw-mode-toolbar-labelled.png)
3. Instead of clicking, drag the mouse across all the spaces in the top row. When you let go, every space the path crossed fills blue, as one shape with no gaps.

Before 5.3 you clicked each space separately and often got thin gaps between them.

- [ ] The whole top row filled blue in one drag

## Part 3 · Gradient

| New material → Fill | Value |
| --- | --- |
| Style | Gradient |
| Ramp colours | **#FFD24D**, **#FF6B3B**, **#8E0B20** |

1. Add a third material like the second one. Set **Fill → Style** to **Gradient**. A colour ramp appears.
2. Set the ramp's colours from the table, left to right. Click **+** on the ramp to add the middle colour.
3. With the **Fill** tool ![Fill tool: a tipping paint bucket](../../assets/blender5.3/icon-tool-gp-fill.png), drag across the remaining spaces. They fill with a sunset blend.
4. Save as `window.blend`.

- [ ] The rest of the window has a yellow-to-red gradient
- [ ] **window.blend** is saved

## Extra · Finished early?

Optional. Change the gradient's type to **Radial** and fill the round top of the arch so it glows from the middle.

## Troubleshooting

| Problem | Fix |
| --- | --- |
| Drag-filling fills nothing | The spaces must be closed. Make lines cross the window edge. |
| It fills the whole page | A gap in the outline let the fill leak. Close the gap with the Draw tool. |
| The fill is the wrong material | Click the material you want in the list before filling. |
| No colour ramp under Gradient | Check Blender 5.3. |
