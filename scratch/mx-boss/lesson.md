---
title: Extra: Boss Minion
program: Scratch
foldintro: yes
blurb: A giant red boss guards the goal. It takes 5 shots, flashes when hit, gives 20 points, and the goal stays locked until it's beaten. About 30 minutes.
---
A giant boss patrols near the goal. It takes five hits to beat, flashes every time you hit it, and you can't win until it's gone. This is an extra for your finished Maze Game: add any extras you like, in any order, unless a lesson says it needs another one first. These steps are for Scratch 3 at [scratch.mit.edu](https://scratch.mit.edu).

**The Maze Game Extras:** [16 Timer](../mx-timer/) · [17 Spinning items](../mx-spinning-gem/) · [18 Rainbow items](../mx-rainbow/) · [19 Fade-out items](../mx-fade-out/) · [20 Music and sound](../mx-music/) · [21 Power-ups](../mx-power-up/) · [22 Random-moving minions](../mx-wandering/) · [23 Bounce off walls](../mx-bounce/) · [24 Homing minions](../mx-homing/) · [25 Stunned](../mx-stunned/) · [26 Teleport pad](../mx-teleport/) · [27 Keys and locked doors](../mx-key-door/) · [28 Projectiles](../mx-projectiles/) · [29 Destroy minions](../mx-destroy/) · [30 Level 2](../mx-level-2/) · [31 Easy or Hard](../mx-easy-hard/) · 32 Boss minion (this lesson) · [33 Two players](../mx-two-player/)

### About this lesson

- **Learning objective:** We are learning to give an enemy health with a variable and change the win condition.
- **Prior knowledge:** [Art and Animation for the Maze](../maze-6-art-and-animation/) (the finished Maze Game), [Projectiles](../mx-projectiles/) and [Destroy Minions](../mx-destroy/)
- **File you need:** your latest Maze Game file, for example **maze-game-art.sb3** (in your **Downloads** folder)
- **Time:** about 30 minutes

### Success criteria

- I can make a big boss from a copy of a minion.
- I can count down the boss's health with each shot.
- I can stop the player winning until the boss is beaten.

### Key vocabulary

| Word | Meaning |
| --- | --- |
| **Boss** | A big, tough enemy, usually near the end of a level. |
| **Health / HP** | Hit points: how many hits are left before it's beaten. |
| **brightness effect** | A Looks effect that makes a sprite lighter for a flash. |

### Colour key

| Colour | Meaning |
| --- | --- |
| Green | Safe to change. No real effect on speed. |
| Amber | Raises the load a little. Fine at the values given. |
| Red | Use with caution. Big effect on speed or memory. |

This lesson has no amber or red settings.

### Where things are

Same places as before.

```brief
Part 1 · Open and save a copy
1 · Open | File → Load from your computer → your latest maze game | Title: maze-boss
Part 2 · Make the boss
2 · Boss | duplicate Enemy → rename Boss · Size 250 | delete its Destroyed script · glides 3 secs near the goal
Part 3 · Health
3 · BossHP | Make a Variable · BossHP · For all sprites · ticked | Boss: flag → set BossHP to 5 → repeat until BossHP < 1: wait until touching Shot? → change BossHP by -1 → set brightness effect 60 → wait 0.3 → clear graphic effects | change Score by 20 → hide
Part 4 · Guard the goal
4 · Win | Player green if: < touching color green? > and < BossHP < 1 > · Save
Extra · Finished early? (optional)
Angry | below 3 HP: glide faster
```

## Part 1 · Open and save a copy

1. Go to [scratch.mit.edu](https://scratch.mit.edu), click **Create**, then choose **File → Load from your computer** ![File menu](../../assets/scratch/icon-menu-file.png) and open your latest Maze Game file.
2. Change the title box to `maze-boss`. Saving under a new name keeps your last working version safe.

- [ ] Your maze game is open and still plays
- [ ] The title says **maze-boss**

## Part 2 · Make the boss

1. Right-click **Enemy**, choose **duplicate**, and rename the copy `Boss`. Set its **Size** to `250` in the sprite info.
2. Click **Boss**, then **Code** ![Code tab](../../assets/scratch/icon-tab-code.png). Delete its **Destroyed** script (the one with **wait until touching Shot**): the boss gets its own.
3. Find a wide part of the maze near the goal. Set the boss's **go to** and both **glide** blocks to that area, as in [Enemies and Lives Part 3](../maze-4-enemies-and-lives/#part3). Change both glides to `3` seconds: big things move slowly.

- [ ] A huge red Boss patrols near the goal

## Part 3 · Health

| New Boss script | Blocks, top to bottom |
| --- | --- |
| Health | **when green flag clicked** ![when green flag clicked](../../assets/scratch/icon-block-when-flag-clicked.png) → **set (BossHP) to (`5`)** ![set (my variable) to (0)](../../assets/scratch/icon-block-set-variable.png) → **repeat until < (BossHP) < (`1`) >** ![repeat until < >](../../assets/scratch/icon-block-repeat-until.png) [ **wait until < touching (Shot)? >** ![wait until < >](../../assets/scratch/icon-block-wait-until.png) → **change (BossHP) by (`-1`)** ![change (my variable) by (1)](../../assets/scratch/icon-block-change-variable.png) → **set (brightness) effect to (`60`)** ![set (color) effect to (0)](../../assets/scratch/icon-block-set-effect.png) → **wait (`0.3`) seconds** ![wait (1) seconds](../../assets/scratch/icon-block-wait.png) → **clear graphic effects** ![clear graphic effects](../../assets/scratch/icon-block-clear-graphic-effects.png) ] → **start sound (pop)** ![start sound ( )](../../assets/scratch/icon-block-start-sound.png) → **change (Score) by (`20`)** ![change (my variable) by (1)](../../assets/scratch/icon-block-change-variable.png) → **hide** ![hide](../../assets/scratch/icon-block-hide.png) |

1. Make a variable `BossHP` for all sprites, ticked, and drag its box to a corner.
2. Build the Health script on the Boss. Change **color** to **brightness** in **set effect to**.
3. The **wait 0.3** makes each shot count once, even while it is still touching the boss.
4. Play and shoot the boss five times. It flashes each time, BossHP counts down, and at 0 it vanishes for 20 points.

- [ ] Each shot takes 1 BossHP and flashes the boss
- [ ] At 0 the boss disappears and Score goes up 20

## Part 4 · Guard the goal

| Player's green if | Condition |
| --- | --- |
| Before → after | **< touching color (green)? > and < (BossHP) < (`1`) >** ![< > and < >](../../assets/scratch/icon-block-and.png) ![touching color ( )?](../../assets/scratch/icon-block-touching-color.png) ![( ) < (50)](../../assets/scratch/icon-block-less-than.png) |

1. Click **Player**. In the **if touching color (green)?** block, drag **touching color** out, drop in **and** ![< > and < >](../../assets/scratch/icon-block-and.png), and put it back on the left. On the right put **BossHP < 1**.
2. Play. Touching the goal does nothing while the boss is alive. Beat it, then reach the goal to win.
3. Save it: click the project title box at the top of Scratch and change the name to `maze-boss`. (Click the grey box to copy the name, then click in the title box and press **Ctrl+V**.) Then choose **File → Save to your computer** ![File menu](../../assets/scratch/icon-menu-file.png). Your file **maze-boss.sb3** goes to your **Downloads** folder. The grey box only copies the name. It doesn't download anything.

- [ ] You can't win until BossHP is 0
- [ ] **maze-boss.sb3** is saved

## Extra · Finished early?

Optional. Make the boss angry when it's hurt: in its patrol, use **glide ( ( BossHP ) * ( `0.6` ) ) secs**, so it speeds up as its health drops.

## Troubleshooting

| Problem | Fix |
| --- | --- |
| One shot takes all 5 HP | **wait 0.3 seconds** is missing in the repeat. |
| Shots don't hurt the boss | The Shot's **wait 0.05** before **delete this clone** is missing (Destroy Minions, Part 2). |
| The boss vanishes after one hit | It still has the **Destroyed** script. Delete it. |
| I can't win even after beating it | The **and** check uses **BossHP < 1**. Check it isn't **> 1**. |
