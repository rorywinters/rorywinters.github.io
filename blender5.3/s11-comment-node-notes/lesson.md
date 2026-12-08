---
title: Sticky Notes for Your Nodes: the Comment Node
program: Blender 5.3
foldintro: yes
blurb: Leave notes inside a material's node tree with Blender 5.3's new Comment node, with headings, bold text and a link. About 10 minutes.
---
Node trees get confusing fast. Blender 5.3 adds a **Comment** node: a note you put right inside the node tree to explain what each part does. It even understands simple formatting for headings, bold and links. These steps are for Blender 5.3.

**The Blender 5.3 series:** [Interface 0 · Make an H Two Different Ways](../s01-sidebar-search-outliner/) · [Interface 1 · Create a Snowman: the Move, Scale and Transform Tools](../b01-snowman/) · [Rigging 0 · A Swaying Candle Flame](../r00-candle-flame/) · [Rigging 1 · An Inflatable Tube Man](../r01-tube-man/) · [Rigging 2 · A Swimming Piranha](../r02-piranha-swim/) · [Rigging 3 · A Walking Spider](../r03-spider-walk/) · [Rigging 4 · Spider Control Circles](../r04-spider-control-circles/) · [Rigging 5 · Linked Legs: the Spider Walks in a Straight Line](../r05-spider-linked-legs-walk/) · [Interface and Modelling 0 · The New Quad Sphere](../s02-quad-sphere/) · [Interface and Modelling 1 · Exact Sizes in Edit Mode and Snapping to Origins](../s03-edit-dimensions-snap-origin/) · [Interface and Modelling 2 · Round Windows with Built-in Loop Tools](../s04-round-window-looptools/) · Interface and Modelling 3 · Sticky Notes for Your Nodes: the Comment Node (this lesson) · [Effects and Editing 0 · Glow with Scene Effects: Bloom and Vignette](../s05-bloom-vignette-effects/) · [Effects and Editing 1 · A Film Look: Grain, Chromatic Aberration and Effect Order](../s06-film-look-effect-order/) · [Effects and Editing 2 · Make Your Own Scene Effect](../s20-make-your-own-scene-effect/) · [Effects and Editing 3 · Ripple Editing in the Video Sequencer](../s07-ripple-editing/) · [Grease Pencil Drawing 0 · Grease Pencil: Fix Lines Without Leaving Draw Mode](../s15-grease-pencil-edit-while-drawing/) · [Grease Pencil Drawing 1 · Grease Pencil: The Carver Cookie Cutter](../s16-grease-pencil-carver/) · [Grease Pencil Drawing 2 · Grease Pencil: Fill Many Spaces and Gradient Colours](../s17-grease-pencil-multi-fill-gradient/) · [Cameras, Light and Shading 0 · Clay Renders with Ray-Traced Shadows in Solid Mode](../s12-clay-shadows-solid-mode/) · [Cameras, Light and Shading 1 · A Sunset with the Sky Texture Sun](../s13-sunset-sky-sun-disc/) · [Cameras, Light and Shading 2 · Real-Time Cycles with the DLSS Denoiser](../s14-realtime-cycles-dlss/) · [Cameras, Light and Shading 3 · Fisheye and 360° Shots in EEVEE](../s08-eevee-fisheye-360/) · [Cameras, Light and Shading 4 · A Rainbow Prism with Glass Dispersion](../s09-glass-dispersion-rainbow/) · [Cameras, Light and Shading 5 · Frosted, Streaky Glass with Anisotropy](../s18-frosted-streaky-glass/) · [Cameras, Light and Shading 6 · Cartoon Shading with Material Lighting Nodes](../s10-toon-shading-light-nodes/) · [Animation 0 · Copy Animation from One Object to Another](../s19-copy-world-space-animation/) · [Animation 1 · Fix a Flipping Spin by Converting Rotation Modes](../s21-convert-rotation-modes/) · [Animation 2 · Spell Book 1 (Simple): Open the Cover and Light the Words](../s23-spell-book-open-glow/) · [Animation 3 · Spell Book 2 (Intermediate): Writing That Lights Up Letter by Letter](../s24-spell-book-write-on/) · [Animation 4 · Spell Book 3 (Expert): One Magic Dial, Drivers and a Rising Rune Circle](../s25-spell-book-magic-drivers/) · [Simulation and Geometry Nodes 0 · Waving Canadian Flag](../b02-waving-canadian-flag/)

### About this lesson

- **Learning objective:** We are learning to document a node tree so other people (and future us) understand it.
- **Prior knowledge:** [Interface Lesson 0 · Make an H Two Different Ways](../s01-sidebar-search-outliner/) (Blender 5.3 open, the Sidebar)
- **File you need:** none. Start a new General file.
- **Time:** about 10 minutes

### Success criteria

- I can add a Comment node to a material's node tree.
- I can write a note with a heading, bold text and a list.
- I can edit the note and move it beside the nodes it explains.

### Key vocabulary

| Word | Meaning |
| --- | --- |
| **Comment node** | A note box in a node tree. It doesn't change the result; it just explains. |
| **Markdown** | Simple typing rules for formatting: `#` for a heading, `**word**` for bold, `-` for a list. |
| **Document** | To write down how something works so others can follow it. |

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
| **Shading** workspace | Tab at the top of the window |
| **Shader Editor** **Add** menu | Shader Editor header. Comment is under **Add → Layout**. |
| **Sidebar → Node** tab | Right edge of the Shader Editor. **View → Sidebar** |

```brief
Part 1 · A material to explain
1 · Material | Shading tab · cube · New · Base Color #2F6FDB · Roughness 0.2
Part 2 · Add the note
2A · Add | Shader Editor: Add → Layout → Comment | drop above the nodes
2B · Write | Double-click it (F2) · type the note · click away
Part 3 · Tidy and edit
3 · Edit | Drag beside Principled BSDF · Sidebar → Node → Properties to edit · save notes_v1.blend
Extra · Finished early? (optional)
Link | Add a link to blender.org in the note
```

## Part 1 · A material to explain

| Principled BSDF | Value |
| --- | --- |
| Base Color | **#2F6FDB** |
| Roughness | `0.2` |

1. Choose **File → New → General**, click the cube and click the **Shading** tab at the top.
2. In the Shader Editor (bottom), click **New**. A Principled BSDF and Material Output appear.
3. Set the values from the table. The cube turns shiny blue.

- [ ] The cube has a shiny blue material in the Shader Editor

## Part 2 · Add the note

### 2A · Add a Comment node

1. In the Shader Editor, choose **Add → Layout → Comment**. A note box follows the mouse. Click to drop it above the nodes.

### 2B · Write the note

Type this (click any line to copy it):

`# Shiny blue plastic`

`- **Roughness 0.2** makes it shiny`

`- Change **Base Color** for other colours`

1. Double-click the Comment node to edit it. (Shortcut: F2)
2. Type the three lines, pressing **Enter** after each.
3. Click an empty spot in the Shader Editor. The note shows a big heading, bold words and a bullet list.

- [ ] The note shows a heading, two bullets and bold words

## Part 3 · Tidy and edit

1. Drag the note so it sits right beside the Principled BSDF it explains.
2. Choose **View → Sidebar** in the Shader Editor and click the **Node** tab. With the note selected, its text is under **Properties**. Change "shiny" to "very shiny" there.
3. Choose **File → Save As** and name it `notes_v1.blend`.

- [ ] The note sits beside the node it explains, with your edit
- [ ] **notes_v1.blend** is saved

## Extra · Finished early?

Optional. Add a line with a link: `[Blender](https://www.blender.org)`. Click away and the word becomes a clickable link.

## Troubleshooting

| Problem | Fix |
| --- | --- |
| No Comment in Add → Layout | Check Blender 5.3. Use **Add → Search** and type `comment`. |
| The note shows `#` and `**` symbols | You're still editing. Click an empty spot to finish. |
| Can't type in the note | Double-click it, or select it and press F2. |
| The heading is tiny | Put a space after the `#`. |
