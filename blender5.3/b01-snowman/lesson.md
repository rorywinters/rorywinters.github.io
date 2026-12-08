---
title: Create a Snowman: the Move, Scale and Transform Tools
program: Blender 5.3
foldintro: yes
video: https://youtu.be/pK8io3T77UA
blurb: Stack three spheres into a snowman with a carrot nose. Learn the Move, Scale and Transform tools, undo, duplicate, delete and add shapes, front view and two settings that make Blender easier to use. About 40 minutes.
---
In Lesson 0 you typed exact numbers. This time you also use Blender's **tools**: you grab arrows and handles to move and scale things by hand, then tidy them up with numbers. The snowman is how you practise. These steps are for Blender 5.3. The video was recorded in Blender 5.2; where 5.3 looks different, the steps say so.

**The Blender 5.3 series:** [Interface 0 · Make an H Two Different Ways](../s01-sidebar-search-outliner/) · Interface 1 · Create a Snowman: the Move, Scale and Transform Tools (this lesson) · [Rigging 0 · A Swaying Candle Flame](../r00-candle-flame/) · [Rigging 1 · An Inflatable Tube Man](../r01-tube-man/) · [Rigging 2 · A Swimming Piranha](../r02-piranha-swim/) · [Rigging 3 · A Walking Spider](../r03-spider-walk/) · [Rigging 4 · Spider Control Circles](../r04-spider-control-circles/) · [Rigging 5 · Linked Legs: the Spider Walks in a Straight Line](../r05-spider-linked-legs-walk/) · [Interface and Modelling 0 · The New Quad Sphere](../s02-quad-sphere/) · [Interface and Modelling 1 · Exact Sizes in Edit Mode and Snapping to Origins](../s03-edit-dimensions-snap-origin/) · [Interface and Modelling 2 · Round Windows with Built-in Loop Tools](../s04-round-window-looptools/) · [Interface and Modelling 3 · Sticky Notes for Your Nodes: the Comment Node](../s11-comment-node-notes/) · [Effects and Editing 0 · Glow with Scene Effects: Bloom and Vignette](../s05-bloom-vignette-effects/) · [Effects and Editing 1 · A Film Look: Grain, Chromatic Aberration and Effect Order](../s06-film-look-effect-order/) · [Effects and Editing 2 · Make Your Own Scene Effect](../s20-make-your-own-scene-effect/) · [Effects and Editing 3 · Ripple Editing in the Video Sequencer](../s07-ripple-editing/) · [Grease Pencil Drawing 0 · Grease Pencil: Fix Lines Without Leaving Draw Mode](../s15-grease-pencil-edit-while-drawing/) · [Grease Pencil Drawing 1 · Grease Pencil: The Carver Cookie Cutter](../s16-grease-pencil-carver/) · [Grease Pencil Drawing 2 · Grease Pencil: Fill Many Spaces and Gradient Colours](../s17-grease-pencil-multi-fill-gradient/) · [Cameras, Light and Shading 0 · Clay Renders with Ray-Traced Shadows in Solid Mode](../s12-clay-shadows-solid-mode/) · [Cameras, Light and Shading 1 · A Sunset with the Sky Texture Sun](../s13-sunset-sky-sun-disc/) · [Cameras, Light and Shading 2 · Real-Time Cycles with the DLSS Denoiser](../s14-realtime-cycles-dlss/) · [Cameras, Light and Shading 3 · Fisheye and 360° Shots in EEVEE](../s08-eevee-fisheye-360/) · [Cameras, Light and Shading 4 · A Rainbow Prism with Glass Dispersion](../s09-glass-dispersion-rainbow/) · [Cameras, Light and Shading 5 · Frosted, Streaky Glass with Anisotropy](../s18-frosted-streaky-glass/) · [Cameras, Light and Shading 6 · Cartoon Shading with Material Lighting Nodes](../s10-toon-shading-light-nodes/) · [Animation 0 · Copy Animation from One Object to Another](../s19-copy-world-space-animation/) · [Animation 1 · Fix a Flipping Spin by Converting Rotation Modes](../s21-convert-rotation-modes/) · [Animation 2 · Spell Book 1 (Simple): Open the Cover and Light the Words](../s23-spell-book-open-glow/) · [Animation 3 · Spell Book 2 (Intermediate): Writing That Lights Up Letter by Letter](../s24-spell-book-write-on/) · [Animation 4 · Spell Book 3 (Expert): One Magic Dial, Drivers and a Rising Rune Circle](../s25-spell-book-magic-drivers/) · [Simulation and Geometry Nodes 0 · Waving Canadian Flag](../b02-waving-canadian-flag/)

### About this lesson

- **Learning objective:** We are learning to move, scale and rotate objects with the tools, and to add, copy and delete objects.
- **Prior knowledge:** [Interface Lesson 0 · Make an H Two Different Ways](../s01-sidebar-search-outliner/) (looking around, selecting, the Sidebar Item tab, saving)
- **File you need:** none. You start a new General file.
- **Time:** about 40 minutes

### Success criteria

- I can move and scale an object with the tool handles, and undo what I did.
- I can add, delete and duplicate objects.
- I can type exact sizes and positions to tidy up what I did by hand.
- I can switch to Front view and check my model from more than one side.

### Key vocabulary

| Word | Meaning |
| --- | --- |
| **Toolbar** | The column of tool buttons on the left edge of the 3D Viewport. |
| **Move tool** | Shows red, green and blue arrows. Drag one to slide the object along that direction. |
| **Scale tool** | Shows a white circle and coloured handles. Makes the object bigger or smaller. |
| **Transform tool** | Move, rotate and scale handles all at once. |
| **Axis** | A direction: X (red) is left/right, Y (green) is front/back, Z (blue) is up/down. |
| **Duplicate** | Make a copy of the selected object. |
| **UV Sphere** ![UV Sphere icon](../../assets/blender5.3/svg/icon-mesh-uv-sphere.svg) | A ball made of rings, like the lines on a globe. |

### Colour key

| Colour | Meaning |
| --- | --- |
| Green | Safe to change. No real effect on speed. |
| Amber | Raises the load a little. Fine at the values given. |
| Red | Use with caution. Big effect on speed or memory. |

**Undo Steps** (Part 3) is amber: more undo steps use a little more memory. This lesson has no red settings.

### Where things are

| Thing | Where on the screen |
| --- | --- |
| **Toolbar** | Left edge of the 3D Viewport: ![Select Box tool](../../assets/blender5.3/icon-tool-select-box.png) Select Box, ![Cursor tool](../../assets/blender5.3/icon-tool-cursor.png) Cursor, ![Move tool](../../assets/blender5.3/icon-tool-move.png) Move, ![Rotate tool](../../assets/blender5.3/icon-tool-rotate.png) Rotate, ![Scale tool](../../assets/blender5.3/icon-tool-scale.png) Scale, ![Transform tool](../../assets/blender5.3/icon-tool-transform.png) Transform |
| **Navigation gizmo** ![Navigation gizmo: a ball of coloured dots, red X, green Y, blue Z](../../assets/blender5.3/icon-nav-gizmo.png) | Top-right of the 3D Viewport, with the zoom ![Zoom button: a magnifying glass](../../assets/blender5.3/svg/icon-nav-zoom.svg) and move ![Move view button: a hand](../../assets/blender5.3/svg/icon-nav-pan.svg) buttons under it |
| **Sidebar → Item** tab ![Item tab, turned flat here so you can read it](../../assets/blender5.3/icon-sidebar-item-tab-flat.png) | Right edge of the 3D Viewport. **View → Sidebar** (Shortcut: N) |
| **Adjust Last Operation** panel | Bottom-left corner of the 3D Viewport, right after you add or change something. Also **Edit → Adjust Last Operation** (Shortcut: F9) |
| **Outliner** ![Outliner icon](../../assets/blender5.3/svg/icon-editor-outliner.svg) | Top-right of the window |
| **Status bar** | The very bottom line of the window. Shows the keys you are pressing. |

### The snowman parts

| Part | Location X · Y · Z | Rotation X | Scale X · Y · Z |
| --- | --- | --- | --- |
| Bottom ball | 0 · 0 · 1.2 | 0° | 1.2 · 1.2 · 1.2 |
| Middle ball | 0 · 0 · 3.05 | 0° | 0.85 · 0.85 · 0.85 |
| Head | 0 · 0 · 4.35 | 0° | 0.6 · 0.6 · 0.6 |
| Nose | 0 · -0.75 · 4.35 | 90° | 0.1 · 0.1 · 0.25 |

**Quick notes:** a UV Sphere starts 2 m across, so Scale 1.2 makes the bottom ball 2.4 m across, and Location Z 1.2 sits it on the grid. Each ball overlaps the one below a little. The nose is rotated so its point faces the front (−Y).

```brief
Part 1 · Start and meet the tools
1A · New file | Blender menu → Splash Screen → General | [▶ 0:00](https://youtu.be/pK8io3T77UA?t=0)
1B · Tool names | Drag the toolbar's right edge | Select Box · Cursor · Move · Rotate · Scale · Transform | [▶ 1:23](https://youtu.be/pK8io3T77UA?t=83)
Part 2 · Move and undo
2A · Move tool | Red X · green Y · blue Z arrows · squares = two ways | [▶ 2:17](https://youtu.be/pK8io3T77UA?t=137)
2B · Undo | Edit → Undo (Ctrl+Z) · Edit → Redo (Shift+Ctrl+Z) | [▶ 1:55](https://youtu.be/pK8io3T77UA?t=115)
Part 3 · Preferences
3 · Preferences | Edit → Preferences | System → Undo Steps 100 · Interface → Resolution Scale 1.25 | [▶ 3:15](https://youtu.be/pK8io3T77UA?t=195)
Part 4 · Add, delete and scale
4A · Delete and add | Object → Delete · Add → Mesh → UV Sphere | [▶ 4:18](https://youtu.be/pK8io3T77UA?t=258)
4B · Scale tool | White circle = all · coloured = one way · Adjust Last Operation | [▶ 4:48](https://youtu.be/pK8io3T77UA?t=288)
4C · Keyboard scale | S · move mouse · click · right-click cancels | [▶ 6:22](https://youtu.be/pK8io3T77UA?t=382)
Part 5 · Build the body
5A · Bottom ball | Location Z 1.2 · Scale 1.2 | [▶ 7:06](https://youtu.be/pK8io3T77UA?t=426)
5B · Middle ball | Object → Duplicate Objects · Z · click | Location Z 3.05 · Scale 0.85 | [▶ 7:27](https://youtu.be/pK8io3T77UA?t=447)
5C · Front view | View → Viewpoint → Front | [▶ 8:24](https://youtu.be/pK8io3T77UA?t=504)
Part 6 · The head
6 · Head | Duplicate · Z | Location Z 4.35 · Scale 0.6 | [▶ 8:50](https://youtu.be/pK8io3T77UA?t=530)
Part 7 · Carrot nose
7A · Cone | Add → Mesh → Cone | Scale 0.1 · 0.1 · 0.25 | [▶ 9:13](https://youtu.be/pK8io3T77UA?t=553)
7B · Point it | Rotation X 90° · Location Y -0.75 · Z 4.35 | Transform tool | [▶ 10:13](https://youtu.be/pK8io3T77UA?t=613)
Part 8 · Check and fine-tune
8 · Fine-tune | View → Viewpoint → Front · Right · Top · nudge with Move | [▶ 11:39](https://youtu.be/pK8io3T77UA?t=699)
Part 9 · Finish and save
9 · Assignment | Eyes, buttons, hat · File → Save As | [▶ 13:47](https://youtu.be/pK8io3T77UA?t=827)
```

## Part 1 · Start and meet the tools

[▶ Watch this part (0:00)](https://youtu.be/pK8io3T77UA?t=0)

### 1A · Start a new file

1. Double-click the **Blender 5.3** shortcut ![Blender 5.3 desktop shortcut](../../assets/blender5.3/icon-desktop-shortcut.png). On the splash screen, under **New File**, click **General**. A grey cube sits in the middle.
2. Turn the view and zoom in and out with the navigation buttons, like in Lesson 0, so you can see the cube well.

### 1B · Show the tool names

[▶ Watch (1:23)](https://youtu.be/pK8io3T77UA?t=83)

1. Find the **Toolbar** on the left edge of the 3D Viewport.
2. Move your mouse to the toolbar's right edge until the pointer turns into a double arrow, then drag right. The tool names appear beside the icons: **Select Box** ![Select Box tool](../../assets/blender5.3/icon-tool-select-box.png), **Cursor** ![Cursor tool](../../assets/blender5.3/icon-tool-cursor.png), **Move** ![Move tool](../../assets/blender5.3/icon-tool-move.png), **Rotate** ![Rotate tool](../../assets/blender5.3/icon-tool-rotate.png), **Scale** ![Scale tool](../../assets/blender5.3/icon-tool-scale.png), **Transform** ![Transform tool](../../assets/blender5.3/icon-tool-transform.png)…

> **Pick the right one:** The **Cursor** ![Cursor tool](../../assets/blender5.3/icon-tool-cursor.png) (the red-and-white ring in the middle) is not the mouse pointer. It marks where new objects appear. If you click with the **Cursor** ![Cursor tool](../../assets/blender5.3/icon-tool-cursor.png) tool ![Cursor tool](../../assets/blender5.3/icon-tool-cursor.png) by mistake, the ring jumps. Choose **Object → Snap → Cursor to World Origin** to put it back in the middle. (Shortcut: Shift+C)

- [ ] The toolbar shows the tool names, not just icons

## Part 2 · Move and undo

### 2A · The Move tool

[▶ Watch (2:17)](https://youtu.be/pK8io3T77UA?t=137)

The colours always mean the same thing in Blender, like on the navigation ball ![Navigation gizmo](../../assets/blender5.3/icon-nav-gizmo.png): **red = X** (left and right), **green = Y** (toward you and away), **blue = Z** (up and down).

1. Click the cube, then click the **Move** ![Move tool](../../assets/blender5.3/icon-tool-move.png) tool ![Move tool](../../assets/blender5.3/icon-tool-move.png) in the toolbar. Red, green and blue arrows appear on the cube.
2. Drag the **green** arrow. The cube slides only along Y.
3. Drag one of the small coloured **squares** between two arrows. The cube moves in two directions at once, but not the third.
4. Hover over a tool in the toolbar and wait. A tip shows its name and shortcut.

- [ ] I moved the cube along one arrow, and then with a square

### 2B · Undo and redo

[▶ Watch (1:55)](https://youtu.be/pK8io3T77UA?t=115)

1. Choose **Edit → Undo** ![Undo icon: a curved arrow pointing back](../../assets/blender5.3/svg/icon-edit-undo.svg) a few times. The cube goes back to where it started. (Shortcut: Ctrl+Z)
2. Choose **Edit → Redo** ![Redo icon: a curved arrow pointing forward](../../assets/blender5.3/svg/icon-edit-redo.svg) to bring a step back, then **Edit → Undo** ![Undo icon: a curved arrow pointing back](../../assets/blender5.3/svg/icon-edit-undo.svg) again. (Shortcut: Shift+Ctrl+Z)
3. Look at the **Status bar** at the very bottom of the window. It shows the keys you press.

- [ ] The cube is back in the middle of the grid

## Part 3 · Preferences

[▶ Watch this part (3:15)](https://youtu.be/pK8io3T77UA?t=195)

| Preferences | Field | Value |
| --- | --- | --- |
| **System → Memory & Limits** | Undo Steps (amber) | 100 |
| **Interface → Display** | Resolution Scale | 1.25 |

Everything else stays at its defaults.

1. Choose **Edit → Preferences** ![Preferences icon: a gear](../../assets/blender5.3/svg/icon-preferences.svg). A Preferences window opens. (Shortcut: Ctrl+,)
2. Click **System** ![Windows System icon: a blue screen](../../assets/windows/icon-system.png) in the list on the left. Under **Memory & Limits**, set **Undo Steps** to `100`. You can now undo further back.
3. Click **Interface**. Under **Display** ![Windows Display icon: a laptop outline](../../assets/windows/icon-display.png), set **Resolution Scale** to `1.25` if the text is hard to read. All the text and buttons get bigger straight away.
4. Close the Preferences window. Blender saves these settings on its own.

- [ ] The buttons and text are a size I can read easily

## Part 4 · Add, delete and scale

### 4A · Delete the cube, add a sphere

[▶ Watch this part (4:18)](https://youtu.be/pK8io3T77UA?t=258)

1. Click the cube and choose **Object → Delete** ![Delete icon](../../assets/blender5.3/icon-delete-x.png). The cube disappears. (Shortcut: X, then Delete)
2. Choose **Add → Mesh** ![Mesh icon](../../assets/blender5.3/svg/icon-add-mesh.svg) **→ Cube** ![Cube icon](../../assets/blender5.3/svg/icon-mesh-cube.svg). It comes back. Delete it again. (Shortcut: Shift+A)
3. Choose **Add → Mesh → UV Sphere** ![UV Sphere icon](../../assets/blender5.3/svg/icon-mesh-uv-sphere.svg). A ball appears in the middle. (Shortcut: Shift+A)

> **Pick the right one:** Choose **UV Sphere** ![UV Sphere icon](../../assets/blender5.3/svg/icon-mesh-uv-sphere.svg), not **Ico Sphere** ![Ico Sphere icon](../../assets/blender5.3/svg/icon-mesh-ico-sphere.svg) or **Quad Sphere**. The UV Sphere has rings of faces like lines on a globe.

- [ ] There is one sphere in the middle and no cube

### 4B · Scale with the tool

[▶ Watch (4:48)](https://youtu.be/pK8io3T77UA?t=288)

1. Click the sphere, then click the **Scale** ![Scale tool](../../assets/blender5.3/icon-tool-scale.png) tool ![Scale tool](../../assets/blender5.3/icon-tool-scale.png). A white circle and red, green and blue handles appear.
2. Drag the **white circle**. The whole sphere grows or shrinks.
3. Drag the **green** handle. The sphere stretches into an egg along Y. Try the **red** (X) and **blue** (Z) handles too.
4. Look in the bottom-left corner for the small **Resize** panel (the **Adjust Last Operation** panel). Click its ▸ arrow to open it. It shows exactly how much you scaled.
5. Choose **Edit → Undo** ![Undo icon](../../assets/blender5.3/svg/icon-edit-undo.svg) until the sphere is round again. (Shortcut: Ctrl+Z)

- [ ] I made an egg shape, then undid it back to a round sphere

### 4C · Scale with the keyboard

[▶ Watch (6:22)](https://youtu.be/pK8io3T77UA?t=382)

This one is a keyboard skill, so there is no menu step.

1. Move your mouse well away from the sphere.
2. Press **S** and move the mouse. The sphere scales. Left-click to keep it.
3. Press **S** again and then **right-click** (or **Esc**). Nothing changes: right-click cancels.
4. Choose **Edit → Undo** ![Undo icon: a curved arrow pointing back](../../assets/blender5.3/svg/icon-edit-undo.svg) back to the normal size. (Shortcut: Ctrl+Z)

Starting with your mouse **far** from the object makes scaling slower and easier to control.

- [ ] I can scale with S and cancel with right-click

## Part 5 · Build the body

### 5A · The bottom ball

[▶ Watch this part (7:06)](https://youtu.be/pK8io3T77UA?t=426)

The video does this part by eye. Type these values for an exact snowman. Click a value to copy it.

1. Choose **View → Sidebar** (Shortcut: N) and click the **Item** tab ![Item tab](../../assets/blender5.3/icon-sidebar-item-tab-flat.png).
2. With the sphere selected, set **Location**. The ball moves up so it sits on the grid.

```panel
Location:
X | 0 m
Y | 0 m
Z | 1.2 m
```

3. Set **Scale**. The ball grows.

```panel
Scale:
X | 1.200
Y | 1.200
Z | 1.200
```

- [ ] One big ball sits on top of the grid

### 5B · The middle ball

[▶ Watch (7:27)](https://youtu.be/pK8io3T77UA?t=447)

1. Choose **Object → Duplicate Objects** ![Duplicate icon](../../assets/blender5.3/svg/icon-duplicate.svg). A copy appears and follows your mouse. (Shortcut: Shift+D)
2. Press **Z**. Now the copy only moves up and down. Move it up and left-click to drop it.
3. Set **Location** and **Scale**. The middle ball sits on the bottom one.

```panel
Location:
X | 0 m
Y | 0 m
Z | 3.05 m
```

```panel
Scale:
X | 0.850
Y | 0.850
Z | 0.850
```

- [ ] Two balls are stacked, the top one smaller

### 5C · Front view

[▶ Watch (8:24)](https://youtu.be/pK8io3T77UA?t=504)

1. Choose **View → Viewpoint → Front**. You look straight at the snowman from the front. (Shortcut: Numpad 1, or click the green **−Y** dot on the navigation ball)

- [ ] I see the snowman from straight in front

## Part 6 · The head

[▶ Watch this part (8:50)](https://youtu.be/pK8io3T77UA?t=530)

1. Click the middle ball. Choose **Object → Duplicate Objects** ![Duplicate icon](../../assets/blender5.3/svg/icon-duplicate.svg), press **Z**, move it up and click. (Shortcut: Shift+D, Z)
2. Set **Location** and **Scale**. The head sits on top.

```panel
Location:
X | 0 m
Y | 0 m
Z | 4.35 m
```

```panel
Scale:
X | 0.600
Y | 0.600
Z | 0.600
```

- [ ] Three balls are stacked from biggest to smallest

## Part 7 · Carrot nose

### 7A · Add a cone

[▶ Watch this part (9:13)](https://youtu.be/pK8io3T77UA?t=553)

1. Choose **Add → Mesh → Cone** ![Cone icon](../../assets/blender5.3/svg/icon-mesh-cone.svg). A cone appears in the middle of the snowman. (Shortcut: Shift+A)
2. Set **Scale**. The cone becomes long and thin like a carrot.

```panel
Scale:
X | 0.100
Y | 0.100
Z | 0.250
```

> **Pick the right one:** **Cone** ![Cone icon](../../assets/blender5.3/svg/icon-mesh-cone.svg), not **Cylinder** ![Cylinder icon](../../assets/blender5.3/svg/icon-mesh-cylinder.svg). A cone has a point at the top.

- [ ] A thin cone is inside the snowman

### 7B · Point it forward

[▶ Watch (10:13)](https://youtu.be/pK8io3T77UA?t=613)

1. Set **Location**. The cone moves to the front of the head.

```panel
Location:
X | 0 m
Y | -0.75 m
Z | 4.35 m
```

2. Set **Rotation**. The cone tips over so its point faces you.

```panel
Rotation:
X | 90°
Y | 0°
Z | 0°
```

3. Try the **Transform** ![Transform tool](../../assets/blender5.3/icon-tool-transform.png) tool ![Transform tool](../../assets/blender5.3/icon-tool-transform.png) in the toolbar. It has arrows (move), rings (rotate) and small boxes (scale) all at once. Hold **Ctrl** while you drag a ring to turn it in 5° steps. Then **Edit → Undo** ![Undo icon: a curved arrow pointing back](../../assets/blender5.3/svg/icon-edit-undo.svg) (Shortcut: Ctrl+Z) to put the nose back.

- [ ] The nose points toward me in Front view

## Part 8 · Check and fine-tune

[▶ Watch this part (11:39)](https://youtu.be/pK8io3T77UA?t=699)

1. Check the nose from the front, the side and the top: **View → Viewpoint → Front**, then **Right**, then **Top**. (Shortcut: Numpad 1, 3, 7)
2. From each view, use the **Move** ![Move tool](../../assets/blender5.3/icon-tool-move.png) tool's ![Move tool](../../assets/blender5.3/icon-tool-move.png) arrows to nudge the nose until it sits in the middle of the face.
3. To slide the view sideways, drag the **hand** ![Move view button: a hand](../../assets/blender5.3/svg/icon-nav-pan.svg) under the navigation ball. (Shortcut: hold Shift and the middle mouse button and drag)

- [ ] The nose is centred on the face from the front, right and top

## Part 9 · Finish and save

[▶ Watch the assignment (13:47)](https://youtu.be/pK8io3T77UA?t=827)

Add more parts with **Add → Mesh** ![Mesh icon](../../assets/blender5.3/svg/icon-add-mesh.svg):

- **Eyes** and **buttons**: small **UV Spheres** ![UV Sphere icon](../../assets/blender5.3/svg/icon-mesh-uv-sphere.svg)
- **Hat**: a **Cylinder** ![Cylinder icon](../../assets/blender5.3/svg/icon-mesh-cylinder.svg) (a wide flat one for the brim, a tall one on top)
- A **Torus** ![Torus icon](../../assets/blender5.3/svg/icon-mesh-torus.svg) (a donut shape) for a scarf

Use Move, Scale, Rotate and the Sidebar to place each one. Name the parts in the Outliner with **Edit → Rename Active Item** (Shortcut: F2).

Save: choose **File → Save As** (Shortcut: Shift+Ctrl+S) and name it `snowman_yourname`.

- [ ] My snowman has a body, head, nose and at least two extra parts
- [ ] The top bar of Blender shows my file name

## Troubleshooting

| Problem | Fix |
| --- | --- |
| New objects appear in the wrong place | The Cursor moved. **Object → Snap → Cursor to World Origin** (Shortcut: Shift+C). |
| I can't see my snowman | **View → Frame All** (Shortcut: Home). |
| The ball is an egg | Check all three **Scale** values match. |
| The nose points up, not forward | Set **Rotation X** to `90`. |
| I changed the wrong object | **Edit → Undo** ![Undo icon: a curved arrow pointing back](../../assets/blender5.3/svg/icon-edit-undo.svg) (Shortcut: Ctrl+Z), click the right object, try again. |

## Video chapters

Copy this list into the YouTube description to add chapters to the video.

```
0:00 Intro
0:14 Zoom, spin and select
0:50 Object Mode and Edit Mode
1:23 Toolbar and tool names
1:55 Undo
2:17 Move tool and axis colours
3:15 Preferences: undo steps and text size
4:18 Delete and add objects
4:48 Scaling a UV sphere
6:22 Scaling with the S key
7:06 Duplicate for the body
8:24 Front view
8:50 The head
9:13 A cone nose
10:13 The Transform tool
11:39 Panning the view
12:22 Fine-tuning the nose
13:47 Assignment
```

Blender interface icons: © Blender Foundation and contributors, [CC BY-SA 4.0](https://creativecommons.org/licenses/by-sa/4.0/).
