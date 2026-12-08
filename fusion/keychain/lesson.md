---
title: Print in Place Keychain
program: Fusion
foldintro: yes
video: https://youtu.be/97-jkNmUyOs
blurb: Sketch one chain link from exact sizes (12.5 mm centre to centre), extrude its body, tongue, slot and peg with symmetric extrudes, then copy it with Paste New so two links hook together with an air gap and print as a moving chain. About one class period.
---
You make one link of a chain that prints **in place**: the links come off the 3D printer already hooked together and able to swing. Then you copy the link so two (or more) links lock together. These steps are for the current version of Autodesk Fusion on Windows 11. All sizes are in millimetres. Every part has a ▶ link that jumps the video to that step.

@figure+ link-sketch.svg The link sketch from the video. A and C become the 8 mm body, D and E the thin tongue, A gets the slot cut, B becomes the peg, and F stays a hole.

### About this lesson

- **Learning objective:** We are learning to design moving parts with an air gap, so they print already put together.
- **Prior knowledge:** [Chess Knight](../chess-knight/) (you bring the Symmetric extrude and editing a sketch). Sketching lines, circles and dimensions come from [Groove Block 1: Make the Object](../lesson-00-groove-block/).
- **File you need:** none. You start from a new design.
- **Time:** about one class period

### Success criteria

- I can sketch the link from its sizes, with a construction centre line, tangent lines, mirror and trim.
- I can extrude the body, tongue, slot and peg to the right thicknesses.
- I can make the link a component and copy it with Paste New so two links hook together.
- I can check the air gap with see-through links and add colours.

### Key vocabulary

| Word | Meaning |
| --- | --- |
| **Print in place** | A moving part that prints already put together, with gaps so the pieces don't stick to each other. |
| **Air gap** (clearance) | The small empty space between two parts that lets them move. |
| **Construction line** | A dashed helper line in a sketch. It is not part of any profile. |
| **Tangent** ![Tangent icon: a line touching a red circle](../../assets/fusion/icon-tangent.png) | A line that just touches a circle at one point without crossing it. |
| **Mirror** ![Mirror icon: two triangles facing each other](../../assets/fusion/icon-mirror.png) | Copy sketch lines to the other side of a line. |
| **Trim** ![Trim icon: black scissors](../../assets/fusion/icon-trim.png) | Cut away a piece of a sketch line up to where it meets another line. |
| **Component** | A part with its own name in the Browser that can be copied and moved on its own. |
| **Paste New** | Paste a copy of a component as a separate new component. |
| **Opacity** | How see-through a part is. 100% is solid. |

### Colour key

| Colour | Meaning |
| --- | --- |
| Green | Safe to change. Only changes how it looks. |
| Amber | Changes the shape. Fine at the values given. |
| Red | Use with caution. A wrong value makes the links stick together or fall apart. |

The **tongue** (1.45 mm in 2B) and **slot** (1.55 mm in 2C) thicknesses are red: they make the air gap. The **move distance** (12.5 mm in 3C) is amber: it must match the sketch's centre-to-centre size.

### The link sketch

Keep this drawing open while you sketch. The letters are the areas (profiles) you click in Part 2.

| Area | What it becomes | Extrude (Symmetric) |
| --- | --- | --- |
| A + C | Main body | 4 mm (8 mm thick) · New Body |
| D + E | Tongue with a Ø4.5 hole | 1.45 mm (2.9 mm thick) · Join |
| A | Slot for the next link's tongue | 1.55 mm (3.1 mm thick) · Cut |
| B | Peg | 4 mm (8 mm thick) · Join |
| F | Hole (not extruded) | |

**Quick notes:** 2B tongue · 2C slot · 2D peg, in that order. Slot 3.1 − tongue 2.9 = 0.1 mm gap on each side. Hole Ø4.5 − peg Ø3.5 = 0.5 mm gap all round.

### Where things are

| Thing | Where on the screen |
| --- | --- |
| **Save** ![Save icon: a grey floppy disk](../../assets/fusion/icon-save.png) | Fusion: top-left bar, just right of the File menu |
| **Create Sketch** ![Create Sketch icon: a dashed sketch outline with a green plus](../../assets/fusion/icon-create-sketch.png) | Fusion: toolbar, left end of the SOLID tab |
| **SKETCH** tab | Fusion: toolbar, opens on its own while you sketch. **CREATE ▾**: Line (L), Circle → Center Diameter Circle (C), Arc → 3-Point Arc, Mirror, Sketch Dimension ![Sketch Dimension icon: a blue dimension arrow with a red line](../../assets/fusion/icon-sketch-dimension.png) (D). **MODIFY ▾**: Trim (T). **CONSTRAINTS**: Tangent |
| **Sketch Palette** | Fusion: right side while you sketch. **Linetype** has the Construction button |
| **Finish Sketch** ![Finish Sketch icon: a green circle with a white tick](../../assets/fusion/icon-finish-sketch.png) | Fusion: green tick at the right end of the SKETCH tab |
| **Extrude** ![Extrude icon: a blue box with an arrow pointing up](../../assets/fusion/icon-extrude.png) | Fusion: SOLID tab, CREATE ▾ menu (Shortcut: E) |
| **Browser** | Fusion: left side, under the toolbar. Bodies, Sketches and components |
| **ViewCube** and **Home** ![Home icon: a small white house](../../assets/fusion/icon-home.png) | Fusion: top-right corner of the canvas. The Home button shows only when the mouse is near the ViewCube |
| **Navigation bar**: Orbit ![Orbit icon: a curved arrow around a blue dot](../../assets/fusion/icon-orbit.png) · Pan ![Pan icon: an open hand](../../assets/fusion/icon-pan.png) · Zoom ![Zoom icon: a magnifying glass with plus and minus](../../assets/fusion/icon-zoom.png) · Fit ![Fit icon: a magnifying glass in a dashed box](../../assets/fusion/icon-fit.png) | Fusion: bottom centre of the canvas, just above the Timeline |

A folded item in the **Browser** opens with the small **›** arrow on its left. Feature boxes (Extrude, Move/Copy) open on the right side of the canvas.

```brief
Part 1 · Sketch the link
1A · Centre line | Front plane · Line from origin → 12.5 | Construction (X) | [▶ 0:16](https://youtu.be/97-jkNmUyOs?t=16)
1B · End circles | Back: Ø3.5 · Ø6 | Front: Ø3.5 · Ø4.5 · Ø6 | [▶ 0:44](https://youtu.be/97-jkNmUyOs?t=44)
1C · Tangent lines | Top line · Tangent to both Ø6 | Mirror across centre line | [▶ 2:18](https://youtu.be/97-jkNmUyOs?t=138)
1D · Socket circle | Ø6 on the centre line | D: 5.5 from back centre · Trim left half | [▶ 3:15](https://youtu.be/97-jkNmUyOs?t=195)
1E · Clearance arc | Ø6 centred on edge of back Ø3.5 | Trim · trim back Ø6 right half | [▶ 4:16](https://youtu.be/97-jkNmUyOs?t=256)
1F · Corner arcs | 3-Point Arc at the 2 sharp points | Mirror · Trim · Finish Sketch | [▶ 5:48](https://youtu.be/97-jkNmUyOs?t=348)
Part 2 · Extrude the link
2A · Body | A + C · Symmetric 4 mm | New Body | [▶ 7:07](https://youtu.be/97-jkNmUyOs?t=427)
2B · Tongue | D + E · Symmetric 1.45 mm | Join | [▶ 7:49](https://youtu.be/97-jkNmUyOs?t=469)
2C · Slot | Hide body · A · Symmetric 1.55 mm | Cut · show body · OK | [▶ 8:54](https://youtu.be/97-jkNmUyOs?t=534)
2D · Peg | B · Symmetric 4 mm | Join · hide sketch | [▶ 10:06](https://youtu.be/97-jkNmUyOs?t=606)
Part 3 · Two links
3A · Save | Save: single link yourname | [▶ 11:04](https://youtu.be/97-jkNmUyOs?t=664)
3B · Component | Bodies → right-click Body1 | Create Components from Bodies · rename Link1 | [▶ 11:28](https://youtu.be/97-jkNmUyOs?t=688)
3C · Paste New | Right-click Link1 → Copy | Top item → Paste New · X 12.5 | [▶ 12:08](https://youtu.be/97-jkNmUyOs?t=728)
3D · Check the gap | Right-click → Opacity Control 30% | Look · back to 100% | [▶ 12:40](https://youtu.be/97-jkNmUyOs?t=760)
Part 4 · Chain and colours
4A · More links | Paste New · X 25 | (or −12.5 the other way) | [▶ 13:16](https://youtu.be/97-jkNmUyOs?t=796)
4B · Colours | Right-click body → Appearance | Drag a colour on each link · Save | [▶ 13:59](https://youtu.be/97-jkNmUyOs?t=839)
Extra · Finished early? (optional)
Five-link keychain | Paste New at X 37.5 and 50 | Colours · Save
```

## Part 1 · Sketch the link

[▶ Watch this part (0:00)](https://youtu.be/97-jkNmUyOs?t=0)

The back of the link (left in the drawing) holds the peg. The front (right) is a thin tongue with a hole that fits over the next link's peg. Draw every line in this part in one sketch.

### 1A · A construction centre line

[▶ Watch (0:16)](https://youtu.be/97-jkNmUyOs?t=16)

| Setting | Value |
| --- | --- |
| Plane | Front (XZ), so the ViewCube says **FRONT** |
| Centre line | From the origin, 12.5 mm straight to the right · Construction |

1. Open Fusion and click the **+** at the right end of the tabs along the top. A new **Untitled** design opens.
2. Click **Create Sketch** ![Create Sketch icon: a dashed sketch outline with a green plus](../../assets/fusion/icon-create-sketch.png) (left end of the **SOLID** tab), then click the plane that stands up facing you (front, XZ). The ViewCube says **FRONT** and the toolbar switches to **SKETCH**.
3. Press **L** for **Line**. Click the **origin**, move straight right along the red line, type **12.5** and press **Enter**. Press **Esc**. A 12.5 mm line runs from the origin.
4. Click the line so it turns deep blue. In the **Sketch Palette** (right side), click the **Construction** button beside **Linetype** (or press **X**). The line turns orange and dashed.

### 1B · The end circles

[▶ Watch (0:44)](https://youtu.be/97-jkNmUyOs?t=44)

| End | Circles (diameter) |
| --- | --- |
| Back (the origin) | Ø3.5 · Ø6 |
| Front (end of the centre line) | Ø3.5 · Ø4.5 · Ø6 |

1. Press **C** for **Center Diameter Circle**. Click the **origin**, type **3.5** and press **Enter**. A small circle appears.
2. Click the origin again, type **6** and press **Enter**.
3. Click the **front end** of the centre line, type **3.5**, **Enter**. Then click it again for **4.5**, and again for **6**. Press **Esc**. The front has three circles inside each other.

**Quick notes:** The drawing labels the back outer circle **R3**: radius 3 is the same as diameter 6.

### 1C · Tangent lines top and bottom

[▶ Watch (2:18)](https://youtu.be/97-jkNmUyOs?t=138)

1. Press **L**. Click on the top of the back Ø6 circle, then on the top of the front Ø6 circle. Press **Esc**. A line runs across the top. It doesn't have to be perfect yet.
2. On the **CONSTRAINTS** part of the toolbar, click **Tangent** ![Tangent icon: a line touching a red circle](../../assets/fusion/icon-tangent.png). Click the line, then the back Ø6 circle. Click the line again, then the front Ø6 circle. The line snaps to just touch both circles, and turns black (fully defined).
3. Open **CREATE ▾** and choose **Mirror** ![Mirror icon: two triangles facing each other](../../assets/fusion/icon-mirror.png). Click the top line for **Objects**, then click **Mirror Line** in the Mirror box and click the orange centre line. Click **OK**. A matching line appears along the bottom.

### 1D · The socket circle

[▶ Watch (3:15)](https://youtu.be/97-jkNmUyOs?t=195)

| Circle | Value |
| --- | --- |
| Diameter | 6 mm |
| Centre | On the centre line, 5.5 mm from the back centre |
| Keep | The right half (the left half is trimmed off) |

1. Press **C**. Click a point on the orange centre line, roughly in the middle, type **6** and press **Enter**. Press **Esc**.
2. Press **D** for **Sketch Dimension** ![Sketch Dimension icon: a blue dimension arrow with a red line](../../assets/fusion/icon-sketch-dimension.png). Click the new circle's centre, then the back centre (the origin). Click above to place the dimension, type **5.5** and press **Enter**. The circle slides along the line to 5.5 mm. Press **Esc**.
3. Press **T** for **Trim** ![Trim icon: black scissors](../../assets/fusion/icon-trim.png). Click the **left half** of the socket circle. It disappears, leaving a curve that bulges to the right. Press **Esc**.

**Quick notes:** Check the gap between the socket curve and the front Ø6 circle: 5.5 + 3 = 8.5 and 12.5 − 3 = 9.5, so it is **1.00** mm, as on the drawing.

### 1E · The clearance arc

[▶ Watch (4:16)](https://youtu.be/97-jkNmUyOs?t=256)

| Circle | Value |
| --- | --- |
| Diameter | 6 mm |
| Centre | The right edge of the back Ø3.5 circle, where it crosses the centre line |
| Keep | The right side, between the top and bottom lines |

This arc leaves room for the previous link's tongue to swing inside the slot.

1. Press **C**. Point at the spot where the back **Ø3.5** circle crosses the orange centre line on its right side. A small snap marker shows. Click there, type **6** and press **Enter**. Press **Esc**. The circle just touches the top and bottom lines.
2. Press **T**. Click the **left part** of this new circle (the part that loops around the back) so only its right-hand curve stays. Click the **right half** of the back **Ø6** circle too, so only its left half (the round back end) is left. Click any short pieces of the top or bottom line that stick out. Press **Esc**.
3. Press **Esc** again and drag any dimension arrows that are in the way. You can move them; it changes nothing.

### 1F · Small corner arcs, then finish

[▶ Watch (5:48)](https://youtu.be/97-jkNmUyOs?t=348)

1. Where the clearance arc meets the top line it makes a sharp point. Open **CREATE ▾** and choose **Arc → 3-Point Arc**. Click on the top line a little to the right of the point, click on the clearance arc a little below it, then click between them to set the curve. A small rounded corner appears. Its exact size doesn't matter.
2. Press **T** and click the sharp point's leftover bits so the small arc joins the two lines smoothly. Press **Esc**.
3. Open **CREATE ▾** → **Mirror** ![Mirror icon: two triangles facing each other](../../assets/fusion/icon-mirror.png). Pick the small arc, set the **Mirror Line** to the orange centre line and click **OK**. Trim the bottom the same way.
4. Check your sketch against the drawing: back Ø3.5 with a round back end, the clearance arc and its two small arcs, the socket curve 5.5 mm along, and three circles at the front.
5. Click **Finish Sketch** ![Finish Sketch icon: a green circle with a white tick](../../assets/fusion/icon-finish-sketch.png).

- [ ] My sketch matches the drawing: 12.5 mm centre to centre, a 1.00 mm gap at the socket
- [ ] Every area A to F shades light blue (closed profiles)

## Part 2 · Extrude the link

[▶ Watch this part (7:07)](https://youtu.be/97-jkNmUyOs?t=427)

Every extrude in this part is **Symmetric**, so the link is centred on the sketch. The Distance is for **one side**: 4 mm makes it 8 mm thick.

### 2A · The body

[▶ Watch (7:24)](https://youtu.be/97-jkNmUyOs?t=444)

| Extrude | Value |
| --- | --- |
| Profiles | A + C (not the Ø3.5 circle B) |
| Direction · Distance | Symmetric · 4 mm (8 mm thick) |
| Operation | New Body |

1. Open **CREATE ▾** → **Extrude** ![Extrude icon: a blue box with an arrow pointing up](../../assets/fusion/icon-extrude.png). Click area **A** (around the back circle, not inside it) and area **C**. They turn blue.
2. Set **Direction** to **Symmetric** and type **4** for **Distance**. Click **OK**. A rounded 8 mm block with a hole at the back appears.

### 2B · The tongue

[▶ Watch (7:49)](https://youtu.be/97-jkNmUyOs?t=469)

| Extrude | Value |
| --- | --- |
| Profiles | D + E (the ring between Ø4.5 and Ø6) |
| Direction · Distance (red) | Symmetric · 1.45 mm (2.9 mm thick) |
| Operation | Join |

1. The sketch hides after an extrude. In the **Browser**, open **Sketches** with its **›** arrow and click the **eye** ![Eye icon: shows or hides an item](../../assets/fusion/icon-browser-eye.png) beside **Sketch1**. The lines show again.
2. Start **Extrude** ![Extrude icon: a blue box with an arrow pointing up](../../assets/fusion/icon-extrude.png). Click area **D** and the ring **E**. Leave the inside of the Ø4.5 circle unpicked: it is the hole.
3. Set **Direction** to **Symmetric**, type **1.45** and check **Operation** says **Join**. Click **TOP** on the ViewCube: the tongue is a little under half as thick as the body. Click **OK**.

### 2C · The slot

[▶ Watch (8:54)](https://youtu.be/97-jkNmUyOs?t=534)

| Extrude | Value |
| --- | --- |
| Profile | A only (not the circle B) |
| Direction · Distance (red) | Symmetric · 1.55 mm (3.1 mm thick) |
| Operation | Cut |

Area A is hidden under the body, so you hide the body to click it.

1. In the **Browser**, open **Bodies** and click the **eye** ![Eye icon: shows or hides an item](../../assets/fusion/icon-browser-eye.png) beside **Body1**. The body hides and the sketch shows.
2. Start **Extrude** ![Extrude icon: a blue box with an arrow pointing up](../../assets/fusion/icon-extrude.png) and click area **A**. Leave circle **B** unpicked for now.
3. Set **Direction** to **Symmetric**, type **1.55** and set **Operation** to **Cut** ![Operation Cut icon: a block with a red cut-out](../../assets/fusion/icon-operation-cut.png). Fusion shows an error, because there is no body to cut while it's hidden.
4. Click the **eye** ![Eye icon: shows or hides an item](../../assets/fusion/icon-browser-eye.png) beside **Body1** again so the body shows. The error goes away. Click **OK**. A slot opens through the back of the link, 0.1 mm wider on each side than the tongue.

### 2D · The peg

[▶ Watch (10:06)](https://youtu.be/97-jkNmUyOs?t=606)

| Extrude | Value |
| --- | --- |
| Profile | B (the back Ø3.5 circle) |
| Direction · Distance | Symmetric · 4 mm (8 mm thick, the full body) |
| Operation | Join |

1. Start **Extrude** ![Extrude icon: a blue box with an arrow pointing up](../../assets/fusion/icon-extrude.png) and click the back **Ø3.5** circle **B**.
2. Set **Direction** to **Symmetric**, type **4** and check **Operation** says **Join**. Click **OK**. A peg now runs across the slot.
3. In the Browser, click the **eye** ![Eye icon: shows or hides an item](../../assets/fusion/icon-browser-eye.png) beside **Sketch1** to hide the sketch again.

- [ ] The link has a full-thickness back with a slot and a peg across it
- [ ] The front is a thin tongue with a hole bigger than the peg

## Part 3 · Two links

[▶ Watch this part (11:04)](https://youtu.be/97-jkNmUyOs?t=664)

### 3A · Save

[▶ Watch (11:04)](https://youtu.be/97-jkNmUyOs?t=664)

1. Click **Save** ![Save icon: a grey floppy disk](../../assets/fusion/icon-save.png) (top-left bar). Name it **single link yourname** and click **Save** ![Save icon: a grey floppy disk](../../assets/fusion/icon-save.png). The tab name changes.

### 3B · Make the link a component

[▶ Watch (11:28)](https://youtu.be/97-jkNmUyOs?t=688)

1. In the **Browser**, open **Bodies**. Right-click **Body1** and choose **Create Components from Bodies**. A new component (**Component1:1**) appears in the Browser.
2. Double-click the component's name, type `Link1` and press **Enter**.

### 3C · Copy and Paste New

[▶ Watch (12:08)](https://youtu.be/97-jkNmUyOs?t=728)

| Move/Copy | Value |
| --- | --- |
| Move Type | Translate (the arrows) |
| X Distance (amber) | 12.5 mm (the same as the centre-to-centre size) |
| Y, Z Distance | 0 |

1. Right-click **Link1:1** in the Browser and choose **Copy**.
2. Right-click the top item in the Browser (your design's name) and choose **Paste New**. A copy, **Link1 (1):1**, sits exactly on top of the first link, and the **Move/Copy** ![Move/Copy icon: a four-way arrow](../../assets/fusion/icon-move-copy.png) box opens on the right.
3. Type **12.5** in **X Distance** and press **Enter**. The copy slides along so its back sits over the first link's tongue. Click **OK**.

**Pick the right one:** use **Paste New**, not **Paste**. Paste makes a second copy of the same component, so changing one changes both.

### 3D · Check the air gap

[▶ Watch (12:40)](https://youtu.be/97-jkNmUyOs?t=760)

1. Right-click **Link1 (1):1** in the Browser and choose **Opacity Control → 30%**. The new link turns see-through.
2. Orbit ![Orbit icon: a curved arrow around a blue dot](../../assets/fusion/icon-orbit.png) around the joint. The first link's tongue sits inside the second link's slot, and the peg goes through the tongue's hole, with a gap all round.
3. Set **Opacity Control** back to **100%**.

- [ ] Two links are hooked together, 12.5 mm apart
- [ ] With the see-through link I can see a gap around the peg and on both sides of the tongue

## Part 4 · Chain and colours

[▶ Watch this part (13:16)](https://youtu.be/97-jkNmUyOs?t=796)

### 4A · Add more links

[▶ Watch (13:16)](https://youtu.be/97-jkNmUyOs?t=796)

| Link | X Distance |
| --- | --- |
| 3rd link | 25 mm |
| or, on the other end | −12.5 mm |

1. Right-click the top item in the Browser and choose **Paste New** again. A copy sits on top of the first link.
2. Type **25** in **X Distance** and press **Enter**. Type the value: dragging the arrow tends to snap to things. Click **OK**. A third link hooks onto the second.

### 4B · Colours

[▶ Watch (13:59)](https://youtu.be/97-jkNmUyOs?t=839)

1. Press **Esc** a few times so nothing is picked. Right-click a link's body and choose **Appearance** ![Appearance icon: a colour wheel](../../assets/fusion/icon-appearance.png). The **Appearance** ![Appearance icon: a colour wheel](../../assets/fusion/icon-appearance.png) box opens with a library of materials.
2. Drag a colour (the video uses a yellow) onto one link's body. Drag a different colour onto the next link. Click **Close**.
3. Click **Save** ![Save icon: a grey floppy disk](../../assets/fusion/icon-save.png).

**Why this matters:** printing two or three links first proves your peg and holes are the right size before you print a big chain or a bigger object.

- [ ] My chain has at least three links, each a different colour
- [ ] The design is saved with my name

## Extra · Finished early?

Optional.

- **Five-link keychain:** Paste New two more links at **X Distance** **37.5** and **50** mm. Colour them. Ask your teacher before printing it.

## Troubleshooting

| Problem | Fix |
| --- | --- |
| An area won't shade blue | The lines don't fully meet. Zoom in at the corners, drag the ends together or redraw the short line. |
| The tangent line won't stay touching | Use Tangent on the line and each Ø6 circle separately (click line, then circle). |
| The sketch disappeared | Browser → Sketches → click the eye beside Sketch1. |
| "No target body" error in the slot cut | Turn Body1's eye back on before clicking OK (2C, step 4). |
| The peg is missing | Edit the last Extrude and check its Operation is Join, Distance 4. |
| The copy lands in the wrong place | Use X Distance 12.5 (not Y or Z), and type it instead of dragging. |
| Changing one link changes them all | You used Paste, not Paste New. Delete the copy and use Paste New. |
| The printed links are stuck together | The gap above and below the tongue is only 0.1 mm. Show your teacher before changing any sizes. |

## Video chapters

Copy this list into the YouTube description to add chapters to the video.

```
0:00 What a print in place chain is
0:16 New design and the 12.5 mm centre line
0:44 Circles at each end
1:10 Make the centre line a construction line
2:18 Tangent line and mirror
3:15 Socket circle 5.5 mm from the back
4:16 The clearance arc
5:16 Check the sketch so far
5:48 Small corner arcs, mirror and trim
6:42 Check the whole sketch
7:07 Extrude the 8 mm body
7:49 Extrude the tongue (the air gap)
8:54 Cut the slot
10:06 Extrude the peg
11:04 Save the single link
11:28 Make the link a component
12:08 Copy and Paste New 12.5 mm along
12:40 See-through check of the gap
13:16 Add more links
13:59 Add colours
14:16 Why test a small chain first
```
