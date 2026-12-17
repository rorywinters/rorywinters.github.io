---
title: Three Platforms for a Platformer
program: Piskel
briefkey: Codes like #5AC850 are colours. If you made a palette, (swatch 2) tells you which square to click. Row and column numbers count from 0, the same as Piskel's yellow mouse counter and the picture grids.
blurb: Your first Piskel lesson. Draw three platforms a game character can stand on: a long grassy ground strip, a small floating stone block, and a round log. No animation, just shapes, fills and a few lines.
---
Three separate pictures (PNG files), each a different size. Here they are together in a game scene:

@figure img/scene.png?v=4 The ground platform, two floating stone blocks and a log in a sky-blue game scene

### About this lesson

- **Learning objective:** We are learning to draw pixel art and save it as pictures for a game.
- **Prior knowledge:** None. This is your first Piskel lesson.

### Success criteria

- I can set up a Piskel canvas with a grid.
- I can draw a ground platform with an outline, fills and details.
- I can draw a stone block that looks raised.
- I can draw a round log with bark and tree rings.
- I can save my platforms and hand them in.

### Key vocabulary

| Word | Meaning |
| --- | --- |
| **Pixel** | One tiny square of colour. Pixel art is made from them. |
| **Canvas** | The drawing area. Its size is counted in pixels, like 64 × 16. |
| **Outline** | The dark edge drawn around a shape. |
| **Highlight and shadow** | Light and dark edges that make a flat shape look raised or round. |
| **PNG** | A picture file that keeps see-through areas see-through. |
| **Palette** | A saved set of colours you can click instead of typing codes. |

### Tools and notes

| Platform | Size | Style |
| --- | --- | --- |
| **Big ground platform** | 64 × 16 pixels | Grass on top, dirt underneath. Place several side by side to make a long floor. |
| **Small floating block** | 16 × 16 pixels | A grey stone square with a light top edge and a dark bottom edge, so it looks raised. |
| **Log platform** | 48 × 16 pixels | Rounded ends and bark lines, with a light stripe on top so it looks round, like a cylinder lying down. |

| Tool | What it is for | Link |
| --- | --- | --- |
| **Piskel** | Drawing the platforms and saving them as pictures | [piskelapp.com](https://www.piskelapp.com/) |

- Piskel is free and runs in the browser. Nothing needs installing and you do not need an account.
- The address is **piskelapp.com**, not piskel.com.
- You hardly draw pixel by pixel. Most of the work is three tools: **Rectangle** ![Rectangle tool icon](../../assets/piskel/icon-rectangle.png) for the outline, **Paint bucket** ![Paint bucket icon](../../assets/piskel/icon-bucket.png) to fill it, and **Stroke** ![Stroke tool icon](../../assets/piskel/icon-stroke.png) for straight lines.
- Each platform is made in two steps: a **basic shape** first (quick, mostly big tools), then **details** drawn pixel by pixel. For the details you can copy the numbered pattern exactly, or make up your own.
- Your colours do not have to match. Make the grass purple or the stone gold if you like, as long as you keep the sizes.
- Time: about one class period for the basic shapes, plus part of a second class for all the details.
- Click a part to open it. Opening one part closes the others. Tick every checkpoint box before you move on; your ticks are remembered on this computer.

```brief
Part 1 · Open Piskel
1A · New sprite | [piskelapp.com](https://www.piskelapp.com/) | Create Sprite
1B · Canvas | Resize: untick Maintain aspect ratio | 64 × 16 px | Settings › Misc: plain light background | Settings › Grid: on, thinnest, every pixel, pink
1C · Palette (optional) | Palettes › + · Name: Ground | 7 colours from the table
Part 2 · Big ground platform
2A · Outline | Rectangle tool · #3B2414 | Whole canvas, corner to corner
2B · Grass line | Stroke tool · row 4 · hold Shift | Across from side to side
2C · Fill | Paint bucket | Grass #5AC850 · Dirt #8B5A2B
2D · Grass details | Pen · row 1 #96E678 · row 3 #3C9637 | Drips under row 4
2E · Dirt details | Specks #6B4220 | Stones #B4A08C
2F · Save + export | Save: ground.piskel | Export → PNG → Download
Part 3 · Small floating block
3A · New sprite | New tab · Create Sprite | Resize 16 × 16 | Optional: Block palette, 4 colours
3B · Outline + fill | Rectangle #3C3C46 | Bucket #8C8C96
3C · Edges | Stroke: light #C8C8D2 top + left | dark #5F5F69 bottom + right
3D · Bricks | Mortar #5F5F69 · row 8 #C8C8D2 | Crack
3E · Save + export | block.piskel | block.png
Part 4 · Log platform
4A · New sprite | New tab · Create Sprite | Resize 48 × 16 | Optional: Log palette, 5 colours
4B · Outline + round ends | Rectangle #4A2C12 | Erase 3 px per corner, add 1 inside
4C · Fill + bark | Bucket #8B5A2B · row 3 #B07A45 | rows 8 + 12 #4A2C12
4D · Cut end + knot | Face #DCB478 · rings #B07A45 | Knot · break the bark lines
4E · Save + export | log.piskel | log.png
Part 5 · Hand in
5A · Hand in | Google Classroom | 3.piskel + 3.png
```

## Part 1 · Open Piskel

You start with an empty, long, flat canvas (64 pixels wide, 16 tall) with a grid on it, ready for the ground platform.

| Where things are in Piskel | Location on screen |
| --- | --- |
| **Tools** (Pen, Paint bucket, Eraser, Stroke, Rectangle…) | Far left, two columns of icons |
| **Pen size** (four small squares) | Far left, just above the tools |
| **Colour squares** (primary and secondary) | Far left, under the tools |
| **Palettes** panel | Right side, under Layers and Transform |
| **Mouse position** (yellow numbers) | Bottom-right, under the Palettes panel. Shows column:row of the pixel under the mouse. It counts from 0, the same as this lesson. |
| **Canvas** (where you draw) | Middle of the screen |
| **Preview** window and the quick **#** ![Grid on/off button: a yellow #](../../assets/piskel/icon-grid-toggle.png) grid button | Top-right corner. The # button stays hidden until you move the mouse to the top of the Preview window, under Create Sprite. |
| **Settings** ![Settings icon: a gear](../../assets/piskel/icon-settings.png) (gear) and its **Grid** tab | Strip of icons on the far right edge. Background (Misc tab), grid colour and turning the grid on (Grid tab) are set here. |
| **Resize** ![Resize icon](../../assets/piskel/icon-resize.png), **Save** ![Save icon: a floppy disk](../../assets/piskel/icon-save.png), **Export** ![Export icon](../../assets/piskel/icon-export.png), **Import** buttons | A strip of icons down the far right edge |

Hold your mouse over any icon and its name pops up. Piskel has no hidden panels to lose; if the screen looks squashed, make the browser window full screen.

### 1A · New sprite

1. Go to [piskelapp.com](https://www.piskelapp.com/).
2. Click **Create Sprite**. The editor opens with a blank square canvas in the middle.

> **No account needed.** If Piskel asks you to sign in, you can skip it. You will save your work as a file at the end of each platform.

### 1B · Canvas size and grid

| Resize | Value |
| --- | --- |
| Width | 64 px |
| Height | 16 px |
| Maintain aspect ratio | Unticked |

1. Click the **Resize** ![Resize icon](../../assets/piskel/icon-resize.png) icon ![Resize icon: a square with an arrow pointing to the top-right corner](../../assets/piskel/icon-resize.png) (top of the strip on the far right edge). A panel slides out showing **Width**, **Height** and two tick boxes.
2. Click **Maintain aspect ratio** to **untick** it. While it is ticked, Piskel keeps the canvas square and changes the Height whenever you change the Width.
3. Type **64** in **Width** and **16** in **Height**, then click the **Resize** ![Resize icon](../../assets/piskel/icon-resize.png) button at the bottom of the panel. The canvas becomes a long, flat strip.
4. Click the Resize icon again to close the panel.
5. **Set up the grid first.** Click the **Settings** ![Settings icon: a gear](../../assets/piskel/icon-settings.png) icon ![Settings icon: a gear](../../assets/piskel/icon-settings.png) (the gear in the strip on the far right edge). A panel slides out on the **Misc** tab. Beside **Background**, click the **third** square (plain light grey). The checkerboard behind your drawing looks like a grid of its own and hides the real grid lines, so a plain background makes them stand out. Now click the **Grid** tab and set: Thin lines appear on the canvas, one square per pixel. Click the gear again to close the panel. Your strip should look like this:

![Background choices | Settings panel, Misc tab: four Background choices, two checkerboards and two plain greys](../../assets/piskel/settings-background.png)

![Grid tab | Settings panel, Grid tab: Enable grid ticked, smallest Grid size, smallest Grid spacing, and Pink picked in the Grid color swatches](../../assets/piskel/settings-grid.png?v=2)

![Pink grid | The 64 by 16 canvas covered in a grid of thin pink lines, with the Settings, Resize, Save, Export and Open icons down the right edge](../../assets/piskel/platforms-grid-result.png?v=3)

| Grid tab | Setting |
| --- | --- |
| Enable grid | Ticked |
| Grid size | First square (thinnest lines) |
| Grid spacing | First square (a line around every pixel) |
| Grid color | Pink (bottom row, fourth square). Green would vanish on the grass, and black or dark colours blend into the dark brown outlines. |

6. **Quick on/off button.** Once the grid is set up, you can hide or show it without opening Settings. Move your mouse to the top of the **Preview** window (top-right corner, just under the **Create Sprite** button). Three small buttons appear. They stay hidden until the mouse is over them. The middle one, **#** ![Grid on/off button: a yellow #](../../assets/piskel/icon-grid-toggle.png), turns the grid off and on. Click it twice to try it, and leave the grid on.

![Three buttons above the Preview window, under Create Sprite: 1x, a grid symbol, and an arrow](../../assets/piskel/preview-buttons.png)

7. Scroll the mouse wheel over the canvas to zoom in until the strip fills the middle of the screen.

### 1C · Make your Ground palette (optional)

**Optional, but it saves time.** A **palette** keeps the colours for a drawing in one place. You type each colour code once, then just click it, instead of typing the same codes again and again. Real pixel artists work this way. If you skip it, you type each code when a step asks for it (see How to pick a colour in Part 2).

| Swatch | Colour code | Used for |
| --- | --- | --- |
| 1 | **#3B2414** | very dark brown (outline) |
| 2 | **#5AC850** | green (grass) **(fill)** |
| 3 | **#8B5A2B** | brown (dirt) **(fill)** |
| 4 | **#96E678** | light green (grass highlight) |
| 5 | **#3C9637** | dark green (grass shadow) |
| 6 | **#6B4220** | darker brown (specks) |
| 7 | **#B4A08C** | pale grey-brown (stones) |

1. Find the **Palettes** panel (right side, under **Layers** and **Transform**). It has a **+** ![New palette: a white plus](../../assets/piskel/icon-new-palette.png), a dropdown with the palette's name, and a pencil.

![Piskel Palettes panel: a plus button, a dropdown showing the palette name, a pencil button, and two numbered colour swatches](../../assets/piskel/palettes-panel.png)

2. Click **+**. The **Edit Palette** window opens. In **Name**, delete what is there and type **Ground**.
3. Click the first colour square (if there isn't one, click the dashed **+** square). In the box under the colour picker, delete what is there, type **#3B2414** and press **Enter**. The square turns very dark brown. *This example palette is called Dirt and has two colours. Yours is called Ground.*

![Piskel Edit Palette window: Name box, two colour squares and a dashed plus square on the left; colour picker, a code box reading #6B4220 and colour sliders on the right; Cancel, Delete and Save buttons at the bottom](../../assets/piskel/edit-palette.png)

4. Click the dashed **+** square to add a new square, then click the next code in the table to copy it, paste it into the box with **Ctrl+V**, and press **Enter**. Repeat until you have all **7** squares, in the table's order.
5. Click **Save** ![Save icon: a floppy disk](../../assets/piskel/icon-save.png) (bottom-right). The Palettes panel now shows **Ground** with swatches numbered 1 to 7.

> **Wrong colour?** Click the pencil beside the palette name to open Edit Palette again, click the square and fix its code. The small **X** on a square removes it. Piskel remembers your palettes in this browser, so they are there next time on this computer.

- [ ] The canvas is a long, flat strip, about 4 times wider than it is tall
- [ ] Resize shows 64 × 16
- [ ] Grid lines show on the canvas
- [ ] If you made a palette: the Palettes panel shows Ground with 7 swatches

## Part 2 · Big ground platform

First the basic shape: a dark brown box, a line to split off the grass, and two fills. Then the details.

@figure img/ground-basic-grid.png?v=2 The basic ground platform on a numbered 64 by 16 grid

| Swatch | Part of the platform | Colour code | Quick notes |
| --- | --- | --- | --- |
| 1 | Outline and grass line | **#3B2414** (very dark brown) | **Rectangle** ![Rectangle tool icon](../../assets/piskel/icon-rectangle.png) corner to corner · **Stroke** ![Stroke tool icon](../../assets/piskel/icon-stroke.png) row 4 |
| 2 | Grass | **#5AC850** (green) | **(fill)** Bucket, top band · **Pen** ![Pen tool icon: a pencil](../../assets/piskel/icon-pen.png) every 4th px row 1, every 6th row 3 |
| 3 | Dirt | **#8B5A2B** (brown) | **(fill)** Bucket, bottom band |
| 4 | Grass highlight | **#96E678** (light green) | **Stroke** ![Stroke tool icon](../../assets/piskel/icon-stroke.png) row 1, cols 1–62 |
| 5 | Grass shadow and drips | **#3C9637** (dark green) | **Stroke** ![Stroke tool icon](../../assets/piskel/icon-stroke.png) row 3, cols 1–62 · **Pen** ![Pen tool icon: a pencil](../../assets/piskel/icon-pen.png) drips under row 4 |
| 6 | Specks and stone shadows | **#6B4220** (darker brown) | **Pen** ![Pen tool icon: a pencil](../../assets/piskel/icon-pen.png) ~12 specks · row under each stone |
| 7 | Stones | **#B4A08C** (pale grey-brown) | **Pen** ![Pen tool icon: a pencil](../../assets/piskel/icon-pen.png) 2 px on top, 4 below |

**How to pick a colour:** click the big **primary colour** square (far left, under the tools). It starts black. The checkered square behind it is the **secondary colour** (see-through to start), and the curved arrow swaps the two. A colour chooser opens. Click in the text box at the bottom (it shows **#000000** at first), delete what is there, type the colour code (or click any code on this page to copy it, then paste with **Ctrl+V**) (for example **#3B2414**) and press **Enter**, then click back on the canvas to close the chooser. The primary square changes to that colour. The primary colour paints with the **left** mouse button.

![Bottom of the tools column: the eyedropper tool, then the big black primary colour square, the smaller see-through secondary square behind it, and a curved arrow between them](../../assets/piskel/colour-squares.png)

![The Piskel colour chooser: a colour square and rainbow bar, with the text box at the bottom reading #000000, and a label saying Primary - left mouse button](../../assets/piskel/colour-chooser.png)

**Made a palette in 1C?** Skip the typing: just click the colour's swatch in the **Palettes** panel. Each step gives the swatch number, e.g. **#5AC850** (swatch 2).

**Tip:** the **eyedropper** just above the colour squares copies a colour already on your canvas. Click the eyedropper, then click a pixel, and the primary square changes to that colour. It is handy for going back to a colour you used earlier.

### 2A · Outline

1. Check the **Pen size** (four squares above the tools) is set to the smallest square, 1 pixel. The one in use has a yellow outline. The Rectangle and Stroke tools use this size too.

![Pen size: four squares in a row with the first, smallest one outlined in yellow; below it the Pen tool, also outlined in yellow](../../assets/piskel/pen-size.png)

2. Pick the outline colour **#3B2414** (swatch 1).
3. Choose the **Rectangle tool** ![Rectangle tool icon: an empty square](../../assets/piskel/icon-rectangle.png) (an empty square).
4. Press the mouse button on the **top-left square** of the canvas, drag to the **bottom-right square**, and let go. A dark brown box appears all the way around the edge of the canvas.

> **Missed a corner?** Press **Ctrl+Z** to undo and drag again. Start right on the corner square and finish right on the opposite corner.

### 2B · Grass line

1. Keep **#3B2414** (swatch 1). Choose the **Stroke tool** ![Stroke tool icon: a pen drawing a straight line](../../assets/piskel/icon-stroke.png) (a pen drawing a straight line).
2. Find **row 4** using the numbers down the left of the picture grid above. Rows 0 to 3 are the top outline and the grass, so row 4 is the row just under them.
3. Press on the left outline at row 4, drag straight across to the right outline at row 4, and let go. A dark line now splits the strip into a thin top band and a thick bottom band.

> **Where is my mouse?** The yellow numbers at the bottom-right, under the Palettes panel, show which pixel the mouse is over: the canvas size in brackets, then **column:row**.Piskel starts counting at **0** (the top-left pixel is **0:0**), and so does this lesson, so the numbers match. Row 4, column 1 shows as **1:4**: column first, then row.
>
> ![Yellow numbers at the bottom-right of Piskel: x17.60 (zoom), [48x16) 26:7 (canvas size, then column and row under the mouse), 1/1 (frame)](../../assets/piskel/mouse-position.png)

> **Straight lines:** hold **Shift** while you drag with the Stroke tool. It pulls the line straight across or straight down. Keep the mouse close to the row as you drag, though: if it drifts too far, the line flips to a diagonal. If that happens, move back toward the row before you let go. The yellow row number at the bottom-right should stay the same the whole way across.

### 2C · Fill the grass and dirt

1. Pick **#5AC850** (swatch 2) and choose the **Paint bucket tool** ![Paint bucket tool icon: a tipping paint can](../../assets/piskel/icon-bucket.png) (the tipping paint can).
2. Click anywhere inside the thin **top band**. It all turns green.
3. Pick **#8B5A2B** (swatch 3) and click inside the thick **bottom band**. It all turns brown.
4. If a colour spills out over the whole background, there is a gap in the outline. Press **Ctrl+Z**, find the gap, and close it with the **Pen tool** ![Pen tool icon: a pencil](../../assets/piskel/icon-pen.png) (top of the tools).

> **Pick the right one:** use the **Paint bucket tool** ![Paint bucket tool icon: a tipping paint can](../../assets/piskel/icon-bucket.png)
>
> ![Paint bucket tool icon: a tipping paint can](../../assets/piskel/icon-bucket.png)
>
> , not **Paint all pixels of the same color**. The second one recolours every matching pixel in the whole picture.

On your screen, the basic ground platform should look like this, before any details:

![Basic ground | Piskel canvas showing the basic ground platform with the pink grid: a dark brown outline, a green band across the top and brown dirt below](../../assets/piskel/platforms-ground-basic-screen.png)

- [ ] The platform has a green top band, a brown body and a dark outline all round, like the basic-shape picture

### 2D · Grass details

Now copy the detailed pattern, or make up your own details. The numbers along the top and side count the pixels from 0, the same as Piskel's yellow mouse counter, so you can find your place.

@figure img/ground-grid.png?v=2 The detailed ground platform pattern on a numbered 64 by 16 grid

@figure img/ground-big.png The finished detailed ground platform, shown bigger

1. Pick **#96E678** (swatch 4) and choose the **Stroke tool** ![Stroke tool icon: a pen drawing a straight line](../../assets/piskel/icon-stroke.png). Drag along **row 1** from column 1 to column 62. The top of the grass turns light green.
2. Choose the **Pen tool** ![Pen tool icon: a pencil](../../assets/piskel/icon-pen.png) and pick the plain green **#5AC850** (swatch 2). On row 1, click every 4th pixel to put plain green back (columns 1, 5, 9, 13 and so on, as in the picture). The gaps look like separate blades of grass.
3. Pick **#3C9637** (swatch 5) and the **Stroke tool** ![Stroke tool icon: a pen drawing a straight line](../../assets/piskel/icon-stroke.png). Drag along **row 3** from column 1 to column 62. This is the shadow at the bottom of the grass.
4. With the **Pen** ![Pen tool icon: a pencil](../../assets/piskel/icon-pen.png) and green **#5AC850** (swatch 2), put a few plain green pixels back on row 3 (every 6th pixel in the picture).
5. Pick **#3C9637** (swatch 5) again. With the **Pen** ![Pen tool icon: a pencil](../../assets/piskel/icon-pen.png), draw the **drips**: short bits of grass hanging down into the dirt, just below the dark line on row 4. Each drip is 1 to 3 pixels long, going straight down. Copy where they are in the picture, or put your own.
6. Made a mistake? **Right-click** a pixel with the Pen to erase it, then put the right colour back with the Pen.

### 2E · Dirt details

1. Pick **#6B4220** (swatch 6) and, with the **Pen** ![Pen tool icon: a pencil](../../assets/piskel/icon-pen.png), draw about 12 **specks** spread out in the dirt. Most are 2 pixels side by side; some are 1 pixel.
2. **Stones:** pick **#B4A08C** (swatch 7) and draw a small bump shape: 2 pixels on top, 4 pixels on the row below it. Then pick **#6B4220** (swatch 6) and draw the shadow on the row under that (look at columns 13 to 16, rows 8 to 10, in the picture). Make two stones.

> **Your own ideas:** a flower, a buried bone, a worm, a mushroom on the grass. Keep everything inside the outline.

### 2F · Save and export

You make two files for each platform: a **.piskel** file so you can keep editing later, and a **.png** picture for the game.

1. Click the **Save** ![Save icon: a floppy disk](../../assets/piskel/icon-save.png) icon ![Save icon: a floppy disk](../../assets/piskel/icon-save.png) (strip on the far right edge, under Resize). A panel slides out.
2. Delete what is in **Title** and type **ground**. You can type **ground** in **Description** too.

![Save panel | Piskel Save panel: Title and Description both say ground; under Save offline as file is the yellow Save as.piskel button](../../assets/piskel/platforms-save-panel.png)

3. Under **Save offline as file**, click the yellow **Save as.piskel** button. A file called **ground.piskel** downloads (check your Downloads folder).
4. Click the **Export** ![Export icon](../../assets/piskel/icon-export.png) icon ![Export icon: a framed picture of mountains and a sun](../../assets/piskel/icon-export.png) (far right edge, under Save). A panel slides out with tabs along the top: **GIF**, **PNG**, **Zip**, **Others**.
5. Leave **Scale** at **1.0x**. **Resolution** should read **64 × 16**.
6. Click the **PNG** tab, then under **Spritesheet file export** click **Download**. Beside it, it should say 64 x 16 px, 1 frame. A file called **ground.png** downloads. Open it to check: it is your platform, small and sharp.

![Export PNG | Piskel Export panel, PNG tab: Scale 1.0x, Resolution 64 by 16, and the Download button under Spritesheet file export showing 64 x 16 px, 1 frame](../../assets/piskel/platforms-export-png.png)

7. Click the Export icon again to close the panel. Leave this tab open.

- [ ] The grass has a light top, a dark bottom edge and drips hanging into the dirt
- [ ] The dirt has specks and stones (or your own details)
- [ ] No see-through (checkerboard) squares are left inside the outline
- [ ] ground.piskel and ground.png are in your Downloads folder

## Part 3 · Small floating block

A small stone square. A light line on the top and left and a dark line on the bottom and right make it look like it sticks out, as if light is shining from the top-left.

@figure img/block-basic-grid.png?v=2 The basic stone block on a numbered 16 by 16 grid

| Swatch | Part of the block | Colour code | Quick notes |
| --- | --- | --- | --- |
| 1 | Outline | **#3C3C46** (very dark grey) | **Rectangle** ![Rectangle tool icon](../../assets/piskel/icon-rectangle.png) corner to corner |
| 2 | Stone | **#8C8C96** (grey) | **(fill)** Bucket inside |
| 3 | Light edge (top and left) | **#C8C8D2** (light grey) | **Stroke** ![Stroke tool icon](../../assets/piskel/icon-stroke.png) row 1 + col 1 · row 8 (cols 2–13) |
| 4 | Dark edge (bottom and right) | **#5F5F69** (dark grey) | **Stroke** ![Stroke tool icon](../../assets/piskel/icon-stroke.png) row 14 + col 14 · mortar row 7 · joints col 7, cols 4 + 10 · **Pen** ![Pen tool icon: a pencil](../../assets/piskel/icon-pen.png) crack |

### 3A · New sprite, 16 × 16

1. Open a **new browser tab** (Ctrl+T) and go to [piskelapp.com](https://www.piskelapp.com/). Click **Create Sprite**.
2. Click the **Resize** ![Resize icon](../../assets/piskel/icon-resize.png) icon. Check **Maintain aspect ratio** is still unticked (Piskel remembers it). Type **16** in **Width** and **16** in **Height** and click **Resize** ![Resize icon](../../assets/piskel/icon-resize.png). Close the panel.
3. **Optional: make the Block palette.** In the **Palettes** panel, click **+** ![New palette: a white plus](../../assets/piskel/icon-new-palette.png). In **Name**, type **Block**. Add the 4 colours from the table above, in order (first square **#3C3C46**): click a square, or the dashed **+** square for a new one, then paste or type its code in the box under the colour picker and press **Enter**. Click **Save** ![Save icon: a floppy disk](../../assets/piskel/icon-save.png). The panel shows **Block** with swatches 1 to 4. (The dropdown beside **+** ![New palette: a white plus](../../assets/piskel/icon-new-palette.png) switches between your palettes.)
4. Make sure the grid is showing (the quick **#** ![Grid on/off button: a yellow #](../../assets/piskel/icon-grid-toggle.png) button above the Preview) and zoom in until the square fills the middle of the screen.

### 3B · Outline and fill

1. Pick **#3C3C46** (swatch 1), choose the **Rectangle tool** ![Rectangle tool icon: an empty square](../../assets/piskel/icon-rectangle.png), and drag from the top-left square to the bottom-right square. A dark box appears around the edge.
2. Pick **#8C8C96** (swatch 2), choose the **Paint bucket** ![Paint bucket tool icon: a tipping paint can](../../assets/piskel/icon-bucket.png), and click inside the box. It fills grey.

### 3C · Light and dark edges

All four lines go just **inside** the outline, on the first ring of grey pixels.

1. Pick **#C8C8D2** (swatch 3) and choose the **Stroke tool** ![Stroke tool icon: a pen drawing a straight line](../../assets/piskel/icon-stroke.png).
2. **Top:** drag along **row 1** from column 1 to column 14.
3. **Left:** drag down **column 1** from row 1 to row 14.
4. Pick **#5F5F69** (swatch 4).
5. **Bottom:** drag along **row 14** from column 2 to column 14.
6. **Right:** drag up **column 14** from row 14 to row 2.

> **Remember:** hold **Shift** and keep the mouse close to the row or column as you drag. If the line flips to a diagonal, move back before you let go.

> **Look at the Preview** (top-right corner). At its real small size, the block should look raised, like a button.

### 3D · Bricks

Turn the plain stone into bricks. Copy the pattern, or draw your own brick layout.

@figure img/block-grid.png?v=2 The detailed stone block pattern on a numbered 16 by 16 grid

@figure img/block-big.png The finished detailed stone block, shown bigger

1. Pick **#5F5F69** (swatch 4) and the **Stroke tool** ![Stroke tool icon: a pen drawing a straight line](../../assets/piskel/icon-stroke.png). Drag along **row 7** from column 2 to column 13. This is the mortar line between the top and bottom bricks.
2. Pick **#C8C8D2** (swatch 3) and drag along **row 8** from column 2 to column 13, right under the mortar. The light line makes the bottom bricks look like they stick out.
3. Pick **#5F5F69** (swatch 4) again. Drag down **column 7** from row 2 to row 6 (one joint in the top row of bricks).
4. Drag down **column 4** from row 9 to row 13, and down **column 10** from row 9 to row 13 (two joints in the bottom row). The joints don't line up, just like a real brick wall.
5. **Crack:** with the **Pen** ![Pen tool icon: a pencil](../../assets/piskel/icon-pen.png) and **#5F5F69** (swatch 4), click 3 pixels in a zigzag: row 3 column 11, row 4 column 12, row 5 column 11.

> **Remember:** hold **Shift** and keep the mouse close to the row or column as you drag. If the line flips to a diagonal, move back before you let go.

### 3E · Save and export

Same steps as [2F](#part2), with the name **block**:

1. **Save** ![Save icon: a floppy disk](../../assets/piskel/icon-save.png) icon ![Save icon: a floppy disk](../../assets/piskel/icon-save.png) → Title **block** → **Save as.piskel**. You get **block.piskel**.
2. **Export** ![Export icon](../../assets/piskel/icon-export.png) icon ![Export icon: a framed picture of mountains and a sun](../../assets/piskel/icon-export.png) → **PNG** tab → **Download** under Spritesheet file export. You get **block.png**.

- [ ] The block is grey with a dark outline
- [ ] The top and left inside edges are light; the bottom and right are dark
- [ ] The block shows bricks with joints that don't line up (or your own pattern)
- [ ] block.piskel and block.png are in your Downloads folder

## Part 4 · Log platform

A log is a cylinder lying on its side. Rounded ends and a light stripe near the top make a flat drawing look round. The detailed version adds a sawn-off end with tree rings.

@figure img/log-basic-grid.png?v=3 The basic log on a numbered 48 by 16 grid

| Swatch | Part of the log | Colour code | Quick notes |
| --- | --- | --- | --- |
| 1 | Outline and bark lines | **#4A2C12** (very dark brown) | **Rectangle** ![Rectangle tool icon](../../assets/piskel/icon-rectangle.png), round the corners · **Stroke** ![Stroke tool icon](../../assets/piskel/icon-stroke.png) bark lines rows 8 + 12, cols 3–44 · **Pen** ![Pen tool icon: a pencil](../../assets/piskel/icon-pen.png) cut-end oval, knot centre |
| 2 | Bark | **#8B5A2B** (brown) | **(fill)** Bucket · **Stroke** ![Stroke tool icon](../../assets/piskel/icon-stroke.png) over rows 3, 8, 12 cols 37–45 to clear · **Pen** ![Pen tool icon: a pencil](../../assets/piskel/icon-pen.png) gaps in bark lines |
| 3 | Light stripe and tree rings | **#B07A45** (light brown) | **Stroke** ![Stroke tool icon](../../assets/piskel/icon-stroke.png) row 3, cols 3–44 · **Pen** ![Pen tool icon: a pencil](../../assets/piskel/icon-pen.png) rings: cols 40–45, rows 4–11, 2×2 centre dot |
| 4 | Knot ring | **#6B4220** (darker brown) | **Pen** ![Pen tool icon: a pencil](../../assets/piskel/icon-pen.png) knot ring |
| 5 | Cut end (the wood face) | **#DCB478** (pale wood) | **(fill)** Bucket inside the oval |

### 4A · New sprite, 48 × 16

1. Open a **new browser tab**, go to [piskelapp.com](https://www.piskelapp.com/) and click **Create Sprite**.
2. **Resize** ![Resize icon](../../assets/piskel/icon-resize.png) to **48** wide and **16** high (Maintain aspect ratio unticked). Close the panel.
3. **Optional: make the Log palette.** In the **Palettes** panel, click **+** ![New palette: a white plus](../../assets/piskel/icon-new-palette.png). In **Name**, type **Log**. Add the 5 colours from the table above, in order (first square **#4A2C12**): click a square, or the dashed **+** square for a new one, then paste or type its code in the box under the colour picker and press **Enter**. Click **Save** ![Save icon: a floppy disk](../../assets/piskel/icon-save.png). The panel shows **Log** with swatches 1 to 5. (The dropdown beside **+** ![New palette: a white plus](../../assets/piskel/icon-new-palette.png) switches between your palettes.)
4. Make sure the grid is showing (the quick **#** ![Grid on/off button: a yellow #](../../assets/piskel/icon-grid-toggle.png) button above the Preview) and zoom in.

### 4B · Outline and round ends

1. Pick **#4A2C12** (swatch 1), choose the **Rectangle tool** ![Rectangle tool icon: an empty square](../../assets/piskel/icon-rectangle.png), and drag from the top-left square to the bottom-right square.
2. Choose the **Eraser tool** ![Eraser tool icon: a tilted eraser](../../assets/piskel/icon-eraser.png). At the **top-left corner**, click 3 pixels to erase them: the corner pixel, the one to its right, and the one below it. The corner now has a small notch.
3. Choose the **Pen tool** ![Pen tool icon: a pencil](../../assets/piskel/icon-pen.png) and click the pixel **diagonally inside** the notch (row 1, column 1). The corner is now rounded.
4. Do the same at the other three corners. The pixels to add with the Pen are row 1 column 46, row 14 column 1, and row 14 column 46. Use the picture grid to check.

> **Why it works:** cutting the square corners off is the pixel-art way of drawing a curve. It makes the ends look round.

### 4C · Fill and bark lines

1. Pick **#8B5A2B** (swatch 2), choose the **Paint bucket** ![Paint bucket tool icon: a tipping paint can](../../assets/piskel/icon-bucket.png), and click inside the log. If the colour spills outside, a rounded corner has a gap: press **Ctrl+Z** and check that corner against the picture.
2. Pick **#B07A45** (swatch 3), choose the **Stroke tool** ![Stroke tool icon: a pen drawing a straight line](../../assets/piskel/icon-stroke.png), and drag along **row 3** from column 3 to column 44. This is the light shining on the top of the log.
3. Pick the outline colour **#4A2C12** (swatch 1) and drag two more lines, from column 3 to column 44: one on **row 8** and one on **row 12**. These are the dark bark lines.

> **Remember:** hold **Shift** and keep the mouse close to the row or column as you drag. If the line flips to a diagonal, move back before you let go.

### 4D · Cut end and knot

Show the sawn-off end of the log with its tree rings, and add a knot in the bark. Copy the pattern, or make up your own.

@figure img/log-grid.png?v=4 The detailed log pattern on a numbered 48 by 16 grid

@figure img/log-big.png?v=4 The finished detailed log, shown bigger

1. **Clear the way:** pick the bark colour **#8B5A2B** (swatch 2) and the **Stroke tool** ![Stroke tool icon: a pen drawing a straight line](../../assets/piskel/icon-stroke.png). Drag over **rows 3, 8 and 12** from column 37 to column 45. The right ends of the three lines disappear, so they won't cut through the wood face.
2. **Edge of the cut end:** pick **#4A2C12** (swatch 1) and, with the **Pen** ![Pen tool icon: a pencil](../../assets/piskel/icon-pen.png), draw the tall oval at the right end, as in the picture: column 38 from row 3 to row 12, column 46 from row 3 to row 12, row 1 and row 14 from column 40 to column 45, and one corner pixel at each of row 2 and row 13 (columns 39 and 46).
3. **Wood face:** pick **#DCB478** (swatch 5) and the **Paint bucket** ![Paint bucket tool icon: a tipping paint can](../../assets/piskel/icon-bucket.png), and click inside the oval. If the colour spills into the bark, there is a gap in the oval: press **Ctrl+Z** and close it.
4. **Rings:** pick the light stripe colour **#B07A45** (swatch 3) and, with the **Pen** ![Pen tool icon: a pencil](../../assets/piskel/icon-pen.png), draw a smaller ring inside the face (columns 40 to 45, rows 4 to 11) and a 2 × 2 dot in the very middle.
5. **Break the bark lines:** still with **#8B5A2B** (swatch 2), click a few single pixels on the dark lines (rows 8 and 12) to put small gaps in them. Real bark is not one long straight line.
6. **Knot:** pick **#6B4220** (swatch 4) and draw a small ring of 6 pixels around columns 19 to 22, rows 5 to 7, then fill its centre 2 pixels with **#4A2C12** (swatch 1).

> **Your own ideas:** moss on top, a mushroom growing out of the bark, a carved arrow. Keep it all inside the outline.

### 4E · Save and export

1. **Save** ![Save icon: a floppy disk](../../assets/piskel/icon-save.png) icon ![Save icon: a floppy disk](../../assets/piskel/icon-save.png) → Title **log** → **Save as.piskel**. You get **log.piskel**.
2. **Export** ![Export icon](../../assets/piskel/icon-export.png) icon ![Export icon: a framed picture of mountains and a sun](../../assets/piskel/icon-export.png) → **PNG** tab → **Download** under Spritesheet file export. You get **log.png**.

- [ ] The four corners of the log are rounded, not square
- [ ] There is one light stripe near the top and two dark bark lines lower down
- [ ] The right end shows a pale wood face with tree rings, and there is a knot in the bark
- [ ] log.piskel and log.png are in your Downloads folder

## Part 5 · Hand in

### 5A · Hand in

- Upload all six files to [**Google Classroom**](https://classroom.google.com/) (classroom.google.com): **ground.piskel**, **ground.png**, **block.piskel**, **block.png**, **log.piskel** and **log.png**.
- **Keep going another day:** go to [piskelapp.com](https://www.piskelapp.com/), click **Create Sprite**, click the **Import** icon (far right edge) and open one of your.piskel files.
- **Next:** in [**Construct 3**](https://editor.construct.net/) (editor.construct.net), drag a PNG from your Downloads folder straight onto the layout. Drop it in the middle of **Layout 1**. The platform appears at its real, small size. It becomes a sprite named after the file (for example **ground**), listed under **Object types** in the **Project Bar** (top-right panel). You can give it the **Solid** behaviour, so your character can stand on it. To build a game with them, follow [**Construct 3 Lesson 1: Jump and Fall with Outside Assets**](../../construct3/platformer-outside-assets/).

![Ground on the layout | The ground platform sitting on the white Construct 3 layout](../../assets/construct3/drop-ground-layout.png)

![Ground in Object types | Construct 3 Project Bar: Object types folder containing a sprite called ground](../../assets/construct3/drop-ground-object.png)

> **Extra, if you finish early:** make a fourth platform of your own design. Ideas: an ice block (light blue with white edges), a cloud (rounded on all sides), or a short bridge of planks. Keep the height at 16 pixels so it lines up with the others.

- [ ] All six files are uploaded to Google Classroom
