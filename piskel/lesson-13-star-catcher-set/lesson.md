---
title: Star Catcher Set
program: Piskel
foldintro: yes
blurb: Draw the three pictures for the Star Catcher capstone game: a wide woven basket, a gold star to catch and a round bomb to dodge. About one class period.
---
Three small sprites for your final game: a 32 × 16 basket with a woven pattern, a 16 × 16 gold star and a 16 × 16 bomb with a lit fuse. Each is its own canvas and its own PNG. These steps are for Piskel in the browser ([piskelapp.com](https://www.piskelapp.com/)).

@figure img/basket-big.png The basket, shown 6 times bigger.

### About this lesson

- **Learning objective:** We are learning to draw a matching set of game pictures, using every Piskel skill so far.
- **Prior knowledge:** [Piskel Lesson 12: Crate and Ball](../lesson-12-crate-ball/) (Rectangle, fill then details). From [Piskel Lesson 9](../lesson-09-spaceship-laser/#part4): a canvas that isn't square.
- **File you need:** none. You start with new sprites.
- **Time:** about one class period.

### Success criteria

- I can set up a 32 × 16 canvas with a pink grid.
- I can draw a basket with a rim and a woven pattern, and export it.
- I can draw a star from its outline and export it.
- I can draw a bomb with a shine, fuse and spark, and export it.
- I can save all three and hand them in.

### Key vocabulary

| Word | Meaning |
| --- | --- |
| **Asset set** | A group of pictures drawn to go together in one game: same outline style, same size of pixels. |
| **Readable** | Easy to recognise at a glance, even small and moving fast. The star and bomb must look nothing alike. |

### Colour key

| Colour | Meaning |
| --- | --- |
| Green | Safe to change. Only changes how it looks. |
| Amber | Changes the size. Use the value given. |
| Red | Breaks the game in Construct 3 if it's wrong. |

The **32 × 16 basket** (Part 1) is amber. Nothing in this lesson is red.

### Where things are

Same places as in [Piskel Lesson 3](../lesson-03-spinning-coin/): tools far left, **Preview** top-right, **Resize** ![Resize icon](../../assets/piskel/icon-resize.png), **Settings** ![Settings icon: a gear](../../assets/piskel/icon-settings.png), **Save** ![Save icon: a floppy disk](../../assets/piskel/icon-save.png) and **Export** ![Export icon](../../assets/piskel/icon-export.png) icons down the far right edge, yellow **mouse position** bottom-right. Row and column numbers **count from 0**.

```brief
Part 1 · Set up Piskel
1 · Canvas | Create Sprite · Resize 32 × 16 (aspect ratio off) | Plain grey background · pink grid
Part 2 · The basket
2A · Outline and fill | Pen #4A2C12 outline | Bucket #C88A48: rim (15, 4) · body (15, 8)
2B · Weave | Stroke + Shift #8B5A2B | cols 7, 12, 19, 24 rows 6–14 · row 10 cols 5–26 | basket.piskel · basket.png
Part 3 · The star
3 · Star | New sprite 16 × 16 · Pen #7A4A0A outline · Bucket #F5C518 | star.piskel · star.png
Part 4 · The bomb
4 · Bomb | New sprite 16 × 16 · Pen #1E1E28 outline · Bucket #50506A | Stroke #A0A0BE col 4 rows 7–10 · Pen #C88A48 (10,1) (9,2) · Pen #F0B428 (11,0) (11,1) (12,1) | bomb.piskel · bomb.png
Part 5 · Hand in
5 · Six files | Google Classroom | .piskel + .png for each
Extra · Finished early? (optional)
Star shine | In Part 3 before saving · Pen #FFF6B0 (7,4) (7,5) (6,7)
```

## Part 1 · Set up Piskel

| Resize | Value |
| --- | --- |
| Maintain aspect ratio | off (unticked) |
| Width × Height | 32 × 16 |

1. Go to [piskelapp.com](https://www.piskelapp.com/) and click **Create Sprite**.
2. **Resize** ![Resize icon](../../assets/piskel/icon-resize.png): untick **Maintain aspect ratio**, type **32** and **16**, click **Resize** ![Resize icon](../../assets/piskel/icon-resize.png). The canvas is twice as wide as it is tall. Close the panel.
3. **Settings** ![Settings icon: a gear](../../assets/piskel/icon-settings.png): **Misc** → third **Background** square; **Grid** → **Enable grid**, thinnest, every pixel, **Pink**. Close the panel.

- [ ] A 32 × 16 canvas with pink grid lines on a plain grey background

## Part 2 · The basket

| Part of the basket | Swatch | Colour code | Quick notes |
| --- | --- | --- | --- |
| Outline | 1 | **#4A2C12** | **Pen** ![Pen tool icon: a pencil](../../assets/piskel/icon-pen.png), copy the outline grid |
| Wicker | 2 | **#C88A48** | **(fill)** Bucket, rim then body (2 clicks) |
| Weave | 3 | **#8B5A2B** | **Stroke** ![Stroke tool icon](../../assets/piskel/icon-stroke.png) + Shift, 4 down and 1 across |

> **Optional palette:** make a **Catcher** palette with all the codes in this lesson the way you did in [Piskel Lesson 0, 1C](../lesson-00-three-platforms/).

> **Both sides match:** the basket's middle line is between **columns 15 and 16**; column 7 pairs with 24 and 12 with 19 (they add up to 31).

### 2A · Outline and fill

@figure img/basket-outline.png Basket · outline only · 32 × 16 · counts from 0, like Piskel

1. **Pen** ![Pen tool icon: a pencil](../../assets/piskel/icon-pen.png), **#4A2C12**: copy the outline. The rim is **rows 3 and 5** all the way across (columns 0 to 31), closed at **columns 0 and 31** on row 4. The sides step in as they go down: columns 2 and 29 on rows 6–8, columns 3 and 28 on rows 9–11, columns 4 and 27 on rows 12–14. The bottom is **row 15**, columns 3 to 28. (Stroke + Shift is quicker for the long rows.)
2. **Paint bucket** ![Paint bucket icon](../../assets/piskel/icon-bucket.png), **#C88A48**: click inside the rim (**15, 4**), then inside the body (**15, 8**).

### 2B · Weave

@figure img/basket-grid.png Basket · 32 × 16 · counts from 0, like Piskel

1. **Stroke tool** ![Stroke tool icon](../../assets/piskel/icon-stroke.png) + Shift, **#8B5A2B**: draw **columns 7, 12, 19 and 24**, each from row 6 to row 14.
2. Draw **row 10** from column 5 to column 26. The basket looks woven.
3. **Save** ![Save icon: a floppy disk](../../assets/piskel/icon-save.png): Title **basket**, **Save as .piskel**. **Export** ![Export icon](../../assets/piskel/icon-export.png) → **PNG** → **Download**. Rename it **basket.png** (32 × 16).

- [ ] The basket matches the picture, rim on top, sides stepping in
- [ ] basket.png is in Downloads (32 × 16)

## Part 3 · The star

@figure img/star-outline.png Star · outline only · 16 × 16 · counts from 0, like Piskel

| Part of the star | Colour code | Quick notes |
| --- | --- | --- |
| Outline | **#7A4A0A** | **Pen** ![Pen tool icon: a pencil](../../assets/piskel/icon-pen.png), copy the outline grid |
| Star | **#F5C518** | **(fill)** Bucket, one click inside |

1. Go to [piskelapp.com](https://www.piskelapp.com/) again (click the link) and click **Create Sprite**. If the browser asks **Leave site?**, click **Leave**. **Resize** ![Resize icon](../../assets/piskel/icon-resize.png) to **16 × 16**.
2. **Pen** ![Pen tool icon: a pencil](../../assets/piskel/icon-pen.png), **#7A4A0A**: copy the outline. The top point is **row 2** (columns 7 and 8). The arms run out to the edges on **row 6** (columns 0 to 5 and 10 to 15). The two legs end on **row 15** (columns 1 to 3 and 12 to 14). It's a mirror image: column 3 pairs with 12.
3. **Paint bucket** ![Paint bucket icon](../../assets/piskel/icon-bucket.png), **#F5C518**: click inside the middle (**7, 8**). The whole star turns gold, out to the tips of both legs.
4. **Save** ![Save icon: a floppy disk](../../assets/piskel/icon-save.png): Title **star**, **Save as .piskel**. **Export** ![Export icon](../../assets/piskel/icon-export.png) → **PNG** → **Download**. Rename it **star.png** (16 × 16).

@figure img/star-grid.png Star · 16 × 16 · counts from 0, like Piskel

- [ ] The star matches the picture and one bucket click filled it
- [ ] star.png is in Downloads

## Part 4 · The bomb

@figure img/bomb-outline.png Bomb · outline only · 16 × 16 · counts from 0, like Piskel

| Part of the bomb | Colour code | Quick notes |
| --- | --- | --- |
| Outline | **#1E1E28** | **Pen** ![Pen tool icon: a pencil](../../assets/piskel/icon-pen.png), copy the outline grid (cap on row 3) |
| Bomb | **#50506A** | **(fill)** Bucket, inside |
| Shine | **#A0A0BE** | **Stroke** ![Stroke tool icon](../../assets/piskel/icon-stroke.png) + Shift, col 4, rows 7–10 |
| Fuse | **#C88A48** | **Pen** ![Pen tool icon: a pencil](../../assets/piskel/icon-pen.png), (10, 1) · (9, 2) |
| Spark | **#F0B428** | **Pen** ![Pen tool icon: a pencil](../../assets/piskel/icon-pen.png), (11, 0) · (11, 1) · (12, 1) |

1. Go to [piskelapp.com](https://www.piskelapp.com/) again and click **Create Sprite** (click **Leave** if asked). **Resize** ![Resize icon](../../assets/piskel/icon-resize.png) to **16 × 16**.
2. **Pen** ![Pen tool icon: a pencil](../../assets/piskel/icon-pen.png), **#1E1E28**: copy the outline: a round body from **row 4** to **row 15**, and a small cap on **row 3** (columns 6 to 9).
3. **Paint bucket** ![Paint bucket icon](../../assets/piskel/icon-bucket.png), **#50506A**: click inside (**7, 9**). The bomb turns dark grey, clearly lighter than its outline.
4. **Stroke** ![Stroke tool icon](../../assets/piskel/icon-stroke.png) + Shift, **#A0A0BE**: **column 4**, rows 7 to 10. A shine on the left.
5. **Pen** ![Pen tool icon: a pencil](../../assets/piskel/icon-pen.png), **#C88A48**: (10, 1) and (9, 2), the fuse. **Pen** ![Pen tool icon: a pencil](../../assets/piskel/icon-pen.png), **#F0B428**: (11, 0), (11, 1) and (12, 1), the spark.
6. **Save** ![Save icon: a floppy disk](../../assets/piskel/icon-save.png): Title **bomb**, **Save as .piskel**. **Export** ![Export icon](../../assets/piskel/icon-export.png) → **PNG** → **Download**. Rename it **bomb.png** (16 × 16).

@figure img/bomb-grid.png Bomb · 16 × 16 · counts from 0, like Piskel

- [ ] The bomb matches the picture, with its fuse and spark at the top right
- [ ] bomb.png is in Downloads

## Part 5 · Hand in

1. Upload **basket.piskel**, **basket.png**, **star.piskel**, **star.png**, **bomb.piskel** and **bomb.png** to [Google Classroom](https://classroom.google.com/) (classroom.google.com).
2. **Next:** build the game in [Construct 3 Lesson 23: Star Catcher 1](../../construct3/star-catcher-1/) in [Construct 3](https://editor.construct.net/) (editor.construct.net).

@figure img/star-big.png The star, shown 6 times bigger. Gold and pointy next to the round grey bomb, so the two are easy to tell apart.

- [ ] All six files are uploaded to Google Classroom

## Extra · Finished early?

Optional. Give the star a shine. Do this in Part 3, after the bucket and before you save and export.

1. **Pen** ![Pen tool icon: a pencil](../../assets/piskel/icon-pen.png), **#FFF6B0**: click (7, 4), (7, 5) and (6, 7). A pale glint appears on the upper left of the star.
2. Carry on with Part 3, step 4.

## Troubleshooting

| Problem | Fix |
| --- | --- |
| The basket canvas is 32 × 32 | **Maintain aspect ratio** was on. Untick it and resize (Part 1). |
| Wicker fills the whole canvas | A gap where a side steps in. Ctrl+Z and close it with the Pen (2A). |
| The rim and body are one colour region | Row 5's outline has a gap. Close it so the rim is separate (2A). |
| One star leg stays empty | Its outline is closed off from the middle. Compare rows 12–14 with the picture (Part 3). |
| The bomb looks black | Check the fill is **#50506A**, not the outline colour (Part 4). |
