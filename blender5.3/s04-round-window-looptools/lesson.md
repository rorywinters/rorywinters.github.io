---
title: Round Windows with Built-in Loop Tools
program: Blender 5.3
foldintro: yes
blurb: The Loop Tools add-on is now built into Blender 5.3. Turn a square hole into a perfect circle, space its points evenly, then relax a wobbly loop. About 12 minutes.
---
Loop Tools used to be an add-on you had to switch on. In Blender 5.3 it is built in, with clearer names. You cut a hole in a wall, make it a perfect circle for a round window, space its points evenly, and smooth out a wobbly loop. These steps are for Blender 5.3.

**The Blender 5.3 series:** [Interface 0 · Make an H Two Different Ways](../s01-sidebar-search-outliner/) · [Interface 1 · Create a Snowman: the Move, Scale and Transform Tools](../b01-snowman/) · [Rigging 0 · A Swaying Candle Flame](../r00-candle-flame/) · [Rigging 1 · An Inflatable Tube Man](../r01-tube-man/) · [Rigging 2 · A Swimming Piranha](../r02-piranha-swim/) · [Rigging 3 · A Walking Spider](../r03-spider-walk/) · [Rigging 4 · Spider Control Circles](../r04-spider-control-circles/) · [Rigging 5 · Linked Legs: the Spider Walks in a Straight Line](../r05-spider-linked-legs-walk/) · [Interface and Modelling 0 · The New Quad Sphere](../s02-quad-sphere/) · [Interface and Modelling 1 · Exact Sizes in Edit Mode and Snapping to Origins](../s03-edit-dimensions-snap-origin/) · Interface and Modelling 2 · Round Windows with Built-in Loop Tools (this lesson) · [Interface and Modelling 3 · Sticky Notes for Your Nodes: the Comment Node](../s11-comment-node-notes/) · [Effects and Editing 0 · Glow with Scene Effects: Bloom and Vignette](../s05-bloom-vignette-effects/) · [Effects and Editing 1 · A Film Look: Grain, Chromatic Aberration and Effect Order](../s06-film-look-effect-order/) · [Effects and Editing 2 · Make Your Own Scene Effect](../s20-make-your-own-scene-effect/) · [Effects and Editing 3 · Ripple Editing in the Video Sequencer](../s07-ripple-editing/) · [Grease Pencil Drawing 0 · Grease Pencil: Fix Lines Without Leaving Draw Mode](../s15-grease-pencil-edit-while-drawing/) · [Grease Pencil Drawing 1 · Grease Pencil: The Carver Cookie Cutter](../s16-grease-pencil-carver/) · [Grease Pencil Drawing 2 · Grease Pencil: Fill Many Spaces and Gradient Colours](../s17-grease-pencil-multi-fill-gradient/) · [Cameras, Light and Shading 0 · Clay Renders with Ray-Traced Shadows in Solid Mode](../s12-clay-shadows-solid-mode/) · [Cameras, Light and Shading 1 · A Sunset with the Sky Texture Sun](../s13-sunset-sky-sun-disc/) · [Cameras, Light and Shading 2 · Real-Time Cycles with the DLSS Denoiser](../s14-realtime-cycles-dlss/) · [Cameras, Light and Shading 3 · Fisheye and 360° Shots in EEVEE](../s08-eevee-fisheye-360/) · [Cameras, Light and Shading 4 · A Rainbow Prism with Glass Dispersion](../s09-glass-dispersion-rainbow/) · [Cameras, Light and Shading 5 · Frosted, Streaky Glass with Anisotropy](../s18-frosted-streaky-glass/) · [Cameras, Light and Shading 6 · Cartoon Shading with Material Lighting Nodes](../s10-toon-shading-light-nodes/) · [Animation 0 · Copy Animation from One Object to Another](../s19-copy-world-space-animation/) · [Animation 1 · Fix a Flipping Spin by Converting Rotation Modes](../s21-convert-rotation-modes/) · [Animation 2 · Spell Book 1 (Simple): Open the Cover and Light the Words](../s23-spell-book-open-glow/) · [Animation 3 · Spell Book 2 (Intermediate): Writing That Lights Up Letter by Letter](../s24-spell-book-write-on/) · [Animation 4 · Spell Book 3 (Expert): One Magic Dial, Drivers and a Rising Rune Circle](../s25-spell-book-magic-drivers/) · [Simulation and Geometry Nodes 0 · Waving Canadian Flag](../b02-waving-canadian-flag/)

### About this lesson

- **Learning objective:** We are learning to shape edge loops into circles and smooth curves with the built-in Loop Tools.
- **Prior knowledge:** [Exact Sizes in Edit Mode](../s03-edit-dimensions-snap-origin/) (Edit Mode, selecting, Dimensions)
- **File you need:** none. Start a new General file.
- **Time:** about 12 minutes

### Success criteria

- I can inset a face to make the edge loop for a window.
- I can turn that loop into a circle and space it evenly.
- I can relax a wobbly loop and cut the window open.

### Key vocabulary

| Word | Meaning |
| --- | --- |
| **Edge loop** | A ring of connected edges, like the border of a hole. |
| **Inset** | Makes a smaller face inside a face, with a ring of new faces around it. |
| **To Circle** | Moves a loop's points onto a perfect circle. |
| **Space Evenly** | Slides a loop's points so the gaps between them are equal. |
| **Relax Edge Loops** | Smooths out bumps in a loop without changing its overall shape much. |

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
| **Menu Search** | **Edit → Menu Search** (Shortcut: F3). Type part of a tool's name to find it. |
| **Face** menu | 3D Viewport header in Edit Mode |
| **Select mode** buttons | 3D Viewport header in Edit Mode: vertex, edge and face icons (Shortcut: 1, 2, 3) |

```brief
Part 1 · Make the wall and the hole's loop
1A · Wall | Cube · Edit Mode · Dimensions X 3 · Y 0.2 · Z 2
1B · Inset | Face select · click the front face · Face → Inset Faces · Thickness 0.7
Part 2 · Make it round
2A · Circle | Edge select · Select → Select Loops → Select Boundary Loop | Edit → Menu Search: circle → To Circle
2B · Space | Menu Search: space → Space Evenly
Part 3 · Relax and open the window
3A · Relax | Drag 2 points out of line · Menu Search: relax → Relax Edge Loops
3B · Open | Face select · inner face · Face → Extrude Faces −0.2 · Mesh → Delete → Faces
Extra · Finished early? (optional)
Arch | Select top half of a loop · Curve Edge Loops Between Selected
```

## Part 1 · Make the wall and the hole's loop

### 1A · Make a wall

| Edit Mode → Select All → Dimensions | Value |
| --- | --- |
| X | `3` m |
| Y | `0.2` m |
| Z | `2` m |

1. Choose **File → New → General**. Click the cube, switch to **Edit Mode** ![Edit Mode icon](../../assets/blender5.3/svg/icon-mode-edit.svg) and choose **Select → All** (Shortcut: A).
2. In the Sidebar **Item** tab, type the Dimensions from the table (new in 5.3, from the Edit Mode sizes lesson). The cube becomes a thin wall.

### 1B · Inset the front face

| Inset Faces (Adjust Last Operation) | Value |
| --- | --- |
| Thickness | `0.7` m |

1. Click the **face select** button in the header. (Shortcut: 3) Choose **Select → None**, then click the big front face of the wall.
2. Choose **Face → Inset Faces** and move the mouse a little, then click. Open **Adjust Last Operation** and type `0.7` for **Thickness**. A smaller square sits in the middle of the wall.

- [ ] A thin wall with a square face inset in its middle

## Part 2 · Make it round

### 2A · To Circle

1. With the small square still selected, choose **Select → Select Loops → Select Boundary Loop**. The four edges around it are selected.
2. That square has only 4 points; a circle needs more. Choose **Edge → Subdivide** and set **Number of Cuts** to `3` in Adjust Last Operation. Now the loop has 16 points.
3. Choose **Edit → Menu Search** and type `circle`. Click **To Circle**. The square loop pops into a perfect circle.

### 2B · Space Evenly

1. Choose **Edit → Menu Search** and type `space`. Click **Space Evenly**. The points slide so the gaps between them are equal.

Before 5.3 these came from the Loop Tools add-on. Now they are part of Blender and work like any other tool.

- [ ] The square loop is now a round circle with evenly spaced points

## Part 3 · Relax and open the window

### 3A · Relax a wobbly loop

1. Switch to **vertex select**. (Shortcut: 1) Click one point on the circle and move it outward with **Mesh → Transform → Move**. Do the same to another point. The circle is bumpy now.
2. Select the whole circle again (**Select → Select Loops → Edge Loops** on one of its edges, or Shift-click all its points).
3. Choose **Edit → Menu Search** and type `relax`. Click **Relax Edge Loops**. The bumps smooth out.
4. To make it perfect again, run **To Circle** once more.

### 3B · Cut the window open

| Extrude Faces (Adjust Last Operation) | Value |
| --- | --- |
| Offset | `-0.2` m (the wall's thickness) |

1. Switch to **face select** and click the round face inside the circle.
2. Choose **Face → Extrude Faces**, press Enter, then type `-0.2` for the offset in Adjust Last Operation. The round face pushes into the wall.
3. Choose **Mesh → Delete → Faces**. A round hole goes right through the wall.

- [ ] The circle is smooth after Relax Edge Loops and To Circle
- [ ] You can see through a round hole in the wall

## Extra · Finished early?

Optional. Make a second square inset, select only its top edge loop points, and try **Curve Edge Loops Between Selected** from Menu Search for an arched top.

## Troubleshooting

| Problem | Fix |
| --- | --- |
| Menu Search finds nothing | Check Blender 5.3 and that you are in Edit Mode with a loop selected. |
| To Circle makes a diamond | The loop had only 4 points. Subdivide first (2A step 2). |
| The hole doesn't go through | The extrude went outward. Undo and type `-0.2`, not `0.2`. |
| Relax shrank the circle | Run To Circle again after relaxing. |
