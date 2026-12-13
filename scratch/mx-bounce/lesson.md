---
title: Extra: Minions That Bounce off Walls
program: Scratch
foldintro: yes
blurb: A fast red minion moves on a slant and bounces off every wall like a pinball, picking a new direction each time it hits. About 20 minutes.
---
This minion never stops: it moves on a slant, and every time it hits a wall it bounces off in a new direction. This is an extra for your finished Maze Game: add any extras you like, in any order, unless a lesson says it needs another one first. These steps are for Scratch 3 at [scratch.mit.edu](https://scratch.mit.edu).

**The Maze Game Extras:** [16 Timer](../mx-timer/) · [17 Spinning items](../mx-spinning-gem/) · [18 Rainbow items](../mx-rainbow/) · [19 Fade-out items](../mx-fade-out/) · [20 Music and sound](../mx-music/) · [21 Power-ups](../mx-power-up/) · [22 Random-moving minions](../mx-wandering/) · 23 Bounce off walls (this lesson) · [24 Homing minions](../mx-homing/) · [25 Stunned](../mx-stunned/) · [26 Teleport pad](../mx-teleport/) · [27 Keys and locked doors](../mx-key-door/) · [28 Projectiles](../mx-projectiles/) · [29 Destroy minions](../mx-destroy/) · [30 Level 2](../mx-level-2/) · [31 Easy or Hard](../mx-easy-hard/) · [32 Boss minion](../mx-boss/) · [33 Two players](../mx-two-player/)

### About this lesson

- **Learning objective:** We are learning to detect a wall hit and change direction so a sprite bounces.
- **Prior knowledge:** [Art and Animation for the Maze](../maze-6-art-and-animation/) (the finished Maze Game)
- **File you need:** your latest Maze Game file, for example **maze-game-art.sb3** (in your **Downloads** folder)
- **Time:** about 20 minutes

### Success criteria

- I can move a minion forward in the direction it faces.
- I can back it out of a wall and turn it to bounce.
- I can explain why if on edge, bounce doesn't work for maze walls.

### Key vocabulary

| Word | Meaning |
| --- | --- |
| **Bounce** | Turning away after a hit, so the sprite heads back into open space. |
| **if on edge, bounce** | A Motion block that only bounces off the edge of the stage, not off walls you paint. |
| **turn right ( ) degrees** | Turns the sprite from the way it faces now. |

### Colour key

| Colour | Meaning |
| --- | --- |
| Green | Safe to change. No real effect on speed. |
| Amber | Raises the load a little. Fine at the values given. |
| Red | Use with caution. Big effect on speed or memory. |

This lesson has no amber or red settings.

### Where things are

Same places as before. **move** ![move (10) steps](../../assets/scratch/icon-block-move-steps.png), **turn right** ![turn right (15) degrees](../../assets/scratch/icon-block-turn-right.png) and **set rotation style** ![set rotation style](../../assets/scratch/icon-block-set-rotation-style.png) are in **Motion** ![Motion](../../assets/scratch/icon-cat-motion.png).

```brief
Part 1 · Open and save a copy
1 · Open | File → Load from your computer → your latest maze game | Title: maze-bounce
Part 2 · A new minion
2 · Copy | duplicate Enemy → rename Bouncer | delete its patrol script · open area
Part 3 · Bounce
3 · Script | flag → show → set rotation style don't rotate → point in direction 45 → forever | move 3 · if touching blue? → move -3 · turn right (pick random 90 to 270) degrees · Save
Extra · Finished early? (optional)
Speed up | change the 3s to 5 and -5
```

## Part 1 · Open and save a copy

1. Go to [scratch.mit.edu](https://scratch.mit.edu), click **Create**, then choose **File → Load from your computer** ![File menu](../../assets/scratch/icon-menu-file.png) and open your latest Maze Game file.
2. Change the title box to `maze-bounce`. Saving under a new name keeps your last working version safe.

- [ ] Your maze game is open and still plays
- [ ] The title says **maze-bounce**

## Part 2 · A new minion

1. Right-click **Enemy** and choose **duplicate**. Rename the copy `Bouncer`.
2. On **Bouncer**, delete the patrol script with the two glides. Keep its wiggle and **when I receive clear** scripts.
3. Drag Bouncer into an open part of the maze.

- [ ] A **Bouncer** minion with no patrol script

## Part 3 · Bounce

| Bouncer script | Blocks, top to bottom |
| --- | --- |
| Bounce | **when green flag clicked** ![when green flag clicked](../../assets/scratch/icon-block-when-flag-clicked.png) → **show** ![show](../../assets/scratch/icon-block-show.png) → **set rotation style (don't rotate)** ![set rotation style](../../assets/scratch/icon-block-set-rotation-style.png) → **point in direction (`45`)** ![point in direction (90)](../../assets/scratch/icon-block-point-in-direction.png) → **forever** ![forever](../../assets/scratch/icon-block-forever.png) [ **move (`3`) steps** ![move (10) steps](../../assets/scratch/icon-block-move-steps.png) → **if < touching color (blue)? > then** ![if < > then](../../assets/scratch/icon-block-if-then.png) ![touching color ( )?](../../assets/scratch/icon-block-touching-color.png) [ **move (`-3`) steps** ![move (10) steps](../../assets/scratch/icon-block-move-steps.png) → **turn right ( pick random (`90`) to (`270`) ) degrees** ![turn right (15) degrees](../../assets/scratch/icon-block-turn-right.png) ![pick random (1) to (10)](../../assets/scratch/icon-block-pick-random.png) ] ] |

1. Build the script. Set the **touching color** ![touching color ( )?](../../assets/scratch/icon-block-touching-color.png) colour with the eyedropper on a wall.
2. **move -3** steps back out of the wall. Then turning between 90 and 270 degrees points it roughly back the way it came, never straight into the same wall.
3. Play. The Bouncer zigzags around the maze, ricocheting off walls.
4. Save it: click the project title box at the top of Scratch and change the name to `maze-bounce`. (Click the grey box to copy the name, then click in the title box and press **Ctrl+V**.) Then choose **File → Save to your computer** ![File menu](../../assets/scratch/icon-menu-file.png). Your file **maze-bounce.sb3** goes to your **Downloads** folder. The grey box only copies the name. It doesn't download anything.

The **if on edge, bounce** block only works on the stage's edges. Your walls are paint on the backdrop, so you have to check the wall colour yourself, as here.

- [ ] The Bouncer moves on a slant and bounces off every wall
- [ ] It never passes through a wall
- [ ] **maze-bounce.sb3** is saved

## Extra · Finished early?

Optional. Make it faster: change **move 3** to `5` and **move -3** to `-5`.

## Troubleshooting

| Problem | Fix |
| --- | --- |
| It shakes against a wall | The undo number must match: **move 3**, then **move -3**. |
| It goes through walls | Use the eyedropper on a wall again for the exact blue. |
| It only goes straight sideways | Check **point in direction 45** is before the forever. |
