---
title: Make an H Two Different Ways
program: Blender 5.3
foldintro: yes
blurb: Your first Blender lesson. Learn to look around, select, type exact sizes, add shapes, name them and save by building a letter H from three cubes. Then build the same H from one cube by pulling out its faces. About 40 minutes.
---
This is your first Blender lesson, so it starts from the very beginning. You build a letter **H** twice. The first time you stack three cubes and learn the basic moves: looking around, selecting, typing sizes, adding shapes, naming and saving. The second time you make the whole H from **one** cube by pulling its faces out. These steps are for Blender 5.3.

@figure+ ../../assets/blender5.3/shots/finished-h.png What you will make: a letter H, 2.5 m wide and 3 m tall, standing on the grid. This one is Way 1, built from three cubes. This picture is the camera view: the dotted box is what the camera sees.

**The Blender 5.3 series:** Interface 0 · Make an H Two Different Ways (this lesson) · [Interface 1 · Create a Snowman: the Move, Scale and Transform Tools](../b01-snowman/) · [Rigging 0 · A Swaying Candle Flame](../r00-candle-flame/) · [Rigging 1 · An Inflatable Tube Man](../r01-tube-man/) · [Rigging 2 · A Swimming Piranha](../r02-piranha-swim/) · [Rigging 3 · A Walking Spider](../r03-spider-walk/) · [Rigging 4 · Spider Control Circles](../r04-spider-control-circles/) · [Rigging 5 · Linked Legs: the Spider Walks in a Straight Line](../r05-spider-linked-legs-walk/) · [Interface and Modelling 0 · The New Quad Sphere](../s02-quad-sphere/) · [Interface and Modelling 1 · Exact Sizes in Edit Mode and Snapping to Origins](../s03-edit-dimensions-snap-origin/) · [Interface and Modelling 2 · Round Windows with Built-in Loop Tools](../s04-round-window-looptools/) · [Interface and Modelling 3 · Sticky Notes for Your Nodes: the Comment Node](../s11-comment-node-notes/) · [Effects and Editing 0 · Glow with Scene Effects: Bloom and Vignette](../s05-bloom-vignette-effects/) · [Effects and Editing 1 · A Film Look: Grain, Chromatic Aberration and Effect Order](../s06-film-look-effect-order/) · [Effects and Editing 2 · Make Your Own Scene Effect](../s20-make-your-own-scene-effect/) · [Effects and Editing 3 · Ripple Editing in the Video Sequencer](../s07-ripple-editing/) · [Grease Pencil Drawing 0 · Grease Pencil: Fix Lines Without Leaving Draw Mode](../s15-grease-pencil-edit-while-drawing/) · [Grease Pencil Drawing 1 · Grease Pencil: The Carver Cookie Cutter](../s16-grease-pencil-carver/) · [Grease Pencil Drawing 2 · Grease Pencil: Fill Many Spaces and Gradient Colours](../s17-grease-pencil-multi-fill-gradient/) · [Cameras, Light and Shading 0 · Clay Renders with Ray-Traced Shadows in Solid Mode](../s12-clay-shadows-solid-mode/) · [Cameras, Light and Shading 1 · A Sunset with the Sky Texture Sun](../s13-sunset-sky-sun-disc/) · [Cameras, Light and Shading 2 · Real-Time Cycles with the DLSS Denoiser](../s14-realtime-cycles-dlss/) · [Cameras, Light and Shading 3 · Fisheye and 360° Shots in EEVEE](../s08-eevee-fisheye-360/) · [Cameras, Light and Shading 4 · A Rainbow Prism with Glass Dispersion](../s09-glass-dispersion-rainbow/) · [Cameras, Light and Shading 5 · Frosted, Streaky Glass with Anisotropy](../s18-frosted-streaky-glass/) · [Cameras, Light and Shading 6 · Cartoon Shading with Material Lighting Nodes](../s10-toon-shading-light-nodes/) · [Animation 0 · Copy Animation from One Object to Another](../s19-copy-world-space-animation/) · [Animation 1 · Fix a Flipping Spin by Converting Rotation Modes](../s21-convert-rotation-modes/) · [Animation 2 · Spell Book 1 (Simple): Open the Cover and Light the Words](../s23-spell-book-open-glow/) · [Animation 3 · Spell Book 2 (Intermediate): Writing That Lights Up Letter by Letter](../s24-spell-book-write-on/) · [Animation 4 · Spell Book 3 (Expert): One Magic Dial, Drivers and a Rising Rune Circle](../s25-spell-book-magic-drivers/) · [Simulation and Geometry Nodes 0 · Waving Canadian Flag](../b02-waving-canadian-flag/)

### About this lesson

- **Learning objective:** We are learning the basic moves in Blender and two ways to build a shape: from several objects, and from one object in Edit Mode.
- **Prior knowledge:** none. This is the first lesson.
- **File you need:** none. You start a new General file.
- **Time:** about 40 minutes

### Success criteria

- I can start a new file and look around the scene: turn the view, zoom and move sideways.
- I can select an object and type its exact size and position in the Sidebar.
- I can add a cube, rename objects in the Outliner and save my file.
- I can pull out (extrude) a face by an exact amount and mirror half a model with Symmetrize.

### Key vocabulary

| Word | Meaning |
| --- | --- |
| **3D Viewport** ![3D Viewport icon: a grey sphere with axis lines](../../assets/blender5.3/svg/icon-editor-3d-viewport.svg) | The big middle area where you see and build your scene. |
| **Object** | One thing in the scene, like a cube, the camera or the light. |
| **Select** | Click an object to choose it. It gets an orange outline. |
| **Sidebar** | A panel on the right edge of the 3D Viewport. Its **Item** tab shows an object's position and size. |
| **Location** | Where an object sits, in metres. X is left/right, Y is front/back, Z is up/down. |
| **Dimensions** | How big an object is, in metres: X is width, Y is depth, Z is height. |
| **Outliner** ![Outliner icon](../../assets/blender5.3/icon-editor-outliner.png) | The list of every object in the scene, at the top-right. |
| **Edit Mode** ![Edit Mode icon](../../assets/blender5.3/svg/icon-mode-edit.svg) | The mode where you change an object's points, edges and faces instead of the whole object. |
| **Extrude** | Pull a face outward so new shape grows behind it, like squeezing toothpaste. |
| **Symmetrize** | Copies one side of a shape onto the other side, so both halves match. |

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
| **Splash screen** | The picture box when Blender starts. **Blender menu → Splash Screen** opens it again. |
| **Blender menu** ![Blender menu icon: the white Blender logo](../../assets/blender5.3/icon-blender-menu.png) | The Blender logo at the far left of the top bar, left of **File** |
| **Help** menu | Top bar, after **Window**. Items with a globe ![Globe with a mouse arrow: opens a web page](../../assets/blender5.3/svg/icon-online-manual.svg) open a web page (Manual, Release Notes). |
| **3D Viewport** ![3D Viewport icon: a grey sphere with axis lines](../../assets/blender5.3/svg/icon-editor-3d-viewport.svg) | The big area in the middle. Its icon sits at its top-left corner. |
| **Navigation buttons** | Top-right of the 3D Viewport: the ball of coloured dots ![Navigation gizmo: a ball of coloured dots, red X, green Y, blue Z](../../assets/blender5.3/icon-nav-gizmo.png) (red X, green Y, blue Z), then the magnifying glass ![Zoom button: a magnifying glass](../../assets/blender5.3/svg/icon-nav-zoom.svg) and the hand ![Move button: a white hand](../../assets/blender5.3/svg/icon-nav-pan.svg) under it |
| **Outliner** ![Outliner icon: a list with a tree of lines](../../assets/blender5.3/svg/icon-editor-outliner.svg) | Top-right of the window. Rows show ![Mesh object icon: an orange triangle](../../assets/blender5.3/svg/icon-object-mesh.svg) meshes, ![Camera object icon: an orange camera](../../assets/blender5.3/svg/icon-object-camera.svg) cameras and ![Light object icon: an orange light bulb](../../assets/blender5.3/svg/icon-object-light.svg) lights. |
| **Sidebar** (N panel) | Right edge of the 3D Viewport. **View → Sidebar** (Shortcut: N) |
| **Item** tab ![Item tab, turned flat here so you can read it. On screen the word Item runs down the tab.](../../assets/blender5.3/icon-sidebar-item-tab-flat.png) | Top tab on the right edge of the Sidebar. On screen the word **Item** runs down the tab. |
| **Mode** menu | 3D Viewport header, far left: ![Object Mode icon: an orange cube corner](../../assets/blender5.3/svg/icon-object-mode.svg) **Object Mode** ![Object Mode icon](../../assets/blender5.3/svg/icon-object-mode.svg). Pick ![Edit Mode icon: a cube with dots on its corners](../../assets/blender5.3/svg/icon-mode-edit.svg) **Edit Mode** ![Edit Mode icon](../../assets/blender5.3/svg/icon-mode-edit.svg) from it. |
| **Face select** button ![Face select button: a square outline with a filled white face](../../assets/blender5.3/svg/icon-select-face.svg) | Edit Mode header, just right of the Mode menu: the third of three small buttons (![Vertex select button](../../assets/blender5.3/svg/icon-select-vertex.svg) vertex, ![Edge select button](../../assets/blender5.3/svg/icon-select-edge.svg) edge, ![Face select button: a square outline with a filled white face](../../assets/blender5.3/svg/icon-select-face.svg) face) |
| **Adjust Last Operation** panel | Bottom-left corner of the 3D Viewport, after a tool runs. Click its ▸ arrow to open it, or **Edit → Adjust Last Operation** (Shortcut: F9). |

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
| Post 1 | top face | 0.75 |
| Post 2 | top face | 0.5 |
| Post 3 | top face | 1.25 |
| Crossbar | right face of the middle block | 0.75 |

**Quick notes:** start with a 0.5 m block at X -1, Z 0.25. The block (0.5) plus the three post extrudes (0.75 + 0.5 + 1.25) stack it to 3 m tall, with a 0.5 m middle block halfway up for the crossbar. The crossbar stops at X 0, the middle of the H, so Symmetrize can copy it.

```brief
Part 1 · Start Blender
1 · New file | Splash → New File → General | Camera · Cube · Light
Part 2 · Look around
2 · View | Navigation buttons: ball (turn) · magnifier (zoom) · hand (move) | View → Frame All
Part 3 · Way 1: the Left Post
3A · Select | Click the cube · View → Sidebar · Item tab
3B · Size and place | Dimensions 0.5 · 0.5 · 3 | Location -1 · 0 · 1.5
Part 4 · Right Post and Crossbar
4A · Right Post | Add → Mesh → Cube | Dim 0.5 · 0.5 · 3 · Loc 1 · 0 · 1.5
4B · Crossbar | Add → Mesh → Cube | Dim 1.5 · 0.5 · 0.5 · Loc 0 · 0 · 1.5
Part 5 · Name and save
5A · Names | Click in Outliner · Edit → Rename Active Item | Left Post · Right Post · Crossbar
5B · Save | File → Save As | H three cubes
Part 6 · Way 2: one cube
6A · Edit | File → New → General · Mode → Edit Mode · Select → All
6B · Size | Item tab Dimensions | 0.5 · 0.5 · 0.5
6C · Place | Item tab: Global · Median | X -1 · Y 0 · Z 0.25
Part 7 · Grow the left post
7 · Extrude up | Face select · top face · Mesh → Extrude → Extrude Faces | 0.75 · 0.5 · 1.25
Part 8 · Grow the crossbar
8 · Extrude right | right face of middle block · Extrude Faces | 0.75
Part 9 · Mirror and save
9A · Mirror | Select → All · Mesh → Symmetrize | -X to +X
9B · Check and save | Dimensions 2.5 · 0.5 · 3 · Object Mode | File → Save As · H one cube
Extra · Finished early? (optional)
Camera view · thicker H | View → Cameras → Active Camera · Edit Mode · Dimensions Y 1
```

## Part 1 · Start Blender

1. Double-click the **Blender 5.3** shortcut ![Blender 5.3 desktop shortcut: orange Blender logo labelled Blender 5.3](../../assets/blender5.3/icon-desktop-shortcut.png) on the desktop. Blender opens and a picture box (the splash screen) appears in the middle. If it doesn't, choose **Blender menu ![Blender menu icon: the white Blender logo](../../assets/blender5.3/icon-blender-menu.png) → Splash Screen** (the Blender logo at the far left of the top bar).
2. Check the version number in the splash's corner starts with **5.3**. If not, ask your teacher which Blender to open.
3. On the left of the splash, under **New File**, click **General**. The splash closes and the starting scene opens.

The Outliner ![Outliner icon: a list with a tree of lines](../../assets/blender5.3/svg/icon-editor-outliner.svg) (top-right) lists three objects: ![Camera object icon: an orange camera](../../assets/blender5.3/svg/icon-object-camera.svg) **Camera**, ![Mesh object icon: an orange triangle](../../assets/blender5.3/svg/icon-object-mesh.svg) **Cube** and ![Light object icon: an orange light bulb](../../assets/blender5.3/svg/icon-object-light.svg) **Light**. The grey cube in the middle is what you start with.

- [ ] The splash showed version 5.3
- [ ] The Outliner lists Camera, Cube and Light

## Part 2 · Look around

The navigation buttons sit at the top-right of the 3D Viewport.

![The navigation buttons under the ball, top to bottom: zoom (magnifying glass), move (hand), camera view (camera) and perspective (grid)](../../assets/blender5.3/shots/navigation-buttons.png)

1. **Turn the view:** press and hold on the ball of coloured dots ![Navigation gizmo: a ball of coloured dots, red X, green Y, blue Z](../../assets/blender5.3/icon-nav-gizmo.png) (red X, green Y, blue Z), and drag. The scene turns around the cube. (Shortcut: hold the middle mouse button and drag)
2. **Zoom:** press and hold on the **magnifying glass** ![Zoom button: a magnifying glass](../../assets/blender5.3/svg/icon-nav-zoom.svg) and drag up and down. The cube gets bigger and smaller. (Shortcut: roll the mouse wheel)
3. **Move sideways:** press and hold on the **hand** ![Move button: a white hand](../../assets/blender5.3/svg/icon-nav-pan.svg) and drag. The whole view slides. (Shortcut: hold Shift and the middle mouse button and drag)
4. If you get lost, choose **View → Frame All** (Shortcut: Home). The view jumps back to show everything.

Turning the view only changes how you look at the scene. Nothing in the scene moves.

- [ ] I can turn, zoom and slide the view
- [ ] View → Frame All brings everything back into sight

## Part 3 · Way 1: make the Left Post

### 3A · Select the cube and open the Sidebar

1. Click the cube. It gets an orange outline, and **Cube** lights up in the Outliner.
2. With the mouse over the 3D Viewport, choose **View → Sidebar** (Shortcut: N). A panel opens on the right edge of the viewport, with tabs down its side.
3. Click the **Item** tab ![Item tab, turned flat here so you can read it. On screen the word Item runs down the tab.](../../assets/blender5.3/icon-sidebar-item-tab-flat.png). You see **Location**, **Rotation**, **Scale** and **Dimensions** for the cube.

![Item tab, Object Mode | The Sidebar Item tab for the starting cube: Location 0, Rotation 0, Scale 1 and Dimensions 2 m](../../assets/blender5.3/shots/sidebar-item-object-mode.png)

### 3B · Type its size and position

To change a box, double-click it, type the number and press **Enter**. The boxes below are laid out like the panel; click a value to copy it.

1. Set **Dimensions**. The cube becomes a tall, thin post. Half of it sinks below the grid.

```panel
Dimensions:
X | 0.5 m
Y | 0.5 m
Z | 3 m
```

2. Set **Location**. The post moves left and stands on the grid.

```panel
Location:
X | -1 m
Y | 0 m
Z | 1.5 m
```

- [ ] A tall post stands on the grid, left of centre
- [ ] Its Dimensions read 0.5, 0.5, 3

## Part 4 · Add the Right Post and the Crossbar

Use the Way 1 table above.

### 4A · Right Post

1. Choose **Add → Mesh ![Mesh icon: a triangle of dots](../../assets/blender5.3/svg/icon-add-mesh.svg) → Cube ![Cube icon: a grey cube](../../assets/blender5.3/svg/icon-mesh-cube.svg)** (Shortcut: Shift+A). A new cube appears in the middle of the grid, already selected.
2. In the Item tab, set **Location** and **Dimensions**. A second post stands on the right.

```panel
Location:
X | 1 m
Y | 0 m
Z | 1.5 m
```

```panel
Dimensions:
X | 0.5 m
Y | 0.5 m
Z | 3 m
```

### 4B · Crossbar

1. Choose **Add → Mesh ![Mesh icon: a triangle of dots](../../assets/blender5.3/svg/icon-add-mesh.svg) → Cube ![Cube icon: a grey cube](../../assets/blender5.3/svg/icon-mesh-cube.svg)** (Shortcut: Shift+A) again.
2. Set **Location** and **Dimensions**. The bar fills the gap between the posts, halfway up.

```panel
Location:
X | 0 m
Y | 0 m
Z | 1.5 m
```

```panel
Dimensions:
X | 1.5 m
Y | 0.5 m
Z | 0.5 m
```

- [ ] The three parts make a letter H, standing on the grid
- [ ] The crossbar touches both posts with no gap

## Part 5 · Name the parts and save

### 5A · Name the parts

The Outliner ![Outliner icon: a list with a tree of lines](../../assets/blender5.3/svg/icon-editor-outliner.svg) now lists Camera, Cube, Cube.001, Cube.002 and Light, each cube with the ![Mesh object icon: an orange triangle](../../assets/blender5.3/svg/icon-object-mesh.svg) mesh icon. Click a name and the matching part lights up orange in the viewport.

1. Click **Cube** in the Outliner. Then choose **Edit → Rename Active Item** (Shortcut: F2). A box with the name appears. Type `Left Post` and press **Enter**.
2. Do the same for **Cube.001** (`Right Post`) and **Cube.002** (`Crossbar`).

You can also double-click a name in the Outliner to rename it.

### 5B · Save your file

1. Choose **File → Save As** (Shortcut: Shift+Ctrl+S). A file window opens.
2. Go to the folder your teacher gave you, type the name `H three cubes` in the box at the bottom and click **Save As**. The name shows in the bar at the top of the Blender window.

- [ ] The Outliner lists Left Post, Right Post and Crossbar
- [ ] The top bar of Blender shows the file name H three cubes

## Part 6 · Way 2: start again with one cube

### 6A · New file and Edit Mode

1. Choose **File → New → General** (Shortcut: Ctrl+N). A fresh scene opens with one cube.
2. Click the cube to select it.
3. Open the **Mode** menu ![Object Mode icon: an orange cube corner](../../assets/blender5.3/svg/icon-object-mode.svg) at the far left of the 3D Viewport header and choose **Edit Mode** ![Edit Mode icon: a cube with dots on its corners](../../assets/blender5.3/svg/icon-mode-edit.svg) (Shortcut: Tab). The cube shows its corner points and edges.
4. Choose **Select → All** (Shortcut: A). The whole cube turns orange.

### 6B · Size it

1. If the Sidebar is closed, choose **View → Sidebar** (Shortcut: N) and click the **Item** tab ![Item tab, turned flat here so you can read it. On screen the word Item runs down the tab.](../../assets/blender5.3/icon-sidebar-item-tab-flat.png).
2. In Edit Mode the Item tab shows **Median** and **Dimensions** for what you have selected. Set **Dimensions**. The cube shrinks to a small block.

```panel
Dimensions:
X | 0.5 m
Y | 0.5 m
Z | 0.5 m
```

![Item tab, Edit Mode | The Sidebar Item tab in Edit Mode: Median, then Dimensions, then the Global and Local buttons under them](../../assets/blender5.3/shots/sidebar-item-edit-mode.png)

### 6C · Place it

1. Under **Dimensions**, click **Global**. It starts on **Local**; now **Global** turns blue.
2. In **Median** (at the top of the Item tab), type these values. The block moves left and sits on the grid.

```panel
Median:
X | -1 m
Y | 0 m
Z | 0.25 m
```

- [ ] A small block sits on the grid, left of centre
- [ ] The Item tab shows Dimensions 0.5, 0.5, 0.5

## Part 7 · Grow the left post

1. Click the **Face select** button ![Face select button: a square outline with a filled white face](../../assets/blender5.3/svg/icon-select-face.svg) in the header (Shortcut: 3). It is the third of the three small buttons beside the Mode menu. Now clicks pick whole faces.
2. Click the **top face** of the block. Only that face lights up.

![Top face selected | The small block with only its top face selected](../../assets/blender5.3/shots/way2-top-face-selected.png)

3. Choose **Mesh → Extrude → Extrude Faces** (Shortcut: E). The face follows your mouse up and down. Type `0.75` and press **Enter**. The block grows to 1.25 m tall.
4. The new top face is still selected. Choose **Mesh → Extrude → Extrude Faces** (Shortcut: E) again, type `0.5`, press **Enter**.
5. Do it once more: **Mesh → Extrude → Extrude Faces** (Shortcut: E), type `1.25`, press **Enter**.

You now have a 3 m post made of three stacked blocks: 1.25 m at the bottom, 0.5 m in the middle, 1.25 m on top.

- [ ] A tall post stands on the grid, with lines across it marking three blocks
- [ ] The short middle block sits halfway up

## Part 8 · Grow the crossbar

1. Click the **right face of the middle block** (the face pointing to the right, toward the centre of the grid). Turn the view (Part 2) if you can't see it.
2. Choose **Mesh → Extrude → Extrude Faces** (Shortcut: E), type `0.75` and press **Enter**. A bar grows to the right and stops at the middle of the grid.

- [ ] Half a crossbar sticks out to the right, halfway up the post
- [ ] It ends at the centre of the grid, where the red and green lines cross

## Part 9 · Mirror the half and save

### 9A · Symmetrize

1. Choose **Select → All** (Shortcut: A).
2. Choose **Mesh → Symmetrize**. The right half of the H appears.
3. Open the **Adjust Last Operation** panel: click its ▸ arrow at the bottom-left of the 3D Viewport, or choose **Edit → Adjust Last Operation** (Shortcut: F9). **Direction** should read **-X to +X** (it starts that way). If it doesn't, pick it from the list.

![Symmetrize settings | The Symmetrize settings: Direction -X to +X, Threshold 0.0001 m](../../assets/blender5.3/shots/adjust-symmetrize.png)

![The Edit menu with Adjust Last Operation (F9) highlighted](../../assets/blender5.3/shots/edit-menu.png)

### 9B · Check and save

1. With everything still selected, look at **Dimensions** in the Item tab. It should read **2.5**, **0.5**, **3**: the same size as your three-cube H, made from one object.
2. Go back to **Object Mode** ![Object Mode icon: an orange cube corner](../../assets/blender5.3/svg/icon-object-mode.svg) with the **Mode** menu (Shortcut: Tab).
3. Choose **File → Save As** (Shortcut: Shift+Ctrl+S) and save it as `H one cube` in your folder.

- [ ] A full letter H stands on the grid
- [ ] The Outliner lists only one Cube
- [ ] The top bar of Blender shows H one cube

## Extra · Finished early?

Optional. Look through the camera: choose **View → Cameras → Active Camera** ![Camera view button: a small movie camera](../../assets/blender5.3/icon-nav-camera-view.png) (Shortcut: Numpad 0). A dotted box shows what the camera sees, like the picture at the start of the lesson. Choose it again to go back.

Also optional. Open the Mode menu and choose **Edit Mode** ![Edit Mode icon: a cube with dots on its corners](../../assets/blender5.3/svg/icon-mode-edit.svg) (Shortcut: Tab), choose **Select → All** (Shortcut: A) and set **Dimensions Y** to `1`. The whole H gets twice as thick in one step.

## Troubleshooting

| Problem | Fix |
| --- | --- |
| I can't see my objects any more | **View → Frame All** (Shortcut: Home). |
| No Sidebar | Mouse over the 3D Viewport, then **View → Sidebar** (Shortcut: N). |
| A post sinks halfway into the grid | Set its **Location Z** to `1.5`. |
| A post stands in the middle of the grid, or the crossbar sits on top of a post | Click that post and check **Location X**: `-1` for the Left Post, `1` for the Right Post. |
| The crossbar doesn't reach the posts | Posts at **X** `-1` and `1`, crossbar **Dimensions X** `1.5`. |
| I changed the wrong object | **Edit → Undo** ![Undo icon: a curved arrow pointing back](../../assets/blender5.3/svg/icon-edit-undo.svg) (Shortcut: Ctrl+Z), click the right object, try again. |
| No Dimensions in the Item tab in Edit Mode | Check you are in Blender 5.3 (**Blender menu → Splash Screen**, the Blender logo at the far left of the top bar). |
| The extrude went sideways or the wrong way | **Edit → Undo** ![Undo icon: a curved arrow pointing back](../../assets/blender5.3/svg/icon-edit-undo.svg) (Shortcut: Ctrl+Z), click the face again, then extrude. |
| Two faces got selected | Click once on empty space to clear, then click just the one face. |
| Symmetrize made the H lopsided or did nothing | Check **Direction** is **-X to +X** and the crossbar ended at X 0 (Part 8 distance `0.75`). |
| The post is 3.25 m tall (Dimensions Z 3.25) and the crossbar sits too high | The first extrude in Part 7 must be `0.75`, not `1`. |
| The H floats or sinks | In Part 6C the Median **Z** must be `0.25`. |
| Blender asked to save when I chose File → New | Click **Save** if you didn't save in Part 5, otherwise **Don't Save**. |

Blender interface icons: © Blender Foundation and contributors, [CC BY-SA 4.0](https://creativecommons.org/licenses/by-sa/4.0/).
