---
title: The Road Comes to You
program: Scratch
foldintro: yes
blurb: Start a fake-3D driving game. Paint a road that narrows to the horizon, then use clones to send white stripes rushing toward you, speeding up and growing as they get closer. About 35 minutes.
---
You start the driving game you'll finish in Lesson 9. Old arcade racers didn't move the car forward; they moved the road toward the player. You paint a road that narrows to the horizon, then make white stripes that start tiny far away and grow and speed up as they come at you. These steps are for Scratch 3 at [scratch.mit.edu](https://scratch.mit.edu).

**The Scratch series:** [0 Meet Scratch](../s1-meet-scratch/) · [1 Smooth moves](../s2-forever-and-if/) · [2 Walk animation](../s3-walk-animation/) · [3 Draw a shaded box](../s4-shaded-box/) · [4 Far away looks small](../s5-far-looks-small/) · [5 Who's in front?](../s6-who-is-in-front/) · 6 The road comes to you (this lesson) · [7 Dodge the barrels](../s8-dodge-the-barrels/) · [8 Score and speed](../s9-score-and-speed/) · [9 Title screen and game over](../s10-title-and-game-over/)

### About this lesson

- **Learning objective:** We are learning to use clones and a perspective formula to make a road that moves toward the player.
- **Prior knowledge:** [Who's in Front?](../s6-who-is-in-front/) (y as depth, the size formula, painting backdrops)
- **File you need:** none. You start a new project, which you keep using in Lessons 7 to 9.
- **Time:** about 35 minutes

### Success criteria

- I can paint a road that narrows toward the horizon.
- I can paint a small stripe sprite centred on its canvas.
- I can make the stripe hide itself and create clones over and over.
- I can make each clone move down, speed up and grow, then delete itself at the bottom.

### Key vocabulary

| Word | Meaning |
| --- | --- |
| **Clone** | A copy of a sprite made while the project runs. It runs its own scripts. |
| **Spawn** | Making a new object while the game runs. Unreal and Godot spawn objects the same way. |
| **repeat until** ![repeat until < >](../../assets/scratch/icon-block-repeat-until.png) | A loop that keeps going until its condition becomes true. |
| **Vanishing point** | The spot on the horizon where the edges of the road meet. |

### Colour key

| Colour | Meaning |
| --- | --- |
| Green | Safe to change. No real effect on speed. |
| Amber | Raises the load a little. Fine at the values given. |
| Red | Use with caution. Big effect on speed or memory. |

**Wait** in the clone loop (Part 3) is red: below **0.2** seconds, the clones pile up and the project slows. Scratch stops making clones at 300.

### Where things are

Same places as in [Lesson 3](../s4-shaded-box/) and [Lesson 4](../s5-far-looks-small/). The clone blocks are at the bottom of **Control** ![Control](../../assets/scratch/icon-cat-control.png) (orange).

```brief
Part 1 · New project and the road
1A · Start | Create · Title barrel-run | Delete the cat (right-click → delete)
1B · Backdrop | Sky #8FD3F5 top third · grass #5AB04A | Road #555555 rectangle · Reshape top corners together at the middle
Part 2 · The stripe sprite
2 · Stripe | Paint · name Stripe | White rectangle about 10 wide × 30 tall · centred
Part 3 · Spawn clones
3 · Spawner | flag → hide → forever | create clone of myself · wait 0.4 (red)
Part 4 · Rush toward you
4 · Clone | when I start as a clone → go to x 0 y 60 → show | repeat until y < −170: change y by ((y − 70) ÷ 12) · set size to (70 − y) | delete this clone
Extra · Finished early? (optional)
Side posts | Duplicate Stripe → Post · x = (70 − y) × 1.2
```

## Part 1 · New project and the road

### 1A · Start and remove the cat

1. At [scratch.mit.edu](https://scratch.mit.edu), click **Create**. Name it `barrel-run`.
2. Right-click the cat in the sprite pane and choose **delete**. This game uses sprites you draw.

### 1B · Paint the road

| Backdrop rectangle | Fill | Shape |
| --- | --- | --- |
| Sky | **#8FD3F5** | top third, edge to edge |
| Grass | **#5AB04A** | the rest, edge to edge |
| Road | **#555555** | wide at the bottom, top corners pulled together at the horizon |

1. Click the **Stage** pane, then **Backdrops**. Paint the sky and grass the same way as [Lesson 4](../s5-far-looks-small/#part1).
2. Draw a dark grey rectangle from the horizon to the bottom, as wide as the whole canvas.
3. With **Reshape** ![Reshape tool](../../assets/scratch/icon-paint-tool-reshape.png), drag its **top-left** corner right and its **top-right** corner left until they almost meet in the middle of the horizon. The road now narrows into the distance like a real road.

- [ ] The backdrop shows a grey road shrinking to a point on the horizon

## Part 2 · The stripe sprite

1. Hover **Choose a Sprite** ![Choose a Sprite](../../assets/scratch/icon-choose-sprite.png) and click **Paint** ![Paint](../../assets/scratch/icon-sprite-menu-paint.png). Name the sprite `Stripe`.
2. With the **Rectangle** ![Rectangle](../../assets/scratch/icon-paint-tool-rectangle.png) tool, white fill and no outline, draw a thin upright rectangle about 10 wide and 30 tall.
3. With the **Select** ![Select tool](../../assets/scratch/icon-paint-tool-select.png) tool, drag it to the middle of the canvas, on the centre mark.

- [ ] A sprite called **Stripe**: a small white upright rectangle

## Part 3 · Spawn clones

| Stripe's script | Blocks |
| --- | --- |
| Spawner | **when green flag clicked** ![when green flag clicked](../../assets/scratch/icon-block-when-flag-clicked.png) → **hide** ![hide](../../assets/scratch/icon-block-hide.png) → **forever** ![forever](../../assets/scratch/icon-block-forever.png) → **create clone of (myself)** ![create clone of (myself)](../../assets/scratch/icon-block-create-clone.png) → **wait (`0.4`) seconds** ![wait (1) seconds](../../assets/scratch/icon-block-wait.png) |

1. Click **Stripe** and the **Code** ![Code tab](../../assets/scratch/icon-tab-code.png) tab. Build the spawner from the table. **create clone of (myself)** ![create clone of (myself)](../../assets/scratch/icon-block-create-clone.png) is near the bottom of **Control** ![Control](../../assets/scratch/icon-cat-control.png).
2. The original stripe hides itself and just makes copies. Each clone starts hidden too, because it copies the original.
3. Click the green flag. The white stripe disappears from the stage. Nothing else shows yet, because the clones are hidden until Part 4.

- [ ] After the green flag, the original stripe is hidden and the stage shows only the road

## Part 4 · Rush toward you

| Stripe's second script | Blocks |
| --- | --- |
| Start | **when I start as a clone** ![when I start as a clone](../../assets/scratch/icon-block-when-start-as-clone.png) → **go to x:** `0` **y:** `60` → **show** ![show](../../assets/scratch/icon-block-show.png) |
| Loop | **repeat until < (y position) < (`-170`) >** ![repeat until < >](../../assets/scratch/icon-block-repeat-until.png) |
| Inside the loop | **change y by ( ( (y position) − (`70`) ) / (`12`) )** ![change y by (10)](../../assets/scratch/icon-block-change-y.png) → **set size to ( (`70`) − (y position) ) %** ![set size to (100) %](../../assets/scratch/icon-block-set-size.png) |
| End | **delete this clone** ![delete this clone](../../assets/scratch/icon-block-delete-this-clone.png) (after the loop) |

1. Drag **when I start as a clone** ![when I start as a clone](../../assets/scratch/icon-block-when-start-as-clone.png) (Control) into an empty spot and build the script from the table.
2. Click the green flag. Stripes appear at the horizon, tiny, then rush down the road, growing and speeding up, and vanish at the bottom.

Why it speeds up: **y − 70** is a small number near the horizon and a big one near you, so each clone moves farther every frame as it comes closer. Size works the same way.

| Clone's y position | Moves per frame | Size |
| --- | --- | --- |
| `60` (horizon) | 0.8 down | 10% |
| `-60` (middle) | 10.8 down | 130% |
| `-170` (bottom) | 20 down | 240% |

- [ ] White stripes appear tiny at the horizon and rush toward you down the middle of the road
- [ ] Stripes get bigger and faster as they come, then disappear
- [ ] Saved as **barrel-run.sb3**

## Extra · Finished early?

Optional. Roadside posts: right-click **Stripe** → **duplicate**, name it `Post`. In its clone script, add **set x to ( ( (`70`) − (y position) ) * (`1.2`) )** inside the loop. Posts slide out to the right edge of the road as they come. (A second copy with `-1.2` gives the left side.)

## Troubleshooting

| Problem | Fix |
| --- | --- |
| Nothing appears | The clone script needs **show** ![show](../../assets/scratch/icon-block-show.png). The original is hidden, so clones start hidden. |
| Stripes go up, not down | The subtraction must be **y position − 70** (y on the left). |
| Stripes never disappear | Check **repeat until y position < -170** and **delete this clone** ![delete this clone](../../assets/scratch/icon-block-delete-this-clone.png) after the loop. |
| One big stripe sits in the middle | That's the original. Add **hide** ![hide](../../assets/scratch/icon-block-hide.png) at the top of the spawner script. |
| The project gets slow | **wait** ![wait (1) seconds](../../assets/scratch/icon-block-wait.png) is too short. Keep it at 0.4 or more (red setting). |
| Stripes are off the road | The road's vanishing point isn't at x 0. Reshape the road so its top meets the middle. |
