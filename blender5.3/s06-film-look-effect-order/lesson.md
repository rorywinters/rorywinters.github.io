---
title: A Film Look: Grain, Chromatic Aberration and Effect Order
program: Blender 5.3
foldintro: yes
blurb: Build a four-effect stack in Blender 5.3's Compositor tab, then reorder and switch effects off to see why order matters. About 12 minutes.
---
Scene Effects work like a modifier stack: the picture goes through the effects from top to bottom. You add **Film Grain** and **Chromatic Aberration** to your glowing balls, then move effects up and down and switch them off to see what each one does. These steps are for Blender 5.3.

**The Blender 5.3 series:** [Interface 0 · Make an H Two Different Ways](../s01-sidebar-search-outliner/) · [Interface 1 · Create a Snowman: the Move, Scale and Transform Tools](../b01-snowman/) · [Rigging 0 · A Swaying Candle Flame](../r00-candle-flame/) · [Rigging 1 · An Inflatable Tube Man](../r01-tube-man/) · [Rigging 2 · A Swimming Piranha](../r02-piranha-swim/) · [Rigging 3 · A Walking Spider](../r03-spider-walk/) · [Rigging 4 · Spider Control Circles](../r04-spider-control-circles/) · [Rigging 5 · Linked Legs: the Spider Walks in a Straight Line](../r05-spider-linked-legs-walk/) · [Interface and Modelling 0 · The New Quad Sphere](../s02-quad-sphere/) · [Interface and Modelling 1 · Exact Sizes in Edit Mode and Snapping to Origins](../s03-edit-dimensions-snap-origin/) · [Interface and Modelling 2 · Round Windows with Built-in Loop Tools](../s04-round-window-looptools/) · [Interface and Modelling 3 · Sticky Notes for Your Nodes: the Comment Node](../s11-comment-node-notes/) · [Effects and Editing 0 · Glow with Scene Effects: Bloom and Vignette](../s05-bloom-vignette-effects/) · Effects and Editing 1 · A Film Look: Grain, Chromatic Aberration and Effect Order (this lesson) · [Effects and Editing 2 · Make Your Own Scene Effect](../s20-make-your-own-scene-effect/) · [Effects and Editing 3 · Ripple Editing in the Video Sequencer](../s07-ripple-editing/) · [Grease Pencil Drawing 0 · Grease Pencil: Fix Lines Without Leaving Draw Mode](../s15-grease-pencil-edit-while-drawing/) · [Grease Pencil Drawing 1 · Grease Pencil: The Carver Cookie Cutter](../s16-grease-pencil-carver/) · [Grease Pencil Drawing 2 · Grease Pencil: Fill Many Spaces and Gradient Colours](../s17-grease-pencil-multi-fill-gradient/) · [Cameras, Light and Shading 0 · Clay Renders with Ray-Traced Shadows in Solid Mode](../s12-clay-shadows-solid-mode/) · [Cameras, Light and Shading 1 · A Sunset with the Sky Texture Sun](../s13-sunset-sky-sun-disc/) · [Cameras, Light and Shading 2 · Real-Time Cycles with the DLSS Denoiser](../s14-realtime-cycles-dlss/) · [Cameras, Light and Shading 3 · Fisheye and 360° Shots in EEVEE](../s08-eevee-fisheye-360/) · [Cameras, Light and Shading 4 · A Rainbow Prism with Glass Dispersion](../s09-glass-dispersion-rainbow/) · [Cameras, Light and Shading 5 · Frosted, Streaky Glass with Anisotropy](../s18-frosted-streaky-glass/) · [Cameras, Light and Shading 6 · Cartoon Shading with Material Lighting Nodes](../s10-toon-shading-light-nodes/) · [Animation 0 · Copy Animation from One Object to Another](../s19-copy-world-space-animation/) · [Animation 1 · Fix a Flipping Spin by Converting Rotation Modes](../s21-convert-rotation-modes/) · [Animation 2 · Spell Book 1 (Simple): Open the Cover and Light the Words](../s23-spell-book-open-glow/) · [Animation 3 · Spell Book 2 (Intermediate): Writing That Lights Up Letter by Letter](../s24-spell-book-write-on/) · [Animation 4 · Spell Book 3 (Expert): One Magic Dial, Drivers and a Rising Rune Circle](../s25-spell-book-magic-drivers/) · [Simulation and Geometry Nodes 0 · Waving Canadian Flag](../b02-waving-canadian-flag/)

### About this lesson

- **Learning objective:** We are learning to build and order a stack of effects to get a look we choose.
- **Prior knowledge:** [Glow with Scene Effects](../s05-bloom-vignette-effects/) (the glowing-balls file, Bloom, Vignette, the Compositor tab)
- **File you need:** your saved file from the Bloom lesson (or make the three glowing balls again)
- **Time:** about 12 minutes

### Success criteria

- I can add Film Grain and Chromatic Aberration to the stack.
- I can switch an effect off and on to compare.
- I can move effects in the stack and explain why the result changed.

### Key vocabulary

| Word | Meaning |
| --- | --- |
| **Film Grain** | Tiny speckles like old film, so a clean render looks less computer-made. |
| **Chromatic Aberration** | Red and blue colour fringes near the edges, like a cheap camera lens. |
| **Stack order** | The order effects run in. The top one runs first and the next one works on its result. |

### Colour key

| Colour | Meaning |
| --- | --- |
| Green | Safe to change. No real effect on speed. |
| Amber | Raises the load a little. Fine at the values given. |
| Red | Use with caution. Big effect on speed or memory. |

This lesson has no amber or red settings.

### Where things are

Same places as in [the Bloom lesson](../s05-bloom-vignette-effects/). Each effect in the list has an eye (on/off) and can be dragged or moved with the up/down arrows beside the list.

```brief
Part 1 · Add two more effects
1 · Add | Compositor tab → Add Effect → Film Grain · Add Effect → Chromatic Aberration | 4 effects listed
Part 2 · Compare on and off
2 · Eyes | Click each effect's eye off and on | note what each one does
Part 3 · Change the order
3A · Move | Drag Vignette to the top | corners change?
3B · Test | Move Film Grain above Bloom | grain glows? · put it back last
3C · Save | F12 · Image → Save As film_look.png
Extra · Finished early? (optional)
Your own look | Stack of 3 of your choice · save my_look.png
```

## Part 1 · Add two more effects

1. Open your Bloom lesson file. Check **Rendered** ![Rendered icon](../../assets/blender5.3/icon-shading-rendered.png) shading is on.
2. In the **Compositor** tab, click **Add Effect → Film Grain**. Fine speckles appear over the picture.
3. Click **Add Effect → Chromatic Aberration**. Coloured fringes appear near the edges of the balls.
4. The list now has four effects: **Bloom**, **Vignette**, **Film Grain**, **Chromatic Aberration**.

- [ ] Four effects are in the Compositor tab list

## Part 2 · Compare on and off

| Effect | What to look for when you switch it off |
| --- | --- |
| Bloom | The soft glow vanishes |
| Vignette | The corners get brighter |
| Film Grain | The speckles disappear |
| Chromatic Aberration | The colour fringes disappear |

1. Click the eye beside **Bloom** to switch it off. Watch the viewport, then switch it back on.
2. Do the same for each effect, one at a time.

- [ ] You switched each effect off and back on and saw what it does

## Part 3 · Change the order

### 3A · Move the Vignette

1. Drag **Vignette** to the top of the list (or use the up arrow). Look at the corners: Bloom now runs after the darkening, so the glow can spread into the dark corners again.

### 3B · Order really matters

1. Move **Film Grain** above **Bloom**. The grain speckles on the bright balls now get bloomed too, so the glow looks blotchy.
2. Move **Film Grain** back to the bottom, and **Vignette** back to second. Grain is usually last, so it sits on top of everything like real film.

### 3C · Save the look

1. Choose **Render → Render Image**, then **Image → Save As** and name it `film_look.png`.

- [ ] Moving effects changed the picture
- [ ] **film_look.png** is saved with grain on top of everything

## Extra · Finished early?

Optional. Make your own look from any three effects in any order. Save it as `my_look.png` and tell a classmate which order you chose and why.

## Troubleshooting

| Problem | Fix |
| --- | --- |
| No speckles show | Zoom the viewport in; grain is fine. Or check its eye is on. |
| Can't drag effects | Use the up/down arrows beside the list. |
| The picture looks the same after reordering | Some pairs don't affect each other. Try Film Grain and Bloom. |
| Effects missing after reopening | Save the file (**File → Save**) after building the stack. |
