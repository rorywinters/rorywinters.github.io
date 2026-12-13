---
title: Extra: Coins That Fade Away
program: Scratch
foldintro: yes
blurb: Instead of vanishing, collected coins fade out and float up like ghosts, using the ghost effect in a repeat loop. About 15 minutes.
---
Right now a coin just blinks out. You make it dissolve instead: it floats up and fades away with the **ghost** effect. This is an extra for your finished Maze Game: add any extras you like, in any order, unless a lesson says it needs another one first. These steps are for Scratch 3 at [scratch.mit.edu](https://scratch.mit.edu).

**The Maze Game Extras:** [16 Timer](../mx-timer/) · [17 Spinning items](../mx-spinning-gem/) · [18 Rainbow items](../mx-rainbow/) · 19 Fade-out items (this lesson) · [20 Music and sound](../mx-music/) · [21 Power-ups](../mx-power-up/) · [22 Random-moving minions](../mx-wandering/) · [23 Bounce off walls](../mx-bounce/) · [24 Homing minions](../mx-homing/) · [25 Stunned](../mx-stunned/) · [26 Teleport pad](../mx-teleport/) · [27 Keys and locked doors](../mx-key-door/) · [28 Projectiles](../mx-projectiles/) · [29 Destroy minions](../mx-destroy/) · [30 Level 2](../mx-level-2/) · [31 Easy or Hard](../mx-easy-hard/) · [32 Boss minion](../mx-boss/) · [33 Two players](../mx-two-player/)

### About this lesson

- **Learning objective:** We are learning to animate a sprite disappearing with the ghost effect in a repeat loop.
- **Prior knowledge:** [Art and Animation for the Maze](../maze-6-art-and-animation/) (the finished Maze Game)
- **File you need:** your latest Maze Game file, for example **maze-game-art.sb3** (in your **Downloads** folder)
- **Time:** about 15 minutes

### Success criteria

- I can fade a sprite out with the ghost effect.
- I can reset the effect at the start of the game.

### Key vocabulary

| Word | Meaning |
| --- | --- |
| **ghost effect** | A Looks effect. 0 is solid, 100 is invisible. |
| **repeat ( )** | Runs the blocks inside a set number of times. |

### Colour key

| Colour | Meaning |
| --- | --- |
| Green | Safe to change. No real effect on speed. |
| Amber | Raises the load a little. Fine at the values given. |
| Red | Use with caution. Big effect on speed or memory. |

This lesson has no amber or red settings.

### Where things are

Same places as before. **repeat** ![repeat (10)](../../assets/scratch/icon-block-repeat.png) is in **Control** ![Control](../../assets/scratch/icon-cat-control.png); **change (ghost) effect by** ![change (color) effect by (25)](../../assets/scratch/icon-block-change-effect.png) is in **Looks** ![Looks](../../assets/scratch/icon-cat-looks.png).

```brief
Part 1 · Open and save a copy
1 · Open | File → Load from your computer → your latest maze game | Title: maze-fade
Part 2 · Fade the coin
2 · Coin | after start sound pop: repeat 10 · change ghost effect by 10 · change y by 2 | then hide
Part 3 · Reset and copy
3 · Reset | top of the script: clear graphic effects · go to x: y: (its spot) | copy into every coin · Save
Extra · Finished early? (optional)
Grow | add change size by 5 in the repeat · set size at the start
```

## Part 1 · Open and save a copy

1. Go to [scratch.mit.edu](https://scratch.mit.edu), click **Create**, then choose **File → Load from your computer** ![File menu](../../assets/scratch/icon-menu-file.png) and open your latest Maze Game file.
2. Change the title box to `maze-fade`. Saving under a new name keeps your last working version safe.

- [ ] Your maze game is open and still plays
- [ ] The title says **maze-fade**

## Part 2 · Fade the coin

| Coin collect script, after **start sound (pop)** | Blocks |
| --- | --- |
| Fade | **repeat (`10`)** ![repeat (10)](../../assets/scratch/icon-block-repeat.png) [ **change (ghost) effect by (`10`)** ![change (color) effect by (25)](../../assets/scratch/icon-block-change-effect.png) → **change y by** `2` ] → **hide** ![hide](../../assets/scratch/icon-block-hide.png) |

1. Click **Coin**, then **Code** ![Code tab](../../assets/scratch/icon-tab-code.png). In its collect script, drag **hide** ![hide](../../assets/scratch/icon-block-hide.png) away from under **start sound (pop)** for a moment.
2. Snap **repeat** ![repeat (10)](../../assets/scratch/icon-block-repeat.png) (Control) under **start sound**, type `10`.
3. Inside it, put **change (color) effect by** ![change (color) effect by (25)](../../assets/scratch/icon-block-change-effect.png) and change the dropdown from **color** to **ghost**. Type `10`. Add **change y by** (Motion) `2` under it.
4. Snap **hide** ![hide](../../assets/scratch/icon-block-hide.png) back under the repeat.

Ten steps of 10 takes the ghost from 0 to 100: fully invisible. The coin also rises 20 steps.

- [ ] A collected coin floats up and fades away

## Part 3 · Reset and copy

| Top of the Coin collect script | Blocks |
| --- | --- |
| Reset | **when green flag clicked** ![when green flag clicked](../../assets/scratch/icon-block-when-flag-clicked.png) → **clear graphic effects** ![clear graphic effects](../../assets/scratch/icon-block-clear-graphic-effects.png) → **go to x: () y: ()** ![go to x: () y: ()](../../assets/scratch/icon-block-go-to-xy.png) (the coin's spot) → **show** ![show](../../assets/scratch/icon-block-show.png) → … |

1. Drag the coin back to its spot on the stage if it moved. Drag **go to x: y:** ![go to x: () y: ()](../../assets/scratch/icon-block-go-to-xy.png) from the palette (it holds the coin's spot) and snap it under **when green flag clicked**. Add **clear graphic effects** ![clear graphic effects](../../assets/scratch/icon-block-clear-graphic-effects.png) above it.
2. Without these, the coin would start the next game invisible and 20 steps too high.
3. Drag the finished script onto each other coin's tile. On each coin, delete its old collect script, then fix the new **go to x: y:** numbers: drag the coin to its spot and drag a fresh **go to** from the palette over the old one.
4. Save it: click the project title box at the top of Scratch and change the name to `maze-fade`. (Click the grey box to copy the name, then click in the title box and press **Ctrl+V**.) Then choose **File → Save to your computer** ![File menu](../../assets/scratch/icon-menu-file.png). Your file **maze-fade.sb3** goes to your **Downloads** folder. The grey box only copies the name. It doesn't download anything.

- [ ] Every coin fades and floats when collected
- [ ] The green flag brings every coin back, solid, in its own spot
- [ ] **maze-fade.sb3** is saved

## Extra · Finished early?

Optional. Add **change size by** ![change size by (10)](../../assets/scratch/icon-block-change-size.png) `5` inside the repeat so the coin grows as it fades. Add **set size to** ![set size to (100) %](../../assets/scratch/icon-block-set-size.png) (its normal size) at the top of the script.

## Troubleshooting

| Problem | Fix |
| --- | --- |
| Coins start the game invisible | **clear graphic effects** ![clear graphic effects](../../assets/scratch/icon-block-clear-graphic-effects.png) is missing at the top. |
| Coins start in the wrong place | Each coin needs its own **go to x: y:** numbers. |
| Score goes up by 2 or 3 | **change Score** is inside the repeat. It must be above it. |
| All coins jump to one spot | They all copied the same go to numbers. Redo Part 3, step 3. |
