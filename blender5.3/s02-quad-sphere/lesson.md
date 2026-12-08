---
title: The New Quad Sphere
program: Blender 5.3
foldintro: yes
blurb: Add Blender 5.3's new Quad Sphere and compare it with the UV Sphere. See why all-square faces smooth into a rounder ball with no pinched poles. About 10 minutes.
---
Blender 5.3 adds a **Quad Sphere**: a ball made only of four-sided faces. You put one beside a UV Sphere, look at their wireframes, and smooth both to see why modellers wanted it. These steps are for Blender 5.3.

**The Blender 5.3 series:** [Interface 0 · Make an H Two Different Ways](../s01-sidebar-search-outliner/) · [Interface 1 · Create a Snowman: the Move, Scale and Transform Tools](../b01-snowman/) · [Rigging 0 · A Swaying Candle Flame](../r00-candle-flame/) · [Rigging 1 · An Inflatable Tube Man](../r01-tube-man/) · [Rigging 2 · A Swimming Piranha](../r02-piranha-swim/) · [Rigging 3 · A Walking Spider](../r03-spider-walk/) · [Rigging 4 · Spider Control Circles](../r04-spider-control-circles/) · [Rigging 5 · Linked Legs: the Spider Walks in a Straight Line](../r05-spider-linked-legs-walk/) · Interface and Modelling 0 · The New Quad Sphere (this lesson) · [Interface and Modelling 1 · Exact Sizes in Edit Mode and Snapping to Origins](../s03-edit-dimensions-snap-origin/) · [Interface and Modelling 2 · Round Windows with Built-in Loop Tools](../s04-round-window-looptools/) · [Interface and Modelling 3 · Sticky Notes for Your Nodes: the Comment Node](../s11-comment-node-notes/) · [Effects and Editing 0 · Glow with Scene Effects: Bloom and Vignette](../s05-bloom-vignette-effects/) · [Effects and Editing 1 · A Film Look: Grain, Chromatic Aberration and Effect Order](../s06-film-look-effect-order/) · [Effects and Editing 2 · Make Your Own Scene Effect](../s20-make-your-own-scene-effect/) · [Effects and Editing 3 · Ripple Editing in the Video Sequencer](../s07-ripple-editing/) · [Grease Pencil Drawing 0 · Grease Pencil: Fix Lines Without Leaving Draw Mode](../s15-grease-pencil-edit-while-drawing/) · [Grease Pencil Drawing 1 · Grease Pencil: The Carver Cookie Cutter](../s16-grease-pencil-carver/) · [Grease Pencil Drawing 2 · Grease Pencil: Fill Many Spaces and Gradient Colours](../s17-grease-pencil-multi-fill-gradient/) · [Cameras, Light and Shading 0 · Clay Renders with Ray-Traced Shadows in Solid Mode](../s12-clay-shadows-solid-mode/) · [Cameras, Light and Shading 1 · A Sunset with the Sky Texture Sun](../s13-sunset-sky-sun-disc/) · [Cameras, Light and Shading 2 · Real-Time Cycles with the DLSS Denoiser](../s14-realtime-cycles-dlss/) · [Cameras, Light and Shading 3 · Fisheye and 360° Shots in EEVEE](../s08-eevee-fisheye-360/) · [Cameras, Light and Shading 4 · A Rainbow Prism with Glass Dispersion](../s09-glass-dispersion-rainbow/) · [Cameras, Light and Shading 5 · Frosted, Streaky Glass with Anisotropy](../s18-frosted-streaky-glass/) · [Cameras, Light and Shading 6 · Cartoon Shading with Material Lighting Nodes](../s10-toon-shading-light-nodes/) · [Animation 0 · Copy Animation from One Object to Another](../s19-copy-world-space-animation/) · [Animation 1 · Fix a Flipping Spin by Converting Rotation Modes](../s21-convert-rotation-modes/) · [Animation 2 · Spell Book 1 (Simple): Open the Cover and Light the Words](../s23-spell-book-open-glow/) · [Animation 3 · Spell Book 2 (Intermediate): Writing That Lights Up Letter by Letter](../s24-spell-book-write-on/) · [Animation 4 · Spell Book 3 (Expert): One Magic Dial, Drivers and a Rising Rune Circle](../s25-spell-book-magic-drivers/) · [Simulation and Geometry Nodes 0 · Waving Canadian Flag](../b02-waving-canadian-flag/)

### About this lesson

- **Learning objective:** We are learning to choose the right sphere by looking at its faces.
- **Prior knowledge:** [Interface Lesson 0 · Make an H Two Different Ways](../s01-sidebar-search-outliner/) (Blender 5.3 open, the Sidebar)
- **File you need:** none. Start a new General file.
- **Time:** about 10 minutes

### Success criteria

- I can add a Quad Sphere and change its settings.
- I can compare its wireframe with a UV Sphere.
- I can smooth both and explain which keeps the rounder shape.

### Key vocabulary

| Word | Meaning |
| --- | --- |
| **Quad** | A face with four sides. Quads smooth and bend cleanly. |
| **Pole** | A point where many edges meet, like the top of a UV Sphere. Poles can pinch when smoothed. |
| **Wireframe** | Showing only the edges of a model, so you can see its faces. |
| **Subdivision Surface** | A modifier that splits every face to make the model smoother. |

### Colour key

| Colour | Meaning |
| --- | --- |
| Green | Safe to change. No real effect on speed. |
| Amber | Raises the load a little. Fine at the values given. |
| Red | Use with caution. Big effect on speed or memory. |

**Subdivision Surface Levels** (Part 3) is amber: 2 is fine, 4 or more slows the laptop.

### Where things are

| Thing | Where on the screen |
| --- | --- |
| **Add** menu | 3D Viewport header, top-left |
| **Adjust Last Operation** panel | Bottom-left of the 3D Viewport, right after you add something. Click its title to open it. |
| **Overlays** popover | 3D Viewport header, top-right, the ▾ beside the two-circles button |
| **Modifier Properties** ![Modifiers tab](../../assets/blender5.3/icon-tab-modifiers.png) | Properties editor, the blue wrench icon |

```brief
Part 1 · Add the spheres
1A · Clean up | File → New → General · delete the Cube
1B · Quad Sphere | Add → Mesh → Quad Sphere | X −1.5
1C · UV Sphere | Add → Mesh → UV Sphere | X 1.5
Part 2 · Look at the faces
2 · Wireframe | Overlays ▾ → Wireframe on | squares vs. triangle fans at the poles
Part 3 · Smooth both
3 · Smooth | Object → Shade Smooth · Add Modifier → Generate → Subdivision Surface · Levels 2 (amber) | compare the tops
Extra · Finished early? (optional)
Settings | Adjust Last Operation · Subdivisions 2 vs 5
```

## Part 1 · Add the spheres

### 1A · Start clean

1. Choose **File → New → General**. A new scene with a cube opens.
2. Click the cube and choose **Object → Delete** ![Delete icon](../../assets/blender5.3/icon-delete-x.png). The cube disappears.

### 1B · Add a Quad Sphere

| Quad Sphere | Value |
| --- | --- |
| Location X | `-1.5` m |

1. Choose **Add → Mesh → Quad Sphere**. A sphere appears at the 3D cursor.
2. Open the **Adjust Last Operation** panel (bottom-left). Look at its settings: the number of subdivisions and the method. Leave them as they are.
3. In the Sidebar **Item** tab, type `-1.5` in **Location X**. The sphere moves left.

### 1C · Add a UV Sphere beside it

1. Choose **Add → Mesh → UV Sphere** ![UV Sphere icon](../../assets/blender5.3/svg/icon-mesh-uv-sphere.svg). Type `1.5` in **Location X**. It moves right.

- [ ] A Quad Sphere on the left and a UV Sphere on the right

## Part 2 · Look at the faces

1. Open the **Overlays** popover and tick **Wireframe**. Edges show on both spheres.
2. Look at the top of each. The UV Sphere's edges all squeeze into one point, with thin triangles around it. The Quad Sphere has squares everywhere, like a cube that was puffed up.

The Quad Sphere is a cube pushed out into a ball, so it has no pinch point on top.

- [ ] You can see thin triangles at the top of the UV Sphere and squares on the Quad Sphere

## Part 3 · Smooth both

| Subdivision Surface | Value |
| --- | --- |
| Levels Viewport | `2` (amber) |

1. Click the Quad Sphere, then Shift-click the UV Sphere so both are selected. Choose **Object → Shade Smooth**. Both look smoother.
2. Click the Quad Sphere alone. Open **Modifier Properties** ![Modifiers tab](../../assets/blender5.3/icon-tab-modifiers.png), click **Add Modifier → Generate → Subdivision Surface** and set **Levels Viewport** to `2`.
3. Do the same on the UV Sphere.
4. Untick **Wireframe** in Overlays and look closely at the top of each ball. The UV Sphere can show a faint star or ripple at the pole; the Quad Sphere stays evenly round.

- [ ] Both spheres are smooth with a Subdivision Surface modifier at level 2
- [ ] The Quad Sphere's top looks even, with no star at the pole

## Extra · Finished early?

Optional. Add another Quad Sphere and, in **Adjust Last Operation**, try a low and a high subdivision number. Count how the squares change.

## Troubleshooting

| Problem | Fix |
| --- | --- |
| No Quad Sphere in Add → Mesh | Check you are in Blender 5.3 (**Blender menu → Splash Screen**, the Blender logo at the far left of the top bar). |
| Adjust Last Operation disappeared | It only stays until you do something else. Undo and add the sphere again. |
| The modifier went on the wrong sphere | Click the right sphere first; the modifier goes on the active (lighter outlined) one. |
| The laptop slows down | Levels is too high. Keep it at 2. |
