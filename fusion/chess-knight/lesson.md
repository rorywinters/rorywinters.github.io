---
title: Chess Knight: Revolve the Base, Extrude the Head
program: Fusion
foldintro: yes
video: https://youtu.be/6gisZdQTG3Y
blurb: Trace the knight from the chess pieces SVG, revolve its round base, extrude its flat horse head both ways from the middle, tidy the overhang in the sketch and round the edges with fillets. Third chess piece lesson. About one class period.
---
You make a chess knight. Its base is round, so you **revolve** it like the pawn and the castle, but the horse head is flat, so you **extrude** it out both ways from the middle. These steps are for the current version of Autodesk Fusion on Windows 11. Every part has a ▶ link that jumps the video to that step.

**The chess pieces series:** [Chess Pawn](../chess-pawn/) · [Chess Castle](../chess-castle/) · Chess Knight (this lesson)

### About this lesson

- **Learning objective:** We are learning to build one part from two features: a revolve for the round base and a symmetric extrude for the flat head.
- **Prior knowledge:** [Chess Castle](../chess-castle/) (you bring the 30 × 60 mm box, Insert SVG and Revolve). The chess pieces SVG comes from [Chess Pawn](../chess-pawn/).
- **File you need:** the chess pieces SVG you made in [Chess Pawn](../chess-pawn/) (on your Desktop, or wherever you saved it).
- **Time:** about one class period

### Success criteria

- I can put the knight from the SVG inside a 30 × 60 mm box and keep only the knight.
- I can split the knight with an axis line and a base line, and revolve the base.
- I can extrude the head symmetrically and fix the overhang by editing the sketch and the extrude.
- I can round the head's edges with a fillet.

### Key vocabulary

| Word | Meaning |
| --- | --- |
| **Symmetric** (extrude) | The extrude grows the same distance both ways from the sketch, so the sketch ends up in the middle of the part. |
| **Overhang** | A bit of the head that sticks out past the base, where nothing holds it up. |
| **Edit Feature** | Opening a finished feature from the Timeline again to change its profiles or values. |
| **Break** | A sketch tool that cuts a line into pieces where other lines cross it, without deleting anything. |

### Colour key

| Colour | Meaning |
| --- | --- |
| Green | Safe to change. Only changes how the piece looks. |
| Amber | Changes the shape. Fine at the values given. |
| Red | Use with caution. A wrong value makes the feature fail. |

The head's extrude **Distance** in 3A and 3C is amber: too much and the head hangs off the base. The **Fillet** ![Fillet icon: a blue curved corner](../../assets/fusion/icon-fillet.png) radius in 4A is amber too: too big and Fusion can't make it. Nothing in this lesson is red.

### Where things are

| Thing | Where on the screen |
| --- | --- |
| **Save** ![Save icon: a grey floppy disk](../../assets/fusion/icon-save.png) | Fusion: top-left bar, just right of the File menu |
| **Create Sketch** ![Create Sketch icon: a dashed sketch outline with a green plus](../../assets/fusion/icon-create-sketch.png) | Fusion: toolbar, left end of the SOLID tab |
| **SKETCH** tab | Fusion: toolbar, opens on its own while you sketch. CREATE ▾ → Rectangle → Center Rectangle ![Center Rectangle icon: a grey rectangle with a blue dot in the middle](../../assets/fusion/icon-center-rectangle.png), Line (shortcut L). MODIFY ▾ → Break |
| **Finish Sketch** ![Finish Sketch icon: a green circle with a white tick](../../assets/fusion/icon-finish-sketch.png) | Fusion: green tick at the right end of the SKETCH tab |
| **INSERT ▾** menu | Fusion: near the right end of the toolbar. Has **Insert SVG** |
| **Revolve** ![Revolve icon: a blue arc with a curved arrow](../../assets/fusion/icon-revolve.png) | Fusion: SOLID tab, CREATE ▾ menu, beside Extrude |
| **Extrude** ![Extrude icon: a blue box with an arrow pointing up](../../assets/fusion/icon-extrude.png) | Fusion: SOLID tab, CREATE ▾ menu (Shortcut: E) |
| **Fillet** ![Fillet icon: a blue curved corner](../../assets/fusion/icon-fillet.png) | Fusion: SOLID tab, MODIFY ▾ menu (Shortcut: F) |
| **Browser** | Fusion: left side, under the toolbar. Bodies and Sketches folders |
| **Timeline** | Fusion: along the bottom of the screen. One icon for each feature |
| **ViewCube** and **Home** ![Home icon: a small white house](../../assets/fusion/icon-home.png) | Fusion: top-right corner of the canvas. The Home button shows only when the mouse is near the ViewCube |
| **Navigation bar**: Orbit ![Orbit icon: a curved arrow around a blue dot](../../assets/fusion/icon-orbit.png) · Pan ![Pan icon: an open hand](../../assets/fusion/icon-pan.png) · Zoom ![Zoom icon: a magnifying glass with plus and minus](../../assets/fusion/icon-zoom.png) · Fit ![Fit icon: a magnifying glass in a dashed box](../../assets/fusion/icon-fit.png) | Fusion: bottom centre of the canvas, just above the Timeline |

A folded item in the **Browser** opens with the small **›** arrow on its left. Feature boxes (Insert SVG, Revolve, Extrude, Fillet) open on the right side of the canvas.

```brief
Part 1 · The knight sketch
1A · Box | New design · Create Sketch on the front (XZ) plane | Center Rectangle on origin | 30 · Tab · 60 | [▶ 0:09](https://youtu.be/6gisZdQTG3Y?t=9)
1B · Insert SVG | INSERT ▾ → Insert SVG · chess pieces SVG | Scale and move the knight into the box | [▶ 0:47](https://youtu.be/6gisZdQTG3Y?t=47)
1C · Only the knight | Drag right to left over the other pieces · Delete | Delete the box lines too | [▶ 1:12](https://youtu.be/6gisZdQTG3Y?t=72)
Part 2 · Revolve the base
2A · Two lines | Line down the middle (axis) | Line across where the head meets the base | Finish Sketch | [▶ 1:44](https://youtu.be/6gisZdQTG3Y?t=104)
2B · Revolve | Profile: base, one side of the axis | Axis: the middle line · OK | [▶ 2:15](https://youtu.be/6gisZdQTG3Y?t=135)
Part 3 · Extrude the head
3A · Extrude | Head profiles above the base line | Symmetric · 3 mm · Join | [▶ 2:37](https://youtu.be/6gisZdQTG3Y?t=157)
3B · Fix the overhang | Edit Sketch · Line across each flared corner | Break · Finish Sketch | [▶ 3:02](https://youtu.be/6gisZdQTG3Y?t=182)
3C · Edit the extrude | Timeline → Edit Feature | Reselect head, not the corners | 4 mm | [▶ 3:50](https://youtu.be/6gisZdQTG3Y?t=230)
Part 4 · Round the edges
4A · Fillet | MODIFY ▾ → Fillet · head edges, one side | 2 mm (3 mm fails) · then the other side | Save | [▶ 4:33](https://youtu.be/6gisZdQTG3Y?t=273)
Extra · Finished early? (optional)
Make it shine | Bodies → right-click → Appearance | Anodized Aluminum (Blue) · RENDER
```

## Part 1 · The knight sketch

[▶ Watch this part (0:00)](https://youtu.be/6gisZdQTG3Y?t=0)

You start the same way as the castle: a box the size of the piece, then the chess pieces SVG scaled to fit it.

### 1A · A new design and a 30 × 60 mm box

[▶ Watch (0:09)](https://youtu.be/6gisZdQTG3Y?t=9)

| Setting | Value |
| --- | --- |
| Plane | Front (XZ), standing up, so the ViewCube says **FRONT** |
| Rectangle | Center Rectangle, centre on the origin |
| Size | 30 mm wide × 60 mm tall (same as the castle) |

1. Open Fusion and click the **+** at the right end of the tabs along the top. A new **Untitled** design opens.
2. Click **Create Sketch** ![Create Sketch icon: a dashed sketch outline with a green plus](../../assets/fusion/icon-create-sketch.png) (left end of the **SOLID** tab). The three origin planes appear.
3. Click the plane that stands up facing you (the front, XZ plane). The view turns to face it, the ViewCube says **FRONT**, and the toolbar switches to the **SKETCH** tab.
4. Open **CREATE ▾** and choose **Rectangle → Center Rectangle** ![Center Rectangle icon: a grey rectangle with a blue dot in the middle](../../assets/fusion/icon-center-rectangle.png).
5. Click the **origin** (where the red and green lines cross) and move the mouse out to the side. Two dimension boxes appear.
6. Type **30** in the width box, press **Tab**, type **60** in the height box and press **Enter**. A tall 30 × 60 mm box appears with the origin in its middle.

**Pick the right one:** if you mistype a size, press **Ctrl + Z** to undo the rectangle and draw it again (the video does this too).

### 1B · Insert the chess pieces SVG

[▶ Watch (0:47)](https://youtu.be/6gisZdQTG3Y?t=47)

| Insert SVG | Value |
| --- | --- |
| File | The chess pieces SVG from [Chess Pawn](../chess-pawn/) |
| Place | The knight inside the 30 × 60 box, centred left to right |
| Nose | It's fine if the nose sticks out of the box a little |

1. Open **INSERT ▾** and choose **Insert SVG**. The **Insert SVG** box opens on the right. Make sure you pick **Insert SVG**, not Insert DXF or Decal.
2. Click the **folder** button beside **Select SVG File**, go to where you saved the chess pieces SVG (the Desktop in the Pawn lesson) and click **Open**. All six chess pieces appear in a row, with move, turn and size handles.
3. Drag the **half-moon** (quarter circle) handle to make the pieces bigger or smaller, and the **arrows** or the big square to slide them, until the **knight** fills the box. Keep its middle on the green line through the origin.
4. Click **OK**. The pieces become lines in your sketch.

### 1C · Keep only the knight

[▶ Watch (1:12)](https://youtu.be/6gisZdQTG3Y?t=72)

1. Drag a box from **right to left** over the pieces beside the knight. A right-to-left (green) box picks everything it touches; a left-to-right (blue) box only picks what is fully inside it. The pieces you touch turn blue.
2. Press **Delete**. They disappear. Do the other side the same way. Click any small leftover bits and delete them too.
3. Click each line of the 30 × 60 box and press **Delete**. The box was only there to get the size right. Only the knight is left.

- [ ] Only the knight's outline is left in the sketch, about 60 mm tall
- [ ] The knight's middle is on the green line through the origin

## Part 2 · Revolve the base

[▶ Watch this part (1:44)](https://youtu.be/6gisZdQTG3Y?t=104)

The base is round, so it is revolved around a line down its middle, just like the pawn and the castle. The head is not round, so a second line across the neck splits the base from the head.

### 2A · An axis line and a base line

[▶ Watch (1:44)](https://youtu.be/6gisZdQTG3Y?t=104)

| Line | Where |
| --- | --- |
| Axis | Straight down the middle (on the green line), from above the head to below the base |
| Base line | Straight across, where the head meets the top of the base, past both sides |

1. Press **L** for **Line**. Click above the head on the green centre line, move straight down past the bottom of the base (the line snaps to vertical) and click again. Press **Esc**. This is the axis.
2. Press **L** again. Click to the left of the knight at the height where the neck meets the top of the base, move straight across past the right side and click. Press **Esc**. You can drag the line up or down afterwards to wherever looks best.
3. Click **Finish Sketch** ![Finish Sketch icon: a green circle with a white tick](../../assets/fusion/icon-finish-sketch.png). The toolbar goes back to **SOLID**.

**Quick notes:** Draw both lines longer than the knight, so they cross every outline line. That splits the sketch into separate profiles you can click.

### 2B · Revolve the base

[▶ Watch (2:15)](https://youtu.be/6gisZdQTG3Y?t=135)

| Revolve | Value |
| --- | --- |
| Profile | The base below the base line, on **one** side of the axis (click each piece) |
| Axis | The middle line from 2A |
| Angle | Full (360°, the default) |

1. Open **CREATE ▾** and choose **Revolve** ![Revolve icon: a blue arc with a curved arrow](../../assets/fusion/icon-revolve.png). The **Revolve** ![Revolve icon: a blue arc with a curved arrow](../../assets/fusion/icon-revolve.png) box opens with **Profile** waiting.
2. Click each part of the base below the base line on the **left** side of the axis. They turn blue. Pick every piece on that side, or the base comes out hollow.
3. Click **Axis** in the box, then click the middle line. A round base appears.
4. Click **OK**. Click **Home** ![Home icon: a small white house](../../assets/fusion/icon-home.png) (beside the ViewCube) to see the round base at an angle.

- [ ] A round base sits on the grid, with a flat bottom
- [ ] Bodies shows in the Browser

## Part 3 · Extrude the head

[▶ Watch this part (2:37)](https://youtu.be/6gisZdQTG3Y?t=157)

### 3A · Extrude the head both ways

[▶ Watch (2:37)](https://youtu.be/6gisZdQTG3Y?t=157)

| Extrude | Value |
| --- | --- |
| Profiles | Every part of the head above the base line (4 in the video) |
| Direction | Symmetric |
| Distance (amber) | 3 mm (3 mm each way, so the head is 6 mm thick) |
| Operation | Join |

1. The sketch hides after the revolve. In the **Browser**, open **Sketches** with its **›** arrow and click the **eye** ![Eye icon: shows or hides an item](../../assets/fusion/icon-browser-eye.png) beside **Sketch1**. The knight's lines show again.
2. Open **CREATE ▾** and choose **Extrude** ![Extrude icon: a blue box with an arrow pointing up](../../assets/fusion/icon-extrude.png). Click each part of the head above the base line, on **both** sides of the axis. They turn blue.
3. Set **Direction** to **Symmetric**. The head now grows out of both sides of the sketch.
4. Type **3** for **Distance**. Check **Operation** says **Join**. Click **OK**. A flat horse head stands on the round base.

### 3B · Fix the overhang in the sketch

[▶ Watch (3:02)](https://youtu.be/6gisZdQTG3Y?t=182)

Orbit ![Orbit icon: a curved arrow around a blue dot](../../assets/fusion/icon-orbit.png) and look where the head meets the base. The flared corners at the bottom of the neck hang over the edge of the base. You cut them off in the sketch so they are no longer part of the head profile.

1. In the **Browser**, right-click **Sketch1** and choose **Edit Sketch**. The view turns to face the sketch and the toolbar switches to **SKETCH**.
2. Zoom ![Zoom icon: a magnifying glass with plus and minus](../../assets/fusion/icon-zoom.png) in on the left side of the neck, just above the base line. Press **L** and draw a short line from the outline, where the neck starts to flare out, down to the base line. Press **Esc**. The flared corner is now its own small closed area.
3. Do the same on the right side of the neck.
4. Open **MODIFY ▾** and choose **Break**. Click the outline between your new line and the base line on each side, so it is split where your lines cross it. Press **Esc**.
5. Click **Finish Sketch** ![Finish Sketch icon: a green circle with a white tick](../../assets/fusion/icon-finish-sketch.png). Look at the head: the extrude may have lost some of its pieces (in the video it kept the inside and dropped the outside). That is fixed next.

### 3C · Edit the extrude

[▶ Watch (3:50)](https://youtu.be/6gisZdQTG3Y?t=230)

| Edit Feature | Value |
| --- | --- |
| Profiles | Every part of the head again, **not** the two small flared corners |
| Distance (amber) | 4 mm (the head is now 8 mm thick) |
| Direction, Operation | Symmetric, Join (as before) |

1. On the **Timeline** (bottom of the screen), right-click the **Extrude** ![Extrude icon: a blue box with an arrow pointing up](../../assets/fusion/icon-extrude.png) icon (the last one) and choose **Edit Feature**. The **Edit Feature** box opens on the right.
2. Click any head pieces that aren't blue so every part of the head is picked. Leave the two small corners from 3B unpicked. If you click one by mistake, click it again.
3. Change **Distance** to **4**. The head is thicker now, but nothing hangs off the edge of the base. Click **OK**.

**Quick notes:** From here, the thickness is your choice: a bit thicker or thinner is fine, as long as nothing comes off the edge of the base.

- [ ] The head is 8 mm thick and joined to the base
- [ ] From the front and the side, nothing hangs past the edge of the base

## Part 4 · Round the edges

[▶ Watch this part (4:33)](https://youtu.be/6gisZdQTG3Y?t=273)

### 4A · Fillet the head

[▶ Watch (4:40)](https://youtu.be/6gisZdQTG3Y?t=280)

| Fillet | Value |
| --- | --- |
| Edges | The long curved edges along the back of the neck (3 in the video), one side at a time |
| Radius (amber) | 2 mm (3 mm fails in the video) |

1. Open **MODIFY ▾** and choose **Fillet** ![Fillet icon: a blue curved corner](../../assets/fusion/icon-fillet.png). The **Fillet** ![Fillet icon: a blue curved corner](../../assets/fusion/icon-fillet.png) box opens on the right.
2. Click the curved edges along the back of the head on the side facing you. Each one turns blue.
3. Type **3** in the radius box. If Fusion shows an error or the preview disappears, it can't fit a fillet that big: type **2** instead. The edges round off.
4. Click the **+** in the Fillet box to start a second set, orbit ![Orbit icon: a curved arrow around a blue dot](../../assets/fusion/icon-orbit.png) to the other side, click the same edges there and type **2**. Click **OK**. Both sides of the neck are rounded.
5. Click **Save** ![Save icon: a grey floppy disk](../../assets/fusion/icon-save.png) (top-left bar). Name it **knight yourname** and click **Save** ![Save icon: a grey floppy disk](../../assets/fusion/icon-save.png). The tab name changes.

**Quick notes:** Fillets on SVG shapes sometimes work and sometimes don't. If one won't work at 2 mm, try a smaller value or leave that edge square: it is only for looks.

- [ ] The back of the neck is rounded on both sides
- [ ] The tab shows my design's name, not Untitled

## Extra · Finished early?

Optional.

- **Make it shine:** in the **Browser**, open **Bodies**, right-click the body and choose **Appearance** ![Appearance icon: a colour wheel](../../assets/fusion/icon-appearance.png). Drag **Anodized Aluminum (Blue)** (or any metal) onto the knight and click **Close**. Then switch the workspace (top-left, **DESIGN ▾**) to **RENDER** to see it shiny, as in [Chess Pawn](../chess-pawn/).

## Troubleshooting

| Problem | Fix |
| --- | --- |
| Insert SVG can't see the file | You are looking for the PNG. Pick the file whose type says SVG (it may say Microsoft Edge HTML Document). |
| The revolved base is hollow | Edit the Revolve on the Timeline and click every piece of the base on one side of the axis. |
| The revolve looks like a lumpy blob | You picked pieces on both sides of the axis. Edit it and pick only one side. |
| The head is missing after 3B | That's expected. Edit the Extrude (3C) and click the head pieces again. |
| You can't see the sketch lines | Browser → Sketches → click the eye beside Sketch1. |
| The head hangs off the base | Use a smaller Distance, or check you left the two flared corners unpicked in 3C. |
| Fillet gives an error | Use a smaller radius (2 mm or less), or pick fewer edges. |

## Video chapters

Copy this list into the YouTube description to add chapters to the video.

```
0:00 Start a new knight design
0:16 Draw a 30 x 60 centre rectangle
0:47 Insert the chess pieces SVG
1:12 Keep only the knight
1:44 Axis line and base line
2:15 Revolve the base
2:37 Extrude the head (symmetric)
3:02 Fix the overhang in the sketch
3:50 Edit the extrude
4:33 Round the edges with fillets
5:28 Fillet the other side
```
