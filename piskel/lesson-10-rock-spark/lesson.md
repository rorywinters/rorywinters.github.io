---
title: Space Rock and Spark
program: Piskel
foldintro: yes
blurb: Draw a lumpy 16 × 16 space rock with a light edge and dark craters, then a tiny 4 × 4 spark for explosions. Two PNGs for the Construct 3 space shooter. About half a class.
---
You draw a space rock that isn't perfectly round, so it looks like real rock, with light on its top-left edge and dark craters. Then a tiny glowing spark that Construct 3 will scatter when a rock breaks. These steps are for Piskel in the browser ([piskelapp.com](https://www.piskelapp.com/)).

@figure img/rock-big.png The finished rock, shown 6 times bigger.

### About this lesson

- **Learning objective:** We are learning to show light and shadow on a lumpy shape with a few pixels.
- **Prior knowledge:** [Piskel Lesson 9: Spaceship and Laser](../lesson-09-spaceship-laser/) (fill first, details on top; a canvas that isn't 16 × 16)
- **File you need:** none. You start with a new sprite.
- **Time:** about half a class period.

### Success criteria

- I can set up a 16 × 16 canvas with a pink grid.
- I can draw a lumpy rock with a light edge and dark craters.
- I can save and export the rock.
- I can make a 4 × 4 spark, save it and export it.

### Key vocabulary

| Word | Meaning |
| --- | --- |
| **Highlight** | Lighter pixels on the side the light comes from (top-left here). |
| **Crater** | A dent in the rock, drawn with darker pixels. |

### Colour key

| Colour | Meaning |
| --- | --- |
| Green | Safe to change. Only changes how it looks. |
| Amber | Changes the size. Use the value given. |
| Red | Breaks the game in Construct 3 if it's wrong. |

The **4 × 4 spark** (Part 4) is amber. Nothing in this lesson is red.

### Where things are

Same places as in [Piskel Lesson 3](../lesson-03-spinning-coin/): tools far left, **Preview** top-right, **Resize** ![Resize icon](../../assets/piskel/icon-resize.png), **Settings** ![Settings icon: a gear](../../assets/piskel/icon-settings.png), **Save** ![Save icon: a floppy disk](../../assets/piskel/icon-save.png) and **Export** ![Export icon](../../assets/piskel/icon-export.png) icons down the far right edge, yellow **mouse position** bottom-right. Row and column numbers **count from 0**.

```brief
Part 1 · Set up Piskel
1 · Canvas | Create Sprite · Resize 16 × 16 | Plain grey background · pink grid
Part 2 · Draw the rock
2A · Outline | Pen #3A2E28 | outline grid rows 1–14 (lumpy, not round)
2B · Fill and shading | Bucket #8A7A6A | Pen #C8BCA8 6 edge pixels · Pen #5A4C44 14 crater pixels
Part 3 · Save and export the rock
3 · Rock | rock.piskel · rock.png (16 × 16)
Part 4 · The spark
4 · Spark | New sprite · Resize 4 × 4 | Pen #F0B428 8 edge pixels · Pen #FFFFFF middle 4 | spark.piskel · spark.png
Extra · Finished early? (optional)
Second rock | Rock frame 2: Transform → Flip horizontally · rock-2.png
```

## Part 1 · Set up Piskel

1. Go to [piskelapp.com](https://www.piskelapp.com/) and click **Create Sprite**.
2. **Resize** ![Resize icon](../../assets/piskel/icon-resize.png): **16** and **16**, click **Resize** ![Resize icon](../../assets/piskel/icon-resize.png), close the panel.
3. **Settings** ![Settings icon: a gear](../../assets/piskel/icon-settings.png): **Misc** → third **Background** square; **Grid** → **Enable grid**, thinnest, every pixel, **Pink**. Close the panel.

- [ ] A 16 × 16 canvas with pink grid lines on a plain grey background

## Part 2 · Draw the rock

| Part of the rock | Swatch | Colour code | Quick notes |
| --- | --- | --- | --- |
| Outline | 1 | **#3A2E28** | **Pen** ![Pen tool icon: a pencil](../../assets/piskel/icon-pen.png), copy the outline grid |
| Rock | 2 | **#8A7A6A** | **(fill)** Bucket, inside |
| Light edge | 3 | **#C8BCA8** | **Pen** ![Pen tool icon: a pencil](../../assets/piskel/icon-pen.png), 6 pixels, top-left |
| Craters | 4 | **#5A4C44** | **Pen** ![Pen tool icon: a pencil](../../assets/piskel/icon-pen.png), 14 pixels, three craters |

> **Optional palette:** make a **Rock** palette with these 4 codes the way you did in [Piskel Lesson 0, 1C](../lesson-00-three-platforms/).

> **Lumpy on purpose:** the rock is not a mirror image. Its sides bulge in different places, so it looks like real rock. Copy the grid exactly rather than looking for pairs.

### 2A · Outline

@figure img/rock-outline.png Rock · outline only · 16 × 16 · counts from 0, like Piskel

1. **Pen** ![Pen tool icon: a pencil](../../assets/piskel/icon-pen.png), size 1, **#3A2E28**.
2. Copy the outline: the top on **row 1** (columns 5 to 9), the widest part on **rows 6 to 8** (columns 1 to 14), and a small bump at the bottom on **row 14** (columns 7 to 9).

### 2B · Fill and shading

@figure img/rock-grid.png Rock · 16 × 16 · counts from 0, like Piskel

| Detail | Colour | Pixels (column, row) |
| --- | --- | --- |
| Light edge | **#C8BCA8** | 5, 2 · 6, 2 · 3, 3 · 4, 3 · 3, 4 · 2, 5 |
| Big crater | **#5A4C44** | 6, 4 · 7, 4 · 5, 5 · 6, 5 · 7, 5 · 6, 6 |
| Right crater | **#5A4C44** | 10, 7 · 11, 7 · 10, 8 · 11, 8 |
| Low crater | **#5A4C44** | 5, 10 · 6, 10 · 5, 11 · 6, 11 |

1. **Paint bucket** ![Paint bucket icon](../../assets/piskel/icon-bucket.png), **#8A7A6A**: click inside (for example **8, 8**). The rock turns grey-brown.
2. **Pen** ![Pen tool icon: a pencil](../../assets/piskel/icon-pen.png), **#C8BCA8**: click the 6 light edge pixels. A pale rim appears just inside the top-left outline, where the light hits.
3. **Pen** ![Pen tool icon: a pencil](../../assets/piskel/icon-pen.png), **#5A4C44**: click the 14 crater pixels. Three dark dents appear.

- [ ] The rock matches the picture
- [ ] The light edge is on the top-left and there are three craters

## Part 3 · Save and export the rock

1. **Save** ![Save icon: a floppy disk](../../assets/piskel/icon-save.png): Title **rock**, **Save as .piskel**.
2. **Export** ![Export icon](../../assets/piskel/icon-export.png) → **PNG**: **Columns 1**, **Rows 1**, **Download**. Rename it **rock.png** (16 × 16).

- [ ] rock.png is in Downloads (16 × 16)

## Part 4 · The spark

@figure img/spark-grid.png Spark · 4 × 4 · counts from 0, like Piskel

| Part of the spark | Swatch | Colour code | Pixels (column, row) |
| --- | --- | --- | --- |
| Glow | 1 | **#F0B428** | 1, 0 · 2, 0 · 0, 1 · 3, 1 · 0, 2 · 3, 2 · 1, 3 · 2, 3 |
| Hot centre | 2 | **#FFFFFF** | 1, 1 · 2, 1 · 1, 2 · 2, 2 |

1. Go to [piskelapp.com](https://www.piskelapp.com/) again (click the link) and click **Create Sprite**. If the browser asks **Leave site?**, click **Leave**.
2. **Resize** ![Resize icon](../../assets/piskel/icon-resize.png): **4** and **4** (it's square, so Maintain aspect ratio can stay on), **Resize** ![Resize icon](../../assets/piskel/icon-resize.png). Zoom in until it fills the middle.
3. **Pen** ![Pen tool icon: a pencil](../../assets/piskel/icon-pen.png), **#F0B428**: click the 8 glow pixels. **Pen** ![Pen tool icon: a pencil](../../assets/piskel/icon-pen.png), **#FFFFFF**: click the 4 centre pixels. The four corners stay empty, so it looks round.
4. **Save** ![Save icon: a floppy disk](../../assets/piskel/icon-save.png): Title **spark**, **Save as .piskel**. **Export** ![Export icon](../../assets/piskel/icon-export.png) → **PNG** → **Download**. Rename it **spark.png** (4 × 4).
5. **Hand in:** upload **rock.piskel**, **rock.png**, **spark.piskel** and **spark.png** to [Google Classroom](https://classroom.google.com/) (classroom.google.com).
6. **Next:** the rock falls in [Construct 3 Lesson 18: Falling Rocks](../../construct3/falling-rocks/) and the spark explodes in [Lesson 19: Explosions](../../construct3/explosions/), in [Construct 3](https://editor.construct.net/) (editor.construct.net).

- [ ] spark.png is 4 × 4 with empty corners
- [ ] All four files are uploaded to Google Classroom

## Extra · Finished early?

Optional. A second rock shape for variety, made in seconds. Do it right after Part 3.

1. Hold the mouse over the rock's frame and click **Duplicate** ![Duplicate icon](../../assets/piskel/icon-duplicate.png). Click **frame 2**.
2. In the **Transform** panel, click **Flip horizontally** ![Flip horizontally: a triangle and its mirror image](../../assets/piskel/icon-flip-horizontally.png) (no keys held). Frame 2's bumps and craters are now on the other side (the light edge too; that's fine in space).
3. **Export** ![Export icon](../../assets/piskel/icon-export.png) with **Columns 2** and name it **rock-2.png**.

## Troubleshooting

| Problem | Fix |
| --- | --- |
| The rock colour fills the whole canvas | A gap in the outline. Ctrl+Z and close it (2A). |
| The light edge is hard to see | Check the code is **#C8BCA8**, the palest colour (2B). |
| The spark is blurry in the file preview | It's only 4 × 4, so pictures viewers smooth it. Construct 3 keeps it sharp with Sampling Nearest. |
| The spark canvas isn't square | Resize to 4 × 4 (Part 4). |
