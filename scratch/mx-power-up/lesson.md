---
title: Extra: Health Power-Up
program: Scratch
foldintro: yes
blurb: A pink heart appears somewhere in the maze after a random wait and gives an extra life when you grab it. About 15 minutes.
---
You add a power-up: a pink heart that shows up after a few seconds and gives you an extra life. This is an extra for your finished Maze Game: add any extras you like, in any order, unless a lesson says it needs another one first. These steps are for Scratch 3 at [scratch.mit.edu](https://scratch.mit.edu).

**The Maze Game Extras:** [16 Timer](../mx-timer/) · [17 Spinning items](../mx-spinning-gem/) · [18 Rainbow items](../mx-rainbow/) · [19 Fade-out items](../mx-fade-out/) · [20 Music and sound](../mx-music/) · 21 Power-ups (this lesson) · [22 Random-moving minions](../mx-wandering/) · [23 Bounce off walls](../mx-bounce/) · [24 Homing minions](../mx-homing/) · [25 Stunned](../mx-stunned/) · [26 Teleport pad](../mx-teleport/) · [27 Keys and locked doors](../mx-key-door/) · [28 Projectiles](../mx-projectiles/) · [29 Destroy minions](../mx-destroy/) · [30 Level 2](../mx-level-2/) · [31 Easy or Hard](../mx-easy-hard/) · [32 Boss minion](../mx-boss/) · [33 Two players](../mx-two-player/)

### About this lesson

- **Learning objective:** We are learning to make a pickup that changes a different variable and appears after a random delay.
- **Prior knowledge:** [Art and Animation for the Maze](../maze-6-art-and-animation/) (the finished Maze Game)
- **File you need:** your latest Maze Game file, for example **maze-game-art.sb3** (in your **Downloads** folder)
- **Time:** about 15 minutes

### Success criteria

- I can make a heart that adds 1 to Lives.
- I can make it appear after a random wait.

### Key vocabulary

| Word | Meaning |
| --- | --- |
| **Power-up** | A pickup that helps the player, like extra health or speed. |
| **pick random** | An Operators block that gives a different number each time, between two numbers you choose. |

### Colour key

| Colour | Meaning |
| --- | --- |
| Green | Safe to change. No real effect on speed. |
| Amber | Raises the load a little. Fine at the values given. |
| Red | Use with caution. Big effect on speed or memory. |

This lesson has no amber or red settings. Don't make the heart red: the player loses a life when it touches red.

### Where things are

Same places as before. **pick random (1) to (10)** ![pick random (1) to (10)](../../assets/scratch/icon-block-pick-random.png) is in **Operators** ![Operators](../../assets/scratch/icon-cat-operators.png).

```brief
Part 1 · Open and save a copy
1 · Open | File → Load from your computer → your latest maze game | Title: maze-power-up
Part 2 · Paint the heart
2 · Heart | Paint · two Circles + a Rectangle turned 45° · Fill #FF69B4 | name Heart · in a hard-to-reach path
Part 3 · Appear and collect
3 · Script | flag → hide → wait pick random 5 to 15 → show | wait until touching Player? → change Lives by 1 → start sound → hide · when I receive clear → hide · Save
Extra · Finished early? (optional)
Two hearts | duplicate · different spot
```

## Part 1 · Open and save a copy

1. Go to [scratch.mit.edu](https://scratch.mit.edu), click **Create**, then choose **File → Load from your computer** ![File menu](../../assets/scratch/icon-menu-file.png) and open your latest Maze Game file.
2. Change the title box to `maze-power-up`. Saving under a new name keeps your last working version safe.

- [ ] Your maze game is open and still plays
- [ ] The title says **maze-power-up**

## Part 2 · Paint the heart

| Heart | Value |
| --- | --- |
| **Fill** ![Fill](../../assets/scratch/icon-paint-fill-colour.png) | **#FF69B4** (pink). Never red. |
| Shape | two small circles side by side, plus a square turned 45° under them |
| Sprite name | `Heart` |

1. Hover **Choose a Sprite** ![Choose a Sprite](../../assets/scratch/icon-choose-sprite.png) and click **Paint** ![Paint](../../assets/scratch/icon-sprite-menu-paint.png).
   ![Paint button | The cat button under the stage with its column of buttons open and the mouse on Paint, the paintbrush, second up from the cat](../../assets/scratch/shots/choose-sprite-menu-paint.png)
2. With **Circle** ![Circle](../../assets/scratch/icon-paint-tool-circle.png), draw two small pink circles side by side on the crosshair. With **Rectangle** ![Rectangle](../../assets/scratch/icon-paint-tool-rectangle.png), Shift-drag a square under them, then turn it 45° with **Select** ![Select tool](../../assets/scratch/icon-paint-tool-select.png) so its point faces down.
3. Name it `Heart`, size it like a coin, and drag it into a path that is hard to reach.

- [ ] A pink heart named **Heart** in a path

## Part 3 · Appear and collect

| Heart script | Blocks, top to bottom |
| --- | --- |
| Power-up | **when green flag clicked** ![when green flag clicked](../../assets/scratch/icon-block-when-flag-clicked.png) → **hide** ![hide](../../assets/scratch/icon-block-hide.png) → **wait (pick random (`5`) to (`15`)) seconds** ![wait (1) seconds](../../assets/scratch/icon-block-wait.png) ![pick random (1) to (10)](../../assets/scratch/icon-block-pick-random.png) → **show** ![show](../../assets/scratch/icon-block-show.png) → **wait until < touching (Player)? >** ![wait until < >](../../assets/scratch/icon-block-wait-until.png) → **change (Lives) by (`1`)** ![change (my variable) by (1)](../../assets/scratch/icon-block-change-variable.png) → **start sound (pop)** ![start sound ( )](../../assets/scratch/icon-block-start-sound.png) → **hide** ![hide](../../assets/scratch/icon-block-hide.png) |
| Hide at the end | **when I receive (clear)** ![when I receive (message1)](../../assets/scratch/icon-block-when-i-receive.png) → **hide** ![hide](../../assets/scratch/icon-block-hide.png) |

1. Click **Code** ![Code tab](../../assets/scratch/icon-tab-code.png) and build both scripts. Drop **pick random** ![pick random (1) to (10)](../../assets/scratch/icon-block-pick-random.png) (Operators) into the number space of **wait** and type `5` and `15`.
2. Play. After 5 to 15 seconds the heart appears. Grab it: Lives goes up by 1.
3. Save it: click the project title box at the top of Scratch and change the name to `maze-power-up`. (Click the grey box to copy the name, then click in the title box and press **Ctrl+V**.) Then choose **File → Save to your computer** ![File menu](../../assets/scratch/icon-menu-file.png). Your file **maze-power-up.sb3** goes to your **Downloads** folder. The grey box only copies the name. It doesn't download anything.

- [ ] The heart appears after a different wait each game
- [ ] Grabbing it adds 1 to Lives
- [ ] **maze-power-up.sb3** is saved

## Extra · Finished early?

Optional. Duplicate the heart and put the copy somewhere else, so there are two chances to heal.

## Troubleshooting

| Problem | Fix |
| --- | --- |
| Touching the heart takes a life | It is too red. Make it pink (**#FF69B4**). |
| The heart is there at the very start | **hide** ![hide](../../assets/scratch/icon-block-hide.png) is missing under the green flag. |
| The heart never appears | **show** ![show](../../assets/scratch/icon-block-show.png) is missing after the wait. |
