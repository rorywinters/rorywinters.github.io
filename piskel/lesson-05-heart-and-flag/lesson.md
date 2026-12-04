---
title: Heart and Goal Flag
program: Piskel
foldintro: yes
blurb: Draw two small pictures for your platformer: a red heart for the lives counter and a 2-frame waving flag for the end of the level. About one class period.
---
You make two separate 16 × 16 sprites: a shiny red heart (one frame) and a red flag on a grey pole that waves when its two frames play. These steps are for Piskel in the browser ([piskelapp.com](https://www.piskelapp.com/)).

@figure img/flag.gif The flag waving between its 2 frames. The heart is a single picture.

### About this lesson

- **Learning objective:** We are learning to make small game pictures (icons) and a simple 2-frame wave.
- **Prior knowledge:** [Piskel Lesson 4: Slime Enemy](../lesson-04-slime-enemy/) (16 × 16 canvas, outline from a grid, Paint bucket, Add new frame, sprite sheet export)
- **File you need:** none. You start with a new sprite.
- **Time:** about one class period.

### Success criteria

- I can set up a 16 × 16 canvas with a pink grid.
- I can draw a heart with a shine from a numbered grid.
- I can export the heart as one PNG.
- I can start a second sprite and draw a flag on a pole.
- I can draw the flag's second frame so it waves and the pole stays still.
- I can save the flag and export a 2-frame sprite sheet.

### Key vocabulary

| Word | Meaning |
| --- | --- |
| **Icon** | A small picture that stands for something, like a heart for lives. |
| **Wave** | Moving the edges of the flag up and down between frames so it looks like it flaps. |

### Colour key

| Colour | Meaning |
| --- | --- |
| Green | Safe to change. Only changes how it looks. |
| Amber | Changes the size or frames. Use the value given. |
| Red | Breaks the import into Construct 3 if it's wrong. |

The **pole on columns 2 and 3** (Parts 4 and 5) is amber: it must be in the same place in both frames or the pole jumps. **Flag export Columns 2 · Rows 1** (Part 6) is red.

### Where things are

Same places as in [Piskel Lesson 3](../lesson-03-spinning-coin/): tools far left, **Frames** column and **Add new frame** left of the canvas, **Preview** top-right, **Resize** ![Resize icon](../../assets/piskel/icon-resize.png), **Settings** ![Settings icon: a gear](../../assets/piskel/icon-settings.png), **Save** ![Save icon: a floppy disk](../../assets/piskel/icon-save.png) and **Export** ![Export icon](../../assets/piskel/icon-export.png) icons down the far right edge, yellow **mouse position** bottom-right. Row and column numbers **count from 0**, like the yellow counter.

```brief
Part 1 · Set up Piskel
1 · Canvas | Create Sprite · Resize 16 × 16 | Plain grey background · pink grid
Part 2 · Draw the heart
2A · Outline | Pen #5A0A14 | outline grid rows 2–14
2B · Fill and shine | Bucket #E8283C | Pen #FFB0B8: (2, 4) (3, 4) (2, 5)
Part 3 · Save and export the heart
3 · Heart files | Save as .piskel: heart.piskel | Export PNG: Columns 1 · Rows 1 · 16 × 16
Part 4 · Flag frame 1
4A · New sprite | Reload piskelapp.com · Create Sprite | 16 × 16 · grid
4B · Pole | Stroke + Shift #8A8A96 cols 2 and 3, rows 2–15 | Pen #F0B428 knob: cols 2–3, rows 0–1
4C · Flag | Pen #1E1E28 outline · Bucket #E8283C
Part 5 · Flag frame 2
5 · Wave | Add new frame · same pole and knob | Outline the other way · Bucket · Preview 3 FPS
Part 6 · Save and export the flag
6 · Flag files | flag.piskel | Export PNG: Columns 2 · Rows 1 · 32 × 16
Extra · Finished early? (optional)
Broken heart | Right after Part 3 · Pen #5A0A14 | col 7 rows 6, 8, 10 · col 8 rows 7, 9, 11 | heart-broken.png
```

## Part 1 · Set up Piskel

| Setting | Value |
| --- | --- |
| Resize | 16 × 16 |
| Settings → Misc → Background | third square (plain light grey) |
| Settings → Grid | Enable grid · thinnest · every pixel · Pink |

1. Go to [piskelapp.com](https://www.piskelapp.com/) and click **Create Sprite**.
2. **Resize** ![Resize icon](../../assets/piskel/icon-resize.png): **16** and **16**, click **Resize** ![Resize icon](../../assets/piskel/icon-resize.png), close the panel.
3. **Settings** ![Settings icon: a gear](../../assets/piskel/icon-settings.png): **Misc** → third **Background** square; **Grid** → **Enable grid**, thinnest, every pixel, **Pink**. Close the panel. Pink lines show between every pixel.

- [ ] A 16 × 16 canvas with pink grid lines on a plain grey background

## Part 2 · Draw the heart

> **Both sides match, except the shine:** the heart's outline and red fill are mirror images (column 7 pairs with 8, 2 with 13; they add up to 15). Only the 3 pink shine pixels are on the left on purpose, as if light shines from the top-left.

| Part of the heart | Swatch | Colour code | Quick notes |
| --- | --- | --- | --- |
| Outline | 1 | **#5A0A14** | **Pen** ![Pen tool icon: a pencil](../../assets/piskel/icon-pen.png), copy the outline grid |
| Red | 2 | **#E8283C** | **(fill)** Bucket, inside the outline |
| Shine | 3 | **#FFB0B8** | **Pen** ![Pen tool icon: a pencil](../../assets/piskel/icon-pen.png), 3 pixels: (2, 4) (3, 4) (2, 5) |

> **Optional palette:** made a palette before? Make a **Heart** palette with these 3 codes the way you did in [Piskel Lesson 0, 1C](../lesson-00-three-platforms/), and click the swatch instead of pasting.

Click a colour code to copy it, click the code box in Piskel's colour chooser (the big primary square, far left), press **Ctrl+V**, then **Enter**.

### 2A · Outline

@figure img/heart-outline.png Heart · outline only · 16 × 16 · counts from 0, like Piskel

1. **Pen** ![Pen tool icon: a pencil](../../assets/piskel/icon-pen.png), size 1, colour **#5A0A14**.
2. Copy the outline. The two bumps start on **row 2** (columns 2 to 4 and 11 to 13). The dip in the middle is on **row 5** (columns 7 and 8). The point at the bottom is on **row 14** (columns 7 and 8).

### 2B · Fill and shine

@figure img/heart-grid.png Heart · 16 × 16 · counts from 0, like Piskel

1. **Paint bucket** ![Paint bucket icon](../../assets/piskel/icon-bucket.png), **#E8283C**: click inside the heart. Both bumps and the point turn red in one click.
2. **Pen** ![Pen tool icon: a pencil](../../assets/piskel/icon-pen.png), **#FFB0B8**: click **column 2, row 4**, **column 3, row 4** and **column 2, row 5**. A small pink shine appears on the top-left bump.

- [ ] The heart matches the picture
- [ ] One bucket click filled both bumps red
- [ ] The pink shine is on the left bump only

## Part 3 · Save and export the heart

| Export → PNG | Value |
| --- | --- |
| Columns | 1 |
| Rows | 1 |

1. **Save** ![Save icon: a floppy disk](../../assets/piskel/icon-save.png): Title **heart**, click **Save as .piskel**. **heart.piskel** downloads.
2. **Export** ![Export icon](../../assets/piskel/icon-export.png) → **PNG** tab. Check **Columns 1** and **Rows 1**. Under **Spritesheet file export**, click **Download**. Rename it **heart.png** if needed. It opens as one 16 × 16 heart.

- [ ] heart.piskel and heart.png are in Downloads
- [ ] heart.png is one 16 × 16 heart

## Part 4 · Flag frame 1

The flag is a new sprite, so you start a fresh canvas. The heart is safe in your Downloads folder.

| Part of the flag | Swatch | Colour code | Quick notes |
| --- | --- | --- | --- |
| Pole | 1 | **#8A8A96** | **Stroke** ![Stroke tool icon](../../assets/piskel/icon-stroke.png) + Shift, cols 2 and 3, rows 2–15 |
| Knob | 2 | **#F0B428** | **Pen** ![Pen tool icon: a pencil](../../assets/piskel/icon-pen.png), cols 2–3, rows 0–1 (4 pixels) |
| Flag outline | 3 | **#1E1E28** | **Pen** ![Pen tool icon: a pencil](../../assets/piskel/icon-pen.png), copy the grid |
| Flag | 4 | **#E8283C** | **(fill)** Bucket, inside the flag |

> **Optional palette:** make a **Flag** palette with these 4 codes the same way as the Heart palette.

### 4A · A new sprite

1. Go to [piskelapp.com](https://www.piskelapp.com/) again (click the link) and click **Create Sprite**. If the browser asks **Leave site?**, click **Leave**: the heart is already saved in Downloads. A blank canvas opens.
2. **Resize** ![Resize icon](../../assets/piskel/icon-resize.png) to **16 × 16**. Check the pink grid is still on (Piskel remembers your Settings in this browser). If it isn't, set it up again as in Part 1.

### 4B · Pole and knob

@figure img/flag-grid-1.png Flag · frame 1 · 16 × 16 · counts from 0, like Piskel

1. **Stroke tool** ![Stroke tool icon](../../assets/piskel/icon-stroke.png), colour **#8A8A96**. Hold **Shift** and drag down **column 2** from **row 2** to **row 15**. Do the same on **column 3**. A grey pole 2 pixels wide stands on the left.
2. **Pen** ![Pen tool icon: a pencil](../../assets/piskel/icon-pen.png), colour **#F0B428**: click the 4 knob pixels, **columns 2 and 3** on **rows 0 and 1**. A yellow knob sits on top of the pole.

### 4C · The flag

1. **Pen** ![Pen tool icon: a pencil](../../assets/piskel/icon-pen.png), colour **#1E1E28**: copy the flag's outline from the picture. The top edge steps down in the middle: **row 2** for columns 4 to 7, **row 3** for columns 8 to 11, **row 2** again for columns 12 to 14. The right side is **column 14**, rows 2 to 9. The bottom edge does the same: **row 9** for columns 4 to 7, **row 10** for columns 8 to 11, **row 9** for columns 12 to 14.
2. **Paint bucket** ![Paint bucket icon](../../assets/piskel/icon-bucket.png), **#E8283C**: click inside the flag. It fills red right up to the pole.

> **Pick the right one:** draw the pole **before** the bucket. The flag has no outline on the pole side, so without the pole the red pours out to the left.

- [ ] A grey pole with a yellow knob on columns 2 and 3
- [ ] A red flag whose top and bottom dip down in the middle

## Part 5 · Flag frame 2

In frame 2 the middle of the flag goes **up** instead of down. The pole and knob are exactly the same.

@figure img/flag-grid-2.png Flag · frame 2 · 16 × 16 · counts from 0, like Piskel

1. Click **Add new frame** (under the frame in the Frames column). A blank frame 2 appears.
2. Draw the pole and knob again exactly as in 4B: **Stroke** ![Stroke tool icon](../../assets/piskel/icon-stroke.png) + Shift **#8A8A96** on columns 2 and 3, rows 2 to 15; **Pen** ![Pen tool icon: a pencil](../../assets/piskel/icon-pen.png) **#F0B428** on columns 2 and 3, rows 0 and 1.
3. **Pen** ![Pen tool icon: a pencil](../../assets/piskel/icon-pen.png), **#1E1E28**: the top edge is now **row 3** for columns 4 to 7, **row 2** for columns 8 to 11, **row 3** for columns 12 to 14. The right side is **column 14**, rows 3 to 10. The bottom edge is **row 10** for columns 4 to 7, **row 9** for columns 8 to 11, **row 10** for columns 12 to 14.
4. **Paint bucket** ![Paint bucket icon](../../assets/piskel/icon-bucket.png), **#E8283C**: click inside the flag.
5. Set the **Preview** speed slider (top-right) to about **3 FPS**. The flag waves; the pole stays still.

- [ ] The Frames column shows 2 frames
- [ ] In frame 2 the middle of the flag is higher than the ends
- [ ] In the Preview the flag waves and the pole doesn't move

## Part 6 · Save and export the flag

@figure img/flag-big.png The finished flag sheet, shown 6 times bigger.

| Export → PNG | Value |
| --- | --- |
| Columns | 2 |
| Rows | 1 |

1. **Save** ![Save icon: a floppy disk](../../assets/piskel/icon-save.png): Title **flag**, **Save as .piskel**. **flag.piskel** downloads.
2. **Export** ![Export icon](../../assets/piskel/icon-export.png) → **PNG**: **Columns 2**, **Rows 1**, then **Download** under **Spritesheet file export**. Rename it **flag.png** if needed. It shows both flags side by side, 32 × 16.
3. **Hand in:** upload **heart.piskel**, **heart.png**, **flag.piskel** and **flag.png** to [Google Classroom](https://classroom.google.com/) (classroom.google.com).
4. **Next:** the heart goes into [Construct 3 Lesson 7: Three Lives and a Flash](../../construct3/three-lives/) and the flag into [Lesson 9: Reach the Flag](../../construct3/flag-you-win/), in [Construct 3](https://editor.construct.net/) (editor.construct.net).

- [ ] flag.piskel and flag.png are in Downloads
- [ ] flag.png shows 2 flags (32 × 16)
- [ ] All four files are uploaded to Google Classroom

## Extra · Finished early?

Optional. A broken heart for when you lose a life. Do this straight after Part 3, **before** you start the flag in Part 4, while the heart is still on the canvas.

1. **Pen** ![Pen tool icon: a pencil](../../assets/piskel/icon-pen.png), **#5A0A14**: draw a crack down the middle: **column 7** on rows 6, 8 and 10, and **column 8** on rows 7, 9 and 11.
2. **Save** ![Save icon: a floppy disk](../../assets/piskel/icon-save.png) with the Title **heart-broken** (**Save as .piskel**) and export it as **heart-broken.png** (Columns 1, Rows 1). Your first heart.png is already safe in Downloads.

## Troubleshooting

| Problem | Fix |
| --- | --- |
| Red fills the whole canvas | There's a gap in the outline. Ctrl+Z and close it with the Pen. |
| Only one bump of the heart is red | The dip on row 5 is closed off too far down. Check rows 5 and 6 against the picture. |
| Red pours out past the pole | Draw the pole before the bucket (4B). |
| The pole jumps in the Preview | Frame 2's pole isn't on columns 2 and 3, rows 2 to 15. |
| The flag PNG is one flag | Use **Spritesheet file export** with Columns 2 (Part 6). |
