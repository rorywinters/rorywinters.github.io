---
title: Find Anything: Sidebar Search and Outliner Sorting
program: Blender 5.3
foldintro: yes
blurb: Build a letter H from three cubes using two time-savers new in Blender 5.3. Search the Sidebar for the setting you need, and drag the parts into your own order in the Outliner. About 15 minutes.
---
Blender 5.3 adds two small features you will use every day. You search the Sidebar for a setting instead of hunting through tabs, and you drag objects into any order you like in the Outliner. You use both to build a letter **H** out of three cubes. These steps are for Blender 5.3.

**The Blender 5.3 series:** 0 Find Anything: Sidebar Search and Outliner Sorting (this lesson) · [1 One Cube into an H: Extrude and Symmetrize](../s22-one-cube-h/) · [2 The New Quad Sphere](../s02-quad-sphere/) · [3 Exact Sizes in Edit Mode and Snapping to Origins](../s03-edit-dimensions-snap-origin/) · [4 Round Windows with Built-in Loop Tools](../s04-round-window-looptools/) · [5 Sticky Notes for Your Nodes: the Comment Node](../s11-comment-node-notes/) · [6 Glow with Scene Effects: Bloom and Vignette](../s05-bloom-vignette-effects/) · [7 A Film Look: Grain, Chromatic Aberration and Effect Order](../s06-film-look-effect-order/) · [8 Make Your Own Scene Effect](../s20-make-your-own-scene-effect/) · [9 Ripple Editing in the Video Sequencer](../s07-ripple-editing/) · [10 Grease Pencil: Fix Lines Without Leaving Draw Mode](../s15-grease-pencil-edit-while-drawing/) · [11 Grease Pencil: The Carver Cookie Cutter](../s16-grease-pencil-carver/) · [12 Grease Pencil: Fill Many Spaces and Gradient Colours](../s17-grease-pencil-multi-fill-gradient/) · [13 Clay Renders with Ray-Traced Shadows in Solid Mode](../s12-clay-shadows-solid-mode/) · [14 A Sunset with the Sky Texture Sun](../s13-sunset-sky-sun-disc/) · [15 Real-Time Cycles with the DLSS Denoiser](../s14-realtime-cycles-dlss/) · [16 Fisheye and 360° Shots in EEVEE](../s08-eevee-fisheye-360/) · [17 A Rainbow Prism with Glass Dispersion](../s09-glass-dispersion-rainbow/) · [18 Frosted, Streaky Glass with Anisotropy](../s18-frosted-streaky-glass/) · [19 Cartoon Shading with Material Lighting Nodes](../s10-toon-shading-light-nodes/) · [20 Copy Animation from One Object to Another](../s19-copy-world-space-animation/) · [21 Fix a Flipping Spin by Converting Rotation Modes](../s21-convert-rotation-modes/)

### About this lesson

- **Learning objective:** We are learning to find settings quickly and keep the Outliner in our own order.
- **Prior knowledge:** [Animating a Cube](../../blender/lesson-00-animating-a-cube/) (moving around Blender, the Sidebar, the Outliner)
- **File you need:** none. Start a new General file.
- **Time:** about 15 minutes

### Success criteria

- I can check that I am running Blender 5.3.
- I can search the Sidebar for a setting, type exact sizes and positions, and clear the search.
- I can name objects and drag them into my own order in the Outliner, then switch to A–Z and back.

### Key vocabulary

| Word | Meaning |
| --- | --- |
| **Sidebar** | The panel on the right edge of the 3D Viewport (the N panel), with tabs like Item, Tool and View. |
| **Search filter** | A box that hides everything except what matches the words you type. |
| **Dimensions** | The real size of an object in metres: X is width, Y is depth, Z is height. |
| **Custom sorting** | The Outliner keeps objects in the order you drag them, not A to Z. |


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

### The H parts

| Part | Dimensions X · Y · Z | Location X · Y · Z |
| --- | --- | --- |
| Left Post | 0.5 · 0.5 · 3 | -1 · 0 · 1.5 |
| Right Post | 0.5 · 0.5 · 3 | 1 · 0 · 1.5 |
| Crossbar | 1.5 · 0.5 · 0.5 | 0 · 0 · 1.5 |

**Quick notes:** every part is 0.5 m thick. Location Z 1.5 sits the 3 m posts on the grid. The crossbar's 1.5 m width fills the gap between the posts exactly.

```brief
Part 1 · Version and new file
1 · Version | Help → Splash Screen | reads 5.3 · New File → General
Part 2 · Left Post with Sidebar search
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
Extra · Finished early? (optional)
Search other sidebars | Shader Editor sidebar · search roughness
```

## Part 1 · Check your version and start a new file

1. Open Blender. Choose **Help → Splash Screen**. The splash picture shows the version number in its corner.
2. Check it starts with **5.3**. If it says 5.2 or lower, these steps won't match: ask your teacher which Blender to open.
3. On the left of the splash, under **New File**, click **General**. The splash closes and a fresh scene opens with a Camera, a Cube and a Light.

- [ ] The splash screen showed version 5.3
- [ ] A new General scene is open: the Outliner lists Camera, Cube and Light

## Part 2 · Make the Left Post with Sidebar search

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

## Extra · Finished early?

Optional. Open a **Shader Editor** (**Editor Type** menu, top-left of any area; Shortcut: Shift+F3), open its Sidebar with **View → Sidebar** (Shortcut: N), and search for `roughness`.

## Troubleshooting

| Problem | Fix |
| --- | --- |
| No Search on the right-click menu | Check the version is 5.3 (Part 1). |
| The search hides everything | Check the spelling, or clear it and try a shorter word. |
| A post sinks halfway into the grid | Set its **Location Z** to `1.5`. |
| The crossbar doesn't reach the posts | Posts at **X** `-1` and `1`, crossbar **Dimensions X** `1.5`. |
| The Outliner won't keep your order | Switch sorting to **Custom** in the funnel popover. |
| Dragging puts the object inside another one | Drop on the line between rows, not on a name. Dropping on a name parents it. |
