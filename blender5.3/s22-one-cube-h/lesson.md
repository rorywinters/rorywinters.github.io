---
title: One Cube into an H: Extrude and Symmetrize
program: Blender 5.3
blurb: Turn a single cube into a letter H. Size it in Edit Mode, extrude faces by exact amounts, then let Symmetrize build the second half for you. About 15 minutes.
---
In Lesson 0 you built an H from three separate cubes. This time you make the same H from **one** cube by growing faces out of it. You build the left half, then Blender mirrors it to make the right half. These steps are for Blender 5.3.

- **Learning objective:** We are learning to shape one object in Edit Mode by extruding faces by exact amounts and mirroring half a model.
- **Prior knowledge:** [Lesson 0 · Find Anything: Sidebar Search and Outliner Sorting](../s01-sidebar-search-outliner/) (the Sidebar Item tab, typing values)
- **File you need:** none. Start a new General file.
- **Time:** about 15 minutes

### Success criteria

- I can switch to Edit Mode and face select, and type an exact size for a selection.
- I can extrude a face by an exact distance.
- I can use Symmetrize to copy one half of a model onto the other side.

### Key vocabulary

| Word | Meaning |
| --- | --- |
| **Edit Mode** | The mode where you change an object's points, edges and faces instead of moving the whole object. |
| **Face select** | Clicking picks whole faces (the flat sides) instead of points or edges. |
| **Extrude** | Pull a face outward so new geometry grows behind it, like squeezing toothpaste. |
| **Symmetrize** | Copies one side of a mesh onto the other side, so both halves match. |

**The Blender 5.3 series:** [0 Find Anything: Sidebar Search and Outliner Sorting](../s01-sidebar-search-outliner/) · 1 One Cube into an H: Extrude and Symmetrize (this lesson) · [2 The New Quad Sphere](../s02-quad-sphere/) · [3 Exact Sizes in Edit Mode and Snapping to Origins](../s03-edit-dimensions-snap-origin/) · [4 Round Windows with Built-in Loop Tools](../s04-round-window-looptools/) · [5 Sticky Notes for Your Nodes: the Comment Node](../s11-comment-node-notes/) · [6 Glow with Scene Effects: Bloom and Vignette](../s05-bloom-vignette-effects/) · [7 A Film Look: Grain, Chromatic Aberration and Effect Order](../s06-film-look-effect-order/) · [8 Make Your Own Scene Effect](../s20-make-your-own-scene-effect/) · [9 Ripple Editing in the Video Sequencer](../s07-ripple-editing/) · [10 Grease Pencil: Fix Lines Without Leaving Draw Mode](../s15-grease-pencil-edit-while-drawing/) · [11 Grease Pencil: The Carver Cookie Cutter](../s16-grease-pencil-carver/) · [12 Grease Pencil: Fill Many Spaces and Gradient Colours](../s17-grease-pencil-multi-fill-gradient/) · [13 Clay Renders with Ray-Traced Shadows in Solid Mode](../s12-clay-shadows-solid-mode/) · [14 A Sunset with the Sky Texture Sun](../s13-sunset-sky-sun-disc/) · [15 Real-Time Cycles with the DLSS Denoiser](../s14-realtime-cycles-dlss/) · [16 Fisheye and 360° Shots in EEVEE](../s08-eevee-fisheye-360/) · [17 A Rainbow Prism with Glass Dispersion](../s09-glass-dispersion-rainbow/) · [18 Frosted, Streaky Glass with Anisotropy](../s18-frosted-streaky-glass/) · [19 Cartoon Shading with Material Lighting Nodes](../s10-toon-shading-light-nodes/) · [20 Copy Animation from One Object to Another](../s19-copy-world-space-animation/) · [21 Fix a Flipping Spin by Converting Rotation Modes](../s21-convert-rotation-modes/)

| Colour | Meaning |
| --- | --- |
| Green | Safe to change. No real effect on speed. |
| Amber | Raises the load a little. Fine at the values given. |
| Red | Use with caution. Big effect on speed or memory. |

This lesson has no amber or red settings.

### Where things are

| Thing | Where on the screen |
| --- | --- |
| **Mode** menu | 3D Viewport header, far left (says **Object Mode**) |
| **Face select** button | 3D Viewport header, just right of the Mode menu: the third of three small buttons (a square with a filled face) |
| **Sidebar → Item** tab | Right edge of the 3D Viewport. **View → Sidebar** (Shortcut: N) |
| **Adjust Last Operation** panel | Bottom-left corner of the 3D Viewport, after a tool runs. Click its ▸ arrow to open it. |

### The extrudes

| Step | Face to click | Extrude distance |
| --- | --- | --- |
| Post 1 | top face | 1 |
| Post 2 | top face | 0.5 |
| Post 3 | top face | 1.25 |
| Crossbar | right face of the middle block | 0.75 |

**Quick notes:** start with a 0.5 m block centred at X -1, Z 0.25. The three post extrudes stack it to 3 m tall, leaving a 0.5 m middle block for the crossbar. The crossbar stops at X 0, the middle of the H, so Symmetrize can copy it.

```brief
Part 1 · New file
1 · Start | Help → Splash Screen | New File → General
Part 2 · The starting block
2A · Edit | Cube · Mode → Edit Mode · Select → All
2B · Size | Item tab Dimensions | 0.5 · 0.5 · 0.5
2C · Place | Item tab Median (Global) | X -1 · Y 0 · Z 0.25
Part 3 · Grow the left post
3 · Extrude up | Face select · top face · Mesh → Extrude → Extrude Faces | 1 · 0.5 · 1.25
Part 4 · Grow the crossbar
4 · Extrude right | right face of middle block · Extrude Faces | 0.75
Part 5 · Mirror the half
5A · Mirror | Select → All · Mesh → Symmetrize | -X to +X
5B · Check | Select → All · Item tab Dimensions | 2.5 · 0.5 · 3
Extra · Finished early? (optional)
Thicker H | Select → All · Dimensions Y 1
```

## Part 1 · Start a new file

1. Choose **Help → Splash Screen**. On the left of the splash, under **New File**, click **General**. A fresh scene opens with a Camera, a Cube and a Light.

- [ ] A new General scene is open with the cube in the middle

## Part 2 · Make the starting block

### 2A · Go into Edit Mode

1. Click the cube to select it.
2. Open the **Mode** menu at the far left of the 3D Viewport header and choose **Edit Mode** (Shortcut: Tab). The cube shows its points and edges.
3. Choose **Select → All** (Shortcut: A). The whole cube turns orange.

### 2B · Size it

1. Open the Sidebar with **View → Sidebar** (Shortcut: N) and click the **Item** tab.
2. In Edit Mode the Item tab shows **Dimensions** for what you have selected. Set **X**, **Y** and **Z** to `0.5`. The cube shrinks to a small block.

### 2C · Place it

1. In the Item tab, find **Median**. Make sure **Global** is chosen above the boxes.
2. Set **X** = `-1`, **Y** = `0`, **Z** = `0.25`. The block moves left and sits on the grid.

- [ ] A small block sits on the grid, left of centre
- [ ] The Item tab shows Dimensions 0.5, 0.5, 0.5

## Part 3 · Grow the left post

1. Click the **Face select** button in the header (Shortcut: 3). Now clicks pick whole faces.
2. Click the **top face** of the block. Only that face turns orange.
3. Choose **Mesh → Extrude → Extrude Faces** (Shortcut: E). The face follows your mouse up and down. Type `1` and press **Enter**. The block grows 1 m taller.
4. The new top face is still selected. Choose **Mesh → Extrude → Extrude Faces** (Shortcut: E) again, type `0.5`, press **Enter**.
5. Do it once more: **Mesh → Extrude → Extrude Faces** (Shortcut: E), type `1.25`, press **Enter**.

You now have a 3 m post made of three stacked blocks: 1.25 m at the bottom, 0.5 m in the middle, 1.25 m on top.

- [ ] A tall post stands on the grid, with lines across it marking three blocks
- [ ] The short middle block sits halfway up

## Part 4 · Grow the crossbar

1. Click the **right face of the middle block** (the face pointing to the right, toward the centre of the grid).
2. Choose **Mesh → Extrude → Extrude Faces** (Shortcut: E), type `0.75` and press **Enter**. A bar grows to the right and stops at the middle of the grid.

- [ ] Half a crossbar sticks out to the right, halfway up the post
- [ ] It ends at the centre of the grid, where the red and green lines cross

## Part 5 · Mirror the half

### 5A · Symmetrize

1. Choose **Select → All** (Shortcut: A).
2. Choose **Mesh → Symmetrize**. The right half of the H appears.
3. Open the **Adjust Last Operation** panel at the bottom-left. **Direction** should read **-X to +X**. If it doesn't, pick it from the list.

### 5B · Check the size

1. With everything still selected, look at **Dimensions** in the Item tab. It should read **2.5**, **0.5**, **3**: the same H as Lesson 0, made from one object.
2. Go back to **Object Mode** with the **Mode** menu (Shortcut: Tab).

- [ ] A full letter H stands on the grid
- [ ] Dimensions read 2.5, 0.5, 3
- [ ] The Outliner lists only one Cube

## Extra · Finished early?

Optional. In Edit Mode choose **Select → All** (Shortcut: A) and set **Dimensions Y** to `1`. The whole H gets twice as thick in one step.

## Troubleshooting

| Problem | Fix |
| --- | --- |
| No Dimensions in the Item tab in Edit Mode | Check you are in Blender 5.3 (**Help → Splash Screen**). |
| The extrude went sideways or the wrong way | **Edit → Undo** (Shortcut: Ctrl+Z), click the face again, then extrude. |
| Two faces got selected | Click once on empty space to clear, then click just the one face. |
| Symmetrize made the H lopsided or did nothing | Check **Direction** is **-X to +X** and the crossbar ended at X 0 (Part 4 distance `0.75`). |
| The H floats or sinks | In Part 2C the Median **Z** must be `0.25`. |
