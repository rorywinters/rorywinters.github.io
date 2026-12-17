---
status: approved
title: A Swaying Candle Flame
program: Blender 5.3
foldintro: yes
blurb: Your first rig. Put a chain of three bones inside a candle flame, let Blender bind the flame to them, then bend the bones and keyframe a gentle sway that loops. About 35 minutes.
---
A **rig** is a skeleton of **bones** inside a model. You move the bones, and the model bends with them. In this lesson you build the simplest rig there is: three bones in a row inside a candle flame. Then you animate the flame swaying. These steps are for Blender 5.3.

**The Blender 5.3 series:** [Interface 0 · Make an H Two Different Ways](../s01-sidebar-search-outliner/) · [Interface 1 · Create a Snowman: the Move, Scale and Transform Tools](../b01-snowman/) · Rigging 0 · A Swaying Candle Flame (this lesson) · [Rigging 1 · An Inflatable Tube Man](../r01-tube-man/) · [Rigging 2 · A Swimming Piranha](../r02-piranha-swim/) · [Rigging 3 · A Walking Spider](../r03-spider-walk/) · [Rigging 4 · Spider Control Circles](../r04-spider-control-circles/) · [Rigging 5 · Linked Legs: the Spider Walks in a Straight Line](../r05-spider-linked-legs-walk/) · [Interface and Modelling 0 · The New Quad Sphere](../s02-quad-sphere/) · [Interface and Modelling 1 · Exact Sizes in Edit Mode and Snapping to Origins](../s03-edit-dimensions-snap-origin/) · [Interface and Modelling 2 · Round Windows with Built-in Loop Tools](../s04-round-window-looptools/) · [Interface and Modelling 3 · Sticky Notes for Your Nodes: the Comment Node](../s11-comment-node-notes/) · [Effects and Editing 0 · Glow with Scene Effects: Bloom and Vignette](../s05-bloom-vignette-effects/) · [Effects and Editing 1 · A Film Look: Grain, Chromatic Aberration and Effect Order](../s06-film-look-effect-order/) · [Effects and Editing 2 · Make Your Own Scene Effect](../s20-make-your-own-scene-effect/) · [Effects and Editing 3 · Ripple Editing in the Video Sequencer](../s07-ripple-editing/) · [Grease Pencil Drawing 0 · Grease Pencil: Fix Lines Without Leaving Draw Mode](../s15-grease-pencil-edit-while-drawing/) · [Grease Pencil Drawing 1 · Grease Pencil: The Carver Cookie Cutter](../s16-grease-pencil-carver/) · [Grease Pencil Drawing 2 · Grease Pencil: Fill Many Spaces and Gradient Colours](../s17-grease-pencil-multi-fill-gradient/) · [Cameras, Light and Shading 0 · Clay Renders with Ray-Traced Shadows in Solid Mode](../s12-clay-shadows-solid-mode/) · [Cameras, Light and Shading 1 · A Sunset with the Sky Texture Sun](../s13-sunset-sky-sun-disc/) · [Cameras, Light and Shading 2 · Real-Time Cycles with the DLSS Denoiser](../s14-realtime-cycles-dlss/) · [Cameras, Light and Shading 3 · Fisheye and 360° Shots in EEVEE](../s08-eevee-fisheye-360/) · [Cameras, Light and Shading 4 · A Rainbow Prism with Glass Dispersion](../s09-glass-dispersion-rainbow/) · [Cameras, Light and Shading 5 · Frosted, Streaky Glass with Anisotropy](../s18-frosted-streaky-glass/) · [Cameras, Light and Shading 6 · Cartoon Shading with Material Lighting Nodes](../s10-toon-shading-light-nodes/) · [Animation 0 · Copy Animation from One Object to Another](../s19-copy-world-space-animation/) · [Animation 1 · Fix a Flipping Spin by Converting Rotation Modes](../s21-convert-rotation-modes/) · [Animation 2 · Spell Book 1 (Simple): Open the Cover and Light the Words](../s23-spell-book-open-glow/) · [Animation 3 · Spell Book 2 (Intermediate): Writing That Lights Up Letter by Letter](../s24-spell-book-write-on/) · [Animation 4 · Spell Book 3 (Expert): One Magic Dial, Drivers and a Rising Rune Circle](../s25-spell-book-magic-drivers/) · [Simulation and Geometry Nodes 0 · Waving Canadian Flag](../b02-waving-canadian-flag/)

### About this lesson

- **Learning objective:** We are learning to build a bone chain, bind a mesh to it and pose it to make an animation.
- **Prior knowledge:** [Interface Lesson 0 · Make an H Two Different Ways](../s01-sidebar-search-outliner/) (Edit Mode, typing values, extrude) and [Interface Lesson 1 · Create a Snowman](../b01-snowman/) (adding shapes, the tools, Front view)
- **File you need:** none. You start a new General file. (Short on time? [candle.obj](candle.obj) has the candle and the flame ready made, so you can skip the modelling. See the end of Part 1A.)
- **Time:** about 35 minutes

### Success criteria

- I can add an armature and extrude a chain of bones of exact lengths.
- I can bind a mesh to an armature so the bones bend it.
- I can bend bones in Pose Mode and keyframe them into a looping animation.

### Key vocabulary

| Word | Meaning |
| --- | --- |
| **Armature** | The rig object. It holds the bones. |
| **Bone** | One piece of the skeleton. It has a **head** (the fat end) and a **tail** (the thin end). |
| **Chain** | Bones joined end to end, each one starting where the last one ends. |
| **Parent** | The object that leads. When the armature is the flame's parent, the flame follows the bones. |
| **Automatic Weights** | Blender works out how much each bone bends each part of the mesh. |
| **Pose Mode** ![Pose Mode icon](../../assets/blender5.3/svg/icon-mode-pose.svg) | The mode where you bend the bones to make poses. |
| **Keyframe** | A saved pose at one frame. Blender fills in the frames between keyframes. |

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
| **Mode** menu | 3D Viewport header, far left: ![Object Mode icon](../../assets/blender5.3/svg/icon-object-mode.svg) **Object Mode** ![Object Mode icon](../../assets/blender5.3/svg/icon-object-mode.svg), ![Edit Mode icon](../../assets/blender5.3/svg/icon-mode-edit.svg) **Edit Mode** ![Edit Mode icon](../../assets/blender5.3/svg/icon-mode-edit.svg), ![Pose Mode icon: a little figure](../../assets/blender5.3/svg/icon-mode-pose.svg) **Pose Mode** ![Pose Mode icon](../../assets/blender5.3/svg/icon-mode-pose.svg) |
| **Sidebar → Item** tab ![Item tab](../../assets/blender5.3/icon-sidebar-item-tab-flat.png) | Right edge of the 3D Viewport. **View → Sidebar** (Shortcut: N) |
| **Properties** editor | Bottom-right of the window. Its tabs run down its left edge. |
| **Armature data** tab ![Armature data tab: a little running figure](../../assets/blender5.3/icon-tab-armature-data.png) | Properties editor, when the armature is selected |
| **Timeline** | Along the bottom of the window, with the frame numbers and ![Play icon](../../assets/blender5.3/svg/icon-play.svg) Play |

### The candle parts

| Part | Dimensions X · Y · Z | Location X · Y · Z |
| --- | --- | --- |
| Candle (Cylinder) | 0.6 · 0.6 · 2 | 0 · 0 · 1 |
| Flame (UV Sphere) | 0.3 · 0.3 · 0.6 | 0 · 0 · 2.35 |
| Armature | 3 bones, each 0.2 tall | 0 · 0 · 2.05 |

### The sway

| Frame | Each bone's Rotation Z |
| --- | --- |
| 1 | 0° |
| 12 | 8° |
| 24 | -6° |
| 36 | 0° |

**Quick notes:** the flame sits on top of the 2 m candle, from 2.05 m to 2.65 m. The three bones fill it from bottom to top (0.2 + 0.2 + 0.2 = 0.6). Every bone bends the same amount, so the flame curves smoothly. Frame 36 matches frame 1, so the sway loops.

```brief
Part 1 · Candle and flame
1A · New file | Blender menu → Splash Screen → General · delete Cube · File → Save As candle_yourname · (skip ahead: import candle.obj)
1B · Candle | Add → Mesh → Cylinder | Dim 0.6 · 0.6 · 2 · Loc Z 1 · Object → Shade Auto Smooth
1C · Flame | Add → Mesh → UV Sphere | Dim 0.3 · 0.3 · 0.6 · Loc Z 2.35 · Object → Shade Smooth
Part 2 · The bone chain
2A · Armature | Object Mode · Add → Armature · In Front · View → Sidebar (N) · Item · Loc Z 2.05 · View → Frame Selected
2B · First bone | Edit Mode · Tail Z 0.2
2C · Chain | Armature → Extrude · Z · 0.2 · twice
2D · Names | Edit Mode · tick Names · Edit → Rename Active Item (F2) · Flame1, Flame2, Flame3
Part 3 · Bind the flame
3 · Parent | Object Mode · Flame, then Ctrl-click Armature in the Outliner · Object → Parent → With Automatic Weights
Part 4 · Bend it
4 · Pose | Pose Mode · Select → All · Rotation mode XYZ Euler · Z 8° (Alt+Enter)
Part 5 · Animate the sway
5A · Keys | Frame 1 · 12 · 24 · 36 · Pose → Animation → Insert Keyframe
5B · Loop | End 35 · Play · eye next to Armature hides the bones
Extra · Finished early? (optional)
Glow | Object Mode · Flame · Material: orange FF8A1E, Emission Strength 5 · Candle F4EFE6 · Rendered
Keep swaying | End 96 · Pose Mode · Select → All · Dope Sheet · Select → All · Key → Duplicate 35 (2 times)
```

## Part 1 · Make the candle and the flame

### 1A · Start a new file

1. Double-click the **Blender 5.3** shortcut ![Blender 5.3 desktop shortcut](../../assets/blender5.3/icon-desktop-shortcut.png). On the splash screen, under **New File**, click **General**.
2. Click the cube and choose **Object → Delete** ![Delete icon](../../assets/blender5.3/icon-delete-x.png). (Shortcut: X)
3. **Save and name it now, before you build anything.** Choose **File → Save As** (Shortcut: Shift+Ctrl+S). In the file window, open your folder, type `candle_yourname` in the name box at the bottom and click **Save As**. The title bar at the top of Blender now shows candle_yourname.

> **Good habit:** name and save your file first, then press **File → Save** (Shortcut: Ctrl+S) every few minutes. If Blender crashes, you lose minutes, not the whole lesson.

- [ ] The title bar shows candle_yourname

> **Want to skip the modelling? (optional)** If you have already made the candle and the flame before, or you are short on time, you can bring in a ready-made one instead of doing 1B and 1C:
>
> 1. Download [candle.obj](candle.obj) and save it in your folder. It is free to use (CC0).
> 2. Choose **File → Import → Wavefront (.obj)**. Find **candle.obj**, click it, and click **Import Wavefront OBJ**. Leave the settings as they are.
> 3. You see a candle with an oval flame on top. The Outliner shows **Candle** and **Flame**, already named and shaded smooth, at the same sizes and places as the parts table.
> 4. Choose **File → Save** (Shortcut: Ctrl+S), then go straight to **Part 2 · Build the bone chain**.

![Ready-made candle | The ready-made candle: a pale candle 2 m tall with an orange oval flame sitting just above its top](candle-preview.png)

### 1B · The candle

1. Choose **Add → Mesh** ![Mesh icon](../../assets/blender5.3/svg/icon-add-mesh.svg) **→ Cylinder** ![Cylinder icon](../../assets/blender5.3/svg/icon-mesh-cylinder.svg). (Shortcut: Shift+A)
2. Open **View → Sidebar** (Shortcut: N), click the **Item** tab ![Item tab](../../assets/blender5.3/icon-sidebar-item-tab-flat.png) and set **Location** and **Dimensions**. A tall candle stands on the grid.

```panel
Location:
X | 0 m
Y | 0 m
Z | 1 m
```

```panel
Dimensions:
X | 0.6 m
Y | 0.6 m
Z | 2 m
```

3. Choose **Object → Shade Auto Smooth**. The candle's sides turn smooth, but the edge around its top stays sharp. (Use Shade Auto Smooth, not Shade Smooth. Plain Shade Smooth makes the top edge look dark and melted.)

### 1C · The flame

1. Choose **Add → Mesh → UV Sphere** ![UV Sphere icon](../../assets/blender5.3/svg/icon-mesh-uv-sphere.svg). (Shortcut: Shift+A)
2. Set **Location** and **Dimensions**. A small oval flame sits on top of the candle.

```panel
Location:
X | 0 m
Y | 0 m
Z | 2.35 m
```

```panel
Dimensions:
X | 0.3 m
Y | 0.3 m
Z | 0.6 m
```

3. Choose **Object → Shade Smooth**. The flame's flat faces turn smooth.
4. Name them: click each in the Outliner and choose **Edit → Rename Active Item** (Shortcut: F2): `Candle` and `Flame`.

- [ ] A candle with an oval flame sitting just above its top
- [ ] The candle's sides look smooth and its top edge is still crisp
- [ ] The Outliner lists Candle and Flame

## Part 2 · Build the bone chain

### 2A · Add the armature

1. **Object Mode first:** look at the **Mode** menu at the top left of the 3D Viewport. If it doesn't say **Object Mode** ![Object Mode icon](../../assets/blender5.3/svg/icon-object-mode.svg), open it and choose **Object Mode**. (Shortcut: Tab) In Edit Mode the **Add** menu only lists mesh shapes, so **Armature** isn't there.

- [ ] The Mode menu says **Object Mode**

2. Choose **Add → Armature** ![Armature icon: a little running figure](../../assets/blender5.3/svg/icon-add-armature.svg). (Shortcut: Shift+A) **Armature** appears in the Outliner. The bone itself is at the middle of the grid, hidden inside the candle, so you can't see it yet.
3. In the **Properties** editor, click the **Armature data** tab ![Armature data tab](../../assets/blender5.3/icon-tab-armature-data.png). Click the **>** arrow beside **Viewport Display** to open it, then tick **In Front** ![In Front ticked](../../assets/blender5.3/icon-in-front-ticked.png). The bone now shows through the candle.

![Armature panels | The Armature data tab (running figure, highlighted on the left) with its panels closed: Motion Paths, Viewport Display, Inverse Kinematics, Selection Sets, Animation, Custom Properties](../../assets/blender5.3/shots/armature-data-tab-panels.png)

![In Front | Viewport Display opened: under Show are Names, Shapes, Bone Colors and In Front. Tick In Front](../../assets/blender5.3/shots/armature-viewport-display-in-front.png)
4. Open the Sidebar with **View → Sidebar** (Shortcut: N), if it isn't already showing on the right side of the 3D Viewport. Click its **Item** tab ![Item tab](../../assets/blender5.3/icon-sidebar-item-tab-flat.png) and set the Armature's **Location**. You can watch the bone jump up to the bottom of the flame.

```panel
Location:
X | 0 m
Y | 0 m
Z | 2.05 m
```

5. Get a closer look at the flame. Choose **View → Frame Selected** (Shortcut: Numpad .). The view zooms in on the bone and flame.

@fold Need help moving the view?
- To zoom in or out more, drag up or down on the **Zoom** button ![Zoom button: a magnifying glass](../../assets/blender5.3/icon-nav-zoom.png) at the right of the 3D Viewport (Shortcut: mouse wheel).
- To slide the view, drag on the **Pan** button ![Pan button: a hand](../../assets/blender5.3/icon-nav-pan.png) just under it (Shortcut: Shift + middle mouse drag).
@endfold

**Check:** the bone's bottom sits at the bottom of the flame. If it's down at the bottom of the candle, you were in Edit Mode: open the **Mode** menu, choose **Object Mode** ![Object Mode icon](../../assets/blender5.3/svg/icon-object-mode.svg) (Shortcut: Tab) and set **Location Z** to `2.05` again.

The bone is 1 m tall, much taller than the flame. You fix that next.

### 2B · Make the first bone short

1. With the armature selected, open the **Mode** menu and choose **Edit Mode** ![Edit Mode icon](../../assets/blender5.3/svg/icon-mode-edit.svg). (Shortcut: Tab)
2. Click the bone's thin top end, its **tail** (the small ball at the top). It lights up.
3. In the Item tab, under **Tail**, set the values. The bone shrinks to 0.2 m.

```panel
Tail:
X | 0 m
Y | 0 m
Z | 0.2 m
```

The Tail values are measured from the armature's Location, so `0.2` means 0.2 m above the bottom of the flame.

### 2C · Extrude two more bones

1. With the tail still selected, choose **Armature → Extrude**. (Shortcut: E) A new bone grows out of the tail and follows the mouse.
   ![Armature menu | The Armature menu in Edit Mode, with Extrude (E) near the top](../../assets/blender5.3/shots/armature-menu-edit-mode.png)
2. Press **Z** so it only goes straight up, type `0.2` and press **Enter**. A second bone stands on the first.
3. Do it once more: **Armature → Extrude** (Shortcut: E), **Z**, `0.2`, **Enter**. Three bones now reach the top of the flame.
4. Go back to **Object Mode** ![Object Mode icon](../../assets/blender5.3/svg/icon-object-mode.svg) with the Mode menu (Shortcut: Tab).

- [ ] Three short bones stand inside the flame, end to end, from bottom to top
- [ ] The bones show through the flame (In Front)

### 2D · Name the bones

Every bone gets a name, so you can tell them apart. Blender's own names (Bone, Bone.001, Bone.002) tell you nothing. Naming bones is a habit you'll use in every rig.

1. Click **Armature** in the Outliner and choose **Edit Mode** ![Edit Mode icon](../../assets/blender5.3/svg/icon-mode-edit.svg). (Shortcut: Tab)
2. In the **Armature data** tab ![Armature data tab](../../assets/blender5.3/icon-tab-armature-data.png), under **Viewport Display**, tick **Names**. Each bone now shows its name in the viewport: **Bone**, **Bone.001** and **Bone.002**, bottom to top.
   ![Three bones | Three bones inside the candle flame showing Blender's own names: Bone at the bottom, Bone.001 in the middle, Bone.002 at the top](../../assets/blender5.3/shots/candle-three-bones-default-names.png)
   ![Names and In Front | Viewport Display with Names and In Front ticked (Shapes and Bone Colors stay ticked)](../../assets/blender5.3/shots/armature-viewport-display-names-in-front.png)
3. Click the middle of the bottom bone. Choose **Edit → Rename Active Item** (Shortcut: F2), type `Flame1` and press **Enter**. Its name in the viewport changes to Flame1.
4. Do the same for the middle bone (`Flame2`) and the top bone (`Flame3`).
   ![Bones renamed | The three bones renamed: Flame1 at the bottom, Flame2 in the middle, Flame3 at the top of the flame](../../assets/blender5.3/shots/candle-bones-named-flame1-3.png)
5. Go back to **Object Mode** ![Object Mode icon](../../assets/blender5.3/svg/icon-object-mode.svg). (Shortcut: Tab)

- [ ] The bones show the names Flame1, Flame2 and Flame3, bottom to top

## Part 3 · Bind the flame to the bones

1. **Check you are in Object Mode.** Open the **Mode** menu at the top left of the 3D Viewport. If it says **Edit Mode** ![Edit Mode icon](../../assets/blender5.3/svg/icon-mode-edit.svg) or **Pose Mode** ![Pose Mode icon](../../assets/blender5.3/svg/icon-mode-pose.svg), choose **Object Mode** ![Object Mode icon](../../assets/blender5.3/svg/icon-object-mode.svg) (Shortcut: Tab, from Edit Mode). The **Parent** choice only shows in Object Mode's **Object** menu.
2. Click the **Flame** in the Outliner. Then hold **Ctrl** and click the **Armature** in the Outliner. The armature is now the last one selected (the **active** one, lighter highlight), which matters for the next step.
3. Choose **Object → Parent → With Automatic Weights**. (Shortcut: Ctrl+P) Nothing seems to move, but in the Outliner the Flame now sits under the Armature.

> **What changed:** the Flame moved under the Armature in the Outliner. Blender also gave each part of the flame a weight for each bone, so the bones can bend it.

- [ ] In the Outliner, Flame is tucked under Armature

## Part 4 · Bend the flame

1. Click the **Armature**. Open the **Mode** menu and choose **Pose Mode** ![Pose Mode icon](../../assets/blender5.3/svg/icon-mode-pose.svg). (Shortcut: Ctrl+Tab) The bones turn blue-grey.
2. Choose **Select → All**. (Shortcut: A) All three bones light up.
3. In the Item tab, find **Rotation**. Next to it, change the **Mode** box from **Quaternion (WXYZ)** to **XYZ Euler**. Do this for all three bones: hold **Alt** while you pick it. The box now shows X, Y and Z.
4. Double-click the **Z** box under Rotation, type `8`, and press **Alt+Enter** (not just Enter). Every selected bone turns 8°, and the flame curves to the side like it is blowing in a draft.

> **Why Z, not Y?** A bone's own **Y** axis runs along its length, so turning Y only twists the bone and the round flame looks the same. **Z** tips it to the side.

> **Pick the right one:** **Alt+Enter** sets the value on every selected bone. Plain **Enter** only sets the last one you clicked.

- [ ] The flame bends smoothly to one side
- [ ] All three bones lean, not just one

## Part 5 · Animate the sway

### 5A · Keyframe four poses

Use the sway table. For each row:

1. In the **Timeline**, click the frame number box and type the frame (start with `1`).
2. With all three bones selected, set **Rotation Z** with **Alt+Enter**.
3. Choose **Pose → Animation → Insert Keyframe**. (Shortcut: I) Small diamonds appear in the Timeline at that frame.

```panel
Frame 1:
Rotation Z | 0°
```

```panel
Frame 12:
Rotation Z | 8°
```

```panel
Frame 24:
Rotation Z | -6°
```

```panel
Frame 36:
Rotation Z | 0°
```

### 5B · Loop and play

1. In the Timeline, set **End** to `35`. Frame 36 is the same as frame 1, so stopping at 35 makes the loop smooth.
2. Click **Play** ![Play icon](../../assets/blender5.3/svg/icon-play.svg) in the Timeline. (Shortcut: Space) The flame sways one way, then the other, over and over.
3. **Watch it without the bones:** click the eye ![Eye icon](../../assets/blender5.3/icon-hide-in-viewport.png) next to **Armature** in the Outliner (a plain click, not Ctrl). The bones disappear and you see just the flame. The flame keeps moving: hiding the bones doesn't stop the animation, and bones never show in a render anyway.
4. Click **Play** ![Play icon](../../assets/blender5.3/svg/icon-play.svg) again to stop. Save with **File → Save** (Shortcut: Ctrl+S). It saves over candle_yourname, the file you named at the start.

- [ ] The flame sways and loops without a jump
- [ ] With the Armature hidden, you see only the flame, still moving
- [ ] The file is saved

## Extra · Finished early?

Optional.

### Glow and candle colour

Make the flame glow.

1. **Object Mode first:** the lesson ended in Pose Mode. Open the **Mode** menu at the top left of the 3D Viewport and choose **Object Mode** ![Object Mode icon](../../assets/blender5.3/svg/icon-object-mode.svg). (Shortcut: Ctrl+Tab) The Mode menu now says Object Mode.
2. Click **Flame** in the Outliner, so only the flame is outlined in orange.
3. In the **Material** tab ![Material tab](../../assets/blender5.3/icon-tab-material.png) in the Properties editor, click **New**.
4. Click the **Base Color** box, choose the **Hex** tab and type `FF8A1E` (orange; click the code to copy it), then press **Enter**.
5. Click the **>** arrow beside **Emission** to open it. Set **Color** to the same `FF8A1E` (Hex) and **Strength** to `5`. In Solid view the flame turns a pale orange but doesn't glow yet; the candle is still grey.
   ![Flame in Solid view | Solid view: the flame is pale orange on top of a grey candle, before the candle is coloured and before Rendered view](../../assets/blender5.3/shots/candle-flame-coloured-solid-view.png)
6. **Candle colour:** click **Candle** in the Outliner, so only the candle is outlined in orange. In the **Material** tab, click **New**.
7. Click the **Base Color** box, choose the **Hex** tab and type `F4EFE6` (a warm, waxy white; click the code to copy it), then press **Enter**. Leave Emission alone: only the flame glows.
8. Click the **Rendered** ![Rendered icon](../../assets/blender5.3/icon-shading-rendered.png) shading button, top right of the 3D Viewport. The flame glows orange on top of a whitish candle.

| Material | Hex | Goes on |
| --- | --- | --- |
| Flame | `FF8A1E` · Emission `FF8A1E`, Strength 5 | the flame |
| Candle | `F4EFE6` | the candle |

- [ ] The Mode menu says Object Mode
- [ ] In Rendered view the flame glows orange and the candle is whitish

### Keep swaying

The sway you keyed only runs from frame 1 to 36. To keep it going for 96 frames (4 seconds), copy it forward in the Dope Sheet.

1. **Show the bones again:** the bones are hidden from the end of the lesson. Click the eye ![Eye icon](../../assets/blender5.3/icon-hide-in-viewport.png) next to **Armature** in the Outliner, so the bones come back. You can't click or pose a hidden armature. Go to **Object Mode** ![Object Mode icon](../../assets/blender5.3/svg/icon-object-mode.svg) and click **Armature** in the Outliner. In the Timeline, set **End** to `96`. Click **Play** ![Play icon](../../assets/blender5.3/svg/icon-play.svg): it sways until frame 36, then stops still. Stop it.
2. Choose **Pose Mode** ![Pose Mode icon](../../assets/blender5.3/svg/icon-mode-pose.svg) (Shortcut: Ctrl+Tab). With the mouse over the 3D Viewport, choose **Select → All** (Shortcut: A). Every bone turns blue. The Dope Sheet only shows keys for selected bones, so this makes the diamonds appear.
3. **Open the Dope Sheet.** The Timeline along the bottom becomes the Dope Sheet, which shows every key as a diamond, one row per bone:
   - **Make the bottom area taller first.** Hover over the line between the 3D Viewport and the Timeline until the pointer turns into a double arrow, then drag it up about a third of the screen. There's now room for a row per bone.
   - **Find the Editor Type button.** It's the very first button at the **far left of the Timeline's header** (the strip with **View**, **Marker**, **Playback** and the play buttons). It shows a small clock with a tiny down arrow beside it: ![Editor Type button: a small clock with a down arrow](../../assets/blender5.3/icon-editor-type-timeline.png)
   - **Click it.** A big menu opens above it, with columns headed **General**, **Animation**, **Scripting** and **Data**. **Timeline** is highlighted in blue under Animation, because that's the editor you're in now.
   - Under **Animation**, click **Dope Sheet** ![Dope Sheet icon: diamonds](../../assets/blender5.3/icon-editor-dope-sheet.png), the first item, just above Timeline. The header changes: after the diamond button there's a **Dope Sheet** menu, then **View**, **Select**, **Marker**, **Channel** and **Key**, and **Playback** moves down to its own strip. A row of diamonds shows one diamond for each frame you keyed.
   - **Can't see the diamonds?** The bones must still be selected in **Pose Mode** in the 3D Viewport (step above). Hover over the Dope Sheet and choose **View → Frame All** (Shortcut: Home) to bring them into view.
   ![Editor Type menu | The Editor Type menu opened from the Timeline: columns General, Animation (Dope Sheet, Timeline, Graph Editor, Drivers, Nonlinear Animation), Scripting and Data. Timeline is highlighted; Dope Sheet is just above it](../../assets/blender5.3/shots/editor-type-menu-timeline.png)
   ![Dope Sheet open | The Dope Sheet open at the bottom: its header shows the diamond Editor Type button, a Dope Sheet menu, then View, Select, Marker, Channel, Key. A row of diamonds sits at frames 1, 7, 13, 19 and 25](../../assets/blender5.3/shots/dope-sheet-open-piranha-keys.png)
4. With the mouse over the Dope Sheet, use the Dope Sheet's own **Select → All** (Shortcut: A), not the 3D Viewport's. Every diamond turns orange.
5. **Copy forward:** choose **Key → Duplicate** (Shortcut: Shift+D). Move the mouse a little to the right, so you can see the copies slide, then type `35` and press **Enter**. A copy now sits from frame 36 to 71, and it is still selected. (35 is the length of one loop: frame 36 is the same pose as frame 1.)
6. Do **Key → Duplicate**, move the mouse a little, type `35`, **Enter** one more time. The diamonds now run to frame 106.

```panel
Copy forward:
Copy 1 | Shift+D · move the mouse · 35 · Enter
Copy 2 | Shift+D · move the mouse · 35 · Enter
```

7. Click **Play** ![Play icon](../../assets/blender5.3/svg/icon-play.svg): it sways for all 96 frames without stopping. Keys past frame 96 never play, so leave them.
8. **Get the Timeline back:** click the **Editor Type** button again (far left of the header, now showing the Dope Sheet's diamond icon ![Dope Sheet icon: diamonds](../../assets/blender5.3/icon-editor-dope-sheet.png)), and under **Animation** choose **Timeline** ![Timeline icon](../../assets/blender5.3/icon-editor-timeline.png). The frame numbers and **Play** ![Play icon](../../assets/blender5.3/svg/icon-play.svg) button come back. Drag the line back down if you like.

- [ ] The diamonds in the Dope Sheet run to frame 106
- [ ] It sways for all 96 frames without stopping

## Troubleshooting

| Problem | Fix |
| --- | --- |
| I can't see the bones | Armature data tab → **Viewport Display** → tick **In Front** ![In Front ticked](../../assets/blender5.3/icon-in-front-ticked.png). |
| The bone went sideways when I extruded | Press **Z** right after **Armature → Extrude**, before you type `0.2`. |
| Parent → With Automatic Weights isn't there | Click the Flame first, then Ctrl-click the Armature in the Outliner, so the armature is last. |
| The candle bends too | Only the Flame should be parented. In the Outliner, the Candle must not be under the Armature. |
| Only one bone moved | Use **Alt+Enter**, not Enter, after typing the rotation. |
| The Rotation box has four numbers (W X Y Z) | Change its Mode to **XYZ Euler**. |
| The sway jumps at the end | Set **End** to `35`, one less than the last keyframe. |
| With End at 96, the flame stops after frame 36 | The sway keys only go to 36. Copy them forward in the Dope Sheet (**Extra · Keep swaying**, steps 2 to 6). |
| You can't click the Armature, or Pose Mode won't come on | The Armature is hidden (you hid it to watch the flame). Click the eye ![Eye icon](../../assets/blender5.3/icon-hide-in-viewport.png) next to **Armature** in the Outliner. |

Blender interface icons: © Blender Foundation and contributors, [CC BY-SA 4.0](https://creativecommons.org/licenses/by-sa/4.0/).
