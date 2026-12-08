---
title: Formal Chair 1: The Cushion
program: Fusion
foldintro: yes
video: https://youtu.be/auOQymH7-Rk
blurb: Start the formal chair series by making a soft 400 × 400 mm seat cushion: a Form box, a flat bottom cut with an offset plane and sketch, a 25 mm fillet, then a named component with a fabric appearance. About one class period.
---
You make the seat cushion for a formal chair: a soft, rounded 400 × 400 mm cushion with a flat bottom, a rounded bottom edge and a fabric look. This is the first part of the chair; later lessons add the legs, base, dowels, the 10° back and the fancy woodwork on top. These steps are for the current version of Autodesk Fusion on Windows 11. Every part has a ▶ link that jumps the video to that step.

**The Formal Chair series:** 1 The cushion (this lesson) · Parts 2 to 7 (legs, base, dowels, back and top woodwork) follow the video series and are coming to the site.

### About this lesson

- **Learning objective:** We are learning to make a soft, rounded shape with the Form tools and trim it with a sketch on an offset plane.
- **Prior knowledge:** [Fancy Cube 1: Your First Fusion Model](../fancy-cube-1/) (you bring sketching on a plane, rectangles, Sketch Dimension and Extrude). Fillets come from [Groove Block 1: Make the Object](../lesson-00-groove-block/).
- **File you need:** none. You start a new design.
- **Time:** about one class period

### Success criteria

- I can start a new design and check its units are millimetres.
- I can make a 400 × 400 mm soft box with the Form tools and finish the form.
- I can make an offset plane, sketch on it and cut a flat bottom 40 mm into the cushion.
- I can round the bottom edge with a 25 mm fillet and save the design.
- I can turn the body into a component named cushion and give it a fabric appearance.

### Key vocabulary

| Word | Meaning |
| --- | --- |
| **Form** (T-spline) | Fusion's sculpting tools. Shapes made here are soft and rounded, like clay, instead of sharp-edged. |
| **Finish Form** | The green tick that leaves the Form tools and turns the soft shape into a normal solid body. |
| **Origin** | The three starting planes (XY, XZ, YZ) and axes at the centre of every design. |
| **Offset Plane** ![Offset Plane icon: a green and an orange plane](../../assets/fusion/icon-offset-plane.png) | A new flat plane made a set distance away from another plane, so you can sketch somewhere new. |
| **Component** | A named part of a design. A chair is many components (cushion, legs, back) put together. |
| **Appearance** ![Appearance icon: a colour wheel](../../assets/fusion/icon-appearance.png) | How a body looks on screen (fabric, leather, wood, plastic). It does not change its size or shape. |

### Colour key

| Colour | Meaning |
| --- | --- |
| Green | Safe to change. Only changes the look or the name. |
| Amber | Changes the size or shape of the part. Fine at the values given. |
| Red | Use with caution. A wrong value can wreck the model. |

This lesson has no red settings. The **400 mm** box sizes (2B) and the **40 mm** cut (3B) are amber: the cushion has to fit the chair in the next lessons. The appearance in 5B is green.

### Where things are

| Thing | Where on the screen |
| --- | --- |
| **Save** ![Save icon: a grey floppy disk](../../assets/fusion/icon-save.png) | Fusion: top-left bar, just right of the File menu |
| **Browser** | Fusion: left side, under the toolbar. Document Settings, Origin, Bodies, Sketches, Construction |
| **SOLID** tab | Fusion: toolbar along the top, DESIGN workspace. CREATE ▾ has **Create Form** ![Create Form icon: a purple box with a green plus](../../assets/fusion/icon-create-form.png) and **Extrude** ![Extrude icon: a blue box with an arrow pointing up](../../assets/fusion/icon-extrude.png). MODIFY ▾ has **Fillet** ![Fillet icon: a blue curved corner](../../assets/fusion/icon-fillet.png) and **Appearance** ![Appearance icon: a colour wheel](../../assets/fusion/icon-appearance.png). CONSTRUCT ▾ has **Offset Plane** ![Offset Plane icon: a green and an orange plane](../../assets/fusion/icon-offset-plane.png) |
| **FORM** tab | Fusion: toolbar, opens on its own after Create Form. Purple buttons. **Box** is the purple cube, 2nd button in CREATE. **FINISH FORM** is the green tick at the right end |
| **Create Sketch** ![Create Sketch icon: a dashed sketch outline with a green plus](../../assets/fusion/icon-create-sketch.png) | Fusion: toolbar, left end of the SOLID tab |
| **SKETCH** tab | Fusion: toolbar, opens on its own while you sketch. CREATE ▾ → Rectangle → 2-Point Rectangle ![Rectangle icon: a grey rectangle with two blue corner dots](../../assets/fusion/icon-rectangle.png) (shortcut R) · Sketch Dimension ![Sketch Dimension icon: a blue dimension line with arrows](../../assets/fusion/icon-sketch-dimension.png) (shortcut D) |
| **Finish Sketch** ![Finish Sketch icon: a green circle with a white tick](../../assets/fusion/icon-finish-sketch.png) | Fusion: green tick at the right end of the SKETCH tab |
| **ViewCube** and **Home** ![Home icon: a small white house](../../assets/fusion/icon-home.png) | Fusion: top-right corner of the canvas. The Home button shows only when the mouse is near the ViewCube |
| **Navigation bar**: Orbit ![Orbit icon: a curved arrow around a blue dot](../../assets/fusion/icon-orbit.png) · Look At ![Look At icon: a blue screen with a camera top](../../assets/fusion/icon-look-at.png) · Pan ![Pan icon: an open hand](../../assets/fusion/icon-pan.png) · Zoom ![Zoom icon: a magnifying glass with plus and minus](../../assets/fusion/icon-zoom.png) · Fit ![Fit icon: a magnifying glass in a dashed box](../../assets/fusion/icon-fit.png) | Fusion: bottom centre of the canvas, just above the Timeline |
| **Timeline** ![The Timeline: a row of small feature icons along the bottom](../../assets/fusion/timeline.png) | Fusion: along the bottom. Every feature in order; double-click one to edit it |

A folded item in the **Browser** opens with the small **›** arrow on its left. The **eye** ![Eye icon: shows or hides an item](../../assets/fusion/icon-browser-eye.png) beside an item shows or hides it. If a tool's box seems to be missing, it opens at the top-left or right side of the canvas.

```brief
Part 1 · New design in millimetres
1 · mm design | + new tab · Browser → Document Settings | Units: mm | [▶ 0:08](https://youtu.be/auOQymH7-Rk?t=8)
Part 2 · The Form box
2A · Create Form | SOLID → CREATE ▾ → Create Form | Purple FORM tab opens | [▶ 1:06](https://youtu.be/auOQymH7-Rk?t=66)
2B · Box | CREATE → Box · front plane (XY) | Rectangle: Center · Direction: One Side | Centre on origin · 400 · Tab · 400 · Enter | [▶ 1:14](https://youtu.be/auOQymH7-Rk?t=74)
2C · Finish Form | Green tick FINISH FORM | Soft body back in SOLID | [▶ 1:56](https://youtu.be/auOQymH7-Rk?t=116)
Part 3 · Flatten the bottom
3A · Offset plane | Origin eye on · CONSTRUCT ▾ → Offset Plane | XZ plane · Distance -260 mm (past 200) | [▶ 2:20](https://youtu.be/auOQymH7-Rk?t=140)
3B · Cut sketch | Create Sketch on Plane1 | Big rectangle across the bottom | Top edge 40 mm from origin | [▶ 3:07](https://youtu.be/auOQymH7-Rk?t=187)
3C · Cut it | Finish Sketch · Extrude the rectangle | 600 mm through · Operation: Cut | [▶ 3:55](https://youtu.be/auOQymH7-Rk?t=235)
Part 4 · Round it and save
4A · Fillet | SOLID → MODIFY ▾ → Fillet | Flat bottom's edge · 25 mm | [▶ 4:17](https://youtu.be/auOQymH7-Rk?t=257)
4B · Save | Right project · Name: cushion yourname | [▶ 4:49](https://youtu.be/auOQymH7-Rk?t=289)
Part 5 · Component and fabric
5A · Component | Right-click body → Create Components from Bodies | Rename: cushion | [▶ 5:03](https://youtu.be/auOQymH7-Rk?t=303)
5B · Fabric | MODIFY ▾ → Appearance · Fabric | Fabric (Light Brown) onto the cushion · Save | [▶ 5:25](https://youtu.be/auOQymH7-Rk?t=325)
Extra · Finished early? (optional)
Try leather | Appearance → Leather - Weathered | Timeline: Fillet 25 → 40 mm, compare
```

## Part 1 · New design in millimetres

[▶ Watch this part (0:00)](https://youtu.be/auOQymH7-Rk?t=0)

The finished chair has four legs, a cushion, a base, round dowels, a back that leans back 10°, and fancy woodwork on top. This lesson makes the cushion. The chair is drawn in millimetres.

| Setting | Value |
| --- | --- |
| Units | mm (millimetres) |
| Set as default | Off (this design only) |

1. Open Fusion. Click the **+** at the right end of the tabs along the top. A new **Untitled** design opens.
2. In the **Browser** (left side), click the small **›** arrow beside **Document Settings** ![Document Settings icon: a grey gear](../../assets/fusion/icon-document-settings.png). **Units** ![Units icon: a page with a ruler](../../assets/fusion/icon-units.png) shows under it.
3. Read the line. If it already says **Units: mm**, you are done. If it says **in**, point at **Units** ![Units icon: a page with a ruler](../../assets/fusion/icon-units.png) and click the small pencil button that appears (**Change Active Units** ![Change Active Units button: a pencil over a ruler](../../assets/fusion/icon-change-active-units.png)). The **Change Active Units** ![Change Active Units button: a pencil over a ruler](../../assets/fusion/icon-change-active-units.png) box opens. Set **Unit Type** to **Millimeter**, leave **Set as Default** unticked and click **OK**. The line now reads **Units: mm**.

- [ ] A new design is open and the Browser shows **Units: mm**

## Part 2 · The Form box

[▶ Watch this part (1:06)](https://youtu.be/auOQymH7-Rk?t=66)

### 2A · Open the Form tools

[▶ Watch (1:06)](https://youtu.be/auOQymH7-Rk?t=66)

1. On the **SOLID** tab, open the **CREATE ▾** menu and choose **Create Form** ![Create Form icon: a purple box with a green plus](../../assets/fusion/icon-create-form.png). The toolbar changes to the purple **FORM** tab, with a green **FINISH FORM** tick at its right end.

### 2B · Draw the box

[▶ Watch (1:14)](https://youtu.be/auOQymH7-Rk?t=74)

| Box setting | Value |
| --- | --- |
| Plane | Front plane (XY: the one standing up, facing you) |
| Rectangle | Center |
| Direction | One Side |
| Size (amber) | 400 mm × 400 mm, centre on the origin |
| Height | Keep the height Fusion makes (in the video it comes out about 200 mm). If a Height box asks, type 200 |

**Quick notes:** **Box** is the purple cube, 2nd button on the FORM tab · type the sizes, don't drag · millimetres, not centimetres (400 mm = 40 cm).

1. On the **FORM** tab, click **Box** (the purple cube, 2nd button under CREATE). The **BOX** box opens at the top-left of the canvas and the three origin planes appear.
2. Click the **front** plane: the square standing up, facing you. The view turns to look straight at it (the ViewCube says **FRONT**).
3. In the **BOX** box, set **Rectangle** to **Center** and **Direction** to **One Side**.
4. Click the **origin** (the dot where the red and green axes cross). Move the mouse up and to the right. A rectangle grows from the middle, with two dimension boxes.
5. Take your hand off the mouse. Type `400` in the highlighted box, press **Tab**, type `400` in the other box and press **Enter**. A soft, rounded grey box appears, cut into four squares by black lines. If the box is tiny, check Part 1: the units must say **mm**.
6. If the **BOX** box is still open with a **Height** (or other) setting, leave the values as they are and click **OK**.

**Pick the right one:** You type **400**, not 40. In the video Rory first drew it in the wrong units and the cushion came out very small.

### 2C · Finish the form

[▶ Watch (1:56)](https://youtu.be/auOQymH7-Rk?t=116)

You could push and pull parts of the shape to change it, but this lesson keeps the shape as it is and makes the bottom flat in Part 3 instead.

1. Click **Home** ![Home icon: a small white house](../../assets/fusion/icon-home.png) (beside the ViewCube, top-right). You see the cushion at an angle: a soft, rounded block.
2. Click **FINISH FORM**, the green tick at the right end of the **FORM** tab. The toolbar goes back to the **SOLID** tab and **Body1** appears under **Bodies** in the Browser.

- [ ] A soft, rounded 400 × 400 mm block sits at the origin
- [ ] The toolbar shows the **SOLID** tab again, not the purple FORM tab

## Part 3 · Flatten the bottom

[▶ Watch this part (2:20)](https://youtu.be/auOQymH7-Rk?t=140)

The bottom of a cushion is flat so it sits on the chair. You make a plane beside the cushion, draw a rectangle on it, and push the rectangle through to cut the bottom off. Rory has used this sketch-and-cut way in earlier lessons.

### 3A · An offset plane beside the cushion

[▶ Watch (2:20)](https://youtu.be/auOQymH7-Rk?t=140)

| Offset Plane setting | Value |
| --- | --- |
| Plane | XZ (from the Browser's **Origin** folder) |
| Distance | -260 mm (anything past 200 mm works: 200 is the cushion's edge) |

1. In the **Browser**, click the **eye** ![Eye icon: shows or hides an item](../../assets/fusion/icon-browser-eye.png) beside **Origin**. The three origin planes and axes show on the canvas.
2. Click the **eye** ![Eye icon: shows or hides an item](../../assets/fusion/icon-browser-eye.png) beside **Bodies** to hide the cushion for a moment. Only the origin planes show, so they are easy to click.
3. On the **SOLID** tab, open **CONSTRUCT ▾** and choose **Offset Plane** ![Offset Plane icon: a green and an orange plane](../../assets/fusion/icon-offset-plane.png) (the first choice). The **OFFSET PLANE** box opens.
4. In the Browser, click the small **›** beside **Origin** and click **XZ**. A blue plane highlights on the canvas. (The video says it doesn't matter which of the two planes through the cushion's sides you use, because the cushion is 400 × 400. XZ keeps the steps below matching.)
5. Type `-260` in **Distance** and press **Enter**. A new orange plane appears 260 mm away. If you drag the arrow instead, go past **200**. Click **OK**. **Plane1** appears in a **Construction** folder in the Browser.
6. Click the **eye** ![Eye icon: shows or hides an item](../../assets/fusion/icon-browser-eye.png) beside **Bodies** again. The cushion comes back, with the new plane standing off to one side of it.

### 3B · Sketch the cut on the plane

[▶ Watch (3:07)](https://youtu.be/auOQymH7-Rk?t=187)

| Sketch | Value |
| --- | --- |
| Plane | Plane1 (the offset plane) |
| Shape | 2-Point Rectangle, wider than the cushion, crossing its bottom |
| Dimension (amber) | Top edge of the rectangle to the origin: 40 mm (about a tenth of the cushion) |

**Quick notes:** draw it on **Plane1**, not on the cushion · bigger than the cushion on both sides and below · only the top edge needs a size.

1. Click **Create Sketch** ![Create Sketch icon: a dashed sketch outline with a green plus](../../assets/fusion/icon-create-sketch.png) (left end of the **SOLID** tab), then click **Plane1**. The view turns to look straight at the plane, with the cushion's side behind it, and the toolbar switches to the **SKETCH** tab.
2. Look at the cushion's side: it is a rounded block sitting just above the red line through the origin (the side the box was drawn from in 2B). This side becomes the bottom.
3. Open **CREATE ▾** and choose **Rectangle → 2-Point Rectangle** ![Rectangle icon: a grey rectangle with two blue corner dots](../../assets/fusion/icon-rectangle.png) (shortcut **R**).
4. Click below the red line, out past the left side of the cushion. Move the mouse to the right, past the right side of the cushion, and up until the top edge is a little above the red line, inside the cushion. Click. A light blue rectangle covers the bottom of the cushion.
5. Choose **Sketch Dimension** ![Sketch Dimension icon: a blue dimension line with arrows](../../assets/fusion/icon-sketch-dimension.png) (shortcut **D**). Click the rectangle's **top edge**, then click the **origin** dot. Move the mouse off to the side and click to place the dimension.
6. Type `40` and press **Enter**. The top edge moves so it sits 40 mm from the origin. You can try other numbers and watch the edge move, but use 40 here.
7. Click **Finish Sketch** ![Finish Sketch icon: a green circle with a white tick](../../assets/fusion/icon-finish-sketch.png), the green tick at the right end of the **SKETCH** tab.

### 3C · Cut the bottom off

[▶ Watch (3:55)](https://youtu.be/auOQymH7-Rk?t=235)

| Extrude setting | Value |
| --- | --- |
| Profile | The rectangle on Plane1 |
| Direction | One Side, towards the cushion |
| Distance | 600 mm (right through the cushion and out the other side) |
| Operation | Cut (Fusion picks it on its own when the extrude goes into the body) |

1. Click **Home** ![Home icon: a small white house](../../assets/fusion/icon-home.png) so you see the cushion and the plane at an angle.
2. Open **CREATE ▾** and choose **Extrude** ![Extrude icon: a blue box with an arrow pointing up](../../assets/fusion/icon-extrude.png) (shortcut **E**). Click inside the rectangle. It turns blue.
3. Type `600` for **Distance** and press **Tab**. A long red box pushes through the cushion. Red means it is cutting. If the box goes away from the cushion instead, type `-600`.
4. Check **Operation** says **Cut** ![Operation Cut icon: a block with a red cut-out](../../assets/fusion/icon-operation-cut.png). Click **OK**. The bottom of the cushion is now flat.
5. Orbit ![Orbit icon: a curved arrow around a blue dot](../../assets/fusion/icon-orbit.png) underneath to look. A flat face with a sharp edge around it shows where the cut was.

- [ ] **Plane1** sits beside the cushion, and its sketch is in the Browser
- [ ] The cushion's bottom is flat, with a sharp edge all the way round

## Part 4 · Round it and save

[▶ Watch this part (4:17)](https://youtu.be/auOQymH7-Rk?t=257)

### 4A · Fillet the bottom edge

[▶ Watch (4:17)](https://youtu.be/auOQymH7-Rk?t=257)

| Fillet setting | Value |
| --- | --- |
| Edge | The sharp edge around the flat bottom |
| Radius | 25 mm (just a little curve) |

1. Press **Esc** once so no tool is running.
2. On the **SOLID** tab, open **MODIFY ▾** and choose **Fillet** ![Fillet icon: a blue curved corner](../../assets/fusion/icon-fillet.png) (shortcut **F**). The **FILLET** box opens on the right.
3. Orbit so you can see the bottom. Click the sharp edge around the flat face. It turns blue and an arrow appears.
4. Type `25` in the radius box and press **Enter**. The edge curves. Click **OK**. The bottom edge is now soft, like a real cushion.

### 4B · Save the design

[▶ Watch (4:49)](https://youtu.be/auOQymH7-Rk?t=289)

1. Click **Save** ![Save icon: a grey floppy disk](../../assets/fusion/icon-save.png) (top-left bar). The **Save** ![Save icon: a grey floppy disk](../../assets/fusion/icon-save.png) box opens.
2. Check the **Location** is your class project (the one your teacher gave you). Name the design `cushion yourname` and click **Save** ![Save icon: a grey floppy disk](../../assets/fusion/icon-save.png). The tab name changes from Untitled.

- [ ] The bottom edge is rounded (25 mm), not sharp
- [ ] The tab shows my design's name, not Untitled

## Part 5 · Component and fabric

[▶ Watch this part (5:03)](https://youtu.be/auOQymH7-Rk?t=303)

### 5A · Make it a component named cushion

[▶ Watch (5:03)](https://youtu.be/auOQymH7-Rk?t=303)

The chair will have many parts. Making each one a component with a clear name keeps them apart in the Browser.

1. In the **Browser**, click the small **›** beside **Bodies**. **Body1** shows under it.
2. Right-click **Body1** and choose **Create Components from Bodies**. **Bodies** disappears and a new component (a small box icon) shows in the Browser.
3. Right-click the new component and choose **Rename**. Its name turns into a text box.
4. Type `cushion` and press **Enter**. The Browser now shows **cushion**.

### 5B · Give it a fabric look

[▶ Watch (5:25)](https://youtu.be/auOQymH7-Rk?t=325)

| Appearance | Value |
| --- | --- |
| Library | Fusion Appearances → Fabric |
| Choice | Fabric (Light Brown), a cream fabric with a woven pattern |
| Apply To | Bodies/Components |

1. On the **SOLID** tab, open **MODIFY ▾** and choose **Appearance** ![Appearance icon: a colour wheel](../../assets/fusion/icon-appearance.png) (shortcut **A**). The **APPEARANCE** box opens on the right.
2. Under **Library**, click the small **▶** arrow beside **Fabric**. The fabrics show: Fabric (Grey), Fabric (Light Brown), Fabric (White) and a Leather folder.
3. Drag **Fabric (Light Brown)** onto the cushion and let go. The cushion turns cream with a woven fabric pattern.
4. Click **Close**. Then click **Save** ![Save icon: a grey floppy disk](../../assets/fusion/icon-save.png).

- [ ] The Browser shows a component named **cushion**
- [ ] The cushion is cream fabric with a woven pattern

**Next:** the series continues in Parts 2 to 7 of the formal chair (legs, base, dowels, the 10° back and the top woodwork), which are coming to the site.

## Extra · Finished early?

Optional.

- **Try leather:** open **Appearance** ![Appearance icon: a colour wheel](../../assets/fusion/icon-appearance.png) again, open **Fabric → Leather** and drag **Leather - Weathered** onto the cushion. Which looks better on a formal chair? Put the one you like back before you save.
- **A softer edge:** on the **Timeline** (along the bottom), double-click the **Fillet** ![Fillet icon: a blue curved corner](../../assets/fusion/icon-fillet.png). Change **25** to `40` and click **OK**. Compare it with 25 mm, then choose one.

## Troubleshooting

| Problem | Fix |
| --- | --- |
| The box came out tiny | The units were wrong. Check **Document Settings → Units: mm** (Part 1), undo and draw the box again with 400. |
| You can't find Box | Box is on the purple **FORM** tab. Go to SOLID → CREATE ▾ → **Create Form** ![Create Form icon: a purple box with a green plus](../../assets/fusion/icon-create-form.png) first (2A). |
| Extrude, Fillet or Offset Plane is greyed out or missing | You are still in the FORM tab. Click **FINISH FORM** (2C). |
| You can't click the XZ plane | Click **XZ** in the Browser's **Origin** folder instead of on the canvas. |
| The sketch went onto the cushion, not the plane | Undo, click **Create Sketch** ![Create Sketch icon: a dashed sketch outline with a green plus](../../assets/fusion/icon-create-sketch.png) again and click **Plane1** (or click Plane1 in the Browser's Construction folder). |
| The extrude makes a new block instead of cutting | Set **Operation** to **Cut** ![Operation Cut icon: a block with a red cut-out](../../assets/fusion/icon-operation-cut.png), and make sure it points towards the cushion (use `-600` if needed). |
| Too much or too little was cut off | Double-click the sketch on the Timeline and change the dimension to 40 mm. |
| The fillet fails | Pick only the one edge around the flat bottom, or try a smaller radius such as 20. |
| The fabric went on only one face | In the Appearance box, set **Apply To** to **Bodies/Components** and drag it on again. |

## Video chapters

Copy this list into the YouTube description to add chapters to the video.

```
0:00 Introduction to the formal chair / Units: millimetres
0:32 The parts of the chair
1:06 Create Form for the cushion / Box: 400 x 400 from the centre
1:56 The soft cushion shape
2:20 Show the origin planes
2:35 Offset plane past the edge
3:07 Sketch on the new plane
3:22 Rectangle to cut the bottom
3:36 Dimension it 40 mm
3:55 Extrude through: cut
4:17 Fillet the bottom edge 25 mm
4:49 Save the design
5:03 Make it a component and rename it
5:25 Appearance: fabric
6:06 Cream fabric, all done
```
