---
title: Making a Fork 2: Side View and Calibrate
program: Fusion
foldintro: yes
video: https://youtu.be/d3mm8LQ2XYM
blurb: Calibrate the fork's top view canvas to 19 mm, then bring in the side view on the XZ plane, turn and flip it, set its opacity and calibrate it to match. Second of the Making a Fork lessons. About half a class period.
---
You give the top view picture an exact size with **Calibrate**, then add the side view picture on the plane at a right angle to it, so you have both views of the fork lined up for tracing. These steps are for the current version of Autodesk Fusion on Windows 11. The video was recorded in 2023; the buttons are in the same places. Every part has a ▶ link that jumps the video to that step.

**Making a Fork series:** [Making a Fork 1: Pictures and the Top View Canvas](../fork-1/) · Making a Fork 2: Side View and Calibrate (this lesson) · [Making a Fork 3: Trace the Fork Outline](../fork-3/)

### About this lesson

- **Learning objective:** We are learning to set a canvas to a real size and line up two views of one object on planes at right angles.
- **Prior knowledge:** [Making a Fork 1: Pictures and the Top View Canvas](../fork-1/) (you bring your **fork yourname** design with the 20 × 6 mm box and the **top view** canvas, and the **fork side** picture in your **fork images** folder).
- **File you need:** your **fork yourname** design and **fork side** picture from Making a Fork 1.
- **Time:** about half a class period

### Success criteria

- I can calibrate the top view canvas so the fork is 19 mm long.
- I can insert the side view canvas on the XZ plane and turn and flip it the right way.
- I can calibrate the side view to the same 19 mm length.

### Key vocabulary

| Word | Meaning |
| --- | --- |
| **Calibrate** | Click two points on a canvas and type the real distance between them. Fusion scales the whole picture to match. |
| **Opacity** | How solid a picture looks. 100% is fully solid; lower numbers let you see through it. |
| **Flip** | Mirror a picture, like seeing it in a mirror. Horizontal Flip swaps left and right; Vertical Flip swaps top and bottom. |
| **XZ plane** | The origin plane at a right angle to the XY plane, sharing the red X axis with it. |

### Colour key

| Colour | Meaning |
| --- | --- |
| Green | Safe to change. Nothing else depends on it. |
| Amber | Changes the size or place of something you build on later. Fine at the values given. |
| Red | Use with caution. A wrong value breaks later steps. |

**Canvas opacity** is green. The two **Calibrate** lengths (**19 mm**) are amber: both views must match, or the fork's side and top won't line up when you model it. Nothing in this lesson is red.

### Where things are

Same places as in [Making a Fork 1](../fork-1/), plus:

| Thing | Where on the screen |
| --- | --- |
| **Canvases** folder | Fusion: **Browser** (left side). Right-click a canvas for **Edit Canvas** and **Calibrate** |
| **Origin** folder | Fusion: **Browser**. Open it with the **▶** arrow to see the **XY**, **XZ** and **YZ** planes |
| **Canvas** box | Fusion: right side, while inserting or editing a canvas. **Canvas opacity**, **Z Angle**, **Horizontal Flip**, **Vertical Flip** |
| **ViewCube** | Fusion: top-right corner. Click a face (**FRONT**, **TOP**) to look straight at it |

```brief
Part 1 · Calibrate the top view
1 · 1 · Calibrate | ViewCube: FRONT | Canvases → top view → right-click Calibrate | Click tine tip, then handle end | Measures about 18 → type 19 | [▶ 0:08](https://youtu.be/d3mm8LQ2XYM?t=8)
Part 2 · Insert the side view
2A · Insert | INSERT ▾ → Canvas · fork side | Face: XZ in Browser → Origin | Not XY | [▶ 0:40](https://youtu.be/d3mm8LQ2XYM?t=40)
2B · Turn and flip | Z Angle 90, 180 or 270 | Upside down: Vertical Flip | [▶ 1:35](https://youtu.be/d3mm8LQ2XYM?t=95)
2C · Size it | Opacity 50 · corner handle to scale | Arrows to slide under the top view · OK | [▶ 2:15](https://youtu.be/d3mm8LQ2XYM?t=135)
Part 3 · Calibrate the side view
3 · 1 · Calibrate | Canvases → fork side → Calibrate | Tine tip to handle end · 19 | Slight twist is OK | [▶ 3:13](https://youtu.be/d3mm8LQ2XYM?t=193)
Extra · Finished early? (optional)
Check both views | Home view · orbit around | Ends line up at 19 mm | Fine-tune with Edit Canvas → X Distance
```

## Part 1 · Calibrate the top view

[▶ Watch this part (0:01)](https://youtu.be/d3mm8LQ2XYM?t=1)

In Making a Fork 1 the top view was sized by eye. Now you give it an exact length, so the side view can be made the same size. The exact number isn't important; what matters is that both views get the **same** number.

| Calibrate | Value |
| --- | --- |
| View | ViewCube **FRONT** (looking straight at the XY plane, as in Fork 1) |
| First point | The tip of the tines (middle of the tine ends) |
| Second point | The far end of the handle |
| Length (amber) | `19` mm, so it fits inside the 20 mm box |

1. Open your **fork yourname** design. Click the **FRONT** face of the ViewCube (top-right). You look straight at the box and the fork picture. (Use the view you sketched in during Fork 1 if yours says **TOP**.)
2. In the **Browser** (left side), open **Canvases** with the **▶** arrow. Right-click **top view** and choose **Calibrate**.
3. Click the middle of the tine tips. Then click the far end of the handle. A dimension box appears with the distance between them: about **18** in the video.
4. Type `19` and press **Enter**. The picture grows or shrinks so the fork is exactly 19 mm from end to end, just inside the 20 mm box.
5. Remember **19**: you use it again in Part 3.

- [ ] The fork picture now reaches almost to both ends of the 20 mm box
- [ ] I know the length I typed: 19

## Part 2 · Insert the side view

[▶ Watch this part (0:40)](https://youtu.be/d3mm8LQ2XYM?t=40)

The top picture lies on the **XY** plane. The side picture goes on the plane at a right angle to it that shares the long red axis: the **XZ** plane.

### 2A · Insert the canvas on the XZ plane

[▶ Watch (0:40)](https://youtu.be/d3mm8LQ2XYM?t=40)

| Canvas setting | Value |
| --- | --- |
| Image | **fork side** (fork images folder) |
| Face | **XZ** plane (not XY) |

1. Click **Home** ![Home icon: a small white house](../../assets/fusion/icon-home.png) (above the ViewCube's top-left corner) to see the box and the fork at an angle.
2. On the **SOLID** tab, open **INSERT ▾** and choose **Canvas** ![Canvas icon: a blue picture of mountains](../../assets/fusion/icon-insert-canvas.png). The **Canvas** ![Canvas icon: a blue picture of mountains](../../assets/fusion/icon-insert-canvas.png) box opens on the right.
3. Click the button beside **Image**, open **fork images**, click **fork side** and click **Open**.
4. For **Face**, open **Origin** in the **Browser** with the **▶** arrow and click **XZ**. The side picture appears standing up at a right angle to the top view.

**Pick the right one:** In the video, clicking in the view almost picked the wrong plane (1:21). Picking **XZ** in the Browser avoids that.

### 2B · Turn and flip it

[▶ Watch (1:35)](https://youtu.be/d3mm8LQ2XYM?t=95)

| Canvas setting | Value |
| --- | --- |
| Z Angle | `90`, `180` or `270`, so the fork lies along the red axis like the top view |
| Vertical Flip | Click it if the fork is upside down (the bend goes the wrong way) |

1. Look at the side picture. Its tines should point the same way as the tines in the top view.
2. If the fork points the wrong way, type `90` in **Z Angle** and press **Enter**. Try `180` or `270` until it lies along the red axis and the tines point the same way as the top view.
3. If it now points the right way but is upside down, click **Vertical Flip** (the small mirror button near the bottom of the Canvas box). The picture flips over. (In the video Rory first calls it horizontal at 1:58; at 2:44 he says it was **Vertical Flip**.)

### 2C · Opacity, size and place

[▶ Watch (2:15)](https://youtu.be/d3mm8LQ2XYM?t=135)

| Canvas setting | Value |
| --- | --- |
| Canvas opacity | `50` (the middle). 100 = solid, lower = fainter |
| Size | About the same length as the top view (exact size comes in Part 3) |
| Place | Ends lined up with the ends of the top view |

1. Set **Canvas opacity** to `50`. The side picture goes half see-through, so you can see the top view through it.
2. Drag a **corner** size handle to make the side fork about as long as the top fork. It is too long when it first comes in.
3. Drag the **arrows** to slide it until its ends line up with the ends of the top view. You can also type small changes in the **X Distance** and **Y Distance** boxes.
4. Click **OK**. Both pictures now stand at right angles to each other.

- [ ] The side view stands on the XZ plane, at a right angle to the top view
- [ ] Its tines point the same way as the top view and it is the right way up

## Part 3 · Calibrate the side view

[▶ Watch this part (3:13)](https://youtu.be/d3mm8LQ2XYM?t=193)

| Calibrate | Value |
| --- | --- |
| First point | The tip of the tines |
| Second point | The far end of the handle |
| Length (amber) | `19` mm, the same as the top view |

1. Click the face of the ViewCube that looks straight at the side picture (**TOP** in the video's layout). You see the side view flat on.
2. In the **Browser**, under **Canvases**, right-click **fork side** and choose **Calibrate**.
3. Click the tip of the tines, then the far end of the handle. Because the fork curves, click the ends themselves, not a point on the curve. The box shows about **18**.
4. Type `19` and press **Enter**. The side view is now the same length as the top view.
5. Click **Home** ![Home icon: a small white house](../../assets/fusion/icon-home.png) and orbit around. The two pictures should be about the same length with their ends close together.
6. Click **Save** ![Save icon: a grey floppy disk](../../assets/fusion/icon-save.png).

**Quick notes:** It won't be perfect. The photo fork in the video has a slight twist, so the views don't match exactly. They only need to be in the ballpark for tracing in [Making a Fork 3](../fork-3/).

- [ ] **Canvases** shows both **top view** and **fork side**
- [ ] Both forks are 19 mm long and their ends line up from the Home view

## Extra · Finished early?

Optional.

- **Line up the ends exactly:** from the **Home** ![Home icon: a small white house](../../assets/fusion/icon-home.png) view, right-click **fork side** → **Edit Canvas**. Change **X Distance** in steps of `0.1` mm until the side view's tine tips sit right above the top view's tine tips. Click **OK**.

## Troubleshooting

| Problem | Fix |
| --- | --- |
| The side view lies flat on top of the top view | It went on XY. Undo (Ctrl + Z) and insert it again with **XZ** picked in the Browser (2A). |
| The side fork points the opposite way to the top fork | Right-click **fork side** → **Edit Canvas** and change **Z Angle** by 180. |
| It is the right way round but upside down | **Edit Canvas** → click **Vertical Flip**. |
| Calibrate gives a strange number | You clicked a point on the curve. Undo and click the very ends of the fork. |
| I can't see the top view through the side view | **Edit Canvas** → **Canvas opacity** `50`. |
| My two forks are different lengths | Calibrate both to the same number: `19`. |

## Video chapters

Copy this list into the YouTube description to add chapters to the video.

```
0:00 Why calibrate the top view
0:24 Calibrate the top view to 19 mm
0:40 Where the side view goes
1:07 Insert the side view on the XZ plane
1:35 Turn it 90, 180 or 270
1:50 Flip it right side up
2:15 Scale it to match / Canvas opacity
2:38 Distance, angle and flips
2:56 Slide it into place
3:13 Calibrate the side view to 19 mm
3:53 Close enough: the slight twist
```
