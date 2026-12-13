---
title: Extra: Shiny Rainbow Items
program: Scratch
foldintro: yes
blurb: Make the gem shimmer through every colour with the color effect in a forever loop. About 10 minutes.
---
You make the gem shimmer through the rainbow, using the **color** effect. This is an extra for your finished Maze Game: add any extras you like, in any order, unless a lesson says it needs another one first. These steps are for Scratch 3 at [scratch.mit.edu](https://scratch.mit.edu).

**The Maze Game Extras:** [16 Timer](../mx-timer/) · [17 Spinning items](../mx-spinning-gem/) · 18 Rainbow items (this lesson) · [19 Fade-out items](../mx-fade-out/) · [20 Music and sound](../mx-music/) · [21 Power-ups](../mx-power-up/) · [22 Random-moving minions](../mx-wandering/) · [23 Bounce off walls](../mx-bounce/) · [24 Homing minions](../mx-homing/) · [25 Stunned](../mx-stunned/) · [26 Teleport pad](../mx-teleport/) · [27 Keys and locked doors](../mx-key-door/) · [28 Projectiles](../mx-projectiles/) · [29 Destroy minions](../mx-destroy/) · [30 Level 2](../mx-level-2/) · [31 Easy or Hard](../mx-easy-hard/) · [32 Boss minion](../mx-boss/) · [33 Two players](../mx-two-player/)

### About this lesson

- **Learning objective:** We are learning to change a sprite's look with a graphic effect in a loop.
- **Prior knowledge:** [Art and Animation for the Maze](../maze-6-art-and-animation/) (the finished Maze Game), [A Spinning Gem](../mx-spinning-gem/) (the Gem sprite)
- **File you need:** your latest Maze Game file, for example **maze-game-art.sb3** (in your **Downloads** folder)
- **Time:** about 10 minutes

### Success criteria

- I can change a sprite's colour effect in a forever loop.
- I can reset effects when the game starts.

### Key vocabulary

| Word | Meaning |
| --- | --- |
| **Graphic effect** | A Looks setting that changes how a sprite is drawn (color, ghost, brightness...) without changing its costume. |
| **color effect** | Shifts every colour in the sprite along the rainbow. |

### Colour key

| Colour | Meaning |
| --- | --- |
| Green | Safe to change. No real effect on speed. |
| Amber | Raises the load a little. Fine at the values given. |
| Red | Use with caution. Big effect on speed or memory. |

This lesson has no amber or red settings. Keep rainbow effects off the player, enemies and walls: the game checks their colours.

### Where things are

Same places as before. **change (color) effect by** ![change (color) effect by (25)](../../assets/scratch/icon-block-change-effect.png) and **clear graphic effects** ![clear graphic effects](../../assets/scratch/icon-block-clear-graphic-effects.png) are in **Looks** ![Looks](../../assets/scratch/icon-cat-looks.png).

```brief
Part 1 · Open and save a copy
1 · Open | File → Load from your computer → your latest maze game | Title: maze-rainbow
Part 2 · Rainbow loop
2 · Gem | new script: flag → clear graphic effects → forever: change color effect by 10 · wait 0.05 | Save
Extra · Finished early? (optional)
Rainbow coins | same script on every coin
```

## Part 1 · Open and save a copy

1. Go to [scratch.mit.edu](https://scratch.mit.edu), click **Create**, then choose **File → Load from your computer** ![File menu](../../assets/scratch/icon-menu-file.png) and open your latest Maze Game file.
2. Change the title box to `maze-rainbow`. Saving under a new name keeps your last working version safe.

- [ ] Your maze game is open and still plays
- [ ] The title says **maze-rainbow**

## Part 2 · The rainbow loop

| New Gem script | Blocks, top to bottom |
| --- | --- |
| Rainbow | **when green flag clicked** ![when green flag clicked](../../assets/scratch/icon-block-when-flag-clicked.png) → **clear graphic effects** ![clear graphic effects](../../assets/scratch/icon-block-clear-graphic-effects.png) → **forever** ![forever](../../assets/scratch/icon-block-forever.png) [ **change (color) effect by (`10`)** ![change (color) effect by (25)](../../assets/scratch/icon-block-change-effect.png) → **wait (`0.05`) seconds** ![wait (1) seconds](../../assets/scratch/icon-block-wait.png) ] |

1. Click **Gem**, then **Code** ![Code tab](../../assets/scratch/icon-tab-code.png), and build the Rainbow script. The dropdown on **change effect by** already says **color**.
2. Click the green flag. The gem cycles through the rainbow while it spins.
3. Save it: click the project title box at the top of Scratch and change the name to `maze-rainbow`. (Click the grey box to copy the name, then click in the title box and press **Ctrl+V**.) Then choose **File → Save to your computer** ![File menu](../../assets/scratch/icon-menu-file.png). Your file **maze-rainbow.sb3** goes to your **Downloads** folder. The grey box only copies the name. It doesn't download anything.

- [ ] The gem shimmers through many colours
- [ ] **maze-rainbow.sb3** is saved

## Extra · Finished early?

Optional. Drag the Rainbow script onto each coin's tile so every coin shimmers too.

## Troubleshooting

| Problem | Fix |
| --- | --- |
| The colour changes too fast | Make the wait longer (`0.1`) or the change smaller (`5`). |
| The gem is a strange colour on a new game | **clear graphic effects** ![clear graphic effects](../../assets/scratch/icon-block-clear-graphic-effects.png) is missing at the top. |
| The enemy stopped hurting me | You put the rainbow on the enemy. Take it off: the player checks for the enemy's red. |
