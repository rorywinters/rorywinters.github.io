---
title: Spell Book 3 (Expert): One Magic Dial, Drivers and a Rising Rune Circle
program: Blender 5.3
foldintro: yes
blurb: Control the writing and the light from one Magic dial using drivers, build a glowing rune circle from three toruses, make it rise and spin off the page, and give it a flicker with a Noise modifier in the Graph Editor. About 45 minutes.
---
In Spell Book 2 the writing and the light each had their own keyframes, so changing the timing meant fixing both. Now you make one **Magic** dial that drives both of them. Then a glowing rune circle rises off the page, spins, and flickers like real magic. These steps are for Blender 5.3.

**The Blender 5.3 series:** [Interface 0 · Make an H Two Different Ways](../s01-sidebar-search-outliner/) · [Interface 1 · Create a Snowman: the Move, Scale and Transform Tools](../b01-snowman/) · [Rigging 0 · A Swaying Candle Flame](../r00-candle-flame/) · [Rigging 1 · An Inflatable Tube Man](../r01-tube-man/) · [Rigging 2 · A Swimming Piranha](../r02-piranha-swim/) · [Rigging 3 · A Walking Spider](../r03-spider-walk/) · [Rigging 4 · Spider Control Circles](../r04-spider-control-circles/) · [Rigging 5 · Linked Legs: the Spider Walks in a Straight Line](../r05-spider-linked-legs-walk/) · [Interface and Modelling 0 · The New Quad Sphere](../s02-quad-sphere/) · [Interface and Modelling 1 · Exact Sizes in Edit Mode and Snapping to Origins](../s03-edit-dimensions-snap-origin/) · [Interface and Modelling 2 · Round Windows with Built-in Loop Tools](../s04-round-window-looptools/) · [Interface and Modelling 3 · Sticky Notes for Your Nodes: the Comment Node](../s11-comment-node-notes/) · [Effects and Editing 0 · Glow with Scene Effects: Bloom and Vignette](../s05-bloom-vignette-effects/) · [Effects and Editing 1 · A Film Look: Grain, Chromatic Aberration and Effect Order](../s06-film-look-effect-order/) · [Effects and Editing 2 · Make Your Own Scene Effect](../s20-make-your-own-scene-effect/) · [Effects and Editing 3 · Ripple Editing in the Video Sequencer](../s07-ripple-editing/) · [Grease Pencil Drawing 0 · Grease Pencil: Fix Lines Without Leaving Draw Mode](../s15-grease-pencil-edit-while-drawing/) · [Grease Pencil Drawing 1 · Grease Pencil: The Carver Cookie Cutter](../s16-grease-pencil-carver/) · [Grease Pencil Drawing 2 · Grease Pencil: Fill Many Spaces and Gradient Colours](../s17-grease-pencil-multi-fill-gradient/) · [Cameras, Light and Shading 0 · Clay Renders with Ray-Traced Shadows in Solid Mode](../s12-clay-shadows-solid-mode/) · [Cameras, Light and Shading 1 · A Sunset with the Sky Texture Sun](../s13-sunset-sky-sun-disc/) · [Cameras, Light and Shading 2 · Real-Time Cycles with the DLSS Denoiser](../s14-realtime-cycles-dlss/) · [Cameras, Light and Shading 3 · Fisheye and 360° Shots in EEVEE](../s08-eevee-fisheye-360/) · [Cameras, Light and Shading 4 · A Rainbow Prism with Glass Dispersion](../s09-glass-dispersion-rainbow/) · [Cameras, Light and Shading 5 · Frosted, Streaky Glass with Anisotropy](../s18-frosted-streaky-glass/) · [Cameras, Light and Shading 6 · Cartoon Shading with Material Lighting Nodes](../s10-toon-shading-light-nodes/) · [Animation 0 · Copy Animation from One Object to Another](../s19-copy-world-space-animation/) · [Animation 1 · Fix a Flipping Spin by Converting Rotation Modes](../s21-convert-rotation-modes/) · [Animation 2 · Spell Book 1 (Simple): Open the Cover and Light the Words](../s23-spell-book-open-glow/) · [Animation 3 · Spell Book 2 (Intermediate): Writing That Lights Up Letter by Letter](../s24-spell-book-write-on/) · Animation 4 · Spell Book 3 (Expert): One Magic Dial, Drivers and a Rising Rune Circle (this lesson) · [Simulation and Geometry Nodes 0 · Waving Canadian Flag](../b02-waving-canadian-flag/)

### About this lesson

- **Learning objective:** We are learning to control several settings from one value with drivers, and to add movement to an animation curve with an F-Curve modifier.
- **Prior knowledge:** [Spell Book 2 (Intermediate): Writing That Lights Up Letter by Letter](../s24-spell-book-write-on/) (you need its **spellbook_2.blend**)
- **File you need:** your **spellbook_2.blend** from Spell Book 2
- **Time:** about 45 minutes

### Success criteria

- I can add a custom property and drive two different settings from it with simple expressions.
- I can retime the whole spell by moving one keyframe.
- I can build, animate and flicker a rune circle using the Graph Editor's Noise modifier.

### Key vocabulary

| Word | Meaning |
| --- | --- |
| **Custom property** | A setting you invent and add to an object, like **magic** from 0 to 1. |
| **Driver** | A link that sets one value from another, through a small formula. A driven box turns purple. |
| **Expression** | The driver's formula, such as `magic*300`. |
| **F-Curve** | The curve the Graph Editor draws for one animated value. |
| **Modifier (F-Curve)** | An extra layer on an F-Curve. **Noise** adds a random wobble without extra keyframes. |

### Colour key

| Colour | Meaning |
| --- | --- |
| Green | Safe to change. No real effect on speed. |
| Amber | Raises the load a little. Fine at the values given. |
| Red | Use with caution. Big effect on speed or memory. |

This lesson's amber settings: **Rendered** ![Rendered icon](../../assets/blender5.3/icon-shading-rendered.png) shading and **Bloom** (from Spell Book 1). There are no red settings.

### Where things are

| Thing | Where on the screen |
| --- | --- |
| **Object Properties → Custom Properties** ![Object Properties icon: an orange square](../../assets/blender5.3/icon-tab-object.png) | Properties editor, the orange square. Custom Properties is the last panel; click ▸ to open it |
| **Object Data Properties** (light) ![Light data icon](../../assets/blender5.3/icon-data-light.png) | Properties editor, the green light bulb, while the light is selected |
| **Shader Editor** | **Shading** workspace tab, bottom half |
| **Graph Editor** | Change the Timeline: **Editor Type** dropdown, top-left corner of the Timeline → **Graph Editor** |
| **Graph Editor Sidebar → Modifiers** tab | Right edge of the Graph Editor. **View → Sidebar** (Shortcut: N) |
| Everything else | Same places as in [Spell Book 1](../s23-spell-book-open-glow/) |

```brief
Part 1 · Make the Magic dial
1A · Empty | Add → Empty → Plain Axes · name Magic · Location 0 · 2.5 · 0
1B · Property | Object Properties → Custom Properties → New | gear: name magic · Min 0 · Max 1
1C · Keys | Frame 40 magic 0 · key | Frame 100 magic 1 · key
Part 2 · Drive the writing
2A · Clear | Shading · Spell · Subtract bottom Value → Clear Keyframes
2B · Driver | right-click → Add Driver | Expression magic*1.2-0.1 · variable magic · Object Magic · Path ["magic"] | box purple
Part 3 · Drive the light
3A · Driver | MagicLight · Power → Clear Keyframes → Add Driver | Expression magic*300
3B · Retime | move magic's frame 100 key to 70 | writing + light both faster
Part 4 · Build the rune circle
4A · Ring | Add Torus · Major Segments 6 · Minor Segments 4 · Major Radius 1 · Minor Radius 0.02
4B · Star | Torus · Major Segments 3 | Torus · Major Segments 3 · Rotation Z 180°
4C · Join | select all three · Object → Join · name Runes | RuneGlow · Emission #36C8FF · Strength 0
Part 5 · Rise and spin
5A · Length | Timeline End 220
5B · Keys | Frame 100 · Z 0.55 · Rot Z 0 · Scale 0.01 | Frame 130 · Scale 0.6 · Strength 15 | Frame 220 · Z 1.8 · Rot Z 360
Part 6 · Flicker
6A · Graph Editor | Timeline → Editor Type → Graph Editor · click Strength channel
6B · Noise | Sidebar → Modifiers → Add Modifier → Noise · Scale 2 · Strength 4 | Play · save
Extra · Finished early? (optional)
Steady spin | Graph Editor · Rotation Z channel · Key → Interpolation Mode → Linear
```

## Part 1 · Make the Magic dial

### 1A · A control object

| Sidebar → Item | Axis | Value |
| --- | --- | --- |
| **Location** | X | `0` m |
|  | Y | `2.5` m |
|  | Z | `0` m |

1. Open your **spellbook_2.blend** and choose **File → Save As** → `spellbook_3.blend`.
2. Choose **Add → Empty → Plain Axes**. Type the **Location** from the table. A small cross of lines appears behind the book. It won't show in a render; it's just a handle to hold the dial.
3. Rename it `Magic`.

### 1B · Add the dial

| Edit Property (gear) | Value |
| --- | --- |
| Type | Float |
| Property Name | `magic` |
| Default Value | `0` |
| Min | `0` |
| Max | `1` |

1. With **Magic** selected, open **Object Properties** ![Object Properties icon](../../assets/blender5.3/icon-tab-object.png). Scroll to the bottom and open **Custom Properties** ▸.
2. Click **New**. A row called **prop** appears with the value `1.000`.
3. Click the **gear** at the right end of that row. Type the values from the table and click **OK**. The row now reads **magic**, and the value can only slide from 0 to 1.

### 1C · Keyframe the dial

| Frame | magic |
| --- | --- |
| 40 | `0` |
| 100 | `1` |

1. Go to frame `40`. Set **magic** to `0`, right-click it and choose **Insert Keyframe** (Shortcut: hover over it and press I). It turns yellow ![Keyframe icon](../../assets/blender5.3/svg/icon-keyframe.svg).
2. Go to frame `100`. Set **magic** to `1` and insert a keyframe again.
3. Drag through the frames. The number climbs from 0 to 1 between frames 40 and 100, but nothing in the book changes yet. That's what drivers fix.

- [ ] A **Magic** empty sits behind the book with a **magic** property
- [ ] **magic** is 0 at frame 40 and 1 at frame 100

## Part 2 · Drive the writing

The writing's glow line needs to move from `-0.1` to `1.1` while magic goes from 0 to 1. The formula `magic*1.2-0.1` does that: 0 gives −0.1, and 1 gives 1.1.

| Driver popover | Value |
| --- | --- |
| Type | Scripted Expression |
| Expression | `magic*1.2-0.1` |
| Variable name | `magic` (was **var**) |
| Variable type | Single Property |
| Prop | Object → **Magic** |
| Path | `["magic"]` |

### 2A · Clear the old keys

1. Click **Spell**, then the **Shading** tab. Find the **Subtract** node from Spell Book 2.
2. Right-click its bottom **Value** (yellow or green) and choose **Clear Keyframes**. It turns grey.

### 2B · Add the driver

@figure reveal-node-tree-driver.svg Finished nodes | The same node tree as Spell Book 2. The only change is that Subtract's bottom Value now comes from a driver (purple) instead of keyframes.

1. Right-click the Subtract bottom **Value** and choose **Add Driver**. A popover opens, and the box turns purple.
2. In the popover, check **Type** says **Scripted Expression**. Replace the **Expression** `var` with `magic*1.2-0.1`.
3. In the variable box below it, click the name **var** and type `magic`.
4. Next to **Prop**, leave the first dropdown on **Object** and click the box beside it. Pick **Magic**.
5. In **Path**, type `["magic"]` (square brackets and quotes included).
6. Click in the 3D Viewport to close the popover. Go back to **Layout**, switch to **Rendered** ![Rendered icon](../../assets/blender5.3/icon-shading-rendered.png) and drag through frames 40 to 100. The letters still light up left to right: magic is now doing it.

> **Pick the right one:** Choose **Add Driver**, not **Copy as New Driver** or **Insert Keyframe**. In **Path**, the name in quotes must match the property name exactly (`magic`, lower case), or the driver shows a red error.

- [ ] The Subtract bottom **Value** is purple
- [ ] Dragging from frame 40 to 100 still sweeps the glow across the words

## Part 3 · Drive the light

| Driver popover (MagicLight → Power) | Value |
| --- | --- |
| Expression | `magic*300` |
| Variable | `magic` · Single Property · Object **Magic** · Path `["magic"]` |

### 3A · Same dial, second driver

1. Click **MagicLight**. In **Object Data Properties** ![Light data icon](../../assets/blender5.3/icon-data-light.png), right-click **Power** and choose **Clear Keyframes**.
2. Right-click **Power** again → **Add Driver**. Fill it in from the table, the same way as 2B. Power turns purple.
3. Drag through frames 40 to 100. The light grows with the writing, as before, but now both follow one dial.

### 3B · Retime the whole spell in one move

1. In the **Timeline**, click the **Magic** empty so its keys show. Click the diamond at frame `100`.
2. Choose **Key → Transform → Move**, slide it to frame `70` and click. (Shortcut: G, then type -30)
3. Click **Play** ![Play icon](../../assets/blender5.3/svg/icon-play.svg). The writing and the light both finish at frame 70, twice as fast. One key moved both.
4. Move the key back to frame `100`.

- [ ] **Power** is purple
- [ ] Moving one **magic** key changes the timing of the writing and the light together

## Part 4 · Build the rune circle

The rune circle is a hexagon with a six-point star inside, made from three thin toruses. A torus with only **6** major segments is a hexagon; with **3** it's a triangle.

| Add Torus (Adjust Last Operation) | Ring | Triangle 1 | Triangle 2 |
| --- | --- | --- | --- |
| Major Segments | `6` | `3` | `3` |
| Minor Segments | `4` | `4` | `4` |
| Major Radius | `1` m | `1` m | `1` m |
| Minor Radius | `0.02` m | `0.02` m | `0.02` m |
| Rotation Z | `0`° | `0`° | `180`° |

### 4A · The hexagon ring

1. Choose **Add → Mesh → Torus** ![Torus icon](../../assets/blender5.3/svg/icon-mesh-torus.svg). Open **Adjust Last Operation** (bottom-left corner) and type the **Ring** column. A thin hexagon appears, flat on the floor at the spine.

### 4B · The star

1. Add another **Torus** ![Torus icon](../../assets/blender5.3/svg/icon-mesh-torus.svg) and type the **Triangle 1** column. A thin triangle sits inside the hexagon, its corners touching three of the hexagon's corners.
2. Add a third **Torus** ![Torus icon](../../assets/blender5.3/svg/icon-mesh-torus.svg) and type the **Triangle 2** column. The upside-down triangle completes a six-point star. Blender may remember your last numbers, so check every box.

### 4C · Join and colour

| Material Properties (Runes) | Value |
| --- | --- |
| Surface | **Emission** |
| Color | **#36C8FF** |
| Strength | `0` |

1. Click the hexagon, then **Shift**-click both triangles. Choose **Object → Join**. (Shortcut: Ctrl+J) They become one object. Rename it `Runes`.
2. In **Material Properties** ![Material Properties icon](../../assets/blender5.3/icon-tab-material.png), click **New**, name it `RuneGlow`, and change **Surface** from Principled BSDF to **Emission**. Set the values from the table.

- [ ] One object called **Runes**: a hexagon with a six-point star inside
- [ ] It has the **RuneGlow** Emission material

## Part 5 · Rise and spin

| Runes keyframes | Location Z | Rotation Z | Scale (X, Y, Z) | RuneGlow Strength |
| --- | --- | --- | --- | --- |
| Frame 100 | `0.55` m | `0`° | `0.01` | `0` |
| Frame 130 | – | – | `0.6` | `15` |
| Frame 220 | `1.8` m | `360`° | – | – |

Also set **Location X** to `1.45` once (no key needed). A dash means no key on that frame.

### 5A · Make room

1. In the **Timeline**, set **End** to `220`.

### 5B · Keyframe it

1. With **Runes** selected, type **Location X** `1.45`.
2. Go to frame `100`. Type the frame 100 row. The rune circle shrinks to a dot on the page. Right-click **Location** → **Insert Keyframes**, then do the same for **Rotation**, **Scale**, and **Strength** in Material Properties.
3. Go to frame `130`. Type Scale `0.6` in all three boxes and Strength `15`. Insert a keyframe on **Scale** and on **Strength**. The circle now covers most of the page, glowing.
4. Go to frame `220`. Type Location Z `1.8` and Rotation Z `360`. Insert a keyframe on **Location** and on **Rotation**.
5. Click **Play** ![Play icon](../../assets/blender5.3/svg/icon-play.svg). After the writing lights up, a tiny spark grows into a glowing rune circle that rises off the page and turns once.

- [ ] The circle appears at frame 100, is full size by 130, and rises and spins until 220

## Part 6 · Flicker

| Noise modifier | Value |
| --- | --- |
| Blend Type | Replace |
| Scale | `2` |
| Strength | `4` |
| Offset, Phase, Depth | leave as they are |

### 6A · Open the Graph Editor

1. Hover over the Timeline. Click the **Editor Type** dropdown in its top-left corner and choose **Graph Editor**. The Timeline becomes a graph.
2. With **Runes** selected, look at the list on the left. Open ▸ **RuneGlow** and click the **Strength** channel. Choose **View → Frame All**. (Shortcut: Home) Its curve rises from 0 to 15 between frames 100 and 130, then stays flat.

### 6B · Add Noise

1. Choose **View → Sidebar** (Shortcut: N) and click the **Modifiers** tab on the right.
2. Click **Add Modifier** and choose **Noise**. Type the values from the table. The flat part of the curve now wiggles up and down.
3. Switch the editor back with **Editor Type** ![Editor Type button: a small clock with a down arrow](../../assets/blender5.3/icon-editor-type-timeline.png) **→ Timeline**, go to **Rendered** ![Rendered icon](../../assets/blender5.3/icon-shading-rendered.png) and click **Play** ![Play icon](../../assets/blender5.3/svg/icon-play.svg). The rune circle flickers as it rises, while the writing stays steady.
4. Choose **File → Save**.

> **Pick the right one:** Add the Noise to the **Strength** channel, not to **magic**. Noise on magic would shake the writing and the light too.

- [ ] The Strength curve wiggles in the Graph Editor
- [ ] On Play, only the rune circle flickers
- [ ] **spellbook_3.blend** is saved

## Extra · Finished early?

Optional. The spin speeds up and slows down because Blender eases between keys. In the Graph Editor, click the **Rotation** Z channel, choose **Select → All** (Shortcut: A), then **Key → Interpolation Mode → Linear**. Now it turns at one steady speed. Want a video? Add a camera and render an MP4 using the settings in [Camera Moves 1, Part 4](../../blender/camera-1-push-in/#part4), with the frame range 1 to 220.

## Troubleshooting

| Problem | Fix |
| --- | --- |
| The driven box is red or orange, not purple | The driver has an error. Right-click → **Open Drivers Editor** and check the Path is `["magic"]` and the Object is **Magic**. |
| "Python auto-execution is disabled" | Simple expressions like `magic*300` don't need it. Check for a typo in the expression, such as a space inside **magic**. |
| The words are always lit | The Subtract value still has keyframes as well as the driver. Clear Keyframes, then check it's purple. |
| Moving the magic key does nothing | You moved a keyframe on another object. Click **Magic** first so only its keys show. |
| The rune circle is a smooth ring | Major Segments is `48`. Set it to `6` (ring) or `3` (triangles). |
| The triangles don't meet the hexagon's corners | Triangle 2 needs Rotation Z `180`. All three need Major Radius `1`. |
| The circle doesn't turn | The frame 100 Rotation key is missing, so there's nothing to turn from. |
| Everything flickers | The Noise went on the **magic** channel. Remove it there and add it to **Strength**. |
