---
title: Crate and Ball
program: Piskel
foldintro: yes
blurb: Draw a wooden crate with the Rectangle tool and a small red ball for a physics game where you knock down a tower. About half a class.
---
Two quick sprites for the physics game: a 16 × 16 wooden crate built mostly with the **Rectangle** ![Rectangle tool icon](../../assets/piskel/icon-rectangle.png) tool, and an 8 × 8 red ball with a shine. These steps are for Piskel in the browser ([piskelapp.com](https://www.piskelapp.com/)).

@figure img/crate-big.png The finished crate, shown 6 times bigger.

### About this lesson

- **Learning objective:** We are learning to draw neat boxes quickly with the Rectangle tool.
- **Prior knowledge:** [Piskel Lesson 11: Bird and Pipe](../lesson-11-bird-pipe/) (fill then Stroke details, export). From [Piskel Lesson 0: Three Platforms](../lesson-00-three-platforms/): the **Rectangle** ![Rectangle tool icon](../../assets/piskel/icon-rectangle.png) tool.
- **File you need:** none. You start with a new sprite.
- **Time:** about half a class period.

### Success criteria

- I can set up a 16 × 16 canvas with a pink grid.
- I can draw a crate with two Rectangle outlines and two plank lines.
- I can save and export the crate.
- I can draw an 8 × 8 ball, save it and export it.

### Key vocabulary

| Word | Meaning |
| --- | --- |
| **Inner box** | The second, darker square inside the crate's edge that makes it look strong. |
| **Plank** | One board of the crate, shown by a line across. |

### Colour key

| Colour | Meaning |
| --- | --- |
| Green | Safe to change. Only changes how it looks. |
| Amber | Changes the size. Use the value given. |
| Red | Breaks the game in Construct 3 if it's wrong. |

The **8 × 8 ball** (Part 4) is amber. Nothing in this lesson is red.

### Where things are

Same places as in [Piskel Lesson 3](../lesson-03-spinning-coin/): tools far left (the **Rectangle** ![Rectangle tool icon](../../assets/piskel/icon-rectangle.png) is with the others), **Pen size** above them, **Preview** top-right, **Resize** ![Resize icon](../../assets/piskel/icon-resize.png), **Settings** ![Settings icon: a gear](../../assets/piskel/icon-settings.png), **Save** ![Save icon: a floppy disk](../../assets/piskel/icon-save.png) and **Export** ![Export icon](../../assets/piskel/icon-export.png) icons down the far right edge, yellow **mouse position** bottom-right. Row and column numbers **count from 0**.

```brief
Part 1 · Set up Piskel
1 · Canvas | Create Sprite · Resize 16 × 16 | Plain grey background · pink grid
Part 2 · Draw the crate
2A · Wood | Bucket #C88A48 on the empty canvas
2B · Boxes | Rectangle, pen size 1 | #4A2C12 from (0,0) to (15,15) · #8B5A2B from (2,2) to (13,13)
2C · Planks | Stroke + Shift #8B5A2B | rows 5 and 10, cols 3–12
Part 3 · Save and export the crate
3 · Crate | crate.piskel · crate.png (16 × 16)
Part 4 · The ball
4 · Ball | New sprite · Resize 8 × 8 | Pen #1E1E28 outline · Bucket #E8283C · Pen #FFFFFF (2, 2) | ball.piskel · ball.png
Extra · Finished early? (optional)
Heavy crate | Crate copy: Bucket #8A8A96 wood · metal-crate.png
```

## Part 1 · Set up Piskel

1. Go to [piskelapp.com](https://www.piskelapp.com/) and click **Create Sprite**.
2. **Resize** ![Resize icon](../../assets/piskel/icon-resize.png): **16** and **16**, click **Resize** ![Resize icon](../../assets/piskel/icon-resize.png), close the panel.
3. **Settings** ![Settings icon: a gear](../../assets/piskel/icon-settings.png): **Misc** → third **Background** square; **Grid** → **Enable grid**, thinnest, every pixel, **Pink**. Close the panel.

- [ ] A 16 × 16 canvas with pink grid lines on a plain grey background

## Part 2 · Draw the crate

@figure img/crate-grid.png Crate · 16 × 16 · counts from 0, like Piskel

| Part of the crate | Swatch | Colour code | Quick notes |
| --- | --- | --- | --- |
| Wood | 1 | **#C88A48** | **(fill)** Bucket, the empty canvas |
| Outline | 2 | **#4A2C12** | **Rectangle** ![Rectangle tool icon](../../assets/piskel/icon-rectangle.png), (0, 0) to (15, 15) |
| Inner box and planks | 3 | **#8B5A2B** | **Rectangle** ![Rectangle tool icon](../../assets/piskel/icon-rectangle.png), (2, 2) to (13, 13) · **Stroke** ![Stroke tool icon](../../assets/piskel/icon-stroke.png) rows 5 and 10, cols 3–12 |

> **Optional palette:** make a **Crate** palette with these 3 codes the way you did in [Piskel Lesson 0, 1C](../lesson-00-three-platforms/).

### 2A · Wood

1. **Paint bucket** ![Paint bucket icon](../../assets/piskel/icon-bucket.png), **#C88A48**: click the empty canvas. It all turns light brown.

### 2B · Two boxes

1. Check **Pen size** (above the tools) is the smallest square, 1 pixel. The Rectangle tool uses it too.
2. Choose the **Rectangle tool** ![Rectangle tool icon](../../assets/piskel/icon-rectangle.png), colour **#4A2C12**. Drag from the top-left pixel **(0, 0)** to the bottom-right pixel **(15, 15)**. Let go. A dark outline runs round the edge of the canvas.
3. Colour **#8B5A2B**: drag from **(2, 2)** to **(13, 13)**. A second, smaller box appears two pixels inside the first, with a strip of light wood between them.

### 2C · Planks

1. **Stroke tool** ![Stroke tool icon](../../assets/piskel/icon-stroke.png) + Shift, **#8B5A2B**: draw **row 5** from column 3 to column 12, then **row 10** from column 3 to column 12. The inside is split into three planks.

- [ ] The crate matches the picture: dark outline, light border, brown inner box, two plank lines
- [ ] The Rectangle outlines are 1 pixel thick

## Part 3 · Save and export the crate

1. **Save** ![Save icon: a floppy disk](../../assets/piskel/icon-save.png): Title **crate**, **Save as .piskel**.
2. **Export** ![Export icon](../../assets/piskel/icon-export.png) → **PNG**: **Columns 1**, **Rows 1**, **Download**. Rename it **crate.png** (16 × 16).

- [ ] crate.png is in Downloads (16 × 16)

## Part 4 · The ball

@figure img/ball-grid.png Ball · 8 × 8 · counts from 0, like Piskel

| Part of the ball | Swatch | Colour code | Quick notes |
| --- | --- | --- | --- |
| Outline | 1 | **#1E1E28** | **Pen** ![Pen tool icon: a pencil](../../assets/piskel/icon-pen.png), copy the grid |
| Red | 2 | **#E8283C** | **(fill)** Bucket, inside |
| Shine | 3 | **#FFFFFF** | **Pen** ![Pen tool icon: a pencil](../../assets/piskel/icon-pen.png), (2, 2) |

1. Go to [piskelapp.com](https://www.piskelapp.com/) again (click the link) and click **Create Sprite**. If the browser asks **Leave site?**, click **Leave**. **Resize** ![Resize icon](../../assets/piskel/icon-resize.png) to **8 × 8**. Zoom in until it fills the middle.
2. **Pen** ![Pen tool icon: a pencil](../../assets/piskel/icon-pen.png), **#1E1E28**: copy the round outline. Rows 0 and 7 are columns 2 to 5; columns 0 and 7 are rows 2 to 5; the corners step in at (1, 1), (6, 1), (1, 6) and (6, 6).
3. **Paint bucket** ![Paint bucket icon](../../assets/piskel/icon-bucket.png), **#E8283C**: click inside. **Pen** ![Pen tool icon: a pencil](../../assets/piskel/icon-pen.png), **#FFFFFF**: click **(2, 2)** for the shine.
4. **Save** ![Save icon: a floppy disk](../../assets/piskel/icon-save.png): Title **ball**, **Save as .piskel**. **Export** ![Export icon](../../assets/piskel/icon-export.png) → **PNG** → **Download**. Rename it **ball.png** (8 × 8).
5. **Hand in:** upload **crate.piskel**, **crate.png**, **ball.piskel** and **ball.png** to [Google Classroom](https://classroom.google.com/) (classroom.google.com).
6. **Next:** [Construct 3 Lesson 22: Knock Down the Tower](../../construct3/physics-tower/) in [Construct 3](https://editor.construct.net/) (editor.construct.net).

@figure img/ball-big.png The finished ball, shown 6 times bigger.

- [ ] ball.png is a red ball with a white shine (8 × 8)
- [ ] All four files are uploaded to Google Classroom

## Extra · Finished early?

Optional. A metal crate, for a heavier block. Do it right after Part 3, while the crate is open.

1. **Paint bucket** ![Paint bucket icon](../../assets/piskel/icon-bucket.png), **#8A8A96**: click the light wood strip between the boxes, then each of the three planks (4 clicks). The wood turns steel grey.
2. **Export** ![Export icon](../../assets/piskel/icon-export.png) and name it **metal-crate.png**. (Ctrl+Z four times brings the wood back.)

## Troubleshooting

| Problem | Fix |
| --- | --- |
| The Rectangle lines are thick | **Pen size** is bigger than 1. Pick the smallest square (2B). |
| The box is one pixel off | Check the yellow counter shows 0:0 where you start and 15:15 where you let go. |
| The ball's red fills everything | A gap in the round outline, often at a corner step. Ctrl+Z and close it. |
| ball.png is 16 × 16 | Resize to 8 × 8 before drawing (Part 4). |
