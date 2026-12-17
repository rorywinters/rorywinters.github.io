---
title: Spider Control Circles
program: Blender 5.3
foldintro: yes
blurb: Turn the walking spider's bones into easy-to-grab control circles. A big green ring for the body, red and blue rings on the legs (one colour for each walking group), and bigger rings on the two legs you will animate next lesson. About 35 minutes.
---
Animators don't click thin bones. They click **controls**: coloured circles that are big, easy to see and easy to grab. In this lesson you give the spider from Rigging 3 a big green ring around its body and a ring at every knee. The legs that lift together get the same colour. The two legs you will animate in the next lesson get bigger rings. These steps are for Blender 5.3.

**The Blender 5.3 series:** [Interface 0 · Make an H Two Different Ways](../s01-sidebar-search-outliner/) · [Interface 1 · Create a Snowman: the Move, Scale and Transform Tools](../b01-snowman/) · [Rigging 0 · A Swaying Candle Flame](../r00-candle-flame/) · [Rigging 1 · An Inflatable Tube Man](../r01-tube-man/) · [Rigging 2 · A Swimming Piranha](../r02-piranha-swim/) · [Rigging 3 · A Walking Spider](../r03-spider-walk/) · Rigging 4 · Spider Control Circles (this lesson) · [Rigging 5 · Linked Legs: the Spider Walks in a Straight Line](../r05-spider-linked-legs-walk/)

### About this lesson

- **Learning objective:** We are learning to make a rig easy to animate by drawing bones as coloured control circles of different sizes.
- **Prior knowledge:** [Rigging Lesson 3 · A Walking Spider](../r03-spider-walk/). You need your saved file **spider_yourname** with the spider bound to its 17 bones.
- **Time:** about 35 minutes

### Success criteria

- I can fix how bones are twisted with **Recalculate Roll**.
- I can draw a bone as a circle with **Custom Shape**, and change the circle's size and place.
- I can colour bones so the parts that move together match.

### Key vocabulary

| Word | Meaning |
| --- | --- |
| **Control** | A shape the animator clicks to move part of a rig. Here, each control is a bone drawn as a circle. |
| **Custom Shape** | A setting that draws a bone as any object you pick (here, a circle) instead of the usual bone shape. |
| **Roll** | How much a bone is twisted around its own length. It decides which way Rotation X and Z turn the bone. |
| **Leader** | The leg you animate. In the next lesson the other legs in its group copy it. Leaders get the big rings. |
| **Follower** | A leg that will copy its leader. Followers get the small rings. |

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
| **Armature data** tab ![Armature data tab](../../assets/blender5.3/icon-tab-armature-data.png) | Properties editor (right side), when the armature is selected: the green running figure |
| **Bone** tab ![Bone tab](../../assets/blender5.3/icon-tab-bone.png) | Properties editor, just below the Armature data tab: the green bone. It shows the settings of the bone you clicked last. |
| **Item** tab ![Item tab](../../assets/blender5.3/icon-sidebar-item-tab-flat.png) | Sidebar on the right of the 3D Viewport (**View → Sidebar**, Shortcut: N) |
| **Outliner** ![Outliner icon](../../assets/blender5.3/icon-editor-outliner.png) | Top right. Bones show under Armature when you click its arrow. |

### The two walking groups

A spider lifts four legs at a time, in a zigzag. Each group gets one colour. In each group, one leg is the **leader** (big ring) and three are **followers** (small rings).

| Group | Colour | Leader (big ring) | Followers (small rings) |
| --- | --- | --- | --- |
| A | Red `E02020` | **Leg1.L** | Leg3.L, Leg2.R, Leg4.R |
| B | Blue `2060FF` | **Leg2.L** | Leg4.L, Leg1.R, Leg3.R |
| Body | Green `20C040` | **Body** (one big flat ring) | |

**Quick notes:** only the upper leg bones (**Leg1** to **Leg4**, hip to knee) get rings. The **Shin** bones stay plain bones: you never click them.

### The ring settings

| Bone | Translation Y | Rotation X | Scale X · Y · Z |
| --- | --- | --- | --- |
| **Body** | 0.3 | 0° | 1 · 1 · 1 |
| Every leg (Leg1 to Leg4, .L and .R) | 0.57 | 90° | 0.2 · 0.2 · 0.2 |
| Leaders (**Leg1.L**, **Leg2.L**) | 0.57 | 90° | 0.35 · 0.35 · 0.35 |

**Quick notes:** Translation Y slides the ring along the bone (0.57 puts a leg ring at the knee; 0.3 centres the Body ring between the front and back feet). Rotation X 90 stands the ring up so it wraps around the leg. The Body ring has no rotation, so it lies flat around the whole spider.

```brief
Part 1 · Open your spider
1 · Open, Save As | File → Open · spider_yourname · File → Save As · spider_controls_yourname · eye on Armature if the bones are hidden
Part 2 · Fix the twist
2 · Recalculate Roll | Axes on · Edit Mode · Select → All · Armature → Bone Roll → Recalculate Roll → Global +Z Axis · blue axes point up
Part 3 · The circle
3 · Add a circle | Object Mode · Add → Mesh → Circle · name CTRL_Circle
Part 4 · Rings on the bones
4A · Body ring | Armature showing · Pose Mode · Body · Bone tab → Viewport Display → Custom Shape · CTRL_Circle · Translation Y 0.3
4B · Leg rings | Leg1.L · CTRL_Circle · Y 0.57 · Rotation X 90 · Scale 0.2 · Copy to Selected → 8 legs
4C · Leaders | Leg1.L and Leg2.L · Scale 0.35
Part 5 · Colours
5 · Bone Color | Group A red · Group B blue · Body green · Copy to Selected
Part 6 · Tidy and test
6 · Hide, test | Hide CTRL_Circle · click a ring · Rotation X 20 · Clear Transform · Save
Extra · Finished early? (optional)
Square body | Add → Mesh → Plane as a square ring for Body
```

## Part 1 · Open your spider

1. Choose **File → Open** (Shortcut: Ctrl+O), find **spider_yourname** from Rigging 3 and click **Open**.
2. Choose **File → Save As** (Shortcut: Shift+Ctrl+S) and save it as `spider_controls_yourname`. Your Rigging 3 file stays safe.
3. **Show the bones:** in Rigging 3 you hid the Armature to watch the walk, so it may open hidden. If you can't see the bones through the spider, click the eye ![Eye icon](../../assets/blender5.3/icon-hide-in-viewport.png) next to **Armature** in the Outliner. The bones come back. You can't click or pose a hidden armature.

- [ ] The rigged spider is on screen, with its bones showing through it
- [ ] The title bar says spider_controls_yourname

## Part 2 · Fix the twist in the leg bones

When you typed each leg bone's Head and Tail in Rigging 3, Blender picked a twist (**roll**) for it on its own. Some legs ended up twisted differently from others, so **Rotation X** lifts one leg but pushes another down. You fix that now, and you can watch it happen.

> **Already done?** Rigging 3 now does this in Part 4B. Tick **Axes** (step 2): if every blue line already points up, untick it and go on to Part 3.

1. Click the **Armature** in the Outliner ![Outliner icon](../../assets/blender5.3/icon-editor-outliner.png).
2. In the **Armature data** tab ![Armature data tab](../../assets/blender5.3/icon-tab-armature-data.png), open **Viewport Display** and tick **Axes**. Every bone now shows little red, green and blue lines at its tail. Look at the blue lines (Z): on the legs they point in all different directions.
   ![Viewport Display | The Viewport Display panel in the Armature data tab: the Show tick boxes Names, Shapes, Bone Colors, In Front, then Axes](../../assets/blender5.3/shots/armature-viewport-display-full.png)
3. Choose **Edit Mode** ![Edit Mode icon](../../assets/blender5.3/svg/icon-mode-edit.svg) (Shortcut: Tab), then **Select → All** (Shortcut: A).
4. Choose **Armature → Bone Roll → Recalculate Roll → Global +Z Axis**. (Shortcut: Shift+N) Every blue Z line now points up towards the sky.
5. Untick **Axes** again. Go back to **Object Mode** ![Object Mode icon](../../assets/blender5.3/svg/icon-object-mode.svg). (Shortcut: Tab)

> **What changed:** now every leg turns the same way. **Rotation X** lifts any leg off the ground, and **Rotation Z** swings it forward or back. You use both in the next lesson.

- [ ] With Axes on, every blue line pointed up after Recalculate Roll
- [ ] Axes is ticked off again and you are in Object Mode

## Part 3 · Make the circle

The rings are all drawn from one circle object.

1. Choose **Add → Mesh → Circle** ![Circle icon](../../assets/blender5.3/icon-mesh-circle.png). (Shortcut: Shift+A) A flat ring appears in front of the spider, at the 3D Cursor.
2. Choose **Edit → Rename Active Item** (Shortcut: F2), type `CTRL_Circle` and press **Enter**. The Outliner shows **CTRL_Circle**.

> **Good to know:** a circle has no faces, only a ring of edges, so it never shows up in a render.

- [ ] A ring called CTRL_Circle sits in front of the spider

## Part 4 · Put the rings on the bones

### 4A · The Body ring

> **Armature turned off?** If you can't click the Armature or no bones show, it's hidden. Click the eye ![Eye icon](../../assets/blender5.3/icon-hide-in-viewport.png) next to **Armature** in the Outliner so the bones show again.

1. Click the **Armature** in the Outliner, then choose **Pose Mode** ![Pose Mode icon](../../assets/blender5.3/svg/icon-mode-pose.svg). (Shortcut: Ctrl+Tab)
2. Click the **Body** bone (along the middle of the spider). It turns light blue.
3. Click the **Bone** tab ![Bone tab](../../assets/blender5.3/icon-tab-bone.png) in the Properties editor. Open **Viewport Display**, then open **Custom Shape**.
4. Click the **Custom Object** box and choose **CTRL_Circle** from the list. The Body bone disappears and a ring takes its place, standing at the front of the spider.
5. Set **Translation Y** to `0.3`. The ring slides back and lies flat around the spider, centred between the front and back feet, with all eight feet inside it. Leave **Scale** at `1`.

```panel
Translation:
X | 0 m
Y | 0.3 m
Z | 0 m
```

> **Pick the right one:** the ring should lie flat, like a hula hoop on the ground around the spider. If it stands up like a wheel, set **Rotation X** in the same panel to `90` (or back to `0` if you typed something there).

- [ ] A big flat ring circles the spider at body height, with all eight feet inside it
- [ ] Clicking the ring selects Body

### 4B · The leg rings

1. Click the **Leg1.L** bone (front-left leg, hip to knee).
2. In the **Bone** tab ![Bone tab](../../assets/blender5.3/icon-tab-bone.png) → **Viewport Display** → **Custom Shape**, set **Custom Object** to **CTRL_Circle**. A big ring appears on the bone.
3. Set **Translation**, **Rotation** and **Scale**. The ring shrinks, moves to the knee and stands up so it wraps around the leg like a bracelet.

```panel
Translation:
X | 0 m
Y | 0.57 m
Z | 0 m
```

```panel
Rotation:
X | 90°
Y | 0°
Z | 0°
```

```panel
Scale:
X | 0.2
Y | 0.2
Z | 0.2
```

4. Now copy those settings to the other seven upper leg bones. Click **Leg2.L**, then hold **Shift** and click **Leg3.L**, **Leg4.L**, **Leg1.R**, **Leg2.R**, **Leg3.R** and **Leg4.R** (the upper bones, hip to knee). Last of all, **Shift**-click **Leg1.L** so it is the active bone (brightest).
5. Right-click the **Custom Object** box and choose **Copy to Selected**. Rings appear on all eight legs, big and in the wrong place for now.
6. Right-click **Translation Y**, **Rotation X** and **Scale X**, **Y** and **Z** in turn and choose **Copy to Selected** on each. After the last one, every leg has a small ring at its knee.

> **Pick the right one:** if a ring sits at the hip instead of the knee, check **Translation Y** is `0.57`, not `0` or `-0.57`.

- [ ] All eight legs have a small ring at the knee
- [ ] The Shin bones are still plain bones

### 4C · Bigger rings for the leaders

1. Click the ring on **Leg1.L** only.
2. Set **Scale** to `0.35` in X, Y and Z. Its ring grows.

```panel
Scale:
X | 0.35
Y | 0.35
Z | 0.35
```

3. Click the ring on **Leg2.L** and set its **Scale** the same way.

- [ ] The front-left and second-left legs have big rings; the other six have small ones

## Part 5 · Colour the groups

1. Click the ring on **Leg1.L**. In the **Bone** tab ![Bone tab](../../assets/blender5.3/icon-tab-bone.png) → **Viewport Display**, find **Color** and choose **01 - Theme Color Set** from its dropdown. The ring turns red (about `E02020`).
2. Click the ring on **Leg3.L**, then **Shift**-click **Leg2.R** and **Leg4.R**. Last of all, **Shift**-click **Leg1.L** again so it is active.
3. Right-click the **Color** dropdown and choose **Copy to Selected**. All four group A rings turn red.
4. Click the ring on **Leg2.L** and set its **Color** to **04 - Theme Color Set**. It turns blue (about `2060FF`).
5. Click **Leg4.L**, then **Shift**-click **Leg1.R** and **Leg3.R**, and last **Leg2.L**. Right-click **Color** → **Copy to Selected**. All four group B rings turn blue.
6. Click the **Body** ring and set its **Color** to **03 - Theme Color Set**. It turns green (about `20C040`).

> **Pick the right one:** if the rings stay grey, open the **Armature data** tab ![Armature data tab](../../assets/blender5.3/icon-tab-armature-data.png) → **Viewport Display** and tick **Bone Colors**.

- [ ] Looking down from the top (**View → Viewpoint → Top**, Shortcut: Numpad 7), the red and blue rings make two zigzags
- [ ] The Body ring is green

## Part 6 · Tidy up and test

1. In the Outliner, click the eye ![Hide in Viewport icon: an eye](../../assets/blender5.3/icon-hide-in-viewport.png) next to **CTRL_Circle**. The loose circle in front of the spider disappears. The rings on the bones stay.
2. **Test a leg:** click the big red ring on **Leg1.L**. In the **Item** tab ![Item tab](../../assets/blender5.3/icon-sidebar-item-tab-flat.png), set **Rotation X** to `20`. The front-left leg lifts off the ground. Set **Rotation Z** to `-20`: the leg swings forward.
3. Choose **Pose → Clear Transform → All**. The leg drops back into place.
4. Choose **File → Save** (Shortcut: Ctrl+S).

- [ ] Rotation X lifted the leg and Rotation Z swung it forward
- [ ] The leg is back in place and the file is saved

## Extra · Finished early?

Optional.

- **A square body control:** add **Add → Mesh → Plane** ![Plane icon](../../assets/blender5.3/icon-mesh-plane.png), name it `CTRL_Square`, and pick it as the Body's **Custom Object** instead. Animators often use a different shape for the main control.
- **Wire width:** in the **Bone** tab → **Viewport Display** → **Custom Shape**, change **Wire Width** to `3` on the two leaders. Their rings get thicker and are even easier to spot.

## Troubleshooting

| Problem | Fix |
| --- | --- |
| You can't click the Armature, or no bones show | It's hidden (you hid it in Rigging 3). Click the eye ![Eye icon](../../assets/blender5.3/icon-hide-in-viewport.png) next to **Armature** in the Outliner. |
| The front feet stick out of the Body ring | Check the Body's **Translation Y** is `0.3`, not `0.7`. |
| Recalculate Roll is greyed out | You must be in **Edit Mode** ![Edit Mode icon](../../assets/blender5.3/svg/icon-mode-edit.svg) with the bones selected (**Select → All** (Shortcut: A)). |
| Custom Shape is missing | You are in Object Mode or Edit Mode. Go to **Pose Mode** ![Pose Mode icon](../../assets/blender5.3/svg/icon-mode-pose.svg) and click a bone. |
| The ring is huge | **Scale** is still `1`. Set it to `0.2` (or `0.35` for the leaders). |
| The ring is in the middle of the leg, not at the knee | Change **Translation Y** a little, such as `0.5` or `0.6`, until it sits at the knee. |
| Copy to Selected changed nothing | The bone you copy from must be active: **Shift**-click it last, so it is the brightest. |
| The rings don't change colour | Tick **Bone Colors** in the Armature data tab → **Viewport Display**. |
| The rings vanished when you hid CTRL_Circle | Click the eye ![Hide in Viewport icon: an eye](../../assets/blender5.3/icon-hide-in-viewport.png) again to show it, then check **Custom Object** still says CTRL_Circle. |
| Rotation X 20 pushed the leg into the ground | Do Part 2 again: **Edit Mode** ![Edit Mode icon](../../assets/blender5.3/svg/icon-mode-edit.svg) → **Select → All** (Shortcut: A) → **Recalculate Roll → Global +Z Axis**. |

Blender interface icons: © Blender Foundation and contributors, [CC BY-SA 4.0](https://creativecommons.org/licenses/by-sa/4.0/).
