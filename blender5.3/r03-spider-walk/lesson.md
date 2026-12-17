---
title: A Walking Spider
program: Blender 5.3
foldintro: yes
blurb: Import a ready-made low-poly spider, give it a body bone and a two-bone chain in each of its eight legs (build four, then mirror them), and keyframe a walk where the legs lift in two groups of four. About 50 minutes.
---
A spider walks on eight legs by lifting four at a time: front and third legs on one side together with the second and fourth on the other side, then swapping. In this lesson you rig a spider with a body bone and a two-bone chain (upper leg and lower leg) in every leg. You build the four left legs by typing exact numbers, then let Blender mirror them to the right side. These steps are for Blender 5.3.

**The Blender 5.3 series:** [Interface 0 · Make an H Two Different Ways](../s01-sidebar-search-outliner/) · [Interface 1 · Create a Snowman: the Move, Scale and Transform Tools](../b01-snowman/) · [Rigging 0 · A Swaying Candle Flame](../r00-candle-flame/) · [Rigging 1 · An Inflatable Tube Man](../r01-tube-man/) · [Rigging 2 · A Swimming Piranha](../r02-piranha-swim/) · Rigging 3 · A Walking Spider (this lesson) · [Rigging 4 · Spider Control Circles](../r04-spider-control-circles/) · [Rigging 5 · Linked Legs: the Spider Walks in a Straight Line](../r05-spider-linked-legs-walk/) · [Interface and Modelling 0 · The New Quad Sphere](../s02-quad-sphere/) · [Interface and Modelling 1 · Exact Sizes in Edit Mode and Snapping to Origins](../s03-edit-dimensions-snap-origin/) · [Interface and Modelling 2 · Round Windows with Built-in Loop Tools](../s04-round-window-looptools/) · [Interface and Modelling 3 · Sticky Notes for Your Nodes: the Comment Node](../s11-comment-node-notes/) · [Effects and Editing 0 · Glow with Scene Effects: Bloom and Vignette](../s05-bloom-vignette-effects/) · [Effects and Editing 1 · A Film Look: Grain, Chromatic Aberration and Effect Order](../s06-film-look-effect-order/) · [Effects and Editing 2 · Make Your Own Scene Effect](../s20-make-your-own-scene-effect/) · [Effects and Editing 3 · Ripple Editing in the Video Sequencer](../s07-ripple-editing/) · [Grease Pencil Drawing 0 · Grease Pencil: Fix Lines Without Leaving Draw Mode](../s15-grease-pencil-edit-while-drawing/) · [Grease Pencil Drawing 1 · Grease Pencil: The Carver Cookie Cutter](../s16-grease-pencil-carver/) · [Grease Pencil Drawing 2 · Grease Pencil: Fill Many Spaces and Gradient Colours](../s17-grease-pencil-multi-fill-gradient/) · [Cameras, Light and Shading 0 · Clay Renders with Ray-Traced Shadows in Solid Mode](../s12-clay-shadows-solid-mode/) · [Cameras, Light and Shading 1 · A Sunset with the Sky Texture Sun](../s13-sunset-sky-sun-disc/) · [Cameras, Light and Shading 2 · Real-Time Cycles with the DLSS Denoiser](../s14-realtime-cycles-dlss/) · [Cameras, Light and Shading 3 · Fisheye and 360° Shots in EEVEE](../s08-eevee-fisheye-360/) · [Cameras, Light and Shading 4 · A Rainbow Prism with Glass Dispersion](../s09-glass-dispersion-rainbow/) · [Cameras, Light and Shading 5 · Frosted, Streaky Glass with Anisotropy](../s18-frosted-streaky-glass/) · [Cameras, Light and Shading 6 · Cartoon Shading with Material Lighting Nodes](../s10-toon-shading-light-nodes/) · [Animation 0 · Copy Animation from One Object to Another](../s19-copy-world-space-animation/) · [Animation 1 · Fix a Flipping Spin by Converting Rotation Modes](../s21-convert-rotation-modes/) · [Animation 2 · Spell Book 1 (Simple): Open the Cover and Light the Words](../s23-spell-book-open-glow/) · [Animation 3 · Spell Book 2 (Intermediate): Writing That Lights Up Letter by Letter](../s24-spell-book-write-on/) · [Animation 4 · Spell Book 3 (Expert): One Magic Dial, Drivers and a Rising Rune Circle](../s25-spell-book-magic-drivers/) · [Simulation and Geometry Nodes 0 · Waving Canadian Flag](../b02-waving-canadian-flag/)

![Finished spider | The spider you will rig: a round body, a bigger round abdomen at the back, two small eyes and eight long bent legs](spider-preview.png)

### About this lesson

- **Learning objective:** We are learning to rig a model with many limbs, name bones left and right, mirror half a rig, and animate a walking pattern.
- **Prior knowledge:** [Rigging Lesson 2 · A Swimming Piranha](../r02-piranha-swim/) (importing an OBJ, Head and Tail values, Extrude, parent With Automatic Weights, Pose Mode keyframes)
- **File you need:** [spider.obj](spider.obj), a plain low-poly spider with no bones. Click it to download. It is free to use (CC0).
- **Time:** about 50 minutes

### Success criteria

- I can add a new bone in Edit Mode and place it with exact Head and Tail values.
- I can name bones with **.L** and mirror them to the right side with **Symmetrize**.
- I can fix how bones are twisted with **Recalculate Roll**, so every leg lifts the same way.
- I can keyframe a walk where two groups of legs take turns lifting.

### Key vocabulary

| Word | Meaning |
| --- | --- |
| **Upper leg** | The bone from the hip (where the leg meets the body) up to the knee. |
| **Lower leg** | The bone from the knee down to the foot. |
| **.L and .R** | Endings on a bone's name that mean the spider's left and right side. Blender uses them to mirror bones. |
| **Roll** | How much a bone is twisted around its own length. It decides which way Rotation X turns the bone. |
| **Symmetrize** | Copies the selected left bones to the right side, mirrored, and names them **.R**. |
| **Gait** | The pattern a creature's legs move in when it walks. |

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
| **Item** tab ![Item tab](../../assets/blender5.3/icon-sidebar-item-tab-flat.png) and **View** tab | Sidebar on the right of the 3D Viewport (**View → Sidebar**, Shortcut: N). The View tab holds the **3D Cursor** location. |
| **Armature data** tab ![Armature data tab](../../assets/blender5.3/icon-tab-armature-data.png) | Properties editor, when the armature is selected |
| **Outliner** ![Outliner icon](../../assets/blender5.3/icon-editor-outliner.png) | Top right. Bones show under Armature when you click its arrow. |
| **Timeline** | Along the bottom, with ![Play icon](../../assets/blender5.3/svg/icon-play.svg) Play |

### The spider and its bones

The spider faces the front (−Y). Its **left** side is +X. Every leg has a **hip**, a **knee** and a **foot**. Leg 1 is at the front, leg 4 at the back.

| Bone | Head (X · Y · Z) | Tail (X · Y · Z) |
| --- | --- | --- |
| **Body** | 0 · −0.3 · 0.5 | 0 · 1.1 · 0.6 |
| **Leg1.L** (upper) | 0.19 · −0.23 · 0.5 | 0.45 · −0.54 · 0.9 |
| **Shin1.L** (lower) | starts at the knee | 0.9 · −1.07 · 0 |
| **Leg2.L** | 0.29 · −0.09 · 0.5 | 0.67 · −0.22 · 0.9 |
| **Shin2.L** | starts at the knee | 1.33 · −0.43 · 0 |
| **Leg3.L** | 0.29 · 0.09 · 0.5 | 0.67 · 0.22 · 0.9 |
| **Shin3.L** | starts at the knee | 1.33 · 0.43 · 0 |
| **Leg4.L** | 0.19 · 0.23 · 0.5 | 0.45 · 0.54 · 0.9 |
| **Shin4.L** | starts at the knee | 0.9 · 1.07 · 0 |

**Quick notes:** every hip is at height 0.5, every knee at 0.9 and every foot on the grid (0). Legs 2 and 3 are the same numbers with the Y sign flipped, and so are legs 1 and 4. You only type the left side; Symmetrize makes the right.

### The walk

Every value is **Rotation X** on the **upper** leg bones (Leg1 to Leg4). The lower legs come along.

| Frame | Group A: Leg1.L, Leg3.L, Leg2.R, Leg4.R | Group B: Leg2.L, Leg4.L, Leg1.R, Leg3.R |
| --- | --- | --- |
| 1 | 0° | 0° |
| 7 | 25° | 0° |
| 13 | 0° | 0° |
| 19 | 0° | 25° |
| 25 | 0° | 0° |

**Quick notes:** group A lifts, lands, then group B lifts and lands. Each group is a zigzag of four legs, so the spider always stands on the other four. Frame 25 matches frame 1, so with **End** at 24 the walk loops.

```brief
Part 1 · The spider
1A · New file | Blender menu → Splash Screen → General · delete Cube · File → Save As spider_yourname
1B · Import | File → Import → Wavefront (.obj) · spider.obj
Part 2 · The body bone
2 · Body | Add → Armature · In Front · Edit Mode · Head 0 · −0.3 · 0.5 · Tail 0 · 1.1 · 0.6 · name Body
Part 3 · The left legs
3A · Leg 1 | View tab · 3D Cursor Y −1.8 · Add → Single Bone · select the bone · Head/Tail from the table · name Leg1.L
3B · Shin 1 | Select its tail · Armature → Extrude · click anywhere · select the new bone · type Tail · name Shin1.L
3C · Legs 2 to 4 | Same two steps with the table numbers
Part 4 · Mirror to the right
4 · Symmetrize | Select → All · Armature → Symmetrize · 8 legs
4B · Roll | Axes on · Select → All · Armature → Bone Roll → Recalculate Roll → Global +Z · Axes off
Part 5 · Bind
5 · Parent | Object Mode · Spider, then Ctrl-click Armature in the Outliner · Object → Parent → With Automatic Weights
5B · Test | Pose Mode · rotate each Shin and Leg bone (R) · leg follows · cancel
Part 6 · Walk
6A · Poses | Object Mode · click Armature · Pose Mode · XYZ Euler · group A / group B Rotation X 25 · Insert Keyframe
6B · Loop | End 24 · Play
Extra · Finished early? (optional)
Walk forward | Eye on Armature · End 96 · Pose Mode · Dope Sheet · Select → All · Key → Duplicate 24 (3 times) · then Location Y 0 → −2
Colour | Hide bones · Spider · Material New · Spider Body 3B2A1E · Red Mark C8102E · Face select · Select Mirror + Extend · Assign
```

## Part 1 · Bring in the spider

### 1A · Start a new file

1. Double-click the **Blender 5.3** shortcut ![Blender 5.3 desktop shortcut](../../assets/blender5.3/icon-desktop-shortcut.png). On the splash screen, under **New File**, click **General**.
2. Click the cube and choose **Object → Delete** ![Delete icon](../../assets/blender5.3/icon-delete-x.png). (Shortcut: X)
3. **Save and name it now, before you build anything.** Choose **File → Save As** (Shortcut: Shift+Ctrl+S). In the file window, open your folder, type `spider_yourname` in the name box at the bottom and click **Save As**. The title bar at the top of Blender now shows spider_yourname.

> **Good habit:** name and save your file first, then press **File → Save** (Shortcut: Ctrl+S) every few minutes. If Blender crashes, you lose minutes, not the whole lesson.

- [ ] The title bar shows spider_yourname

### 1B · Import the spider

1. Download [spider.obj](spider.obj) and save it in your folder.
2. Choose **File → Import → Wavefront (.obj)**.
3. Find **spider.obj**, click it, and click **Import Wavefront OBJ**. Leave the settings as they are.
4. A grey spider appears in the middle of the grid, its feet on the grid and its eyes facing the front (−Y).
5. Choose **View → Viewpoint → Top** (Shortcut: Numpad 7). Looking down, you see four legs on each side.

> **Pick the right one:** If the spider is standing on its face or lying on its back, undo with **Edit → Undo** ![Undo icon: a curved arrow pointing back](../../assets/blender5.3/svg/icon-edit-undo.svg) (Shortcut: Ctrl+Z) and import again with the settings left at their defaults (**Forward −Z**, **Up Y**).

- [ ] A grey spider stands on the grid, eyes to the front
- [ ] The Outliner shows one object called Spider

## Part 2 · The body bone

1. Choose **Add → Armature** ![Armature icon](../../assets/blender5.3/svg/icon-add-armature.svg). (Shortcut: Shift+A) One bone stands straight up from the middle of the spider.
2. In the **Armature data** tab ![Armature data tab](../../assets/blender5.3/icon-tab-armature-data.png), open **Viewport Display** and tick **In Front** ![In Front ticked](../../assets/blender5.3/icon-in-front-ticked.png), so you can see the bones through the spider. Tick **Names** too: every bone will show its name.
   ![Armature data tab | Where the Armature data tab is: the green running figure near the bottom of the Properties tabs, just above the green Bone tab](../../assets/blender5.3/shots/armature-data-tab-where.png)
   ![Names and In Front | Viewport Display with Names and In Front ticked (Shapes and Bone Colors stay ticked)](../../assets/blender5.3/shots/armature-viewport-display-names-in-front.png)
3. Choose **Edit Mode** ![Edit Mode icon](../../assets/blender5.3/svg/icon-mode-edit.svg). (Shortcut: Tab) Choose **Select → All** (Shortcut: A) so the whole bone is selected.
4. Open the Sidebar with **View → Sidebar** (Shortcut: N). It slides out on the right side of the 3D Viewport. Click its **Item** tab ![Item tab](../../assets/blender5.3/icon-sidebar-item-tab-flat.png), then set **Head** and **Tail**. The bone now lies flat along the middle of the spider, from the eyes to the abdomen.

```panel
Head:
X | 0 m
Y | -0.3 m
Z | 0.5 m
```

```panel
Tail:
X | 0 m
Y | 1.1 m
Z | 0.6 m
```

5. Choose **Edit → Rename Active Item** (Shortcut: F2), type `Body` and press **Enter**. The bone's name in the viewport changes to Body.
   ![Body bone | Done: one bone called Body lies flat along the middle of the spider, from the eyes to the abdomen](../../assets/blender5.3/shots/spider-body-bone-placed.png)

- [ ] One bone called Body lies along the middle of the spider

## Part 3 · Build the four left legs

Each leg gets two bones: the **upper leg** from hip to knee, and the **lower leg** from knee to foot. Stay in **Edit Mode** ![Edit Mode icon](../../assets/blender5.3/svg/icon-mode-edit.svg) for this whole part.

> **Type the names exactly:** in Part 4 you mirror these four legs to the right side with **Armature → Symmetrize**. Blender reads the **.L** at the end of each name (capital L, with the dot) to know a bone is on the left. It makes the copy on the right and names it **.R** for you, so `Leg1.L` becomes `Leg1.R`. A bone named without **.L** (or still called **Bone**) won't get a right-side twin with the right name, and the walk in Part 5 uses these names.


### 3A · Leg 1, upper bone

New bones appear at the **3D Cursor** (the red-and-white ring, now in the middle of the spider). Move the cursor out in front of the spider first, so each new bone shows up on its own where you can see it.

1. In the Sidebar, click the **View** tab ![View tab](../../assets/blender5.3/icon-sidebar-view-tab-flat.png). Find **3D Cursor** and set its **Location**. The red-and-white ring jumps out in front of the spider's eyes.
   ![3D Cursor numbers | The Sidebar View tab: the 3D Cursor panel with Location X 0 m, Y -1.8 m, Z 0 m](../../assets/blender5.3/shots/sidebar-3d-cursor-spider-front.png)

```panel
3D Cursor Location:
X | 0 m
Y | -1.8 m
Z | 0 m
```


2. **Add bone:** click the **Item** tab ![Item tab](../../assets/blender5.3/icon-sidebar-item-tab-flat.png) again. Choose **Add → Single Bone** ![Single Bone icon: a white bone](../../assets/blender5.3/icon-add-single-bone.png). (Shortcut: Shift+A) A new bone stands straight up on the 3D Cursor, in front of the spider, with its name (**Bone**) beside it. It is already selected.
   ![The Add menu in Edit Mode on an armature: Single Bone, Shortcut Shift A](../../assets/blender5.3/shots/add-single-bone.png)
3. **Select bone:** click the middle of the new bone (not one of the balls at its ends), so the whole bone lights up.
4. **Place bone:** in the Item tab ![Item tab](../../assets/blender5.3/icon-sidebar-item-tab-flat.png), set its **Head** and **Tail**. The bone jumps from in front of the spider into the front-left leg, from the hip up to the knee.

```panel
Head:
X | 0.19 m
Y | -0.23 m
Z | 0.5 m
```

```panel
Tail:
X | 0.45 m
Y | -0.54 m
Z | 0.9 m
```

5. **Name bone:** choose **Edit → Rename Active Item** (Shortcut: F2), type `Leg1.L` and press **Enter**. The **.L** matters: it's how Blender mirrors this bone to the right side later.
   ![Leg 1, first bone | Done: Leg1.L runs from the hip up to the knee of the front-left leg, beside the Body bone](../../assets/blender5.3/shots/spider-leg1-upper-bone.png)

### 3B · Leg 1, lower bone

1. **Select the tail:** click the **tail** of Leg1.L (the small ball at the knee). Only the ball lights up.
2. **E (Extrude):** choose **Armature → Extrude**. (Shortcut: E) A new bone grows out of the knee and follows the mouse.
   ![Armature menu | The Armature menu in Edit Mode: Transform, Mirror, Snap, Bone Roll, Extrude (E), Extrude to Cursor, Duplicate, Fill Between Joints, Split, Separate Bones, Subdivide, Switch Direction, Symmetrize, Names, Parent, Bone Settings, Delete](../../assets/blender5.3/shots/armature-menu-edit-mode.png)
3. **Rough place tail:** move the mouse a little, anywhere, and click. The new bone stays where you clicked. Its exact spot doesn't matter: you type it next.
4. **Select bone:** click the middle of the new lower bone (not one of the balls at its ends), so the whole bone lights up.
5. **Adjust tail:** in the Item tab ![Item tab](../../assets/blender5.3/icon-sidebar-item-tab-flat.png), set only its **Tail**. The bone jumps to run from the knee down to the front-left foot.

```panel
Tail:
X | 0.9 m
Y | -1.07 m
Z | 0 m
```

6. **Name bone:** choose **Edit → Rename Active Item** (Shortcut: F2), type `Shin1.L` and press **Enter**.
   ![Leg 1, two bones | Done: two bones in the front-left leg, Leg1.L from hip to knee and Shin1.L from knee to foot](../../assets/blender5.3/shots/spider-leg1-upper-and-lower-bones.png)

- [ ] Two bones run through the front-left leg: Leg1.L from hip to knee, Shin1.L from knee to foot

### 3C · Legs 2, 3 and 4

Each leg uses the same steps as Leg 1, with its own numbers. The 3D Cursor stays where you put it, so each new bone appears in front of the spider, then jumps into its leg when you type its Head and Tail. Open each leg's bar in turn.

@fold+ Leg 2 · Leg2.L and Shin2.L
**Upper bone, Leg2.L**

1. **Add bone:** choose **Add → Single Bone** ![Single Bone icon: a white bone](../../assets/blender5.3/icon-add-single-bone.png). (Shortcut: Shift+A) A new bone stands straight up on the 3D Cursor, in front of the spider.
2. **Select bone:** click the middle of the new bone (not one of the balls at its ends), so the whole bone lights up.
3. **Place bone:** in the Item tab ![Item tab](../../assets/blender5.3/icon-sidebar-item-tab-flat.png), set its **Head** and **Tail**. The bone jumps into leg 2, from the hip up to the knee.

```panel
Leg2.L Head:
X | 0.29 m
Y | -0.09 m
Z | 0.5 m
```

```panel
Leg2.L Tail:
X | 0.67 m
Y | -0.22 m
Z | 0.9 m
```

4. **Name bone:** choose **Edit → Rename Active Item** (Shortcut: F2), type `Leg2.L` and press **Enter**.

**Lower bone, Shin2.L**

5. **Select the tail:** click the **tail** of Leg2.L (the small ball at the knee). Only the ball lights up.
6. **E (Extrude):** choose **Armature → Extrude**. (Shortcut: E) A new bone grows out of the knee and follows the mouse.
7. **Rough place tail:** move the mouse a little, anywhere, and click. Its exact spot doesn't matter: you type it next.
8. **Select bone:** click the middle of the new lower bone, so the whole bone lights up.
9. **Adjust tail:** in the Item tab ![Item tab](../../assets/blender5.3/icon-sidebar-item-tab-flat.png), set only its **Tail**. The bone jumps to run from the knee down to the foot.

```panel
Shin2.L Tail:
X | 1.33 m
Y | -0.43 m
Z | 0 m
```

10. **Name bone:** choose **Edit → Rename Active Item** (Shortcut: F2), type `Shin2.L` and press **Enter**.

- [ ] Two bones run through leg 2: Leg2.L from hip to knee, Shin2.L from knee to foot
@endfold

@fold Leg 3 · Leg3.L and Shin3.L
**Upper bone, Leg3.L**

1. **Add bone:** choose **Add → Single Bone** ![Single Bone icon: a white bone](../../assets/blender5.3/icon-add-single-bone.png). (Shortcut: Shift+A) A new bone stands straight up on the 3D Cursor, in front of the spider.
2. **Select bone:** click the middle of the new bone (not one of the balls at its ends), so the whole bone lights up.
3. **Place bone:** in the Item tab ![Item tab](../../assets/blender5.3/icon-sidebar-item-tab-flat.png), set its **Head** and **Tail**. The bone jumps into leg 3, from the hip up to the knee.

```panel
Leg3.L Head:
X | 0.29 m
Y | 0.09 m
Z | 0.5 m
```

```panel
Leg3.L Tail:
X | 0.67 m
Y | 0.22 m
Z | 0.9 m
```

4. **Name bone:** choose **Edit → Rename Active Item** (Shortcut: F2), type `Leg3.L` and press **Enter**.

**Lower bone, Shin3.L**

5. **Select the tail:** click the **tail** of Leg3.L (the small ball at the knee). Only the ball lights up.
6. **E (Extrude):** choose **Armature → Extrude**. (Shortcut: E) A new bone grows out of the knee and follows the mouse.
7. **Rough place tail:** move the mouse a little, anywhere, and click. Its exact spot doesn't matter: you type it next.
8. **Select bone:** click the middle of the new lower bone, so the whole bone lights up.
9. **Adjust tail:** in the Item tab ![Item tab](../../assets/blender5.3/icon-sidebar-item-tab-flat.png), set only its **Tail**. The bone jumps to run from the knee down to the foot.

```panel
Shin3.L Tail:
X | 1.33 m
Y | 0.43 m
Z | 0 m
```

10. **Name bone:** choose **Edit → Rename Active Item** (Shortcut: F2), type `Shin3.L` and press **Enter**.
   ![Legs 1 to 3 | Done: legs 1, 2 and 3 each have two bones (Leg1.L and Shin1.L, Leg2.L and Shin2.L, Leg3.L and Shin3.L) beside the Body bone](../../assets/blender5.3/shots/spider-legs-1-to-3-bones.png)

- [ ] Two bones run through leg 3: Leg3.L from hip to knee, Shin3.L from knee to foot
@endfold

@fold Leg 4 · Leg4.L and Shin4.L
> **Try it by eye (optional):** on Leg 4, try placing the bones without the numbers first. After **Add bone**, click only the small ball at the bottom of the bone (its **head**). Choose **Armature → Transform → Move** (Shortcut: G), move the mouse until the ball sits at the hip, and click. Then click the ball at the top (its **tail**) and move it to the knee the same way. For Shin4.L, in **Rough place tail**, take the tail all the way to the foot. While moving, press **X**, **Y** or **Z** to slide along one direction only, and turn the view (or choose **View → Viewpoint → Top**, Shortcut: Numpad 7) to check the bone is inside the leg from more than one side. When you're done, look at the Item tab and compare your numbers with the ones below, then type the real numbers so your rig matches the lesson.

**Upper bone, Leg4.L**

1. **Add bone:** choose **Add → Single Bone** ![Single Bone icon: a white bone](../../assets/blender5.3/icon-add-single-bone.png). (Shortcut: Shift+A) A new bone stands straight up on the 3D Cursor, in front of the spider.
2. **Select bone:** click the middle of the new bone (not one of the balls at its ends), so the whole bone lights up.
3. **Place bone:** in the Item tab ![Item tab](../../assets/blender5.3/icon-sidebar-item-tab-flat.png), set its **Head** and **Tail**. The bone jumps into leg 4, from the hip up to the knee.

```panel
Leg4.L Head:
X | 0.19 m
Y | 0.23 m
Z | 0.5 m
```

```panel
Leg4.L Tail:
X | 0.45 m
Y | 0.54 m
Z | 0.9 m
```

4. **Name bone:** choose **Edit → Rename Active Item** (Shortcut: F2), type `Leg4.L` and press **Enter**.

**Lower bone, Shin4.L**

5. **Select the tail:** click the **tail** of Leg4.L (the small ball at the knee). Only the ball lights up.
6. **E (Extrude):** choose **Armature → Extrude**. (Shortcut: E) A new bone grows out of the knee and follows the mouse.
7. **Rough place tail:** move the mouse a little, anywhere, and click. Its exact spot doesn't matter: you type it next.
8. **Select bone:** click the middle of the new lower bone, so the whole bone lights up.
9. **Adjust tail:** in the Item tab ![Item tab](../../assets/blender5.3/icon-sidebar-item-tab-flat.png), set only its **Tail**. The bone jumps to run from the knee down to the foot.

```panel
Shin4.L Tail:
X | 0.9 m
Y | 1.07 m
Z | 0 m
```

10. **Name bone:** choose **Edit → Rename Active Item** (Shortcut: F2), type `Shin4.L` and press **Enter**.
   ![Four left legs | Done: all four left legs have two bones each (Leg1.L to Leg4.L from hip to knee, Shin1.L to Shin4.L from knee to foot); the right legs have none yet](../../assets/blender5.3/shots/spider-four-left-legs-bones.png)

- [ ] Two bones run through leg 4: Leg4.L from hip to knee, Shin4.L from knee to foot
@endfold


**Check from above:** choose **View → Viewpoint → Top** (Shortcut: Numpad 7). All four left legs have a bone pair running down their middle. The right legs have none yet.

> **Pick the right one:** a name must end in **.L** (dot, capital L), for example `Leg2.L`. Without it, Symmetrize in Part 4 can't tell which side the bone is on.

- [ ] Nine bones: Body, plus Leg and Shin bones 1 to 4, all named with .L
- [ ] The four left legs each have two bones; the right legs have none

## Part 4 · Mirror the legs to the right

1. Still in **Edit Mode** ![Edit Mode icon](../../assets/blender5.3/svg/icon-mode-edit.svg), choose **Select → All**. (Shortcut: A)
2. Choose **Armature → Symmetrize**. Eight new bones appear in the right legs, named **Leg1.R**, **Shin1.R** and so on. Body stays as it is, because it sits in the middle.
   ![Armature menu | The Armature menu in Edit Mode: Transform, Mirror, Snap, Bone Roll, Extrude (E), Extrude to Cursor, Duplicate, Fill Between Joints, Split, Separate Bones, Subdivide, Switch Direction, Symmetrize, Names, Parent, Bone Settings, Delete](../../assets/blender5.3/shots/armature-menu-edit-mode.png)
   ![Right legs done | Done: eight new bones in the right legs, Leg1.R to Leg4.R and Shin1.R to Shin4.R, still selected (orange) after Symmetrize](../../assets/blender5.3/shots/spider-symmetrize-right-legs.png)
### 4B · Fix the twist in the bones

When you typed each bone's Head and Tail, Blender picked a twist (**roll**) for it on its own, and Symmetrize mirrored those twists. Some legs ended up twisted differently from others, so later **Rotation X** would lift one leg but swing another forward or back. Fix it now, while you can watch it happen.

3. In the **Armature data** tab ![Armature data tab](../../assets/blender5.3/icon-tab-armature-data.png), open **Viewport Display** and tick **Axes**. Every bone now shows small red, green and blue lines. Look at the blue lines (Z): on the legs they point in all different directions.
   ![Viewport Display | The Viewport Display panel in the Armature data tab: the Show tick boxes Names, Shapes, Bone Colors, In Front, then Axes](../../assets/blender5.3/shots/armature-viewport-display-full.png)
4. Still in **Edit Mode** ![Edit Mode icon](../../assets/blender5.3/svg/icon-mode-edit.svg), choose **Select → All** (Shortcut: A). All 17 bones light up.
5. Choose **Armature → Bone Roll → Recalculate Roll → Global +Z Axis**. (Shortcut: Shift+N) Every blue Z line now points up towards the sky.
6. Untick **Axes** again. Go back to **Object Mode** ![Object Mode icon](../../assets/blender5.3/svg/icon-object-mode.svg). (Shortcut: Tab)

> **What changed:** every leg now turns the same way. In Part 6, **Rotation X** `25` lifts any leg, left or right, off the ground.

- [ ] Every leg, left and right, has two bones, and the right-side bones end in .R
- [ ] With Axes on, every blue line pointed up after Recalculate Roll
- [ ] Axes is ticked off again and you are in Object Mode

## Part 5 · Bind the spider

1. **Check you are in Object Mode.** Open the **Mode** menu at the top left of the 3D Viewport. If it says **Edit Mode** ![Edit Mode icon](../../assets/blender5.3/svg/icon-mode-edit.svg) or **Pose Mode** ![Pose Mode icon](../../assets/blender5.3/svg/icon-mode-pose.svg), choose **Object Mode** ![Object Mode icon](../../assets/blender5.3/svg/icon-object-mode.svg) (Shortcut: Tab, from Edit Mode). The **Parent** choice only shows in Object Mode's **Object** menu.
2. Click **Spider** in the Outliner, then hold **Ctrl** and click **Armature** in the Outliner, so Armature is the active one (lighter highlight). (In the Outliner use **Ctrl**, not Shift: Shift-click there selects a range and leaves the first object in charge, so the armature ends up *under* it.)
3. Choose **Object → Parent → With Automatic Weights**. (Shortcut: Ctrl+P) Spider moves under Armature in the Outliner.
   ![Spider under Armature | Done: in the Outliner, Spider sits under Armature, with Modifiers (an Armature modifier) and 17 Vertex Groups, one per bone](../../assets/blender5.3/shots/spider-outliner-bound-under-armature.png)

> **What changed:** Spider moved under Armature in the Outliner. Each leg now follows the two bones inside it, and the body and abdomen follow Body.

- [ ] In the Outliner, Spider is tucked under Armature

### 5B · Test the rig

Before you animate, check that every leg follows its bones. A leg that stays behind now is easy to fix; once it's keyframed, it isn't.

1. Click **Armature** in the Outliner and choose **Pose Mode** ![Pose Mode icon](../../assets/blender5.3/svg/icon-mode-pose.svg). (Shortcut: Ctrl+Tab)
2. Click **Shin1.L**. Choose **Pose → Transform → Rotate** (Shortcut: R) and move the mouse. The lower part of the front-left leg swings with the bone.
3. Right-click (or press **Esc**) to cancel. The leg springs back to where it was.
4. Do the same for every **Shin** and every **Leg** bone, left and right: 16 bones in all. Watch the **back legs** most closely (Shin4.L and Shin4.R).
5. If any bone stayed turned, choose **Select → All** (Shortcut: A), then **Pose → Clear Transform → All** (Shortcut: Alt+R clears rotation). Every bone and leg goes back to where it started.

- [ ] Every leg piece swings with the bone inside it, and springs back when you cancel

@fold A leg stays behind when its bone moves
1. **Check the bone's numbers:** choose **Object Mode** ![Object Mode icon](../../assets/blender5.3/svg/icon-object-mode.svg), click **Armature**, choose **Edit Mode** ![Edit Mode icon](../../assets/blender5.3/svg/icon-mode-edit.svg) (Shortcut: Tab), and click the middle of that bone. In the Item tab, compare its **Head** and **Tail** with the lesson's numbers. Long decimals or a wrong number mean the bone isn't inside the leg: type the lesson's numbers. Right-side bones use the same numbers as the left with X turned negative (for example `Shin4.R` Tail X `-0.9`, Y `1.07`, Z `0`).
2. **Bind again:** choose **Object Mode** ![Object Mode icon](../../assets/blender5.3/svg/icon-object-mode.svg). Click **Spider** in the Outliner, hold **Ctrl** and click **Armature** in the Outliner, then choose **Object → Parent → With Automatic Weights** (Shortcut: Ctrl+P). Blender works out which bone moves which piece again, using the fixed bones.
3. Test that bone again (steps 1 to 3 above).
@endfold

## Part 6 · Make it walk

### 6A · Keyframe the walk

1. Start in **Object Mode** ![Object Mode icon](../../assets/blender5.3/svg/icon-object-mode.svg): open the **Mode** menu and choose **Object Mode** ![Object Mode icon](../../assets/blender5.3/svg/icon-object-mode.svg). (Shortcut: Tab, or Ctrl+Tab if you are still in Pose Mode) Then click **Armature** in the Outliner, so the bones are what you work on, not the spider.
2. Choose **Pose Mode** ![Pose Mode icon](../../assets/blender5.3/svg/icon-mode-pose.svg). (Shortcut: Ctrl+Tab)
3. Choose **Select → All** (Shortcut: A). In the Item tab, hold **Alt** and change Rotation **Mode** to **XYZ Euler**, so every bone uses X, Y, Z.
   ![XYZ Euler | The Item tab's Rotation box set to XYZ Euler: X, Y and Z at 0°, with the Mode menu below them](../../assets/blender5.3/shots/item-tab-rotation-mode-xyz-euler.png)
4. **Start every bone at zero.** With all the bones still selected, choose **Pose → Clear Transform → All**. This undoes any turning or moving you did by hand, such as in the rig test. Click any bone: in the Item tab, **Location** and **Rotation** all read `0`, and **Scale** reads `1`.
5. Choose **View → Viewpoint → Front** (Shortcut: Numpad 1), so you can see the legs lift.
6. **Frame 1:** type `1` in the Timeline frame box. Choose **Select → All** (Shortcut: A), then **Pose → Animation → Insert Keyframe** (Shortcut: I). Diamonds appear at frame 1.
7. **Frame 7, group A up:** type `7` in the frame box. Click **Leg1.L**, then hold **Shift** and click **Leg3.L**, **Leg2.R** and **Leg4.R** (the upper bones, hip to knee). In the Item tab, click **Rotation X**, type `25` and press **Alt+Enter**, so all four change together. Four legs lift in a zigzag. Choose **Select → All** (Shortcut: A), then **Pose → Animation → Insert Keyframe** (Shortcut: I).

```panel
Frame 7, group A:
Leg1.L X | 25°
Leg3.L X | 25°
Leg2.R X | 25°
Leg4.R X | 25°
```

7. **Frame 13, all down:** type `13`. Select the same four bones, set **Rotation X** to `0` with **Alt+Enter**. **Select → All** (Shortcut: A), then **Pose → Animation → Insert Keyframe** (Shortcut: I).
8. **Frame 19, group B up:** type `19`. Click **Leg2.L**, Shift-click **Leg4.L**, **Leg1.R** and **Leg3.R**. Set **Rotation X** to `25` with **Alt+Enter**. The other four legs lift. **Select → All** (Shortcut: A), then **Pose → Animation → Insert Keyframe** (Shortcut: I).
9. **Frame 25, all down:** type `25`. Select the group B bones again, set **Rotation X** to `0` with **Alt+Enter**. **Select → All** (Shortcut: A), then **Pose → Animation → Insert Keyframe** (Shortcut: I).

> **Pick the right one:** the legs should rise off the grid. If they push down through it instead, undo and use `-25` for both groups. Click the **upper** bones (hip to knee), not the Shin bones: lifting a Shin only kicks the foot out.

- [ ] Five sets of diamonds in the Timeline at frames 1, 7, 13, 19 and 25
- [ ] Click any bone: Rotation Y and Z read 0° (only X changes in this lesson)

### 6B · Loop and play

1. In the Timeline, set **End** to `24`.
2. Click **Play** ![Play icon](../../assets/blender5.3/svg/icon-play.svg). (Shortcut: Space) Four legs lift and land, then the other four, over and over.
3. To watch the spider without the bones, click the eye ![Eye icon](../../assets/blender5.3/icon-hide-in-viewport.png) next to **Armature** in the Outliner (a plain click, not Ctrl). The bones disappear, and the spider keeps walking. Bones never show in a render anyway.
4. Save with **File → Save** (Shortcut: Ctrl+S). It saves over spider_yourname, the file you named at the start.

- [ ] The spider steps in a loop without a jump
- [ ] The file is saved

## Extra · Finished early?

Optional.

### Walk forward

The walk you keyed only runs from frame 1 to 25. To walk across 96 frames, first copy the steps forward, then move the whole spider.

1. **Show the bones again:** in 6B you hid the Armature. Click the eye ![Eye icon](../../assets/blender5.3/icon-hide-in-viewport.png) next to **Armature** in the Outliner, so the bones come back. You can't click or pose a hidden armature.
2. Go to **Object Mode** ![Object Mode icon](../../assets/blender5.3/svg/icon-object-mode.svg) and click **Armature** in the Outliner. In the Timeline, set **End** to `96`. Click **Play** ![Play icon](../../assets/blender5.3/svg/icon-play.svg): the legs step until frame 25, then stand still. Stop it.
3. Choose **Pose Mode** ![Pose Mode icon](../../assets/blender5.3/svg/icon-mode-pose.svg) (Shortcut: Ctrl+Tab). With the mouse over the 3D Viewport, choose **Select → All** (Shortcut: A). Every bone turns blue. The Dope Sheet only shows keys for selected bones, so this makes the diamonds appear.
4. **Open the Dope Sheet.** The Timeline along the bottom becomes the Dope Sheet, which shows every key as a diamond, one row per bone:
   - **Make the bottom area taller first.** Hover over the line between the 3D Viewport and the Timeline until the pointer turns into a double arrow, then drag it up about a third of the screen. There's now room for a row per bone.
   - **Find the Editor Type button.** It's the very first button at the **far left of the Timeline's header** (the strip with **View**, **Marker**, **Playback** and the play buttons). It shows a small clock with a tiny down arrow beside it: ![Editor Type button: a small clock with a down arrow](../../assets/blender5.3/icon-editor-type-timeline.png)
   - **Click it.** A big menu opens above it, with columns headed **General**, **Animation**, **Scripting** and **Data**. **Timeline** is highlighted in blue under Animation, because that's the editor you're in now.
   - Under **Animation**, click **Dope Sheet** ![Dope Sheet icon: diamonds](../../assets/blender5.3/icon-editor-dope-sheet.png), the first item, just above Timeline. The header changes: after the diamond button there's a **Dope Sheet** menu, then **View**, **Select**, **Marker**, **Channel** and **Key**, and **Playback** moves down to its own strip. A row of diamonds shows one diamond for each frame you keyed.
   - **Can't see the diamonds?** The bones must still be selected in **Pose Mode** in the 3D Viewport (step above). Hover over the Dope Sheet and choose **View → Frame All** (Shortcut: Home) to bring them into view.
   ![Editor Type menu | The Editor Type menu opened from the Timeline: columns General, Animation (Dope Sheet, Timeline, Graph Editor, Drivers, Nonlinear Animation), Scripting and Data. Timeline is highlighted; Dope Sheet is just above it](../../assets/blender5.3/shots/editor-type-menu-timeline.png)
   ![Dope Sheet open | The Dope Sheet open at the bottom: its header shows the diamond Editor Type button, a Dope Sheet menu, then View, Select, Marker, Channel, Key. A row of diamonds sits at frames 1, 7, 13, 19 and 25](../../assets/blender5.3/shots/dope-sheet-open-piranha-keys.png)
5. With the mouse over the Dope Sheet, use the Dope Sheet's own **Select → All** (Shortcut: A), not the 3D Viewport's. Every diamond turns orange. (Dragging a box around them works too.)
6. **Copy forward:** choose **Key → Duplicate** (Shortcut: Shift+D). Move the mouse a little to the right, so you can see the copies slide, then type `24` and press **Enter**. No X is needed: in the Dope Sheet keys only move sideways. A copy of the walk now sits from frame 25 to 49, and it is still selected.
7. Do **Key → Duplicate**, move the mouse a little, type `24`, **Enter** two more times. The diamonds now run all the way to frame 97.

```panel
Copy forward:
Copy 1 | Shift+D · move the mouse · 24 · Enter
Copy 2 | Shift+D · move the mouse · 24 · Enter
Copy 3 | Shift+D · move the mouse · 24 · Enter
```

8. Click **Play** ![Play icon](../../assets/blender5.3/svg/icon-play.svg): the legs step for all 96 frames without stopping. At 24 frames a second, that's 4 seconds. The one diamond at 97 is past the end and never plays, so leave it.
9. **Now move it:** go back to **Object Mode** ![Object Mode icon](../../assets/blender5.3/svg/icon-object-mode.svg), with Armature still selected. At frame `1`, in the Item tab set **Location Y** to `0`, hover over it and choose **Object → Animation → Insert Keyframe** (Shortcut: I). At frame `96`, set **Location Y** to `-2` and keyframe again. The spider walks towards you while its legs step.
10. **Get the Timeline back:** click the **Editor Type** button again (far left of the header, now showing the Dope Sheet's diamond icon ![Dope Sheet icon: diamonds](../../assets/blender5.3/icon-editor-dope-sheet.png)), and under **Animation** choose **Timeline** ![Timeline icon](../../assets/blender5.3/icon-editor-timeline.png). The frame numbers and **Play** ![Play icon](../../assets/blender5.3/svg/icon-play.svg) button come back. Drag the line back down if you like.

> **Copy first, move second:** if you keyframe Location Y before copying, step 6 copies those keys too and the spider jumps back and forth.

- [ ] The diamonds in the Dope Sheet run to frame 97
- [ ] The legs step for all 96 frames and the spider walks forward

### Colour

1. **Hide the bones:** click the eye ![Eye icon](../../assets/blender5.3/icon-hide-in-viewport.png) next to **Armature** in the Outliner, so they're out of the way. Turn it back on later when you need the bones.
2. In **Object Mode** ![Object Mode icon](../../assets/blender5.3/svg/icon-object-mode.svg), click **Spider** in the Outliner, so only the spider is outlined in orange. (Don't use Select → All here: a new material only goes on the active object.)
3. In the Properties editor, click the **Material** tab ![Material tab](../../assets/blender5.3/icon-tab-material.png) (the red sphere near the bottom), then click **New**. Double-click the material's name, type `Spider Body` and press **Enter**.
4. Click the **Base Color** box, choose **Hex**, type `3B2A1E` (dark brown) and press **Enter**. Or pick any colour you like.
5. **Red marks:** click **+** beside the material slot list to add a second slot, then click **New**. Name it `Red Mark` and set its **Base Color** **Hex** to `C8102E`.
6. Choose **Edit Mode** ![Edit Mode icon](../../assets/blender5.3/svg/icon-mode-edit.svg) (Shortcut: Tab), then click **Face** select ![Face select icon](../../assets/blender5.3/icon-select-face.png) at the top left of the 3D Viewport (Shortcut: 3). Choose **Select → None** (Shortcut: Alt+A), so nothing is highlighted.
7. Click a face where you want red: an eye, or the hourglass under the abdomen. Hold **Shift** and click to add more faces.
8. **Mirror it:** choose **Select → Select Mirror** (Shortcut: Shift+Ctrl+M). The selection jumps to the other side. Open the small panel at the bottom left of the 3D Viewport and tick **Extend**, so both sides stay selected.
9. In the Material tab ![Material tab](../../assets/blender5.3/icon-tab-material.png), click the **Red Mark** slot, then click **Assign**.
10. To see the colours, click **Material Preview** ![Material Preview icon](../../assets/blender5.3/icon-shading-material-preview.png), the third shading sphere at the top right of the 3D Viewport. The spider is brown with red marks.
11. **Get creative:** change the colours to your own, or add more slots for stripes on the legs, a pattern on the abdomen or bright eyes.

| Material | Hex | Goes on |
| --- | --- | --- |
| Spider Body | `3B2A1E` | the whole spider |
| Red Mark | `C8102E` | eyes, hourglass, or faces you pick |

**Quick notes:** body colour first, then a second slot, pick faces in Edit Mode, Select Mirror with Extend, Assign. Any colours are fine.

- [ ] In Material Preview the spider is brown
- [ ] The red faces are red on both sides

## Troubleshooting

| Problem | Fix |
| --- | --- |
| The spider is on its back or face | Undo and import again with the default settings (**Forward −Z**, **Up Y**). |
| A new bone appeared inside an old one | Move the 3D Cursor out in front of the spider (View tab → 3D Cursor → Location Y `-1.8`) before **Add → Single Bone** ![Single Bone icon: a white bone](../../assets/blender5.3/icon-add-single-bone.png). |
| A new bone appeared at the wrong place | Click the middle of the bone so the whole bone lights up, then type its **Head** and **Tail** again in the Item tab. Edit Mode must be on. |
| The lower bone is pointing the wrong way | That's fine until you type its **Tail**. Click the bone and type the Tail numbers again. |
| Symmetrize did nothing | The names must end in **.L**. Rename with **Edit → Rename Active Item** (Shortcut: F2), then **Select → All** (Shortcut: A) and Symmetrize again. |
| The right side got two sets of bones | Symmetrize ran twice. Undo once. |
| Parent → With Automatic Weights is missing | Click Spider first, then Ctrl-click the Armature in the Outliner. |
| A leg swings forward, backward or down instead of lifting with Rotation X | Its bone has the wrong twist. Do **4B** again: **Edit Mode** ![Edit Mode icon](../../assets/blender5.3/svg/icon-mode-edit.svg), **Select → All**, **Armature → Bone Roll → Recalculate Roll → Global +Z Axis**. Then set the rotations again. |
| **Armature** ended up *under* **Spider** in the Outliner, and the legs don't follow the bones | Spider became the parent because Armature wasn't the active one. Click **Armature** and choose **Object → Parent → Clear Parent** (Shortcut: Alt+P). Then click **Spider** in the Outliner, **Ctrl**-click **Armature**, and choose **Object → Parent → With Automatic Weights** again. |
| The legs go down into the floor | Use `-25` instead of `25`. |
| Only one leg lifted | Type the value with **Alt+Enter**, not Enter, so all selected bones change. |
| The walk jumps at the end | **End** must be `24`, one less than the last keyframe (25). |
| You can't click the Armature, or Pose Mode won't come on | The Armature is hidden. Check the eye ![Eye icon](../../assets/blender5.3/icon-hide-in-viewport.png) next to **Armature** in the Outliner and click it so the bones show again. |
| With End at 96, the legs stop after frame 25 | The walk keys only go to 25. Copy them forward in the Dope Sheet (**Extra · Walk forward**, steps 3 to 7). |
| No diamonds show in the Dope Sheet | No bones are selected. In Pose Mode, hover over the 3D Viewport and choose **Select → All** (Shortcut: A). |
| Only the last diamond is orange | Use the Dope Sheet's own **Select → All** with the mouse over the Dope Sheet, or drag a box around all the diamonds. |
| The new material went on the wrong thing | Click **Spider** alone in the Outliner before clicking **New**. |
| A bone leans the wrong way, or twists on an axis the table doesn't use | It was turned by hand. **Select → All** (Shortcut: A), **Pose → Clear Transform → All**, then key the poses again from the table. |

Blender interface icons: © Blender Foundation and contributors, [CC BY-SA 4.0](https://creativecommons.org/licenses/by-sa/4.0/).
