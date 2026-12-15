---
title: Extra: Minions That Wander
program: Scratch
foldintro: yes
blurb: A new red minion picks a random direction, walks until it hits a wall, then picks again, so you never know where it's going. About 20 minutes.
---
The glide enemies follow the same path every time. This minion wanders: it picks a random direction, walks a little, and picks again. This is an extra for your finished Maze Game: add any extras you like, in any order, unless a lesson says it needs another one first. These steps are for Scratch 3 at [scratch.mit.edu](https://scratch.mit.edu).

**The Maze Game Extras:** [16 Timer](../mx-timer/) · [17 Spinning items](../mx-spinning-gem/) · [18 Rainbow items](../mx-rainbow/) · [19 Fade-out items](../mx-fade-out/) · [20 Music and sound](../mx-music/) · [21 Power-ups](../mx-power-up/) · 22 Random-moving minions (this lesson) · [23 Bounce off walls](../mx-bounce/) · [24 Homing minions](../mx-homing/) · [25 Stunned](../mx-stunned/) · [26 Teleport pad](../mx-teleport/) · [27 Keys and locked doors](../mx-key-door/) · [28 Projectiles](../mx-projectiles/) · [29 Destroy minions](../mx-destroy/) · [30 Level 2](../mx-level-2/) · [31 Easy or Hard](../mx-easy-hard/) · [32 Boss minion](../mx-boss/) · [33 Two players](../mx-two-player/)

### About this lesson

- **Learning objective:** We are learning to use random numbers to make a sprite move unpredictably.
- **Prior knowledge:** [Art and Animation for the Maze](../maze-6-art-and-animation/) (the finished Maze Game)
- **File you need:** your latest Maze Game file, for example **maze-game-art.sb3** (in your **Downloads** folder)
- **Time:** about 20 minutes

### Success criteria

- I can choose a random direction from up, down, left and right.
- I can move a minion and stop it at walls.
- I can keep a minion from turning upside down.

### Key vocabulary

| Word | Meaning |
| --- | --- |
| **Random movement** | Movement that is different every time, chosen by pick random. |
| **Direction** | Which way a sprite faces: 90 right, -90 left, 0 up, 180 down. |
| **Rotation style** | How a sprite turns. **don't rotate** keeps its picture upright. |

### Colour key

| Colour | Meaning |
| --- | --- |
| Green | Safe to change. No real effect on speed. |
| Amber | Raises the load a little. Fine at the values given. |
| Red | Use with caution. Big effect on speed or memory. |

This lesson has no amber or red settings.

### Where things are

Same places as before. **point in direction** ![point in direction (90)](../../assets/scratch/icon-block-point-in-direction.png), **move ( ) steps** ![move (10) steps](../../assets/scratch/icon-block-move-steps.png) and **set rotation style** ![set rotation style](../../assets/scratch/icon-block-set-rotation-style.png) are in **Motion** ![Motion](../../assets/scratch/icon-cat-motion.png).

```brief
Part 1 · Open and save a copy
1 · Open | File → Load from your computer → your latest maze game | Title: maze-wander
Part 2 · A new minion
2 · Copy | duplicate Enemy → rename Wanderer | delete its patrol script · drag it into an open area
Part 3 · Wander
3 · Script | flag → show → set rotation style don't rotate → forever | point in direction (pick random 0 to 3 × 90) → repeat 30: move 2 · if touching blue? → move -2 · Save
Extra · Finished early? (optional)
Pauses | wait pick random 0 to 1 after each walk
```

## Part 1 · Open and save a copy

1. Go to [scratch.mit.edu](https://scratch.mit.edu), click **Create**, then choose **File → Load from your computer** ![File menu](../../assets/scratch/icon-menu-file.png) and open your latest Maze Game file.
2. Change the title box to `maze-wander`. Saving under a new name keeps your last working version safe.

- [ ] Your maze game is open and still plays
- [ ] The title says **maze-wander**

## Part 2 · A new minion

1. Right-click **Enemy** and choose **duplicate**. Rename the copy `Wanderer` in the sprite info.
2. Click **Wanderer**, then **Code** ![Code tab](../../assets/scratch/icon-tab-code.png). Drag its patrol script (the one with the two glides) to the palette to delete it. Keep the costume wiggle and **when I receive clear** scripts.
3. Drag Wanderer on the stage into a wide open part of the maze, away from the start.

- [ ] A **Wanderer** minion with no patrol script

## Part 3 · Wander

| Wanderer script | Blocks, top to bottom |
| --- | --- |
| Wander | **when green flag clicked** ![when green flag clicked](../../assets/scratch/icon-block-when-flag-clicked.png) → **show** ![show](../../assets/scratch/icon-block-show.png) → **set rotation style (don't rotate)** ![set rotation style](../../assets/scratch/icon-block-set-rotation-style.png) → **forever** ![forever](../../assets/scratch/icon-block-forever.png) [ **point in direction ( (pick random (`0`) to (`3`)) × (`90`) )** ![point in direction (90)](../../assets/scratch/icon-block-point-in-direction.png) ![pick random (1) to (10)](../../assets/scratch/icon-block-pick-random.png) ![( ) * ( )](../../assets/scratch/icon-block-multiply.png) → **repeat (`30`)** ![repeat (10)](../../assets/scratch/icon-block-repeat.png) [ **move (`2`) steps** ![move (10) steps](../../assets/scratch/icon-block-move-steps.png) → **if < touching color (blue)? > then** ![if < > then](../../assets/scratch/icon-block-if-then.png) ![touching color ( )?](../../assets/scratch/icon-block-touching-color.png) [ **move (`-2`) steps** ![move (10) steps](../../assets/scratch/icon-block-move-steps.png) ] ] ] |

1. Build the script. Put **( ) × ( )** ![( ) * ( )](../../assets/scratch/icon-block-multiply.png) (Operators) into **point in direction**, then **pick random** ![pick random (1) to (10)](../../assets/scratch/icon-block-pick-random.png) in its left side with `0` and `3`, and `90` on the right.
2. **pick random 0 to 3** gives 0, 1, 2 or 3. Times 90 gives 0 (up), 90 (right), 180 (down) or 270 (left).
3. Set the **touching color** ![touching color ( )?](../../assets/scratch/icon-block-touching-color.png) colour with the eyedropper on a blue wall.
4. Play. The Wanderer walks one way for a moment, then picks a new way. At a wall it stops and waits for its next pick.
5. Save it: click the project title box at the top of Scratch and change the name to `maze-wander`. (Click the grey box to copy the name, then click in the title box and press **Ctrl+V**.) Then choose **File → Save to your computer** ![File menu](../../assets/scratch/icon-menu-file.png). Your file **maze-wander.sb3** goes to your **Downloads** folder. The grey box only copies the name. It doesn't download anything.

- [ ] The Wanderer moves in a different pattern every game
- [ ] It never walks through a wall
- [ ] It stays upright
- [ ] **maze-wander.sb3** is saved

## Extra · Finished early?

Optional. Add **wait (pick random (`0`) to (`1`)) seconds** ![wait (1) seconds](../../assets/scratch/icon-block-wait.png) under the repeat, so it sometimes stops and looks around.

## Troubleshooting

| Problem | Fix |
| --- | --- |
| It goes through walls | The touching colour isn't exactly the wall blue. Use the eyedropper again. |
| It turns upside down | Add **set rotation style (don't rotate)** ![set rotation style](../../assets/scratch/icon-block-set-rotation-style.png). |
| It still glides back and forth | The old patrol script is still there. Delete it. |
| It always goes the same way | Check the **pick random** is inside **point in direction**, inside the forever. |
