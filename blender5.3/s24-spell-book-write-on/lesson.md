---
title: Spell Book 2 (Intermediate): Writing That Lights Up Letter by Letter
program: Blender 5.3
foldintro: yes
blurb: Pick up your spell book and swap the simple fade for a glow line that sweeps across the words from left to right, built from five shader nodes, with a light that rises with it. About 30 minutes.
---
In Spell Book 1 the whole word faded up at once. Now you build a **glow line** from shader nodes that sweeps across the words from left to right, so they light up one letter at a time, as if they're being written by magic. A blue light rises with them and lights the page. These steps are for Blender 5.3.

**The Blender 5.3 series:** [Interface 0 · Make an H Two Different Ways](../s01-sidebar-search-outliner/) · [Interface 1 · Create a Snowman: the Move, Scale and Transform Tools](../b01-snowman/) · [Rigging 0 · A Swaying Candle Flame](../r00-candle-flame/) · [Rigging 1 · An Inflatable Tube Man](../r01-tube-man/) · [Rigging 2 · A Swimming Piranha](../r02-piranha-swim/) · [Rigging 3 · A Walking Spider](../r03-spider-walk/) · [Rigging 4 · Spider Control Circles](../r04-spider-control-circles/) · [Rigging 5 · Linked Legs: the Spider Walks in a Straight Line](../r05-spider-linked-legs-walk/) · [Interface and Modelling 0 · The New Quad Sphere](../s02-quad-sphere/) · [Interface and Modelling 1 · Exact Sizes in Edit Mode and Snapping to Origins](../s03-edit-dimensions-snap-origin/) · [Interface and Modelling 2 · Round Windows with Built-in Loop Tools](../s04-round-window-looptools/) · [Interface and Modelling 3 · Sticky Notes for Your Nodes: the Comment Node](../s11-comment-node-notes/) · [Effects and Editing 0 · Glow with Scene Effects: Bloom and Vignette](../s05-bloom-vignette-effects/) · [Effects and Editing 1 · A Film Look: Grain, Chromatic Aberration and Effect Order](../s06-film-look-effect-order/) · [Effects and Editing 2 · Make Your Own Scene Effect](../s20-make-your-own-scene-effect/) · [Effects and Editing 3 · Ripple Editing in the Video Sequencer](../s07-ripple-editing/) · [Grease Pencil Drawing 0 · Grease Pencil: Fix Lines Without Leaving Draw Mode](../s15-grease-pencil-edit-while-drawing/) · [Grease Pencil Drawing 1 · Grease Pencil: The Carver Cookie Cutter](../s16-grease-pencil-carver/) · [Grease Pencil Drawing 2 · Grease Pencil: Fill Many Spaces and Gradient Colours](../s17-grease-pencil-multi-fill-gradient/) · [Cameras, Light and Shading 0 · Clay Renders with Ray-Traced Shadows in Solid Mode](../s12-clay-shadows-solid-mode/) · [Cameras, Light and Shading 1 · A Sunset with the Sky Texture Sun](../s13-sunset-sky-sun-disc/) · [Cameras, Light and Shading 2 · Real-Time Cycles with the DLSS Denoiser](../s14-realtime-cycles-dlss/) · [Cameras, Light and Shading 3 · Fisheye and 360° Shots in EEVEE](../s08-eevee-fisheye-360/) · [Cameras, Light and Shading 4 · A Rainbow Prism with Glass Dispersion](../s09-glass-dispersion-rainbow/) · [Cameras, Light and Shading 5 · Frosted, Streaky Glass with Anisotropy](../s18-frosted-streaky-glass/) · [Cameras, Light and Shading 6 · Cartoon Shading with Material Lighting Nodes](../s10-toon-shading-light-nodes/) · [Animation 0 · Copy Animation from One Object to Another](../s19-copy-world-space-animation/) · [Animation 1 · Fix a Flipping Spin by Converting Rotation Modes](../s21-convert-rotation-modes/) · [Animation 2 · Spell Book 1 (Simple): Open the Cover and Light the Words](../s23-spell-book-open-glow/) · Animation 3 · Spell Book 2 (Intermediate): Writing That Lights Up Letter by Letter (this lesson) · [Animation 4 · Spell Book 3 (Expert): One Magic Dial, Drivers and a Rising Rune Circle](../s25-spell-book-magic-drivers/) · [Simulation and Geometry Nodes 0 · Waving Canadian Flag](../b02-waving-canadian-flag/)

### About this lesson

- **Learning objective:** We are learning to build a moving mask from shader nodes and keyframe one node value to sweep it across an object.
- **Prior knowledge:** [Spell Book 1 (Simple): Open the Cover and Light the Words](../s23-spell-book-open-glow/) (you need its **spellbook.blend**)
- **File you need:** your **spellbook.blend** from Spell Book 1
- **Time:** about 30 minutes

### Success criteria

- I can explain what Generated X means on the text: 0 at its left edge, 1 at its right edge.
- I can build the five-node glow line and connect it to Emission Strength.
- I can keyframe the Subtract value so the letters light up one after another between frames 40 and 100.

### Key vocabulary

| Word | Meaning |
| --- | --- |
| **Generated coordinates** | A position on the object from 0 to 1 in each direction, worked out from the object's box. On the text, X goes from 0 (left edge) to 1 (right edge). |
| **Mask** | A black-and-white pattern that decides where something happens. Here, white = glow, black = no glow. |
| **Map Range** | A node that turns one range of numbers into another, for example −0.05…0.05 into 1…0. |
| **Socket** | The coloured dot on a node where a wire plugs in. |

### Colour key

| Colour | Meaning |
| --- | --- |
| Green | Safe to change. No real effect on speed. |
| Amber | Raises the load a little. Fine at the values given. |
| Red | Use with caution. Big effect on speed or memory. |

This lesson's amber settings: **Rendered** ![Rendered icon](../../assets/blender5.3/icon-shading-rendered.png) shading and **Bloom** (both from Spell Book 1). There are no red settings.

### Where things are

| Thing | Where on the screen |
| --- | --- |
| **Shading** workspace tab | Tabs along the top of the window: Layout, Modeling, … **Shading** |
| **Shader Editor** | Bottom half of the Shading workspace. Its **Add** menu is in its own header |
| **Material Properties** ![Material Properties icon](../../assets/blender5.3/icon-tab-material.png) | Properties editor, the red checkered ball |
| **Rendered** ![Rendered icon](../../assets/blender5.3/icon-shading-rendered.png) shading ![Rendered icon](../../assets/blender5.3/icon-shading-rendered.png) | Top-right of the 3D Viewport, the last of the four circles |
| **Timeline** ![Play icon](../../assets/blender5.3/svg/icon-play.svg) | Layout workspace, bottom of the screen |
| Everything else | Same places as in [Spell Book 1](../s23-spell-book-open-glow/) |

```brief
Part 1 · Get ready
1A · Open | spellbook.blend · Save As spellbook_2.blend | Timeline End 120
1B · Shading tab | click Spell · Shading workspace | Principled BSDF + Material Output
1C · Clear old keys | right-click Emission Strength → Clear Keyframes | box turns grey
Part 2 · Build the glow line
2A · Position | Texture Coordinate · Generated → Separate XYZ · Vector
2B · Glow line | Math ▸ Subtract · X → top Value | bottom Value −0.1
2C · Soft edge | Map Range −0.05 · 0.05 → 1 · 0 | Math ▸ Multiply × 8 → Emission Strength
Part 3 · Sweep it across
3A · Keys | Frame 40 · Subtract −0.1 · key | Frame 100 · Subtract 1.1 · key
3B · Watch | Layout · Rendered · Play | letters light left to right
Part 4 · A light that rises with it
4A · Light | Point · Location 1.45 · 0 · 1.5 · Color #36C8FF
4B · Keys | Frame 40 Power 0 W · key | Frame 100 Power 300 W · key · save
Extra · Finished early? (optional)
Wider edge | Map Range From Min −0.2 · From Max 0.2 | a softer, wider glow line
```

## Part 1 · Get ready

### 1A · Open your book

1. Choose **File → Open** and open your **spellbook.blend**. Choose **File → Save As** and name it `spellbook_2.blend`, so Spell Book 1 stays safe.
2. Click **Play** ![Play icon](../../assets/blender5.3/svg/icon-play.svg) once to remind yourself: the cover opens, then the words fade up. Click **Pause**, then go to frame `100`.

### 1B · Open the Shading workspace

1. Click **Spell** in the Outliner.
2. Click the **Shading** tab along the top of the window. The bottom half is now the **Shader Editor**, showing the Glow material: a **Principled BSDF** node wired into **Material Output**.

### 1C · Clear the old fade keys

1. On the **Principled BSDF** node, find **Emission Strength**. It is yellow or green because it was keyframed in Spell Book 1.
2. Right-click it and choose **Clear Keyframes**. The box turns grey. The words keep their last value, 8, on every frame.

- [ ] **spellbook_2.blend** is open
- [ ] The Shader Editor shows the Glow material's two nodes
- [ ] **Emission Strength** is grey (no keys)

## Part 2 · Build the glow line

This is the node tree you're building. The three dotted frames match sections 2A, 2B and 2C.

@figure reveal-node-tree.svg Finished nodes | The finished glow line. Texture Coordinate gives each letter's position from left (0) to right (1). Subtract moves the glow line. Map Range gives it a soft edge. Multiply sets how bright the glow is, and the orange wire carries that into Emission Strength.

To add each node: in the Shader Editor's header choose **Add**, type the node's name in the search box at the top of the menu, click it, then click to drop it. Drop the nodes in a row, left of the Principled BSDF.

### 2A · Where is each letter?

| Connect | From | To |
| --- | --- | --- |
| 1 | Texture Coordinate → **Generated** | Separate XYZ → **Vector** |

1. **Add** → type `texture coordinate` → click **Texture Coordinate**. Drop it at the far left.
2. **Add** → type `separate xyz` → click **Separate XYZ**. Drop it to the right.
3. Drag from **Generated** (purple dot) to **Vector** on Separate XYZ. A purple wire joins them.

> **Pick the right one:** **Separate XYZ** has one purple **Vector** input and **X**, **Y**, **Z** outputs. **Separate Color** has a yellow **Color** input and **Red**, **Green**, **Blue** outputs. Use Separate XYZ.

### 2B · The glow line

| Math (Subtract) | Value |
| --- | --- |
| Operation | **Subtract** |
| Value (top) | wired from X |
| Value (bottom) | `-0.1` |

| Connect | From | To |
| --- | --- | --- |
| 2 | Separate XYZ → **X** | Subtract → **top Value** |

1. **Add** → type `subtract` → click **Math ▸ Subtract**. The node is called **Subtract**.
2. Make connection 2, from **X** to the top **Value**.
3. Set the bottom **Value** to `-0.1`. This number is the glow line's position: everything to the left of it glows.

> **Pick the right one:** Searching `subtract` also lists **Vector Math ▸ Subtract** (purple sockets) and **Mix ▸ Subtract** (yellow sockets). Click **Math ▸ Subtract**: its sockets are all grey.

### 2C · Soft edge and brightness

| Map Range | Value |
| --- | --- |
| Data type | Float |
| Interpolation | Linear |
| Clamp | ☑ on |
| From Min | `-0.05` |
| From Max | `0.05` |
| To Min | `1` |
| To Max | `0` |

| Math (Multiply) | Value |
| --- | --- |
| Operation | **Multiply** |
| Value (bottom) | `8` |

| Connect | From | To |
| --- | --- | --- |
| 3 | Subtract → **Value** | Map Range → **Value** |
| 4 | Map Range → **Result** | Multiply → **top Value** |
| 5 | Multiply → **Value** | Principled BSDF → **Emission Strength** |

1. **Add** → type `map range` → click **Map Range**. Type the values from the table. Note **To Min** is `1` and **To Max** is `0`: that flips it, so the left side glows.
2. **Add** → type `multiply` → click **Math ▸ Multiply**. Set the bottom **Value** to `8`, the same brightness as Spell Book 1.
3. Make connections 3, 4 and 5. When you plug into **Emission Strength**, its number box disappears, because the wire now sets it.
4. Look at the 3D Viewport (top). With the bottom Subtract value at `-0.1`, the words are dark.
5. Change the Subtract bottom value to `0.5`. The left half of the words glows blue and the right half stays dark. Change it to `1.1`: all of the words glow. Set it back to `-0.1`.

> **Pick the right one:** **Map Range** has **From Min**, **From Max**, **To Min** and **To Max**. Don't use **Math ▸ Multiply Add** or **Clamp** instead. For Multiply, click **Math ▸ Multiply** (grey sockets), not Vector Math or Mix.

- [ ] Five connections are made, as in the picture
- [ ] At `0.5` half the words glow; at `-0.1` none do

## Part 3 · Sweep it across

| Frame | Subtract (bottom Value) |
| --- | --- |
| 40 | `-0.1` |
| 100 | `1.1` |

### 3A · Keyframe the glow line

1. Go to frame `40`. Right-click the Subtract node's bottom **Value** and choose **Insert Keyframe** (Shortcut: hover over it and press I). It turns yellow ![Keyframe icon](../../assets/blender5.3/svg/icon-keyframe.svg).
2. Go to frame `100`. Type `1.1` and choose **Insert Keyframe** again (Shortcut: hover over it and press I).

Why −0.1 and 1.1, not 0 and 1? The soft edge is 0.1 wide. Starting a little before 0 and ending a little after 1 makes sure the first letter starts dark and the last letter ends fully lit.

### 3B · Watch it

1. Click the **Layout** tab to go back. Switch the viewport to **Rendered** ![Rendered icon](../../assets/blender5.3/icon-shading-rendered.png). Bloom is still on from Spell Book 1.
2. Click **Play** ![Play icon](../../assets/blender5.3/svg/icon-play.svg). The cover opens, then a soft blue glow sweeps across **Ignis Lux** from left to right, lighting one letter after another.

- [ ] Two yellow diamonds for the Subtract value, at frames 40 and 100
- [ ] On Play, the letters light up left to right, not all at once

## Part 4 · A light that rises with it

| Object Data Properties (Point light) | Value |
| --- | --- |
| Color | **#36C8FF** |
| Power | `0` W at frame 40, `300` W at frame 100 |

| Sidebar → Item | Axis | Value |
| --- | --- | --- |
| **Location** | X | `1.45` m |
|  | Y | `0` m |
|  | Z | `1.5` m |

### 4A · Add the light

1. Choose **Add → Light → Point** ![Light icon](../../assets/blender5.3/svg/icon-object-light.svg). Type its **Location** from the table. It floats above the middle of the page.
2. Rename it `MagicLight`. Open **Object Data Properties** ![Light data icon](../../assets/blender5.3/icon-data-light.png) (the green light bulb icon) and set **Color** to `36C8FF`.

### 4B · Keyframe its power

1. Go to frame `40`. Set **Power** to `0` W. Right-click **Power** → **Insert Keyframe** (Shortcut: hover over it and press I).
2. Go to frame `100`. Set **Power** to `300` W and insert a keyframe again. The page turns blue.
3. Click **Play** ![Play icon](../../assets/blender5.3/svg/icon-play.svg). As the words light up, blue light grows across the pages and the open cover.
4. Choose **File → Save**.

- [ ] The page and cover pick up blue light as the words appear
- [ ] **spellbook_2.blend** is saved (you need it in [Spell Book 3](../s25-spell-book-magic-drivers/))

## Extra · Finished early?

Optional. On the Map Range node, change **From Min** to `-0.2` and **From Max** to `0.2`. The glow line gets wider and softer, like the light is spreading. Try a sweep from right to left by swapping the two Subtract keyframe values.

## Troubleshooting

| Problem | Fix |
| --- | --- |
| The words glow all the time | Emission Strength isn't wired. Make connection 5 into **Emission Strength**, not **Emission Color**. |
| The whole word lights at once | Connection 2 comes from **Y** or **Z**. Wire **X** into Subtract. |
| The right side lights first | Map Range **To Min** and **To Max** are swapped. To Min `1`, To Max `0`. |
| The words never get dark | The frame 40 key is missing or isn't `-0.1`. |
| No search box in the Add menu | Just start typing after the menu opens; the search fills in. |
| The light makes the whole room blue | Power is too high, or the light is too far up. Use `300` W at Z `1.5`. |
