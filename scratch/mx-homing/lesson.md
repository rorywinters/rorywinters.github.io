---
title: Extra: Homing Minions
program: Scratch
foldintro: yes
blurb: A red minion that sleeps until you come near, then turns toward you and chases, stopped only by walls. About 15 minutes.
---
This minion hunts you. It waits until you come within range, then turns to face you and creeps after you. This is an extra for your finished Maze Game: add any extras you like, in any order, unless a lesson says it needs another one first. These steps are for Scratch 3 at [scratch.mit.edu](https://scratch.mit.edu).

**The Maze Game Extras:** [16 Timer](../mx-timer/) · [17 Spinning items](../mx-spinning-gem/) · [18 Rainbow items](../mx-rainbow/) · [19 Fade-out items](../mx-fade-out/) · [20 Music and sound](../mx-music/) · [21 Power-ups](../mx-power-up/) · [22 Random-moving minions](../mx-wandering/) · [23 Bounce off walls](../mx-bounce/) · 24 Homing minions (this lesson) · [25 Stunned](../mx-stunned/) · [26 Teleport pad](../mx-teleport/) · [27 Keys and locked doors](../mx-key-door/) · [28 Projectiles](../mx-projectiles/) · [29 Destroy minions](../mx-destroy/) · [30 Level 2](../mx-level-2/) · [31 Easy or Hard](../mx-easy-hard/) · [32 Boss minion](../mx-boss/) · [33 Two players](../mx-two-player/)

### About this lesson

- **Learning objective:** We are learning to make a sprite chase the player with point towards and distance to.
- **Prior knowledge:** [Art and Animation for the Maze](../maze-6-art-and-animation/) (the finished Maze Game)
- **File you need:** your latest Maze Game file, for example **maze-game-art.sb3** (in your **Downloads** folder)
- **Time:** about 15 minutes

### Success criteria

- I can make a minion point towards the player and move.
- I can make it chase only when the player is close.
- I can stop it at walls.

### Key vocabulary

| Word | Meaning |
| --- | --- |
| **Homing** | Turning toward a target over and over while moving, so you follow it. |
| **point towards ( )** | Turns the sprite to face another sprite. |
| **distance to ( )** | A Sensing block: how many steps away another sprite is. |

### Colour key

| Colour | Meaning |
| --- | --- |
| Green | Safe to change. No real effect on speed. |
| Amber | Raises the load a little. Fine at the values given. |
| Red | Use with caution. Big effect on speed or memory. |

This lesson has no amber or red settings.

### Where things are

Same places as before. **point towards** ![point towards (mouse-pointer)](../../assets/scratch/icon-block-point-towards.png) is in **Motion** ![Motion](../../assets/scratch/icon-cat-motion.png); **distance to** ![distance to (mouse-pointer)](../../assets/scratch/icon-block-distance-to.png) is in **Sensing** ![Sensing](../../assets/scratch/icon-cat-sensing.png).

```brief
Part 1 · Open and save a copy
1 · Open | File → Load from your computer → your latest maze game | Title: maze-homing
Part 2 · A new minion
2 · Copy | duplicate Enemy → rename Chaser | delete its patrol script · far from the start
Part 3 · Chase
3 · Script | flag → show → set rotation style don't rotate → forever | if distance to Player < 150: point towards Player · move 1.5 · if touching blue? → move -1.5 · Save
Extra · Finished early? (optional)
Range | try 100 or 250
```

## Part 1 · Open and save a copy

1. Go to [scratch.mit.edu](https://scratch.mit.edu), click **Create**, then choose **File → Load from your computer** ![File menu](../../assets/scratch/icon-menu-file.png) and open your latest Maze Game file.
2. Change the title box to `maze-homing`. Saving under a new name keeps your last working version safe.

- [ ] Your maze game is open and still plays
- [ ] The title says **maze-homing**

## Part 2 · A new minion

1. Right-click **Enemy**, choose **duplicate**, and rename the copy `Chaser`.
2. On **Chaser**, delete the patrol script. Keep its wiggle and **when I receive clear** scripts.
3. Drag Chaser somewhere far from the start, so it isn't on top of you when the game begins.

- [ ] A **Chaser** minion far from the start

## Part 3 · Chase

| Chaser script | Blocks, top to bottom |
| --- | --- |
| Chase | **when green flag clicked** ![when green flag clicked](../../assets/scratch/icon-block-when-flag-clicked.png) → **show** ![show](../../assets/scratch/icon-block-show.png) → **set rotation style (don't rotate)** ![set rotation style](../../assets/scratch/icon-block-set-rotation-style.png) → **forever** ![forever](../../assets/scratch/icon-block-forever.png) [ **if < (distance to (Player)) < (`150`) > then** ![if < > then](../../assets/scratch/icon-block-if-then.png) ![distance to (mouse-pointer)](../../assets/scratch/icon-block-distance-to.png) ![( ) < (50)](../../assets/scratch/icon-block-less-than.png) [ **point towards (Player)** ![point towards (mouse-pointer)](../../assets/scratch/icon-block-point-towards.png) → **move (`1.5`) steps** ![move (10) steps](../../assets/scratch/icon-block-move-steps.png) → **if < touching color (blue)? > then** ![if < > then](../../assets/scratch/icon-block-if-then.png) ![touching color ( )?](../../assets/scratch/icon-block-touching-color.png) [ **move (`-1.5`) steps** ![move (10) steps](../../assets/scratch/icon-block-move-steps.png) ] ] ] |

1. Build the script. Put **( ) < ( )** ![( ) < (50)](../../assets/scratch/icon-block-less-than.png) in the first if, **distance to** ![distance to (mouse-pointer)](../../assets/scratch/icon-block-distance-to.png) (Sensing) in its left side, set to **Player**, and `150` on the right.
2. Set **point towards** ![point towards (mouse-pointer)](../../assets/scratch/icon-block-point-towards.png) to **Player**, and the touching colour to the wall blue with the eyedropper.
3. Play and walk near the Chaser. It wakes up and follows you. It is slower than you (1.5 against your 3), so you can escape, and walls trap it, so lead it into a dead end.
4. Save it: click the project title box at the top of Scratch and change the name to `maze-homing`. (Click the grey box to copy the name, then click in the title box and press **Ctrl+V**.) Then choose **File → Save to your computer** ![File menu](../../assets/scratch/icon-menu-file.png). Your file **maze-homing.sb3** goes to your **Downloads** folder. The grey box only copies the name. It doesn't download anything.

- [ ] The Chaser stays still until you are close, then follows you
- [ ] It can't pass through walls
- [ ] **maze-homing.sb3** is saved

## Extra · Finished early?

Optional. Change `150` to `100` for a lazy chaser or `250` for a nosy one.

## Troubleshooting

| Problem | Fix |
| --- | --- |
| It chases you from across the maze | The number after **distance to Player <** is too big. |
| It never moves | The dropdowns say **mouse-pointer**. Set both to **Player**. |
| It catches you at once | Lower **move** to `1`, or move it further from the start. |
