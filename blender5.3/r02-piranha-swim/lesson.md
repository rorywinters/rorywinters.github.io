---
title: A Swimming Piranha
program: Blender 5.3
foldintro: yes
status: approved
blurb: Import a ready-made low-poly piranha, give it a backbone of five bones from nose to tail, then keyframe a side-to-side wave that travels down its body so it swims in a loop. About 40 minutes.
---
A fish swims by sending a wave down its body: the head barely moves, and each part further back swings a little more, ending in a big flick of the tail. In this lesson you rig a piranha with a backbone of five bones and keyframe that wave. It builds on the tube man's bone chain, with the chain lying flat instead of standing up. These steps are for Blender 5.3.

**The Blender 5.3 series:** [Interface 0 · Make an H Two Different Ways](../s01-sidebar-search-outliner/) · [Interface 1 · Create a Snowman: the Move, Scale and Transform Tools](../b01-snowman/) · [Rigging 0 · A Swaying Candle Flame](../r00-candle-flame/) · [Rigging 1 · An Inflatable Tube Man](../r01-tube-man/) · Rigging 2 · A Swimming Piranha (this lesson) · [Rigging 3 · A Walking Spider](../r03-spider-walk/) · [Rigging 4 · Spider Control Circles](../r04-spider-control-circles/) · [Rigging 5 · Linked Legs: the Spider Walks in a Straight Line](../r05-spider-linked-legs-walk/) · [Interface and Modelling 0 · The New Quad Sphere](../s02-quad-sphere/) · [Interface and Modelling 1 · Exact Sizes in Edit Mode and Snapping to Origins](../s03-edit-dimensions-snap-origin/) · [Interface and Modelling 2 · Round Windows with Built-in Loop Tools](../s04-round-window-looptools/) · [Interface and Modelling 3 · Sticky Notes for Your Nodes: the Comment Node](../s11-comment-node-notes/) · [Effects and Editing 0 · Glow with Scene Effects: Bloom and Vignette](../s05-bloom-vignette-effects/) · [Effects and Editing 1 · A Film Look: Grain, Chromatic Aberration and Effect Order](../s06-film-look-effect-order/) · [Effects and Editing 2 · Make Your Own Scene Effect](../s20-make-your-own-scene-effect/) · [Effects and Editing 3 · Ripple Editing in the Video Sequencer](../s07-ripple-editing/) · [Grease Pencil Drawing 0 · Grease Pencil: Fix Lines Without Leaving Draw Mode](../s15-grease-pencil-edit-while-drawing/) · [Grease Pencil Drawing 1 · Grease Pencil: The Carver Cookie Cutter](../s16-grease-pencil-carver/) · [Grease Pencil Drawing 2 · Grease Pencil: Fill Many Spaces and Gradient Colours](../s17-grease-pencil-multi-fill-gradient/) · [Cameras, Light and Shading 0 · Clay Renders with Ray-Traced Shadows in Solid Mode](../s12-clay-shadows-solid-mode/) · [Cameras, Light and Shading 1 · A Sunset with the Sky Texture Sun](../s13-sunset-sky-sun-disc/) · [Cameras, Light and Shading 2 · Real-Time Cycles with the DLSS Denoiser](../s14-realtime-cycles-dlss/) · [Cameras, Light and Shading 3 · Fisheye and 360° Shots in EEVEE](../s08-eevee-fisheye-360/) · [Cameras, Light and Shading 4 · A Rainbow Prism with Glass Dispersion](../s09-glass-dispersion-rainbow/) · [Cameras, Light and Shading 5 · Frosted, Streaky Glass with Anisotropy](../s18-frosted-streaky-glass/) · [Cameras, Light and Shading 6 · Cartoon Shading with Material Lighting Nodes](../s10-toon-shading-light-nodes/) · [Animation 0 · Copy Animation from One Object to Another](../s19-copy-world-space-animation/) · [Animation 1 · Fix a Flipping Spin by Converting Rotation Modes](../s21-convert-rotation-modes/) · [Animation 2 · Spell Book 1 (Simple): Open the Cover and Light the Words](../s23-spell-book-open-glow/) · [Animation 3 · Spell Book 2 (Intermediate): Writing That Lights Up Letter by Letter](../s24-spell-book-write-on/) · [Animation 4 · Spell Book 3 (Expert): One Magic Dial, Drivers and a Rising Rune Circle](../s25-spell-book-magic-drivers/) · [Simulation and Geometry Nodes 0 · Waving Canadian Flag](../b02-waving-canadian-flag/)

![Finished piranha | The piranha you will rig: a deep grey body with a top fin, a bottom fin and a forked tail](piranha-preview.png)

### About this lesson

- **Learning objective:** We are learning to rig a model along its length and animate a travelling wave so it looks like it is swimming.
- **Prior knowledge:** [Rigging Lesson 1 · An Inflatable Tube Man](../r01-tube-man/) (bone chains, Extrude, parent With Automatic Weights, Pose Mode keyframes)
- **File you need:** [piranha.obj](piranha.obj), a plain low-poly piranha with no bones. Click it to download. It is free to use (CC0).
- **Time:** about 40 minutes

### Success criteria

- I can import a model with **File → Import**.
- I can lay a chain of bones along a model from head to tail.
- I can keyframe a wave that gets bigger towards the tail and loops smoothly.

### Key vocabulary

| Word | Meaning |
| --- | --- |
| **Import** | Bring a model made somewhere else into your Blender file. |
| **OBJ** | A common 3D model file type (.obj) that almost every 3D program can open. |
| **Spine** | A chain of bones running along the length of a model, like a backbone. |
| **Travelling wave** | A bend that moves along the body from front to back, a little later in each bone. |
| **Amplitude** | How far something swings. The tail has the biggest amplitude. |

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
| **File → Import** | Top menu bar, far left |
| **Mode** menu | 3D Viewport header, far left: ![Object Mode icon](../../assets/blender5.3/svg/icon-object-mode.svg) Object, ![Edit Mode icon](../../assets/blender5.3/svg/icon-mode-edit.svg) Edit, ![Pose Mode icon: a little figure](../../assets/blender5.3/svg/icon-mode-pose.svg) Pose |
| **Item** tab | Sidebar on the right of the 3D Viewport (**View → Sidebar**, Shortcut: N) |
| **Armature data** tab ![Armature data tab](../../assets/blender5.3/icon-tab-armature-data.png) | Properties editor, when the armature is selected |
| **Timeline** | Along the bottom, with ![Play icon](../../assets/blender5.3/svg/icon-play.svg) Play |

### The piranha and its bones

| Part | Where | Size |
| --- | --- | --- |
| Piranha (imported) | Nose at Y −1, tail tip at Y 1, centred on Z 0 | 2 m long |
| Head (bone 1) | Head 0 · −1 · 0, Tail 0 · −0.6 · 0 | 0.4 m |
| Body1, Body2, Body3, Tail | Each extruded 0.4 m along Y | 0.4 m each, ending at Y 1 |

### The swim

Every value is **Rotation Z**. Head is the bone at the nose, Tail is the bone in the tail.

| Frame | Head | Body1 | Body2 | Body3 | Tail |
| --- | --- | --- | --- | --- | --- |
| 1 | 0° | -3° | -7° | 0° | 19° |
| 7 | 2° | 2° | -4° | -14° | -11° |
| 13 | 0° | 3° | 7° | 0° | -19° |
| 19 | -2° | -2° | 4° | 14° | 11° |
| 25 | 0° | -3° | -7° | 0° | 19° |

**Quick notes:** the piranha lies along the Y axis, nose towards the front view. Five 0.4 m bones run through the middle of it from nose to tail. Each bone swings a little later and a little further than the one in front of it, so the bend travels backwards. Frame 25 matches frame 1, so with **End** at 24 the swim loops.

```brief
Part 1 · The piranha
1A · New file | Blender menu → Splash Screen → General · delete Cube · File → Save As piranha_yourname
1B · Import | File → Import → Wavefront (.obj) · piranha.obj
Part 2 · The spine
2A · First bone | Add → Armature · In Front · Edit Mode · Head 0 · −1 · 0 · Tail 0 · −0.6 · 0
2B · Chain | Select the tail · Armature → Extrude Y 0.4 ×4
2C · Names | Edit Mode · tick Names · Edit → Rename Active Item (F2) · Head, Body1, Body2, Body3, Tail
Part 3 · Bind
3A · Parent | Object Mode · Piranha, then Ctrl-click Armature in the Outliner · Object → Parent → With Automatic Weights
3B · Test | Pose Mode · Top view · rotate each bone (R) · fish follows · cancel
Part 4 · Swim
4A · Poses | Pose Mode · Rotation Z from the swim table · Pose → Animation → Insert Keyframe
4B · Loop | End 24 · Play · eye next to Armature hides the bones
Extra · Finished early? (optional)
Swim forward | End 96 · Pose Mode · Select → All · Dope Sheet · Select → All · Key → Duplicate 24 (3 times) · then Location Y 0 → −4
Add eyes | 2 UV Spheres · Dim 0.1 first · then Loc ±0.12 · −0.75 · 0.08 · Shade Smooth · Eye.L, Eye.R
Colour | Eye 000000 on both eyes · Piranha Body A0A4A8 · second slot Belly E04010 · Edit Mode · Face · Right view · X-Ray · box the belly · Assign
Fix eyes | frame 1 · click Eye.L · Object Constraints tab · Add Object Constraint → Child Of · Target Armature · Bone Head · Set Inverse if it jumped · same for Eye.R
Compare | open a ready-rigged piranha
```

## Part 1 · Bring in the piranha

### 1A · Start a new file

1. Double-click the **Blender 5.3** shortcut ![Blender 5.3 desktop shortcut](../../assets/blender5.3/icon-desktop-shortcut.png). On the splash screen, under **New File**, click **General**.
2. Click the cube and choose **Object → Delete** ![Delete icon](../../assets/blender5.3/icon-delete-x.png). (Shortcut: X)
3. **Save and name it now, before you build anything.** Choose **File → Save As** (Shortcut: Shift+Ctrl+S). In the file window, open your folder, type `piranha_yourname` in the name box at the bottom and click **Save As**. The title bar at the top of Blender now shows piranha_yourname.

> **Good habit:** name and save your file first, then press **File → Save** (Shortcut: Ctrl+S) every few minutes. If Blender crashes, you lose minutes, not the whole lesson.

- [ ] The title bar shows piranha_yourname

### 1B · Import the piranha

1. Download [piranha.obj](piranha.obj) and save it in your folder.
2. Choose **File → Import → Wavefront (.obj)**.
3. Find **piranha.obj**, click it, and click **Import Wavefront OBJ**. Leave the settings as they are.
4. A grey piranha appears in the middle of the grid. Its nose points to the front (−Y) and its forked tail to the back.
5. Choose **View → Viewpoint → Right** (Shortcut: Numpad 3) to see the whole fish side-on, with its top fin up.

> **Pick the right one:** If the fish is standing on its nose or lying on its back, undo with **Edit → Undo** ![Undo icon: a curved arrow pointing back](../../assets/blender5.3/svg/icon-edit-undo.svg) (Shortcut: Ctrl+Z) and import again with the settings left at their defaults (**Forward −Z**, **Up Y**).

- [ ] A grey piranha lies along the Y axis, top fin up, tail at the back
- [ ] The Outliner shows one object called Piranha

## Part 2 · Build the spine

### 2A · The first bone

1. Choose **Add → Armature** ![Armature icon](../../assets/blender5.3/svg/icon-add-armature.svg). (Shortcut: Shift+A) One bone stands straight up from the middle of the fish.
2. In the **Armature data** tab ![Armature data tab](../../assets/blender5.3/icon-tab-armature-data.png), open **Viewport Display** and tick **In Front** ![In Front ticked](../../assets/blender5.3/icon-in-front-ticked.png), so you can see the bone through the fish.
3. Choose **Edit Mode** ![Edit Mode icon](../../assets/blender5.3/svg/icon-mode-edit.svg). (Shortcut: Tab) Choose **Select → All** (Shortcut: A) so the whole bone is selected.
4. Open the Sidebar with **View → Sidebar** (Shortcut: N). It slides out on the right side of the 3D Viewport. Click its **Item** tab ![Item tab](../../assets/blender5.3/icon-sidebar-item-tab-flat.png), then set **Head** and **Tail**. The bone now lies flat inside the fish's head, pointing towards the tail.

```panel
Head:
X | 0 m
Y | -1 m
Z | 0 m
```

```panel
Tail:
X | 0 m
Y | -0.6 m
Z | 0 m
```

> **Watch Tail Z:** a new bone's **Tail Z** starts at `1`, so it is easy to leave it there. Change it to `0`. If the bone still sticks up out of the fish, Tail Z is still 1. When it is right, **Length** in the same panel says **0.4 m**.

![Done wrong | Done wrong: Tail Z left at 1, so the first bone sticks up out of the fish's head (Length 1.077 m)](../../assets/blender5.3/shots/piranha-first-bone-tail-z-still-1.png)

- [ ] One short bone lies flat inside the head, pointing back

### 2B · The rest of the spine

1. Click the bone's **tail** (the small ball at the back end). Only the ball lights up.
2. Choose **Armature → Extrude** (Shortcut: E), press **Y**, type `0.4`, press **Enter**. A second bone grows towards the tail.
   ![Armature menu | The Armature menu in Edit Mode, with Extrude (E) near the top](../../assets/blender5.3/shots/armature-menu-edit-mode.png)
3. Do this **four times** in all. Five bones now run end to end through the fish, the last one ending at the tip of the tail.
   ![Five-bone spine | Five bones end to end through the middle of the piranha, from the nose to the tip of the tail](../../assets/blender5.3/shots/piranha-five-bone-spine.png)
4. Go back to **Object Mode** ![Object Mode icon](../../assets/blender5.3/svg/icon-object-mode.svg). (Shortcut: Tab)

> **Pick the right one:** Type `0.4`, not `-0.4`. The bones must grow towards the tail (+Y). If a bone grows out of the nose, undo and try again.

- [ ] Five bones run from the nose to the tail tip, through the middle of the fish

### 2C · Name the bones

Every bone gets a name, so you can tell them apart in the Outliner, the Item tab and the swim table. Blender's own names (Bone, Bone.001, Bone.002...) tell you nothing.

1. Click **Armature** in the Outliner and choose **Edit Mode** ![Edit Mode icon](../../assets/blender5.3/svg/icon-mode-edit.svg). (Shortcut: Tab)
2. In the **Armature data** tab ![Armature data tab](../../assets/blender5.3/icon-tab-armature-data.png), open **Viewport Display** and tick **Names**. Every bone now shows its name in the viewport: Bone, Bone.001 and so on.
   ![Names and In Front | Viewport Display with Names and In Front ticked (Shapes and Bone Colors stay ticked)](../../assets/blender5.3/shots/armature-viewport-display-names-in-front.png)
3. Click the middle of the first bone, at the nose. Choose **Edit → Rename Active Item** (Shortcut: F2), type `Head` and press **Enter**. Its name in the viewport changes to Head.
4. Do the same for the other four, from the nose back to the tail:

| Bone, from the nose back | Name |
| --- | --- |
| 1st (in the head) | `Head` |
| 2nd | `Body1` |
| 3rd | `Body2` |
| 4th | `Body3` |
| 5th (in the tail) | `Tail` |

5. Go back to **Object Mode** ![Object Mode icon](../../assets/blender5.3/svg/icon-object-mode.svg). (Shortcut: Tab)

- [ ] The five bones show the names Head, Body1, Body2, Body3 and Tail, nose to tail
- [ ] In the Outliner, open Armature: the same five names are listed

## Part 3 · Bind the piranha

### 3A · Parent it to the armature

1. **Check you are in Object Mode.** Open the **Mode** menu at the top left of the 3D Viewport. If it says **Edit Mode** ![Edit Mode icon](../../assets/blender5.3/svg/icon-mode-edit.svg) or **Pose Mode** ![Pose Mode icon](../../assets/blender5.3/svg/icon-mode-pose.svg), choose **Object Mode** ![Object Mode icon](../../assets/blender5.3/svg/icon-object-mode.svg) (Shortcut: Tab, from Edit Mode). The **Parent** choice only shows in Object Mode's **Object** menu.
2. Click **Piranha** in the Outliner, then hold **Ctrl** and click **Armature** in the Outliner, so Armature is the active one (lighter highlight). (In the Outliner use **Ctrl**, not Shift: Shift-click there selects a range and leaves the first object in charge, so the armature ends up *under* it.)
3. Choose **Object → Parent → With Automatic Weights**. (Shortcut: Ctrl+P) Piranha moves under Armature in the Outliner.

> **What changed:** Piranha moved under Armature in the Outliner. Each slice of the fish now follows the bone nearest to it.

- [ ] In the Outliner, Piranha is tucked under Armature

### 3B · Test the rig

Before you animate, check that the fish follows its bones. A piece that stays behind now is easy to fix; once it's keyframed, it isn't.

1. Click **Armature** in the Outliner and choose **Pose Mode** ![Pose Mode icon](../../assets/blender5.3/svg/icon-mode-pose.svg). (Shortcut: Ctrl+Tab)
2. Choose **View → Viewpoint → Top** (Shortcut: Numpad 7), so you look down on the fish.
3. Click **Tail** (the bone in the tail). Choose **Pose → Transform → Rotate** (Shortcut: R) and move the mouse. The tail swings from side to side with the bone.
4. Right-click (or press **Esc**) to cancel. The tail springs back to where it was.
5. Do the same for **Body3**, **Body2**, **Body1** and **Head**. Each slice of the fish bends with the bone inside it, and the bones in front of it stay still.
6. If any bone stayed turned, choose **Select → All** (Shortcut: A), then **Pose → Clear Transform → All**. Every bone goes back to where it started.

- [ ] Each part of the fish swings with the bone inside it, and springs back when you cancel

@fold Part of the fish stays behind when its bone moves
1. **Check the numbers:** choose **Object Mode** ![Object Mode icon](../../assets/blender5.3/svg/icon-object-mode.svg), click **Armature**, choose **Edit Mode** ![Edit Mode icon](../../assets/blender5.3/svg/icon-mode-edit.svg) (Shortcut: Tab) and click **Head**. In the Item tab, check **Head** `0 · -1 · 0` and **Tail** `0 · -0.6 · 0`, with **Tail Z** `0`. All five bones should run through the middle of the fish (see the 📷 picture in 2B).
2. **Bind again:** choose **Object Mode** ![Object Mode icon](../../assets/blender5.3/svg/icon-object-mode.svg). Click **Piranha** in the Outliner, hold **Ctrl** and click **Armature** in the Outliner, then choose **Object → Parent → With Automatic Weights** (Shortcut: Ctrl+P).
3. Test again (steps 1 to 5 above).
@endfold

## Part 4 · Make it swim

### 4A · Keyframe the swim

1. Click the **Armature** and choose **Pose Mode** ![Pose Mode icon](../../assets/blender5.3/svg/icon-mode-pose.svg). (Shortcut: Ctrl+Tab)
2. Choose **View → Viewpoint → Top** (Shortcut: Numpad 7). Looking down on the fish makes the side-to-side swing easy to see.
3. Choose **Select → All** (Shortcut: A). In the Item tab, hold **Alt** and change Rotation **Mode** to **XYZ Euler**, so every bone uses X, Y, Z.
4. **Start every bone at zero.** With all the bones still selected, choose **Pose → Clear Transform → All**. This undoes any turning or moving you did by hand, such as in the rig test. Click any bone: in the Item tab, **Location** and **Rotation** all read `0`, and **Scale** reads `1`.
5. **Frame 1:** type `1` in the Timeline frame box.
6. Click **Head** and set **Rotation Z**. Then click **Body1** and set its Rotation Z, and so on through **Body2** and **Body3** to **Tail**:

```panel
Frame 1 · Rotation Z:
Head | 0°
Body1 | -3°
Body2 | -7°
Body3 | 0°
Tail | 19°
```

7. Choose **Select → All** (Shortcut: A), then **Pose → Animation → Insert Keyframe** (Shortcut: I). Diamonds appear in the Timeline at frame 1.
8. Do steps 5 to 7 again for frames **7**, **13**, **19** and **25**. Click a bar to open its numbers. (They're also in **the swim** table on the first page.)

@fold+ Frames 7 and 13
**Frame 7:** type `7` in the frame box, set each bone's **Rotation Z**, then **Select → All** and **Pose → Animation → Insert Keyframe**.

```panel
Frame 7 · Rotation Z:
Head | 2°
Body1 | 2°
Body2 | -4°
Body3 | -14°
Tail | -11°
```

**Frame 13:** type `13` in the frame box, set each bone's **Rotation Z**, then **Select → All** and **Pose → Animation → Insert Keyframe**.

```panel
Frame 13 · Rotation Z:
Head | 0°
Body1 | 3°
Body2 | 7°
Body3 | 0°
Tail | -19°
```
@endfold

@fold Frames 19 and 25
**Frame 19:** type `19` in the frame box, set each bone's **Rotation Z**, then **Select → All** and **Pose → Animation → Insert Keyframe**.

```panel
Frame 19 · Rotation Z:
Head | -2°
Body1 | -2°
Body2 | 4°
Body3 | 14°
Tail | 11°
```

**Frame 25:** type `25` in the frame box, set each bone's **Rotation Z**, then **Select → All** and **Pose → Animation → Insert Keyframe**.

```panel
Frame 25 · Rotation Z:
Head | 0°
Body1 | -3°
Body2 | -7°
Body3 | 0°
Tail | 19°
```

> Frame 25 is the same as frame 1, so the swim loops.
@endfold

> **Pick the right one:** Seen from the top, the body should curve sideways like an S. If it bends up and down instead, you're using the wrong box: undo, and check you typed into **Rotation Z**.

- [ ] Five sets of diamonds in the Timeline at frames 1, 7, 13, 19 and 25
- [ ] Click any bone: Rotation X and Y read 0° (only Z changes in this lesson)

### 4B · Loop and play

1. In the Timeline, set **End** to `24`.
2. Click **Play** ![Play icon](../../assets/blender5.3/svg/icon-play.svg). (Shortcut: Space) The head nods gently, and a wave runs down the body to a big flick of the tail, over and over.
3. **Watch it without the bones:** click the eye ![Eye icon](../../assets/blender5.3/icon-hide-in-viewport.png) next to **Armature** in the Outliner (a plain click, not Ctrl). The bones disappear and you see just the fish. The fish keeps moving: hiding the bones doesn't stop the animation, and bones never show in a render anyway.
4. Save with **File → Save** (Shortcut: Ctrl+S). It saves over piranha_yourname, the file you named at the start.

- [ ] The piranha swims in a loop without a jump
- [ ] With the Armature hidden, you see only the fish, still moving
- [ ] The file is saved

## Extra · Finished early?

Optional.

Each extra below is in its own bar. Click a bar to open it. Do them in order: the eyes need adding before you colour them or fix them to the head.

@fold Swim forward
The swim you keyed only runs from frame 1 to 25. To swim across 96 frames, first copy the swim forward, then move the whole fish.

1. **Show the bones again:** the bones are hidden from the end of the lesson. Click the eye ![Eye icon](../../assets/blender5.3/icon-hide-in-viewport.png) next to **Armature** in the Outliner, so the bones come back. You can't click or pose a hidden armature. Go to **Object Mode** ![Object Mode icon](../../assets/blender5.3/svg/icon-object-mode.svg) and click **Armature** in the Outliner. In the Timeline, set **End** to `96`. Click **Play** ![Play icon](../../assets/blender5.3/svg/icon-play.svg): the fish swims until frame 25, then stops still. Stop it.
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
5. **Copy forward:** choose **Key → Duplicate** (Shortcut: Shift+D). Move the mouse a little to the right, so you can see the copies slide, then type `24` and press **Enter**. A copy of the swim now sits from frame 25 to 49, and it is still selected.
6. Do **Key → Duplicate**, move the mouse a little, type `24`, **Enter** two more times. The diamonds now run all the way to frame 97.

```panel
Copy forward:
Copy 1 | Shift+D · move the mouse · 24 · Enter
Copy 2 | Shift+D · move the mouse · 24 · Enter
Copy 3 | Shift+D · move the mouse · 24 · Enter
```

7. Click **Play** ![Play icon](../../assets/blender5.3/svg/icon-play.svg): the fish swims for all 96 frames without stopping. At 24 frames a second, that's 4 seconds. The one diamond at 97 is past the end and never plays, so leave it.
8. **Now move it:** go back to **Object Mode** ![Object Mode icon](../../assets/blender5.3/svg/icon-object-mode.svg), with Armature still selected. Type `1` in the frame box, set **Location Y** to `0` in the Item tab, hover over it and choose **Object → Animation → Insert Keyframe** (Shortcut: I).

```panel
Frame 1 · Location:
Y | 0 m
```

9. Type `96` in the frame box, set **Location Y** to `-4` and keyframe it the same way. Click **Play** ![Play icon](../../assets/blender5.3/svg/icon-play.svg): the piranha swims nose first, 4 m along the grid, its tail flicking the whole way.

```panel
Frame 96 · Location:
Y | -4 m
```

10. **Get the Timeline back:** click the **Editor Type** ![Editor Type button: a small clock with a down arrow](../../assets/blender5.3/icon-editor-type-timeline.png) button again (far left of the header, now showing the Dope Sheet's diamond icon ![Dope Sheet icon: diamonds](../../assets/blender5.3/icon-editor-dope-sheet.png)), and under **Animation** choose **Timeline** ![Timeline icon](../../assets/blender5.3/icon-editor-timeline.png). The frame numbers and **Play** ![Play icon](../../assets/blender5.3/svg/icon-play.svg) button come back. Drag the line back down if you like.

> **Copy first, move second:** if you keyframe Location Y before copying, step 5 copies those keys too and the fish jumps back and forth.

- [ ] The diamonds in the Dope Sheet run to frame 97
- [ ] The fish swims for all 96 frames and moves nose first along Y
@endfold

@fold Add eyes
Two small spheres for eyes on the sides of the head. You colour them in **Colour eyes and fish** and fix them to the head in **Fix eyes to Head**.
1. **Show the bones again:** the bones are hidden from the end of the lesson. Click the eye ![Eye icon](../../assets/blender5.3/icon-hide-in-viewport.png) next to **Armature** in the Outliner, so the bones come back. You can't click or pose a hidden armature. **Timeline back?** If the bottom area still shows the Dope Sheet (the diamond button ![Dope Sheet icon: diamonds](../../assets/blender5.3/icon-editor-dope-sheet.png) at its far left), click that button and under **Animation** choose **Timeline** ![Timeline icon](../../assets/blender5.3/icon-editor-timeline.png), so you have the frame box and **Play** ![Play icon](../../assets/blender5.3/svg/icon-play.svg). **Start in Object Mode** ![Object Mode icon](../../assets/blender5.3/svg/icon-object-mode.svg) at frame `1`. If you did Swim forward, type `1` in the frame box so the fish is back at the start.
2. **Left eye:** choose **Add → Mesh** ![Mesh icon](../../assets/blender5.3/svg/icon-add-mesh.svg) **→ UV Sphere** ![UV Sphere icon](../../assets/blender5.3/svg/icon-mesh-uv-sphere.svg). (Shortcut: Shift+A) A big sphere appears in the middle of the fish.
3. In the Item tab ![Item tab](../../assets/blender5.3/icon-sidebar-item-tab-flat.png), set **Dimensions** first, then **Location**. The big sphere shrinks to a small ball in the middle of the fish, then jumps out to the side of the head, half sticking out. (Shrink it first: while it's big it hides the head, so you can't see where it lands.)

```panel
Dimensions:
X | 0.1 m
Y | 0.1 m
Z | 0.1 m
```

```panel
Location:
X | 0.12 m
Y | -0.75 m
Z | 0.08 m
```

4. Choose **Object → Shade Smooth**. The ball's flat faces turn smooth.
5. Rename it with **Edit → Rename Active Item** (Shortcut: F2): `Eye.L`. The fish faces −Y, so its own left side is +X.
6. **Right eye:** choose **Add → Mesh → UV Sphere** ![UV Sphere icon](../../assets/blender5.3/svg/icon-mesh-uv-sphere.svg) again, and set the same **Dimensions** first, then the **Location** with **X** negative:

```panel
Dimensions:
X | 0.1 m
Y | 0.1 m
Z | 0.1 m
```

```panel
Location:
X | -0.12 m
Y | -0.75 m
Z | 0.08 m
```

7. **Object → Shade Smooth**, and rename it `Eye.R`.

- [ ] Two small grey eyes, one each side of the head, half sticking out
- [ ] The Outliner shows Eye.L and Eye.R
@endfold

@fold Colour eyes and fish
Black eyes, then a silver-grey body with an orange-red belly, like a real red-bellied piranha.

**The eyes**

1. In **Object Mode** ![Object Mode icon](../../assets/blender5.3/svg/icon-object-mode.svg), click **Eye.L** in the Outliner.
2. In the **Material** tab ![Material tab](../../assets/blender5.3/icon-tab-material.png), click **New**. Click the **Base Color** box, choose **Hex**, type `000000` (black) and press **Enter**. Name the material `Eye`. To see it, click **Material Preview** ![Material Preview icon](../../assets/blender5.3/icon-shading-material-preview.png), the third shading sphere at the top right of the 3D Viewport.
3. Click **Eye.R** in the Outliner. In the **Material** tab, click the material list (the sphere icon beside **New**) and pick **Eye**. It turns black too.

- [ ] Both eyes are black in Material Preview

**The fish body**
4. In **Object Mode** ![Object Mode icon](../../assets/blender5.3/svg/icon-object-mode.svg), click **Piranha** in the Outliner, so only the fish is outlined in orange. (A new material only goes on the active object.)
5. **Body colour:** in the **Material** tab ![Material tab](../../assets/blender5.3/icon-tab-material.png) (the red sphere near the bottom of the Properties editor), click **New**. Double-click the material's name, type `Piranha Body` and press **Enter**.
6. Click the **Base Color** box, choose **Hex**, type `A0A4A8` (silver-grey) and press **Enter**.
7. To see colours, click **Material Preview** ![Material Preview icon](../../assets/blender5.3/icon-shading-material-preview.png), the third shading sphere at the top right of the 3D Viewport. The whole fish turns silver-grey.

- [ ] In Material Preview the whole fish is silver-grey

**The red belly**

8. **Second slot:** click **+** beside the material slot list, then click **New**. Name it `Belly` and set its **Base Color** **Hex** to `E04010` (orange-red). Nothing changes on the fish yet: the new colour isn't on any faces.
9. Choose **Edit Mode** ![Edit Mode icon](../../assets/blender5.3/svg/icon-mode-edit.svg) (Shortcut: Tab), then click **Face** select ![Face select icon](../../assets/blender5.3/icon-select-face.png) at the top left of the 3D Viewport (Shortcut: 3). Choose **Select → None** (Shortcut: Alt+A), so nothing is highlighted.
10. Choose **View → Viewpoint → Right** (Shortcut: Numpad 3). You see the fish side on, nose to one side, tail to the other.
11. Click **Toggle X-Ray** ![X-Ray icon](../../assets/blender5.3/icon-xray.png) at the top right of the 3D Viewport (Shortcut: Alt+Z). The fish turns see-through, so a box can catch the faces on both sides, not just the side facing you.
12. Click the **Select Box** ![Select Box tool](../../assets/blender5.3/icon-tool-select-box.png) tool ![Select Box tool](../../assets/blender5.3/icon-tool-select-box.png) at the top of the toolbar on the left. Drag a box around the **bottom third** of the body, from just behind the nose to where the tail starts. Keep the box below the middle of the fish. The belly faces turn orange.
13. In the Material tab, click the **Belly** slot, then click **Assign**. The belly turns orange-red.
14. Click **Toggle X-Ray** ![X-Ray icon](../../assets/blender5.3/icon-xray.png) again to turn it off, and go back to **Object Mode** ![Object Mode icon](../../assets/blender5.3/svg/icon-object-mode.svg) (Shortcut: Tab). Turn the view around: the belly is red on both sides.

| Material | Hex | Goes on |
| --- | --- | --- |
| Piranha Body | `A0A4A8` | the whole fish |
| Belly | `E04010` | the bottom third, nose to tail |
| Eye | `000000` | both eyes |

**Quick notes:** body colour first, then a second slot, pick the belly faces in Edit Mode with X-Ray on, Assign. Any colours are fine.

> **Pick the right one:** if only one side of the belly turned red, X-Ray was off when you dragged the box. Turn it on, drag again and **Assign** again.

- [ ] In Material Preview the fish is silver-grey with an orange-red belly on both sides
- [ ] Play: the colours swim along with the fish
@endfold

@fold Fix eyes to Head
1. **Watch first:** click **Play** ![Play icon](../../assets/blender5.3/svg/icon-play.svg). The fish swims, but the eyes stay where they are, floating in the water while the head swings away from them. They aren't joined to anything yet. Click **Play** ![Play icon](../../assets/blender5.3/svg/icon-play.svg) again to stop, and type `1` in the frame box.

- [ ] When it plays, the eyes stay still while the head swings away from them

> **Frame 1 first:** check the frame box says `1` before you fix the eyes. At frame 1 every bone is at 0° and the fish is back at the start, which is where you placed the eyes. Fixed at any other frame, they join a turned **Head** and sit crooked from then on.

2. **Left eye first:** in **Object Mode** ![Object Mode icon](../../assets/blender5.3/svg/icon-object-mode.svg), click **Eye.L** in the Outliner, so only it is outlined in orange.
3. Click the **Object Constraints** tab ![Object Constraints tab](../../assets/blender5.3/icon-tab-constraints.png) in the Properties editor (the column of tabs on the right side, just below the **Physics** tab). It shows an **Add Object Constraint** button and nothing else.
4. Click **Add Object Constraint** and, in the **Relationship** column, choose **Child Of**. A **Child Of** panel appears with an empty **Target** box. The eye doesn't move yet.
5. Click the **Target** box and choose **Armature**. A new **Bone** box appears under it.
6. Click the **Bone** box and choose **Head** (the bone at the nose). The left eye jumps away from the fish (a dotted line runs from Head down to it).
   ![Eye jumped | Child Of panel with Target Armature and Bone Head; the left eye has jumped below the fish](../../assets/blender5.3/shots/child-of-head-eye-jumped.png)
7. **Look at the eye.** If it jumped away from the head, click **Set Inverse** in the Child Of panel: it pops back to where you placed it. If it didn't move, leave it.

| Child Of | Value |
| --- | --- |
| Target | Armature |
| Bone | Head |

All the other Child Of settings stay at their defaults.

8. **Right eye:** click **Eye.R** in the Outliner and do steps 3 to 7 again, with the same **Target** and **Bone**.
9. Click **Play** ![Play icon](../../assets/blender5.3/svg/icon-play.svg). The eyes swing side to side with the head, and travel with the fish if you did Swim forward. Click **Play** ![Play icon](../../assets/blender5.3/svg/icon-play.svg) again to stop.

> **Pick the right one:** in the **Add Object Constraint** list, **Child Of** is in the **Relationship** column, next to **Copy Location** and **Follow Path**. Don't use **Copy Location**: the eye would jump to the bone and stop turning with it. Check the panel title says **Child Of** and has a **Set Inverse** button.

- [ ] Each eye shows a **Child Of** panel with **Target** Armature and **Bone** Head
- [ ] The eyes stay on the head as it plays
@endfold

### Compare with a ready-made rig

The free [Quaternius animated animals pack on OpenGameArt](https://opengameart.org/node/78596) (CC0) includes a rigged, animated piranha. Open it and compare its bones with yours.

## Troubleshooting

| Problem | Fix |
| --- | --- |
| The first bone sticks up out of the fish | **Tail Z** is still `1`. Edit Mode, click the bone, and in the Item tab set **Tail Z** to `0`. **Length** should say 0.4 m. |
| File → Import doesn't list Wavefront (.obj) | Look again under **File → Import**: it's in the list as **Wavefront (.obj)**. |
| The fish is standing up or upside down | Undo and import again with the default settings (**Forward −Z**, **Up Y**). |
| The bones grow out of the nose | You typed `-0.4`. Undo and extrude with `0.4`. |
| The first bone still stands up | Select the whole bone (**Select → All** (Shortcut: A) in Edit Mode) before typing Head and Tail. |
| Parent → With Automatic Weights is missing | Click Piranha first, then Ctrl-click the Armature in the Outliner. |
| The fish bends up and down, not sideways | Use **Rotation Z**, not X. |
| The swim jumps at the end | **End** must be `24`, one less than the last keyframe (25). |
| A bone leans the wrong way, or twists on an axis the table doesn't use | It was turned by hand. **Select → All** (Shortcut: A), **Pose → Clear Transform → All**, then key the poses again from the table. |
| The eyes stay behind when the head swings | They have no **Child Of** yet. Click each eye and do the **Child Of** steps of **Extra · Fix eyes to Head** (Target **Armature**, Bone **Head**). |
| With End at 96, the fish stops after frame 25 | The swim keys only go to 25. Copy them forward in the Dope Sheet (**Extra · Swim forward**, steps 2 to 6). |
| Only one side of the belly is red | X-Ray was off. Edit Mode, **Toggle X-Ray** ![X-Ray icon](../../assets/blender5.3/icon-xray.png) (Alt+Z), box the belly again, **Assign**. |
| You can't click the Armature, or Pose Mode won't come on | The Armature is hidden (you hid it to watch the fish). Click the eye ![Eye icon](../../assets/blender5.3/icon-hide-in-viewport.png) next to **Armature** in the Outliner. |
| The eyes are crooked or in the wrong place when it plays | They were fixed at a frame other than 1, or **Set Inverse** was missed. Type `1` in the frame box, click each eye, and in its **Child Of** panel click **Set Inverse**. |
| An eye jumps far away when you pick the Bone | Normal. Click **Set Inverse** in the Child Of panel and it pops back. |

Blender interface icons: © Blender Foundation and contributors, [CC BY-SA 4.0](https://creativecommons.org/licenses/by-sa/4.0/).
