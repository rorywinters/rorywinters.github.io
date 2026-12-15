---
title: Who's in Front?
program: Scratch
status: approved
foldintro: yes
blurb: Make the cat walk behind the crate when it's farther away and in front when it's closer, by comparing y positions and changing layers. Then fade far things into the haze. This is depth sorting, which 3D engines do automatically. About 25 minutes.
---
Walk your cat up past the crate and something looks wrong: it's always drawn on top, even when it should be behind. You fix it by checking who is farther away and changing the drawing order. 3D engines do this for every pixel with a **depth buffer**; in Scratch you do it with one if block. These steps are for Scratch 3 at [scratch.mit.edu](https://scratch.mit.edu).

**The Scratch series:** [0 Meet Scratch](../s1-meet-scratch/) · [1 Smooth moves](../s2-forever-and-if/) · [2 Walk animation](../s3-walk-animation/) · [3 Draw a shaded box](../s4-shaded-box/) · [4 Far away looks small](../s5-far-looks-small/) · 5 Who's in front? (this lesson) · [6 The road comes to you](../s7-road-comes-to-you/) · [7 Dodge the barrels](../s8-dodge-the-barrels/) · [8 Score and speed](../s9-score-and-speed/) · [9 Title screen and game over](../s10-title-and-game-over/)

### About this lesson

- **Learning objective:** We are learning to sort sprites by depth so nearer things are drawn in front.
- **Prior knowledge:** [Far Away Looks Small](../s5-far-looks-small/) (the size formula, y as depth)
- **File you need:** your **depth-world-2.sb3** (in your **Downloads** folder) from Lesson 4. Don't have it? Download this one: [depth-world-2.sb3](../../assets/scratch/files/depth-world-2.sb3)
- **Time:** about 25 minutes

### Success criteria

- I can see the layer problem and explain why it happens.
- I can read another sprite's y position with the **of** block.
- I can switch the cat between the front and back layer so it walks behind the crate.

### Key vocabulary

| Word | Meaning |
| --- | --- |
| **Layer** | Scratch draws sprites in order, like sheets of paper. The front layer is drawn last, on top. |
| **Depth sorting** | Drawing far things first and near things last, so near things cover far ones. |
| **Depth buffer** | How 3D engines sort: they remember how far away every pixel is and keep the nearest. |
| **Sensing "of" block** | Reads a value, like y position, from a different sprite. |

### Colour key

| Colour | Meaning |
| --- | --- |
| Green | Safe to change. No real effect on speed. |
| Amber | Raises the load a little. Fine at the values given. |
| Red | Use with caution. Big effect on speed or memory. |

This lesson has no amber or red settings.

### Where things are

Same places as in [Lesson 3](../s4-shaded-box/). The **( backdrop # ) of ( Stage )** ![(backdrop #) of (Stage)](../../assets/scratch/icon-block-of-stage.png) block is near the bottom of **Sensing** ![Sensing](../../assets/scratch/icon-cat-sensing.png) (light blue).

```brief
Part 1 · See the problem
1 · Look | Load depth-world-2.sb3 · Title depth-world-3 | Walk the cat just below the crate: it hides behind it
Part 2 · Ask the crate where it is
2 · One block | Sensing: (backdrop #) of (Stage) → change to (y position) of (Crate) | Click it: −20. Used in Part 3
Part 3 · Sort the layers
3 · Sort | in the cat's forever: if y position < (y position of Crate) | go to front layer · else go to back layer · save depth-world-3.sb3
Extra · Finished early? (optional)
Haze | in forever: set ghost effect to ((y position + 180) ÷ 6)
```

## Part 1 · See the problem

1. Choose **File → Load from your computer** ![File menu](../../assets/scratch/icon-menu-file.png) and open **depth-world-2.sb3** from your **Downloads** folder. Then click the project title box at the top of Scratch and change the name to `depth-world-3` (click the grey box to copy it, then press **Ctrl+V** in the title box).
   - **Didn't finish or save Lesson 4?** Click [depth-world-2.sb3](../../assets/scratch/files/depth-world-2.sb3) to download a ready-made one. It goes to your **Downloads** folder. Then do this step with that file.
2. Click the green flag. Walk the cat to just **below** the crate (nearer to you), then left and right across it.
3. The near cat disappears **behind** the crate. That's wrong: it's closer to you, so it should be in front.

Scratch draws sprites in layers. The crate was painted and dragged after the cat, so it sits on the top layer and covers the cat wherever it walks. Scratch knows nothing about near and far; you have to tell it.

- [ ] You can see the near cat hidden behind the crate

## Part 2 · Ask the crate where it is

**Why you need this:** to know if the cat is in front of the crate or behind it, you compare their y positions. Lower on the stage means closer to you. The cat knows its own y, but not the crate's. This one block asks the crate: **"What's your y position?"**

Nothing happens on the stage in this part. You make one block, test it, and use it in Part 3.

1. Click the **cat** in the sprite pane. Click **Sensing** ![Sensing](../../assets/scratch/icon-cat-sensing.png) and scroll near the bottom. Drag **(backdrop #) of (Stage)** ![(backdrop #) of (Stage)](../../assets/scratch/icon-block-of-stage.png) into an empty spot in the code area. Right now it asks the Stage a question.
2. Click the **right** ▼ and change **Stage** to **Crate**. Now it asks the crate. (Do this side first. The list on the left changes to match.)
3. Click the **left** ▼ and choose **y position** ![y position](../../assets/scratch/icon-block-y-position.png). Read the block out loud: "y position of Crate".
4. Test it. Click the word **of** in the middle of the block. A bubble pops up with the crate's answer: `-20`, the y you gave it in Lesson 4.
   ![The loose (y position) of (Crate) block with its -20 bubble showing](../../assets/scratch/shots/y-position-of-crate-bubble.png)
5. Leave the block where it is. You drop it into an **if** in Part 3.

- [ ] The block says **y position of Crate**
- [ ] Clicking the word **of** shows `-20`

## Part 3 · Sort the layers

| Add inside the cat's **forever** ![forever](../../assets/scratch/icon-block-forever.png) | Blocks |
| --- | --- |
| Sort | **if < (y position) < ( (y position) of (Crate) ) > then** ![if < > then](../../assets/scratch/icon-block-if-then.png) → **go to [front] layer** ![go to (front) layer](../../assets/scratch/icon-block-go-to-layer.png) **else** ![if < > then / else](../../assets/scratch/icon-block-if-then-else.png) → **go to [back] layer** ![go to (front) layer](../../assets/scratch/icon-block-go-to-layer.png) |

1. Drag **if < > then else** ![if < > then / else](../../assets/scratch/icon-block-if-then-else.png) (Control) into an empty spot in the cat's code area.
2. Put **( ) < ( )** ![( ) < (50)](../../assets/scratch/icon-block-less-than.png) (Operators) in its hole. Put the cat's own **y position** ![y position](../../assets/scratch/icon-block-y-position.png) (Motion) on the left, and your **(y position) of (Crate)** ![(backdrop #) of (Stage)](../../assets/scratch/icon-block-of-stage.png) block on the right. Now it asks: "Is the cat lower than the crate?" If yes, he's closer to you.
   ![The if-else with its question filled in: y position < y position of Crate. Both gaps are still empty](../../assets/scratch/shots/who-is-in-front-if-else-empty.png)
3. In the top mouth, put **go to [front] layer** ![go to (front) layer](../../assets/scratch/icon-block-go-to-layer.png) (Looks).
4. In the **else** ![if < > then / else](../../assets/scratch/icon-block-if-then-else.png) mouth, put another **go to [front] layer** ![go to (front) layer](../../assets/scratch/icon-block-go-to-layer.png) and change it to **back**. Check it: the top one says **front**, the bottom one says **back**.
   ![The finished if-else: if y position < (y position of Crate) then go to front layer, else go to back layer](../../assets/scratch/shots/who-is-in-front-if-else-layers.png)
5. Drag the whole if-else to the very bottom of the cat's **forever** ![forever](../../assets/scratch/icon-block-forever.png), under **set size to**.
   ![The cat's whole script: the new if-else is last inside forever, under set size to](../../assets/scratch/shots/who-is-in-front-full-script.png)
6. Click the green flag. Walk above the crate: the cat goes behind it. Walk below: the cat is in front.
   ![Cat above the crate (y 8): smaller, and hidden behind the crate](../../assets/scratch/shots/who-is-in-front-cat-behind.png)
   ![Cat below the crate (y -84): bigger, and drawn in front of the crate](../../assets/scratch/shots/who-is-in-front-cat-in-front.png)
7. Save it: click the project title box at the top of Scratch and change the name to `depth-world-3`. (Click the grey box to copy the name, then click in the title box and press **Ctrl+V**.) Then choose **File → Save to your computer** ![File menu](../../assets/scratch/icon-menu-file.png). Your file **depth-world-3.sb3** goes to your **Downloads** folder. The grey box only copies the name. It doesn't download anything.

A lower y is nearer to you, so if the cat's y is lower than the crate's, the cat is nearer and goes in front. The backdrop always stays at the very back.

Your walking blocks from Lesson 4 stay the same. Only the **if-else** at the bottom is new. This script has the slower-far-away steps from the Lesson 4 Extra. If yours says plain `10` and `-10`, that's fine too.

```scratch
@shot ../../assets/scratch/shots/who-is-in-front-full-script.png
when green flag clicked
go to x: 0 y: -100
forever
    if <key (right arrow) pressed?> then
        change x by (((10) * (size)) / (100))
    if <key (left arrow) pressed?> then
        change x by (((-10) * (size)) / (100))
    if <key (up arrow) pressed?> then
        change y by 10
    if <(y position) > 60> then
        set y to 60
    if <key (down arrow) pressed?> then
        change y by -10
    if <(y position) < -120> then
        set y to -120
    set size to ((80) - ((y position) / (2))) %
    if <(y position) < ([y position] of (Crate))> then
        go to (front) layer
    else
        go to (back) layer
```

- [ ] Above the crate, the cat walks behind it
- [ ] Below the crate, the cat walks in front of it
- [ ] Saved as **depth-world-3.sb3**

## Extra · Finished early? Add haze

Optional. Far-off things look hazy. The **ghost** effect makes a sprite see-through, so the cat fades a little as he walks toward the horizon.

| Add at the very bottom of the cat's **forever** ![forever](../../assets/scratch/icon-block-forever.png) | Block |
| --- | --- |
| Haze | **set [ghost] effect to ( ( (y position) + (`180`) ) / (`6`) )** ![set (color) effect to (0)](../../assets/scratch/icon-block-set-effect.png) |

1. Drag **set [color] effect to** ![set (color) effect to (0)](../../assets/scratch/icon-block-set-effect.png) (Looks) under the if-else, last inside **forever** ![forever](../../assets/scratch/icon-block-forever.png). Click its ▼ and change **color** to **ghost**.
2. Build the formula with the green blocks: **( ) / ( )** on the outside with `6` on the right, and **( ) + ( )** in its left side with **y position** and `180`. Drop it into the white oval.
3. Click the green flag and walk up. The cat fades as he gets farther away.
4. Give the **Crate** the same block, under its **set size to**. Now they match.

**Try these:** the `6` sets how fast the haze grows (smaller = more dramatic). The `180` makes the whole cat paler or less pale. Ghost `0` is solid, `100` is invisible.

| Formula | Near the bottom | At the horizon | Feel |
| --- | --- | --- | --- |
| ((y position) + `180`) / `6` | 10 | 40 | gentle (start here) |
| ((y position) + `180`) / `4` | 15 | 60 | stronger |
| ((y position) + `180`) / `3` | 20 | 80 | dramatic |
| ((y position) + `120`) / `2` | 0 | 90 | biggest: solid up close, ghostly far away |

```scratch
@shot ../../assets/scratch/shots/who-is-in-front-haze-full-script.png
when green flag clicked
go to x: 0 y: -100
forever
    if <key (right arrow) pressed?> then
        change x by (((10) * (size)) / (100))
    if <key (left arrow) pressed?> then
        change x by (((-10) * (size)) / (100))
    if <key (up arrow) pressed?> then
        change y by 10
    if <(y position) > 60> then
        set y to 60
    if <key (down arrow) pressed?> then
        change y by -10
    if <(y position) < -120> then
        set y to -120
    set size to ((80) - ((y position) / (2))) %
    if <(y position) < ([y position] of (Crate))> then
        go to (front) layer
    else
        go to (back) layer
    set [ghost] effect to (((y position) + (180)) / (6))
```

- [ ] The cat fades a little as he walks toward the horizon

## Troubleshooting

| Problem | Fix |
| --- | --- |
| I can't find my **depth-world-2.sb3** | Download the ready-made [depth-world-2.sb3](../../assets/scratch/files/depth-world-2.sb3) and open that one. |
| The **of** block shows the wrong number | Check the right dropdown says **Crate** and the left says **y position** ![y position](../../assets/scratch/icon-block-y-position.png). |
| The cat is always in front of the crate | Both blocks say **front**. Change the one under **else** to **back**. |
| The cat is behind the crate when it's below it | The **<** is the wrong way round, or front and back are swapped. |
| The cat flickers in front and behind | The cat's feet line up with the crate's. Walk a bit higher or lower; that's the swap point. |
| The cat went behind the grass | It can't: the backdrop is always last. If the cat vanished, check it's not hidden behind the crate. |
| The whole cat turned see-through | The ghost value is too high. Check the formula adds 180 and divides by 6. |
