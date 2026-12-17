---
title: Spinning Coin
program: Piskel
foldintro: yes
blurb: Draw a 16 × 16 gold coin, then three more frames that make it look like it spins. Export a 4-frame sprite sheet for your Construct 3 platformer. About one class period.
---
You draw a gold coin seen from the front, then the same coin turned partway and turned edge-on, so it looks like it spins when the frames play. These steps are for Piskel in the browser ([piskelapp.com](https://www.piskelapp.com/)).

@figure img/coin.gif What you'll make: the coin spinning through its 4 frames.

### About this lesson

- **Learning objective:** We are learning to make a looping animation by drawing the in-between frames of a turning object.
- **Prior knowledge:** [Piskel Lesson 2: Side-View Runner](../lesson-02-side-view-runner/) (grid setup, Pen, Stroke, Paint bucket, Duplicate, sprite sheet export)
- **File you need:** none. You start with a new sprite.
- **Time:** about one class period.

### Success criteria

- I can set up a 16 × 16 canvas with a pink grid.
- I can draw the front of the coin from a numbered grid.
- I can draw the turned and edge-on frames of the coin.
- I can copy a frame and move it so the 4 frames spin in order.
- I can save my coin and export a 4-frame sprite sheet.

### Key vocabulary

| Word | Meaning |
| --- | --- |
| **In-between frame** | A drawing between two key poses. Here, the narrow coin between the front and the edge. |
| **Loop** | An animation that goes back to frame 1 after the last frame and plays forever. |
| **FPS** | Frames per second: how many frames play each second. More FPS is a faster spin. |

### Colour key

| Colour | Meaning |
| --- | --- |
| Green | Safe to change. Only changes how it looks. |
| Amber | Changes the size or order of the frames. Use the value given. |
| Red | Can't be undone easily, or breaks the import into Construct 3. |

**Canvas size 16 × 16** and the **frame order** (Part 4) are amber. **Export Columns 4 · Rows 1** (Part 5) is red: any other numbers and Construct 3 cuts the sheet wrongly.

### Where things are

| Thing | Where on the screen |
| --- | --- |
| **Tools** (Pen ![Pen tool icon: a pencil](../../assets/piskel/icon-pen.png), Paint bucket ![Paint bucket icon: a tipping paint can](../../assets/piskel/icon-bucket.png), Stroke ![Stroke tool icon: a pen drawing a straight line](../../assets/piskel/icon-stroke.png)) | Far left, two columns of icons |
| **Pen size** (four squares) | Far left, above the tools. The size in use has a yellow outline. |
| **Primary colour** square | Far left, under the tools. It paints with the left mouse button. |
| **Frames** column and **Add new frame** button | Left side, between the tools and the canvas |
| **Preview** window and its speed slider (FPS) | Top-right corner |
| **Mouse position** (yellow numbers) | Bottom-right, under the Palettes panel. **column:row** of the pixel under the mouse, counting from **0** |
| **Resize** ![Resize icon](../../assets/piskel/icon-resize.png), **Settings** ![Settings icon: a gear](../../assets/piskel/icon-settings.png), **Save** ![Save icon: a floppy disk](../../assets/piskel/icon-save.png), **Export** ![Export icon: a framed picture](../../assets/piskel/icon-export.png) | Strip of icons down the far right edge |

Piskel has no panels to lose. If the screen looks squashed, make the browser window full screen. Row and column numbers in this lesson **count from 0**, the same as the yellow mouse counter and the grid pictures.

```brief
Part 1 · Set up Piskel
1A · New sprite | piskelapp.com → Create Sprite | Resize 16 × 16
1B · Grid | Settings → Misc: 3rd background square | Settings → Grid: on, thinnest, every pixel, pink
Part 2 · Frame 1: the front
2A · Outline | Pen size 1 · #7A4A0A | copy the outline grid (rows 2–13)
2B · Fill and shine | Bucket #F5C518 inside | Stroke + Shift #FFF6B0 col 4, rows 5–8
Part 3 · Frames 2 and 3: turning
3A · Narrow | Add new frame | outline cols 3–12 · fill · shine col 5
3B · Edge | Add new frame | outline cols 6–9 · fill · shine col 7
Part 4 · Frame 4 and the spin
4A · Copy | Duplicate frame 2 | drag the copy to the bottom
4B · Spin | Order: front, narrow, edge, narrow | Preview 8 FPS
Part 5 · Save and export
5A · Save | Save as .piskel | coin.piskel
5B · Sheet | Export → PNG | Columns 4 · Rows 1 · 64 × 16
Extra · Finished early? (optional)
Sparkle | Pen #FFFFFF frame 1 col 11, row 4
```

## Part 1 · Set up Piskel

You start with an empty 16 × 16 canvas with a grid on it, so every pixel is easy to see.

### 1A · New sprite

| Resize | Value |
| --- | --- |
| Width | 16 px |
| Height | 16 px |

1. Go to [piskelapp.com](https://www.piskelapp.com/) and click **Create Sprite**. The editor opens with a blank canvas in the middle.
2. Click the **Resize** ![Resize icon](../../assets/piskel/icon-resize.png) icon ![Resize icon: a square with an arrow to the top-right corner](../../assets/piskel/icon-resize.png) (top of the strip on the far right edge). A panel slides out showing **Width** and **Height**, both **32**.
3. Type **16** in Width and **16** in Height, then click the **Resize** ![Resize icon](../../assets/piskel/icon-resize.png) button in that panel. The canvas becomes a smaller square. Click the Resize icon again to close the panel.

### 1B · Grid and background

Set these up the same way as in [Piskel Lesson 2, step 1B](../lesson-02-side-view-runner/#part1):

| Settings | Value |
| --- | --- |
| Misc → Background | **third** square (plain light grey) |
| Grid → Enable grid | ticked |
| Grid size | first square (thinnest) |
| Grid spacing | first square (every pixel) |
| Grid color | **Pink** (bottom row, fourth square) |

1. Click the **Settings** ![Settings icon: a gear](../../assets/piskel/icon-settings.png) icon ![Settings icon: a gear](../../assets/piskel/icon-settings.png) (the gear, far right edge). The panel opens on the **Misc** tab. Beside **Background**, click the **third** square. The checkerboard behind the canvas turns plain light grey.
2. Click the **Grid** tab. Tick **Enable grid**, then pick the first **Grid size** square, the first **Grid spacing** square and the **Pink** colour. Pink lines appear between every pixel.
3. Click the gear again to close the panel.

@figure ../../assets/piskel/settings-grid.png Grid tab | The Grid tab with the grid on, thinnest lines, every pixel and pink.

- [ ] Piskel is open with a 16 × 16 canvas in the middle
- [ ] Pink grid lines show between every pixel on a plain light grey background

## Part 2 · Frame 1: the front

The coin is a circle with a dark gold outline, a gold middle and a pale stripe of shine. Copy the pictures square by square.

> **Where is my mouse?** The yellow numbers at the bottom-right show which pixel the mouse is over: **column:row**, counting from 0 like the grids. The top-left pixel is **0:0**.
>
> @figure ../../assets/piskel/mouse-position.png Yellow numbers at the bottom-right: zoom, canvas size, then column:row under the mouse, then the frame.

| Part of the coin | Swatch | Colour code | Quick notes |
| --- | --- | --- | --- |
| Outline | 1 | **#7A4A0A** | **Pen** ![Pen tool icon: a pencil](../../assets/piskel/icon-pen.png), copy the outline grid · same in every frame |
| Gold | 2 | **#F5C518** | **(fill)** Bucket, inside the outline |
| Shine | 3 | **#FFF6B0** | **Stroke** ![Stroke tool icon](../../assets/piskel/icon-stroke.png) + Shift, one column, rows 5–8 (frame 1: col 4) |

> **Optional palette:** made a palette before? Make a **Coin** palette with these 3 codes the way you did in [Piskel Lesson 0, 1C](../lesson-00-three-platforms/), and click the swatch (number in the Swatch column) instead of pasting.

**How to pick a colour:** click the big **primary colour** square (far left, under the tools). A colour chooser opens. Click any colour code on this page to copy it, click the code box in the chooser, press **Ctrl+V**, then **Enter**. The primary square changes to that colour.

### 2A · Outline

@figure img/coin-outline-1.png Coin · frame 1 · outline only · 16 × 16 · counts from 0, like Piskel

1. Choose the **Pen tool** ![Pen tool icon: a pencil](../../assets/piskel/icon-pen.png) (far left, top of the tools). Above the tools, check the **Pen size** is the smallest square (1 pixel).
2. Pick **#7A4A0A**.
3. Copy every dark square from the outline picture. The circle runs from **row 2** to **row 13** and from **column 1** to **column 14**. Rows 2 and 13 are each 6 pixels long (columns 5 to 10). A dark gold ring appears.
4. Made a mistake? **Right-click** a pixel to erase it, or press **Ctrl+Z** to undo.

> **Zoom:** scroll the mouse wheel over the canvas to make it as big as fits on your screen.

### 2B · Fill and shine

@figure img/coin-grid-1.png Coin · frame 1 · 16 × 16 · counts from 0, like Piskel

1. Pick **#F5C518** and choose the **Paint bucket tool** ![Paint bucket icon: a tipping paint can](../../assets/piskel/icon-bucket.png). Click inside the ring. The whole inside turns gold.
2. Pick **#FFF6B0** and choose the **Stroke tool** ![Stroke tool icon: a pen drawing a straight line](../../assets/piskel/icon-stroke.png).
3. Hold **Shift** and drag down **column 4** from **row 5** to **row 8**. Let go. A short pale stripe appears on the left of the coin.
4. If the gold spills outside the ring, press **Ctrl+Z**, find the gap in the outline and close it with the Pen.

> **Pick the right one:** use the **Paint bucket tool** ![Paint bucket icon: a tipping paint can](../../assets/piskel/icon-bucket.png), not **Paint all pixels of the same color**. The second one recolours every matching pixel in the whole picture.

> **Keep the line straight:** with Shift held, keep the mouse close to column 4 and watch the yellow column number stay at 4.

- [ ] The coin matches the frame 1 picture: dark gold ring, gold inside
- [ ] A pale stripe runs down column 4, rows 5 to 8
- [ ] Nothing outside the ring is coloured

## Part 3 · Frames 2 and 3: turning

A coin that turns looks narrower, then shows only its edge. You draw each of these on a new blank frame. Rows 2 and 13 stay the top and bottom in every frame.

### 3A · Frame 2: narrow

@figure img/coin-outline-2.png Coin · frame 2 · outline only · 16 × 16 · counts from 0, like Piskel

1. Under the frame in the **Frames** column (left side, between the tools and the canvas), click **Add new frame**. A blank frame 2 appears and is selected. The canvas is empty.
2. **Pen** ![Pen tool icon: a pencil](../../assets/piskel/icon-pen.png), **#7A4A0A**: copy the outline. It now runs from **column 3** to **column 12**. Rows 2 and 13 are 4 pixels long (columns 6 to 9), and the straight sides are on columns 3 and 12 from row 4 to row 11.
3. **Paint bucket** ![Paint bucket icon](../../assets/piskel/icon-bucket.png), **#F5C518**: click inside. It turns gold.
4. **Stroke** ![Stroke tool icon](../../assets/piskel/icon-stroke.png) + Shift, **#FFF6B0**: column **5**, rows **5 to 8**.

@figure img/coin-grid-2.png Coin · frame 2 · 16 × 16 · counts from 0, like Piskel

### 3B · Frame 3: edge-on

@figure img/coin-grid-3.png Coin · frame 3 · 16 × 16 · counts from 0, like Piskel

1. Click **Add new frame** again. A blank frame 3 appears.
2. **Pen** ![Pen tool icon: a pencil](../../assets/piskel/icon-pen.png), **#7A4A0A**: draw a thin box. **Row 2** and **row 13**, columns 6 to 9. **Column 6** and **column 9**, rows 3 to 12. (Stroke + Shift is quicker for the long sides.)
3. **Paint bucket** ![Paint bucket icon](../../assets/piskel/icon-bucket.png), **#F5C518**: click inside the box. Columns 7 and 8 turn gold.
4. **Stroke** ![Stroke tool icon](../../assets/piskel/icon-stroke.png) + Shift, **#FFF6B0**: column **7**, rows **5 to 8**.

- [ ] The Frames column shows 3 frames
- [ ] Frame 2 is a narrower coin (columns 3 to 12) with its shine on column 5
- [ ] Frame 3 is a thin edge (columns 6 to 9) with its shine on column 7

## Part 4 · Frame 4 and the spin

After the edge, the coin turns back through the narrow shape. Frame 4 is the same as frame 2, so you copy it instead of drawing it again.

### 4A · Copy frame 2 and move it to the end

1. In the Frames column, hold the mouse over **frame 2**. Small icons appear in its corners.

@figure ../../assets/piskel/frame-tile-icons.png Frame buttons | A frame with the mouse over it: number (top-left), bin (top-right), move handle (bottom-left), Duplicate (bottom-right).

2. Click **Duplicate** ![Duplicate icon: two overlapping pages](../../assets/piskel/icon-duplicate.png) (bottom-right corner). A copy of the narrow coin appears right under frame 2 as the new **frame 3**, and the edge-on coin moves down to **frame 4**.
3. Hold the mouse over the copy (frame 3). Press on its **move handle** ![Move handle: a four-way arrow](../../assets/piskel/icon-move-frame.png) (bottom-left corner) and drag it down below the edge-on coin. Let go. The order is now: **front, narrow, edge, narrow**.

> **Pick the right one:** drag the frame with the **move handle** ![Move handle: a four-way arrow](../../assets/piskel/icon-move-frame.png) (four-way arrow on the frame), not the **Move tool** ![Move tool icon: a white open hand](../../assets/piskel/icon-move.png) (open hand in the tools). The Move tool slides the pixels around the canvas instead of moving the frame.

### 4B · Watch it spin

1. Look at the **Preview** window (top-right). It plays all 4 frames.
2. Drag the speed slider under the Preview to **8 FPS**. The coin spins smoothly.
3. If it looks like it jumps, check the order in the Frames column: front, narrow, edge, narrow.

- [ ] The Frames column shows 4 frames: front, narrow, edge, narrow
- [ ] The Preview shows a smooth spin at 8 FPS

## Part 5 · Save and export

You make two files: **coin.piskel** to keep editing later, and **coin.png**, a sprite sheet with all 4 frames in a row, ready for Construct 3.

@figure img/coin-big.png The finished sprite sheet, shown 6 times bigger: front, narrow, edge, narrow.

### 5A · Save your work

1. Click the **Save** ![Save icon: a floppy disk](../../assets/piskel/icon-save.png) icon ![Save icon: a floppy disk](../../assets/piskel/icon-save.png) (far right edge). A panel slides out.
2. Type **coin** in **Title**.
3. Under **Save offline as file**, click the yellow **Save as .piskel** button. **coin.piskel** downloads (check your Downloads folder).

### 5B · Export the sprite sheet

| Export → PNG | Value |
| --- | --- |
| Scale | 1.0x (leave it) |
| Columns | 4 |
| Rows | 1 |

1. Click the **Export** ![Export icon](../../assets/piskel/icon-export.png) icon ![Export icon: a framed picture](../../assets/piskel/icon-export.png) (far right edge, under Save). Click the **PNG** tab.
2. Set **Columns** to **4** and **Rows** to **1**.
3. Under **Spritesheet file export**, click **Download**. A PNG downloads. Rename it **coin.png** if it has another name. Open it: 4 coins in a row, 64 pixels wide and 16 tall.
4. **Hand in:** upload **coin.piskel** and **coin.png** to [Google Classroom](https://classroom.google.com/) (classroom.google.com).
5. **Next:** bring the coin into your platformer in [Construct 3](https://editor.construct.net/) (editor.construct.net) with [Construct 3 Lesson 5: Collect Coins and Keep Score](../../construct3/collect-coins/).

> **Pick the right one:** use the **Download** under **Spritesheet file export**, not **Selected frame export**, which saves only one frame.

- [ ] coin.piskel is in your Downloads folder
- [ ] coin.png shows 4 coins in a row (64 × 16)
- [ ] Both files are uploaded to Google Classroom

## Extra · Finished early?

Optional. A sparkle that blinks once per spin.

1. Click **frame 1**. **Pen** ![Pen tool icon: a pencil](../../assets/piskel/icon-pen.png), **#FFFFFF**: click **column 11, row 4**. A white pixel appears on the top-right of the coin.
2. Watch the Preview. The sparkle flashes each time the coin faces front. Save and export again (Part 5).

## Troubleshooting

| Problem | Fix |
| --- | --- |
| The gold fills the whole canvas | There's a gap in the outline. Ctrl+Z, then close the gap with the Pen (2A). |
| The shine line goes slanted | Keep the mouse near the column while holding Shift (2B). |
| A new frame shows the old coin | You clicked Duplicate, not **Add new frame**. Delete it with the bin and click Add new frame. |
| The pixels slid across the canvas | You used the Move tool (hand). Ctrl+Z and drag the frame by its four-way arrow instead (4A). |
| The spin jumps | The frame order is wrong. Drag frames until it reads front, narrow, edge, narrow (4A). |
| The PNG is 16 × 16 or 16 × 64 | Columns and Rows are wrong. Export again with Columns 4, Rows 1 (5B). |
