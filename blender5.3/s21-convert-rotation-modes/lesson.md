---
title: Fix a Flipping Spin by Converting Rotation Modes
program: Blender 5.3
foldintro: yes
blurb: Animate a propeller that spins and tilts, see it flip the wrong way, then fix it with Blender 5.3's new Convert Rotation Mode, which keeps the animation. About 15 minutes.
---
Blender can store rotations in different ways, called **rotation modes**. Sometimes an animation flips or wobbles the wrong way because of the mode it uses. Before 5.3, changing the mode broke the animation. Now **Convert Rotation Mode** changes it and keeps the motion. You animate a spinning propeller, then convert it. These steps are for Blender 5.3.

**The Blender 5.3 series:** [Interface 0 · Make an H Two Different Ways](../s01-sidebar-search-outliner/) · [Interface 1 · Create a Snowman: the Move, Scale and Transform Tools](../b01-snowman/) · [Rigging 0 · A Swaying Candle Flame](../r00-candle-flame/) · [Rigging 1 · An Inflatable Tube Man](../r01-tube-man/) · [Rigging 2 · A Swimming Piranha](../r02-piranha-swim/) · [Rigging 3 · A Walking Spider](../r03-spider-walk/) · [Rigging 4 · Spider Control Circles](../r04-spider-control-circles/) · [Rigging 5 · Linked Legs: the Spider Walks in a Straight Line](../r05-spider-linked-legs-walk/) · [Interface and Modelling 0 · The New Quad Sphere](../s02-quad-sphere/) · [Interface and Modelling 1 · Exact Sizes in Edit Mode and Snapping to Origins](../s03-edit-dimensions-snap-origin/) · [Interface and Modelling 2 · Round Windows with Built-in Loop Tools](../s04-round-window-looptools/) · [Interface and Modelling 3 · Sticky Notes for Your Nodes: the Comment Node](../s11-comment-node-notes/) · [Effects and Editing 0 · Glow with Scene Effects: Bloom and Vignette](../s05-bloom-vignette-effects/) · [Effects and Editing 1 · A Film Look: Grain, Chromatic Aberration and Effect Order](../s06-film-look-effect-order/) · [Effects and Editing 2 · Make Your Own Scene Effect](../s20-make-your-own-scene-effect/) · [Effects and Editing 3 · Ripple Editing in the Video Sequencer](../s07-ripple-editing/) · [Grease Pencil Drawing 0 · Grease Pencil: Fix Lines Without Leaving Draw Mode](../s15-grease-pencil-edit-while-drawing/) · [Grease Pencil Drawing 1 · Grease Pencil: The Carver Cookie Cutter](../s16-grease-pencil-carver/) · [Grease Pencil Drawing 2 · Grease Pencil: Fill Many Spaces and Gradient Colours](../s17-grease-pencil-multi-fill-gradient/) · [Cameras, Light and Shading 0 · Clay Renders with Ray-Traced Shadows in Solid Mode](../s12-clay-shadows-solid-mode/) · [Cameras, Light and Shading 1 · A Sunset with the Sky Texture Sun](../s13-sunset-sky-sun-disc/) · [Cameras, Light and Shading 2 · Real-Time Cycles with the DLSS Denoiser](../s14-realtime-cycles-dlss/) · [Cameras, Light and Shading 3 · Fisheye and 360° Shots in EEVEE](../s08-eevee-fisheye-360/) · [Cameras, Light and Shading 4 · A Rainbow Prism with Glass Dispersion](../s09-glass-dispersion-rainbow/) · [Cameras, Light and Shading 5 · Frosted, Streaky Glass with Anisotropy](../s18-frosted-streaky-glass/) · [Cameras, Light and Shading 6 · Cartoon Shading with Material Lighting Nodes](../s10-toon-shading-light-nodes/) · [Animation 0 · Copy Animation from One Object to Another](../s19-copy-world-space-animation/) · Animation 1 · Fix a Flipping Spin by Converting Rotation Modes (this lesson) · [Animation 2 · Spell Book 1 (Simple): Open the Cover and Light the Words](../s23-spell-book-open-glow/) · [Animation 3 · Spell Book 2 (Intermediate): Writing That Lights Up Letter by Letter](../s24-spell-book-write-on/) · [Animation 4 · Spell Book 3 (Expert): One Magic Dial, Drivers and a Rising Rune Circle](../s25-spell-book-magic-drivers/) · [Simulation and Geometry Nodes 0 · Waving Canadian Flag](../b02-waving-canadian-flag/)

### About this lesson

- **Learning objective:** We are learning to change how an object stores its rotation without losing its animation.
- **Prior knowledge:** [Copy Animation from One Object to Another](../s19-copy-world-space-animation/) (keyframes in 5.3)
- **File you need:** none. Start a new General file.
- **Time:** about 15 minutes

### Success criteria

- I can keyframe a big spin and tilt on a propeller.
- I can find its rotation mode in the Item tab.
- I can convert the animation to Quaternion and check it still plays.

### Key vocabulary

| Word | Meaning |
| --- | --- |
| **Rotation mode** | How Blender stores a rotation. **XYZ Euler** uses three angles; **Quaternion** uses four numbers. |
| **Euler** | Rotation as X, Y and Z angles. Easy to read, but it can flip or lock up with big turns. |
| **Quaternion** | A way of storing rotation that turns smoothly the shortest way. |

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
| **Sidebar → Item → Rotation** | Right edge of the 3D Viewport. The rotation mode box is under the rotation numbers, with a new dropdown beside it in 5.3. |
| **Object → Animation** menu | 3D Viewport header, Object menu |

```brief
Part 1 · A propeller
1 · Model | Cube · Scale 2 · 0.2 · 0.05 (blade) · Z 1
Part 2 · Animate the spin
2 · Keys | Frame 1 Rotation 0 · 0 · 0 · key · frame 60 X 90 · Y 0 · Z 720 · key | Play
Part 3 · Convert
3A · Mode | Item → Rotation Mode: XYZ Euler
3B · Convert | Object → Animation → Convert Rotation Mode → Quaternion | Play: still spins · save propeller.blend
Extra · Finished early? (optional)
Back | Convert back to XYZ Euler · compare the numbers
```

## Part 1 · A propeller

| Cube | Value |
| --- | --- |
| Scale | `2`, `0.2`, `0.05` |
| Location Z | `1` |

1. Choose **File → New → General**. Click the cube and type the values in the Item tab. It flattens into a long blade.

- [ ] A long flat blade floats above the floor

## Part 2 · Animate the spin

| Frame | Rotation X | Rotation Y | Rotation Z |
| --- | --- | --- | --- |
| 1 | `0`° | `0`° | `0`° |
| 60 | `90`° | `0`° | `720`° |

1. Set the Timeline **End** to `60`. On frame 1, hover the **Rotation** fields and press **I**. They turn yellow.
2. Go to frame 60, type the values from the table, and press **I** over Rotation again.
3. Press **Play** ![Play icon](../../assets/blender5.3/svg/icon-play.svg). The blade spins around twice while tipping up.

- [ ] The blade spins twice and tips up over 60 frames

## Part 3 · Convert

### 3A · Find the mode

1. In the **Item** tab, look under the Rotation numbers. The mode box says **XYZ Euler**.

### 3B · Convert it

1. Choose **Object → Animation → Convert Rotation Mode** (or use the new dropdown beside the mode box) and pick **Quaternion**.
2. The Rotation fields change to four numbers (W, X, Y, Z), and they're still yellow: the keys were converted.
3. Press **Play** ![Play icon](../../assets/blender5.3/svg/icon-play.svg). The blade still moves. Watch closely: a quaternion always turns the shortest way, so a 720° spin between just two keys can play differently. That's why you check after converting.
4. Save as `propeller.blend`.

Before 5.3, changing the mode box only changed future keys and left the old animation broken. The convert tool rewrites every key.

- [ ] The mode is Quaternion and the Rotation keys are still yellow
- [ ] **propeller.blend** is saved

## Extra · Finished early?

Optional. Convert back to **XYZ Euler** and compare the numbers on frame 60 with your table.

## Troubleshooting

| Problem | Fix |
| --- | --- |
| No Convert Rotation Mode in the menu | Check Blender 5.3, and that the propeller is selected. |
| The fields aren't yellow after converting | You changed the mode box instead of converting. Undo and use the convert option. |
| The spin plays much shorter | Quaternions take the shortest path. Add a key at frame 30 for more turns. |
| Nothing moves | Check both keyframes exist in the Timeline. |
