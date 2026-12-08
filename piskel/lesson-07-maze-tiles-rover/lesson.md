---
title: Maze Tiles and Rover
program: Piskel
foldintro: yes
blurb: Draw two 16 × 16 tiles that repeat seamlessly (a brick wall and a bush) for a Construct 3 tilemap, then a little top-down rover that faces right. About one class period.
---
A maze game is built from **tiles**: small squares that repeat side by side with no seams. You draw a brick tile and a bush tile as two frames of one sprite sheet, then a separate rover seen from above, driving to the right. These steps are for Piskel in the browser ([piskelapp.com](https://www.piskelapp.com/)).

@figure img/maze-tiles-big.png The two tiles, shown 6 times bigger: brick (frame 1) and bush (frame 2).

### About this lesson

- **Learning objective:** We are learning to draw tiles that join up without seams, and a top-down character.
- **Prior knowledge:** [Piskel Lesson 6: Touch Buttons](../lesson-06-touch-buttons/) (Stroke + Shift, Paint bucket, Export PNG). From [Piskel Lesson 3](../lesson-03-spinning-coin/): Add new frame and a 4-frame sheet.
- **File you need:** none. You start with a new sprite.
- **Time:** about one class period.

### Success criteria

- I can set up a 16 × 16 canvas with a pink grid.
- I can draw a brick tile whose mortar lines join up when tiles sit side by side.
- I can draw a bush tile with a leaf pattern.
- I can export both tiles as one 2-frame sheet.
- I can draw a top-down rover that faces right.
- I can export the rover and save my work.

### Key vocabulary

| Word | Meaning |
| --- | --- |
| **Tile** | A small square picture that repeats to build a bigger area, like floor tiles. |
| **Tileset** | One picture holding all the tiles side by side. Construct 3's Tilemap cuts it into squares. |
| **Seamless** | When tiles sit side by side you can't see where one ends and the next begins. |
| **Top-down** | Seeing a character from above, as in a maze or racing game. |

### Colour key

| Colour | Meaning |
| --- | --- |
| Green | Safe to change. Only changes how it looks. |
| Amber | Changes the size or order. Use the value given. |
| Red | Breaks the tilemap or the rover in Construct 3 if it's wrong. |

**Brick is frame 1 and bush is frame 2** (amber: Construct numbers them tile 0 and tile 1). The **16 × 16** size and **Columns 2 · Rows 1** export are red: the Tilemap in Construct 3 cuts the sheet into 16 × 16 squares. The rover **facing right** is red: Construct 3 turns sprites from the right-facing direction.

### Where things are

Same places as in [Piskel Lesson 3](../lesson-03-spinning-coin/): tools far left, **Frames** column and **Add new frame** left of the canvas, **Preview** top-right, **Resize** ![Resize icon](../../assets/piskel/icon-resize.png), **Settings** ![Settings icon: a gear](../../assets/piskel/icon-settings.png), **Save** ![Save icon: a floppy disk](../../assets/piskel/icon-save.png) and **Export** ![Export icon](../../assets/piskel/icon-export.png) icons down the far right edge, yellow **mouse position** bottom-right. Row and column numbers **count from 0**, like the yellow counter.

```brief
Part 1 · Set up Piskel
1 · Canvas | Create Sprite · Resize 16 × 16 | Plain grey background · pink grid
Part 2 · Brick tile (frame 1)
2A · Bricks | Bucket #B4583C on the empty canvas
2B · Mortar | Stroke + Shift #E8D8B8 rows 3, 7, 11, 15 (full width) | Joints: cols 7 & 15 rows 0–2 and 8–10 · cols 3 & 11 rows 4–6 and 12–14
Part 3 · Bush tile (frame 2)
3 · Bush | Add new frame · Bucket #3C9A3C | Pen #1F5A1F 16 leaf pixels · Pen #9CE068 8 shine pixels
Part 4 · Save and export the tiles
4 · Tiles | maze-tiles.piskel | Export PNG: Columns 2 · Rows 1 · 32 × 16
Part 5 · The rover
5A · New sprite | piskelapp.com · Create Sprite · 16 × 16
5B · Draw | Pen #1E1E28 outline · Bucket #6E6E82 treads · Bucket #3C78D2 body | Stroke #F0C828 col 11 rows 5–10 · col 12 rows 6–9
Part 6 · Save and export the rover
6 · Rover | rover.piskel · rover.png (16 × 16)
Extra · Finished early? (optional)
Third tile | Add frame 3: Bucket #8A8A96 stone · Columns 3
```

## Part 1 · Set up Piskel

| Setting | Value |
| --- | --- |
| Resize | 16 × 16 |
| Settings → Misc → Background | third square (plain light grey) |
| Settings → Grid | Enable grid · thinnest · every pixel · Pink |

1. Go to [piskelapp.com](https://www.piskelapp.com/) and click **Create Sprite**.
2. **Resize** ![Resize icon](../../assets/piskel/icon-resize.png): **16** and **16**, click **Resize** ![Resize icon](../../assets/piskel/icon-resize.png), close the panel.
3. **Settings** ![Settings icon: a gear](../../assets/piskel/icon-settings.png): **Misc** → third **Background** square; **Grid** → **Enable grid**, thinnest, every pixel, **Pink**. Close the panel.

- [ ] A 16 × 16 canvas with pink grid lines on a plain grey background

## Part 2 · Brick tile (frame 1)

| Part of the tile | Swatch | Colour code | Quick notes |
| --- | --- | --- | --- |
| Bricks | 1 | **#B4583C** | **(fill)** Bucket, the whole empty canvas |
| Mortar | 2 | **#E8D8B8** | **Stroke** ![Stroke tool icon](../../assets/piskel/icon-stroke.png) + Shift: 4 full rows, then 8 short joints |
| Bush | 3 | **#3C9A3C** | **(fill)** Bucket, frame 2 |
| Dark leaf | 4 | **#1F5A1F** | **Pen** ![Pen tool icon: a pencil](../../assets/piskel/icon-pen.png), 16 pixels, frame 2 |
| Light leaf | 5 | **#9CE068** | **Pen** ![Pen tool icon: a pencil](../../assets/piskel/icon-pen.png), 8 pixels, frame 2 |

> **Optional palette:** make a **Tiles** palette with these 5 codes the way you did in [Piskel Lesson 0, 1C](../lesson-00-three-platforms/).

### 2A · Bricks

1. **Paint bucket** ![Paint bucket icon](../../assets/piskel/icon-bucket.png), **#B4583C**: click anywhere on the empty canvas. The whole square turns brick red.

### 2B · Mortar

@figure img/maze-tiles-grid-1.png Maze tiles · frame 1 (brick) · 16 × 16 · counts from 0, like Piskel

| Mortar line | Row or column | From | To |
| --- | --- | --- | --- |
| Across | rows 3, 7, 11 and 15 | column 0 | column 15 |
| Joints, top and third course | columns 7 and 15 | rows 0–2 and rows 8–10 | |
| Joints, second and fourth course | columns 3 and 11 | rows 4–6 and rows 12–14 | |

1. **Stroke tool** ![Stroke tool icon](../../assets/piskel/icon-stroke.png), **#E8D8B8**. Hold **Shift** and draw across **row 3** from column 0 to column 15. Do the same on **rows 7, 11 and 15**. Four cream lines cut the tile into four rows of bricks.
2. Still with Shift, draw the short up-and-down joints, each 3 pixels long: **column 7** rows 0–2 and rows 8–10; **column 15** rows 0–2 and rows 8–10; **column 3** rows 4–6 and rows 12–14; **column 11** rows 4–6 and rows 12–14. The bricks now sit in a staggered pattern.

> **Why it's seamless:** the joints on column 15 meet the brick edge on the left of the next tile, and row 15's mortar meets row 0 of the tile below. When Construct puts tiles side by side, the wall looks like one long brick wall.

- [ ] Frame 1 matches the brick picture
- [ ] Mortar runs full width on rows 3, 7, 11 and 15, with 8 short joints

## Part 3 · Bush tile (frame 2)

@figure img/maze-tiles-grid-2.png Maze tiles · frame 2 (bush) · 16 × 16 · counts from 0, like Piskel

| Leaf | Dark leaf pixels **#1F5A1F** (column, row) | Light leaf pixel **#9CE068** |
| --- | --- | --- |
| 1 | 2, 2 · 3, 3 | 3, 2 |
| 2 | 9, 1 · 10, 2 | 10, 1 |
| 3 | 5, 6 · 6, 7 | 6, 6 |
| 4 | 12, 7 · 13, 8 | 13, 7 |
| 5 | 1, 10 · 2, 11 | 2, 10 |
| 6 | 8, 11 · 9, 12 | 9, 11 |
| 7 | 12, 13 · 13, 14 | 13, 13 |
| 8 | 4, 13 · 5, 14 | 5, 13 |

Quick notes: every leaf is the same shape: dark at (x, y) and one down-right of it, light just right of the first dark pixel.

1. Click **Add new frame**. A blank frame 2 appears.
2. **Paint bucket** ![Paint bucket icon](../../assets/piskel/icon-bucket.png), **#3C9A3C**: click the canvas. It all turns green.
3. **Pen** ![Pen tool icon: a pencil](../../assets/piskel/icon-pen.png), **#1F5A1F**: click the 16 dark leaf pixels from the table.
4. **Pen** ![Pen tool icon: a pencil](../../assets/piskel/icon-pen.png), **#9CE068**: click the 8 light leaf pixels. Each leaf is a little dark slash with a light tip.

- [ ] Frame 2 matches the bush picture
- [ ] There are 8 leaves, each with 2 dark pixels and 1 light pixel

## Part 4 · Save and export the tiles

| Export → PNG | Value |
| --- | --- |
| Columns | 2 |
| Rows | 1 |

1. **Save** ![Save icon: a floppy disk](../../assets/piskel/icon-save.png): Title **maze-tiles**, **Save as .piskel**.
2. **Export** ![Export icon](../../assets/piskel/icon-export.png) → **PNG**: **Columns 2**, **Rows 1**, then **Download** under **Spritesheet file export**. Rename it **maze-tiles.png**. It shows the brick tile, then the bush tile: 32 × 16.

- [ ] maze-tiles.png shows brick then bush (32 × 16)

## Part 5 · The rover

The rover is seen from above: two grey treads, a blue body, and a yellow headlight at the **front, on the right**.

### 5A · A new sprite

1. Go to [piskelapp.com](https://www.piskelapp.com/) again (click the link) and click **Create Sprite**. If the browser asks **Leave site?**, click **Leave**: the tiles are saved.
2. **Resize** ![Resize icon](../../assets/piskel/icon-resize.png) to **16 × 16** and check the pink grid is on.

### 5B · Draw the rover

@figure img/rover-outline.png Rover · outline only · 16 × 16 · counts from 0, like Piskel

| Part of the rover | Swatch | Colour code | Quick notes |
| --- | --- | --- | --- |
| Outline | 1 | **#1E1E28** | **Pen** ![Pen tool icon: a pencil](../../assets/piskel/icon-pen.png), copy the outline grid |
| Treads | 2 | **#6E6E82** | **(fill)** Bucket, top tread and bottom tread (2 clicks) |
| Body | 3 | **#3C78D2** | **(fill)** Bucket, the middle |
| Headlight | 4 | **#F0C828** | **Stroke** ![Stroke tool icon](../../assets/piskel/icon-stroke.png) + Shift, col 11 rows 5–10 · col 12 rows 6–9 |

1. **Pen** ![Pen tool icon: a pencil](../../assets/piskel/icon-pen.png), **#1E1E28**: copy the outline. Two long thin boxes for the treads (rows 2–4 and rows 11–13) and the body between them, whose front bulges out to **column 13** on rows 6 to 9.
2. **Paint bucket** ![Paint bucket icon](../../assets/piskel/icon-bucket.png), **#6E6E82**: click inside the top tread (row 3), then inside the bottom tread (row 12).
3. **Paint bucket** ![Paint bucket icon](../../assets/piskel/icon-bucket.png), **#3C78D2**: click inside the body (for example **6, 7**). The whole middle turns blue, right up to the front.
4. **Stroke tool** ![Stroke tool icon](../../assets/piskel/icon-stroke.png) + Shift, **#F0C828**: draw **column 11** from row 5 to row 10, then **column 12** from row 6 to row 9. The front of the body turns yellow: the headlight.

@figure img/rover-grid.png Rover · 16 × 16 · counts from 0, like Piskel

> **Faces one way on purpose:** the headlight is the front. Keep it on the **right**. In Construct 3 a sprite at angle 0° faces right, so the rover turns the right way when it drives.

- [ ] The rover matches the picture
- [ ] The yellow headlight is on the right

## Part 6 · Save and export the rover

1. **Save** ![Save icon: a floppy disk](../../assets/piskel/icon-save.png): Title **rover**, **Save as .piskel**.
2. **Export** ![Export icon](../../assets/piskel/icon-export.png) → **PNG**: **Columns 1**, **Rows 1**, **Download**. Rename it **rover.png** (16 × 16).
3. **Hand in:** upload **maze-tiles.piskel**, **maze-tiles.png**, **rover.piskel** and **rover.png** to [Google Classroom](https://classroom.google.com/) (classroom.google.com).
4. **Next:** build the maze in [Construct 3 Lesson 14: A Maze Made of Tiles](../../construct3/tilemap-maze/) in [Construct 3](https://editor.construct.net/) (editor.construct.net).

@figure img/rover-big.png The finished rover, shown 6 times bigger.

- [ ] rover.png is in Downloads (16 × 16)
- [ ] All four files are uploaded to Google Classroom

## Extra · Finished early?

Optional. A third tile: plain grey stone. Do it before Part 5, while the tiles are open (or redo Parts 1–4 later).

1. After Part 3, click **Add new frame**. **Paint bucket** ![Paint bucket icon](../../assets/piskel/icon-bucket.png), **#8A8A96**: the whole frame turns grey. **Pen** ![Pen tool icon: a pencil](../../assets/piskel/icon-pen.png), **#5A5A6E**: click (4, 5), (5, 6), (11, 10) and (12, 11) for two small cracks.
2. In Part 4, export with **Columns 3** instead (48 × 16). In Construct 3 it becomes tile 2.

## Troubleshooting

| Problem | Fix |
| --- | --- |
| Only part of the canvas turned red | Something was already drawn. Ctrl+Z back to empty and click with the bucket again (2A). |
| A mortar line is slanted | Keep Shift held and the mouse near the row (2B). |
| The bush tile has the bricks on it | You used Duplicate instead of **Add new frame**. Delete it with the bin and add a new frame (Part 3). |
| Blue fills the treads too | A pixel is missing between a tread and the body. Ctrl+Z, close the gap with the Pen (5B). |
| The headlight is on the left | Use Transform → **Flip horizontally** ![Flip horizontally: a triangle and its mirror image](../../assets/piskel/icon-flip-horizontally.png) (no keys) so it faces right. |
| maze-tiles.png is 16 × 32 | Export with Columns 2, Rows 1 (Part 4). |
