---
title: Slime Enemy
program: Piskel
foldintro: yes
blurb: Draw a green slime with big eyes, then a squashed second frame so it wobbles. Export a 2-frame sprite sheet for the enemy in your Construct 3 platformer. About half a class.
---
You draw a small green slime that looks at you, then a flatter, wider copy of it, so it squishes up and down when the two frames play. These steps are for Piskel in the browser ([piskelapp.com](https://www.piskelapp.com/)).

@figure img/slime.gif What you'll make: the slime wobbling between its 2 frames.

### About this lesson

- **Learning objective:** We are learning to draw a squash pose so a character looks soft and alive.
- **Prior knowledge:** [Piskel Lesson 3: Spinning Coin](../lesson-03-spinning-coin/) (16 × 16 canvas, outline from a grid, Paint bucket, Add new frame, sprite sheet export)
- **File you need:** none. You start with a new sprite.
- **Time:** about half a class period.

### Success criteria

- I can set up a 16 × 16 canvas with a pink grid.
- I can draw a slime that is the same on both sides.
- I can draw a squashed second frame with the feet on the same row.
- I can save my slime and export a 2-frame sprite sheet.

### Key vocabulary

| Word | Meaning |
| --- | --- |
| **Squash** | Making a shape flatter and wider, as if it's being pressed down. It makes things look soft. |
| **Baseline** | The bottom row a character stands on. It stays the same in every frame so the character doesn't hop. |

### Colour key

| Colour | Meaning |
| --- | --- |
| Green | Safe to change. Only changes how it looks. |
| Amber | Changes the size or the frames. Use the value given. |
| Red | Breaks the import into Construct 3 if it's wrong. |

The **baseline on row 14** (Parts 2 and 3) is amber. **Export Columns 2 · Rows 1** (Part 4) is red.

### Where things are

Same places as in [Piskel Lesson 3](../lesson-03-spinning-coin/): tools far left, **Frames** column and **Add new frame** left of the canvas, **Preview** top-right, **Resize** ![Resize icon](../../assets/piskel/icon-resize.png), **Settings** ![Settings icon: a gear](../../assets/piskel/icon-settings.png), **Save** ![Save icon: a floppy disk](../../assets/piskel/icon-save.png) and **Export** ![Export icon](../../assets/piskel/icon-export.png) icons down the far right edge, yellow **mouse position** bottom-right. Row and column numbers **count from 0**, like the yellow counter.

```brief
Part 1 · Set up Piskel
1 · Canvas | Create Sprite · Resize 16 × 16 | Plain grey background · pink grid
Part 2 · Frame 1: the slime
2A · Outline | Pen #1F4D1A | outline grid rows 6–14 + 2 pupils
2B · Fill | Bucket #5AC850 inside
2C · Eyes | Pen #FFFFFF, 3 pixels each | cols 5–6 & 9–10, rows 9–10
Part 3 · Frame 2: squashed
3A · Outline | Add new frame · Pen #1F4D1A | top row 8 · sides cols 0 & 15 on row 13 · row 14 full line
3B · Fill and eyes | Bucket #5AC850 | Eyes rows 11–12 · Preview 2–3 FPS
Part 4 · Save and export
4A · Save | Save as .piskel | slime.piskel
4B · Sheet | Export → PNG | Columns 2 · Rows 1 · 32 × 16
Extra · Finished early? (optional)
Angry slime | Pen #1F4D1A cols 6 & 9 | frame 1 row 8 · frame 2 row 10
```

## Part 1 · Set up Piskel

| Setting | Value |
| --- | --- |
| Resize | 16 × 16 |
| Settings → Misc → Background | third square (plain light grey) |
| Settings → Grid | Enable grid · thinnest · every pixel · Pink |

Quick notes: exactly the same set-up as [Piskel Lesson 3, Part 1](../lesson-03-spinning-coin/#part1).

1. Go to [piskelapp.com](https://www.piskelapp.com/) and click **Create Sprite**.
2. Click **Resize** ![Resize icon](../../assets/piskel/icon-resize.png) (far right edge), type **16** and **16**, and click **Resize** ![Resize icon](../../assets/piskel/icon-resize.png). Close the panel. The canvas becomes a small square.
3. Click **Settings** ![Settings icon: a gear](../../assets/piskel/icon-settings.png). On **Misc**, click the third **Background** square. On **Grid**, tick **Enable grid** and pick the thinnest size, every-pixel spacing and **Pink**. Close the panel. Pink lines show between every pixel.

- [ ] A 16 × 16 canvas with pink grid lines on a plain grey background

## Part 2 · Frame 1: the slime

> **Both sides match:** the slime looks straight at you, so its left and right halves are mirror images. The middle line is between **columns 7 and 8**. Column 6 pairs with column 9, column 5 with column 10, and so on (they add up to 15). If one side looks different, compare the pairs.

| Part of the slime | Swatch | Colour code | Quick notes |
| --- | --- | --- | --- |
| Outline and pupils | 1 | **#1F4D1A** | **Pen** ![Pen tool icon: a pencil](../../assets/piskel/icon-pen.png), copy the outline grid, including the 2 pupils |
| Slime | 2 | **#5AC850** | **(fill)** Bucket, inside the outline |
| Eye whites | 3 | **#FFFFFF** | **Pen** ![Pen tool icon: a pencil](../../assets/piskel/icon-pen.png), 3 pixels around each pupil |

> **Optional palette:** made a palette before? Make a **Slime** palette with these 3 codes the way you did in [Piskel Lesson 0, 1C](../lesson-00-three-platforms/), and click the swatch (number in the Swatch column) instead of pasting.

Click a colour code to copy it, click the code box in Piskel's colour chooser (the big primary square, far left), press **Ctrl+V**, then **Enter**.

### 2A · Outline

@figure img/slime-outline-1.png Slime · frame 1 · outline only · 16 × 16 · counts from 0, like Piskel

1. **Pen** ![Pen tool icon: a pencil](../../assets/piskel/icon-pen.png), size 1, colour **#1F4D1A**.
2. Copy the outline: the dome from **row 6** (columns 6 to 9) down to the flat bottom on **row 14** (columns 1 to 14). Also click the two **pupils** inside: **column 6, row 10** and **column 9, row 10**. A dark green dome with two dots inside appears.

### 2B · Fill

1. **Paint bucket** ![Paint bucket icon](../../assets/piskel/icon-bucket.png), colour **#5AC850**. Click inside the dome. The whole inside turns green. The two pupils stay dark.

### 2C · Eyes

@figure img/slime-grid-1.png Slime · frame 1 · 16 × 16 · counts from 0, like Piskel

| Eye | White pixels (column, row) | Pupil (already drawn) |
| --- | --- | --- |
| Left | 5, 9 · 6, 9 · 5, 10 | 6, 10 |
| Right | 9, 9 · 10, 9 · 10, 10 | 9, 10 |

1. **Pen** ![Pen tool icon: a pencil](../../assets/piskel/icon-pen.png), colour **#FFFFFF**. Click the three white pixels of each eye from the table. Each eye is now a 2 × 2 square with its dark pupil in the bottom corner nearest the middle, so the slime looks a little cross-eyed at you.

- [ ] The slime matches the frame 1 picture
- [ ] Both eyes are 2 × 2 with the pupils at column 6 and column 9, row 10
- [ ] The flat bottom is on row 14

## Part 3 · Frame 2: squashed

The squashed slime is lower and wider. Its bottom stays on **row 14**, so it squishes in place instead of hopping.

### 3A · Outline

@figure img/slime-outline-2.png Slime · frame 2 · outline only · 16 × 16 · counts from 0, like Piskel

1. Click **Add new frame** (under the frame in the Frames column). A blank frame 2 appears and is selected.
2. **Pen** ![Pen tool icon: a pencil](../../assets/piskel/icon-pen.png), **#1F4D1A**: copy the outline. The top is now **row 8** (columns 6 to 9). The sides reach the edges of the canvas on row 13 (**column 0** and **column 15**), and **row 14** is one full dark line from column 0 to column 15. The pupils are at **column 6, row 12** and **column 9, row 12**.

### 3B · Fill and eyes

@figure img/slime-grid-2.png Slime · frame 2 · 16 × 16 · counts from 0, like Piskel

1. **Paint bucket** ![Paint bucket icon](../../assets/piskel/icon-bucket.png), **#5AC850**: click inside. It turns green.
2. **Pen** ![Pen tool icon: a pencil](../../assets/piskel/icon-pen.png), **#FFFFFF**: the eyes are two rows lower than in frame 1. Left eye **5, 11 · 6, 11 · 5, 12**. Right eye **9, 11 · 10, 11 · 10, 12**.
3. Drag the speed slider under the **Preview** (top-right) to about **3 FPS**. The slime squishes down and pops back up.

- [ ] The Frames column shows 2 frames
- [ ] Frame 2 is lower and wider, with its eyes on rows 11 and 12
- [ ] In the Preview the slime squishes without hopping

## Part 4 · Save and export

@figure img/slime-big.png The finished sprite sheet, shown 6 times bigger.

### 4A · Save

1. Click **Save** ![Save icon: a floppy disk](../../assets/piskel/icon-save.png), type **slime** in **Title**, and click **Save as .piskel**. **slime.piskel** downloads.

### 4B · Export

| Export → PNG | Value |
| --- | --- |
| Columns | 2 |
| Rows | 1 |

1. Click **Export** ![Export icon](../../assets/piskel/icon-export.png) → **PNG** tab. Set **Columns 2** and **Rows 1**.
2. Under **Spritesheet file export**, click **Download**. Rename the file **slime.png** if needed. It shows both slimes side by side, 32 × 16.
3. **Hand in:** upload **slime.piskel** and **slime.png** to [Google Classroom](https://classroom.google.com/) (classroom.google.com).
4. **Next:** [Construct 3 Lesson 6: A Slime Enemy](../../construct3/slime-enemy/) in [Construct 3](https://editor.construct.net/) (editor.construct.net).

- [ ] slime.piskel and slime.png are in Downloads
- [ ] slime.png shows 2 slimes (32 × 16)
- [ ] Both files are uploaded to Google Classroom

## Extra · Finished early?

Optional. Make it look angry.

1. On **frame 1**, **Pen** ![Pen tool icon: a pencil](../../assets/piskel/icon-pen.png) **#1F4D1A**: click **column 6, row 8** and **column 9, row 8**, the green pixel just above the inner corner of each eye. The slime frowns.
2. On **frame 2**, do the same two rows lower: **column 6, row 10** and **column 9, row 10**. Save and export again.

## Troubleshooting

| Problem | Fix |
| --- | --- |
| Green fills the whole canvas | There's a gap in the outline. Ctrl+Z and close it with the Pen. |
| The pupils are missing (green) | You skipped them in 2A. Pen them in with **#1F4D1A** at (6, 10) and (9, 10); in frame 2 at (6, 12) and (9, 12). |
| One side looks bigger | Compare the column pairs that add up to 15 (Part 2 note). |
| The slime hops in the Preview | Frame 2's bottom isn't on row 14. Move it down (3A). |
| The PNG is only one slime | Use **Spritesheet file export** with Columns 2 (4B). |
