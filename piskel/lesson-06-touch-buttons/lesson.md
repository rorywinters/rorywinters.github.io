---
title: Touch Buttons
program: Piskel
foldintro: yes
blurb: Draw one round-cornered blue button with a white arrow, then flip and rotate it to get three buttons (right, left and jump) for playing your game on a phone. About half a class.
---
You draw one 32 × 32 button with an arrow pointing right. Then, instead of drawing two more, you **flip** it to point left and **rotate** it to point up, exporting each one. These steps are for Piskel in the browser ([piskelapp.com](https://www.piskelapp.com/)).

@figure img/button-right-big.png The right button, shown 6 times bigger. The left and jump buttons are the same button flipped and rotated.

### About this lesson

- **Learning objective:** We are learning to save time by turning one drawing into several with Flip and Rotate.
- **Prior knowledge:** [Piskel Lesson 5: Heart and Goal Flag](../lesson-05-heart-and-flag/) (outline from a grid, Stroke + Shift, Paint bucket, Export PNG). From [Piskel Lesson 2](../lesson-02-side-view-runner/#part3): the Transform panel's **Flip horizontally** ![Flip horizontally: a triangle and its mirror image](../../assets/piskel/icon-flip-horizontally.png).
- **File you need:** none. You start with a new sprite.
- **Time:** about half a class period.

### Success criteria

- I can set up a 32 × 32 canvas with a pink grid.
- I can draw a round-cornered button with a 45° arrow and fill it.
- I can export the right button.
- I can flip it and export the left button.
- I can rotate it and export the jump button, and save my work.

### Key vocabulary

| Word | Meaning |
| --- | --- |
| **Rotate** | Turn the whole picture a quarter turn. Counter-clockwise turns it the opposite way to a clock's hands. |
| **45°** | A line that goes one pixel across for every pixel down, like the arrow's slanted sides. |

### Colour key

| Colour | Meaning |
| --- | --- |
| Green | Safe to change. Only changes how it looks. |
| Amber | Changes the size. Use the value given. |
| Red | Gives the wrong button if it's wrong. |

The **32 × 32** size is amber. The order of **Flip**, **Flip again** and **Rotate** in Parts 4 and 5 is red: rotating the left-pointing arrow makes it point **down**.

### Where things are

Same places as in [Piskel Lesson 3](../lesson-03-spinning-coin/): tools far left, **Preview** top-right, **Resize** ![Resize icon](../../assets/piskel/icon-resize.png), **Settings** ![Settings icon: a gear](../../assets/piskel/icon-settings.png), **Save** ![Save icon: a floppy disk](../../assets/piskel/icon-save.png) and **Export** ![Export icon](../../assets/piskel/icon-export.png) icons down the far right edge, yellow **mouse position** bottom-right. The **Transform** panel is on the right side, under **Layers**. Row and column numbers **count from 0**, like the yellow counter.

```brief
Part 1 · Set up Piskel
1 · Canvas | Create Sprite · check 32 × 32 | Plain grey background · pink grid
Part 2 · Draw the right button
2A · Outline | Stroke + Shift #1E1E28 | rows 1 & 30, cols 3–28 · cols 1 & 30, rows 3–28 | Pen corners (2,2) (29,2) (2,29) (29,29)
2B · Arrow | Stroke + Shift #FFFFFF | col 12 rows 8–23 · (12,8)→(19,15) · (19,16)→(12,23) | Bucket #FFFFFF inside
2C · Fill | Bucket #3C78D2 around the arrow
Part 3 · Export the right button
3 · Right | Export → PNG → Download | button-right.png
Part 4 · The left button
4 · Left | Transform → Flip horizontally | button-left.png
Part 5 · The jump button and save
5A · Back to right | Flip horizontally again
5B · Up | Counter-clockwise rotation, once | button-jump.png · Save as buttons.piskel
Extra · Finished early? (optional)
Play button | Right button + Pen #FFFFFF border ring inside the outline
```

## Part 1 · Set up Piskel

| Setting | Value |
| --- | --- |
| Canvas | 32 × 32 (Piskel's starting size) |
| Settings → Misc → Background | third square (plain light grey) |
| Settings → Grid | Enable grid · thinnest · every pixel · Pink |

1. Go to [piskelapp.com](https://www.piskelapp.com/) and click **Create Sprite**.
2. Click **Resize** ![Resize icon](../../assets/piskel/icon-resize.png) and check **Width 32** and **Height 32**. That's the starting size, so you usually only check. Close the panel.
3. **Settings** ![Settings icon: a gear](../../assets/piskel/icon-settings.png): **Misc** → third **Background** square; **Grid** → **Enable grid**, thinnest, every pixel, **Pink**. Close the panel.

- [ ] A 32 × 32 canvas with pink grid lines on a plain grey background

## Part 2 · Draw the right button

@figure img/button-right-grid.png Right button · 32 × 32 · counts from 0, like Piskel

| Part of the button | Swatch | Colour code | Quick notes |
| --- | --- | --- | --- |
| Outline | 1 | **#1E1E28** | **Stroke** ![Stroke tool icon](../../assets/piskel/icon-stroke.png) + Shift, 4 sides · **Pen** ![Pen tool icon: a pencil](../../assets/piskel/icon-pen.png) 4 corner pixels |
| Arrow | 2 | **#FFFFFF** | **Stroke** ![Stroke tool icon](../../assets/piskel/icon-stroke.png) + Shift, 3 sides · **(fill)** Bucket inside the arrow |
| Button | 3 | **#3C78D2** | **(fill)** Bucket, around the arrow |

> **Optional palette:** make a **Buttons** palette with these 3 codes the way you did in [Piskel Lesson 0, 1C](../lesson-00-three-platforms/).

### 2A · Outline with rounded corners

| Side | Row or column | From | To |
| --- | --- | --- | --- |
| Top | row 1 | column 3 | column 28 |
| Bottom | row 30 | column 3 | column 28 |
| Left | column 1 | row 3 | row 28 |
| Right | column 30 | row 3 | row 28 |
| Corners (Pen) | (2, 2) · (29, 2) · (2, 29) · (29, 29) | | |

1. Choose the **Stroke tool** ![Stroke tool icon](../../assets/piskel/icon-stroke.png), colour **#1E1E28**.
2. Hold **Shift** and draw the four sides from the table. Watch the yellow counter: the top line stays on row 1 from column 3 to column 28.
3. **Pen** ![Pen tool icon: a pencil](../../assets/piskel/icon-pen.png): click the four corner pixels. Each corner pixel sits one step in from the ends of two sides, so the corners look rounded.

### 2B · The arrow

| Side of the arrow | From (column, row) | To (column, row) |
| --- | --- | --- |
| Back (straight down) | 12, 8 | 12, 23 |
| Top slant (45°) | 12, 8 | 19, 15 |
| Bottom slant (45°) | 19, 16 | 12, 23 |

1. **Stroke tool** ![Stroke tool icon](../../assets/piskel/icon-stroke.png), colour **#FFFFFF**. Hold **Shift** and drag **column 12** from row 8 down to row 23. A white line appears.
2. Still holding **Shift**, drag from **12, 8** to **19, 15**. With Shift held, Stroke snaps to 45°, so the line steps one pixel right for every pixel down.
3. Drag from **19, 16** to **12, 23** the same way. The three lines make a white triangle pointing right.
4. **Paint bucket** ![Paint bucket icon](../../assets/piskel/icon-bucket.png), **#FFFFFF**: click inside the triangle, for example at **14, 15**. The arrow turns solid white.

> **Keep it 45°:** if a slanted line comes out steeper or flatter, press **Ctrl+Z** and draw it again, keeping Shift held until you let go of the mouse.

### 2C · Fill the button

1. **Paint bucket** ![Paint bucket icon](../../assets/piskel/icon-bucket.png), **#3C78D2**: click anywhere between the arrow and the outline, for example at **5, 15**. The button turns blue around the white arrow.
2. If blue pours outside the outline or into the arrow, press **Ctrl+Z** and look for a gap in that line.

- [ ] The button matches the picture: dark rounded outline, blue inside
- [ ] A solid white arrow points right, its back on column 12 and its tip at column 19

## Part 3 · Export the right button

1. Click **Export** ![Export icon](../../assets/piskel/icon-export.png) → **PNG** tab. Check **Columns 1** and **Rows 1**.
2. Under **Spritesheet file export**, click **Download**. Rename the file **button-right.png**. It's one 32 × 32 button.

- [ ] button-right.png is in Downloads and points right

## Part 4 · The left button

The Transform panel's **Flip horizontally** ![Flip horizontally: a triangle and its mirror image](../../assets/piskel/icon-flip-horizontally.png) mirrors the frame left to right, the same button you used in [Piskel Lesson 2, step 3B](../lesson-02-side-view-runner/#part3).

@figure ../../assets/piskel/flip-horizontally-tooltip.png Flip horizontally | Flip horizontally, the first button in the Transform panel. Click it with no keys held.

1. Find the **Transform** panel (right side, under **Layers**). Click **Flip horizontally** ![Flip horizontally tooltip](../../assets/piskel/flip-horizontally-tooltip.png), with no keys held. The arrow now points left.
2. **Export** ![Export icon](../../assets/piskel/icon-export.png) → **PNG** → **Download**. Rename the file **button-left.png**.

@figure img/button-left-grid.png Left button · 32 × 32 · counts from 0, like Piskel

- [ ] The arrow on the canvas points left
- [ ] button-left.png is in Downloads

## Part 5 · The jump button and save

The jump button points **up**. A right-pointing arrow turned a quarter turn counter-clockwise points up, so you flip back to right first.

### 5A · Back to right

1. Click **Flip horizontally** ![Flip horizontally: a triangle and its mirror image](../../assets/piskel/icon-flip-horizontally.png) again. The arrow points right again.

### 5B · Rotate to point up

@figure ../../assets/piskel/rotate-tooltip.png Rotate button | Counter-clockwise rotation, the circular arrow next to Flip. Click it with no keys held.

1. In the Transform panel, click **Counter-clockwise rotation** ![Counter-clockwise rotation tooltip](../../assets/piskel/rotate-tooltip.png) (the circular arrow), **once**, with no keys held. The arrow now points **up**.
2. **Export** ![Export icon](../../assets/piskel/icon-export.png) → **PNG** → **Download**. Rename the file **button-jump.png**.
3. **Save** ![Save icon: a floppy disk](../../assets/piskel/icon-save.png): Title **buttons**, click **Save as .piskel**. **buttons.piskel** downloads.
4. **Hand in:** upload **button-right.png**, **button-left.png**, **button-jump.png** and **buttons.piskel** to [Google Classroom](https://classroom.google.com/) (classroom.google.com).
5. **Next:** the right button becomes the Play button in [Construct 3 Lesson 10: Title Screen and Game Over](../../construct3/title-game-over/), and all three are the phone controls in [Lesson 11: Touch Buttons](../../construct3/touch-buttons/), in [Construct 3](https://editor.construct.net/) (editor.construct.net).

@figure img/button-jump-grid.png Jump button · 32 × 32 · counts from 0, like Piskel

> **Pick the right one:** if the arrow points **down**, you rotated the left-pointing arrow, or clicked with **Alt** held (clockwise). Press **Ctrl+Z** until it points right, then rotate once with no keys held.

- [ ] The arrow on the canvas points up
- [ ] button-jump.png and buttons.piskel are in Downloads
- [ ] All four files are uploaded to Google Classroom

## Extra · Finished early?

Optional. A Play button that looks different from the right arrow.

1. Press **Ctrl+Z** until the arrow points right again (or flip and rotate back).
2. **Stroke** ![Stroke tool icon](../../assets/piskel/icon-stroke.png) + Shift, **#FFFFFF**: draw a thin ring just inside the outline: row 3 and row 28 from column 5 to column 26, column 3 and column 28 from row 5 to row 26.
3. **Export** ![Export icon](../../assets/piskel/icon-export.png) as **button-play.png**. You can use it instead of button-right.png for the Play button in Lesson 10.

## Troubleshooting

| Problem | Fix |
| --- | --- |
| Blue fills the whole canvas | There's a gap in the outline, often at a corner. Ctrl+Z and add the corner pixel (2A). |
| The arrow stays blue inside | The triangle's sides have a gap, so the white bucket leaked. Ctrl+Z, redraw the slanted side with Shift held (2B). |
| A slanted side is crooked | Shift wasn't held to the end. Ctrl+Z and draw it again. |
| The jump arrow points down | Flip back to right before rotating (5A), and don't hold Alt. |
| Flip seemed to do nothing | **Alt** was held, which flips top to bottom; this arrow looks the same that way. Ctrl+Z and click Flip with no keys. |
