---
title: Extra: Beat the Clock Timer
program: Scratch
foldintro: yes
blurb: Add a Time variable that counts down from 60. Reach the goal before it hits 0, or it's game over. About 15 minutes.
---
You add a countdown. A **Time** box starts at 60 and drops by 1 every second; if it reaches 0 before you reach the goal, the game ends. This is an extra for your finished Maze Game: add any extras you like, in any order, unless a lesson says it needs another one first. These steps are for Scratch 3 at [scratch.mit.edu](https://scratch.mit.edu).

**The Maze Game Extras:** 16 Timer (this lesson) · [17 Spinning items](../mx-spinning-gem/) · [18 Rainbow items](../mx-rainbow/) · [19 Fade-out items](../mx-fade-out/) · [20 Music and sound](../mx-music/) · [21 Power-ups](../mx-power-up/) · [22 Random-moving minions](../mx-wandering/) · [23 Bounce off walls](../mx-bounce/) · [24 Homing minions](../mx-homing/) · [25 Stunned](../mx-stunned/) · [26 Teleport pad](../mx-teleport/) · [27 Keys and locked doors](../mx-key-door/) · [28 Projectiles](../mx-projectiles/) · [29 Destroy minions](../mx-destroy/) · [30 Level 2](../mx-level-2/) · [31 Easy or Hard](../mx-easy-hard/) · [32 Boss minion](../mx-boss/) · [33 Two players](../mx-two-player/)

### About this lesson

- **Learning objective:** We are learning to use a loop and a variable to count down time.
- **Prior knowledge:** [Art and Animation for the Maze](../maze-6-art-and-animation/) (the finished Maze Game)
- **File you need:** your latest Maze Game file, for example **maze-game-art.sb3** (in your **Downloads** folder)
- **Time:** about 15 minutes

### Success criteria

- I can make a Time variable that starts at 60.
- I can count it down once a second with a repeat until loop.
- I can end the game when Time reaches 0.

### Key vocabulary

| Word | Meaning |
| --- | --- |
| **Countdown** | A number that goes down until something happens. |
| **repeat until < >** | Repeats the blocks inside until its condition is true, then carries on below. |

### Colour key

| Colour | Meaning |
| --- | --- |
| Green | Safe to change. No real effect on speed. |
| Amber | Raises the load a little. Fine at the values given. |
| Red | Use with caution. Big effect on speed or memory. |

This lesson has no amber or red settings.

### Where things are

Same places as before. **repeat until** ![repeat until < >](../../assets/scratch/icon-block-repeat-until.png) is in **Control** ![Control](../../assets/scratch/icon-cat-control.png).

```brief
Part 1 · Open and save a copy
1 · Open | File → Load from your computer → your latest maze game | Title: maze-timer
Part 2 · The Time variable
2 · Make | Variables → Make a Variable · Time · For all sprites | ticked · drag the box beside Lives
Part 3 · Count down
3 · Stage | new script: flag → set Time to 60 | repeat until Time < 1: wait 1 · change Time by -1 → broadcast game over · Save
Extra · Finished early? (optional)
More time | coins: change Time by 5
```

## Part 1 · Open and save a copy

1. Go to [scratch.mit.edu](https://scratch.mit.edu), click **Create**, then choose **File → Load from your computer** ![File menu](../../assets/scratch/icon-menu-file.png) and open your latest Maze Game file.
2. Change the title box to `maze-timer`. Saving under a new name keeps your last working version safe.

- [ ] Your maze game is open and still plays
- [ ] The title says **maze-timer**

## Part 2 · The Time variable

1. Click **Variables** ![Variables](../../assets/scratch/icon-cat-variables.png), then **Make a Variable** ![Make a Variable](../../assets/scratch/icon-block-make-a-variable.png). Type `Time`, keep **For all sprites**, and click **OK**.
2. Drag the **Time** box on the stage next to **Lives**, off the paths.

- [ ] A **Time** box on the stage

## Part 3 · Count down

| New Stage script | Blocks, top to bottom |
| --- | --- |
| Countdown | **when green flag clicked** ![when green flag clicked](../../assets/scratch/icon-block-when-flag-clicked.png) → **set (Time) to (`60`)** ![set (my variable) to (0)](../../assets/scratch/icon-block-set-variable.png) → **repeat until < (Time) < (`1`) >** ![repeat until < >](../../assets/scratch/icon-block-repeat-until.png) [ **wait (`1`) seconds** ![wait (1) seconds](../../assets/scratch/icon-block-wait.png) → **change (Time) by (`-1`)** ![change (my variable) by (1)](../../assets/scratch/icon-block-change-variable.png) ] → **broadcast (game over)** ![broadcast (message1)](../../assets/scratch/icon-block-broadcast.png) |

1. Click the **Stage** pane, then **Code** ![Code tab](../../assets/scratch/icon-tab-code.png). Build the Countdown script as a new script. Put **( ) < ( )** ![( ) < (50)](../../assets/scratch/icon-block-less-than.png) (Operators) in the **repeat until** hole, drop the round **Time** block in its left side and type `1`.
2. **broadcast (game over)** ![broadcast (message1)](../../assets/scratch/icon-block-broadcast.png) goes **under** the repeat until, not inside it. It uses the message you made in Win and Lose Screens.
3. Click the green flag and wait. Time counts down, and at 0 the Game Over screen shows.
4. Play again and reach the goal in time. The You Win screen shows and the clock stops, because **stop all** ![stop (all)](../../assets/scratch/icon-block-stop.png) stops every script.
5. Save it: click the project title box at the top of Scratch and change the name to `maze-timer`. (Click the grey box to copy the name, then click in the title box and press **Ctrl+V**.) Then choose **File → Save to your computer** ![File menu](../../assets/scratch/icon-menu-file.png). Your file **maze-timer.sb3** goes to your **Downloads** folder. The grey box only copies the name. It doesn't download anything.

- [ ] Time starts at 60 and drops once a second
- [ ] At 0 the Game Over screen shows
- [ ] **maze-timer.sb3** is saved

## Extra · Finished early?

Optional. Make each coin add time: in each coin's collect script, under **change Score by 1**, add **change (Time) by** ![change (my variable) by (1)](../../assets/scratch/icon-block-change-variable.png) `5`.

## Troubleshooting

| Problem | Fix |
| --- | --- |
| Time drops very fast | **wait 1 seconds** ![wait (1) seconds](../../assets/scratch/icon-block-wait.png) is missing inside the repeat. |
| Game over shows straight away | **broadcast** is inside the repeat. Drag it underneath. |
| Time doesn't reset | **set Time to 60** must be first in the script, under the green flag. |
