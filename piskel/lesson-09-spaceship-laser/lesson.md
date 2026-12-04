---
title: Spaceship and Laser
program: Piskel
foldintro: yes
blurb: Draw a 16 × 16 spaceship pointing up, with a cockpit, red wing tips and a flame, then a tiny 4 × 8 green laser bolt. Two PNGs for the Construct 3 space shooter. About one class period.
---
You draw a spaceship seen from above, pointing up the screen, then a separate tiny laser bolt it will fire. These steps are for Piskel in the browser ([piskelapp.com](https://www.piskelapp.com/)).

@figure img/ship-big.png The finished ship, shown 6 times bigger.

### About this lesson

- **Learning objective:** We are learning to draw a symmetrical vehicle, and a very small sprite on a canvas that isn't square.
- **Prior knowledge:** [Piskel Lesson 8: Ghost](../lesson-08-ghost/) (outline from a grid, Paint bucket, Pen details, export). From [Pong, step 1A](../../pong/#part1): Resize with **Maintain aspect ratio** off.
- **File you need:** none. You start with a new sprite.
- **Time:** about one class period.

### Success criteria

- I can set up a 16 × 16 canvas with a pink grid.
- I can draw a ship that is the same on both sides, with details drawn on top of the fill.
- I can save and export the ship.
- I can make a 4 × 8 canvas and draw a laser bolt.
- I can save and export the laser.

### Key vocabulary

| Word | Meaning |
| --- | --- |
| **Aspect ratio** | The shape of the canvas: width compared with height. Untick **Maintain aspect ratio** to make a 4 × 8 strip. |
| **Projectile** | Something a game object fires, like a laser bolt. |

### Colour key

| Colour | Meaning |
| --- | --- |
| Green | Safe to change. Only changes how it looks. |
| Amber | Changes the size. Use the value given. |
| Red | Breaks the game in Construct 3 if it's wrong. |

The **4 × 8 laser canvas** (Part 4) is amber. The ship **pointing up** is red: the space shooter fires lasers up the screen from the ship's nose.

### Where things are

Same places as in [Piskel Lesson 3](../lesson-03-spinning-coin/): tools far left, **Preview** top-right, **Resize** ![Resize icon](../../assets/piskel/icon-resize.png), **Settings** ![Settings icon: a gear](../../assets/piskel/icon-settings.png), **Save** ![Save icon: a floppy disk](../../assets/piskel/icon-save.png) and **Export** ![Export icon](../../assets/piskel/icon-export.png) icons down the far right edge, yellow **mouse position** bottom-right. Row and column numbers **count from 0**.

```brief
Part 1 · Set up Piskel
1 · Canvas | Create Sprite · Resize 16 × 16 | Plain grey background · pink grid
Part 2 · Draw the ship
2A · Outline | Pen #1E1E28 | outline grid rows 0–15
2B · Fill and details | Bucket #C8D2E6 | Stroke #3CC8F0 cols 7 & 8, rows 4–6 | Pen #E8283C 16 wing pixels · Stroke #F0B428 row 14, cols 6–9
Part 3 · Save and export the ship
3 · Ship | ship.piskel · ship.png (16 × 16)
Part 4 · Draw the laser
4 · Laser | New sprite · Resize 4 × 8 (aspect ratio off) | Stroke #FFFFFF cols 1 & 2, rows 0–7 · Stroke #3CF05A cols 0 & 3, rows 1–6
Part 5 · Save and export the laser
5 · Laser | laser.piskel · laser.png (4 × 8)
Extra · Finished early? (optional)
Flicker | After Part 3: Duplicate · frame 2 Pen #FFFFFF (7,14) (8,14) | ship-flicker.png · Columns 2
```

## Part 1 · Set up Piskel

1. Go to [piskelapp.com](https://www.piskelapp.com/) and click **Create Sprite**.
2. **Resize** ![Resize icon](../../assets/piskel/icon-resize.png): **16** and **16**, click **Resize** ![Resize icon](../../assets/piskel/icon-resize.png), close the panel.
3. **Settings** ![Settings icon: a gear](../../assets/piskel/icon-settings.png): **Misc** → third **Background** square; **Grid** → **Enable grid**, thinnest, every pixel, **Pink**. Close the panel.

- [ ] A 16 × 16 canvas with pink grid lines on a plain grey background

## Part 2 · Draw the ship

> **Both sides match:** the ship points straight up. The middle line is between **columns 7 and 8**; column 3 pairs with 12, column 1 with 14 (they add up to 15).

| Part of the ship | Swatch | Colour code | Quick notes |
| --- | --- | --- | --- |
| Outline | 1 | **#1E1E28** | **Pen** ![Pen tool icon: a pencil](../../assets/piskel/icon-pen.png), copy the outline grid |
| Hull | 2 | **#C8D2E6** | **(fill)** Bucket, the whole inside (wing tips too) |
| Cockpit | 3 | **#3CC8F0** | **Stroke** ![Stroke tool icon](../../assets/piskel/icon-stroke.png) + Shift, cols 7 and 8, rows 4–6 |
| Wing tips | 4 | **#E8283C** | **Pen** ![Pen tool icon: a pencil](../../assets/piskel/icon-pen.png), 8 pixels each side, rows 9–12 |
| Flame | 5 | **#F0B428** | **Stroke** ![Stroke tool icon](../../assets/piskel/icon-stroke.png) + Shift, row 14, cols 6–9 |

> **Optional palette:** make a **Ship** palette with these 5 codes the way you did in [Piskel Lesson 0, 1C](../lesson-00-three-platforms/).

### 2A · Outline

@figure img/ship-outline.png Ship · outline only · 16 × 16 · counts from 0, like Piskel

1. **Pen** ![Pen tool icon: a pencil](../../assets/piskel/icon-pen.png), size 1, **#1E1E28**.
2. Copy the outline: the nose on **row 0** (columns 7 and 8), the body widening down to the wings, which reach the edges (**columns 0 and 15**) on rows 11 to 13, and the small exhaust at the bottom (**row 15**, columns 6 to 9).

### 2B · Fill, then details on top

@figure img/ship-grid.png Ship · 16 × 16 · counts from 0, like Piskel

| Wing tip pixels **#E8283C** (column, row) | Left wing | Right wing |
| --- | --- | --- |
| Row 9 | 3 | 12 |
| Row 10 | 2, 3 | 12, 13 |
| Row 11 | 1, 2, 3 | 12, 13, 14 |
| Row 12 | 1, 2 | 13, 14 |

1. **Paint bucket** ![Paint bucket icon](../../assets/piskel/icon-bucket.png), **#C8D2E6**: click inside the body (for example **7, 9**). The whole ship turns pale grey-blue, wings and all.
2. **Stroke tool** ![Stroke tool icon](../../assets/piskel/icon-stroke.png) + Shift, **#3CC8F0**: draw **column 7** from row 4 to row 6, then **column 8** from row 4 to row 6. A cyan cockpit appears near the nose.
3. **Pen** ![Pen tool icon: a pencil](../../assets/piskel/icon-pen.png), **#E8283C**: click the 16 wing tip pixels from the table. Both wing tips turn red.
4. **Stroke** ![Stroke tool icon](../../assets/piskel/icon-stroke.png) + Shift, **#F0B428**: draw **row 14** from column 6 to column 9. A yellow flame glows under the ship.

> **What changed:** you filled the whole hull with one click, then drew the cockpit, wing tips and flame on top. The Pen and Stroke paint over any colour, so the order is safe.

- [ ] The ship matches the picture and points up
- [ ] Both wing tips are red and match each other

## Part 3 · Save and export the ship

1. **Save** ![Save icon: a floppy disk](../../assets/piskel/icon-save.png): Title **ship**, **Save as .piskel**.
2. **Export** ![Export icon](../../assets/piskel/icon-export.png) → **PNG**: **Columns 1**, **Rows 1**, **Download**. Rename it **ship.png** (16 × 16).

- [ ] ship.png is in Downloads (16 × 16)

## Part 4 · Draw the laser

@figure img/laser-grid.png Laser · 4 × 8 · counts from 0, like Piskel

| Resize | Value |
| --- | --- |
| Maintain aspect ratio | off (unticked) |
| Width | 4 |
| Height | 8 |

| Part of the laser | Swatch | Colour code | Quick notes |
| --- | --- | --- | --- |
| Core | 1 | **#FFFFFF** | **Stroke** ![Stroke tool icon](../../assets/piskel/icon-stroke.png) + Shift, cols 1 and 2, rows 0–7 |
| Glow | 2 | **#3CF05A** | **Stroke** ![Stroke tool icon](../../assets/piskel/icon-stroke.png) + Shift, cols 0 and 3, rows 1–6 |

1. Go to [piskelapp.com](https://www.piskelapp.com/) again (click the link) and click **Create Sprite**. If the browser asks **Leave site?**, click **Leave**: the ship is saved.
2. Click **Resize** ![Resize icon](../../assets/piskel/icon-resize.png). Untick **Maintain aspect ratio**, type **4** in **Width** and **8** in **Height**, then click **Resize** ![Resize icon](../../assets/piskel/icon-resize.png). The canvas becomes a thin upright strip. Close the panel.
3. Zoom in with the mouse wheel until the strip fills the middle of the screen.
4. **Stroke** ![Stroke tool icon](../../assets/piskel/icon-stroke.png) + Shift, **#FFFFFF**: draw **column 1** from row 0 to row 7, then **column 2** from row 0 to row 7. A white bar runs top to bottom.
5. **Stroke** ![Stroke tool icon](../../assets/piskel/icon-stroke.png) + Shift, **#3CF05A**: draw **column 0** from row 1 to row 6, then **column 3** from row 1 to row 6. Green glow sits on both sides, leaving the four corners empty.

- [ ] The canvas is 4 × 8
- [ ] The laser matches the picture: white core, green sides, empty corners

## Part 5 · Save and export the laser

1. **Save** ![Save icon: a floppy disk](../../assets/piskel/icon-save.png): Title **laser**, **Save as .piskel**.
2. **Export** ![Export icon](../../assets/piskel/icon-export.png) → **PNG**: **Columns 1**, **Rows 1**, **Download**. Rename it **laser.png** (4 × 8).
3. **Hand in:** upload **ship.piskel**, **ship.png**, **laser.piskel** and **laser.png** to [Google Classroom](https://classroom.google.com/) (classroom.google.com).
4. **Next:** [Construct 3 Lesson 17: Space Shooter 1: A Ship That Fires](../../construct3/space-ship-fires/) in [Construct 3](https://editor.construct.net/) (editor.construct.net).

@figure img/laser-big.png The finished laser, shown 6 times bigger.

- [ ] laser.png is in Downloads (4 × 8)
- [ ] All four files are uploaded to Google Classroom

## Extra · Finished early?

Optional. A flickering flame. Do it right after Part 3 (ship.png is already saved), before you start the laser.

1. Hold the mouse over frame 1 and click **Duplicate** ![Duplicate icon](../../assets/piskel/icon-duplicate.png). Click **frame 2**.
2. **Pen** ![Pen tool icon: a pencil](../../assets/piskel/icon-pen.png), **#FFFFFF**: click (7, 14) and (8, 14). The middle of the flame turns white-hot.
3. Preview at **8 FPS**: the flame flickers. **Export** ![Export icon](../../assets/piskel/icon-export.png) → **PNG** with **Columns 2**, **Rows 1** (32 × 16) and name it **ship-flicker.png**.

## Troubleshooting

| Problem | Fix |
| --- | --- |
| The hull colour fills the whole canvas | A gap in the outline, often near the wing tips. Ctrl+Z and close it (2A). |
| The ship looks lopsided | Compare the column pairs that add up to 15 (Part 2 note). |
| The laser canvas is 8 × 8 | **Maintain aspect ratio** was on. Untick it and resize again (Part 4). |
| The laser corners are green | The green lines are too long: rows 1–6 only (Part 4). |
| A PNG has two pictures | Export with **Columns 1** (Parts 3 and 5). |
