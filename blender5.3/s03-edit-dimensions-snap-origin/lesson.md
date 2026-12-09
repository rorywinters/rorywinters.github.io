---
title: Exact Sizes in Edit Mode and Snapping to Origins
program: Blender 5.3
foldintro: yes
blurb: Type the exact size of a selected part in Edit Mode, new in 5.3, then snap a point onto another object's origin. Build a 2 m tabletop on a post. About 12 minutes.
---
Before 5.3 you could only see an object's size, not the size of the part you had selected in Edit Mode. Now the Sidebar shows it, and you can type a new size. You also snap points to another object's origin. You build a small table: a 2 m top on a post. These steps are for Blender 5.3.

**The Blender 5.3 series:** [Interface 0 · Make an H Two Different Ways](../s01-sidebar-search-outliner/) · [Interface 1 · Create a Snowman: the Move, Scale and Transform Tools](../b01-snowman/) · [Rigging 0 · A Swaying Candle Flame](../r00-candle-flame/) · [Rigging 1 · An Inflatable Tube Man](../r01-tube-man/) · [Rigging 2 · A Swimming Piranha](../r02-piranha-swim/) · [Rigging 3 · A Walking Spider](../r03-spider-walk/) · [Rigging 4 · Spider Control Circles](../r04-spider-control-circles/) · [Rigging 5 · Linked Legs: the Spider Walks in a Straight Line](../r05-spider-linked-legs-walk/) · [Interface and Modelling 0 · The New Quad Sphere](../s02-quad-sphere/) · Interface and Modelling 1 · Exact Sizes in Edit Mode and Snapping to Origins (this lesson) · [Interface and Modelling 2 · Round Windows with Built-in Loop Tools](../s04-round-window-looptools/) · [Interface and Modelling 3 · Sticky Notes for Your Nodes: the Comment Node](../s11-comment-node-notes/) · [Effects and Editing 0 · Glow with Scene Effects: Bloom and Vignette](../s05-bloom-vignette-effects/) · [Effects and Editing 1 · A Film Look: Grain, Chromatic Aberration and Effect Order](../s06-film-look-effect-order/) · [Effects and Editing 2 · Make Your Own Scene Effect](../s20-make-your-own-scene-effect/) · [Effects and Editing 3 · Ripple Editing in the Video Sequencer](../s07-ripple-editing/) · [Grease Pencil Drawing 0 · Grease Pencil: Fix Lines Without Leaving Draw Mode](../s15-grease-pencil-edit-while-drawing/) · [Grease Pencil Drawing 1 · Grease Pencil: The Carver Cookie Cutter](../s16-grease-pencil-carver/) · [Grease Pencil Drawing 2 · Grease Pencil: Fill Many Spaces and Gradient Colours](../s17-grease-pencil-multi-fill-gradient/) · [Cameras, Light and Shading 0 · Clay Renders with Ray-Traced Shadows in Solid Mode](../s12-clay-shadows-solid-mode/) · [Cameras, Light and Shading 1 · A Sunset with the Sky Texture Sun](../s13-sunset-sky-sun-disc/) · [Cameras, Light and Shading 2 · Real-Time Cycles with the DLSS Denoiser](../s14-realtime-cycles-dlss/) · [Cameras, Light and Shading 3 · Fisheye and 360° Shots in EEVEE](../s08-eevee-fisheye-360/) · [Cameras, Light and Shading 4 · A Rainbow Prism with Glass Dispersion](../s09-glass-dispersion-rainbow/) · [Cameras, Light and Shading 5 · Frosted, Streaky Glass with Anisotropy](../s18-frosted-streaky-glass/) · [Cameras, Light and Shading 6 · Cartoon Shading with Material Lighting Nodes](../s10-toon-shading-light-nodes/) · [Animation 0 · Copy Animation from One Object to Another](../s19-copy-world-space-animation/) · [Animation 1 · Fix a Flipping Spin by Converting Rotation Modes](../s21-convert-rotation-modes/) · [Animation 2 · Spell Book 1 (Simple): Open the Cover and Light the Words](../s23-spell-book-open-glow/) · [Animation 3 · Spell Book 2 (Intermediate): Writing That Lights Up Letter by Letter](../s24-spell-book-write-on/) · [Animation 4 · Spell Book 3 (Expert): One Magic Dial, Drivers and a Rising Rune Circle](../s25-spell-book-magic-drivers/) · [Simulation and Geometry Nodes 0 · Waving Canadian Flag](../b02-waving-canadian-flag/)

### About this lesson

- **Learning objective:** We are learning to size parts of a model exactly and line them up with snapping.
- **Prior knowledge:** [The New Quad Sphere](../s02-quad-sphere/) (adding objects, the Sidebar, Adjust Last Operation)
- **File you need:** none. Start a new General file.
- **Time:** about 12 minutes

### Success criteria

- I can read and type the size of a selection in Edit Mode.
- I can make a tabletop exactly 2 m by 1 m by 0.1 m.
- I can snap a post's top onto the tabletop's origin.

### Key vocabulary

| Word | Meaning |
| --- | --- |
| **Edit Mode** ![Edit Mode icon](../../assets/blender5.3/svg/icon-mode-edit.svg) | The mode for changing an object's points, edges and faces. |
| **Dimensions** | The width, depth and height of something, in metres. |
| **Origin** | The small orange dot each object has. It is the object's own centre point. |
| **Snapping** | Making things jump exactly onto a target while you move them. |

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
| **Mode** menu | 3D Viewport header, far left (says **Object Mode** ![Object Mode icon](../../assets/blender5.3/svg/icon-object-mode.svg)) |
| **Sidebar → Item** tab | Right edge of the 3D Viewport. **View → Sidebar** |
| **Snap** button and popover | 3D Viewport header, middle: the magnet, and the ▾ beside it |

```brief
Part 1 · Size a selection
1A · Edit | Cube · Mode → Edit Mode · Select → All
1B · Size | Sidebar Item → Dimensions | X 2 · Y 1 · Z 0.1 · Object Mode
Part 2 · Add the post
2 · Post | Add → Mesh → Cylinder | Radius 0.08 · Depth 1 · X 3
Part 3 · Snap it under the table
3A · Snap setup | Magnet ▾ → Snap To Origin (flag) · Snap With Closest
3B · Snap | Post Edit Mode · select top ring · Move (G) onto the table origin | magnet on
Extra · Finished early? (optional)
Four legs | Duplicate the post · snap each top to a corner vertex
```

## Part 1 · Size a selection

### 1A · Select everything in Edit Mode

1. Choose **File → New → General**. Click the cube.
2. In the **Mode** menu (top-left), choose **Edit Mode** ![Edit Mode icon](../../assets/blender5.3/svg/icon-mode-edit.svg). The cube's points show.
3. Choose **Select → All**. (Shortcut: A) The whole cube turns orange.

### 1B · Type the size

| Sidebar → Item → Dimensions (Edit Mode) | Value |
| --- | --- |
| X | `2` m |
| Y | `1` m |
| Z | `0.1` m |

1. Choose **View → Sidebar** and click the **Item** tab. In Edit Mode it now shows **Dimensions** for what you have selected. With everything selected it reads 2 m × 2 m × 2 m.
2. Click only the top face, and read Dimensions again: Z is 0, because a flat face has no height.
3. Choose **Select → All** (Shortcut: A) again. Type the three values from the table. The cube flattens into a 2 m by 1 m tabletop.
4. Switch the **Mode** menu back to **Object Mode** ![Object Mode icon](../../assets/blender5.3/svg/icon-object-mode.svg).

- [ ] Object Mode's Item tab shows the tabletop as 2 × 1 × 0.1 m

## Part 2 · Add the post

| Add Cylinder (Adjust Last Operation) | Value |
| --- | --- |
| Radius | `0.08` m |
| Depth | `1` m |
| Location X | `3` m |

1. Choose **Add → Mesh → Cylinder** ![Cylinder icon](../../assets/blender5.3/svg/icon-mesh-cylinder.svg). Open **Adjust Last Operation** and type the values from the table. A thin post appears to the right of the table.

- [ ] A thin 1 m post stands to the right of the tabletop

## Part 3 · Snap it under the table

### 3A · Set up snapping

| Snap popover | Value |
| --- | --- |
| Snap To | the object origin choice, new in 5.3 |
| Snap With | Closest |

1. Click the ▾ beside the magnet in the header. Under **Snap To**, find the new origin option and tick it.
2. Set **Snap With** to **Closest**. Click the magnet so it turns blue (on).

### 3B · Snap the post's top to the table's origin

1. Click the post. Switch to **Edit Mode** ![Edit Mode icon](../../assets/blender5.3/svg/icon-mode-edit.svg) and choose **Select → None**.
2. Click one point on the top ring of the post, then choose **Select → Select Loops → Edge Loops**, or Shift-click around the top ring until the whole top circle is orange.
3. Choose **Mesh → Transform → Move** and slide the mouse toward the tabletop's orange origin dot. When the mouse gets close, the top ring jumps onto it. Click to drop it.
4. Go back to **Object Mode** ![Object Mode icon](../../assets/blender5.3/svg/icon-object-mode.svg). The post now stretches from the floor up into the middle of the table.

- [ ] The magnet is on and the origin option is ticked
- [ ] The post's top meets the middle of the tabletop exactly

## Extra · Finished early?

Optional. Untick the origin option, tick **Vertex**, and snap four post tops to the four bottom corners of the tabletop to make proper table legs.

## Troubleshooting

| Problem | Fix |
| --- | --- |
| No Dimensions in Edit Mode | Check Blender 5.3, and that something is selected. |
| Typing a size squashed the wrong part | Choose **Select → All** (Shortcut: A) before typing. |
| The post won't snap | Turn the magnet on (blue) and tick the origin option in its popover. |
| The whole post moved, not just the top | You were in Object Mode. Switch to Edit Mode and select only the top ring. |
