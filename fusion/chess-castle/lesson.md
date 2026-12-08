---
title: Chess Castle: Revolve, Then Cut the Top
program: Fusion
foldintro: yes
video: https://youtu.be/IGghbvwaQxw
blurb: Revolve the castle (rook) from the same chess SVG in a 30 × 60 mm box, then build its notched top: an offset plane, a projected outline, a circular pattern of 10 lines and two Cut extrudes you edit in the Timeline. Second chess piece lesson. About one class period.
---
You make a chess castle (also called a rook). The body is made the same way as the pawn: an SVG outline revolved around a centre line. The new part is the top: you sketch a pattern of pie slices above the castle and cut notches and a hollow middle down into it. Then you change your mind about the depth and fix it in the **Timeline**. These steps are for the current version of Autodesk Fusion on Windows 11 (the video calls it Fusion 360, its old name). Every part has a ▶ link that jumps the video to that step.

**The chess piece series:** [1 Pawn](../chess-pawn/) · 2 Castle (this lesson) · [3 Knight](../chess-knight/)

### About this lesson

- **Learning objective:** We are learning to sketch on an offset plane, project a body's edges into a sketch, and change a feature after it is made.
- **Prior knowledge:** [Chess Pawn](../chess-pawn/) (you bring making the SVG, Insert SVG, fitting it in a box, and Revolve). Circular Pattern comes from [Fancy Cube 1](../fancy-cube-1/).
- **File you need:** **chess pieces.svg**, the SVG you made in [Chess Pawn](../chess-pawn/) Part 2.
- **Time:** about one class period

### Success criteria

- I can fit the castle from my SVG in a 30 × 60 mm box and clean up the sketch.
- I can put the axis line in the dead centre, trim lines, and revolve the castle with a flat bottom.
- I can make an offset plane above the castle, project its edges, and draw a circular pattern of 10 lines.
- I can cut notches and a hollow middle into the top with two Cut extrudes.
- I can edit a feature from the Timeline to change its depth or add more pieces.

### Key vocabulary

| Word | Meaning |
| --- | --- |
| **Offset Plane** ![Offset Plane icon: a green and an orange plane](../../assets/fusion/icon-offset-plane.png) | A new flat plane that floats a set distance away from a face or another plane. You can sketch on it. |
| **Project** ![Project icon: an outline dropped onto a sketch plane](../../assets/fusion/icon-project.png) | Copy the edges of a body into your sketch as lines, so you can draw around them. |
| **Trim** ![Trim icon: black scissors](../../assets/fusion/icon-trim.png) | The scissors tool. Click part of a line and it is cut away up to where it meets another line. |
| **Sketch Dimension** ![Sketch Dimension icon: a blue dimension line with arrows](../../assets/fusion/icon-sketch-dimension.png) | A measurement you put on a sketch, like a ruler. Shortcut D. |
| **Cut** ![Operation Cut icon: a block with a red cut-out](../../assets/fusion/icon-operation-cut.png) | An extrude that takes material away from a body instead of adding it. |
| **Edit Feature** | Open a step you already did from the Timeline and change it. Everything after it updates. |

### Colour key

| Colour | Meaning |
| --- | --- |
| Green | Safe to change. Only changes how it looks. |
| Amber | Changes the size or shape. Fine at the values given. |
| Red | Use with caution. A wrong choice gives a broken part or cuts the wrong thing. |

The **cut depths** (−10 then −8 mm, and −10 mm) in Part 4 are amber: too deep and the top gets thin. The **Operation: Cut** in 4A and 4C is red: if it says Join or New Body, you add a solid lump instead of cutting.

### Where things are

Most places are the same as in [Chess Pawn](../chess-pawn/). New ones for this lesson:

| Thing | Where on the screen |
| --- | --- |
| **Sketch Dimension** ![Sketch Dimension icon: a blue dimension line with arrows](../../assets/fusion/icon-sketch-dimension.png) | Fusion: SKETCH tab, last item in the CREATE ▾ menu (Shortcut: D) |
| **Trim** ![Trim icon: black scissors](../../assets/fusion/icon-trim.png) (scissors) | Fusion: SKETCH tab, MODIFY ▾ menu (Shortcut: T) |
| **CONSTRUCT ▾** menu | Fusion: SOLID tab, in the middle of the toolbar. **Offset Plane** ![Offset Plane icon: a green and an orange plane](../../assets/fusion/icon-offset-plane.png) is the top choice |
| **Project / Include** | Fusion: SKETCH tab, CREATE ▾ → Project / Include → Project (Shortcut: P) |
| **Circle** ![Circle icon: a circle with a blue diameter arrow](../../assets/fusion/icon-circle.png), **Line** ![Line icon: a dashed line ending in an arc](../../assets/fusion/icon-line.png), **Circular Pattern** ![Circular Pattern icon: blue dots in a ring](../../assets/fusion/icon-circular-pattern.png) | Fusion: SKETCH tab, CREATE ▾ menu. Circle → Center Diameter Circle (Shortcut: C) |
| **Extrude** ![Extrude icon: a blue box with an arrow pointing up](../../assets/fusion/icon-extrude.png) | Fusion: SOLID tab, CREATE ▾ menu (Shortcut: E) |
| **Timeline** | Fusion: along the very bottom of the screen. One icon for every step you did |
| **Browser** eye buttons | Fusion: left side. The eye beside **Bodies**, **Sketches** or **Construction** hides or shows them |
| **Orbit** ![Orbit icon: a curved arrow around a blue dot](../../assets/fusion/icon-orbit.png) and **Home** ![Home icon: a small white house](../../assets/fusion/icon-home.png) | Fusion: Orbit on the navigation bar, bottom centre of the canvas; Home beside the ViewCube, top-right |

A folded item in the **Browser** opens with the small **›** arrow on its left. Tool boxes open on the right side of the canvas.

```brief
Part 1 · Size box and SVG
1A · Size box | New design · Create Sketch: front plane | Center Rectangle 30 · Tab · 60 mm (amber) | [▶ 0:08](https://youtu.be/IGghbvwaQxw?t=8)
1B · Insert SVG | INSERT ▾ → Insert SVG · chess pieces.svg | Fit the castle in the box · OK | [▶ 0:38](https://youtu.be/IGghbvwaQxw?t=38)
1C · Clean up | Delete top, bottom, left sides + diagonals | Keep right side · delete other pieces | [▶ 0:57](https://youtu.be/IGghbvwaQxw?t=57)
Part 2 · Axis and revolve
2A · Axis line | Drag the kept line's ends onto the green axis | Check: D · about 13 mm each side | [▶ 1:28](https://youtu.be/IGghbvwaQxw?t=88)
2B · Trim | MODIFY ▾ → Trim (T) | Inner lines, left half only | [▶ 2:36](https://youtu.be/IGghbvwaQxw?t=156)
2C · Revolve | Finish Sketch · CREATE ▾ → Revolve | Profile: left half · Axis: the line | [▶ 2:58](https://youtu.be/IGghbvwaQxw?t=178)
Part 3 · Sketch the top
3A · Offset plane | CONSTRUCT ▾ → Offset Plane | Top face · 5 mm up | [▶ 3:22](https://youtu.be/IGghbvwaQxw?t=202)
3B · Project | Create Sketch on the new plane | Project (P) · the castle body · OK | [▶ 3:45](https://youtu.be/IGghbvwaQxw?t=225)
3C · Circle and line | Center Diameter Circle 35 mm on the centre | 1 line from centre past the circle | [▶ 4:12](https://youtu.be/IGghbvwaQxw?t=252)
3D · Circular Pattern | CREATE ▾ → Circular Pattern | Objects: line · Center: centre point · Quantity 10 | Not Rectangular | [▶ 4:34](https://youtu.be/IGghbvwaQxw?t=274)
3E · Middle circle | Center Diameter Circle 15 mm · Finish Sketch | Bodies eye on | [▶ 5:04](https://youtu.be/IGghbvwaQxw?t=304)
Part 4 · Cut the top
4A · Notches | Extrude · every 2nd slice outside 15 mm | −10 mm (amber) · Operation: Cut (red) | [▶ 5:21](https://youtu.be/IGghbvwaQxw?t=321)
4B · Fix the wall | Timeline: right-click Extrude → Edit Feature | Add the missed pieces of those slices | [▶ 5:37](https://youtu.be/IGghbvwaQxw?t=337)
4C · Hollow middle | Sketches eye on · Extrude | All pieces inside 15 mm · −10 mm · Cut | [▶ 6:04](https://youtu.be/IGghbvwaQxw?t=364)
4D · Change your mind | Double-click 1st Extrude · −8 mm | Edit 2nd: every middle pie · Save | [▶ 6:55](https://youtu.be/IGghbvwaQxw?t=415)
Extra · Finished early? (optional)
Make it shine | Appearance as in Chess Pawn 5A | RENDER workspace · screenshot
```

**Links for this lesson:** Before you start: **[Chess Pawn](../chess-pawn/)** (making chess pieces.svg)

## Part 1 · Size box and SVG

[▶ Watch this part (0:00)](https://youtu.be/IGghbvwaQxw?t=0)

This is the same as Parts 1 and 3 of [Chess Pawn](../chess-pawn/), with a bigger box and the castle instead of the pawn.

### 1A · New design and the size box

[▶ Watch (0:08)](https://youtu.be/IGghbvwaQxw?t=8)

| Setting | Value |
| --- | --- |
| Sketch plane | The front plane: standing up, facing you (ViewCube says FRONT) |
| Rectangle | Center Rectangle, centre on the origin |
| Size (amber) | 30 mm wide × 60 mm high (the pawn was 25 × 50) |

1. In Fusion, click the **+** at the right end of the tabs along the top. A new **Untitled** design opens.
2. Click **Create Sketch** ![Create Sketch icon: a dashed sketch outline with a green plus](../../assets/fusion/icon-create-sketch.png) and click the plane that **stands up and faces you**. The ViewCube says **FRONT** and the **SKETCH** tab opens.
3. Open **CREATE ▾** → **Rectangle → Center Rectangle** ![Center Rectangle icon: a grey rectangle with a blue dot in the middle](../../assets/fusion/icon-center-rectangle.png). Click the **origin** and move the mouse up and to the right.
4. Type `30`, press **Tab**, type `60` and press **Enter**. A 30 × 60 mm rectangle sits centred on the origin. If you typed in the wrong box, press **Tab** to go back to the other box before you press Enter. Press **Esc**.

### 1B · Insert the SVG and fit the castle

[▶ Watch (0:38)](https://youtu.be/IGghbvwaQxw?t=38)

1. Open **INSERT ▾** and choose **Insert SVG**. Click the **folder** button, then **Desktop**, then **chess pieces** (the SVG) and **Open**. The pieces appear with handles on them.
2. Use the **quarter-circle** handle to scale and the **square** handle to move, as in [Chess Pawn 3B](../chess-pawn/#part3). Fit the **castle** inside the box: bottom on the bottom, top touching the top, in the middle left to right.
3. Click **OK**. The picture's lines join the sketch.

### 1C · Clean up the sketch

[▶ Watch (0:57)](https://youtu.be/IGghbvwaQxw?t=57)

| Delete | Keep |
| --- | --- |
| The top, bottom and left sides of the box, and the two dashed corner-to-corner lines | The **right side** of the box (you use it as the axis line in 2A) |
| Every other chess piece | The castle outline |

1. Click the box's **top**, **bottom** and **left** sides and the two dashed diagonal lines. Hold **Ctrl** to pick more than one. They turn blue. Press **Delete**. Only the right side of the box stays.
2. Drag from **right to left** over the other chess pieces (the dashed box picks anything it touches) and press **Delete**. Click any small bits left behind and delete them too. Keeping them does no harm, but the sketch is easier to work with without them.

- [ ] The castle outline sits where the box was, about 30 mm wide and 60 mm tall
- [ ] One upright line (the box's old right side) is still there
- [ ] No other chess pieces are left

## Part 2 · Axis and revolve

[▶ Watch this part (1:28)](https://youtu.be/IGghbvwaQxw?t=88)

### 2A · Move the line to the dead centre

[▶ Watch (1:28)](https://youtu.be/IGghbvwaQxw?t=88)

In the pawn lesson you drew a new axis line. This time you reuse the box's old right side. The box was centred on the origin, so the centre of the castle is the green (vertical) axis line through the origin.

| Axis line | Value |
| --- | --- |
| Where | On the green axis line, through the origin |
| Length | From above the top of the castle to below the bottom |
| Check (optional) | Sketch Dimension from the line to the castle's widest edge: about 13 mm on each side |

1. Click the **top end** of the kept line (its end point) and drag it onto the green axis line, a little **above** the top of the castle. Let go. The line tilts to follow.
2. Drag the **bottom end** onto the green axis line, a little **below** the bottom of the castle. The line is now straight up and down through the middle of the castle.
3. To check it is in the middle, press **Esc** so nothing is selected, then open **CREATE ▾** → **Sketch Dimension** ![Sketch Dimension icon: a blue dimension line with arrows](../../assets/fusion/icon-sketch-dimension.png) (shortcut **D**). Click the line, then click the widest point of the castle's outer edge on the left. Move the mouse down and the number shows (about **13 mm** in the video). Press **Esc** without clicking again, so the dimension isn't added. Your eyes are pretty good at finding the middle, so this check is optional.

### 2B · Trim the inner lines on the left half

[▶ Watch (2:36)](https://youtu.be/IGghbvwaQxw?t=156)

The SVG outline has two lines, an outer and an inner one, so the left half is split into lots of pieces. Trimming the inner lines on the left joins those pieces into one, so one click picks the whole half in 2C. You only revolve the left half, so leave the right half as it is.

1. Open **MODIFY ▾** and choose **Trim** ![Trim icon: black scissors](../../assets/fusion/icon-trim.png) (the scissors, shortcut **T**).
2. Point at one of the **inner** outline lines on the **left half**. The part that will be cut turns red. Click it. It disappears up to the next line it meets.
3. Keep clicking the inner lines on the left half until none are left. Don't trim the outer outline or the axis line. If you cut the wrong one, press **Ctrl + Z**.
4. Press **Esc** to put the scissors down.

### 2C · Finish the sketch and Revolve

[▶ Watch (2:58)](https://youtu.be/IGghbvwaQxw?t=178)

| Revolve setting | Value |
| --- | --- |
| Profile | The left half of the castle (one piece now) |
| Axis | The line from 2A |
| Operation | New Body |

1. Click **Finish Sketch** ![Finish Sketch icon: a green circle with a white tick](../../assets/fusion/icon-finish-sketch.png).
2. Open **CREATE ▾** and choose **Revolve** ![Revolve icon: a blue arc with a curved arrow](../../assets/fusion/icon-revolve.png). Click inside the **left half** of the castle. It all turns blue as **one** piece.
3. Click **Select** beside **Axis**, then click the line. A see-through orange castle appears. Click **OK**.
4. Click **Home** ![Home icon: a small white house](../../assets/fusion/icon-home.png) and orbit around it. It has a flat bottom, but the top is plain: the notches came out round, because a spun shape can't have notches. You make them in Parts 3 and 4.
5. Click **Save** ![Save icon: a grey floppy disk](../../assets/fusion/icon-save.png) and name it `chess castle yourname`.

- [ ] A solid castle body stands on a flat bottom
- [ ] Its top is round and plain, with no notches yet
- [ ] The design is saved with my name

## Part 3 · Sketch the top

[▶ Watch this part (3:14)](https://youtu.be/IGghbvwaQxw?t=194)

### 3A · An offset plane above the castle

[▶ Watch (3:22)](https://youtu.be/IGghbvwaQxw?t=202)

| Offset Plane | Value |
| --- | --- |
| Plane | The flat top face of the castle |
| Distance | 5 mm (above the top) |

1. Press **Esc** to make sure no tool is running.
2. On the **SOLID** tab, open **CONSTRUCT ▾**. There are lots of choices: click the top one, **Offset Plane** ![Offset Plane icon: a green and an orange plane](../../assets/fusion/icon-offset-plane.png). The **Offset Plane** ![Offset Plane icon: a green and an orange plane](../../assets/fusion/icon-offset-plane.png) box opens.
3. Click the flat **top face** of the castle (the ring around the round top). An orange plane appears on it with an arrow.
4. Type `5` for **Distance** and press **Enter**. The plane floats 5 mm above the castle. Look at it from the side (click **FRONT** on the ViewCube, then **Home** ![Home icon: a small white house](../../assets/fusion/icon-home.png)) to see the gap. Click **OK** if the box is still open.

### 3B · Sketch on the plane and project the castle

[▶ Watch (3:45)](https://youtu.be/IGghbvwaQxw?t=225)

1. Click **Create Sketch** ![Create Sketch icon: a dashed sketch outline with a green plus](../../assets/fusion/icon-create-sketch.png) and click the new orange plane. The view turns to look straight down on it.
2. Open **CREATE ▾** → **Project / Include** → **Project** ![Project icon: an outline dropped onto a sketch plane](../../assets/fusion/icon-project.png) (shortcut **P**). The **Project** ![Project icon: an outline dropped onto a sketch plane](../../assets/fusion/icon-project.png) box opens.
3. Set **Selection Filter** to **Bodies**, then click the castle. It turns blue. Click **OK**.
4. In the **Browser**, click the **eye** ![Eye icon: shows or hides an item](../../assets/fusion/icon-browser-eye.png) beside **Bodies** to hide the castle. Now you can see the purple circles that Project copied into your sketch: the outline of the castle seen from above.

### 3C · A big circle and one line

[▶ Watch (4:12)](https://youtu.be/IGghbvwaQxw?t=252)

| Sketch item | Value |
| --- | --- |
| Circle | Center Diameter Circle, on the centre point, 35 mm (bigger than the castle, which is under 30 mm) |
| Line | One line from the centre point out past the 35 mm circle, any direction |

1. Open **CREATE ▾** → **Circle** ![Circle icon: a circle with a blue diameter arrow](../../assets/fusion/icon-circle.png) → **Center Diameter Circle** (shortcut **C**). Click the **centre point** (the dot in the middle of the projected circles). Type `35` and press **Enter**. A big circle appears around everything. It can be "ridiculously big": it only has to be bigger than the castle. Press **Esc**.
2. Open **CREATE ▾** → **Line** ![Line icon: a dashed line ending in an arc](../../assets/fusion/icon-line.png) (shortcut **L**). Click the **centre point**, then click a point **outside** the big circle. It doesn't matter which way it points, because you copy it next. Press **Esc** twice.

### 3D · Copy the line round with Circular Pattern

[▶ Watch (4:34)](https://youtu.be/IGghbvwaQxw?t=274)

| Circular Pattern | Value |
| --- | --- |
| Objects | The line from 3C |
| Center Point | The centre point |
| Quantity | 10 (the default is 3) |

1. Open **CREATE ▾** and choose **Circular Pattern** ![Circular Pattern icon: blue dots in a ring](../../assets/fusion/icon-circular-pattern.png) (in the video he says "rectangular pattern", but the tool he uses is Circular Pattern). The **Circular Pattern** ![Circular Pattern icon: blue dots in a ring](../../assets/fusion/icon-circular-pattern.png) box opens.
2. Click the line. It turns blue.
3. Click **Select** beside **Center Point**, then click the centre point. Three copies of the line appear, spread around.
4. Type `10` for **Quantity** and press **Enter**. Ten lines now cut the circles into 10 pie slices. Click **OK**.

### 3E · A 15 mm circle in the middle

[▶ Watch (5:04)](https://youtu.be/IGghbvwaQxw?t=304)

| Sketch item | Value |
| --- | --- |
| Circle | Center Diameter Circle, on the centre point, 15 mm |

1. Open **CREATE ▾** → **Circle** ![Circle icon: a circle with a blue diameter arrow](../../assets/fusion/icon-circle.png) → **Center Diameter Circle**. Click the centre point, type `15` and press **Enter**. Press **Esc**. This circle is the edge of the hollow middle.
2. Click **Finish Sketch** ![Finish Sketch icon: a green circle with a white tick](../../assets/fusion/icon-finish-sketch.png).
3. In the **Browser**, click the **eye** ![Eye icon: shows or hides an item](../../assets/fusion/icon-browser-eye.png) beside **Bodies** to show the castle again.

- [ ] An orange plane floats 5 mm above the castle (it may be hidden under Construction)
- [ ] Sketch2 on that plane has the projected circles, a 35 mm circle, a 15 mm circle and 10 lines making pie slices
- [ ] The castle body is showing again

## Part 4 · Cut the top

[▶ Watch this part (5:15)](https://youtu.be/IGghbvwaQxw?t=315)

The sketch floats 5 mm above the castle, so the first 5 mm of every cut goes through air. A −10 mm cut goes 5 mm into the castle.

### 4A · Cut the notches

[▶ Watch (5:21)](https://youtu.be/IGghbvwaQxw?t=321)

| Extrude | Value |
| --- | --- |
| Profiles | Every second pie slice, the part outside the 15 mm circle (5 slices) |
| Direction | Down into the castle |
| Distance (amber) | −10 mm |
| Operation (red) | Cut |

1. Open **CREATE ▾** and choose **Extrude** ![Extrude icon: a blue box with an arrow pointing up](../../assets/fusion/icon-extrude.png) (shortcut **E**).
2. Click the pieces of one pie slice **outside** the 15 mm circle. Skip the next slice, then click the one after that. Go all the way round until **5** slices are blue, with a gap between each one.
3. Type `-10` for **Distance** (or drag the arrow down). The preview goes down into the castle.
4. Check **Operation** says **Cut** ![Operation Cut icon: a block with a red cut-out](../../assets/fusion/icon-operation-cut.png). The preview turns red. Click **OK**. Notches appear in the top. You may see a thin **wall** still standing in some notches: the projected circles split each slice into several pieces, and some weren't picked. You fix that next.

### 4B · Fix the wall with Edit Feature

[▶ Watch (5:37)](https://youtu.be/IGghbvwaQxw?t=337)

1. Look at the **Timeline** along the bottom of the screen. The last icon is the extrude you just made. Right-click it and choose **Edit Feature**. The **Edit Feature** box opens with your slices still picked.
2. If you can't see the sketch, click the **eye** ![Eye icon: shows or hides an item](../../assets/fusion/icon-browser-eye.png) beside **Sketches** in the **Browser** (sketches often turn off by themselves after an extrude).
3. Click the pieces of the same 5 slices that weren't picked: the narrow strips that made the wall. If you click one by mistake, click it again to unselect it.
4. Click **OK**. The walls are gone and each notch is clean.

### 4C · Cut the hollow middle

[▶ Watch (6:04)](https://youtu.be/IGghbvwaQxw?t=364)

| Extrude | Value |
| --- | --- |
| Profiles | Every piece **inside** the 15 mm circle (all the way round) |
| Distance (amber) | −10 mm |
| Operation (red) | Cut |

1. Make sure the sketch is showing (the **eye** ![Eye icon: shows or hides an item](../../assets/fusion/icon-browser-eye.png) beside **Sketches**).
2. Open **CREATE ▾** → **Extrude** ![Extrude icon: a blue box with an arrow pointing up](../../assets/fusion/icon-extrude.png). Click every pie piece **inside** the 15 mm circle, all the way round, including the tiny ones right in the middle.
3. Type `-10` for **Distance**. Check **Operation** says **Cut** ![Operation Cut icon: a block with a red cut-out](../../assets/fusion/icon-operation-cut.png). Click **OK**. The middle of the top is now hollow.
4. Click the **eye** ![Eye icon: shows or hides an item](../../assets/fusion/icon-browser-eye.png) beside **Sketches** to hide the sketch. You have to turn it off yourself this time.

### 4D · Change your mind: edit the depths

[▶ Watch (6:55)](https://youtu.be/IGghbvwaQxw?t=415)

| Feature | Change |
| --- | --- |
| First Extrude (notches) | Distance −10 → −8 mm, so the notches are shallower (3 mm into the castle) |
| Second Extrude (middle) | Make sure every pie in the middle is picked |

1. In the **Timeline**, **double-click** the first of the two extrude icons (the notches). The **Edit Feature** box opens.
2. Change **Distance** to `-8` and click **OK**. The notches get shallower. That looks a bit more like a castle.
3. Right-click the second extrude icon (the middle) → **Edit Feature**. Show the sketch if you need to, and click any middle pie you missed. Click **OK**.
4. Orbit around the castle and check you like it. Yours can be different: try other depths if you want.
5. Click **Save** ![Save icon: a grey floppy disk](../../assets/fusion/icon-save.png).

- [ ] The castle has 5 clean notches around its top
- [ ] The middle of the top is hollow
- [ ] I changed the notch depth to −8 mm with Edit Feature
- [ ] The sketch is hidden and the design is saved

## Extra · Finished early?

Optional.

- **Make it shine:** give the castle an appearance as in [Chess Pawn 5A](../chess-pawn/#part5) (Metal → Aluminum → Aluminum - Anodized Glossy (Blue), or any you like). Then switch to the **RENDER** workspace, take a screenshot, and go back to **DESIGN**.

## Troubleshooting

| Problem | Fix |
| --- | --- |
| The end of the kept line won't move | Click right on its end point, not the middle. If it still won't move, delete it and draw a new **Line** from above the castle down through the origin, as in [Chess Pawn 4A](../chess-pawn/#part4). |
| Revolve picks only small bits of the left half | Some inner lines are still there. Edit the sketch (right-click Sketch1 in the Timeline → Edit Sketch) and trim them (2B). |
| Trim cut away the outer outline | Ctrl + Z. Point first: the red part shows what will be cut before you click. |
| Offset Plane went down into the castle | Type `5`, not `-5`, or drag the arrow up. |
| Project shows nothing | Set **Selection Filter** to **Bodies** and click the castle. Hide the body with its eye to see the purple lines. |
| Circular Pattern made copies in rows | You picked Rectangular Pattern. Undo and choose **Circular Pattern** ![Circular Pattern icon: blue dots in a ring](../../assets/fusion/icon-circular-pattern.png). |
| The extrude added a lump on top | **Operation** said Join or New Body. Edit Feature and change it to **Cut** ![Operation Cut icon: a block with a red cut-out](../../assets/fusion/icon-operation-cut.png). |
| A thin wall is left in the notches | Edit Feature and pick the missing pieces of those slices (4B). |
| The top didn't change at all | The distance was only −5 mm, which stops at the top of the castle. Use −8 or −10. |
| I can't see the sketch to pick pieces | Click the eye beside **Sketches** in the Browser. |

## Video chapters

Copy this list into the YouTube description to add chapters to the video.

```
0:00 Next piece: the castle / Centre rectangle 30 x 60 mm
0:38 Insert the same SVG and fit it
0:57 Delete the box and extra pieces
1:28 Move the axis line to the centre
1:45 Check the middle with Sketch Dimension
2:36 Trim lines to make selecting easier
2:58 Revolve with a flat bottom
3:22 Offset plane 5 mm above the top
3:45 Sketch and project the body
4:12 A 35 mm circle and one line
4:34 Circular pattern of 10 lines
5:04 A 15 mm circle in the middle
5:21 Cut the notches
5:37 Edit Feature to fix the wall
6:04 Cut the hollow middle
6:55 Change the depth to 8 mm
7:19 Edit the middle cut
7:34 Wrap up
```
