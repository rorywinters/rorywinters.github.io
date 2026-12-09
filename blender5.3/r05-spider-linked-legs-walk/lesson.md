---
title: "Linked Legs: the Spider Walks in a Straight Line"
program: Blender 5.3
foldintro: yes
blurb: Link the spider's legs with Copy Rotation so each leader ring moves three other legs, animate a whole walk with just two rings, loop it forever with Make Cyclic, and send the spider walking forward at a steady speed. About 45 minutes.
---
A spider walks by moving four legs at a time in a zigzag. In each group, every leg does the same thing at the same moment. So why animate all eight? In this lesson the small rings **copy** their group's big ring with a **Copy Rotation** constraint. You animate two rings, and all eight legs walk. Then the walk loops forever and the spider walks forward in a straight line at a steady speed. These steps are for Blender 5.3.

**The Blender 5.3 series:** [Interface 0 · Make an H Two Different Ways](../s01-sidebar-search-outliner/) · [Interface 1 · Create a Snowman: the Move, Scale and Transform Tools](../b01-snowman/) · [Rigging 0 · A Swaying Candle Flame](../r00-candle-flame/) · [Rigging 1 · An Inflatable Tube Man](../r01-tube-man/) · [Rigging 2 · A Swimming Piranha](../r02-piranha-swim/) · [Rigging 3 · A Walking Spider](../r03-spider-walk/) · [Rigging 4 · Spider Control Circles](../r04-spider-control-circles/) · Rigging 5 · Linked Legs: the Spider Walks in a Straight Line (this lesson)

### About this lesson

- **Learning objective:** We are learning to link bones with constraints so a few controls move a whole rig, and to make a looping walk travel in a straight line.
- **Prior knowledge:** [Rigging Lesson 4 · Spider Control Circles](../r04-spider-control-circles/). You need your saved file **spider_controls_yourname**, with red and blue rings on the legs.
- **Time:** about 45 minutes

### Success criteria

- I can add a **Copy Rotation** constraint so one bone copies another, and flip it for the other side of the body.
- I can keyframe a walk with two controls and loop it with **Make Cyclic**.
- I can move a character forward at a steady speed with **Linear** interpolation.

### Key vocabulary

| Word | Meaning |
| --- | --- |
| **Constraint** | A rule on a bone or object, such as "copy that bone's rotation". It works by itself, with no keyframes. |
| **Copy Rotation** | A constraint that makes a bone turn the same way as another bone. |
| **Invert** | Flips the copied turn. A right leg is a mirror image of a left leg, so it needs some turns flipped to move the same way. |
| **Make Cyclic** | Repeats a set of keyframes forever, so a short walk becomes a long one. |
| **Linear** | Keyframes joined by straight lines: the same speed the whole way, with no slowing down at the start and end. |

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
| **Mode** menu | 3D Viewport header, far left: ![Object Mode icon](../../assets/blender5.3/svg/icon-object-mode.svg) Object, ![Pose Mode icon: a little figure](../../assets/blender5.3/svg/icon-mode-pose.svg) Pose |
| **Bone Constraints** tab ![Bone Constraints tab](../../assets/blender5.3/icon-tab-bone-constraints.png) | Properties editor (right side), just below the **Bone** tab ![Bone tab](../../assets/blender5.3/icon-tab-bone.png), in Pose Mode |
| **Item** tab ![Item tab](../../assets/blender5.3/icon-sidebar-item-tab-flat.png) | Sidebar on the right of the 3D Viewport (**View → Sidebar**, Shortcut: N) |
| **Timeline** | Along the bottom, with ![Play icon](../../assets/blender5.3/svg/icon-play.svg) Play |
| **Graph Editor** | Change the Timeline: **Editor Type** dropdown, top-left corner of the Timeline → **Graph Editor** |

### Who copies whom

| Follower (small ring) | Copies (big ring) | Invert Y and Z? |
| --- | --- | --- |
| **Leg3.L** (red) | Leg1.L | No |
| **Leg2.R** (red) | Leg1.L | Yes |
| **Leg4.R** (red) | Leg1.L | Yes |
| **Leg4.L** (blue) | Leg2.L | No |
| **Leg1.R** (blue) | Leg2.L | Yes |
| **Leg3.R** (blue) | Leg2.L | Yes |

**Quick notes:** red rings copy the big red ring (**Leg1.L**), blue rings copy the big blue ring (**Leg2.L**). Every constraint uses **Local Space** for both Target and Owner. Right-side (**.R**) legs tick **Invert Y** and **Invert Z**, because they are mirror images.

### The walk

You key only the two big rings. **X** lifts a leg, **Z** swings it (`-20` forward, `20` back).

| Frame | Leg1.L (big red) X · Z | Leg2.L (big blue) X · Z | What happens |
| --- | --- | --- | --- |
| 1 | 0 · 20 | 0 · -20 | Red legs back, blue legs forward |
| 7 | 20 · 0 | 0 · 0 | Red legs up in the air |
| 13 | 0 · -20 | 0 · 20 | Red legs land in front, blue legs back |
| 19 | 0 · 0 | 20 · 0 | Blue legs up in the air |
| 25 | 0 · 20 | 0 · -20 | Same as frame 1 |

**Quick notes:** a leg in the air swings forward; a leg on the ground pushes back. That push is what moves a spider forward. Frame 25 matches frame 1, so the walk loops.

```brief
Part 1 · Open your spider
1 · Open, Save As | spider_controls_yourname · Save As spider_walk_yourname
Part 2 · Link the legs
2A · First follower | Pose Mode · Leg3.L · Bone Constraints tab · Copy Rotation · Target Armature · Bone Leg1.L · Local Space ↔ Local Space
2B · Right side | Leg2.R, Leg4.R · same, copy Leg1.L · Invert Y, Z
2C · Blue group | Leg4.L copies Leg2.L · Leg1.R, Leg3.R copy Leg2.L · Invert Y, Z
2D · Test | Leg1.L Rotation X 20 · four legs lift · Clear Transform
Part 3 · Key the walk
3 · Two rings | frames 1, 7, 13, 19, 25 · Leg1.L and Leg2.L X and Z · Insert Keyframe
Part 4 · Loop it
4 · Make Cyclic | Graph Editor · Select → All · Channel → Extrapolation Mode → Make Cyclic · End 96
Part 5 · Straight line
5A · Travel | Select → None · Object Mode · frame 1 Location Y 0 · frame 97 Location Y −2 · Insert Keyframe
5B · Steady speed | Graph Editor · Select → All · Key → Interpolation Mode → Linear · Play · Save
Extra · Finished early? (optional)
Longer walk, ground | End 192 · frame 193 Y −4 · Add → Mesh → Plane floor
```

## Part 1 · Open your spider

1. Choose **File → Open** (Shortcut: Ctrl+O), find **spider_controls_yourname** from Rigging 4 and click **Open**.
2. Choose **File → Save As** (Shortcut: Shift+Ctrl+S) and save it as `spider_walk_yourname`.

- [ ] The spider shows its green body ring and red and blue leg rings
- [ ] The title bar says spider_walk_yourname

## Part 2 · Link the legs

### 2A · The first follower

1. Click the **Armature** (or any ring), then choose **Pose Mode** ![Pose Mode icon](../../assets/blender5.3/svg/icon-mode-pose.svg). (Shortcut: Ctrl+Tab)
2. Click the small red ring on **Leg3.L** (third leg on the left). Its name shows in the viewport.
3. Click the **Bone Constraints** tab ![Bone Constraints tab](../../assets/blender5.3/icon-tab-bone-constraints.png) in the Properties editor.
4. Click **Add Bone Constraint** and choose **Copy Rotation** (in the **Transform** column). A Copy Rotation panel appears. Its name is red because it has no target yet.
5. Click the **Target** box and choose **Armature**. A **Bone** box appears under it.
6. Click the **Bone** box and choose **Leg1.L**.
7. Set **Target** (space) to **Local Space** and **Owner** (space) to **Local Space**. These two dropdowns are near the bottom of the panel, beside a ↔ arrow. Leave **Mix** on **Replace**.

> **What changed:** Leg3.L now turns whenever Leg1.L turns. Leg1.L isn't turned yet, so nothing moves. You test it in 2D.

- [ ] Leg3.L has a Copy Rotation constraint with Target Armature, Bone Leg1.L, Local Space ↔ Local Space

### 2B · The right-side red legs

1. Click the small red ring on **Leg2.R** (second leg on the right).
2. Add a **Copy Rotation** the same way: **Target** **Armature**, **Bone** **Leg1.L**, **Local Space** ↔ **Local Space**.
3. On the **Invert** row, tick **Y** and **Z**. Leave **X** unticked.
4. Do the same for **Leg4.R** (back leg on the right): **Bone** **Leg1.L**, **Local Space** ↔ **Local Space**, **Invert Y** and **Z** ticked.

> **Pick the right one:** tick **Invert**, not **Axis**. **Axis X, Y, Z** must all stay ticked, or that direction isn't copied at all.

- [ ] Leg2.R and Leg4.R copy Leg1.L, with Invert Y and Z ticked

### 2C · The blue group

Use the table **Who copies whom** at the top of the lesson.

1. Click the small blue ring on **Leg4.L**. Add **Copy Rotation**: **Target** **Armature**, **Bone** **Leg2.L**, **Local Space** ↔ **Local Space**. No Invert.
2. Click the small blue ring on **Leg1.R**. Add **Copy Rotation**: **Bone** **Leg2.L**, **Local Space** ↔ **Local Space**, **Invert Y** and **Z** ticked.
3. Click the small blue ring on **Leg3.R** and set it up exactly like Leg1.R.

- [ ] All six small rings have a Copy Rotation constraint
- [ ] The two big rings have none

### 2D · Test the links

1. Choose **View → Viewpoint → Front** (Shortcut: Numpad 1).
2. Click the big red ring on **Leg1.L**. In the **Item** tab ![Item tab](../../assets/blender5.3/icon-sidebar-item-tab-flat.png), make sure Rotation **Mode** says **XYZ Euler**, then set **Rotation X** to `20`. All four red legs lift together, two on each side, in a zigzag.
3. Choose **View → Viewpoint → Top** (Shortcut: Numpad 7). Set **Rotation Z** to `-20`. All four red legs swing towards the spider's eyes (the bottom of the screen).
4. Click the big blue ring on **Leg2.L** and try the same: the four blue legs move together.
5. Choose **Select → All** (Shortcut: A), then **Pose → Clear Transform → All**. Every leg goes back to standing.

> **Pick the right one:** if one right leg swings backward while the others swing forward, its **Invert Y** and **Z** ticks are missing. If a left leg swings the wrong way, untick them.

- [ ] Moving one big ring moved all four legs of its colour the same way
- [ ] All the legs are standing again

## Part 3 · Key the walk with two rings

Your file still has the Rigging 3 walk. You key over it at the same frames, so the old walk is replaced.

1. Type `1` in the Timeline frame box.
2. Click the big red ring (**Leg1.L**) and set **Rotation X** and **Rotation Z** from the table. Click the big blue ring (**Leg2.L**) and set its numbers.

```panel
Frame 1, Leg1.L (big red):
Rotation X | 0°
Rotation Z | 20°
```

```panel
Frame 1, Leg2.L (big blue):
Rotation X | 0°
Rotation Z | -20°
```

3. Click the big red ring, then **Shift**-click the big blue ring, so both are selected. Choose **Pose → Animation → Insert Keyframe** (Shortcut: I). Diamonds appear at frame 1.
4. Do the same for frames **7**, **13**, **19** and **25**, with the numbers from **The walk** table at the top of the lesson. Each time: type the frame, set the red ring, set the blue ring, select both, **Pose → Animation → Insert Keyframe** (Shortcut: I).

```panel
Frame 7:
Leg1.L X · Z | 20° · 0°
Leg2.L X · Z | 0° · 0°
```

```panel
Frame 13:
Leg1.L X · Z | 0° · -20°
Leg2.L X · Z | 0° · 20°
```

```panel
Frame 19:
Leg1.L X · Z | 0° · 0°
Leg2.L X · Z | 20° · 0°
```

```panel
Frame 25:
Leg1.L X · Z | 0° · 20°
Leg2.L X · Z | 0° · -20°
```

5. Set the Timeline **End** to `24` and click **Play** ![Play icon](../../assets/blender5.3/svg/icon-play.svg). (Shortcut: Space) The red legs lift and reach forward, then the blue legs do. The spider walks on the spot. Click **Play** ![Play icon](../../assets/blender5.3/svg/icon-play.svg) again to stop.

- [ ] Diamonds at frames 1, 7, 13, 19 and 25
- [ ] All eight legs walk, even though you only keyed two rings

## Part 4 · Loop the walk forever

1. Hover over the Timeline. Click the **Editor Type** dropdown in its top-left corner and choose **Graph Editor**. The Timeline becomes a graph with coloured wavy lines: the two big rings' rotations.
2. With the two big rings still selected, hover over the graph and choose **Select → All** (Shortcut: A). Every dot on the lines turns white or orange.
3. Choose **Channel → Extrapolation Mode → Make Cyclic (F-Modifier)**. (Shortcut: Shift+E) The wavy lines now carry on past frame 25, repeating forever.
4. Click the **Editor Type** dropdown again and choose **Timeline**.
5. Set **End** to `96`. Click **Play** ![Play icon](../../assets/blender5.3/svg/icon-play.svg): the spider walks on the spot for 96 frames without stopping.

- [ ] The legs keep walking all the way to frame 96

## Part 5 · Walk in a straight line

### 5A · Move the spider forward

1. In **Pose Mode** ![Pose Mode icon](../../assets/blender5.3/svg/icon-mode-pose.svg), choose **Select → None** (Shortcut: Alt+A). The rings go back to their own colours.
2. Choose **Object Mode** ![Object Mode icon](../../assets/blender5.3/svg/icon-object-mode.svg). (Shortcut: Ctrl+Tab) The Armature stays selected.
3. Type `1` in the frame box. In the **Item** tab, check **Location Y** is `0`. Choose **Object → Animation → Insert Keyframe** (Shortcut: I).
4. Type `97` in the frame box. Set **Location Y** to `-2`. The whole spider jumps 2 m towards the front. Choose **Object → Animation → Insert Keyframe** (Shortcut: I) again.

```panel
Armature Location (frame 97):
X | 0 m
Y | -2 m
Z | 0 m
```

- [ ] At frame 1 the spider is in the middle; at frame 97 it is 2 m in front

### 5B · A steady speed

Play it now and the spider starts slowly, speeds up, then slows down again. Blender eases in and out of every keyframe. A walk should be one steady speed.

1. Switch the Timeline to the **Graph Editor** (**Editor Type → Graph Editor**). You see the Location lines. The Y line is an S-shape.
2. Choose **Select → All** (Shortcut: A), then **Key → Interpolation Mode → Linear**. (Shortcut: T) The S-shape turns into a straight line.
3. Switch back with **Editor Type** ![Editor Type button: a small clock with a down arrow](../../assets/blender5.3/icon-editor-type-timeline.png) **→ Timeline**.
4. Click **Play** ![Play icon](../../assets/blender5.3/svg/icon-play.svg). The spider walks forward in a straight line at a steady speed, its legs stepping the whole way.
5. Choose **File → Save** (Shortcut: Ctrl+S).

> **Pick the right one:** watch the feet on the ground. If they slide forward along the grid, the spider travels too far: use `-1.6` at frame 97. If they slide backward, use `-2.4`.

- [ ] The spider walks forward at one steady speed
- [ ] The feet on the ground stay nearly still
- [ ] The file is saved

## Extra · Finished early?

Optional.

- **A longer walk:** set **End** to `192`. In Object Mode, at frame 193 set **Location Y** to `-4` and choose **Object → Animation → Insert Keyframe** (Shortcut: I). Make that key **Linear** too. The legs keep looping because of Make Cyclic.
- **A floor:** choose **Add → Mesh → Plane** ![Plane icon](../../assets/blender5.3/icon-mesh-plane.png) and set its size in the Item tab's **Dimensions** to X `4`, Y `8`. The spider now walks across a floor.

## Troubleshooting

| Problem | Fix |
| --- | --- |
| The constraint name stays red | Pick **Armature** in **Target**, then pick a bone in **Bone**. |
| A follower doesn't move at all | Check its **Bone** box names the right leader (**Leg1.L** for red, **Leg2.L** for blue). |
| A follower moves much more or less than its leader | Set both space dropdowns to **Local Space**. |
| One leg on the right swings the wrong way | Tick **Invert Y** and **Invert Z** on that leg. Left legs have no Invert. |
| Rotation X pushes the legs into the ground | Your bones still have their old twist. Do Part 2 of [Rigging 4](../r04-spider-control-circles/) (**Recalculate Roll → Global +Z Axis**). |
| The walk stops at frame 25 | Redo Part 4: **Graph Editor** → **Select → All** (Shortcut: A) → **Channel → Extrapolation Mode → Make Cyclic**. |
| The spider jumps back to the start partway through | Make Cyclic was put on the Location too. Undo back to before Part 5, or in the Graph Editor click the **Y Location** line and choose **Channel → Extrapolation Mode → Clear Cyclic**. |
| The legs walk stiffly after Linear | The leg lines got Linear too. Undo, choose **Select → None** in Pose Mode, then do 5B again. |
| The spider walks backwards | **Location Y** at frame 97 must be negative: `-2`. |

Blender interface icons: © Blender Foundation and contributors, [CC BY-SA 4.0](https://creativecommons.org/licenses/by-sa/4.0/).
