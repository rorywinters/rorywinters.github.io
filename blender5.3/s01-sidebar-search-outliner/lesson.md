---
title: Find Anything: Sidebar Search and Outliner Sorting
program: Blender 5.3
blurb: Two time-savers new in Blender 5.3. Search the Sidebar for any setting, and drag objects into your own order in the Outliner. About 10 minutes.
---
Blender 5.3 adds two small features you will use every day. You search the Sidebar for a setting instead of hunting through tabs, and you drag objects into any order you like in the Outliner. These steps are for Blender 5.3.

- **Learning objective:** We are learning to find settings quickly and keep the Outliner in our own order.
- **Prior knowledge:** [Animating a Cube](../../blender/lesson-00-animating-a-cube/) (moving around Blender, the Sidebar, the Outliner)
- **File you need:** none. Start a new General file.
- **Time:** about 10 minutes

### Success criteria

- I can check that I am running Blender 5.3.
- I can search the Sidebar for a setting and clear the search.
- I can drag objects into my own order in the Outliner and switch back to A–Z.

### Key vocabulary

| Word | Meaning |
| --- | --- |
| **Sidebar** | The panel on the right edge of the 3D Viewport (the N panel), with tabs like Item, Tool and View. |
| **Search filter** | A box that hides everything except what matches the words you type. |
| **Custom sorting** | The Outliner keeps objects in the order you drag them, not A to Z. |

**The Blender 5.3 series:** 0 Find Anything: Sidebar Search and Outliner Sorting (this lesson) · [1 The New Quad Sphere](../s02-quad-sphere/) · [2 Exact Sizes in Edit Mode and Snapping to Origins](../s03-edit-dimensions-snap-origin/) · [3 Round Windows with Built-in Loop Tools](../s04-round-window-looptools/) · [4 Sticky Notes for Your Nodes: the Comment Node](../s11-comment-node-notes/) · [5 Glow with Scene Effects: Bloom and Vignette](../s05-bloom-vignette-effects/) · [6 A Film Look: Grain, Chromatic Aberration and Effect Order](../s06-film-look-effect-order/) · [7 Make Your Own Scene Effect](../s20-make-your-own-scene-effect/) · [8 Ripple Editing in the Video Sequencer](../s07-ripple-editing/) · [9 Grease Pencil: Fix Lines Without Leaving Draw Mode](../s15-grease-pencil-edit-while-drawing/) · [10 Grease Pencil: The Carver Cookie Cutter](../s16-grease-pencil-carver/) · [11 Grease Pencil: Fill Many Spaces and Gradient Colours](../s17-grease-pencil-multi-fill-gradient/) · [12 Clay Renders with Ray-Traced Shadows in Solid Mode](../s12-clay-shadows-solid-mode/) · [13 A Sunset with the Sky Texture Sun](../s13-sunset-sky-sun-disc/) · [14 Real-Time Cycles with the DLSS Denoiser](../s14-realtime-cycles-dlss/) · [15 Fisheye and 360° Shots in EEVEE](../s08-eevee-fisheye-360/) · [16 A Rainbow Prism with Glass Dispersion](../s09-glass-dispersion-rainbow/) · [17 Frosted, Streaky Glass with Anisotropy](../s18-frosted-streaky-glass/) · [18 Cartoon Shading with Material Lighting Nodes](../s10-toon-shading-light-nodes/) · [19 Copy Animation from One Object to Another](../s19-copy-world-space-animation/) · [20 Fix a Flipping Spin by Converting Rotation Modes](../s21-convert-rotation-modes/)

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
| **Outliner** | Top-right of the window |
| **Outliner Filter** popover | The funnel button at the top-right of the Outliner |

```brief
Part 1 · Check your version
1 · Version | Help → Splash Screen | Version number reads 5.3 · New File → General
Part 2 · Search the Sidebar
2A · Open | View → Sidebar · Item tab
2B · Search | Right-click a Sidebar tab → Search (Ctrl+F) | type scale · clear (Alt+F)
Part 3 · Sort the Outliner
3A · Objects | Add → Mesh → Cylinder, then Cone | three objects listed
3B · Drag | Drag Cone above Cube | order stays as you left it
3C · A–Z | Outliner funnel → sort Alphabetical · back to Custom
Extra · Finished early? (optional)
Search other sidebars | Shader Editor sidebar · Ctrl+F · type roughness
```

## Part 1 · Check your version

1. Open Blender. Choose **Help → Splash Screen**. The splash picture shows the version number in its corner.
2. Check it starts with **5.3**. If it says 5.2 or lower, these steps won't match: ask your teacher which Blender to open.
3. On the left of the splash, under **New File**, click **General**. The splash closes and a fresh scene opens with a Camera, a Cube and a Light.

- [ ] The splash screen shows version 5.3
- [ ] A new General scene is open: the Outliner lists Camera, Cube and Light

## Part 2 · Search the Sidebar

### 2A · Open the Sidebar

1. With the mouse over the 3D Viewport, choose **View → Sidebar**. (Shortcut: N) The Sidebar opens on the right, with tabs down its right edge.
2. Click the **Item** tab. You see Location, Rotation, Scale and Dimensions for the cube.

### 2B · Search it

| Do this | What happens |
| --- | --- |
| Start a search | A search box appears at the top of the Sidebar |
| Type `scale` | Only rows with "scale" stay; the rest hide |
| Clear the search | Everything comes back |

1. Right-click the **Item** tab and choose **Search**. (Shortcut: Ctrl+F with the mouse over the Sidebar) A search box appears at the top of the Sidebar.
2. Type `scale`. Only the **Scale** rows stay; Location, Rotation and Dimensions hide.
3. Click the **View** tab. The search still filters: only rows matching "scale" show there too, if any.
4. Clear the search with the **×** in the search box. (Shortcut: Alt+F) Everything comes back.

Search works in every editor's Sidebar, including tabs that add-ons create.

- [ ] Typing in the search box hides everything that doesn't match
- [ ] Clearing the search brings every row back

## Part 3 · Sort the Outliner

### 3A · Add two objects

1. Choose **Add → Mesh → Cylinder**. Move it aside with the Move tool so it doesn't sit inside the cube.
2. Choose **Add → Mesh → Cone** and move it aside too.
3. Look at the Outliner: **Camera**, **Cone**, **Cube**, **Cylinder** and **Light** are listed.

### 3B · Drag into your own order

1. In the Outliner, drag **Cone** up and drop it above **Camera**. A line shows where it will land. It stays where you dropped it.
2. Drag **Light** to the bottom of the list.

Before 5.3 the Outliner always sorted A to Z. Now it keeps your order, so you can put the important objects at the top.

### 3C · Switch back to A–Z

1. Click the funnel button at the top-right of the Outliner. Find the sorting choice and pick **Alphabetical**. The list snaps back to A to Z.
2. Switch it back to **Custom**. Your own order returns.

- [ ] Cone sits above Camera and Light is at the bottom
- [ ] Switching to Alphabetical and back to Custom restores your order

## Extra · Finished early?

Optional. Open a **Shader Editor** (**Editor Type** menu, top-left of any area), open its Sidebar with **View → Sidebar**, and search for `roughness`.

## Troubleshooting

| Problem | Fix |
| --- | --- |
| No Search on the right-click menu | Check the version is 5.3 (Part 1). |
| The search hides everything | Check the spelling, or clear it and try a shorter word. |
| The Outliner won't keep your order | Switch sorting to **Custom** in the funnel popover. |
| Dragging puts the object inside another one | Drop on the line between rows, not on a name. Dropping on a name parents it. |
