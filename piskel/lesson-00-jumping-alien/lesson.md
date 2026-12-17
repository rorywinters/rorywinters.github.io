---
title: Jumping Alien Sprite in Piskel
program: Piskel
briefkey: Codes like #5AC850 are colours. Row and column numbers count from 0, the same as Piskel's yellow mouse counter and the picture grids.
blurb: Draw a one-eyed alien one pixel at a time, turn it into a 5-frame jump animation, and export a sprite sheet that is ready for Construct 3.
---
A 32 × 32 alien that crouches, jumps, tucks its legs at the top, and lands. When the frames play in order, it looks like it jumps on the spot.

@figure img/jump.gif?v=3 The finished alien jumping on a loop

### About this lesson

- **Learning objective:** We are learning to animate a character with frames and export it as a sprite sheet.
- **Prior knowledge:** [Piskel Lesson 0: Three Platforms](../lesson-00-three-platforms/) (Pen, Paint bucket, colour codes, saving)

### Success criteria

- I can set up a 32 × 32 canvas with a grid.
- I can draw a character pixel by pixel and fill its colours.
- I can duplicate frames and change the pose in each one.
- I can play my animation at a set speed.
- I can save my work and export a sprite sheet.

### Key vocabulary

| Word | Meaning |
| --- | --- |
| **Frame** | One picture in an animation. |
| **Duplicate** ![Duplicate icon](../../assets/piskel/icon-duplicate.png) | Copy a frame so you only change what moves. |
| **FPS** | Frames per second: how fast the animation plays. |
| **Animation** | Frames shown one after another so the picture seems to move. |
| **Sprite sheet** | All the frames side by side in one picture, ready for a game. |

### Tools and notes

| Tool | What it is for | Link |
| --- | --- | --- |
| **Piskel** | Drawing the frames and exporting the sprite sheet | [piskelapp.com](https://www.piskelapp.com/) |

- Piskel is free and runs in the browser. Nothing needs installing and you do not need an account.
- The address is **piskelapp.com**, not piskel.com.
- The alien stays in about the same spot in every frame. That is on purpose: in a game, Construct 3 moves the sprite up and down. The frames only change its pose.
- Your alien does not have to match the pictures pixel for pixel. Change the colours or give it two eyes if you like, as long as you keep the 5 poses.
- Time: about one to two class periods.
- Click a part to open it. Opening one part closes the others. Tick every checkpoint box before you move on; your ticks are remembered on this computer.

```brief
Part 1 · Open Piskel
1A · New sprite | [piskelapp.com](https://www.piskelapp.com/) | Create Sprite
1B · Canvas | Resize: 32 × 32 px | Settings › Misc: plain light background | Settings › Grid: on, thinnest, every pixel, pink
Part 2 · Draw frame 1: Stand
2A · Outline | Pen size 1 · #193C19 | Copy the Stand grid
2B · Fill | Paint bucket | Body #5AC850 · Legs #287828
2C · Details | Eye #FFFFFF · Pupil #14141E | Antenna tips #FFD23C
Part 3 · Frames 2 to 5
3A · Crouch | Duplicate frame 1 | Move down 3 · bent legs
3B · Jump | Duplicate · tall body | Arms up · straight legs
3C · Top | Duplicate · legs tucked | Arms out
3D · Land | Duplicate Crouch | Arms out
Part 4 · Play the jump
4A · Speed | Preview slider: 8 FPS | Order: Stand, Crouch, Jump, Top, Land
Part 5 · Save and export
5A · Save | Save → Save as.piskel | alien.piskel
5B · Sprite sheet | Export → PNG | Columns 5 · Rows 1 · Download
5C · Hand in | Google Classroom | .piskel +.png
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
| Grid color | Pink (bottom row, fourth square), or any bright colour that is not one of your alien's colours. |

4. **Quick on/off button.** Once the grid is set up, you can hide or show it without opening Settings. Move your mouse to the top of the **Preview** window (top-right corner, just under the **Create Sprite** button). Three small buttons appear. They stay hidden until the mouse is over them. The middle one, **#** ![Grid on/off button: a yellow #](../../assets/piskel/icon-grid-toggle.png), turns the grid off and on. Click it twice to try it, and leave the grid on.

![Three buttons above the Preview window, under Create Sprite: 1x, a grid symbol, and an arrow](../../assets/piskel/preview-buttons.png)

- [ ] Piskel is open with a blank canvas in the middle
- [ ] Resize shows 32 × 32
- [ ] Grid lines show on the canvas

## Part 2 · Draw frame 1: Stand

Copy the Stand picture square by square. The numbers along the top and side count the pixels from 0, so you can find your place.

> **Where is my mouse?** The yellow numbers at the bottom-right, under the Palettes panel, show which pixel the mouse is over: the canvas size in brackets, then **column:row**, counting from 0 like the grids. The top-left pixel is **0:0**.
>
> ![Yellow numbers at the bottom-right of Piskel: zoom, then canvas size and column:row under the mouse, then frame](../../assets/piskel/mouse-position.png)

@figure img/frame-1.png?v=3 Frame 1 Stand on a numbered 32 by 32 grid

> **Both sides match:** the alien is a mirror image. The middle line runs between columns 15 and 16, so column 15 matches column 16, column 14 matches column 17, and so on. If one arm looks different from the other, check it against the other side.

| Part of the alien | Colour code |
| --- | --- |
| Outline | **#193C19** (very dark green) |
| Head, body, arms | **#5AC850** (green) |
| Legs | **#287828** (darker green) |
| Eye | **#FFFFFF** (white) |
| Pupil | **#14141E** (almost black) |
| Antenna tips | **#FFD23C** (yellow) |

**How to pick a colour:** click the big **primary colour** square (far left, under the tools). It starts black. The checkered square behind it is the **secondary colour** (see-through to start), and the curved arrow swaps the two. A colour chooser opens. Click in the text box at the bottom (it shows **#000000** at first), delete what is there, type the colour code (or click any code on this page to copy it, then paste with **Ctrl+V**) (for example **#193C19**) and press **Enter**, then click back on the canvas to close the chooser. The primary square changes to that colour. The primary colour paints with the **left** mouse button.

![Bottom of the tools column: the eyedropper tool, then the big black primary colour square, the smaller see-through secondary square behind it, and a curved arrow between them](../../assets/piskel/colour-squares.png)

![The Piskel colour chooser: a colour square and rainbow bar, with the text box at the bottom reading #000000, and a label saying Primary - left mouse button](../../assets/piskel/colour-chooser.png)

**Tip:** the **eyedropper** just above the colour squares copies a colour already on your canvas. Click the eyedropper, then click a pixel, and the primary square changes to that colour. It is handy for going back to a colour you used earlier.

### 2A · Outline

1. Choose the **Pen tool** ![Pen tool icon: a pencil](../../assets/piskel/icon-pen.png) (far left, top of the tools). Above the tools, check the **Pen size** is the smallest square (1 pixel). The one in use has a yellow outline.

![Pen size: four squares in a row with the first, smallest one outlined in yellow; below it the Pen tool, also outlined in yellow](../../assets/piskel/pen-size.png)

2. Pick the outline colour **#193C19**.
3. Click once on a square of the canvas. One pixel turns dark green. Draw all the dark outline squares from the picture: the head circle, the eye ring, the body, the two antenna stalks and the feet.
4. Made a mistake? **Right-click** a pixel to erase it. (The right mouse button paints with the secondary colour, which starts as see-through.) You can also press **Ctrl+Z** to undo.

> **Zoom:** scroll the mouse wheel over the canvas to zoom in or out. Make the canvas as big as fits on your screen.

### 2B · Fill the colours

1. Pick the green **#5AC850** and choose the **Paint bucket tool** ![Paint bucket tool icon: a tipping paint can](../../assets/piskel/icon-bucket.png) (the tipping paint can).
2. Click inside the head. All the empty pixels inside the outline turn green. Do the same inside the body.
3. If the green spills out over the whole background, there is a gap in your outline. Press **Ctrl+Z**, find the gap, and close it with the Pen.
4. Use the **Pen** ![Pen tool icon: a pencil](../../assets/piskel/icon-pen.png) with **#5AC850** for the arms, then **#287828** for the legs.

> **Pick the right one:** use the **Paint bucket tool** ![Paint bucket tool icon: a tipping paint can](../../assets/piskel/icon-bucket.png)
>
> ![Paint bucket tool icon: a tipping paint can](../../assets/piskel/icon-bucket.png)
>
> , not **Paint all pixels of the same color**. The second one recolours every matching pixel in the whole picture.

### 2C · Eye and antennae

1. With the Paint bucket and **#FFFFFF**, click inside the eye ring. The eye turns white.
2. With the Pen and **#14141E**, draw the 2 × 2 pupil in the middle of the eye.
3. With the Pen and **#FFD23C**, draw the two 2 × 2 yellow tips on the antennae.

- [ ] The alien matches the Stand picture (close is fine)
- [ ] The background around it is still see-through (checkerboard)
- [ ] The feet touch row 30 and nothing is drawn below row 30
- [ ] The Preview window (top-right) shows the alien

## Part 3 · Frames 2 to 5

You never start a frame from blank. Each new frame is a copy of one you already drew, then you change only the parts that move.

**How to duplicate a frame:** in the **Frames** column (left side, between the tools and the canvas), hold your mouse over the frame. Small icons appear in its corners:

![Frame buttons | Frame 1 in the Frames column with the mouse over it: the number 1 in a yellow corner at the top-left, a bin at the top-right, a four-way arrow at the bottom-left and two overlapping pages at the bottom-right](../../assets/piskel/frame-tile-icons.png)

- **Bottom-right, Duplicate** ![Duplicate icon: two white pages, one in front of the other](../../assets/piskel/icon-duplicate.png) (two overlapping pages): makes a copy.
- **Bottom-left, move handle** ![Frame move handle: a white four-way arrow](../../assets/piskel/icon-move-frame.png) (four-way arrow): drag it up or down to change the frame order.
- **Top-right, bin:** deletes the frame.

Click the **Duplicate** ![Duplicate icon](../../assets/piskel/icon-duplicate.png) icon ![Duplicate icon: two white pages, one in front of the other](../../assets/piskel/icon-duplicate.png). A copy appears just below it and opens on the canvas.

> **Which icon is which?** Hold the mouse still over an icon on the frame for a moment and its name pops up. The bin icon deletes the frame, so be careful with that one. If you delete one by mistake, press **Ctrl+Z**.

> **Close enough is fine.** What matters is the pose: squashed, stretched, tucked, squashed. Use the grids as a guide, not a test.

### 3A · Frame 2: Crouch

@figure img/frame-2.png?v=3 Frame 2 Crouch on a numbered grid

1. Duplicate ![Duplicate icon: two white pages, one in front of the other](../../assets/piskel/icon-duplicate.png) **frame 1**. Frame 2 appears and opens on the canvas.
2. Choose the **Move tool** ![Move tool icon: a white open hand](../../assets/piskel/icon-move.png) (the open hand, in the tools on the far left) and drag the drawing **down 3 squares**. The whole alien slides down; the feet go off the bottom edge for now.
3. Erase the old straight legs (right-click with the Pen) and draw **bent legs** spreading out to the sides, with the feet on row 30, as in the picture.
4. Erase the arms and draw them a little **shorter**, so the hands stop at row 25, just above the bent legs.
5. The head is squashed in the picture: its top is 2 rows lower and the antennae are shorter, with the yellow tips on rows 9 and 10. Redraw the top of the head and the antennae to match if you want the full squash.

> **Pick the right one:** the **Move tool** ![Move tool icon: a white open hand](../../assets/piskel/icon-move.png)
>
> ![Move tool icon: a white open hand](../../assets/piskel/icon-move.png)
>
> (open hand, tools on the far left) slides the drawing around the canvas. The **move handle** ![Move handle: a four-way arrow](../../assets/piskel/icon-move-frame.png)
>
> ![Frame move handle: a white four-way arrow](../../assets/piskel/icon-move-frame.png)
>
> (four-way arrow, on a frame in the Frames column) changes the order of the frames. They both move things, but different things.

### 3B · Frame 3: Jump

@figure img/frame-3.png?v=3 Frame 3 Jump on a numbered grid

1. Duplicate **frame 1** (Stand), not Crouch. Hold the mouse over frame 1 and click **Duplicate** ![Duplicate icon: two white pages, one in front of the other](../../assets/piskel/icon-duplicate.png) (bottom-right corner). The copy appears below frame 1.
2. Hold the mouse over the new frame and drag it by its **move** handle ![Frame move handle: a white four-way arrow](../../assets/piskel/icon-move-frame.png) (bottom-left corner) to just below frame 2. The order should be Stand, Crouch, Jump.
3. Change the drawing to match the Jump picture: **arms up** in a V, **legs long and straight** close together, and the head a row taller (stretched).

### 3C · Frame 4: Top

@figure img/frame-4.png?v=3 Frame 4 Top on a numbered grid

1. Duplicate ![Duplicate icon: two white pages, one in front of the other](../../assets/piskel/icon-duplicate.png) **frame 3**. Frame 4 appears below it.
2. Erase the long legs and draw short **tucked legs** right under the body.
3. Erase the raised arms and draw **arms straight out** to the sides on row 18, with the hands turned up on row 17.
4. The head is back to its normal Stand height (not stretched). Match the picture.

### 3D · Frame 5: Land

@figure img/frame-5.png?v=3 Frame 5 Land on a numbered grid

1. Duplicate ![Duplicate icon: two white pages, one in front of the other](../../assets/piskel/icon-duplicate.png) **frame 2** (Crouch) and drag the copy by its move handle ![Frame move handle: a white four-way arrow](../../assets/piskel/icon-move-frame.png) to the bottom of the list, below frame 4.
2. Erase the arms and draw them **straight out** to the sides on row 22, with the hands turned up on row 21, like frame 4. This is the alien catching its balance.

- [ ] The Frames column shows 5 frames
- [ ] Top to bottom they are: Stand, Crouch, Jump, Top, Land
- [ ] The feet are on the bottom row in Stand, Crouch and Land

## Part 4 · Play the jump

The **Preview** window (top-right corner) plays all your frames in order, over and over.

| Preview | Value |
| --- | --- |
| Speed | 8 FPS (frames per second) |

1. Look at the Preview window. The alien is already jumping, probably too fast.
2. Drag the **slider** under the Preview window until the number beside it reads **8 FPS**. The jump slows down.
3. Watch it loop a few times. If one frame jerks or a part jumps sideways, click that frame in the Frames column and fix it. The preview updates as you draw.

> **Try it:** 4 FPS looks floaty, 15 FPS looks frantic. Pick what you like, then set it back to about 8 so it matches the game lesson.

- [ ] The preview shows the alien crouching, jumping, tucking and landing
- [ ] The speed reads about 8 FPS
- [ ] Nothing slides sideways between frames

## Part 5 · Save and export

You make two files: a **.piskel** file so you can keep editing later, and a **sprite sheet PNG**, which is all 5 frames side by side in one picture, ready for a game.

@figure img/finished-sprite-sheet.png?v=3 The finished sprite sheet: 5 frames in one row

### 5A · Save your work

1. Click the **Save** ![Save icon: a floppy disk](../../assets/piskel/icon-save.png) icon ![Save icon: a floppy disk](../../assets/piskel/icon-save.png) (strip on the far right edge, under Resize). A panel slides out.
2. Type **alien** in **Title**.
3. Under **Save offline as file**, click the yellow **Save as.piskel** button. A file called **alien.piskel** downloads (check your Downloads folder).

> **Keep going next class:** go to [piskelapp.com](https://www.piskelapp.com/), click **Create Sprite**, click the **Import** icon (far right edge) and open your.piskel file.

### 5B · Export the sprite sheet

| Export → PNG | Value |
| --- | --- |
| Scale | 1 (leave it) |
| Columns | 5 |
| Rows | 1 |

1. Click the **Export** ![Export icon](../../assets/piskel/icon-export.png) icon ![Export icon: a framed picture of mountains and a sun](../../assets/piskel/icon-export.png) (far right edge, under Save). A panel slides out with tabs along the top: **GIF**, **PNG**, **Zip**, **Others**.
2. Click the **PNG** tab.
3. Set **Columns** to **5** and **Rows** to **1**, so all frames sit in one row.
4. Under **Spritesheet file export**, click **Download**. A PNG downloads. Open it: you see your 5 alien poses side by side, 160 pixels wide and 32 tall.

> **Pick the right one:** use the **Download** under **Spritesheet file export**, not **Selected frame export**. The selected-frame one saves only one pose.

> **Extra:** on the **GIF** tab you can download an animated GIF of your jump to show your friends.

### 5C · Hand in

- Upload **alien.piskel** and the **sprite sheet PNG** to [**Google Classroom**](https://classroom.google.com/) (classroom.google.com).
- **Next:** in [**Construct 3**](https://editor.construct.net/) (editor.construct.net), the sprite sheet comes in as one sprite with a 5-frame animation (right-click the frames panel → **Import Frames** → **From Sheet**, Columns 5, Rows 1, Width and Height 32). To make it the player in a game, follow [**Construct 3 Lesson 1: Jump and Fall with Outside Assets**](../../construct3/platformer-outside-assets/).

- [ ] alien.piskel is in your Downloads folder
- [ ] The sprite sheet PNG shows all 5 poses in one row
- [ ] Both files are uploaded to Google Classroom
