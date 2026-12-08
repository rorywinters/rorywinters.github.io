---
title: Cartoon Shading with Material Lighting Nodes
program: Blender 5.3
foldintro: yes
blurb: The hardest of the ten. Use EEVEE's new Material Lighting nodes to build a toon material by hand, with hard light-and-shadow bands that react to a moving light. About 15 minutes.
---
EEVEE in Blender 5.3 lets a material decide how it reacts to each light. You build a cartoon (toon) material node by node: work out how much light hits each spot, snap it into hard bands, add the shadow, and add it up for every light. Then you move the light and watch the bands follow. These steps are for Blender 5.3.

**The Blender 5.3 series:** [Interface 0 · Make an H Two Different Ways](../s01-sidebar-search-outliner/) · [Interface 1 · Create a Snowman: the Move, Scale and Transform Tools](../b01-snowman/) · [Rigging 0 · A Swaying Candle Flame](../r00-candle-flame/) · [Rigging 1 · An Inflatable Tube Man](../r01-tube-man/) · [Rigging 2 · A Swimming Piranha](../r02-piranha-swim/) · [Rigging 3 · A Walking Spider](../r03-spider-walk/) · [Rigging 4 · Spider Control Circles](../r04-spider-control-circles/) · [Rigging 5 · Linked Legs: the Spider Walks in a Straight Line](../r05-spider-linked-legs-walk/) · [Interface and Modelling 0 · The New Quad Sphere](../s02-quad-sphere/) · [Interface and Modelling 1 · Exact Sizes in Edit Mode and Snapping to Origins](../s03-edit-dimensions-snap-origin/) · [Interface and Modelling 2 · Round Windows with Built-in Loop Tools](../s04-round-window-looptools/) · [Interface and Modelling 3 · Sticky Notes for Your Nodes: the Comment Node](../s11-comment-node-notes/) · [Effects and Editing 0 · Glow with Scene Effects: Bloom and Vignette](../s05-bloom-vignette-effects/) · [Effects and Editing 1 · A Film Look: Grain, Chromatic Aberration and Effect Order](../s06-film-look-effect-order/) · [Effects and Editing 2 · Make Your Own Scene Effect](../s20-make-your-own-scene-effect/) · [Effects and Editing 3 · Ripple Editing in the Video Sequencer](../s07-ripple-editing/) · [Grease Pencil Drawing 0 · Grease Pencil: Fix Lines Without Leaving Draw Mode](../s15-grease-pencil-edit-while-drawing/) · [Grease Pencil Drawing 1 · Grease Pencil: The Carver Cookie Cutter](../s16-grease-pencil-carver/) · [Grease Pencil Drawing 2 · Grease Pencil: Fill Many Spaces and Gradient Colours](../s17-grease-pencil-multi-fill-gradient/) · [Cameras, Light and Shading 0 · Clay Renders with Ray-Traced Shadows in Solid Mode](../s12-clay-shadows-solid-mode/) · [Cameras, Light and Shading 1 · A Sunset with the Sky Texture Sun](../s13-sunset-sky-sun-disc/) · [Cameras, Light and Shading 2 · Real-Time Cycles with the DLSS Denoiser](../s14-realtime-cycles-dlss/) · [Cameras, Light and Shading 3 · Fisheye and 360° Shots in EEVEE](../s08-eevee-fisheye-360/) · [Cameras, Light and Shading 4 · A Rainbow Prism with Glass Dispersion](../s09-glass-dispersion-rainbow/) · [Cameras, Light and Shading 5 · Frosted, Streaky Glass with Anisotropy](../s18-frosted-streaky-glass/) · Cameras, Light and Shading 6 · Cartoon Shading with Material Lighting Nodes (this lesson) · [Animation 0 · Copy Animation from One Object to Another](../s19-copy-world-space-animation/) · [Animation 1 · Fix a Flipping Spin by Converting Rotation Modes](../s21-convert-rotation-modes/) · [Animation 2 · Spell Book 1 (Simple): Open the Cover and Light the Words](../s23-spell-book-open-glow/) · [Animation 3 · Spell Book 2 (Intermediate): Writing That Lights Up Letter by Letter](../s24-spell-book-write-on/) · [Animation 4 · Spell Book 3 (Expert): One Magic Dial, Drivers and a Rising Rune Circle](../s25-spell-book-magic-drivers/) · [Simulation and Geometry Nodes 0 · Waving Canadian Flag](../b02-waving-canadian-flag/)

### About this lesson

- **Learning objective:** We are learning to control how a material reacts to light by building a toon shader from Material Lighting nodes.
- **Prior knowledge:** [A Rainbow Prism](../s09-glass-dispersion-rainbow/) (materials and lights in 5.3), and the Shader Editor from earlier Blender lessons
- **File you need:** none. Start a new General file.
- **Time:** about 15 minutes

### Success criteria

- I can add a Light Accumulation node and connect it to the Material Output.
- I can feed it a diffuse term from Light Evaluation, snapped into bands with a Color Ramp.
- I can multiply in the Shadow Raycast mask and see hard cartoon shadows.
- I can move the light and see the bands follow it.

### Key vocabulary

| Word | Meaning |
| --- | --- |
| **Toon shading** | Cartoon-style lighting with a few flat bands of light and shadow instead of smooth shading. |
| **Light Accumulation** | A 5.3 node that runs its inputs once for every light, then adds the results up. |
| **Light Evaluation** | A 5.3 node that tells you how much a light hits each point (its diffuse term), plus direction and distance. |
| **Shadow Raycast** | A 5.3 node that says whether each point is in this light's shadow. |
| **Color Ramp (Constant)** | Turns a smooth 0–1 value into hard steps. |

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
| **Shading** workspace | Tab at the top of the window. It opens the Shader Editor under the 3D Viewport. |
| **Shader Editor** **Add** menu | Shader Editor header. New 5.3 nodes are under **Add → Shader** or **Add → Input**: use **Add → Search** if unsure. |
| **Material Output** node | Right side of the Shader Editor |

Work through one node at a time: add it, then make its connections, before adding the next.

```brief
Part 1 · Set up
1A · Scene | File → New → General · delete Cube · Add → Mesh → Monkey · Shade Smooth · Subdivision 2
1B · Material | Shading workspace · New material · delete Principled BSDF · EEVEE
Part 2 · Build the toon node chain
2A · Accumulate | Add Light Accumulation → Material Output Surface
2B · Light amount | Add Light Evaluation · Diffuse → Color Ramp (Constant, stops 0.0 · 0.35 · 0.7)
2C · Shadow | Add Shadow Raycast · Math Multiply: Ramp × Shadow
2D · Into the sum | Multiply → Light Accumulation Diffuse Light · Diffuse Color #E8414F
Part 3 · Test it
3 · Move | Rendered view · move the Light · bands follow · add a 2nd light
Extra · Finished early? (optional)
Rim | Light Info Color × Ramp · coloured bands per light
```

## Part 1 · Set up

### 1A · A model to shade

1. Choose **File → New → General**. Delete the cube with **Object → Delete** ![Delete icon](../../assets/blender5.3/icon-delete-x.png).
2. Choose **Add → Mesh → Monkey**. Choose **Object → Shade Smooth**, then add a **Subdivision Surface** modifier at Levels `2` (the Quad Sphere lesson).

### 1B · An empty material

1. Click the **Shading** tab at the top. The Shader Editor opens at the bottom.
2. With the monkey selected, click **New** in the Shader Editor header. A Principled BSDF and Material Output appear.
3. Click the **Principled BSDF** node and press **Delete** (or **Node → Delete**). Only Material Output is left.
4. Check **Render Properties → Render Engine** is **EEVEE**. These nodes are for EEVEE.

- [ ] The monkey has a material with only a Material Output node

## Part 2 · Build the toon node chain

### 2A · Light Accumulation

| Connect | From | To |
| --- | --- | --- |
| 1 | Light Accumulation → output | Material Output → **Surface** |

1. Choose **Add → Search**, type `light accumulation` and click it. Drop it left of Material Output.
2. Drag from its output to **Surface** on Material Output. The monkey goes dark: no light is fed in yet.

### 2B · How much light: Light Evaluation into a Color Ramp

| Color Ramp | Value |
| --- | --- |
| Interpolation | **Constant** |
| Stop 1 | position `0.0`, black **#000000** |
| Stop 2 | position `0.35`, grey **#7A7A7A** |
| Stop 3 | position `0.7`, white **#FFFFFF** |

| Connect | From | To |
| --- | --- | --- |
| 2 | Light Evaluation → **Diffuse** | Color Ramp → **Fac** |

1. **Add → Search** `light evaluation`. Drop it at the far left.
2. **Add → Search** `color ramp`. Drop it to the right of Light Evaluation. Set **Interpolation** (the box under the colour bar) to **Constant**.
3. Click **+** on the Color Ramp to add a third stop, and set the three stops from the table.
4. Connect Light Evaluation's **Diffuse** output to the Color Ramp's **Fac**.

### 2C · Add the shadow

| Connect | From | To |
| --- | --- | --- |
| 3 | Color Ramp → Color | Math (Multiply) → top input |
| 4 | Shadow Raycast → output | Math (Multiply) → bottom input |

1. **Add → Search** `math`. Set it to **Multiply**.
2. **Add → Search** `shadow raycast`. Drop it under the Color Ramp.
3. Make connections 3 and 4.

### 2D · Into the sum

| Connect | From | To |
| --- | --- | --- |
| 5 | Math (Multiply) → Value | Light Accumulation → **Diffuse Light** |

| Light Accumulation | Value |
| --- | --- |
| Diffuse Color | **#E8414F** |

1. Make connection 5. Set **Diffuse Color** on Light Accumulation to **#E8414F**.
2. Switch the 3D Viewport to **Rendered** ![Rendered icon](../../assets/blender5.3/icon-shading-rendered.png) shading. The monkey is red with hard, flat bands of light and shadow, like a cartoon.

- [ ] Five connections are made and the monkey shows flat cartoon bands

## Part 3 · Test it

1. Click the **Light** and move it around the monkey with the Move tool. The light and shadow bands slide across the face, following the light.
2. Choose **Add → Light → Point** ![Light icon](../../assets/blender5.3/svg/icon-object-light.svg) and place it on the other side. Light Accumulation runs the same chain for the second light and adds both, so you get bands from both sides.

- [ ] Moving the light moves the bands
- [ ] A second light adds its own bands

## Extra · Finished early?

Optional. **Add → Search** `light info`. Multiply its **Color** by the Color Ramp before the shadow, then give each light a different colour. Each light now paints its own coloured bands.

## Troubleshooting

| Problem | Fix |
| --- | --- |
| The monkey is black | Check connection 5 into **Diffuse Light**, and that there is a light in the scene. |
| Smooth shading, not bands | Color Ramp **Interpolation** must be **Constant**. |
| Can't find the nodes | Check Blender 5.3 and use **Add → Search**. |
| Nothing changes in the viewport | Use **Rendered** ![Rendered icon](../../assets/blender5.3/icon-shading-rendered.png) shading with **EEVEE**. Cycles ignores these nodes. |
| No shadow bands | Check connection 4 from Shadow Raycast, and that the light has shadows on. |
