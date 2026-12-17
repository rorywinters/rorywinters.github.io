---
title: Waving Canadian Flag
program: Blender 5.3
foldintro: yes
blurb: Build a Canadian flag that waves in the wind with cloth physics, texture it, and set it in front of a Remembrance Day backdrop. About one class period.
---
You build a Canadian flag that waves in the wind using Blender's cloth simulation, then texture it and set it in front of a Remembrance Day backdrop. These steps are for Blender 5.3.

**The Blender 5.3 series:** [Interface 0 · Make an H Two Different Ways](../s01-sidebar-search-outliner/) · [Interface 1 · Create a Snowman: the Move, Scale and Transform Tools](../b01-snowman/) · [Rigging 0 · A Swaying Candle Flame](../r00-candle-flame/) · [Rigging 1 · An Inflatable Tube Man](../r01-tube-man/) · [Rigging 2 · A Swimming Piranha](../r02-piranha-swim/) · [Rigging 3 · A Walking Spider](../r03-spider-walk/) · [Rigging 4 · Spider Control Circles](../r04-spider-control-circles/) · [Rigging 5 · Linked Legs: the Spider Walks in a Straight Line](../r05-spider-linked-legs-walk/) · [Interface and Modelling 0 · The New Quad Sphere](../s02-quad-sphere/) · [Interface and Modelling 1 · Exact Sizes in Edit Mode and Snapping to Origins](../s03-edit-dimensions-snap-origin/) · [Interface and Modelling 2 · Round Windows with Built-in Loop Tools](../s04-round-window-looptools/) · [Interface and Modelling 3 · Sticky Notes for Your Nodes: the Comment Node](../s11-comment-node-notes/) · [Effects and Editing 0 · Glow with Scene Effects: Bloom and Vignette](../s05-bloom-vignette-effects/) · [Effects and Editing 1 · A Film Look: Grain, Chromatic Aberration and Effect Order](../s06-film-look-effect-order/) · [Effects and Editing 2 · Make Your Own Scene Effect](../s20-make-your-own-scene-effect/) · [Effects and Editing 3 · Ripple Editing in the Video Sequencer](../s07-ripple-editing/) · [Grease Pencil Drawing 0 · Grease Pencil: Fix Lines Without Leaving Draw Mode](../s15-grease-pencil-edit-while-drawing/) · [Grease Pencil Drawing 1 · Grease Pencil: The Carver Cookie Cutter](../s16-grease-pencil-carver/) · [Grease Pencil Drawing 2 · Grease Pencil: Fill Many Spaces and Gradient Colours](../s17-grease-pencil-multi-fill-gradient/) · [Cameras, Light and Shading 0 · Clay Renders with Ray-Traced Shadows in Solid Mode](../s12-clay-shadows-solid-mode/) · [Cameras, Light and Shading 1 · A Sunset with the Sky Texture Sun](../s13-sunset-sky-sun-disc/) · [Cameras, Light and Shading 2 · Real-Time Cycles with the DLSS Denoiser](../s14-realtime-cycles-dlss/) · [Cameras, Light and Shading 3 · Fisheye and 360° Shots in EEVEE](../s08-eevee-fisheye-360/) · [Cameras, Light and Shading 4 · A Rainbow Prism with Glass Dispersion](../s09-glass-dispersion-rainbow/) · [Cameras, Light and Shading 5 · Frosted, Streaky Glass with Anisotropy](../s18-frosted-streaky-glass/) · [Cameras, Light and Shading 6 · Cartoon Shading with Material Lighting Nodes](../s10-toon-shading-light-nodes/) · [Animation 0 · Copy Animation from One Object to Another](../s19-copy-world-space-animation/) · [Animation 1 · Fix a Flipping Spin by Converting Rotation Modes](../s21-convert-rotation-modes/) · [Animation 2 · Spell Book 1 (Simple): Open the Cover and Light the Words](../s23-spell-book-open-glow/) · [Animation 3 · Spell Book 2 (Intermediate): Writing That Lights Up Letter by Letter](../s24-spell-book-write-on/) · [Animation 4 · Spell Book 3 (Expert): One Magic Dial, Drivers and a Rising Rune Circle](../s25-spell-book-magic-drivers/) · Simulation and Geometry Nodes 0 · Waving Canadian Flag (this lesson)

### About this lesson

- **Learning objective:** We are learning to make cloth move with physics: pin it, blow it with wind, texture it and render it as a video.
- **Prior knowledge:** [Interface Lesson 0 · Make an H Two Different Ways](../s01-sidebar-search-outliner/) (Edit Mode, typing values in the Sidebar) and [Interface Lesson 1 · Create a Snowman](../b01-snowman/) (adding shapes, Front view, materials)
- **Files you need** (shared by your teacher in Google Classroom): `canada_flag.png` (the flag texture, 4096 × 2048) and `remembrance_background.png` (the backdrop, 3840 × 2160)
- **Time:** about one class period

Save your file often with **File → Save** (Shortcut: Ctrl+S). Simulations can be slow, and **Edit → Undo** ![Undo icon](../../assets/blender5.3/svg/icon-edit-undo.svg) is your friend (Shortcut: Ctrl+Z).

### Success criteria

- I can subdivide a plane and pin some of its vertices with a vertex group.
- I can add cloth physics and a wind force field and tune them until the flag flies.
- I can map an image onto the cloth and render the animation as an MP4 video.

### Key vocabulary

| Word | Meaning |
| --- | --- |
| **Subdivide** | Cut every face into smaller faces, so the cloth has room to ripple. |
| **Vertex group** | A named list of vertices. The **Pin** group tells the cloth which vertices stay fixed. |
| **Cloth** | A physics setting that makes a mesh hang, fold and flap like fabric. |
| **Force field** | An object that pushes physics objects. **Wind** pushes along its yellow arrow. |
| **Image Texture** | A node that puts a picture on a material. |
| **Mapping** | A node that moves, turns or scales where a picture lands. |
| **Emission** | A material that gives off its own light, so lamps don't change its colours. |
| **Bake** | Work out the whole simulation once and save it, so playback and rendering don't redo it. |

### Flag colours

| Colour | Hex (click to copy) |
| --- | --- |
| Canadian flag red (FIP red, the Government of Canada's digital value) | `FF0000` |
| Flag white | `FFFFFF` |

**Quick notes:** your flag picture already has these colours. Use the codes to check your render, and anywhere you add your own red or white (the rope in Part 6).

### Colour key

| Colour | Meaning |
| --- | --- |
| Green | Safe to change. No real effect on playback, baking or render time. |
| Amber | Raises the load a little. Fine at the values given, slower if pushed higher. |
| Red | Use with caution. Big effect on speed or memory. Too high can freeze or crash Blender. |

For every red setting you get two values: a lighter one to use while you work, and the final one for rendering.

### Where things are

| Thing | Where on the screen |
| --- | --- |
| **Sidebar → Item** tab ![Item tab](../../assets/blender5.3/icon-sidebar-item-tab-flat.png) | Right edge of the 3D Viewport. **View → Sidebar** (Shortcut: N) |
| **Mode** menu | 3D Viewport header, far left: **Object Mode** ![Object Mode icon](../../assets/blender5.3/svg/icon-object-mode.svg) or **Edit Mode** ![Edit Mode icon](../../assets/blender5.3/svg/icon-mode-edit.svg) |
| **Properties** editor | Bottom-right of the window. Its tabs run down its left edge. |
| **Data** tab ![Data tab](../../assets/blender5.3/icon-tab-data.png) | Properties editor, green triangle. Holds **Vertex Groups**. |
| **Physics** tab ![Physics tab](../../assets/blender5.3/icon-tab-physics.png) | Properties editor, blue circle with an orbit. Holds **Cloth** and the wind settings. |
| **Modifiers** tab ![Modifiers tab](../../assets/blender5.3/icon-tab-modifiers.png) | Properties editor, blue wrench |
| **Output** tab ![Output tab](../../assets/blender5.3/icon-tab-output.png) | Properties editor, printer. Size, frame range and video settings. |
| **Shading** workspace | Tabs along the very top of the window. Node editor along the bottom half. |
| **Timeline** | Along the bottom of the Layout workspace, with the frame number box and ![Play icon](../../assets/blender5.3/svg/icon-play.svg) **Play** ![Play icon](../../assets/blender5.3/svg/icon-play.svg) |

### The settings

| Object | Setting | Value |
| --- | --- | --- |
| Flag (Plane) | Scale | X 2 · Y 1 · Z 1 (4 m × 2 m) |
| Flag | Subdivide · Number of Cuts (amber) | 40 |
| Flag | Rotation X | 90° |
| Wind | Location X · Rotation Y | −3 m · 90° |
| Wind | Strength · Noise Amount | 800 · 2 |
| Flag cloth | Vertex Mass · Gravity · Quality Steps (amber) | 0.1 · 0.6 · 10 |
| Flag | Subdivision Surface (red) · Solidify (amber) | Viewport 0, Render 2 · 0.01 m |
| Backdrop (Plane) | Rotation X · Scale X | 90° · 1.78 |
| Sun | Strength | 3 |

**Quick notes:** the flag is a 2:1 plane cut into a fine grid, standing up, pinned at its two left corners. Wind blows from the left. Light cloth plus moderate wind looks natural; heavy cloth needs so much wind that it looks stiff.

```brief
Part 1 · Build the flag mesh
1A · Plane | Add → Mesh → Plane | Scale X 2 → 4 × 2 m
1B · Subdivide | Edit Mode · Select → All | Edge → Subdivide · Cuts 40 (amber)
Part 2 · Pin the corners
2 · Pin group | Top view · 3 verts per left corner | Data tab · Vertex Groups + → Pin → Assign
Part 3 · Stand it up, add cloth
3A · Upright | Object Mode · Rotation X 90
3B · Cloth | Physics → Cloth | Shape → Pin Group Pin · hangs on Play
Part 4 · Wind
4A · Wind | Add → Force Field → Wind | Rotation Y 90 · X −3 m
4B · Settings | Strength 800 · Noise 2 | Mass 0.1 · Gravity 0.6 · Steps 10
Part 5 · Flag texture
5A · Image | Shading · New · Add → Texture → Image Texture | canada_flag.png Color → Base Color
Part 6 · Look better
6 · Cloth look | Shade Smooth · Subdivision 0 / Render 2 (red) | Solidify 0.01 · Roughness 0.8 · Sheen 0.3
Part 7 · Backdrop and render
7A · Backdrop | Plane · Rot X 90 · Scale X 1.78 | Emission · Shadow off
7B · Light | Sun · Strength 3
7C · MP4 | Bake cloth · 1920 × 1080 | Media Type Video · MPEG-4 · H.264
```

## Part 1 · Build the flag mesh

The flag is a flat rectangle with enough faces for the cloth to ripple.

### 1A · The plane

1. Double-click the **Blender 5.3** shortcut ![Blender 5.3 desktop shortcut](../../assets/blender5.3/icon-desktop-shortcut.png). On the splash screen, under **New File**, click **General**.
2. Click the default cube and choose **Object → Delete** ![Delete icon](../../assets/blender5.3/icon-delete-x.png). (Shortcut: X)
3. Choose **Add → Mesh** ![Mesh icon](../../assets/blender5.3/svg/icon-add-mesh.svg) **→ Plane** ![Plane icon](../../assets/blender5.3/icon-mesh-plane.png). (Shortcut: Shift+A)
4. Choose **View → Sidebar** and click the **Item** tab ![Item tab](../../assets/blender5.3/icon-sidebar-item-tab-flat.png). (Shortcut: N)
   ![Item tab, Object Mode | The Sidebar Item tab in Object Mode: Location, Rotation, Scale and Dimensions boxes](../../assets/blender5.3/shots/sidebar-item-object-mode.png)
5. Under **Scale**, click the **X** box, type `2` and press **Enter**. The plane becomes a 2:1 rectangle, the shape of the Canadian flag. Scaling along X keeps the flag wide and the picture right-side up later. (Shortcut: S, X, 2, Enter)

```panel
Scale:
X | 2.000
Y | 1.000
Z | 1.000
```

```panel
Dimensions:
X | 4 m
Y | 2 m
Z | 0 m
```

6. Check the **Dimensions** read 4 m and 2 m. Location and Rotation stay at 0.

### 1B · Subdivide

1. Open the **Mode** menu and choose **Edit Mode** ![Edit Mode icon](../../assets/blender5.3/svg/icon-mode-edit.svg). (Shortcut: Tab)
   ![The Mode menu open in the 3D Viewport header](../../assets/blender5.3/shots/mode-dropdown.png)
2. Choose **Select → All** (Shortcut: A). The whole plane turns orange. (Shortcut: A)
3. Choose **Edge → Subdivide**. A small **Subdivide** panel appears in the bottom-left corner of the 3D Viewport. Click its title if it's closed.
4. In that panel, set **Number of Cuts** to `40` (amber). The plane fills with a fine grid. More cuts give finer ripples but a slower simulation.

- [ ] A 4 m × 2 m rectangle covered in a fine grid

## Part 2 · Pin the corners

A real flag clips to the rope at its top and bottom corners. A vertex group tells Blender which vertices stay fixed.

1. Stay in **Edit Mode** ![Edit Mode icon](../../assets/blender5.3/svg/icon-mode-edit.svg) and click **Vertex select** ![Vertex select icon](../../assets/blender5.3/svg/icon-select-vertex.svg) in the 3D Viewport header, just right of the Mode menu. (Shortcut: 1)
   ![The three select mode buttons: Vertex (left, highlighted), Edge and Face](../../assets/blender5.3/shots/select-mode-buttons.png)
2. Choose **View → Viewpoint → Top**, then **Select → None**. (Shortcut: Numpad 7, then Alt+A)
3. Click the **top-left corner** vertex, then **Shift**-click the two vertices just below it.
4. **Shift**-click the **bottom-left corner** vertex and the two just above it.
5. In the **Properties** editor, click the **Data** tab ![Data tab](../../assets/blender5.3/icon-tab-data.png) (green triangle).
6. In the **Vertex Groups** panel, click **+**. Double-click the new group's name, type `Pin` and press **Enter**.
7. Click **Assign**.

**Check it:** choose **Select → None**, then click **Select** in the Vertex Groups panel. Only your six corner vertices light up.

Pin two or three vertices per corner, not one. A single pinned vertex pulls the cloth into a sharp spike.

- [ ] Clicking Select in the Pin group lights up only the six corner vertices

## Part 3 · Stand it up and add cloth

The flag must be upright so it hangs instead of falling flat like a hammock.

### 3A · Stand it up

1. Open the **Mode** menu and choose **Object Mode** ![Object Mode icon](../../assets/blender5.3/svg/icon-object-mode.svg). (Shortcut: Tab)
2. In the Sidebar **Item** tab ![Item tab](../../assets/blender5.3/icon-sidebar-item-tab-flat.png), click **Rotation X**, type `90` and press **Enter**. (Shortcut: R, X, 90, Enter)

```panel
Rotation:
X | 90°
Y | 0°
Z | 0°
```

3. Choose **View → Viewpoint → Front** and check the flag is wide and upright. (Shortcut: Numpad 1)

### 3B · Cloth

1. In the **Properties** editor, click the **Physics** tab ![Physics tab](../../assets/blender5.3/icon-tab-physics.png) (blue circle with an orbit) and click **Cloth**.
   ![Properties tabs | The Properties tabs with their names: Physics is the blue circle with an orbit, Data the green triangle](../../assets/blender5.3/shots/properties-visible-tabs.png)
2. Click the **>** arrow beside **Shape** to open it, and set **Pin Group** to **Pin**.
3. In the **Timeline**, click the current frame box and type `1`. Click **Play** ![Play icon](../../assets/blender5.3/svg/icon-play.svg). (Shortcut: Space)

With no wind, the flag hangs straight down from its two left corners. Click the same button again to stop (Shortcut: Space), then set the frame back to `1`.

> **Pick the right one:** don't click **Apply** on the Cloth modifier. Applying freezes the flag in its current shape and removes the simulation.

- [ ] On Play, the flag hangs down from its two left corners

## Part 4 · Add the wind

A Wind force field pushes the cloth along the direction of its yellow arrow.

### 4A · Place the wind

1. Set the Timeline frame to `1`.
2. Choose **Add → Force Field** ![Force Field icon](../../assets/blender5.3/icon-add-force-field.png) **→ Wind**. (Shortcut: Shift+A) The new **Wind** object is selected.
3. Check the **Wind** is selected in the Outliner, not the flag. In the Sidebar **Item** tab ![Item tab](../../assets/blender5.3/icon-sidebar-item-tab-flat.png), set its **Location X** and **Rotation Y**. The arrow now points sideways across the flag, from the pole end. (Shortcut: G, X, −3, Enter, then R, Y, 90, Enter)

```panel
Location:
X | -3 m
Y | 0 m
Z | 0 m
```

```panel
Rotation:
X | 0°
Y | 90°
Z | 0°
```

### 4B · Wind and cloth settings

1. With the **Wind** still selected, open the **Physics** tab ![Physics tab](../../assets/blender5.3/icon-tab-physics.png) and set the wind values.

```panel
Settings (Wind):
Strength | 800
Noise Amount | 2
```

2. Click the flag. In its **Physics** tab ![Physics tab](../../assets/blender5.3/icon-tab-physics.png) under **Cloth**, set the three values. Open each panel with its **>** arrow. A light flag lifts with a gentle wind; a heavy flag needs so much wind that it looks stiff.

```panel
Cloth:
Quality Steps (amber) | 10 (5 while testing)
Physical Properties → Vertex Mass | 0.1 kg
Field Weights → Gravity | 0.6
```

3. Set the frame to `1` and click **Play** ![Play icon](../../assets/blender5.3/svg/icon-play.svg). (Shortcut: Space)

The flag streams out to the side and ripples. If it blows back toward the pole, set the wind's **Rotation Y** to `-90`. If it barely moves, raise the strength a little; if it whips wildly, lower it. Change one setting at a time, go back to frame 1, and play again to compare.

- [ ] On Play, the flag streams out sideways and ripples

## Part 5 · Add the flag texture

### 5A · The image

1. Stop playback, set the frame to `1` and click the flag. Click the **Shading** workspace tab at the top of the window.
   ![The Shading workspace: the 3D Viewport on top and the node editor along the bottom half](../../assets/blender5.3/shots/shading-workspace.png)
2. In the node editor header at the bottom, click **New**. A **Principled BSDF** and a **Material Output** node appear.
3. With the mouse over the node editor, choose **Add → Texture → Image Texture** and click to place it left of the Principled BSDF. (Shortcut: Shift+A)
4. On the Image Texture node, click **Open** ![Open Image: folder button](../../assets/blender5.3/icon-image-open.png), find `canada_flag.png` and click **Open Image**. (Shortcut: drag the PNG from your folder straight into the node editor.)
5. Drag from **Image Texture: Color** (yellow dot) to **Principled BSDF: Base Color**.

The flag shows the red bands and maple leaf in the viewport. The red should look like `FF0000` and the middle like `FFFFFF`.

- [ ] The flag shows the maple leaf the right way up

## Part 6 · Make it look better

Smoothing, thickness and a fabric material turn the flag from blocky paper into cloth. Modifier order, top to bottom: **Cloth**, **Subdivision Surface**, **Solidify**.

1. Go back to the **Layout** workspace tab. With the flag selected, choose **Object → Shade Smooth**. The faceted look softens.
2. Open the **Modifiers** tab ![Modifiers tab](../../assets/blender5.3/icon-tab-modifiers.png) (blue wrench) and choose **Add Modifier → Generate → Subdivision Surface** (red). Raise Levels Viewport to 2 only to check the final look.

```panel
Subdivision Surface (red):
Levels Viewport | 0 while working, 2 to check
Render | 2
```

3. Choose **Add Modifier → Generate → Solidify** (amber). Turn it off in the viewport with its **Show in Viewport** button ![Show in Viewport: a monitor](../../assets/blender5.3/icon-show-in-viewport-monitor.png) while you adjust the motion.

```panel
Solidify (amber):
Thickness | 0.01 m
```

4. Check the stack reads **Cloth**, **Subdivision Surface**, **Solidify** from top to bottom. Never click **Apply** on any of them.
5. Open the **Material** tab ![Material tab](../../assets/blender5.3/icon-tab-material.png). Set **Roughness** to `0.8`. Click the **>** beside **Sheen** and set its **Weight** to `0.3`. The flag looks like fabric instead of plastic.
   ![Surface panel | The Material tab's Surface panel: Base Color, Metallic, Roughness, and closed panels including Sheen](../../assets/blender5.3/shots/material-principled-panels.png)
6. **Flagpole:** choose **Add → Mesh** ![Mesh icon](../../assets/blender5.3/svg/icon-add-mesh.svg) **→ Cylinder** ![Cylinder icon](../../assets/blender5.3/svg/icon-mesh-cylinder.svg). In the **Item** tab set its size and place it just left of the pinned corners.

```panel
Location:
X | -2.1 m
Y | 0 m
Z | -1 m
```

```panel
Dimensions:
X | 0.1 m
Y | 0.1 m
Z | 5 m
```

7. Give the pole a material: **Material** tab ![Material tab](../../assets/blender5.3/icon-tab-material.png) → **New**. Click the **Base Color** box, choose **Hex** and type `9A9A9A` (grey; click the code to copy it). Set **Metallic** to `0.8`.
8. **Rope:** add a second **Cylinder** ![Cylinder icon](../../assets/blender5.3/svg/icon-mesh-cylinder.svg) and set it in the **Item** tab so it runs between the pole and the flag's two corners. Give it a new material and set **Base Color** **Hex** to `FFFFFF` (flag white). It is decoration only, not part of the simulation.

```panel
Location:
X | -2.03 m
Y | 0 m
Z | 0 m
```

```panel
Dimensions:
X | 0.02 m
Y | 0.02 m
Z | 2.2 m
```

- [ ] The flag looks smooth and soft, with a grey pole and white rope beside it

## Part 7 · Backdrop, camera and render

The Remembrance Day picture goes on a large plane behind the flag, with an Emission material so lighting doesn't change its colours.

### 7A · Camera shape and backdrop

1. Open the **Output** tab ![Output tab](../../assets/blender5.3/icon-tab-output.png) (printer) and set the resolution under **Format**. This matches the backdrop's 16:9 shape.

```panel
Format:
Resolution X (amber) | 1920 px
Resolution Y (amber) | 1080 px
% | 50 for tests, 100 for the final
```

2. Choose **Add → Mesh** ![Mesh icon](../../assets/blender5.3/svg/icon-add-mesh.svg) **→ Plane** ![Plane icon](../../assets/blender5.3/icon-mesh-plane.png). In the **Item** tab, stand it up and make it 16:9.

```panel
Rotation:
X | 90°
Y | 0°
Z | 0°
```

```panel
Scale:
X | 1.780
Y | 1.000
Z | 1.000
```

3. Choose **View → Cameras → Active Camera** ![Camera view button: a small movie camera](../../assets/blender5.3/icon-nav-camera-view.png). (Shortcut: Numpad 0, or the **Camera view** button ![Camera view button: a small movie camera](../../assets/blender5.3/icon-nav-camera-view.png) at the right of the viewport) Move the plane behind the flag (raise its **Location Y**) and raise its **Scale** evenly until it fills the camera frame.
4. With the **backdrop plane** selected, go to the **Shading** workspace and click **New**.
5. Choose **Add → Texture → Image Texture**, click **Open** ![Open Image: folder button](../../assets/blender5.3/icon-image-open.png) and pick `remembrance_background.png`.
6. Click this material's **Principled BSDF** (only on the backdrop, never the flag) and choose **Node → Delete**. (Shortcut: X) Choose **Add → Shader → Emission**.
7. Drag **Image Texture: Color → Emission: Color**, then **Emission: Emission → Material Output: Surface**. The backdrop shows at full brightness.
8. Open the **Object** tab ![Object tab](../../assets/blender5.3/icon-tab-object.png) (orange square). Under **Visibility → Ray Visibility**, untick **Shadow** so the flag doesn't cast a shadow on the sky.

### 7B · Light

1. Click the **Light** in the Outliner. In its **Data** tab ![Light data](../../assets/blender5.3/icon-data-light.png) (green light bulb), click **Sun** and set its **Strength**.

```panel
Light:
Type | Sun
Strength | 3
```

2. Turn it to light the flag from the front-side: in the **Item** tab set **Rotation X** to `45°` and **Rotation Z** to `-30°`.
3. Choose **Render → Render Image** to check one frame. (Shortcut: F12) Close the render window when you've looked.

### 7C · Render to MP4

**Frames needed** = seconds × 24. For example, 10 seconds = 240 frames, 30 seconds = 720 frames, 1 minute = 1,440 frames.

1. In the **Output** tab ![Output tab](../../assets/blender5.3/icon-tab-output.png), set the values.

```panel
Format:
Resolution | 1920 × 1080, 100%
Frame Rate | 24 fps
```

```panel
Frame Range:
Frame Start | 1
End | 240 (10 seconds)
```

```panel
Output:
Output folder | click the folder icon ![Browse folder button](../../assets/blender5.3/icon-file-browse.png) and pick where to save
Media Type | Video
```

```panel
Encoding:
Container | MPEG-4
Video Codec | H.264
Output Quality | Medium Quality
```

2. Click the flag. In its **Physics** tab ![Physics tab](../../assets/blender5.3/icon-tab-physics.png) open **Cloth → Cache** and set **End** to the same number as your Frame End.
3. Bake the cloth: in the same **Cache** panel click **Bake**. An orange bar fills the Timeline, so the render doesn't recalculate the simulation.
4. Choose **Render → Render Animation**. (Shortcut: Ctrl+F12) The MP4 appears in your output folder when it finishes.

- [ ] The flag waves in front of the Remembrance Day backdrop in the MP4

## Troubleshooting

| Problem | Fix |
| --- | --- |
| Flag falls flat like a hammock | It's lying down. Select it, go to frame 1, set Rotation X to 90. |
| Flag hangs from the top or bottom edge | The rotation is wrong. Choose **Object → Clear → Rotation** (Shortcut: Alt+R), then set only Rotation X to 90. |
| Flag doesn't move at all | Check Pin Group isn't the whole flag, and go back to frame 1 before playing. |
| Flag blows toward the pole | Set the wind's Rotation Y to −90. |
| Wind rotated the flag instead | The flag was selected. **Edit → Undo** ![Undo icon](../../assets/blender5.3/svg/icon-edit-undo.svg), click the wind, and rotate again. |
| Wind must be very strong and the flag looks stiff | Make the flag lighter instead: Vertex Mass 0.1, Field Weights → Gravity 0.6, Quality Steps 10, then lower the wind to about 800 (Part 4). |
| Video starts with the flag hanging limp | That's the simulation warming up. Bake from frame 1, then set Frame Start to the first frame where the flag is flying (about 50–70). |
| Flag stops moving partway through | The cloth cache ends at frame 250 by default. Physics → Cloth → Cache → set End to match your last frame. |
| Cloth modifier is gone after clicking Apply | **Edit → Undo** ![Undo icon: a curved arrow pointing back](../../assets/blender5.3/svg/icon-edit-undo.svg) (Shortcut: Ctrl+Z), or **Edit → Undo History** and pick the step before Apply Modifier. |
| Texture is sideways | Use the **Sideways picture fix** below. |
| Image shows as solid colour or pink | Pink means Blender lost the picture file. Click **Open** ![Open Image: folder button](../../assets/blender5.3/icon-image-open.png) on the Image Texture node and pick the PNG again. |
| Flag looks blocky | **Object → Shade Smooth**, plus Subdivision Surface below Cloth in the modifier stack. |
| Flag passes through the pole | Add **Collision** physics to the pole, or move the pole slightly further from the flag. |
| Backdrop looks dark or shadowed | Use an Emission material and untick Shadow under Object tab → Visibility → Ray Visibility. |

### Sideways picture fix

If the maple leaf ever comes out sideways, a **Mapping** node turns the picture without changing the mesh.

1. Choose **Add → Input → Texture Coordinate** and place it far left. (Shortcut: Shift+A)
2. Choose **Add → Vector → Mapping** and place it between Texture Coordinate and the Image Texture.
3. Drag **Texture Coordinate: UV → Mapping: Vector**, then **Mapping: Vector → Image Texture: Vector** (purple dot, left side).
4. Type the Mapping values. The flag turns the right way.

```panel
Mapping:
Location X | 1
Rotation Z | 90°
```

If it ends up upside down, use **Rotation Z** `-90`, **Location X** `0` and **Location Y** `1`.

> **Pick the right one:** the Mapping node controls **where** the picture lands, not its colour. It plugs into the image node's **Vector** input, never between Color and Base Color. Use **Texture Coordinate: UV**, not Generated or Object.

To break a wrong link, drag the wire's input end into empty space. (Shortcut: Ctrl+right-drag across the wire)

**Video length:** seconds = frames ÷ frame rate. At 24 fps, 240 frames is 10 seconds.

Blender interface icons: © Blender Foundation and contributors, [CC BY-SA 4.0](https://creativecommons.org/licenses/by-sa/4.0/).
