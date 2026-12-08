---
title: Chess Pawn: Revolve an SVG Outline
program: Fusion
foldintro: yes
video: https://youtu.be/1ucWcDm7xb8
blurb: Turn an outline picture of a chess pawn into an SVG, fit it inside a 25 × 50 mm box in Fusion, draw an axis line down its middle and Revolve half of it into a solid pawn. Give it a shiny metal look. First of the chess piece lessons. About one class period.
---
You make a 3D chess pawn from a flat picture. You turn an outline picture into an SVG, fit it in a 25 × 50 mm box in Fusion, and spin half of it around a centre line with **Revolve** ![Revolve icon: a blue arc with a curved arrow](../../assets/fusion/icon-revolve.png), the way a lathe turns wood. Then you give it a shiny metal look. These steps are for the current version of Autodesk Fusion on Windows 11 (the video calls it Fusion 360, its old name). Every part has a ▶ link that jumps the video to that step.

**The chess piece series:** 1 Pawn (this lesson) · [2 Castle](../chess-castle/) · [3 Knight](../chess-knight/)

### About this lesson

- **Learning objective:** We are learning to make a round 3D part by revolving half of its outline around an axis.
- **Prior knowledge:** [Fancy Cube 2](../fancy-cube-2/) (you bring sketching on a plane, Center Rectangle, typing sizes with Tab, Finish Sketch and Save). Making an SVG is also in [Engrave a Picture](../engrave-svg/).
- **File you need:** a black-on-white outline picture of chess pieces. You make it in Part 2.
- **Time:** about one class period

### Success criteria

- I can start a new design and draw a 25 × 50 mm centre rectangle on the front plane.
- I can turn a PNG picture of chess pieces into an SVG file.
- I can insert the SVG, fit the pawn inside the box, and delete what I don't need.
- I can draw an axis line down the middle and revolve half the pawn into a solid.
- I can give the pawn a metal appearance and look at it in the Render workspace.

### Key vocabulary

| Word | Meaning |
| --- | --- |
| **PNG** | A picture file made of pixels (tiny coloured squares). It goes blocky when you make it bigger. |
| **SVG** (scalable vector graphic) | A picture file made of lines and curves, so it stays sharp at any size. Fusion can use its lines as sketch lines. Remember it as "super very good". |
| **Revolve** ![Revolve icon: a blue arc with a curved arrow](../../assets/fusion/icon-revolve.png) | Spin a flat sketch shape around a line to make a round 3D part, like a vase on a pottery wheel. |
| **Axis** | The line a shape spins around. |
| **Profile** | A closed area in a sketch that Fusion can turn into 3D. It turns blue when you point at it. |
| **Window selection** | Dragging a box to select. Left to right picks only what is fully inside; right to left also picks anything the box touches. |
| **Appearance** | The colour and material look of a body (metal, plastic, wood). It doesn't change the shape. |
| **Render** | A workspace that draws a realistic, shiny picture of your model. |

### Colour key

| Colour | Meaning |
| --- | --- |
| Green | Safe to change. Only changes how it looks. |
| Amber | Changes the size or shape. Fine at the values given. |
| Red | Use with caution. A wrong choice gives a broken or hollow part. |

The **box size** (25 × 50 mm) in 1B is amber: a bigger pawn takes much longer to 3D print. The **Revolve profile** in 4B is red: miss a piece and the pawn comes out hollow.

### Where things are

| Thing | Where on the screen |
| --- | --- |
| **Snipping Tool** | Windows 11: Start menu, type **Snipping Tool**. (Shortcut: Windows key + Shift + S) |
| **New design** (**+**) | Fusion: the **+** at the right end of the tabs along the top |
| **Create Sketch** ![Create Sketch icon: a dashed sketch outline with a green plus](../../assets/fusion/icon-create-sketch.png) | Fusion: toolbar, left end of the SOLID tab |
| **SKETCH** tab | Fusion: toolbar, opens on its own while you sketch. CREATE ▾ → Rectangle → Center Rectangle ![Center Rectangle icon: a grey rectangle with a blue dot in the middle](../../assets/fusion/icon-center-rectangle.png) · CREATE ▾ → Line (shortcut L) |
| **INSERT ▾** menu | Fusion: toolbar, to the right of CREATE and MODIFY. Has **Insert SVG** |
| **Finish Sketch** ![Finish Sketch icon: a green circle with a white tick](../../assets/fusion/icon-finish-sketch.png) | Fusion: green tick at the right end of the SKETCH tab |
| **Revolve** ![Revolve icon: a blue arc with a curved arrow](../../assets/fusion/icon-revolve.png) | Fusion: SOLID tab, CREATE ▾ menu, under Extrude |
| **Browser** | Fusion: left side, under the toolbar. Bodies and Sketches folders |
| **Workspace switcher** (DESIGN ▾ / RENDER) | Fusion: far left of the toolbar |
| **ViewCube** and **Home** ![Home icon: a small white house](../../assets/fusion/icon-home.png) | Fusion: top-right corner of the canvas. The Home button shows only when the mouse is near the ViewCube |
| **Save** ![Save icon: a grey floppy disk](../../assets/fusion/icon-save.png) | Fusion: top-left bar, just right of the File menu |

A folded item in the **Browser** opens with the small **›** arrow on its left. If a tool's dialog seems to be missing, it opens on the right side of the canvas. The **Browser** comes back with the **‹‹** arrow at the top-left of the canvas if it is hidden.

```brief
Part 1 · New design and a size box
1A · New design | + new tab · Create Sketch | Front plane (ViewCube: FRONT) | [▶ 0:17](https://youtu.be/1ucWcDm7xb8?t=17)
1B · Size box | Center Rectangle on origin | 25 · Tab · 50 mm (amber) | [▶ 0:31](https://youtu.be/1ucWcDm7xb8?t=31)
Part 2 · Picture to SVG
2A · Snip it | Search "chess pieces outline" | Snipping Tool → New · save chess pieces.png on Desktop | [▶ 1:05](https://youtu.be/1ucWcDm7xb8?t=65)
2B · Convert | convertio.co · Choose Files · to SVG · Convert | [▶ 1:38](https://youtu.be/1ucWcDm7xb8?t=98)
2C · Download | Download → Desktop · chess pieces.svg | [▶ 2:16](https://youtu.be/1ucWcDm7xb8?t=136)
Part 3 · Insert and fit the SVG
3A · Insert SVG | SKETCH tab · INSERT ▾ → Insert SVG | Pick the .svg, not the PNG | [▶ 2:38](https://youtu.be/1ucWcDm7xb8?t=158)
3B · Fit the pawn | Square = move · arc = scale · arrows = slide | Pawn inside the box · OK | [▶ 3:04](https://youtu.be/1ucWcDm7xb8?t=184)
3C · Delete the rest | Drag right → left over other pieces · Delete | [▶ 4:00](https://youtu.be/1ucWcDm7xb8?t=240)
3D · Delete the box | Select the 4 sides · Delete | [▶ 4:49](https://youtu.be/1ucWcDm7xb8?t=289)
Part 4 · Revolve it
4A · Axis line | Line from above the pawn, through origin, to below it | 90° · Esc | [▶ 4:59](https://youtu.be/1ucWcDm7xb8?t=299)
4B · Revolve | Finish Sketch · CREATE ▾ → Revolve | Profile: every piece of the left half (red) | Axis: the line · OK | [▶ 5:22](https://youtu.be/1ucWcDm7xb8?t=322)
4C · Save | Save: chess pawn yourname | Flat bottom? | [▶ 5:45](https://youtu.be/1ucWcDm7xb8?t=345)
Part 5 · Make it shiny
5A · Appearance | Bodies › right-click Body1 → Appearance | Metal → Aluminum · Anodized Glossy (Blue) → drag onto pawn | [▶ 6:04](https://youtu.be/1ucWcDm7xb8?t=364)
5B · Render | DESIGN ▾ → RENDER · look · back to DESIGN | [▶ 6:36](https://youtu.be/1ucWcDm7xb8?t=396)
Extra · Finished early? (optional)
Try another look | Chrome or a plastic colour | Screenshot both
```

**Links for this lesson:** Part 2 converter: **[convertio.co/png-svg](https://convertio.co/png-svg/)**

## Part 1 · New design and a size box

[▶ Watch this part (0:17)](https://youtu.be/1ucWcDm7xb8?t=17)

The box is not part of the pawn. It is a guide that sets the pawn's size: you fit the picture inside it in Part 3, then delete it.

### 1A · Start a new design and a sketch

[▶ Watch (0:17)](https://youtu.be/1ucWcDm7xb8?t=17)

| Setting | Value |
| --- | --- |
| Units | mm (the Fusion default) |
| Sketch plane | The front plane: standing up, facing you |

1. Open Fusion. Close any designs you don't need. Click the **+** at the right end of the tabs along the top. A new **Untitled** design opens.
2. On the toolbar, click **Create Sketch** ![Create Sketch icon: a dashed sketch outline with a green plus](../../assets/fusion/icon-create-sketch.png) (left end of the **SOLID** tab). Three see-through origin planes appear in the middle of the screen.
3. Click the plane that **stands up and faces you** (the front plane). The view turns to look straight at it, the **ViewCube** (top-right) says **FRONT**, and the toolbar switches to the **SKETCH** tab.

**Quick notes:** In most Fusion setups the front plane is **XY**. If your ViewCube says **TOP** after you click, you picked the flat plane: press **Ctrl + Z** and click the standing plane instead.

### 1B · Draw the size box

[▶ Watch (0:31)](https://youtu.be/1ucWcDm7xb8?t=31)

| Setting | Value |
| --- | --- |
| Rectangle | Center Rectangle, centre on the origin |
| Size (amber) | 25 mm wide × 50 mm high |

1. Open the **CREATE ▾** menu on the **SKETCH** tab and choose **Rectangle → Center Rectangle** ![Center Rectangle icon: a grey rectangle with a blue dot in the middle](../../assets/fusion/icon-center-rectangle.png).
2. Click the **origin** (the dot where the red and green axis lines cross). Move the mouse up and to the right. A rectangle grows out from the origin and two size boxes appear.
3. Take your hand off the mouse. Type `25` in the highlighted box (the width), press **Tab**, type `50` in the other box (the height) and press **Enter**. A tall 25 × 50 mm rectangle sits with the origin in its middle, with dashed lines from corner to corner.
4. Press **Esc** to put the rectangle tool down.

**Quick notes:** 25 × 50 mm is a rough size that 3D prints quickly. You can make yours a different size, but keep the box twice as tall as it is wide so the pawn fits.

- [ ] A new design is open and the ViewCube says **FRONT**
- [ ] A 25 × 50 mm rectangle sits centred on the origin

## Part 2 · Picture to SVG

[▶ Watch this part (1:05)](https://youtu.be/1ucWcDm7xb8?t=65)

Fusion can't use a PNG picture as sketch lines: it needs an SVG. Leave Fusion open with your sketch and do this part in a web browser.

### 2A · Find a picture and snip it

[▶ Watch (1:05)](https://youtu.be/1ucWcDm7xb8?t=65)

| Picture | Why |
| --- | --- |
| Black outlines on a white background | Clean lines convert into clean SVG lines |
| A row of chess pieces seen from the side | You use the pawn now and the other pieces in later lessons |
| Royalty-free (free to use) | You are allowed to use it in your work |

1. In a web browser, search for **chess pieces outline**. Pick a picture marked **royalty-free**.
2. Open the **Snipping Tool** (Start menu, type **Snipping Tool**). Its small window opens.
3. Click **New**. The screen goes grey. Drag a box around the pieces you want. Let go of the mouse. The snip opens in the Snipping Tool window.
4. Click **Save as** (the floppy disk button, or **…** → **Save as**). Click **Desktop** on the left, name it `chess pieces`, check **Save as type** says **PNG**, and click **Save** ![Save icon: a grey floppy disk](../../assets/fusion/icon-save.png).

### 2B · Convert the PNG to SVG

[▶ Watch (1:38)](https://youtu.be/1ucWcDm7xb8?t=98)

1. In the browser, go to **[convertio.co/png-svg](https://convertio.co/png-svg/)** (Convertio: PNG to SVG).
2. Click **Choose Files**. Click **Desktop**, click **chess pieces**, then **Open**. The file shows in a list.
3. Check the box beside it says **SVG**. If it doesn't, click the box, then **Image**, then **SVG**.
4. Click **Convert**. A progress bar runs. It can take a little while. When it is done, a blue **Download** button appears.

### 2C · Download the SVG

[▶ Watch (2:16)](https://youtu.be/1ucWcDm7xb8?t=136)

1. Click **Download**. If the browser asks where to save it, click **Desktop** and check the name ends in **.svg**, then click **Save** ![Save icon: a grey floppy disk](../../assets/fusion/icon-save.png). If it saves straight to **Downloads**, open the downloads list (top-right of the browser), click the **folder** button (**Show in folder**), right-click the file → **Copy**, and paste it on the **Desktop**.
2. You now have two **chess pieces** files on the Desktop: the PNG and the SVG. Windows may call the SVG **Microsoft Edge HTML Document**: that is normal.

- [ ] **chess pieces.png** is on my Desktop
- [ ] **chess pieces.svg** is on my Desktop too

## Part 3 · Insert and fit the SVG

[▶ Watch this part (2:38)](https://youtu.be/1ucWcDm7xb8?t=158)

### 3A · Insert the SVG

[▶ Watch (2:38)](https://youtu.be/1ucWcDm7xb8?t=158)

| Insert SVG | Value |
| --- | --- |
| Menu | SKETCH tab → INSERT ▾ → Insert SVG (not Insert Mesh or Decal) |
| File | chess pieces.svg (Desktop) |

1. Back in Fusion, with the **SKETCH** tab still showing, open the **INSERT ▾** menu and choose **Insert SVG**. The **Insert SVG** box opens on the right.
2. Click the **folder** button (**Select SVG File**). Choose **Open from my computer** if Fusion asks. Click **Desktop**. Only the SVG shows, because Fusion hides files it can't use, like the PNG. Click **chess pieces** and click **Open**.
3. The pieces appear on your sketch with move, scale and turn handles on them. They are probably much bigger than your box.

### 3B · Fit the pawn inside the box

[▶ Watch (3:04)](https://youtu.be/1ucWcDm7xb8?t=184)

| Handle | What it does |
| --- | --- |
| Big **square** in the middle | Drag to move the picture anywhere |
| Small **quarter-circle** (arc) | Drag to make it bigger or smaller. The most useful one |
| **Arrows** | Slide it one way only (left-right or up-down) |
| **Flip** buttons | Flip it upside down or left to right |
| **Round** handle | Turn it to an angle. You shouldn't need this |

1. Drag the **quarter-circle** handle to shrink the picture until the pawn is about the size of the box.
2. Drag the **square** (or the arrows) so the pawn sits inside the box. Its bottom should sit on the bottom of the box, its top should touch the top, and it should be in the middle left to right. Shrink or grow it again if you need to. Get it as close as you can: it doesn't have to be perfect.
3. Click **OK**. The handles go away and the picture's lines become part of the sketch.

### 3C · Delete the other pieces

[▶ Watch (4:00)](https://youtu.be/1ucWcDm7xb8?t=240)

| Drag direction | What it selects |
| --- | --- |
| Left to right (solid box) | Only lines fully inside the box |
| Right to left (dashed box) | Anything the box touches. Use this one here |

1. Click in an empty spot to the **right** of the other pieces (not the pawn) and drag to the **left** over them. The box is dashed and every line it touches turns blue. You only need to touch part of each piece.
2. Press **Delete**. The other pieces disappear.
3. Look for any small bits left behind (in the video, one part of the castle stays). Click each one and press **Delete**.

### 3D · Delete the box

[▶ Watch (4:49)](https://youtu.be/1ucWcDm7xb8?t=289)

The box has done its job: it set the size.

1. Click each of the four sides of the rectangle and the two dashed corner-to-corner lines. Hold **Ctrl** to pick more than one. They turn blue. Careful: don't pick the pawn's lines.
2. Press **Delete**. Only the pawn outline is left.

- [ ] Only the pawn's outline is left in the sketch
- [ ] The pawn is about 25 mm wide and 50 mm tall, centred left to right on the green axis line

## Part 4 · Revolve it

[▶ Watch this part (4:59)](https://youtu.be/1ucWcDm7xb8?t=299)

### 4A · Draw the axis line

[▶ Watch (4:59)](https://youtu.be/1ucWcDm7xb8?t=299)

| Line | Value |
| --- | --- |
| Start | Above the top of the pawn, on the green axis line |
| Through | The origin (the middle of the pawn) |
| End | Below the bottom of the pawn |
| Angle | 90° (straight up and down) |

1. Open **CREATE ▾** and choose **Line** ![Line icon: a dashed line ending in an arc](../../assets/fusion/icon-line.png) (shortcut **L**).
2. Click a point on the green axis line a little **above** the top of the pawn.
3. Move the mouse straight down past the bottom of the pawn. Watch the angle box: it should say **90°**, and a small upright mark shows the line is vertical. The length doesn't matter. Drawing past both ends makes it easy to see.
4. Click to end the line, then press **Esc** twice to put the tool down. A straight line now runs down the middle of the pawn and cuts it into a left half and a right half.

### 4B · Finish the sketch and Revolve

[▶ Watch (5:22)](https://youtu.be/1ucWcDm7xb8?t=322)

| Revolve setting | Value |
| --- | --- |
| Profile (red) | Every closed piece of the **left half** of the pawn |
| Axis | The line you drew |
| Type, Angle | Full, 360 deg (leave as it is) |
| Operation | New Body |

1. Click **Finish Sketch** ![Finish Sketch icon: a green circle with a white tick](../../assets/fusion/icon-finish-sketch.png). The toolbar goes back to the **SOLID** tab.
2. Open **CREATE ▾** and choose **Revolve** ![Revolve icon: a blue arc with a curved arrow](../../assets/fusion/icon-revolve.png). The **Revolve** ![Revolve icon: a blue arc with a curved arrow](../../assets/fusion/icon-revolve.png) box opens on the right with **Profile** waiting.
3. Click inside the **left half** of the pawn. That piece turns blue. The SVG outline has two lines, an outer one and an inner one, so the left half is split into a few pieces. Click **every piece** in the left half, including the thin strip between the two outlines. If you leave a piece out, the pawn comes out hollow inside.
4. Click **Select** beside **Axis**, then click the line you drew. A see-through orange pawn appears, spun all the way round.
5. Click **OK**. A solid grey pawn appears. **Body1** shows in the **Browser** under **Bodies**.
6. Click **Home** ![Home icon: a small white house](../../assets/fusion/icon-home.png) (near the ViewCube) and orbit around it to look.

### 4C · Save it

[▶ Watch (5:45)](https://youtu.be/1ucWcDm7xb8?t=345)

1. Look at the bottom of the pawn. If you are going to 3D print it, the bottom must be flat. If it is rounded, the line or the box was off: see Troubleshooting.
2. Click **Save** ![Save icon: a grey floppy disk](../../assets/fusion/icon-save.png) (top-left bar). Choose your class folder, name it `chess pawn yourname` and click **Save** ![Save icon: a grey floppy disk](../../assets/fusion/icon-save.png). The tab name changes.

- [ ] A solid pawn sits on the screen, not hollow inside
- [ ] The bottom of the pawn is flat
- [ ] The tab shows my design's name, not Untitled

## Part 5 · Make it shiny

[▶ Watch this part (5:53)](https://youtu.be/1ucWcDm7xb8?t=353)

### 5A · Change the appearance

[▶ Watch (6:04)](https://youtu.be/1ucWcDm7xb8?t=364)

| Appearance | Value |
| --- | --- |
| Apply to | Bodies/Components |
| Library folder | Metal → Aluminum |
| Material | Aluminum - Anodized Glossy (Blue) |

1. In the **Browser**, click the small **›** arrow beside **Bodies**. **Body1** shows under it.
2. Right-click **Body1** and choose **Appearance** (shortcut **A**). The **Appearance** box opens on the right.
3. Under **Library**, open **Fusion 360 Appearances** (or **Fusion Appearances**), then **Metal**, then **Aluminum**. Small round samples show.
4. Drag **Aluminum - Anodized Glossy (Blue)** onto the pawn and let go. The pawn turns shiny blue.
5. Click **Close**.

### 5B · Look at it in Render

[▶ Watch (6:36)](https://youtu.be/1ucWcDm7xb8?t=396)

1. Click the **DESIGN ▾** box (far left of the toolbar) and choose **RENDER**. The toolbar changes and the pawn shows with shine and reflections.
2. Orbit around it to look. When you're done, click the **RENDER ▾** box and choose **DESIGN** to go back.
3. Click **Save** ![Save icon: a grey floppy disk](../../assets/fusion/icon-save.png).

- [ ] My pawn is shiny blue metal
- [ ] I have looked at it in the Render workspace and gone back to DESIGN

## Extra · Finished early?

Optional.

- **Try another look:** right-click **Body1** → **Appearance** and drag a different one onto the pawn, such as **Metal → Chrome** or **Plastic → Glossy (Red)**. Take a screenshot of each one (Snipping Tool) and compare them.

## Troubleshooting

| Problem | Fix |
| --- | --- |
| Insert SVG can't see my file | You are looking in the wrong folder, or only the PNG is there. Make the SVG again (Part 2) and save it on the Desktop. |
| The pieces came in upside down | In the Insert SVG box, use the **flip** button before you click OK. |
| The pieces are tiny or huge | Drag the **quarter-circle** handle to scale them. Undo (Ctrl + Z) and insert again if you clicked OK too soon. |
| Deleting removed part of the pawn | Ctrl + Z, then drag from right to left again, starting further from the pawn. |
| Revolve says no profile, or nothing turns blue | The pawn outline isn't closed. Edit the sketch (right-click it in the Timeline → Edit Sketch) and check the lines meet at the line in the middle. |
| The pawn is hollow inside | Edit the Revolve (right-click it in the Timeline → Edit Feature) and click the pieces you missed in the left half. |
| The pawn is a strange flat or squashed shape | The axis line isn't straight up and down, or you picked a side of the box as the axis. Delete the line and draw it again at 90°. |
| The bottom isn't flat | The pawn wasn't sitting square on the bottom of the box. Edit the sketch and move the picture, or draw a straight line across the bottom. |

## Video chapters

Copy this list into the YouTube description to add chapters to the video.

```
0:00 The goal: a chess pawn
0:17 New design
0:31 Centre rectangle 25 x 50 mm
1:05 Snip the chess pieces picture
1:38 Convert PNG to SVG with Convertio
2:16 Download the SVG
2:38 Insert SVG
3:04 Move and scale it into the box
4:00 Delete the other pieces
4:49 Delete the box
4:59 Draw the axis line
5:22 Revolve
5:45 A flat bottom for printing / Render workspace
6:04 Change the appearance
6:36 Render it shiny
6:46 Wrap up
```
