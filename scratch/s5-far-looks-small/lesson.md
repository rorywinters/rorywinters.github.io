---
title: Far Away Looks Small
program: Scratch
foldintro: yes
blurb: Paint a sky-and-grass backdrop with a horizon, then make the cat shrink as it walks up toward the horizon and grow as it comes back, using one size formula. This is perspective, the trick 3D cameras do for you. About 30 minutes.
---
Things far away look smaller. You paint a horizon, then make the cat shrink as it walks "away" (up the screen) and grow as it walks toward you. One small formula turns a flat stage into a world with depth. In Godot and Unreal the camera does this by itself; here you build it. These steps are for Scratch 3 at [scratch.mit.edu](https://scratch.mit.edu).

**The Scratch series:** [0 Meet Scratch](../s1-meet-scratch/) · [1 Smooth moves](../s2-forever-and-if/) · [2 Walk animation](../s3-walk-animation/) · [3 Draw a shaded box](../s4-shaded-box/) · 4 Far away looks small (this lesson) · [5 Who's in front?](../s6-who-is-in-front/) · [6 The road comes to you](../s7-road-comes-to-you/) · [7 Dodge the barrels](../s8-dodge-the-barrels/) · [8 Score and speed](../s9-score-and-speed/) · [9 Title screen and game over](../s10-title-and-game-over/)

### About this lesson

- **Learning objective:** We are learning to fake depth by changing a sprite's size with its y position.
- **Prior knowledge:** [Draw a Shaded 3D Box](../s4-shaded-box/) (the depth-world project, the paint editor)
- **File you need:** your `depth-world.sb3` from Lesson 3
- **Time:** about 30 minutes

### Success criteria

- I can paint a backdrop with a sky, grass and a horizon.
- I can rebuild the movement loop and keep the cat below the horizon.
- I can set the cat's size from its y position so it shrinks as it walks away.
- I can give the crate the same size rule so it matches the cat.

### Key vocabulary

| Word | Meaning |
| --- | --- |
| **Backdrop** | The picture behind all the sprites. It belongs to the **Stage**, not a sprite. |
| **Horizon** | The line where the ground meets the sky. Far-away things sit near it. |
| **Perspective** | Far things look smaller and closer to the horizon. |
| **Depth (z)** | How near or far something is. Real 3D has an x, a y and a z; here the y position stands in for z. |
| **Formula** | A rule that works out a number, like size = 80 − y ÷ 3. |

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
1 · Backdrop | Stage pane → Backdrops tab | Sky #8FD3F5 top third · grass #5AB04A the rest
Part 2 · Walk the cat
2 · Loop | flag → go to x 0 y −100 → set rotation style left-right → forever | 4 arrow ifs (4) · if y > 40 → set y to 40
Part 3 · Shrink with distance
3 · Size | inside forever: set size to (80 − (y position ÷ 3)) | top 67% · bottom 140%
Part 4 · The crate too
4 · Copy | Drag a flag + set size script onto Crate | Crate at y −20 → about 87%
Extra · Finished early? (optional)
Slow far away | change y by 3 · change x by (4 × size ÷ 100)
```

## Part 1 · Paint the horizon

| Backdrop rectangle | Fill | Where |
| --- | --- | --- |
| Sky | **#8FD3F5** | top third of the canvas |
| Grass | **#5AB04A** | everything below the sky |

1. Open `depth-world.sb3` and name it `depth-world-2`.
2. Click the **Stage** pane, far right of the sprite pane. Click the **Backdrops** tab. A blank white backdrop opens in the paint editor.
3. With the **Rectangle** ![Rectangle](../../assets/scratch/icon-paint-tool-rectangle.png) tool and no outline, draw a light-blue rectangle across the whole top third of the canvas.
4. Draw a green rectangle that fills everything underneath. Let it go past the canvas edges so no white shows. The line where they meet is your horizon.

- [ ] The stage shows sky on top and grass below, with no white gaps

## Part 2 · Walk the cat

| Cat's script | Blocks |
| --- | --- |
| Start | **when green flag clicked** ![when green flag clicked](../../assets/scratch/icon-block-when-flag-clicked.png) → **go to x:** `0` **y:** `-100` → **set rotation style [left-right]** ![set rotation style (left-right)](../../assets/scratch/icon-block-set-rotation-style.png) → **forever** ![forever](../../assets/scratch/icon-block-forever.png) |
| Inside forever | the four arrow-key **if** ![if < > then](../../assets/scratch/icon-block-if-then.png) blocks from [Lesson 1](../s2-forever-and-if/#part2), using `4` and `-4` |
| Horizon stop | **if < (y position) > (`40`) > then** ![if < > then](../../assets/scratch/icon-block-if-then.png) → **set y to** ![set y to (0)](../../assets/scratch/icon-block-set-y.png) `40` |

1. Click the **cat** in the sprite pane and the **Code** ![Code tab](../../assets/scratch/icon-tab-code.png) tab.
2. Build the script in the table. It's the same loop as Lesson 1. The horizon stop keeps the cat from walking up into the sky.
3. Click the green flag and walk around. The cat stays below the horizon, but it's the same size everywhere. It looks like it's floating up the screen, not walking away.

- [ ] The cat walks in all four directions and stops at the horizon

## Part 3 · Shrink with distance

| Add inside **forever** ![forever](../../assets/scratch/icon-block-forever.png) (last) | Block |
| --- | --- |
| Size | **set size to ( (`80`) − ( (y position) / (`3`) ) ) %** ![set size to (100) %](../../assets/scratch/icon-block-set-size.png) |

1. Drag **set size to (100) %** ![set size to (100) %](../../assets/scratch/icon-block-set-size.png) (Looks) into the forever loop, under the horizon if.
2. From **Operators** ![Operators](../../assets/scratch/icon-cat-operators.png), drag **( ) − ( )** into its white oval. Type `80` on the left.
3. Drag **( ) / ( )** ![( ) / ( )](../../assets/scratch/icon-block-divide.png) into the right side of the minus. Drag **y position** ![y position](../../assets/scratch/icon-block-y-position.png) (Motion) into its left space and type `3` on the right.
4. Click the green flag. Walk up: the cat shrinks into the distance. Walk down: it grows toward you.

How the formula works:

| Cat's y position | 80 − (y ÷ 3) | Size |
| --- | --- | --- |
| `40` (at the horizon) | 80 − 13 | 67% |
| `-100` (start) | 80 + 33 | 113% |
| `-180` (bottom edge) | 80 + 60 | 140% |

- [ ] The cat is small near the horizon and big at the bottom of the stage

## Part 4 · The crate too

| Crate's script | Blocks |
| --- | --- |
| Size | **when green flag clicked** ![when green flag clicked](../../assets/scratch/icon-block-when-flag-clicked.png) → **go to x:** `-120` **y:** `-20` → **set size to ( 80 − (y position ÷ 3) ) %** ![set size to (100) %](../../assets/scratch/icon-block-set-size.png) |

1. In the cat's code, drag a new **when green flag clicked** ![when green flag clicked](../../assets/scratch/icon-block-when-flag-clicked.png) into an empty spot and build just the first and last rows of the table.
2. Drag that little script onto the **Crate** in the sprite pane and let go when the crate wiggles. That copies it to the crate. Delete the copy left on the cat.
3. Click the **Crate**. Change the **go to** ![go to (random position)](../../assets/scratch/icon-block-go-to-random.png) to x `-120`, y `-20`.
4. Click the green flag. Walk the cat up past the crate and back down. They now look like they're on the same ground, and the cat is bigger than the crate only when it's in front of it.
5. Save `depth-world-2.sb3`.

- [ ] The crate has its own size script and sits at about 87%
- [ ] **depth-world-2.sb3** is saved

## Extra · Finished early?

Optional. Far-away things also look slower. In the cat's left and right ifs, change the `4` to **( (`4`) × (size) ) / (`100`)** using **size** ![size](../../assets/scratch/icon-block-size.png) from Looks. The cat walks sideways slower near the horizon.

## Troubleshooting

| Problem | Fix |
| --- | --- |
| The backdrop has white edges | Make the grass rectangle go past the canvas edges. |
| You painted on the cat, not the backdrop | Undo, click the **Stage** pane first, then **Backdrops**. |
| The cat grows walking up | The minus is the wrong way round. It should be 80 **−** (y ÷ 3), with 80 on the left. |
| The cat never changes size | **set size** is outside the forever loop. Drag it inside. |
| The script didn't copy to the crate | Let go only when the crate thumbnail wiggles. |
| The cat walks into the sky | Check the horizon if: **y position > 40** → **set y to 40** ![set y to (0)](../../assets/scratch/icon-block-set-y.png). |
