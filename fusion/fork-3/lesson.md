---
title: Making a Fork 3: Trace the Fork Outline
program: Fusion
foldintro: yes
video: https://youtu.be/RHXsE4j1lH4
blurb: Fine-tune the top view canvas with Edit Canvas, then trace the fork's outline with lines, a 3-point arc and control point splines, trim the ends and adjust the curve. Third of the Making a Fork lessons. About one class period.
---
You straighten the top view picture so the fork sits on the red axis, then trace its outline in a sketch with straight lines, an arc and **control point splines**. The closed outline is what you extrude into a solid fork in the next lessons. These steps are for the current version of Autodesk Fusion on Windows 11. The video was recorded in 2023; the buttons are in the same places. Every part has a ▶ link that jumps the video to that step.

**Making a Fork series:** [Making a Fork 1: Pictures and the Top View Canvas](../fork-1/) · [Making a Fork 2: Side View and Calibrate](../fork-2/) · Making a Fork 3: Trace the Fork Outline (this lesson). The series continues in Rory's videos [Making a Fork Part 4](https://youtu.be/gDxviuPl9S4) and [Part 5](https://youtu.be/wHf47qFA658).

### About this lesson

- **Learning objective:** We are learning to trace curved shapes from a reference picture with control point splines.
- **Prior knowledge:** [Making a Fork 2: Side View and Calibrate](../fork-2/) (you bring your **fork yourname** design with both canvases calibrated to 19 mm). The Line tool comes from [Groove Block 1: Make the Object](../lesson-00-groove-block/).
- **File you need:** your **fork yourname** design from Making a Fork 2.
- **Time:** about one class period

### Success criteria

- I can use Edit Canvas to turn and slide the top view so the fork sits on the red axis.
- I can draw the straight edges with Line and the handle end with a 3-Point Arc.
- I can trace the curves with Control Point Splines and trim the extra ends.
- I can drag spline points to fix the curve and finish a closed outline.

### Key vocabulary

| Word | Meaning |
| --- | --- |
| **Spline** ![Spline icon: a curvy line through points](../../assets/fusion/icon-spline.png) | A smooth, bendy curve that passes along a row of points you click. |
| **Control point spline** | A spline shaped by points that pull on the curve like magnets. The curve doesn't go through them; you drag them to change it. |
| **3-point arc** | Part of a circle drawn by clicking a start, an end and a third point that sets how much it bulges. |
| **Trim** ![Trim icon: black scissors](../../assets/fusion/icon-trim.png) | The scissors tool. Click a piece of a line or curve that sticks out past where it crosses another one, and it is cut away. |
| **Closed profile** | An outline with no gaps. Fusion shades it, and only a closed profile can be extruded. |

### Colour key

| Colour | Meaning |
| --- | --- |
| Green | Safe to change. Nothing else depends on it. |
| Amber | Changes the size or place of something you build on later. Fine at the values given. |
| Red | Use with caution. A wrong value breaks later steps. |

The **Z Angle** and **Y Distance** nudges in 1B are amber: they move the picture you trace, so do them **before** you start drawing. Nothing in this lesson is red.

### Where things are

Same places as in [Making a Fork 1](../fork-1/), plus:

| Thing | Where on the screen |
| --- | --- |
| **Eye** button | Fusion: **Browser**, just left of each item's name. Click it to hide or show that item |
| **CREATE ▾** menu (SKETCH tab) | Fusion: toolbar while sketching. **Line** ![Line icon: a dashed line ending in an arc](../../assets/fusion/icon-line.png) (shortcut L) · **Arc → 3-Point Arc** · **Spline → Control Point Spline** |
| **MODIFY ▾** menu (SKETCH tab) | Fusion: toolbar while sketching, right of CREATE. **Trim** ![Trim icon: black scissors](../../assets/fusion/icon-trim.png) (the scissors, shortcut T) |
| **Edit Canvas** box | Fusion: right side. **X Distance**, **Y Distance**, **Z Angle** |

```brief
Part 1 · Set up the top view
1A · New sketch | Hide fork side (eye) | Finish Sketch · Create Sketch on XY | [▶ 0:07](https://youtu.be/RHXsE4j1lH4?t=7)
1B · Straighten it | top view → Edit Canvas | Z Angle in 0.5° steps · Y Distance in 0.1 mm steps | Handle centre on the red axis | [▶ 1:00](https://youtu.be/RHXsE4j1lH4?t=60)
Part 2 · Straight lines and the arc
2A · Handle lines | Line (L) along both handle edges | [▶ 3:29](https://youtu.be/RHXsE4j1lH4?t=209)
2B · Handle end | Arc → 3-Point Arc | Middle point at the centre of the end | [▶ 4:03](https://youtu.be/RHXsE4j1lH4?t=243)
2C · Tine tips | Line across the tine tips | [▶ 4:38](https://youtu.be/RHXsE4j1lH4?t=278)
Part 3 · Trace the curves
3A · First spline | Spline → Control Point Spline | Start at a handle line end | Dots close on curves, far on straight | [▶ 4:52](https://youtu.be/RHXsE4j1lH4?t=292)
3B · Trim | End past the tip line · Enter | MODIFY → Trim (T): click the extra bit | [▶ 5:52](https://youtu.be/RHXsE4j1lH4?t=352)
3C · Other side | Control Point Spline again | Trim the end | [▶ 6:16](https://youtu.be/RHXsE4j1lH4?t=376)
3D · Adjust | Esc · drag a point | Watch the blue curve | [▶ 7:05](https://youtu.be/RHXsE4j1lH4?t=425)
Part 4 · Finish the outline
4 · 1 · Finish | Finish Sketch · outline shaded | Save | Next: Part 4 video (extrude) | [▶ 7:37](https://youtu.be/RHXsE4j1lH4?t=457)
Extra · Finished early? (optional)
Tine gaps | Control Point Spline round each gap | Close them at the tip line · Trim
```

## Part 1 · Set up the top view

[▶ Watch this part (0:00)](https://youtu.be/RHXsE4j1lH4?t=0)

### 1A · Hide the side view and start a sketch

[▶ Watch (0:07)](https://youtu.be/RHXsE4j1lH4?t=7)

| Setting | Value |
| --- | --- |
| Hide | **fork side** canvas |
| Sketch plane | **XY** (the plane the top view is on) |

1. Open your **fork yourname** design. In the **Browser** (left side), open **Canvases** with the **▶** arrow.
2. Click the **eye** ![Eye icon: shows or hides an item](../../assets/fusion/icon-browser-eye.png) button beside **fork side**. The side picture disappears, so it doesn't get in the way. (It is still there; you turn it back on in a later video.)
3. If the toolbar shows the **SKETCH** tab, click **Finish Sketch** ![Finish Sketch icon: a green circle with a white tick](../../assets/fusion/icon-finish-sketch.png) first.
4. Click **Create Sketch** ![Create Sketch icon: a dashed sketch outline with a green plus](../../assets/fusion/icon-create-sketch.png). Open **Origin** in the Browser and click **XY**. The view turns to look straight at the top view and the toolbar switches to **SKETCH**.

### 1B · Straighten the picture with Edit Canvas

[▶ Watch (1:00)](https://youtu.be/RHXsE4j1lH4?t=60)

| Edit Canvas (amber) | Steps to try |
| --- | --- |
| Z Angle | Small turns: `0.5` or `-0.5` deg at a time (1 deg is a lot) |
| Y Distance | Small slides: `0.1` mm at a time (1 mm is a lot) |
| Goal | The middle of the handle and the middle tine sit on the red X axis |

1. Zoom in on the fork. Look at the red axis: on a straight picture, the centre of the handle and the centre of the tines both sit on it. In the video the fork was turned slightly.
2. In the Browser, right-click **top view** and choose **Edit Canvas**. The **Edit Canvas** box opens on the right.
3. Click in **Z Angle**, type a small number such as `0.5` and press **Enter**. The picture turns a little. Too far? Try `-0.5`, or a smaller number.
4. Click in **Y Distance** and type a small number such as `0.1`, then press **Enter**. The picture slides up a little. Use a minus number to slide it down.
5. Keep nudging both until the fork's centre line sits on the red axis. In the video the numbers ended near **-0.7** and **0.6**; yours depend on your picture. Good enough is fine.
6. Click **OK**.

- [ ] Only the top view shows; fork side is hidden
- [ ] A new sketch is open on XY and the fork's centre line sits on the red axis

## Part 2 · Straight lines and the arc

[▶ Watch this part (3:29)](https://youtu.be/RHXsE4j1lH4?t=209)

This is a creative project: your fork can be any shape you like. These steps trace the picture.

### 2A · Lines along the handle

[▶ Watch (3:29)](https://youtu.be/RHXsE4j1lH4?t=209)

1. Open **CREATE ▾** and choose **Line** ![Line icon: a dashed line ending in an arc](../../assets/fusion/icon-line.png) (or press **L**).
2. Click at the end of the handle on its top edge, then click where the handle starts to widen toward the tines. A straight line appears along the edge. Press **Esc** to stop the line.
3. Do the same along the bottom edge of the handle. You now have two straight lines along the handle.

### 2B · An arc for the end of the handle

[▶ Watch (4:03)](https://youtu.be/RHXsE4j1lH4?t=243)

1. Open **CREATE ▾** and choose **Arc → 3-Point Arc**.
2. Click the end of the top handle line, then the end of the bottom handle line. A curve follows the mouse.
3. Move the mouse to the middle of the rounded end of the handle, on the red axis, and click. The arc closes the end of the handle.

**Pick the right one:** Put the third point in the middle of the end. Off to one side, the arc comes out lopsided.

**Quick notes:** If your fork were perfectly straight you could draw half and **Mirror** ![Mirror icon: two triangles facing each other](../../assets/fusion/icon-mirror.png) it. Rory tried that off camera and it was hard, so this lesson traces both sides.

### 2C · A line across the tine tips

[▶ Watch (4:38)](https://youtu.be/RHXsE4j1lH4?t=278)

1. Choose **Line** (**L**) again.
2. Click just past the top corner of the tines, then just past the bottom corner, in a straight line across all the tine tips. Press **Esc**. The splines in Part 3 end on this line.

- [ ] Two straight lines run along the handle edges
- [ ] An arc rounds off the end of the handle
- [ ] A straight line runs across the tine tips

## Part 3 · Trace the curves

[▶ Watch this part (4:52)](https://youtu.be/RHXsE4j1lH4?t=292)

### 3A · The first control point spline

[▶ Watch (4:52)](https://youtu.be/RHXsE4j1lH4?t=292)

| Where on the fork | Points |
| --- | --- |
| Tight curves (where the handle widens) | Close together |
| Gentle curves and straight bits | Far apart |
| Where to click | On the edge between the white background and the grey fork |

1. Open **CREATE ▾** and choose **Spline → Control Point Spline**. (The other choice, Fit Point Spline, goes through every point; this lesson uses Control Point Spline, as in the video.)
2. Click the end of the top handle line, where it meets the neck. The spline starts there.
3. Click along the top edge of the fork toward the tines. Put the points close together on the tight curve and far apart where the edge is nearly straight. A smooth curve follows behind your points.
4. Use the mouse wheel as you go: zoom out to see where you are going, then zoom in where you click. That way you never take your hand off the tool.

### 3B · End past the line and trim

[▶ Watch (5:52)](https://youtu.be/RHXsE4j1lH4?t=352)

1. When you reach the tine tips, click one point just **past** the tip line from 2C, then press **Enter**. (Ending exactly on the line makes the spline curve at the end; going past and trimming keeps it straight.)
2. Open **MODIFY ▾** and choose **Trim** ![Trim icon: black scissors](../../assets/fusion/icon-trim.png) (the scissors, or press **T**).
3. Point at the bit of spline that sticks out past the tip line. It turns red. Click it. It is cut back to the line.

### 3C · The other side

[▶ Watch (6:16)](https://youtu.be/RHXsE4j1lH4?t=376)

1. Press **Esc** to leave Trim. Choose **Spline → Control Point Spline** again.
2. Click the end of the bottom handle line, then trace the bottom edge of the fork the same way (close points on curves, far apart on straight bits).
3. Click one point just past the tip line and press **Enter**.
4. Use **Trim** ![Trim icon: black scissors](../../assets/fusion/icon-trim.png) to cut off the bit past the line, as in 3B.

### 3D · Adjust the curve

[▶ Watch (7:05)](https://youtu.be/RHXsE4j1lH4?t=425)

1. Press **Esc** to leave Trim. Nothing is selected now.
2. Point at a dot on a spline. Drag it a little in or out. The **blue curve** moves with it. The dots are pull points: the curve bends toward them but doesn't pass through them.
3. Fix any spot where the curve doesn't follow the edge of the fork. Watch the blue line, not the dots.

- [ ] Both long edges of the fork are traced with splines
- [ ] Each spline ends on the tip line, with nothing sticking out past it

## Part 4 · Finish the outline

[▶ Watch this part (7:37)](https://youtu.be/RHXsE4j1lH4?t=457)

1. Click **Finish Sketch** ![Finish Sketch icon: a green circle with a white tick](../../assets/fusion/icon-finish-sketch.png). The toolbar goes back to **SOLID**.
2. Look at the outline. If it is closed, the inside is shaded light orange: that is a **profile** you can extrude. If it isn't shaded, there is a gap: right-click the sketch in the Browser → **Edit Sketch**, and drag the end of a spline or line onto its neighbour.
3. Click **Save** ![Save icon: a grey floppy disk](../../assets/fusion/icon-save.png).

**What comes next:** in the video Rory explains the plan (7:45): extrude this outline into a block, usually **Symmetric** and a bit thicker than the fork, then turn the **fork side** canvas back on, sketch the side shape the same way and extrude it to cut away the rest. That happens in the next videos: [Making a Fork Part 4](https://youtu.be/gDxviuPl9S4) and [Part 5](https://youtu.be/wHf47qFA658).

- [ ] The fork outline is shaded as one closed profile
- [ ] My design is saved

## Extra · Finished early?

Optional.

- **Trace the tine gaps:** open the sketch again (right-click it → **Edit Sketch**). Use **Control Point Spline** to trace round each gap between the tines, starting and ending just past the tip line. **Trim** ![Trim icon: black scissors](../../assets/fusion/icon-trim.png) the ends, as in 3B. Rory does this off camera in the video. When you finish the sketch, the gaps are their own shaded areas.

## Troubleshooting

| Problem | Fix |
| --- | --- |
| The picture jumps a long way when I change Z Angle or Y Distance | Use small numbers: 0.5 deg and 0.1 mm at a time. |
| The spline goes wiggly | Fewer points on the straight bits; points close together only on tight curves. Drag points to smooth it (3D). |
| The spline won't stop | Press **Enter** (or **Esc**) after the last point. |
| The end of the spline curves away at the tip line | End one point past the line, then **Trim** ![Trim icon: black scissors](../../assets/fusion/icon-trim.png) it back (3B). |
| Trim cuts away the wrong piece | Undo (Ctrl + Z). Point at the bit **past** the line so it turns red before you click. |
| Dragging moves the whole picture, not a point | Press **Esc** to leave the tool first, then drag a dot on the spline. |
| The outline isn't shaded | There is a gap. Edit the sketch and drag the line ends together until they snap. |

## Video chapters

Copy this list into the YouTube description to add chapters to the video.

```
0:00 Hide the side view
0:37 Start a sketch on the top view
1:00 The canvas is turned a little
1:15 Edit Canvas: angle in small steps
1:29 Y distance in 0.1 mm steps
2:41 Fine-tune until it's centred
3:29 Lines along the handle
4:03 3-point arc for the handle end
4:28 Why not mirror
4:38 A line across the tine tips
4:52 Control point spline
5:15 Dots close on curves, far on straight bits
5:52 End past the line and trim
6:16 The other side
7:05 Drag points to adjust the curve
7:37 Finish the sketch / Next: extrude and cut with the side view
```
