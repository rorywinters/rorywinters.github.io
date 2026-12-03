---
title: Make an H Two Different Ways
program: Blender 5.3
foldintro: yes
blurb: Build a letter H twice in Blender 5.3. First from three cubes, using the new Sidebar search and Outliner sorting. Then from one cube, by extruding faces and letting Symmetrize make the second half. About 30 minutes.
---
Blender 5.3 adds two small features you will use every day. You search the Sidebar for a setting instead of hunting through tabs, and you drag objects into any order you like in the Outliner. You use both to build a letter **H** out of three cubes. Then you build the same H from **one** cube, growing faces out of it and letting Blender mirror the second half. These steps are for Blender 5.3.

**The Blender 5.3 series:** 0 Make an H Two Different Ways (this lesson) · [1 The New Quad Sphere](../s02-quad-sphere/) · [2 Exact Sizes in Edit Mode and Snapping to Origins](../s03-edit-dimensions-snap-origin/) · [3 Round Windows with Built-in Loop Tools](../s04-round-window-looptools/) · [4 Sticky Notes for Your Nodes: the Comment Node](../s11-comment-node-notes/) · [5 Glow with Scene Effects: Bloom and Vignette](../s05-bloom-vignette-effects/) · [6 A Film Look: Grain, Chromatic Aberration and Effect Order](../s06-film-look-effect-order/) · [7 Make Your Own Scene Effect](../s20-make-your-own-scene-effect/) · [8 Ripple Editing in the Video Sequencer](../s07-ripple-editing/) · [9 Grease Pencil: Fix Lines Without Leaving Draw Mode](../s15-grease-pencil-edit-while-drawing/) · [10 Grease Pencil: The Carver Cookie Cutter](../s16-grease-pencil-carver/) · [11 Grease Pencil: Fill Many Spaces and Gradient Colours](../s17-grease-pencil-multi-fill-gradient/) · [12 Clay Renders with Ray-Traced Shadows in Solid Mode](../s12-clay-shadows-solid-mode/) · [13 A Sunset with the Sky Texture Sun](../s13-sunset-sky-sun-disc/) · [14 Real-Time Cycles with the DLSS Denoiser](../s14-realtime-cycles-dlss/) · [15 Fisheye and 360° Shots in EEVEE](../s08-eevee-fisheye-360/) · [16 A Rainbow Prism with Glass Dispersion](../s09-glass-dispersion-rainbow/) · [17 Frosted, Streaky Glass with Anisotropy](../s18-frosted-streaky-glass/) · [18 Cartoon Shading with Material Lighting Nodes](../s10-toon-shading-light-nodes/) · [19 Copy Animation from One Object to Another](../s19-copy-world-space-animation/) · [20 Fix a Flipping Spin by Converting Rotation Modes](../s21-convert-rotation-modes/)

### About this lesson

- **Learning objective:** We are learning to find settings quickly, keep the Outliner in our own order, and shape one object in Edit Mode with exact extrudes and Symmetrize.
- **Prior knowledge:** [Animating a Cube](../../blender/lesson-00-animating-a-cube/) (moving around Blender, the Sidebar, the Outliner)
- **File you need:** none. Start a new General file.
- **Time:** about 30 minutes

### Success criteria

- I can check that I am running Blender 5.3.
- I can search the Sidebar for a setting, type exact sizes and positions, and clear the search.
- I can name objects and drag them into my own order in the Outliner, then switch to A–Z and back.
- I can extrude a face by an exact distance in Edit Mode.
- I can use Symmetrize to copy one half of a model onto the other side.

### Key vocabulary

| Word | Meaning |
| --- | --- |
| **Sidebar** | The panel on the right edge of the 3D Viewport (the N panel), with tabs like Item, Tool and View. |
| **Search filter** | A box that hides everything except what matches the words you type. |
| **Dimensions** | The real size of an object in metres: X is width, Y is depth, Z is height. |
| **Custom sorting** | The Outliner keeps objects in the order you drag them, not A to Z. |
| **Edit Mode** | The mode where you change an object's points, edges and faces instead of moving the whole object. |
| **Face select** | Clicking picks whole faces (the flat sides) instead of points or edges. |
| **Extrude** | Pull a face outward so new geometry grows behind it, like squeezing toothpaste. |
| **Symmetrize** | Copies one side of a mesh onto the other side, so both halves match. |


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
| **Splash screen** | The picture box when Blender starts. **Help → Splash Screen** opens it again. |
| **Sidebar** (N panel) | Right edge of the 3D Viewport. **View → Sidebar** (Shortcut: N) |
| **Item** tab | Top tab on the right edge of the Sidebar |
| **Outliner** | Top-right of the window |
| **Outliner Filter** popover | The funnel button at the top-right of the Outliner |
| **Mode** menu | 3D Viewport header, far left (says **Object Mode**) |
| **Face select** button | 3D Viewport header, just right of the Mode menu: the third of three small buttons (a square with a filled face) |
| **Adjust Last Operation** panel | Bottom-left corner of the 3D Viewport, after a tool runs. Click its ▸ arrow to open it. |

### Way 1: the H parts

| Part | Dimensions X · Y · Z | Location X · Y · Z |
| --- | --- | --- |
| Left Post | 0.5 · 0.5 · 3 | -1 · 0 · 1.5 |
| Right Post | 0.5 · 0.5 · 3 | 1 · 0 · 1.5 |
| Crossbar | 1.5 · 0.5 · 0.5 | 0 · 0 · 1.5 |

**Quick notes:** every part is 0.5 m thick. Location Z 1.5 sits the 3 m posts on the grid. The crossbar's 1.5 m width fills the gap between the posts exactly.

### Way 2: the extrudes

| Step | Face to click | Extrude distance |
| --- | --- | --- |
| Post 1 | top face | 1 |
| Post 2 | top face | 0.5 |
| Post 3 | top face | 1.25 |
| Crossbar | right face of the middle block | 0.75 |

**Quick notes:** start with a 0.5 m block centred at X -1, Z 0.25. The three post extrudes stack it to 3 m tall, leaving a 0.5 m middle block for the crossbar. The crossbar stops at X 0, the middle of the H, so Symmetrize can copy it.

```brief
Part 1 · Version and new file
1 · Version | Help → Splash Screen | reads 5.3 · New File → General
Part 2 · Way 1: Left Post with Sidebar search
2A · Open | View → Sidebar · Item tab
2B · Size | Right-click Item tab → Search · type dim | Dimensions 0.5 · 0.5 · 3
2C · Place | search loc | Location -1 · 0 · 1.5 · clear search
Part 3 · Right Post and Crossbar
3A · Right Post | Add → Mesh → Cube | Dim 0.5 · 0.5 · 3 · Loc 1 · 0 · 1.5
3B · Crossbar | Add → Mesh → Cube | Dim 1.5 · 0.5 · 0.5 · Loc 0 · 0 · 1.5
Part 4 · Sort the Outliner
4A · Names | Double-click each name | Left Post · Right Post · Crossbar
4B · Drag | Left Post · Crossbar · Right Post | order stays as you left it
4C · A–Z | Outliner funnel → Alphabetical · back to Custom
Part 5 · Way 2: one cube
5A · Edit | File → New → General · Mode → Edit Mode · Select → All
5B · Size | Item tab Dimensions | 0.5 · 0.5 · 0.5
5C · Place | Item tab Median (Global) | X -1 · Y 0 · Z 0.25
Part 6 · Grow the left post
6 · Extrude up | Face select · top face · Mesh → Extrude → Extrude Faces | 1 · 0.5 · 1.25
Part 7 · Grow the crossbar
7 · Extrude right | right face of middle block · Extrude Faces | 0.75
Part 8 · Mirror the half
8A · Mirror | Select → All · Mesh → Symmetrize | -X to +X
8B · Check | Select → All · Item tab Dimensions | 2.5 · 0.5 · 3
Extra · Finished early? (optional)
Thicker H · other sidebars | Dimensions Y 1 · Shader Editor sidebar · search roughness
```

## Part 1 · Check your version and start a new file

1. Open Blender. Choose **Help → Splash Screen**. The splash picture shows the version number in its corner.
2. Check it starts with **5.3**. If it says 5.2 or lower, these steps won't match: ask your teacher which Blender to open.
3. On the left of the splash, under **New File**, click **General**. The splash closes and a fresh scene opens with a Camera, a Cube and a Light.

- [ ] The splash screen showed version 5.3
- [ ] A new General scene is open: the Outliner lists Camera, Cube and Light

## Part 2 · Way 1: make the Left Post with Sidebar search

### 2A · Open the Sidebar

1. Click the cube to select it.
2. With the mouse over the 3D Viewport, choose **View → Sidebar**. (Shortcut: N) The Sidebar opens on the right, with tabs down its right edge.
3. Click the **Item** tab. You see Location, Rotation, Scale and Dimensions for the cube.

### 2B · Search for Dimensions and size the post

1. Right-click the **Item** tab and choose **Search**. (Shortcut: Ctrl+F with the mouse over the Sidebar) A search box appears at the top of the Sidebar.
2. Type `dim`. Only the **Dimensions** rows stay; Location, Rotation and Scale hide.
3. Double-click the **X** box, type `0.5` and press **Enter**. Do the same for **Y** = `0.5` and **Z** = `3`. The cube becomes a tall, thin post. Half of it sinks below the grid.

### 2C · Search for Location and place the post

1. Click in the search box, delete `dim` and type `loc`. Now only **Location** shows.
2. Type **X** = `-1`, **Y** = `0`, **Z** = `1.5`. The post moves left and stands on the grid.
3. Clear the search with the **×** in the search box. (Shortcut: Alt+F) Every row comes back.

Search works in every editor's Sidebar, including tabs that add-ons create.

- [ ] Typing in the search box hid everything that didn't match
- [ ] A tall post stands on the grid, left of centre
- [ ] Clearing the search brought every row back

## Part 3 · Add the Right Post and the Crossbar

Use the H parts table. Search `dim` and `loc` again if it helps you find the boxes.

### 3A · Right Post

1. Choose **Add → Mesh → Cube** (Shortcut: Shift+A). A new 2 m cube appears in the middle of the grid.
2. In the Item tab, set **Dimensions** to `0.5`, `0.5`, `3` and **Location** to `1`, `0`, `1.5`. A second post stands on the right.

### 3B · Crossbar

1. Choose **Add → Mesh → Cube** (Shortcut: Shift+A) again.
2. Set **Dimensions** to `1.5`, `0.5`, `0.5` and **Location** to `0`, `0`, `1.5`. The bar fills the gap between the posts, halfway up.

- [ ] The three parts make a letter H, standing on the grid
- [ ] The crossbar touches both posts with no gap

## Part 4 · Sort the Outliner

### 4A · Name the parts

The Outliner now lists Camera, Cube, Cube.001, Cube.002 and Light. Click a name to see which part lights up orange in the viewport.

1. Double-click **Cube** in the Outliner (Shortcut: F2 with the mouse over the Outliner), type `Left Post` and press **Enter**.
2. Rename **Cube.001** to `Right Post` and **Cube.002** to `Crossbar`.

### 4B · Drag into reading order

1. Drag **Left Post** up and drop it at the top of the list. A line shows where it will land. It stays where you dropped it.
2. Drag **Crossbar** just under Left Post, then **Right Post** under Crossbar. The list now reads the H from left to right, with Camera and Light below.

Before 5.3 the Outliner always sorted A to Z. Now it keeps your order, so you can put the important objects at the top.

### 4C · Switch to A–Z and back

1. Click the **Filter** button (a funnel shape) at the top-right of the Outliner. Find the sorting choice and pick **Alphabetical**. The list snaps to Camera, Crossbar, Left Post, Light, Right Post.
2. Switch it back to **Custom**. Your left-to-right order returns.

- [ ] The Outliner reads Left Post, Crossbar, Right Post at the top
- [ ] Switching to Alphabetical and back to Custom restores your order

## Part 5 · Way 2: start again with one cube

### 5A · New file and Edit Mode

1. Choose **File → New → General** (Shortcut: Ctrl+N). If Blender asks to save your changes, click **Don't Save**. A fresh scene opens with one cube.
2. Click the cube to select it.
3. Open the **Mode** menu at the far left of the 3D Viewport header and choose **Edit Mode** (Shortcut: Tab). The cube shows its points and edges.
4. Choose **Select → All** (Shortcut: A). The whole cube turns orange.

### 5B · Size it

1. The Sidebar's **Item** tab is still open. If not, choose **View → Sidebar** (Shortcut: N).
2. In Edit Mode the Item tab shows **Dimensions** for what you have selected. Set **X**, **Y** and **Z** to `0.5`. The cube shrinks to a small block.

### 5C · Place it

1. In the Item tab, find **Median**. Make sure **Global** is chosen above the boxes.
2. Set **X** = `-1`, **Y** = `0`, **Z** = `0.25`. The block moves left and sits on the grid.

- [ ] A small block sits on the grid, left of centre
- [ ] The Item tab shows Dimensions 0.5, 0.5, 0.5

## Part 6 · Grow the left post

1. Click the **Face select** button in the header (Shortcut: 3). Now clicks pick whole faces.
2. Click the **top face** of the block. Only that face turns orange.
3. Choose **Mesh → Extrude → Extrude Faces** (Shortcut: E). The face follows your mouse up and down. Type `1` and press **Enter**. The block grows 1 m taller.
4. The new top face is still selected. Choose **Mesh → Extrude → Extrude Faces** (Shortcut: E) again, type `0.5`, press **Enter**.
5. Do it once more: **Mesh → Extrude → Extrude Faces** (Shortcut: E), type `1.25`, press **Enter**.

You now have a 3 m post made of three stacked blocks: 1.25 m at the bottom, 0.5 m in the middle, 1.25 m on top.

- [ ] A tall post stands on the grid, with lines across it marking three blocks
- [ ] The short middle block sits halfway up

## Part 7 · Grow the crossbar

1. Click the **right face of the middle block** (the face pointing to the right, toward the centre of the grid).
2. Choose **Mesh → Extrude → Extrude Faces** (Shortcut: E), type `0.75` and press **Enter**. A bar grows to the right and stops at the middle of the grid.

- [ ] Half a crossbar sticks out to the right, halfway up the post
- [ ] It ends at the centre of the grid, where the red and green lines cross

## Part 8 · Mirror the half

### 8A · Symmetrize

1. Choose **Select → All** (Shortcut: A).
2. Choose **Mesh → Symmetrize**. The right half of the H appears.
3. Open the **Adjust Last Operation** panel at the bottom-left. **Direction** should read **-X to +X**. If it doesn't, pick it from the list.

### 8B · Check the size

1. With everything still selected, look at **Dimensions** in the Item tab. It should read **2.5**, **0.5**, **3**: the same size as your three-cube H, made from one object.
2. Go back to **Object Mode** with the **Mode** menu (Shortcut: Tab).

- [ ] A full letter H stands on the grid
- [ ] Dimensions read 2.5, 0.5, 3
- [ ] The Outliner lists only one Cube

## Extra · Finished early?

Optional. In Edit Mode on your one-cube H, choose **Select → All** (Shortcut: A) and set **Dimensions Y** to `1`. The whole H gets twice as thick in one step. Then open a **Shader Editor** (**Editor Type** menu, top-left of any area; Shortcut: Shift+F3), open its Sidebar with **View → Sidebar** (Shortcut: N), and search for `roughness`.

## Troubleshooting

| Problem | Fix |
| --- | --- |
| No Search on the right-click menu | Check the version is 5.3 (Part 1). |
| The search hides everything | Check the spelling, or clear it and try a shorter word. |
| A post sinks halfway into the grid | Set its **Location Z** to `1.5`. |
| The crossbar doesn't reach the posts | Posts at **X** `-1` and `1`, crossbar **Dimensions X** `1.5`. |
| The Outliner won't keep your order | Switch sorting to **Custom** in the funnel popover. |
| Dragging puts the object inside another one | Drop on the line between rows, not on a name. Dropping on a name parents it. |
| No Dimensions in the Item tab in Edit Mode | Check you are in Blender 5.3 (**Help → Splash Screen**). |
| The extrude went sideways or the wrong way | **Edit → Undo** (Shortcut: Ctrl+Z), click the face again, then extrude. |
| Two faces got selected | Click once on empty space to clear, then click just the one face. |
| Symmetrize made the H lopsided or did nothing | Check **Direction** is **-X to +X** and the crossbar ended at X 0 (Part 7 distance `0.75`). |
| The H floats or sinks | In Part 5C the Median **Z** must be `0.25`. |
