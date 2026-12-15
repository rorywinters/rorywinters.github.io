---
title: Far Away Looks Small
program: Scratch
status: approved
foldintro: yes
blurb: Paint a sky-and-grass backdrop with a horizon, then make the cat shrink as it walks up toward the horizon and grow as it comes back, using one size formula. This is perspective, the trick 3D cameras do for you. About 30 minutes.
---
Things far away look smaller. You paint a horizon, then make the cat shrink as it walks "away" (up the screen) and grow as it walks toward you. One small formula turns a flat stage into a world with depth. In Godot and Unreal the camera does this by itself; here you build it. These steps are for Scratch 3 at [scratch.mit.edu](https://scratch.mit.edu).

**The Scratch series:** [0 Meet Scratch](../s1-meet-scratch/) · [1 Smooth moves](../s2-forever-and-if/) · [2 Walk animation](../s3-walk-animation/) · [3 Draw a shaded box](../s4-shaded-box/) · 4 Far away looks small (this lesson) · [5 Who's in front?](../s6-who-is-in-front/) · [6 The road comes to you](../s7-road-comes-to-you/) · [7 Dodge the barrels](../s8-dodge-the-barrels/) · [8 Score and speed](../s9-score-and-speed/) · [9 Title screen and game over](../s10-title-and-game-over/)

### About this lesson

- **Learning objective:** We are learning to fake depth by changing a sprite's size with its y position.
- **Prior knowledge:** [Draw a Shaded 3D Box](../s4-shaded-box/) (the depth-world project, the paint editor)
- **File you need:** your **depth-world.sb3** (in your **Downloads** folder) from Lesson 3. Don't have it? Download this one: [depth-world.sb3](../../assets/scratch/files/depth-world.sb3)
- **Time:** about 30 minutes

### Success criteria

- I can paint a backdrop with a sky, grass and a horizon.
- I can set up the four arrows, keep the cat on the grass and choose where it starts.
- I can set the cat's size from its y position so it shrinks as it walks away.
- I can give the crate the same size rule so it matches the cat.

### Key vocabulary

| Word | Meaning |
| --- | --- |
| **Backdrop** | The picture behind all the sprites. It belongs to the **Stage**, not a sprite. |
| **Horizon** | The line where the ground meets the sky. Far-away things sit near it. |
| **Perspective** | Far things look smaller and closer to the horizon. |
| **Depth (z)** | How near or far something is. Real 3D has an x, a y and a z; here the y position stands in for z. |
| **Formula** | A rule that works out a number, like size = 80 − y ÷ 2. |

### Colour key

| Colour | Meaning |
| --- | --- |
| Green | Safe to change. No real effect on speed. |
| Amber | Raises the load a little. Fine at the values given. |
| Red | Use with caution. Big effect on speed or memory. |

This lesson has no amber or red settings.

### Where things are

Same places as in [Lesson 3](../s4-shaded-box/), plus:

| Thing | Where on the screen |
| --- | --- |
| **Stage** pane | Far right of the sprite pane, with a small picture of the backdrop |
| **Backdrops** tab | Top-left, where **Costumes** ![Costumes tab](../../assets/scratch/icon-tab-costumes.png) was, once the Stage is selected |

```brief
Part 1 · Paint the horizon
1 · Backdrop | Stage pane → Backdrops tab | Sky #8FD3F5 (56, 42, 96) top third · grass #5AB04A (31, 58, 69) the rest
Part 2 · Walk the Cat on the Grass
2A · Arrows | flag → go to x 0 y 0 → forever | 4 arrow ifs: change x ±10 · change y ±10
2B · Start | go to x, y: any spot on the grass (here 0, −100) | Optional: add your walk cycle or screen wrap
2C · Stay on the grass | under the up if: if y > 60 → set y to 60 (match your horizon) | under the down if: if y < −120 → set y to −120
Part 3 · Shrink with distance
3 · Size | inside forever: set size to (80 − (y position ÷ 2)) | top 50% · bottom 140%
Part 4 · The crate too
4 · Copy | Drag a flag + set size script onto Crate | Crate at y −20 → about 90%
Extra · Finished early? (optional)
Slow far away | right: change x by (10 × size ÷ 100) · left: change x by (−10 × size ÷ 100)
```

## Part 1 · Paint the horizon

| Backdrop rectangle | Fill | Where |
| --- | --- | --- |
| Sky | **#8FD3F5**: **Color** `56`, **Saturation** `42`, **Brightness** `96` | top third of the canvas |
| Grass | **#5AB04A**: **Color** `31`, **Saturation** `58`, **Brightness** `69` | everything below the sky |

1. Choose **File → Load from your computer** ![File menu](../../assets/scratch/icon-menu-file.png) and open **depth-world.sb3** from your **Downloads** folder. Then click the project title box at the top of Scratch and change the name to `depth-world-2` (click the grey box to copy it, then press **Ctrl+V** in the title box).
   - **Didn't finish or save Lesson 3?** Click [depth-world.sb3](../../assets/scratch/files/depth-world.sb3) to download a ready-made one with the cat and the crate. It goes to your **Downloads** folder. Then do this step with that file.
2. Click the **Stage** pane, far right of the sprite pane. Click the **Backdrops** tab. A blank white backdrop opens in the paint editor. (Its name box still says **Costume**; that's normal.) The paler rectangle in the middle is the part that shows on the stage.
   - You don't need a new backdrop. If you clicked the round picture button under the Stage and got **backdrop2**, that's fine: paint on that one.
   ![The Backdrops tab with a blank backdrop open in the paint editor. The paler rectangle in the middle is the stage. The name box here says backdrop2; yours may say backdrop1](../../assets/scratch/shots/backdrops-tab-blank.png)
3. Click the **Rectangle** ![Rectangle](../../assets/scratch/icon-paint-tool-rectangle.png) tool. Set **Fill** ![Fill](../../assets/scratch/icon-paint-fill-colour.png) to **Color** `56`, **Saturation** `42`, **Brightness** `96` (**#8FD3F5**) and no outline. Check the top of the paint editor: blue Fill, red line through Outline. Then draw a light-blue rectangle across the whole top third of the stage area.
   ![The Fill pop-up with Color 56, Saturation 42 and Brightness 96: sky blue](../../assets/scratch/shots/fill-sliders-sky-blue.png)
   ![The Outline pop-up with the red-line swatch picked at the bottom left: no outline](../../assets/scratch/shots/outline-none.png)
   ![Ready to draw: Fill is sky blue and Outline has the red line through it](../../assets/scratch/shots/fill-sky-outline-none-ready.png)
   ![The sky drawn: a light-blue rectangle across the top third of the stage area, edge to edge, with a blue box around it because it is still picked](../../assets/scratch/shots/backdrop-sky-drawn.png)
4. Click an empty spot so the sky isn't picked, set **Fill** ![Fill](../../assets/scratch/icon-paint-fill-colour.png) to **Color** `31`, **Saturation** `58`, **Brightness** `69` (**#5AB04A**), then draw a green rectangle that fills everything underneath. Let it go past the canvas edges so no white shows. The line where they meet is your horizon.
   ![The finished backdrop: light-blue sky across the top third, green grass below, going a little past the edges of the stage area](../../assets/scratch/shots/backdrop-sky-and-grass.png)

- [ ] The stage shows sky on top and grass below, with no white gaps

## Part 2 · Walk the Cat on the Grass

### 2A · Set up the four arrows

This is the same loop as in [Lesson 1](../s2-forever-and-if/). Build it from memory if you can. It's simple on purpose, because the new idea comes in Part 3.

| if … then (inside **forever**) | Block inside |
| --- | --- |
| **key (right arrow) pressed?** ![key (space) pressed?](../../assets/scratch/icon-block-key-pressed.png) | **change x by** ![change x by (10)](../../assets/scratch/icon-block-change-x.png) `10` |
| **key (left arrow) pressed?** ![key (space) pressed?](../../assets/scratch/icon-block-key-pressed.png) | **change x by** ![change x by (10)](../../assets/scratch/icon-block-change-x.png) `-10` |
| **key (up arrow) pressed?** ![key (space) pressed?](../../assets/scratch/icon-block-key-pressed.png) | **change y by** ![change y by (10)](../../assets/scratch/icon-block-change-y.png) `10` |
| **key (down arrow) pressed?** ![key (space) pressed?](../../assets/scratch/icon-block-key-pressed.png) | **change y by** ![change y by (10)](../../assets/scratch/icon-block-change-y.png) `-10` |

1. Click the **cat** (**Sprite1**) in the sprite pane, then the **Code** ![Code tab](../../assets/scratch/icon-tab-code.png) tab.
2. Snap together **when green flag clicked** ![when green flag clicked](../../assets/scratch/icon-block-when-flag-clicked.png), **go to x: 0 y: 0** ![go to x: () y: ()](../../assets/scratch/icon-block-go-to-xy.png) and **forever** ![forever](../../assets/scratch/icon-block-forever.png).
3. Put the four **if** ![if < > then](../../assets/scratch/icon-block-if-then.png) blocks from the table inside **forever** ![forever](../../assets/scratch/icon-block-forever.png), one under the other.
   - Drop each new **if** ![if < > then](../../assets/scratch/icon-block-if-then.png) so it snaps under the **bottom arm** of the if above, not inside its mouth.
4. Click the **green flag** ![Green flag](../../assets/scratch/icon-green-flag.png) and hold each arrow. The cat walks, but it can walk right up into the sky. You fix that next.

```scratch
@shot ../../assets/scratch/shots/game-loop-four-arrows-10.png
when green flag clicked
go to x: 0 y: 0
forever
    if <key (right arrow) pressed?> then
        change x by 10
    if <key (left arrow) pressed?> then
        change x by -10
    if <key (up arrow) pressed?> then
        change y by 10
    if <key (down arrow) pressed?> then
        change y by -10
```

### 2B · Start wherever you want

The **go to x: y:** ![go to x: () y: ()](../../assets/scratch/icon-block-go-to-xy.png) block decides where the cat starts. You can pick any spot on the grass.

1. Drag the cat on the stage to a spot on the grass that you like.
2. Look at the **x** and **y** boxes in the sprite pane. Type those two numbers into **go to x: y:** ![go to x: () y: ()](../../assets/scratch/icon-block-go-to-xy.png).
3. Walk the cat away, then click the **green flag** ![Green flag](../../assets/scratch/icon-green-flag.png). It jumps back to your spot.

For a spot on the grass, keep **x** between `-200` and `200`, and **y** between `-120` and `60`. This lesson starts the cat at x `0`, y `-100`, near the bottom and close to you.

### 2C · Keep the cat on the grass

Add two more **if** ![if < > then](../../assets/scratch/icon-block-if-then.png) blocks. The first stops the cat at the horizon. The second stops it near the bottom of the stage.

| New if … then | Goes right under | Condition | Block inside |
| --- | --- | --- | --- |
| Horizon stop | the up-arrow if | **(y position) > (`60`)** | **set y to** ![set y to (0)](../../assets/scratch/icon-block-set-y.png) `60` |
| Ground stop | the down-arrow if | **(y position) < (`-120`)** | **set y to** ![set y to (0)](../../assets/scratch/icon-block-set-y.png) `-120` |

> **Your number may be different from 60.** It depends on where your sky and your grass meet. If you painted the horizon higher, use a bigger number. If you painted it lower, use a smaller one. To find yours, drag the cat until his feet are just below your horizon, and read **y** in the sprite pane. Use that number in both places.

1. Build the two ifs from the table. **( ) > ( )** ![( ) > (50)](../../assets/scratch/icon-block-greater-than.png) and **( ) < ( )** ![( ) < (50)](../../assets/scratch/icon-block-less-than.png) are in **Operators** ![Operators](../../assets/scratch/icon-cat-operators.png). **y position** ![y position](../../assets/scratch/icon-block-y-position.png) is at the bottom of Motion.
2. Snap each one right under its arrow if, still inside **forever** ![forever](../../assets/scratch/icon-block-forever.png). The down-arrow if moves down to make room.
   ![The finished walking script: the y > 60 stop under the up arrow, and the y < -120 stop under the down arrow](../../assets/scratch/shots/walk-on-grass-script.png)
3. Click the **green flag** ![Green flag](../../assets/scratch/icon-green-flag.png) and hold the up arrow, then the down arrow. The cat stays on the grass. If he stops too high or too low, change both `60`s and try again.

```scratch
@shot ../../assets/scratch/shots/walk-on-grass-script.png
when green flag clicked
go to x: 0 y: -100
forever
    if <key (right arrow) pressed?> then
        change x by 10
    if <key (left arrow) pressed?> then
        change x by -10
    if <key (up arrow) pressed?> then
        change y by 10
    if <(y position) > 60> then
        set y to 60
    if <key (down arrow) pressed?> then
        change y by -10
    if <(y position) < -120> then
        set y to -120
```

Your **go to x: y:** numbers can be different. That's your own starting spot.

**Want more?** Bring in anything you made before: facing left and right or moving legs from [Lesson 2](../s3-walk-animation/), or the left and right screen wrap from [Lesson 1](../s2-forever-and-if/). It's up to you. Everything after this works with the simple cat.

- [ ] The cat walks in all four directions and stays on the grass
- [ ] The green flag puts the cat on the starting spot you picked

## Part 3 · Shrink with distance

| Add inside **forever** ![forever](../../assets/scratch/icon-block-forever.png) (last) | Block |
| --- | --- |
| Size | **set size to ( (`80`) − ( (y position) / (`2`) ) ) %** ![set size to (100) %](../../assets/scratch/icon-block-set-size.png) |

1. Drag **set size to (100) %** ![set size to (100) %](../../assets/scratch/icon-block-set-size.png) (Looks) into the forever loop, under the ground stop if (last in the loop).
2. From **Operators** ![Operators](../../assets/scratch/icon-cat-operators.png), drag **( ) − ( )** into its white oval. Type `80` on the left.
3. Drag **( ) / ( )** ![( ) / ( )](../../assets/scratch/icon-block-divide.png) into the right side of the minus. Drag **y position** ![y position](../../assets/scratch/icon-block-y-position.png) (Motion) into its left space and type `2` on the right.
4. Click the green flag. Walk up: the cat shrinks into the distance. Walk down: it grows toward you.
   ![The cat at the horizon: small and far away, beside the crate. The crate is still its full size; that changes in Part 4](../../assets/scratch/shots/cat-small-at-horizon.png)

How the formula works:

| Cat's y position | 80 − (y ÷ 2) | Size |
| --- | --- | --- |
| `60` (at the horizon) | 80 − 30 | 50% |
| `0` (halfway) | 80 − 0 | 80% |
| `-100` (the start) | 80 + 50 | 130% |
| `-120` (the ground stop) | 80 + 60 | 140% |

**Try it: change the `2`.** A smaller number makes the change more dramatic. A bigger number makes it gentler. If you change it, use the same number for the crate in Part 4.

| Divide by | At the horizon | At the ground stop | Feel |
| --- | --- | --- | --- |
| `2` | 50% | 140% | dramatic (this lesson) |
| `3` | 60% | 120% | medium |
| `4` | 65% | 110% | gentle |

You can change the `80` too. It makes the cat bigger or smaller everywhere: try `100` for a big cat or `60` for a small one.

```scratch
@shot ../../assets/scratch/shots/shrink-with-distance-script.png
when green flag clicked
go to x: 0 y: -100
forever
    if <key (right arrow) pressed?> then
        change x by 10
    if <key (left arrow) pressed?> then
        change x by -10
    if <key (up arrow) pressed?> then
        change y by 10
    if <(y position) > 60> then
        set y to 60
    if <key (down arrow) pressed?> then
        change y by -10
    if <(y position) < -120> then
        set y to -120
    set size to ((80) - ((y position) / (2))) %
```

- [ ] The cat is small near the horizon and big at the bottom of the stage

## Part 4 · The crate too

| Crate's script | Blocks |
| --- | --- |
| Size | **when green flag clicked** ![when green flag clicked](../../assets/scratch/icon-block-when-flag-clicked.png) → **go to x:** `-120` **y:** `-20` → **set size to ( 80 − (y position ÷ 2) ) %** ![set size to (100) %](../../assets/scratch/icon-block-set-size.png) |

1. In the cat's code, drag a new **when green flag clicked** ![when green flag clicked](../../assets/scratch/icon-block-when-flag-clicked.png) into an empty spot and build this little script under it: **go to x: y:** ![go to x: () y: ()](../../assets/scratch/icon-block-go-to-xy.png) → **set size to ( 80 − (y position ÷ 2) ) %** ![set size to (100) %](../../assets/scratch/icon-block-set-size.png). The go to fills in the cat's own x and y; you change them on the crate in step 4.
2. Drag that little script onto the **Crate** in the sprite pane and let go when the crate wiggles. That copies it to the crate. (The picture shows a `3` in the formula. Yours has a `2`.)
   ![The little script held over the Crate thumbnail in the sprite pane: the thumbnail lights up, so let go now. This picture has a 3 in the formula; yours has a 2](../../assets/scratch/shots/drag-script-onto-crate-thumbnail.png)
3. Drag the little script left on the cat back to the block palette to delete it. Don't skip this: if it stays, the cat jumps to that spot every time you click the green flag.
4. Click the **Crate**. Change its **go to x: y:** ![go to x: () y: ()](../../assets/scratch/icon-block-go-to-xy.png) to x `-120`, y `-20`.
5. Click the green flag. Walk the cat up past the crate and back down. They now look like they're on the same ground, and the cat is bigger than the crate only when it's in front of it.
6. Save it: click the project title box at the top of Scratch and change the name to `depth-world-2`. (Click the grey box to copy the name, then click in the title box and press **Ctrl+V**.) Then choose **File → Save to your computer** ![File menu](../../assets/scratch/icon-menu-file.png). Your file **depth-world-2.sb3** goes to your **Downloads** folder. The grey box only copies the name. It doesn't download anything.

```scratch
@shot ../../assets/scratch/shots/crate-size-script.png
when green flag clicked
go to x: -120 y: -20
set size to ((80) - ((y position) / (2))) %
```

- [ ] The crate has its own size script and sits at about 90%
- [ ] **depth-world-2.sb3** is saved

## Extra · Finished early?

Optional. Far-away things also look slower. In the cat's right-arrow if, change the `10` to **( (`10`) × (size) ) / (`100`)**, and in the left-arrow if change the `-10` to **( (`-10`) × (size) ) / (`100`)**, using **size** ![size](../../assets/scratch/icon-block-size.png) from Looks. The cat walks sideways slower near the horizon.

## Troubleshooting

| Problem | Fix |
| --- | --- |
| The backdrop has white edges | Make the grass rectangle go past the canvas edges. |
| You painted on the cat, not the backdrop | Undo, click the **Stage** pane first, then **Backdrops**. |
| The cat grows walking up | The minus is the wrong way round. Make it 80 **−** (y ÷ 2), with 80 on the left. |
| The cat never changes size | **set size** is outside the forever loop. Drag it inside. |
| I can't find my **depth-world.sb3** | Download the ready-made [depth-world.sb3](../../assets/scratch/files/depth-world.sb3) and open that one. |
| The script didn't copy to the crate | Hold the script over the **Crate** thumbnail until it wiggles, then let go. |
| The cat jumps to a strange spot on the green flag | The copy of the crate's script is still on the cat. Drag it to the block palette. |
| An if is stuck inside another if | Drag it out and drop it under the **bottom arm** of the if above. Compare with the Code Hint. |
| The cat walks off the bottom | Add the ground stop: **y position < -120** → **set y to -120** ![set y to (0)](../../assets/scratch/icon-block-set-y.png). |
| The cat walks into the sky | Check the horizon if: **y position > 60** → **set y to 60** ![set y to (0)](../../assets/scratch/icon-block-set-y.png). |
