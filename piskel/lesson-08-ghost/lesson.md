---
title: Ghost
program: Piskel
foldintro: yes
blurb: Draw a friendly white ghost with dark eyes, then copy the frame and change 8 pixels along its wavy bottom so it floats. Export a 2-frame sheet for the maze chaser. About half a class.
---
You draw a ghost that looks straight at you, then make its second frame by **duplicating** the first and changing only the wavy bottom edge. When the frames play, the bottom ripples as if it's floating. These steps are for Piskel in the browser ([piskelapp.com](https://www.piskelapp.com/)).

@figure img/ghost.gif What you'll make: the ghost's bottom edge rippling between 2 frames.

### About this lesson

- **Learning objective:** We are learning to animate by changing only a few pixels of a copied frame.
- **Prior knowledge:** [Piskel Lesson 7: Maze Tiles and Rover](../lesson-07-maze-tiles-rover/) (outline from a grid, Paint bucket, export). From [Piskel Lesson 3](../lesson-03-spinning-coin/#part4): **Duplicate** ![Duplicate icon](../../assets/piskel/icon-duplicate.png) a frame.
- **File you need:** none. You start with a new sprite.
- **Time:** about half a class period.

### Success criteria

- I can set up a 16 × 16 canvas with a pink grid.
- I can draw a ghost that is the same on both sides.
- I can duplicate the frame and change 8 pixels to make it ripple.
- I can save the ghost and export a 2-frame sprite sheet.

### Key vocabulary

| Word | Meaning |
| --- | --- |
| **Ripple** | A small wave that moves along an edge. Here the dips in the ghost's bottom shift sideways. |

### Colour key

| Colour | Meaning |
| --- | --- |
| Green | Safe to change. Only changes how it looks. |
| Amber | Changes the frames. Use the value given. |
| Red | Breaks the import into Construct 3 if it's wrong. |

The **8 changed pixels** (Part 3) are amber. **Export Columns 2 · Rows 1** (Part 4) is red.

### Where things are

Same places as in [Piskel Lesson 3](../lesson-03-spinning-coin/): tools far left, **Frames** column left of the canvas (hover a frame for **Duplicate** ![Duplicate icon](../../assets/piskel/icon-duplicate.png)), **Preview** top-right, **Resize** ![Resize icon](../../assets/piskel/icon-resize.png), **Settings** ![Settings icon: a gear](../../assets/piskel/icon-settings.png), **Save** ![Save icon: a floppy disk](../../assets/piskel/icon-save.png) and **Export** ![Export icon](../../assets/piskel/icon-export.png) icons down the far right edge, yellow **mouse position** bottom-right. Row and column numbers **count from 0**.

```brief
Part 1 · Set up Piskel
1 · Canvas | Create Sprite · Resize 16 × 16 | Plain grey background · pink grid
Part 2 · Frame 1: the ghost
2A · Outline | Pen #5A5A8C | outline grid rows 1–14
2B · Fill and eyes | Bucket #F0F0FF | Pen #1E1E28 eyes: cols 5–6 & 9–10, rows 5–6
Part 3 · Frame 2: the ripple
3 · Duplicate and change | Duplicate frame 1 · select frame 2 | Pen #5A5A8C: (4,13) (11,13) (5,14) (10,14) · Pen #F0F0FF: (5,13) (10,13) · right-click: (4,14) (11,14)
Part 4 · Save and export
4 · Ghost | ghost.piskel | Export PNG: Columns 2 · Rows 1 · 32 × 16
Extra · Finished early? (optional)
Look left | Frame 1 eyes: Pen #F0F0FF on (6,5) (6,6) (10,5) (10,6) · #1E1E28 on (4,5) (4,6) (8,5) (8,6)
```

## Part 1 · Set up Piskel

1. Go to [piskelapp.com](https://www.piskelapp.com/) and click **Create Sprite**.
2. **Resize** ![Resize icon](../../assets/piskel/icon-resize.png): **16** and **16**, click **Resize** ![Resize icon](../../assets/piskel/icon-resize.png), close the panel.
3. **Settings** ![Settings icon: a gear](../../assets/piskel/icon-settings.png): **Misc** → third **Background** square; **Grid** → **Enable grid**, thinnest, every pixel, **Pink**. Close the panel.

- [ ] A 16 × 16 canvas with pink grid lines on a plain grey background

## Part 2 · Frame 1: the ghost

> **Both sides match:** the ghost faces you. The middle line is between **columns 7 and 8**; column 5 pairs with 10, column 1 with 14 (they add up to 15).

| Part of the ghost | Swatch | Colour code | Quick notes |
| --- | --- | --- | --- |
| Outline | 1 | **#5A5A8C** | **Pen** ![Pen tool icon: a pencil](../../assets/piskel/icon-pen.png), copy the outline grid |
| Ghost | 2 | **#F0F0FF** | **(fill)** Bucket, inside |
| Eyes | 3 | **#1E1E28** | **Pen** ![Pen tool icon: a pencil](../../assets/piskel/icon-pen.png), two 2 × 2 squares, rows 5–6 |

> **Optional palette:** make a **Ghost** palette with these 3 codes the way you did in [Piskel Lesson 0, 1C](../lesson-00-three-platforms/).

### 2A · Outline

@figure img/ghost-outline-1.png Ghost · frame 1 · outline only · 16 × 16 · counts from 0, like Piskel

1. **Pen** ![Pen tool icon: a pencil](../../assets/piskel/icon-pen.png), size 1, **#5A5A8C**.
2. Copy the outline: a dome from **row 1** (columns 6 to 9), straight sides on **columns 1 and 14** from row 7 to row 13, and a wavy bottom. On **row 13** there are also two outline pixels inside, at **columns 5 and 10**. **Row 14** has three short lines: columns 2–4, 6–9 and 11–13.

### 2B · Fill and eyes

@figure img/ghost-grid-1.png Ghost · frame 1 · 16 × 16 · counts from 0, like Piskel

1. **Paint bucket** ![Paint bucket icon](../../assets/piskel/icon-bucket.png), **#F0F0FF**: click inside. The ghost turns white, down into the three bumps at the bottom.
2. **Pen** ![Pen tool icon: a pencil](../../assets/piskel/icon-pen.png), **#1E1E28**: the left eye is columns **5 and 6**, rows **5 and 6** (4 pixels). The right eye is columns **9 and 10**, rows **5 and 6**.

- [ ] Frame 1 matches the picture
- [ ] Both eyes are 2 × 2 and the same distance from the middle

## Part 3 · Frame 2: the ripple

@figure img/ghost-grid-2.png Ghost · frame 2 · 16 × 16 · counts from 0, like Piskel

| Change | Colour | Pixels (column, row) |
| --- | --- | --- |
| Add outline | **#5A5A8C** | (4, 13) · (11, 13) · (5, 14) · (10, 14) |
| Make white | **#F0F0FF** | (5, 13) · (10, 13) |
| Erase (right-click) | see-through | (4, 14) · (11, 14) |

Quick notes: on row 13 the two inside dips move one step outwards (from columns 5 and 10 to 4 and 11), and row 14's short lines shift to match. Everything else stays the same.

1. In the Frames column, hold the mouse over **frame 1** and click **Duplicate** ![Duplicate icon](../../assets/piskel/icon-duplicate.png) (bottom-right corner). Frame 2 appears, an exact copy. Click **frame 2** so it's selected (yellow outline).
2. **Pen** ![Pen tool icon: a pencil](../../assets/piskel/icon-pen.png), **#5A5A8C**: click (4, 13), (11, 13), (5, 14) and (10, 14).
3. **Pen** ![Pen tool icon: a pencil](../../assets/piskel/icon-pen.png), **#F0F0FF**: click (5, 13) and (10, 13). The old dips turn white.
4. **Right-click** (4, 14) and (11, 14) with the Pen. They turn see-through.
5. Set the **Preview** speed (top-right) to about **3 FPS**. The ghost's bottom ripples.

> **Pick the right one:** make the changes on **frame 2**. If you change frame 1 by mistake, both frames look the same and nothing ripples. Ctrl+Z, click frame 2, and try again.

- [ ] The Frames column shows 2 frames
- [ ] Frame 2 matches the picture: dips at columns 4 and 11 on row 13
- [ ] The Preview shows the bottom rippling

## Part 4 · Save and export

@figure img/ghost-big.png The finished ghost sheet, shown 6 times bigger.

1. **Save** ![Save icon: a floppy disk](../../assets/piskel/icon-save.png): Title **ghost**, **Save as .piskel**.
2. **Export** ![Export icon](../../assets/piskel/icon-export.png) → **PNG**: **Columns 2**, **Rows 1**, **Download** under **Spritesheet file export**. Rename it **ghost.png** (32 × 16).
3. **Hand in:** upload **ghost.piskel** and **ghost.png** to [Google Classroom](https://classroom.google.com/) (classroom.google.com).
4. **Next:** [Construct 3 Lesson 15: A Ghost That Finds You](../../construct3/pathfinding-ghost/) in [Construct 3](https://editor.construct.net/) (editor.construct.net).

- [ ] ghost.png shows 2 ghosts (32 × 16)
- [ ] Both files are uploaded to Google Classroom

## Extra · Finished early?

Optional. Make the ghost look to the left in frame 1 only, so it glances around as it floats.

1. Click **frame 1**. **Pen** ![Pen tool icon: a pencil](../../assets/piskel/icon-pen.png), **#F0F0FF**: click (6, 5), (6, 6), (10, 5) and (10, 6).
2. **Pen** ![Pen tool icon: a pencil](../../assets/piskel/icon-pen.png), **#1E1E28**: click (4, 5), (4, 6), (8, 5) and (8, 6). Both eyes moved one step left.
3. Save and export again.

## Troubleshooting

| Problem | Fix |
| --- | --- |
| White fills the whole canvas | A gap in the outline, often in the wavy bottom. Ctrl+Z and close it (2A). |
| Both frames look the same | The changes went on frame 1. Click frame 2 and make them there (Part 3). |
| Frame 2 is blank | You used Add new frame. Delete it and use **Duplicate** ![Duplicate icon](../../assets/piskel/icon-duplicate.png) on frame 1. |
| The PNG is one ghost | Export with Columns 2 (Part 4). |
