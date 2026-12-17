---
title: Side-View Runner: Facing Right and Left
program: Piskel
briefkey: Codes like #D23C3C are colours. Row and column numbers count from 0, the same as Piskel's yellow mouse counter and the picture grids.
blurb: Draw a runner seen from the side, so it clearly faces one way, then flip a copy so it faces the other way. Export both as a sprite sheet for Construct 3.
---
A 32 × 32 runner with a red cap and a yellow backpack. Frame 1 faces right. Frame 2 is the same runner flipped to face left. In a game, the character can turn to face the way it runs.

@figure img/turn.gif The finished runner turning from facing right to facing left on a loop

### About this lesson

- **Learning objective:** We are learning to draw a character that faces one way, and flip it to face the other way.
- **Prior knowledge:** [Piskel Lesson 1: Jumping Alien Sprite](../lesson-00-jumping-alien/) (Pen, Paint bucket, Duplicate, Export)

### Success criteria

- I can set up a 32 × 32 canvas with a grid.
- I can draw a side-view character, using the Stroke tool where colours touch.
- I can duplicate a frame and flip it to face the other way.
- I can save my work and export a 2-frame sprite sheet.

### Key vocabulary

| Word | Meaning |
| --- | --- |
| **Side view** | Seeing a character from the side, so it faces left or right. |
| **Symmetrical** | The same on both sides. The Jumping Alien is; the runner is not. |
| **Flip horizontally** ![Flip horizontally: a triangle and its mirror image](../../assets/piskel/icon-flip-horizontally.png) | Turn a picture left to right, like a mirror. |

### Tools and notes

| Tool | What it is for | Link |
| --- | --- | --- |
| **Piskel** | Drawing the runner, flipping it and exporting the sprite sheet | [piskelapp.com](https://www.piskelapp.com/) |

- **Why a side view?** The Jumping Alien faces you and is the same on both sides, so flipping it changes nothing. This runner has a cap brim and nose at the front and a backpack at the back, so you can always tell which way it faces.
- Your runner does not have to match the pictures pixel for pixel. Change the colours or the cap if you like, as long as it clearly faces one way.
- Time: about one class period.
- Click a part to open it. Opening one part closes the others. Tick every checkpoint box before you move on; your ticks are remembered on this computer.

```brief
Part 1 · Open Piskel
1A · New sprite | [piskelapp.com](https://www.piskelapp.com/) | Create Sprite
1B · Canvas | Resize: 32 × 32 px | Settings › Misc: plain light background | Settings › Grid: on, thinnest, every pixel, pink
Part 2 · Draw frame 1: facing right
2A · Outline | Pen size 1 · #1E1E28 | Copy the outline grid
2B · Touching parts | Stroke + Shift: cap rows 4–6, shoes 27–28 #D23C3C | Soles row 29 #FFFFFF · pants row 22 #2B3A67 | Pen hand #F5C9A0
2C · Fills | Paint bucket: face #F5C9A0 · shirt #3C78D2 | backpack #F0B428 · both legs #2B3A67
Part 3 · Frame 2: facing left
3A · Copy | Duplicate frame 1
3B · Flip | Transform panel → Flip horizontally | No keys held · frame 2 faces left
3C · Watch it turn | Preview slider: 2 FPS
Part 4 · Save and export
4A · Save | Save → Save as.piskel | runner.piskel
4B · Sprite sheet | Export → PNG | Columns 2 · Rows 1 · Download (64 × 32)
4C · Hand in | Google Classroom | .piskel +.png
```

## Part 1 · Open Piskel

You start with an empty 32 × 32 canvas with a grid on it, so every pixel is easy to see.

| Where things are in Piskel | Location on screen |
| --- | --- |
| **Tools** (Pen, Paint bucket, Eraser, Move…) | Far left, two columns of icons |
| **Colour squares** (primary and secondary) | Far left, under the tools |
| **Frames** column and **Add new frame** button | Left side, between the tools and the canvas |
| **Canvas** (where you draw) | Middle of the screen |
| **Preview** window, its speed slider and the quick **#** ![Grid on/off button: a yellow #](../../assets/piskel/icon-grid-toggle.png) grid button | Top-right corner. The # button stays hidden until you move the mouse to the top of the Preview window, under Create Sprite. |
| **Settings** ![Settings icon: a gear](../../assets/piskel/icon-settings.png) (gear) and its **Grid** tab | Strip of icons on the far right edge. Background (Misc tab), grid colour and turning the grid on (Grid tab) are set here. |
| **Mouse position** (yellow numbers) | Bottom-right, under the Palettes panel. Shows column:row of the pixel under the mouse, counting from 0. |
| **Resize** ![Resize icon](../../assets/piskel/icon-resize.png), **Save** ![Save icon: a floppy disk](../../assets/piskel/icon-save.png), **Export** ![Export icon](../../assets/piskel/icon-export.png), **Import** buttons | A strip of icons down the far right edge |

Hold your mouse over any icon and its name pops up. Piskel has no hidden panels to lose; if the screen looks squashed, make the browser window full screen.

### 1A · New sprite

1. Go to [piskelapp.com](https://www.piskelapp.com/).
2. Click **Create Sprite**. The editor opens with a blank canvas in the middle.

> **No account needed.** If Piskel asks you to sign in, you can skip it. You will save your work as a file in Part 5.

### 1B · Canvas size and grid

| Resize | Value |
| --- | --- |
| Width | 32 px |
| Height | 32 px |

1. Click the **Resize** ![Resize icon](../../assets/piskel/icon-resize.png) icon ![Resize icon: a square with an arrow pointing to the top-right corner](../../assets/piskel/icon-resize.png) (top of the strip on the far right edge). A panel slides out showing **Width** and **Height**.
2. Check both say **32**. This is Piskel's starting size, so you usually only need to check. If they are different, type **32** and **32** and click **Resize** ![Resize icon](../../assets/piskel/icon-resize.png). Click the Resize icon again to close the panel.
3. **Set up the grid first.** Click the **Settings** ![Settings icon: a gear](../../assets/piskel/icon-settings.png) icon ![Settings icon: a gear](../../assets/piskel/icon-settings.png) (the gear in the strip on the far right edge). A panel slides out on the **Misc** tab. Beside **Background**, click the **third** square (plain light grey). The checkerboard behind your drawing looks like a grid of its own and hides the real grid lines, so a plain background makes them stand out. Now click the **Grid** tab and set: Thin lines appear on the canvas, one square per pixel. Click the gear again to close the panel.

![Background choices | Settings panel, Misc tab: four Background choices, two checkerboards and two plain greys](../../assets/piskel/settings-background.png)

![Grid tab | Settings panel, Grid tab: Enable grid ticked, smallest Grid size, smallest Grid spacing, and Pink picked in the Grid color swatches](../../assets/piskel/settings-grid.png?v=2)

| Grid tab | Setting |
| --- | --- |
| Enable grid | Ticked |
| Grid size | First square (thinnest lines) |
| Grid spacing | First square (a line around every pixel) |
| Grid color | Pink (bottom row, fourth square), or any bright colour that is not one of your runner's colours. |

4. **Quick on/off button.** Once the grid is set up, you can hide or show it without opening Settings. Move your mouse to the top of the **Preview** window (top-right corner, just under the **Create Sprite** button). Three small buttons appear. They stay hidden until the mouse is over them. The middle one, **#** ![Grid on/off button: a yellow #](../../assets/piskel/icon-grid-toggle.png), turns the grid off and on. Click it twice to try it, and leave the grid on.

![Three buttons above the Preview window, under Create Sprite: 1x, a grid symbol, and an arrow](../../assets/piskel/preview-buttons.png)

- [ ] Piskel is open with a blank canvas in the middle
- [ ] Resize shows 32 × 32
- [ ] Grid lines show on the canvas

## Part 2 · Draw frame 1: facing right

You draw the runner facing right: cap brim and nose on the right, backpack on the left. Copy the pictures square by square. The numbers along the top and side count the pixels from 0, so you can find your place.

> **Where is my mouse?** The yellow numbers at the bottom-right, under the Palettes panel, show which pixel the mouse is over: the canvas size in brackets, then **column:row**, counting from 0 like the grids. The top-left pixel is **0:0**.
>
> ![Yellow numbers at the bottom-right of Piskel: zoom, then canvas size and column:row under the mouse, then frame](../../assets/piskel/mouse-position.png)

@figure img/frame-1.png Frame 1, the runner facing right, on a numbered 32 by 32 grid

> **Faces one way on purpose:** unlike the Jumping Alien, the two sides do **not** match. The front (right side) has the cap brim on row 6 and the nose on rows 9 and 10. The back (left side) has the yellow backpack, columns 7 to 9.

| Part of the runner | Colour code | Quick notes |
| --- | --- | --- |
| Outline, eye | **#1E1E28** (almost black) | **Pen** ![Pen tool icon: a pencil](../../assets/piskel/icon-pen.png), copy the outline grid (2A) |
| Cap and shoes | **#D23C3C** (red) | **Stroke** ![Stroke tool icon](../../assets/piskel/icon-stroke.png) rows 4, 5, 6 (cap) · rows 27, 28 (shoes) |
| Shoe soles | **#FFFFFF** (white) | **Stroke** ![Stroke tool icon](../../assets/piskel/icon-stroke.png) row 29, two short lines |
| Pants | **#2B3A67** (dark blue) | **Stroke** ![Stroke tool icon](../../assets/piskel/icon-stroke.png) row 22 · **(fill)** Bucket, each leg |
| Skin | **#F5C9A0** (light tan) | **Pen** ![Pen tool icon: a pencil](../../assets/piskel/icon-pen.png) hand, 4 pixels · **(fill)** Bucket, face |
| Shirt | **#3C78D2** (blue) | **(fill)** Bucket, body |
| Backpack | **#F0B428** (yellow) | **(fill)** Bucket, inside the pack |

**How to pick a colour:** click the big **primary colour** square (far left, under the tools). It starts black. The checkered square behind it is the **secondary colour** (see-through to start), and the curved arrow swaps the two. A colour chooser opens. Click in the text box at the bottom (it shows **#000000** at first), delete what is there, type the colour code (or click any code on this page to copy it, then paste with **Ctrl+V**) (for example **#1E1E28**) and press **Enter**, then click back on the canvas to close the chooser. The primary square changes to that colour. The primary colour paints with the **left** mouse button.

![Bottom of the tools column: the eyedropper tool, then the big black primary colour square, the smaller see-through secondary square behind it, and a curved arrow between them](../../assets/piskel/colour-squares.png)

![The Piskel colour chooser: a colour square and rainbow bar, with the text box at the bottom reading #000000, and a label saying Primary - left mouse button](../../assets/piskel/colour-chooser.png)

**Tip:** the **eyedropper** just above the colour squares copies a colour already on your canvas. Click the eyedropper, then click a pixel, and the primary square changes to that colour. It is handy for going back to a colour you used earlier.

### 2A · Outline

@figure img/outline.png Outline only: the dark pixels of the runner on a numbered 32 by 32 grid

1. Choose the **Pen tool** ![Pen tool icon: a pencil](../../assets/piskel/icon-pen.png) (far left, top of the tools). Above the tools, check the **Pen size** is the smallest square (1 pixel). The one in use has a yellow outline.

![Pen size: four squares in a row with the first, smallest one outlined in yellow; below it the Pen tool, also outlined in yellow](../../assets/piskel/pen-size.png)

2. Pick the outline colour **#1E1E28**.
3. Copy every dark square from the outline picture: the cap and its brim, the head with the nose bump, the eye (2 pixels on column 17, rows 9 and 10), the backpack, the body with the arm line on column 16, the two legs and the shoes.
4. Made a mistake? **Right-click** a pixel to erase it, or press **Ctrl+Z** to undo.

> **Zoom:** scroll the mouse wheel over the canvas to zoom in or out. Make the canvas as big as fits on your screen.

### 2B · Parts that touch each other

Some coloured parts sit right against each other with no outline between them: the cap and the face, the shoes and the pants, the hand and the shirt. The Paint bucket would pour straight from one into the other, so draw these with the **Stroke tool** first. Then the bucket fills in 2C stay inside their own areas.

| Colour | Row | From column | To column |
| --- | --- | --- | --- |
| **#D23C3C** cap | 4 | 12 | 18 |
|  | 5 | 11 | 19 |
|  | 6 | 11 | 23 (the brim) |
| **#D23C3C** shoes | 27 | 11 and 16 | 13 and 18 |
|  | 28 | 11 and 16 | 14 and 20 |
| **#FFFFFF** soles | 29 | 11 and 17 | 13 and 20 |
| **#2B3A67** pants | 22 | 11 | 18 |
| **#F5C9A0** hand (Pen) | 19 and 20 | 19 | 20 |

1. Pick **#D23C3C** and choose the **Stroke tool** ![Stroke tool icon: a pen drawing a straight line](../../assets/piskel/icon-stroke.png) (a pen drawing a straight line).
2. Hold **Shift** and drag along **row 4** from column 12 to column 18. Let go. A straight red line appears. Do the same for **row 5** (columns 11 to 19) and **row 6** (columns 11 to 23). The cap is red, with the brim sticking out to the right.
3. Still red: draw the shoes. **Row 27**: columns 11 to 13, then 16 to 18. **Row 28**: columns 11 to 14, then 16 to 20. The front shoe is longer, pointing right.
4. Pick **#FFFFFF** and draw the soles on **row 29**: columns 11 to 13, then 17 to 20.
5. Pick **#2B3A67** and draw the top of the pants on **row 22**, columns 11 to 18.
6. Pick **#F5C9A0**, switch to the **Pen** ![Pen tool icon: a pencil](../../assets/piskel/icon-pen.png), and click the 4 hand pixels: columns 19 and 20 on rows 19 and 20.

> **Keep the line straight:** with Shift held, keep the mouse close to the row and watch the yellow row number stay the same. If the line jumps to a slant, move back toward the row before you let go.

### 2C · Fill the big areas

1. Choose the **Paint bucket tool** ![Paint bucket tool icon: a tipping paint can](../../assets/piskel/icon-bucket.png) (the tipping paint can). Keep **#F5C9A0** and click inside the face. The face and nose turn light tan.
2. Pick **#3C78D2** and click inside the body. The shirt and sleeve turn blue.
3. Pick **#F0B428** and click inside the backpack. It turns yellow.
4. Pick **#2B3A67** and click inside each leg (two clicks: one leg each).
5. If a colour spills out over the whole background or into another part, press **Ctrl+Z**. Look for a gap in the outline or a missing pixel from 2B and fix it with the Pen.

> **Pick the right one:** use the **Paint bucket tool** ![Paint bucket tool icon: a tipping paint can](../../assets/piskel/icon-bucket.png)
>
> ![Paint bucket tool icon: a tipping paint can](../../assets/piskel/icon-bucket.png)
>
> , not **Paint all pixels of the same color**. The second one recolours every matching pixel in the whole picture.

- [ ] The runner matches the Frame 1 picture (close is fine)
- [ ] The cap brim and nose point right; the backpack is on the left
- [ ] The background around the runner is still empty

## Part 3 · Frame 2: facing left

You don't redraw the runner facing left. You copy frame 1 and flip the copy, like a mirror.

### 3A · Copy frame 1

**How to duplicate a frame:** in the **Frames** column (left side, between the tools and the canvas), hold your mouse over the frame. Small icons appear in its corners:

![Frame buttons | Frame 1 in the Frames column with the mouse over it: the number 1 in a yellow corner at the top-left, a bin at the top-right, a four-way arrow at the bottom-left and two overlapping pages at the bottom-right](../../assets/piskel/frame-tile-icons.png)

- **Bottom-right, Duplicate** ![Duplicate icon: two white pages, one in front of the other](../../assets/piskel/icon-duplicate.png) (two overlapping pages): makes a copy.
- **Bottom-left, move handle** ![Frame move handle: a white four-way arrow](../../assets/piskel/icon-move-frame.png) (four-way arrow): drag it up or down to change the frame order.
- **Top-right, bin:** deletes the frame.

Click the **Duplicate** ![Duplicate icon](../../assets/piskel/icon-duplicate.png) icon ![Duplicate icon: two white pages, one in front of the other](../../assets/piskel/icon-duplicate.png). A copy appears just below it and opens on the canvas.

Frame 2 looks exactly like frame 1 for now. That's expected.

### 3B · Flip it

@figure img/frame-2.png Frame 2, the runner flipped to face left, on a numbered 32 by 32 grid

1. Check **frame 2** is the one selected in the Frames column (it has a yellow outline).
2. Find the **Transform** panel on the right side, under the Layers panel.
3. Hold the mouse over the first button in the Transform panel (a triangle beside its mirror image). Its name pops up: **Flip horizontally** ![Flip horizontally: a triangle and its mirror image](../../assets/piskel/icon-flip-horizontally.png).

![Flip horizontally | Transform panel Flip button with its tooltip: Flip horizontally; ALT Flip vertically; CTRL Apply to all layers; SHIFT Apply to all frames](../../assets/piskel/flip-horizontally-tooltip.png)

4. Click it, without holding any keys. The runner on the canvas turns around: the cap brim and nose now point left and the backpack is on the right.

> **Pick the right one:** the Transform panel has several buttons that look alike. Hold the mouse over one to see its name before you click.
>
> | Button | What it does | Use it? |
> | --- | --- | --- |
> | **Flip horizontally** ![Flip horizontally: a triangle and its mirror image](../../assets/piskel/icon-flip-horizontally.png) (triangle and its mirror image) | Turns the frame left to right | **Yes**, with no keys held |
> | **Counter-clockwise rotation** ![Rotation: a circular arrow](../../assets/piskel/icon-rotate.png) (circular arrow) | Tips the runner on its side | No |
> | **Clone current layer to all frames** ![Clone to all frames: a sheep](../../assets/piskel/icon-clone-to-all-frames.png) (sheep) | Copies this frame over every other frame, so frame 1 would be replaced | No |
> | **Align image to the center** ![Align to the center: a cross with arrows](../../assets/piskel/icon-align-center.png) (cross with arrows) | Slides the runner to the middle of the canvas, which moves it off the frame-1 spot | No |
>
> Holding **Alt** while you click Flip flips upside down, and holding **Shift** flips every frame, so frame 1 would face left too. Make sure frame 2 is selected first. If the wrong thing happens, press **Ctrl+Z** and try again.
>
> ![The next Transform button, a circular arrow, with its tooltip: Counter-clockwise rotation; ALT Clockwise rotation; CTRL Apply to all layers; SHIFT Apply to all frames](../../assets/piskel/rotate-tooltip.png)
>
> ![Sheep button with its tooltip: Clone current layer to all frames](../../assets/piskel/clone-tooltip.png)
>
> ![Centre button with its tooltip: Align image to the center; CTRL Apply to all layers; SHIFT Apply to all frames](../../assets/piskel/align-center-tooltip.png)

> **Every number mirrors:** on the flipped grid, a pixel in column 10 moves to column 21, because 10 + 21 = 31. The brim that ended at column 23 now starts at column 8.

### 3C · Watch it turn

1. Look at the **Preview** window (top-right). It plays the two frames over and over.
2. Drag the speed slider under the Preview down to about **2 FPS**. The runner turns right, then left, then right again.

- [ ] The Frames column shows 2 frames
- [ ] Frame 1 faces right and frame 2 faces left
- [ ] The Preview turns the runner back and forth

## Part 4 · Save and export

You make two files: a **.piskel** file so you can keep editing later, and a **sprite sheet PNG** with both frames side by side, ready for a game.

@figure img/sheet-big.png The finished sprite sheet: the runner facing right, then facing left, in one row

### 4A · Save your work

1. Click the **Save** ![Save icon: a floppy disk](../../assets/piskel/icon-save.png) icon ![Save icon: a floppy disk](../../assets/piskel/icon-save.png) (strip on the far right edge, under Resize). A panel slides out.
2. Type **runner** in **Title**.
3. Under **Save offline as file**, click the yellow **Save as.piskel** button. A file called **runner.piskel** downloads (check your Downloads folder).

### 4B · Export the sprite sheet

| Export → PNG | Value |
| --- | --- |
| Scale | 1 (leave it) |
| Columns | 2 |
| Rows | 1 |

1. Click the **Export** ![Export icon](../../assets/piskel/icon-export.png) icon ![Export icon: a framed picture of mountains and a sun](../../assets/piskel/icon-export.png) (far right edge, under Save). A panel slides out with tabs along the top: **GIF**, **PNG**, **Zip**, **Others**.
2. Click the **PNG** tab.
3. Set **Columns** to **2** and **Rows** to **1**.
4. Under **Spritesheet file export**, click **Download**. A PNG downloads. Open it: you see the runner facing right, then facing left, 64 pixels wide and 32 tall.

> **Pick the right one:** use the **Download** under **Spritesheet file export**, not **Selected frame export**. The selected-frame one saves only one frame.

### 4C · Hand in

- Upload **runner.piskel** and the **sprite sheet PNG** to [**Google Classroom**](https://classroom.google.com/) (classroom.google.com).
- **Next:** in [**Construct 3**](https://editor.construct.net/) (editor.construct.net), the sheet comes in as one sprite with 2 frames (right-click the frames panel → **Import Frames** → **From Sheet**, Columns 2, Rows 1, Width and Height 32). Frame 0 faces right and frame 1 faces left. To put the runner in your platformer, follow [**Construct 3 Lesson 2: Face the Way You Run**](../../construct3/face-the-way-you-run/).

- [ ] runner.piskel is in your Downloads folder
- [ ] The sprite sheet PNG shows the runner facing right, then left
- [ ] Both files are uploaded to Google Classroom
