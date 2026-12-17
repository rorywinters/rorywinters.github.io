---
title: An Inflatable Tube Man
program: Blender 5.3
foldintro: yes
blurb: Build the wacky waving tube man that dances outside stores having a big sale. Make a tall tube with arms, rig it with a bone chain up the body and bones out to each hand, then keyframe it flopping and flailing in a loop. About 50 minutes.
---
You've seen them outside car lots and stores having a big sale: a tall tube full of air, arms flailing, bending and flopping in every direction. In this lesson you build one and rig it. It uses the same idea as the candle flame (a chain of bones bends a mesh), with a longer chain and two arms that branch off. These steps are for Blender 5.3.

**The Blender 5.3 series:** [Interface 0 · Make an H Two Different Ways](../s01-sidebar-search-outliner/) · [Interface 1 · Create a Snowman: the Move, Scale and Transform Tools](../b01-snowman/) · [Rigging 0 · A Swaying Candle Flame](../r00-candle-flame/) · Rigging 1 · An Inflatable Tube Man (this lesson) · [Rigging 2 · A Swimming Piranha](../r02-piranha-swim/) · [Rigging 3 · A Walking Spider](../r03-spider-walk/) · [Rigging 4 · Spider Control Circles](../r04-spider-control-circles/) · [Rigging 5 · Linked Legs: the Spider Walks in a Straight Line](../r05-spider-linked-legs-walk/) · [Interface and Modelling 0 · The New Quad Sphere](../s02-quad-sphere/) · [Interface and Modelling 1 · Exact Sizes in Edit Mode and Snapping to Origins](../s03-edit-dimensions-snap-origin/) · [Interface and Modelling 2 · Round Windows with Built-in Loop Tools](../s04-round-window-looptools/) · [Interface and Modelling 3 · Sticky Notes for Your Nodes: the Comment Node](../s11-comment-node-notes/) · [Effects and Editing 0 · Glow with Scene Effects: Bloom and Vignette](../s05-bloom-vignette-effects/) · [Effects and Editing 1 · A Film Look: Grain, Chromatic Aberration and Effect Order](../s06-film-look-effect-order/) · [Effects and Editing 2 · Make Your Own Scene Effect](../s20-make-your-own-scene-effect/) · [Effects and Editing 3 · Ripple Editing in the Video Sequencer](../s07-ripple-editing/) · [Grease Pencil Drawing 0 · Grease Pencil: Fix Lines Without Leaving Draw Mode](../s15-grease-pencil-edit-while-drawing/) · [Grease Pencil Drawing 1 · Grease Pencil: The Carver Cookie Cutter](../s16-grease-pencil-carver/) · [Grease Pencil Drawing 2 · Grease Pencil: Fill Many Spaces and Gradient Colours](../s17-grease-pencil-multi-fill-gradient/) · [Cameras, Light and Shading 0 · Clay Renders with Ray-Traced Shadows in Solid Mode](../s12-clay-shadows-solid-mode/) · [Cameras, Light and Shading 1 · A Sunset with the Sky Texture Sun](../s13-sunset-sky-sun-disc/) · [Cameras, Light and Shading 2 · Real-Time Cycles with the DLSS Denoiser](../s14-realtime-cycles-dlss/) · [Cameras, Light and Shading 3 · Fisheye and 360° Shots in EEVEE](../s08-eevee-fisheye-360/) · [Cameras, Light and Shading 4 · A Rainbow Prism with Glass Dispersion](../s09-glass-dispersion-rainbow/) · [Cameras, Light and Shading 5 · Frosted, Streaky Glass with Anisotropy](../s18-frosted-streaky-glass/) · [Cameras, Light and Shading 6 · Cartoon Shading with Material Lighting Nodes](../s10-toon-shading-light-nodes/) · [Animation 0 · Copy Animation from One Object to Another](../s19-copy-world-space-animation/) · [Animation 1 · Fix a Flipping Spin by Converting Rotation Modes](../s21-convert-rotation-modes/) · [Animation 2 · Spell Book 1 (Simple): Open the Cover and Light the Words](../s23-spell-book-open-glow/) · [Animation 3 · Spell Book 2 (Intermediate): Writing That Lights Up Letter by Letter](../s24-spell-book-write-on/) · [Animation 4 · Spell Book 3 (Expert): One Magic Dial, Drivers and a Rising Rune Circle](../s25-spell-book-magic-drivers/) · [Simulation and Geometry Nodes 0 · Waving Canadian Flag](../b02-waving-canadian-flag/)

### About this lesson

- **Learning objective:** We are learning to rig a model with a long bone chain and branches, and to animate a loose, floppy motion.
- **Prior knowledge:** [Rigging Lesson 0 · A Swaying Candle Flame](../r00-candle-flame/) (armature, extrude bones, parent With Automatic Weights, Pose Mode, keyframes)
- **File you need:** none. You start a new General file. (Short on time? [tube-man.obj](tube-man.obj) has the tube man ready made, so you can skip the modelling. See the end of Part 1A.)
- **Time:** about 50 minutes

### Success criteria

- I can make a tube with enough rings to bend, and join the body and arms into one object.
- I can build a rig with a body chain and an arm chain on each side.
- I can keyframe a looping, floppy dance.

### Key vocabulary

| Word | Meaning |
| --- | --- |
| **Loop cut** | A new ring of edges around a tube. More rings let it bend smoothly. |
| **Join** | Turn several objects into one object. |
| **Branch** | Bones that grow out sideways from a bone in the chain, like arms from a body. |
| **Pose** | One position of all the bones. |
| **Loop** | An animation whose last frame matches its first, so it can repeat forever. |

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
| **Mode** menu | 3D Viewport header, far left: ![Object Mode icon](../../assets/blender5.3/svg/icon-object-mode.svg) Object, ![Edit Mode icon](../../assets/blender5.3/svg/icon-mode-edit.svg) Edit, ![Pose Mode icon: a little figure](../../assets/blender5.3/svg/icon-mode-pose.svg) Pose |
| **Loop Cut** ![Loop Cut tool: a cube with a green ring line up its middle](../../assets/blender5.3/icon-tool-loop-cut.png) tool | Toolbar on the left, in Edit Mode: the cube with a ring around its middle |
| **Adjust Last Operation** panel | Bottom-left of the 3D Viewport after a tool runs. Also **Edit → Adjust Last Operation** (Shortcut: F9) |
| **Armature data** tab ![Armature data tab](../../assets/blender5.3/icon-tab-armature-data.png) | Properties editor, when the armature is selected |
| **Timeline** | Along the bottom, with ![Play icon](../../assets/blender5.3/svg/icon-play.svg) Play |

### The tube man parts

| Part | Dimensions X · Y · Z | Location X · Y · Z | Rotation Y |
| --- | --- | --- | --- |
| Body (Cylinder) | 0.6 · 0.6 · 5 | 0 · 0 · 2.5 | 0° |
| Arms (Cylinder) | 0.25 · 0.25 · 3 | 0 · 0 · 4 | 90° |
| Armature | body: 5 bones × 1 m; each arm: 2 bones × 0.75 m | 0 · 0 · 0 | |

### The dance

| Frame | Body1 to Body5 Rotation Y | Body1 to Body5 Rotation X | Arm1.L and Arm2.L Rotation Y | Arm1.R and Arm2.R Rotation Y |
| --- | --- | --- | --- | --- |
| 1 | 0° | 0° | 0° | 0° |
| 8 | 12° | 4° | 20° | -40° |
| 16 | -10° | -6° | -40° | 30° |
| 24 | 6° | 8° | 35° | -20° |
| 32 | 0° | 0° | 0° | 0° |

**.L and .R** are the tube man's own left and right. He faces you in Front view, so his left arm (**.L**) is on **your right**, at +X.

**Quick notes:** the body is a 5 m tube standing on the grid, with 9 rings so it can bend. The arms are one long tube lying across it 4 m up. Five 1 m bones fill the body; each arm gets two 0.75 m bones from the middle out to the hand. Frame 32 matches frame 1, so the dance loops.

```brief
Part 1 · Body and arms
1A · New file | Blender menu → Splash Screen → General · delete Cube · File → Save As tubeman_yourname · (skip ahead: import tube-man.obj)
1B · Body | Add → Mesh → Cylinder · Dim 0.6 · 0.6 · 5 · Loc Z 2.5
1C · Rings | Edit Mode · Loop Cut tool · Number of Cuts 9
1D · Arms | Cylinder · Dim 0.25 · 0.25 · 3 · Loc Z 4 · Rot Y 90° · Number of Cuts 7
1E · One object | Select both · Object → Join · Shade Smooth
Part 2 · The rig
2A · Body chain | Add → Armature · Edit Mode · Tail Z 1 · Armature → Extrude Z 1 ×4
2B · Arms | Select the 4th body bone's tail · Extrude X 0.75 ×2 · then X -0.75 ×2
2C · Names | Edit Mode · tick Names · F2 · Body1–Body5 · Arm1.L, Arm2.L (your right) · Arm1.R, Arm2.R
Part 3 · Bind
3A · Parent | Object Mode · Tube man, then Ctrl-click Armature in the Outliner · Object → Parent → With Automatic Weights
3B · Test | Pose Mode · Front view · rotate each bone (R) · tube follows · cancel
Part 4 · Dance
4A · Poses | Pose Mode · rotations from the dance table · Pose → Animation → Insert Keyframe
4B · Loop | End 31 · Play · eye next to Armature hides the bones
Extra · Finished early? (optional)
Keep dancing | End 96 · Pose Mode · Select → All · Dope Sheet · Select → All · Key → Duplicate 31 (3 times)
Eyes | 2 UV Spheres · Dim 0.12 first · then Loc ±0.12 · −0.28 · 4.6 · black 000000 · click Eye.L · Object Constraints tab · Add Object Constraint → Child Of · Target Armature · Bone Body5 · Set Inverse if it jumped · same for Eye.R
Colour | Material Tube · orange FF6A00
```

## Part 1 · Build the body and arms

### 1A · Start a new file

1. Double-click the **Blender 5.3** shortcut ![Blender 5.3 desktop shortcut](../../assets/blender5.3/icon-desktop-shortcut.png). On the splash screen, under **New File**, click **General**.
2. Click the cube and choose **Object → Delete** ![Delete icon](../../assets/blender5.3/icon-delete-x.png). (Shortcut: X)
3. **Save and name it now, before you build anything.** Choose **File → Save As** (Shortcut: Shift+Ctrl+S). In the file window, open your folder, type `tubeman_yourname` in the name box at the bottom and click **Save As**. The title bar at the top of Blender now shows tubeman_yourname.

> **Good habit:** name and save your file first, then press **File → Save** (Shortcut: Ctrl+S) every few minutes. If Blender crashes, you lose minutes, not the whole lesson.

- [ ] The title bar shows tubeman_yourname

> **Want to skip the modelling? (optional)** If you have already made the tube man before, or you are short on time, you can bring in a ready-made one instead of doing 1B to 1E:
>
> 1. Download [tube-man.obj](tube-man.obj) and save it in your folder. It is free to use (CC0).
> 2. Choose **File → Import → Wavefront (.obj)**. Find **tube-man.obj**, click it, and click **Import Wavefront OBJ**. Leave the settings as they are.
> 3. You see the tube man: a tall ringed tube with ringed arms across it near the top. The Outliner shows one object called **Tube Man**, already joined and shaded smooth, at the same sizes and places as the parts table.
> 4. Choose **File → Save** (Shortcut: Ctrl+S), then go straight to **Part 2 · Build the rig**.

![Ready-made tube man | The ready-made tube man: a tall orange tube with 9 rings and a thinner ringed tube across it near the top for arms](tube-man-preview.png)

### 1B · The body

1. Choose **Add → Mesh** ![Mesh icon](../../assets/blender5.3/svg/icon-add-mesh.svg) **→ Cylinder** ![Cylinder icon](../../assets/blender5.3/svg/icon-mesh-cylinder.svg). (Shortcut: Shift+A)
2. In the Item tab ![Item tab](../../assets/blender5.3/icon-sidebar-item-tab-flat.png) (**View → Sidebar**, Shortcut: N), set **Location** and **Dimensions**. A tall tube stands on the grid.

```panel
Location:
X | 0 m
Y | 0 m
Z | 2.5 m
```

```panel
Dimensions:
X | 0.6 m
Y | 0.6 m
Z | 5 m
```

### 1C · Give the body rings so it can bend

A plain cylinder has no rings up its sides, so it can't bend. Loop cuts add rings.

1. Open the **Mode** menu and choose **Edit Mode** ![Edit Mode icon](../../assets/blender5.3/svg/icon-mode-edit.svg). (Shortcut: Tab)
2. Click the **Loop Cut** ![Loop Cut tool: a cube with a green ring line up its middle](../../assets/blender5.3/icon-tool-loop-cut.png) tool in the toolbar (the cube with a ring around its middle). (Shortcut: Ctrl+R)
   ![Loop Cut tool | Edit Mode toolbar with the Loop Cut tool highlighted](../../assets/blender5.3/shots/editmode-toolbar-loop-cut.png)
3. Hover over one of the tall side edges of the tube. A yellow ring shows around the tube. Click. A new ring appears.
4. Open the **Adjust Last Operation** panel at the bottom-left (or **Edit → Adjust Last Operation**, Shortcut: F9) and set **Number of Cuts** to `9`. Nine rings now run up the tube, evenly spaced. There is no OK button: the rings appear as soon as you type the number. (If you used Ctrl+R, the ring slides with your mouse after you click; right-click to drop it back in the centre, then set the number.)
   ![9 rings | The tube with 9 rings up its sides](../../assets/blender5.3/shots/tube-man-body-9-loop-cuts.png)

```panel
Loop Cut and Slide:
Number of Cuts | 9
```

5. Go back to **Object Mode** ![Object Mode icon](../../assets/blender5.3/svg/icon-object-mode.svg). (Shortcut: Tab)

- [ ] The tube has 9 rings up its sides

### 1D · The arms

1. Choose **Add → Mesh → Cylinder** ![Cylinder icon](../../assets/blender5.3/svg/icon-mesh-cylinder.svg) again.
2. Set **Location**, **Rotation** and **Dimensions**. A thin tube lies across the body near the top, like outstretched arms.

```panel
Location:
X | 0 m
Y | 0 m
Z | 4 m
```

```panel
Rotation:
X | 0°
Y | 90°
Z | 0°
```

```panel
Dimensions:
X | 0.25 m
Y | 0.25 m
Z | 3 m
```

3. Give the arms rings the same way as the body: **Edit Mode** ![Edit Mode icon](../../assets/blender5.3/svg/icon-mode-edit.svg), **Loop Cut** ![Loop Cut tool: a cube with a green ring line up its middle](../../assets/blender5.3/icon-tool-loop-cut.png) tool, click a long edge, then **Number of Cuts** `7`. Back to **Object Mode** ![Object Mode icon](../../assets/blender5.3/svg/icon-object-mode.svg).

> **Pick the right one:** Dimensions here are the tube's own size, so **Z** is its length even though it lies sideways.

- [ ] A thin ringed tube crosses the body near the top, sticking out 1.5 m each side

### 1E · Make it one object

1. Click the arms, then hold **Shift** and click the body.
2. Choose **Object → Join**. (Shortcut: Ctrl+J) The Outliner now shows one Cylinder.
3. Choose **Object → Shade Smooth**. The tube man looks soft and puffy.
4. Rename it with **Edit → Rename Active Item** (Shortcut: F2): `Tube Man`.

- [ ] One object called Tube Man, body and arms together

## Part 2 · Build the rig

### 2A · The body chain

1. Choose **Add → Armature** ![Armature icon](../../assets/blender5.3/svg/icon-add-armature.svg). (Shortcut: Shift+A) One bone appears at the bottom of the body.
2. In the **Armature data** tab ![Armature data tab](../../assets/blender5.3/icon-tab-armature-data.png), open **Viewport Display** and tick **In Front** ![In Front ticked](../../assets/blender5.3/icon-in-front-ticked.png).
3. Choose **Edit Mode** ![Edit Mode icon](../../assets/blender5.3/svg/icon-mode-edit.svg) (Shortcut: Tab). Click the bone's **tail** (the small ball at the top) and set **Tail**:

```panel
Tail:
X | 0 m
Y | 0 m
Z | 1 m
```

4. Choose **Armature → Extrude** (Shortcut: E), press **Z**, type `1`, press **Enter**. Do this **four times** in all. Five bones now stand up the body, from the ground to the top.
   ![Armature menu | The Armature menu in Edit Mode, with Extrude (E) near the top](../../assets/blender5.3/shots/armature-menu-edit-mode.png)

- [ ] Five 1 m bones stand end to end inside the body

### 2B · The arm bones

The arms cross the body 4 m up, right at the joint between the 4th and 5th body bones. Branch the arm bones from that joint so they run through the middle of the arms.

1. Click the **tail of the 4th body bone** (the joint 4 m up). It lights up.
2. Choose **Armature → Extrude** (Shortcut: E), press **X**, type `0.75`, press **Enter**. An arm bone points to your right. This is the tube man's **left** arm: he faces you.
3. Extrude again: **Armature → Extrude**, **X**, `0.75`, **Enter**. His left arm has two bones reaching the hand.
4. Click the **tail of the 4th body bone** again. Extrude with **X** and `-0.75` twice. His right arm, on your left, has two bones.
5. Go back to **Object Mode** ![Object Mode icon](../../assets/blender5.3/svg/icon-object-mode.svg) (Shortcut: Tab).

> **Pick the right one:** Click the joint at 4 m, not the top of the body. If the arm bones start at the very top, the shoulders will bend in the wrong place.

- [ ] Two bones go out each side from the joint 4 m up, inside the arms

### 2C · Name the bones

Every bone gets a name, so you can tell them apart in the Outliner, the Item tab and the dance table. Blender's own names (Bone, Bone.001...) tell you nothing.

1. Click **Armature** in the Outliner and choose **Edit Mode** ![Edit Mode icon](../../assets/blender5.3/svg/icon-mode-edit.svg). (Shortcut: Tab)
2. In the **Armature data** tab ![Armature data tab](../../assets/blender5.3/icon-tab-armature-data.png), open **Viewport Display** and tick **Names**. Every bone now shows its name in the viewport.
   ![Names and In Front | Viewport Display with Names and In Front ticked (Shapes and Bone Colors stay ticked)](../../assets/blender5.3/shots/armature-viewport-display-names-in-front.png)
3. Click the middle of the bottom body bone. Choose **Edit → Rename Active Item** (Shortcut: F2), type `Body1` and press **Enter**. Its name in the viewport changes to Body1.
4. Do the same for the rest:

| Bone | Name |
| --- | --- |
| Body, from the bottom up | `Body1`, `Body2`, `Body3`, `Body4`, `Body5` |
| Arm on your right (+X), shoulder then hand | `Arm1.L`, `Arm2.L` |
| Arm on your left (−X), shoulder then hand | `Arm1.R`, `Arm2.R` |

5. Go back to **Object Mode** ![Object Mode icon](../../assets/blender5.3/svg/icon-object-mode.svg). (Shortcut: Tab)

> **Pick the right one:** **.L** is the tube man's left, not yours. He faces you, so his left arm is the one on your right. Blender uses .L and .R to pair bones, as you'll see in the spider.

- [ ] Nine named bones: Body1 to Body5 up the body, Arm1.L and Arm2.L on your right, Arm1.R and Arm2.R on your left

## Part 3 · Bind the tube man

### 3A · Parent it to the armature

1. **Check you are in Object Mode.** Open the **Mode** menu at the top left of the 3D Viewport. If it says **Edit Mode** ![Edit Mode icon](../../assets/blender5.3/svg/icon-mode-edit.svg) or **Pose Mode** ![Pose Mode icon](../../assets/blender5.3/svg/icon-mode-pose.svg), choose **Object Mode** ![Object Mode icon](../../assets/blender5.3/svg/icon-object-mode.svg) (Shortcut: Tab, from Edit Mode). The **Parent** choice only shows in Object Mode's **Object** menu.
2. Click **Tube Man** in the Outliner, then hold **Ctrl** and click **Armature** in the Outliner, so Armature is the active one (lighter highlight). (In the Outliner use **Ctrl**, not Shift: Shift-click there selects a range and leaves the first object in charge, so the armature ends up *under* it.)
3. Choose **Object → Parent → With Automatic Weights**. (Shortcut: Ctrl+P) Tube Man moves under Armature in the Outliner.

> **What changed:** Tube Man moved under Armature in the Outliner. Each ring of the tube now follows the bone nearest to it.

- [ ] In the Outliner, Tube Man is tucked under Armature

### 3B · Test the rig

Before you animate, check that the tube man follows his bones. A piece that stays behind now is easy to fix; once it's keyframed, it isn't.

1. Click **Armature** in the Outliner and choose **Pose Mode** ![Pose Mode icon](../../assets/blender5.3/svg/icon-mode-pose.svg). (Shortcut: Ctrl+Tab)
2. Choose **View → Viewpoint → Front** (Shortcut: Numpad 1).
3. Click **Body1**. Choose **Pose → Transform → Rotate** (Shortcut: R) and move the mouse. Everything above it bends over with it.
4. Right-click (or press **Esc**) to cancel. He springs back to standing straight.
5. Do the same for **Body2** to **Body5**, then **Arm1.L**, **Arm2.L**, **Arm1.R** and **Arm2.R**. Each part of the tube bends with the bone inside it.
6. If any bone stayed turned, choose **Select → All** (Shortcut: A), then **Pose → Clear Transform → All**. Every bone goes back to where it started.

- [ ] The body and both arms bend with their bones, and spring back when you cancel

@fold Part of the tube stays behind when its bone moves
1. **Check the rings:** a part with no rings can't bend. Body: **Number of Cuts** `9`. Arms: `7` (1C and 1D).
2. **Check the arm bones** start at the joint 4 m up (the tail of **Body4**) and run out along X.
3. **Bind again:** choose **Object Mode** ![Object Mode icon](../../assets/blender5.3/svg/icon-object-mode.svg). Click **Tube Man** in the Outliner, hold **Ctrl** and click **Armature** in the Outliner, then choose **Object → Parent → With Automatic Weights** (Shortcut: Ctrl+P).
4. Test again (steps 1 to 5 above).
@endfold

## Part 4 · Make it dance

### 4A · Keyframe the poses

1. Click the **Armature** and choose **Pose Mode** ![Pose Mode icon](../../assets/blender5.3/svg/icon-mode-pose.svg). (Shortcut: Ctrl+Tab)
2. Choose **Select → All** (Shortcut: A). In the Item tab, hold **Alt** and change Rotation **Mode** to **XYZ Euler**, so every bone uses X, Y, Z.
3. **Start every bone at zero.** With all the bones still selected, choose **Pose → Clear Transform → All**. This undoes any turning or moving you did by hand, such as in the rig test. Click any bone: in the Item tab, **Location** and **Rotation** all read `0`, and **Scale** reads `1`.
4. **Frame 1:** type `1` in the Timeline frame box. Every bone is already at 0°, so just choose **Select → All** (Shortcut: A), then **Pose → Animation → Insert Keyframe** (Shortcut: I). Diamonds appear at frame 1.
5. **Frame 8:** type `8` in the Timeline frame box.
6. Select **Body1** to **Body5** (click Body1, Shift-click the others), and set **Rotation Y** and **Rotation X** with **Alt+Enter**:

```panel
Frame 8 (Body1 to Body5):
Rotation X | 4°
Rotation Y | 12°
```

7. Select **Arm1.L** and **Arm2.L**, set **Rotation Y** with **Alt+Enter**. Then **Arm1.R** and **Arm2.R**:

```panel
Frame 8 (arms):
Arm1.L, Arm2.L Y | 20°
Arm1.R, Arm2.R Y | -40°
```

8. Choose **Select → All** (Shortcut: A), then **Pose → Animation → Insert Keyframe** (Shortcut: I). Diamonds appear in the Timeline at frame 8.
9. Do steps 5 to 8 again for frames **16**, **24** and **32**. Click a bar to open its numbers. (They're also in **the dance** table on the first page.)

@fold+ Frames 16 and 24
**Frame 16:** type `16` in the frame box. Body bones, then arms, with **Alt+Enter**, then **Select → All** and **Pose → Animation → Insert Keyframe**.

```panel
Frame 16 (Body1 to Body5):
Rotation X | -6°
Rotation Y | -10°
```

```panel
Frame 16 (arms):
Arm1.L, Arm2.L Y | -40°
Arm1.R, Arm2.R Y | 30°
```

**Frame 24:** type `24` in the frame box. Body bones, then arms, with **Alt+Enter**, then **Select → All** and **Pose → Animation → Insert Keyframe**.

```panel
Frame 24 (Body1 to Body5):
Rotation X | 8°
Rotation Y | 6°
```

```panel
Frame 24 (arms):
Arm1.L, Arm2.L Y | 35°
Arm1.R, Arm2.R Y | -20°
```
@endfold

@fold Frame 32
**Frame 32:** type `32` in the frame box. Body bones, then arms, with **Alt+Enter**, then **Select → All** and **Pose → Animation → Insert Keyframe**.

```panel
Frame 32 (Body1 to Body5):
Rotation X | 0°
Rotation Y | 0°
```

```panel
Frame 32 (arms):
Arm1.L, Arm2.L Y | 0°
Arm1.R, Arm2.R Y | 0°
```

> Frame 32 is all 0°, the same as frame 1, so the dance loops.
@endfold

- [ ] Five sets of diamonds in the Timeline at frames 1, 8, 16, 24 and 32
- [ ] Click any bone: Rotation Z reads 0°, and the Arm bones' Rotation X reads 0° too

### 4B · Loop and play

1. In the Timeline, set **End** to `31`.
2. Click **Play** ![Play icon](../../assets/blender5.3/svg/icon-play.svg). (Shortcut: Space) The tube man flops one way, bends back, and flails his arms, over and over.
3. **Watch it without the bones:** click the eye ![Eye icon](../../assets/blender5.3/icon-hide-in-viewport.png) next to **Armature** in the Outliner (a plain click, not Ctrl). The bones disappear and you see just the tube man. He keeps moving: hiding the bones doesn't stop the animation, and bones never show in a render anyway.
4. Save with **File → Save** (Shortcut: Ctrl+S). It saves over tubeman_yourname, the file you named at the start.

- [ ] He dances in a loop without a jump
- [ ] With the Armature hidden, you see only the tube man, still moving
- [ ] The file is saved

## Extra · Finished early?

Optional.

### Keep dancing

The dance you keyed only runs from frame 1 to 32. To keep it going for 96 frames (4 seconds), copy it forward in the Dope Sheet.

1. **Show the bones again:** the bones are hidden from the end of the lesson. Click the eye ![Eye icon](../../assets/blender5.3/icon-hide-in-viewport.png) next to **Armature** in the Outliner, so the bones come back. You can't click or pose a hidden armature. Go to **Object Mode** ![Object Mode icon](../../assets/blender5.3/svg/icon-object-mode.svg) and click **Armature** in the Outliner. In the Timeline, set **End** to `96`. Click **Play** ![Play icon](../../assets/blender5.3/svg/icon-play.svg): it dances until frame 32, then stops still. Stop it.
2. Choose **Pose Mode** ![Pose Mode icon](../../assets/blender5.3/svg/icon-mode-pose.svg) (Shortcut: Ctrl+Tab). With the mouse over the 3D Viewport, choose **Select → All** (Shortcut: A). Every bone turns blue. The Dope Sheet only shows keys for selected bones, so this makes the diamonds appear.
3. **Open the Dope Sheet.** The Timeline along the bottom becomes the Dope Sheet, which shows every key as a diamond, one row per bone:
   - **Make the bottom area taller first.** Hover over the line between the 3D Viewport and the Timeline until the pointer turns into a double arrow, then drag it up about a third of the screen. There's now room for a row per bone.
   - **Find the Editor Type button.** It's the very first button at the **far left of the Timeline's header** (the strip with **View**, **Marker**, **Playback** and the play buttons). It shows a small clock with a tiny down arrow beside it: ![Editor Type button: a small clock with a down arrow](../../assets/blender5.3/icon-editor-type-timeline.png)
   - **Click it.** A big menu opens above it, with columns headed **General**, **Animation**, **Scripting** and **Data**. **Timeline** is highlighted in blue under Animation, because that's the editor you're in now.
   - Under **Animation**, click **Dope Sheet** ![Dope Sheet icon: diamonds](../../assets/blender5.3/icon-editor-dope-sheet.png), the first item, just above Timeline. The header changes: after the diamond button there's a **Dope Sheet** ![Dope Sheet icon: diamonds](../../assets/blender5.3/icon-editor-dope-sheet.png) menu, then **View**, **Select**, **Marker**, **Channel** and **Key**, and **Playback** moves down to its own strip. A row of diamonds shows one diamond for each frame you keyed.
   - **Can't see the diamonds?** The bones must still be selected in **Pose Mode** ![Pose Mode icon](../../assets/blender5.3/svg/icon-mode-pose.svg) in the 3D Viewport (step above). Hover over the Dope Sheet and choose **View → Frame All** (Shortcut: Home) to bring them into view.
   ![Editor Type menu | The Editor Type menu opened from the Timeline: columns General, Animation (Dope Sheet, Timeline, Graph Editor, Drivers, Nonlinear Animation), Scripting and Data. Timeline is highlighted; Dope Sheet is just above it](../../assets/blender5.3/shots/editor-type-menu-timeline.png)
   ![Dope Sheet open | The Dope Sheet open at the bottom: its header shows the diamond Editor Type button, a Dope Sheet menu, then View, Select, Marker, Channel, Key. A row of diamonds sits at frames 1, 7, 13, 19 and 25](../../assets/blender5.3/shots/dope-sheet-open-piranha-keys.png)
4. With the mouse over the Dope Sheet, use the Dope Sheet's own **Select → All** (Shortcut: A), not the 3D Viewport's. Every diamond turns orange.
5. **Copy forward:** choose **Key → Duplicate** (Shortcut: Shift+D). Move the mouse a little to the right, so you can see the copies slide, then type `31` and press **Enter**. A copy now sits from frame 32 to 63, and it is still selected. (31 is the length of one loop: frame 32 is the same pose as frame 1.)
6. Do **Key → Duplicate**, move the mouse a little, type `31`, **Enter** 2 more times. The diamonds now run to frame 125.

```panel
Copy forward:
Copy 1 | Shift+D · move the mouse · 31 · Enter
Copy 2 | Shift+D · move the mouse · 31 · Enter
Copy 3 | Shift+D · move the mouse · 31 · Enter
```

7. Click **Play** ![Play icon](../../assets/blender5.3/svg/icon-play.svg): it dances for all 96 frames without stopping. Keys past frame 96 never play, so leave them.
8. **Get the Timeline back:** click the **Editor Type** ![Editor Type button: a small clock with a down arrow](../../assets/blender5.3/icon-editor-type-timeline.png) button again (far left of the header, now showing the Dope Sheet's diamond icon ![Dope Sheet icon: diamonds](../../assets/blender5.3/icon-editor-dope-sheet.png)), and under **Animation** choose **Timeline** ![Timeline icon](../../assets/blender5.3/icon-editor-timeline.png). The frame numbers and **Play** ![Play icon](../../assets/blender5.3/svg/icon-play.svg) button come back. Drag the line back down if you like.

- [ ] The diamonds in the Dope Sheet run to frame 125
- [ ] It dances for all 96 frames without stopping

### Eyes

Two small black spheres for eyes near the top, fixed to the **Body5** bone so they flop with his head.

1. **Show the bones again:** the bones are hidden from the end of the lesson. Click the eye ![Eye icon](../../assets/blender5.3/icon-hide-in-viewport.png) next to **Armature** in the Outliner, so the bones come back. You can't click or pose a hidden armature. **Timeline back?** If the bottom area still shows the Dope Sheet (the diamond button ![Dope Sheet icon: diamonds](../../assets/blender5.3/icon-editor-dope-sheet.png) at its far left), click that button and under **Animation** choose **Timeline** ![Timeline icon](../../assets/blender5.3/icon-editor-timeline.png), so you have the frame box and **Play** ![Play icon](../../assets/blender5.3/svg/icon-play.svg). **Start in Object Mode** ![Object Mode icon](../../assets/blender5.3/svg/icon-object-mode.svg) at frame `1`.
2. **Left eye:** choose **Add → Mesh** ![Mesh icon](../../assets/blender5.3/svg/icon-add-mesh.svg) **→ UV Sphere** ![UV Sphere icon](../../assets/blender5.3/svg/icon-mesh-uv-sphere.svg). (Shortcut: Shift+A)
3. In the Item tab ![Item tab](../../assets/blender5.3/icon-sidebar-item-tab-flat.png), set **Dimensions** first, then **Location**. The big sphere shrinks to a small ball at the bottom of the tube, then jumps up to the front near the top, half sticking out. (Shrink it first: while it's big you can't see where it lands.)

```panel
Dimensions:
X | 0.12 m
Y | 0.12 m
Z | 0.12 m
```

```panel
Location:
X | 0.12 m
Y | -0.28 m
Z | 4.6 m
```

4. Choose **Object → Shade Smooth**, and rename it with **Edit → Rename Active Item** (Shortcut: F2): `Eye.L`. He faces you (−Y), so his left is +X, on your right.
5. **Colour:** in the **Material** tab ![Material tab](../../assets/blender5.3/icon-tab-material.png), click **New**. Click the **Base Color** box, choose **Hex**, type `000000` (black) and press **Enter**. Name the material `Eye`.
6. **Right eye:** add another **UV Sphere** ![UV Sphere icon](../../assets/blender5.3/svg/icon-mesh-uv-sphere.svg). Set its **Dimensions** first, then the **Location** with **X** negative:

```panel
Dimensions:
X | 0.12 m
Y | 0.12 m
Z | 0.12 m
```

```panel
Location:
X | -0.12 m
Y | -0.28 m
Z | 4.6 m
```

7. **Object → Shade Smooth**, rename it `Eye.R`, and in the **Material** tab pick **Eye** from the material list (the sphere icon beside **New**).
8. **Watch first:** click **Play** ![Play icon](../../assets/blender5.3/svg/icon-play.svg). He dances, but the eyes stay where they are, floating in the air while his head flops away from them. They aren't joined to anything yet. Click **Play** ![Play icon](../../assets/blender5.3/svg/icon-play.svg) again to stop, and type `1` in the frame box.

- [ ] When it plays, the eyes stay still while his head flops away from them

**Fix the eyes to the Body5 bone**

> **Frame 1 first:** check the frame box says `1` before you fix the eyes. At frame 1 every bone is at 0° and he is standing straight, which is where you placed the eyes. Fixed at any other frame, they join a turned **Body5** and sit crooked from then on.

9. **Left eye first:** in **Object Mode** ![Object Mode icon](../../assets/blender5.3/svg/icon-object-mode.svg), click **Eye.L** in the Outliner, so only it is outlined in orange.
10. Click the **Object Constraints** tab ![Object Constraints tab](../../assets/blender5.3/icon-tab-constraints.png) in the Properties editor (the column of tabs on the right side, just below the **Physics** tab). It shows an **Add Object Constraint** button and nothing else.
11. Click **Add Object Constraint** and, in the **Relationship** column, choose **Child Of**. A **Child Of** panel appears with an empty **Target** box. The eye doesn't move yet.
12. Click the **Target** box and choose **Armature**. A new **Bone** box appears under it.
13. Click the **Bone** box and choose **Body5** (the top bone).
14. **Look at the eye.** If it jumped away from the head, click **Set Inverse** in the Child Of panel: it pops back to where you placed it. If it didn't move, leave it.

| Child Of | Value |
| --- | --- |
| Target | Armature |
| Bone | Body5 |

All the other Child Of settings stay at their defaults.

15. **Right eye:** click **Eye.R** in the Outliner and do steps 10 to 14 again, with the same **Target** and **Bone**.
16. Click **Play** ![Play icon](../../assets/blender5.3/svg/icon-play.svg). The eyes flop along with his head. Click **Play** ![Play icon](../../assets/blender5.3/svg/icon-play.svg) again to stop.

> **Pick the right one:** in the **Add Object Constraint** list, **Child Of** is in the **Relationship** column, next to **Copy Location** and **Follow Path**. Don't use **Copy Location**: the eye would jump to the bone and stop turning with it. Check the panel title says **Child Of** and has a **Set Inverse** button.

- [ ] Each eye shows a **Child Of** panel with **Target** Armature and **Bone** Body5
- [ ] The eyes stay on the head as it plays

### Colour

1. In **Object Mode** ![Object Mode icon](../../assets/blender5.3/svg/icon-object-mode.svg), click **Tube Man** in the Outliner, so only he is outlined in orange.
2. In the **Material** tab ![Material tab](../../assets/blender5.3/icon-tab-material.png), click **New**. Double-click the name and type `Tube`.
3. Click the **Base Color** box, choose **Hex**, type `FF6A00` (bright orange) and press **Enter**. Or pick any colour you like: car lots often use red `E02020` or yellow `FFD400`.
4. Click **Material Preview** ![Material Preview icon](../../assets/blender5.3/icon-shading-material-preview.png), the third shading sphere at the top right of the 3D Viewport, to see it.

- [ ] In Material Preview the tube man is bright orange (or your colour), with black eyes

### More flop

Add frames in between with bigger angles: a real tube man is wild. Key them the same way as 4A.

## Troubleshooting

| Problem | Fix |
| --- | --- |
| The tube bends like a stiff stick | It needs rings: Edit Mode, **Loop Cut** ![Loop Cut tool: a cube with a green ring line up its middle](../../assets/blender5.3/icon-tool-loop-cut.png), **Number of Cuts** `9`. |
| The arms don't bend | They need rings too (Number of Cuts `7`), and their own bones. |
| An arm moves with the wrong side | **.L** is the tube man's left: Arm1.L and Arm2.L are on your right, at X 0.75 and 1.5. Check which bones you selected and their names. |
| The shoulders bend in a strange place | The arm bones must start at the joint 4 m up (tail of **Body4**). |
| Parent → With Automatic Weights is missing | Click Tube Man first, then Ctrl-click the Armature in the Outliner. |
| A bone leans the wrong way, or twists on an axis the table doesn't use | It was turned by hand. **Select → All** (Shortcut: A), **Pose → Clear Transform → All**, then key the poses again from the table. |
| Only one bone moved | Use **Alt+Enter** after typing a rotation. |
| The dance jumps at the end | **End** must be `31`, one less than the last keyframe (32). |
| With End at 96, he stops after frame 32 | The dance keys only go to 32. Copy them forward in the Dope Sheet (**Extra · Keep dancing**, steps 2 to 6). |
| You can't click the Armature, or Pose Mode won't come on | The Armature is hidden (you hid it to watch the tube man). Click the eye ![Eye icon](../../assets/blender5.3/icon-hide-in-viewport.png) next to **Armature** in the Outliner. |
| The eyes are crooked or in the wrong place when it plays | They were fixed at a frame other than 1, or **Set Inverse** was missed. Type `1` in the frame box, click each eye, and in its **Child Of** panel click **Set Inverse**. |
| An eye jumps far away when you pick the Bone | Normal. Click **Set Inverse** in the Child Of panel and it pops back. |

Blender interface icons: © Blender Foundation and contributors, [CC BY-SA 4.0](https://creativecommons.org/licenses/by-sa/4.0/).
