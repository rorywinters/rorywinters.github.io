---
title: Make Your Own Scene Effect
program: Blender 5.3
foldintro: yes
blurb: Build a custom "Comic Pop" effect for Blender 5.3's Scene Effects stack from compositor nodes: punchy colour and a coloured tint. Then stack it with Bloom. About 15 minutes.
---
Blender 5.3's effects stack comes with Bloom, Vignette, Film Grain and Chromatic Aberration. You can also make your own: each effect is just a compositor node group. You build a "Comic Pop" effect that boosts colour and tints the picture, then stack it with Bloom. These steps are for Blender 5.3.

**The Blender 5.3 series:** [Interface 0 · Make an H Two Different Ways](../s01-sidebar-search-outliner/) · [Interface 1 · Create a Snowman: the Move, Scale and Transform Tools](../b01-snowman/) · [Rigging 0 · A Swaying Candle Flame](../r00-candle-flame/) · [Rigging 1 · An Inflatable Tube Man](../r01-tube-man/) · [Rigging 2 · A Swimming Piranha](../r02-piranha-swim/) · [Rigging 3 · A Walking Spider](../r03-spider-walk/) · [Rigging 4 · Spider Control Circles](../r04-spider-control-circles/) · [Rigging 5 · Linked Legs: the Spider Walks in a Straight Line](../r05-spider-linked-legs-walk/) · [Interface and Modelling 0 · The New Quad Sphere](../s02-quad-sphere/) · [Interface and Modelling 1 · Exact Sizes in Edit Mode and Snapping to Origins](../s03-edit-dimensions-snap-origin/) · [Interface and Modelling 2 · Round Windows with Built-in Loop Tools](../s04-round-window-looptools/) · [Interface and Modelling 3 · Sticky Notes for Your Nodes: the Comment Node](../s11-comment-node-notes/) · [Effects and Editing 0 · Glow with Scene Effects: Bloom and Vignette](../s05-bloom-vignette-effects/) · [Effects and Editing 1 · A Film Look: Grain, Chromatic Aberration and Effect Order](../s06-film-look-effect-order/) · Effects and Editing 2 · Make Your Own Scene Effect (this lesson) · [Effects and Editing 3 · Ripple Editing in the Video Sequencer](../s07-ripple-editing/) · [Grease Pencil Drawing 0 · Grease Pencil: Fix Lines Without Leaving Draw Mode](../s15-grease-pencil-edit-while-drawing/) · [Grease Pencil Drawing 1 · Grease Pencil: The Carver Cookie Cutter](../s16-grease-pencil-carver/) · [Grease Pencil Drawing 2 · Grease Pencil: Fill Many Spaces and Gradient Colours](../s17-grease-pencil-multi-fill-gradient/) · [Cameras, Light and Shading 0 · Clay Renders with Ray-Traced Shadows in Solid Mode](../s12-clay-shadows-solid-mode/) · [Cameras, Light and Shading 1 · A Sunset with the Sky Texture Sun](../s13-sunset-sky-sun-disc/) · [Cameras, Light and Shading 2 · Real-Time Cycles with the DLSS Denoiser](../s14-realtime-cycles-dlss/) · [Cameras, Light and Shading 3 · Fisheye and 360° Shots in EEVEE](../s08-eevee-fisheye-360/) · [Cameras, Light and Shading 4 · A Rainbow Prism with Glass Dispersion](../s09-glass-dispersion-rainbow/) · [Cameras, Light and Shading 5 · Frosted, Streaky Glass with Anisotropy](../s18-frosted-streaky-glass/) · [Cameras, Light and Shading 6 · Cartoon Shading with Material Lighting Nodes](../s10-toon-shading-light-nodes/) · [Animation 0 · Copy Animation from One Object to Another](../s19-copy-world-space-animation/) · [Animation 1 · Fix a Flipping Spin by Converting Rotation Modes](../s21-convert-rotation-modes/) · [Animation 2 · Spell Book 1 (Simple): Open the Cover and Light the Words](../s23-spell-book-open-glow/) · [Animation 3 · Spell Book 2 (Intermediate): Writing That Lights Up Letter by Letter](../s24-spell-book-write-on/) · [Animation 4 · Spell Book 3 (Expert): One Magic Dial, Drivers and a Rising Rune Circle](../s25-spell-book-magic-drivers/) · [Simulation and Geometry Nodes 0 · Waving Canadian Flag](../b02-waving-canadian-flag/)

### About this lesson

- **Learning objective:** We are learning to build a reusable effect from compositor nodes.
- **Prior knowledge:** [A Film Look](../s06-film-look-effect-order/) (the Scene Effects stack and effect order)
- **File you need:** your glowing-balls file from the Bloom lesson
- **Time:** about 15 minutes

### Success criteria

- I can add a new empty Scene Effect with its own node group.
- I can build the effect from Hue/Saturation and Mix Color nodes.
- I can stack my effect with Bloom and render it.

### Key vocabulary

| Word | Meaning |
| --- | --- |
| **Node group** | A bundle of nodes with one input and one output, used like a single node. |
| **Group Input / Group Output** | Where the picture comes into the effect and goes out to the next one. |
| **Saturation** | How strong the colours are. Higher is more colourful. |
| **Tint** | A colour laid lightly over the whole picture. |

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
| **Compositor** tab | Properties editor (from the Bloom lesson) |
| **Compositing** workspace | Tab at the top of the window. Its node editor shows the effect's node group. |
| Node editor **Add** menu | Compositor header. Use **Add → Search** to find nodes by name. |

```brief
Part 1 · A new empty effect
1 · New | Glowing-balls file · Compositor tab → Add Effect → new node group · rename Comic Pop
Part 2 · Build it
2A · Open | Compositing workspace · Group Input → Group Output
2B · Colour | Add Hue/Saturation/Value · Saturation 1.6 · between Input and Output
2C · Tint | Add Mix Color (Overlay) · Factor 0.25 · B #FF3B8D | after Hue/Saturation
Part 3 · Stack and render
3 · Stack | Compositor tab: Comic Pop above Bloom · eye on/off to compare · F12 · save comic_pop.png
Extra · Finished early? (optional)
Asset | Mark the node group as an asset to reuse it in other files
```

## Part 1 · A new empty effect

1. Open your glowing-balls file from the Bloom lesson.
2. In the **Compositor** tab of the Properties editor, click **Add Effect** and choose the option to make a new node group. A new effect appears in the list.
3. Double-click its name and rename it `Comic Pop`.

- [ ] An effect called **Comic Pop** is in the stack

## Part 2 · Build it

### 2A · Open the node group

1. Click the **Compositing** tab at the top of the window. The node editor shows the Comic Pop group with a **Group Input** and a **Group Output**, joined by one line. The picture passes straight through.

### 2B · Punchier colour

| Hue/Saturation/Value | Value |
| --- | --- |
| Saturation | `1.6` |

1. Choose **Add → Search** and type `hue`. Click **Hue/Saturation/Value** and drop it on the line between Group Input and Group Output. It joins in automatically.
2. Set **Saturation** to `1.6`. The colours get stronger.

### 2C · A pink tint

| Mix Color | Value |
| --- | --- |
| Blending | Overlay |
| Factor | `0.25` |
| B colour | **#FF3B8D** |

1. **Add → Search** `mix color`. Drop it on the line between Hue/Saturation/Value and Group Output.
2. Set its blending to **Overlay**, **Factor** `0.25`, and the bottom colour box to the pink from the table. The picture takes on a light pink pop.

- [ ] Group Input → Hue/Saturation/Value → Mix Color → Group Output

## Part 3 · Stack and render

1. Back in the **Compositor** tab, move **Comic Pop** so it sits above **Bloom**. The colours are boosted first, then they glow.
2. Click Comic Pop's eye off and on to compare.
3. Choose **Render → Render Image**. Save it as `comic_pop.png`.

- [ ] Comic Pop and Bloom both show in the render
- [ ] **comic_pop.png** is saved

## Extra · Finished early?

Optional. Mark the Comic Pop node group as an asset so you can add it to other files' effects stacks.

## Troubleshooting

| Problem | Fix |
| --- | --- |
| The node editor shows a different tree | Click Comic Pop in the Compositor tab list first. |
| Adding a node didn't join the line | Drag it onto the line until the line highlights, then let go. |
| The picture is black | Something isn't connected to Group Output. Check the chain in 2C's checkpoint. |
| No change in the render | Check Comic Pop's eye is on in the stack. |
