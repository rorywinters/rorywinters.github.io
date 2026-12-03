---
title: Copy Animation from One Object to Another
program: Blender 5.3
blurb: Make a ball bounce, then copy its path onto a rocket with Blender 5.3's world-space copy and paste, even though the rocket started somewhere else. About 15 minutes.
---
Copying keyframes from one object to another used to be tricky when the objects were parented or set up differently. Blender 5.3 adds **world-space** copy and paste: it copies exactly where something goes in the scene and makes another object follow the same path. You animate a ball and pass its bounce to a rocket. These steps are for Blender 5.3.

- **Learning objective:** We are learning to copy an object's movement onto another object in world space.
- **Prior knowledge:** [Frosted, Streaky Glass](../s18-frosted-streaky-glass/) (Blender 5.3), and [Animating a Cube](../../blender/lesson-00-animating-a-cube/) for keyframes
- **File you need:** none. Start a new General file.
- **Time:** about 15 minutes

### Success criteria

- I can keyframe a ball bouncing across the scene.
- I can copy its world-space animation.
- I can paste that animation onto a different object and play it.

### Key vocabulary

| Word | Meaning |
| --- | --- |
| **World space** | Positions measured in the whole scene, not relative to a parent object. |
| **Keyframe** | A saved position at one frame. Blender fills in the frames between. |
| **Preview range** | A shorter part of the timeline you choose to play or copy. |

**The Blender 5.3 series:** [0 Make an H Two Different Ways](../s01-sidebar-search-outliner/) · [1 Create a Snowman: the Move, Scale and Transform Tools](../b01-snowman/) · [2 Rigging 0: A Swaying Candle Flame](../r00-candle-flame/) · [3 Rigging 1: An Inflatable Tube Man](../r01-tube-man/) · [4 The New Quad Sphere](../s02-quad-sphere/) · [5 Exact Sizes in Edit Mode and Snapping to Origins](../s03-edit-dimensions-snap-origin/) · [6 Round Windows with Built-in Loop Tools](../s04-round-window-looptools/) · [7 Sticky Notes for Your Nodes: the Comment Node](../s11-comment-node-notes/) · [8 Glow with Scene Effects: Bloom and Vignette](../s05-bloom-vignette-effects/) · [9 A Film Look: Grain, Chromatic Aberration and Effect Order](../s06-film-look-effect-order/) · [10 Make Your Own Scene Effect](../s20-make-your-own-scene-effect/) · [11 Ripple Editing in the Video Sequencer](../s07-ripple-editing/) · [12 Grease Pencil: Fix Lines Without Leaving Draw Mode](../s15-grease-pencil-edit-while-drawing/) · [13 Grease Pencil: The Carver Cookie Cutter](../s16-grease-pencil-carver/) · [14 Grease Pencil: Fill Many Spaces and Gradient Colours](../s17-grease-pencil-multi-fill-gradient/) · [15 Clay Renders with Ray-Traced Shadows in Solid Mode](../s12-clay-shadows-solid-mode/) · [16 A Sunset with the Sky Texture Sun](../s13-sunset-sky-sun-disc/) · [17 Real-Time Cycles with the DLSS Denoiser](../s14-realtime-cycles-dlss/) · [18 Fisheye and 360° Shots in EEVEE](../s08-eevee-fisheye-360/) · [19 A Rainbow Prism with Glass Dispersion](../s09-glass-dispersion-rainbow/) · [20 Frosted, Streaky Glass with Anisotropy](../s18-frosted-streaky-glass/) · [21 Cartoon Shading with Material Lighting Nodes](../s10-toon-shading-light-nodes/) · 22 Copy Animation from One Object to Another (this lesson) · [23 Fix a Flipping Spin by Converting Rotation Modes](../s21-convert-rotation-modes/)

| Colour | Meaning |
| --- | --- |
| Green | Safe to change. No real effect on speed. |
| Amber | Raises the load a little. Fine at the values given. |
| Red | Use with caution. Big effect on speed or memory. |

This lesson has no amber or red settings.

### Where things are

| Thing | Where on the screen |
| --- | --- |
| **Sidebar → Animation** tab | Right edge of the 3D Viewport. **View → Sidebar**, then the Animation tab. The new copy/paste buttons are here. |
| **Timeline** | Bottom of the window, with Play and the frame boxes |

```brief
Part 1 · Bounce a ball
1 · Keys | Quad Sphere · frame 1 X −4 Z 1 · 10 X −2 Z 0.5 · 20 X 0 Z 2 · 30 X 2 Z 0.5 · 40 X 4 Z 1 | End 40
Part 2 · Copy it
2 · Copy | Select ball · Sidebar → Animation → copy world space | (range = scene 1–40)
Part 3 · Paste onto a rocket
3 · Paste | Add Cone (rocket) · Y 3 · select it · paste world space | Play: rocket follows the ball's path · save copy_anim.blend
Extra · Finished early? (optional)
Offset | Move the rocket's keys 10 frames later in the Timeline
```

## Part 1 · Bounce a ball

| Frame | Location X | Location Z |
| --- | --- | --- |
| 1 | `-4` | `1` |
| 10 | `-2` | `0.5` |
| 20 | `0` | `2` |
| 30 | `2` | `0.5` |
| 40 | `4` | `1` |

1. Choose **File → New → General** and delete the cube. Add a **Quad Sphere**.
2. In the Timeline, set **End** to `40`.
3. For each row: go to the frame, type the X and Z values in the Sidebar Item tab, hover the **Location** fields and press **I**. The fields turn yellow.
4. Press **Play**. The ball bounces from left to right.

- [ ] The ball bounces across the scene over 40 frames

## Part 2 · Copy it

1. Click the ball. Open the Sidebar's **Animation** tab.
2. Click the new world-space **Copy** button. Blender copies the ball's position on every frame from 1 to 40 (the scene range, since no preview range is set).

- [ ] The copy button was clicked with the ball selected

## Part 3 · Paste onto a rocket

1. Choose **Add → Mesh → Cone** and set **Location Y** to `3` so it starts somewhere else. It's your rocket.
2. With the cone selected, click the world-space **Paste** button in the Animation tab.
3. Press **Play**. The rocket now bounces along exactly the ball's path, frame by frame.
4. Save as `copy_anim.blend`.

- [ ] The rocket follows the same bouncing path as the ball
- [ ] **copy_anim.blend** is saved

## Extra · Finished early?

Optional. In the Timeline, select all the rocket's keyframes and move them 10 frames later. Now the rocket chases the ball.

## Troubleshooting

| Problem | Fix |
| --- | --- |
| No copy/paste buttons in the Animation tab | Check Blender 5.3 and open View → Sidebar → Animation. |
| The rocket didn't move | Select the rocket before clicking Paste. |
| Only part of the bounce copied | A preview range was on. Turn it off and copy again. |
| Pasting onto an object with constraints does nothing | Constrained objects aren't supported yet. Use a plain object. |
