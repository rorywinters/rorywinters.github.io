---
title: Bird and Pipe
program: Piskel
foldintro: yes
blurb: Draw a round yellow bird facing right with its wing up, copy it and move the wing down so it flaps, then a striped green pipe piece that can be stretched tall. About one class period.
---
You draw a chubby bird seen from the side, facing right, then make the flap by copying the frame and re-colouring four short lines. Then a 16 × 16 green pipe made only of up-and-down stripes, so Construct 3 can stretch it as tall as you like without it looking stretched. These steps are for Piskel in the browser ([piskelapp.com](https://www.piskelapp.com/)).

@figure img/bird.gif What you'll make: the bird flapping between its 2 frames.

### About this lesson

- **Learning objective:** We are learning to animate by re-colouring part of a copied frame, and to draw a picture that stretches cleanly.
- **Prior knowledge:** [Piskel Lesson 10: Space Rock and Spark](../lesson-10-rock-spark/) (outline from a grid, fill, Pen details). From [Piskel Lesson 8](../lesson-08-ghost/#part3): changing a duplicated frame.
- **File you need:** none. You start with a new sprite.
- **Time:** about one class period.

### Success criteria

- I can set up a 16 × 16 canvas with a pink grid.
- I can draw a bird that clearly faces right, with its wing up.
- I can duplicate the frame and move the wing down with 4 strokes.
- I can save the bird and export a 2-frame sheet.
- I can draw a striped pipe piece and export it.

### Key vocabulary

| Word | Meaning |
| --- | --- |
| **Flap cycle** | The wing going up and down, over and over. Two frames are enough for a cartoon flap. |
| **Stretch** | Making a sprite taller or wider in the game. A picture made of straight up-and-down stripes looks the same when stretched tall. |

### Colour key

| Colour | Meaning |
| --- | --- |
| Green | Safe to change. Only changes how it looks. |
| Amber | Changes the frames. Use the value given. |
| Red | Breaks the game in Construct 3 if it's wrong. |

The **wing rows** (Parts 2 and 3) are amber. The bird **facing right** and the pipe's stripes being **straight up and down** are red: the game flies right, and a pipe with any sideways detail would look smeared when stretched.

### Where things are

Same places as in [Piskel Lesson 3](../lesson-03-spinning-coin/): tools far left, **Frames** column left of the canvas (hover for **Duplicate** ![Duplicate icon](../../assets/piskel/icon-duplicate.png)), **Preview** top-right, **Resize** ![Resize icon](../../assets/piskel/icon-resize.png), **Settings** ![Settings icon: a gear](../../assets/piskel/icon-settings.png), **Save** ![Save icon: a floppy disk](../../assets/piskel/icon-save.png) and **Export** ![Export icon](../../assets/piskel/icon-export.png) icons down the far right edge, yellow **mouse position** bottom-right. Row and column numbers **count from 0**.

```brief
Part 1 · Set up Piskel
1 · Canvas | Create Sprite · Resize 16 × 16 | Plain grey background · pink grid
Part 2 · Frame 1: wing up
2A · Outline | Pen #1E1E28 | outline grid rows 3–13 · beak to col 15 · pupil col 10
2B · Fill and details | Bucket #F5C518 | Pen #FFFFFF eye 7 pixels · Stroke #F07828 row 9 cols 11–14 | Stroke #FFF0A0 wing row 6 cols 2–5 · row 7 cols 3–5
Part 3 · Frame 2: wing down
3 · Flap | Duplicate frame 1 · select frame 2 | Stroke #F5C518 rows 6 (2–5) & 7 (3–5) · Stroke #FFF0A0 rows 9 (3–5) & 10 (2–5) | Preview 6 FPS
Part 4 · Save and export the bird
4 · Bird | bird.piskel | Export PNG: Columns 2 · Rows 1 · 32 × 16
Part 5 · The pipe
5 · Pipe | New sprite 16 × 16 · Bucket #3CB43C | Stroke + Shift down: #1E3A1E cols 0, 15 · #8CE68C cols 2, 3 · #1F7A1F cols 12, 13 | pipe.piskel · pipe.png
Extra · Finished early? (optional)
Blink | Bird frame 2: Pen #F5C518 on (9,6) (11,6) (9,7) (11,7)
```

## Part 1 · Set up Piskel

1. Go to [piskelapp.com](https://www.piskelapp.com/) and click **Create Sprite**.
2. **Resize** ![Resize icon](../../assets/piskel/icon-resize.png): **16** and **16**, click **Resize** ![Resize icon](../../assets/piskel/icon-resize.png), close the panel.
3. **Settings** ![Settings icon: a gear](../../assets/piskel/icon-settings.png): **Misc** → third **Background** square; **Grid** → **Enable grid**, thinnest, every pixel, **Pink**. Close the panel.

- [ ] A 16 × 16 canvas with pink grid lines on a plain grey background

## Part 2 · Frame 1: wing up

| Part of the bird | Swatch | Colour code | Quick notes |
| --- | --- | --- | --- |
| Outline and pupil | 1 | **#1E1E28** | **Pen** ![Pen tool icon: a pencil](../../assets/piskel/icon-pen.png), copy the outline grid |
| Body | 2 | **#F5C518** | **(fill)** Bucket, inside (fills the eye area too) |
| Eye white | 3 | **#FFFFFF** | **Pen** ![Pen tool icon: a pencil](../../assets/piskel/icon-pen.png), 7 pixels |
| Beak | 4 | **#F07828** | **Stroke** ![Stroke tool icon](../../assets/piskel/icon-stroke.png) + Shift, row 9, cols 11–14 |
| Wing | 5 | **#FFF0A0** | **Stroke** ![Stroke tool icon](../../assets/piskel/icon-stroke.png) + Shift, frame 1: row 6 cols 2–5, row 7 cols 3–5 |

> **Optional palette:** make a **Bird** palette with these 5 codes the way you did in [Piskel Lesson 0, 1C](../lesson-00-three-platforms/).

> **Faces one way on purpose:** the eye and beak are on the right, the wing on the left. The bird flies to the right in the game.

### 2A · Outline

@figure img/bird-outline-1.png Bird · frame 1 · outline only · 16 × 16 · counts from 0, like Piskel

1. **Pen** ![Pen tool icon: a pencil](../../assets/piskel/icon-pen.png), size 1, **#1E1E28**.
2. Copy the outline: a round body from **row 3** to **row 13**, a beak sticking out to **column 15** on rows 8 to 10, and the dark **pupil** on **column 10**, rows 6 and 7.

### 2B · Fill and details

@figure img/bird-grid-1.png Bird · frame 1 · 16 × 16 · counts from 0, like Piskel

| Detail | Colour | Pixels |
| --- | --- | --- |
| Eye white | **#FFFFFF** | (9, 5) · (10, 5) · (11, 5) · (9, 6) · (11, 6) · (9, 7) · (11, 7) |
| Beak | **#F07828** | row 9, columns 11 to 14 |
| Wing (up) | **#FFF0A0** | row 6, columns 2 to 5 · row 7, columns 3 to 5 |

1. **Paint bucket** ![Paint bucket icon](../../assets/piskel/icon-bucket.png), **#F5C518**: click inside the body (for example **5, 9**). The bird turns yellow, including round the pupil. The beak stays empty: it has its own outline.
2. **Pen** ![Pen tool icon: a pencil](../../assets/piskel/icon-pen.png), **#FFFFFF**: click the 7 eye pixels. A white eye surrounds the dark pupil.
3. **Stroke tool** ![Stroke tool icon](../../assets/piskel/icon-stroke.png) + Shift, **#F07828**: **row 9** from column 11 to column 14. An orange beak.
4. **Stroke** ![Stroke tool icon](../../assets/piskel/icon-stroke.png) + Shift, **#FFF0A0**: **row 6** from column 2 to column 5, then **row 7** from column 3 to column 5. A pale wing sits up on the bird's back.

- [ ] Frame 1 matches the picture
- [ ] Eye and beak on the right, wing up on the left

## Part 3 · Frame 2: wing down

@figure img/bird-grid-2.png Bird · frame 2 · 16 × 16 · counts from 0, like Piskel

| Stroke + Shift | Colour | Row | Columns |
| --- | --- | --- | --- |
| Remove the up wing | **#F5C518** | 6 | 2 to 5 |
| | **#F5C518** | 7 | 3 to 5 |
| Draw the down wing | **#FFF0A0** | 9 | 3 to 5 |
| | **#FFF0A0** | 10 | 2 to 5 |

1. Hold the mouse over **frame 1** and click **Duplicate** ![Duplicate icon](../../assets/piskel/icon-duplicate.png). Click **frame 2** (yellow outline).
2. **Stroke** ![Stroke tool icon](../../assets/piskel/icon-stroke.png) + Shift, **#F5C518**: draw over row 6 (columns 2–5) and row 7 (columns 3–5). The up wing disappears into the body.
3. **Stroke** ![Stroke tool icon](../../assets/piskel/icon-stroke.png) + Shift, **#FFF0A0**: draw row 9 (columns 3–5) and row 10 (columns 2–5). The wing is now down.
4. Set the **Preview** speed (top-right) to about **6 FPS**. The bird flaps.

- [ ] Frame 2 matches the picture, wing down on rows 9 and 10
- [ ] The Preview shows the bird flapping

## Part 4 · Save and export the bird

1. **Save** ![Save icon: a floppy disk](../../assets/piskel/icon-save.png): Title **bird**, **Save as .piskel**.
2. **Export** ![Export icon](../../assets/piskel/icon-export.png) → **PNG**: **Columns 2**, **Rows 1**, **Download** under **Spritesheet file export**. Rename it **bird.png** (32 × 16).

@figure img/bird-big.png The finished bird sheet, shown 6 times bigger.

- [ ] bird.png shows 2 birds (32 × 16)

## Part 5 · The pipe

@figure img/pipe-grid.png Pipe · 16 × 16 · counts from 0, like Piskel

| Part of the pipe | Swatch | Colour code | Quick notes |
| --- | --- | --- | --- |
| Pipe | 1 | **#3CB43C** | **(fill)** Bucket, the empty canvas |
| Edges | 2 | **#1E3A1E** | **Stroke** ![Stroke tool icon](../../assets/piskel/icon-stroke.png) + Shift down, cols 0 and 15, rows 0–15 |
| Shine | 3 | **#8CE68C** | **Stroke** ![Stroke tool icon](../../assets/piskel/icon-stroke.png) + Shift down, cols 2 and 3 |
| Shadow | 4 | **#1F7A1F** | **Stroke** ![Stroke tool icon](../../assets/piskel/icon-stroke.png) + Shift down, cols 12 and 13 |

1. Go to [piskelapp.com](https://www.piskelapp.com/) again (click the link) and click **Create Sprite**. If the browser asks **Leave site?**, click **Leave**. **Resize** ![Resize icon](../../assets/piskel/icon-resize.png) to **16 × 16**.
2. **Paint bucket** ![Paint bucket icon](../../assets/piskel/icon-bucket.png), **#3CB43C**: click the empty canvas. It all turns green.
3. **Stroke** ![Stroke tool icon](../../assets/piskel/icon-stroke.png) + Shift, **#1E3A1E**: draw **column 0** from row 0 to row 15, then **column 15** the same.
4. **Stroke** ![Stroke tool icon](../../assets/piskel/icon-stroke.png) + Shift, **#8CE68C**: **columns 2 and 3**, top to bottom. **Stroke** ![Stroke tool icon](../../assets/piskel/icon-stroke.png) + Shift, **#1F7A1F**: **columns 12 and 13**, top to bottom. The pipe looks round: light on the left, shadow on the right.
5. **Save** ![Save icon: a floppy disk](../../assets/piskel/icon-save.png): Title **pipe**, **Save as .piskel**. **Export** ![Export icon](../../assets/piskel/icon-export.png) → **PNG** → **Download**. Rename it **pipe.png** (16 × 16).
6. **Hand in:** upload **bird.piskel**, **bird.png**, **pipe.piskel** and **pipe.png** to [Google Classroom](https://classroom.google.com/) (classroom.google.com).
7. **Next:** [Construct 3 Lesson 21: Tap to Fly](../../construct3/tap-to-fly/) in [Construct 3](https://editor.construct.net/) (editor.construct.net).

- [ ] Every row of the pipe is the same: edge, green, shine, green, shadow, green, edge
- [ ] pipe.png is in Downloads
- [ ] All four files are uploaded to Google Classroom

## Extra · Finished early?

Optional. A blink on the downstroke. Do it before Part 4 (or export again after).

1. Click **frame 2**. **Pen** ![Pen tool icon: a pencil](../../assets/piskel/icon-pen.png), **#F5C518**: click (9, 6), (11, 6), (9, 7) and (11, 7). The eye half closes.
2. Preview: the bird blinks every time its wing goes down.

## Troubleshooting

| Problem | Fix |
| --- | --- |
| Yellow fills the whole canvas | A gap in the outline. Ctrl+Z and close it (2A). |
| The beak turned yellow | The beak's outline has a gap into the body. Check row 8 and row 10, columns 11 to 14. |
| Frame 2 has two wings | The up wing wasn't painted over with **#F5C518** (Part 3, step 2). |
| Both frames have the wing down | The changes went on frame 1. Ctrl+Z, click frame 2 and redo Part 3. |
| The pipe has a sideways line | A stroke drifted off its column. Keep Shift held (Part 5). |
