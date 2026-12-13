---
title: Extra: Easy or Hard Mode
program: Scratch
foldintro: yes
blurb: The game asks Easy or Hard before it starts. Hard means one life and minions that move twice as fast. About 25 minutes.
---
Before the game starts, a question box asks **Easy or Hard?**. Easy gives 3 lives and slow minions; Hard gives 1 life and minions twice as fast. This is an extra for your finished Maze Game: add any extras you like, in any order, unless a lesson says it needs another one first. These steps are for Scratch 3 at [scratch.mit.edu](https://scratch.mit.edu).

**The Maze Game Extras:** [16 Timer](../mx-timer/) · [17 Spinning items](../mx-spinning-gem/) · [18 Rainbow items](../mx-rainbow/) · [19 Fade-out items](../mx-fade-out/) · [20 Music and sound](../mx-music/) · [21 Power-ups](../mx-power-up/) · [22 Random-moving minions](../mx-wandering/) · [23 Bounce off walls](../mx-bounce/) · [24 Homing minions](../mx-homing/) · [25 Stunned](../mx-stunned/) · [26 Teleport pad](../mx-teleport/) · [27 Keys and locked doors](../mx-key-door/) · [28 Projectiles](../mx-projectiles/) · [29 Destroy minions](../mx-destroy/) · [30 Level 2](../mx-level-2/) · 31 Easy or Hard (this lesson) · [32 Boss minion](../mx-boss/) · [33 Two players](../mx-two-player/)

### About this lesson

- **Learning objective:** We are learning to ask the player a question and use the answer to change the game's settings.
- **Prior knowledge:** [Art and Animation for the Maze](../maze-6-art-and-animation/) (the finished Maze Game)
- **File you need:** your latest Maze Game file, for example **maze-game-art.sb3** (in your **Downloads** folder)
- **Time:** about 25 minutes

### Success criteria

- I can ask a question and check the answer.
- I can set Lives and a Mode variable from the answer.
- I can use Mode to change how fast minions glide.

### Key vocabulary

| Word | Meaning |
| --- | --- |
| **ask ( ) and wait** | Shows a question with a typing box and waits for Enter. |
| **answer** | Holds what the player typed. Scratch's = ignores capitals, so h and H both match. |
| **Difficulty** | How hard a game is. Changing numbers (lives, speed) is the usual way. |

### Colour key

| Colour | Meaning |
| --- | --- |
| Green | Safe to change. No real effect on speed. |
| Amber | Raises the load a little. Fine at the values given. |
| Red | Use with caution. Big effect on speed or memory. |

This lesson has no amber or red settings.

### Where things are

Same places as before. **ask and wait** ![ask ( ) and wait](../../assets/scratch/icon-block-ask-and-wait.png) and **answer** ![answer](../../assets/scratch/icon-block-answer.png) are in **Sensing** ![Sensing](../../assets/scratch/icon-cat-sensing.png); **( ) - ( )** is in **Operators** ![Operators](../../assets/scratch/icon-cat-operators.png).

```brief
Part 1 · Open and save a copy
1 · Open | File → Load from your computer → your latest maze game | Title: maze-easy-hard
Part 2 · Ask the question
2A · Mode | Make a Variable · Mode · For all sprites · untick | Stage flag: set Mode to 0 first
2B · Ask | Stage flag, at the end: ask "Type E for Easy or H for Hard" and wait | if answer = H then set Lives 1 · set Mode 2 · else set Lives 3 · set Mode 1
Part 3 · Wait for the choice
3 · Wait | Player: after wait 0.1 → wait until Mode > 0 | each minion: wait 0.1 → wait until Mode > 0 before forever
Part 4 · Faster minions
4 · Glide | each glide: (3 - Mode) secs | Easy 2 s · Hard 1 s · Save
Extra · Finished early? (optional)
Medium | M → Lives 2 · glide (3.5 - Mode)
```

## Part 1 · Open and save a copy

1. Go to [scratch.mit.edu](https://scratch.mit.edu), click **Create**, then choose **File → Load from your computer** ![File menu](../../assets/scratch/icon-menu-file.png) and open your latest Maze Game file.
2. Change the title box to `maze-easy-hard`. Saving under a new name keeps your last working version safe.

- [ ] Your maze game is open and still plays
- [ ] The title says **maze-easy-hard**

## Part 2 · Ask the question

### 2A · The Mode variable

1. Make a variable `Mode` for all sprites. Untick it so it doesn't show.
2. On the **Stage**, put **set (Mode) to (`0`)** ![set (my variable) to (0)](../../assets/scratch/icon-block-set-variable.png) right under **when green flag clicked**, at the very top. 0 means "not chosen yet".

### 2B · Ask

| End of the Stage's flag script | Blocks |
| --- | --- |
| Ask | **ask (`Type E for Easy or H for Hard`) and wait** ![ask ( ) and wait](../../assets/scratch/icon-block-ask-and-wait.png) |
| Check | **if < (answer) = (`H`) > then** ![if < > then else](../../assets/scratch/icon-block-if-then-else.png) ![( ) = (50)](../../assets/scratch/icon-block-equals.png) [ **set (Lives) to (`1`)** ![set (my variable) to (0)](../../assets/scratch/icon-block-set-variable.png) → **set (Mode) to (`2`)** ![set (my variable) to (0)](../../assets/scratch/icon-block-set-variable.png) ] **else** [ **set (Lives) to (`3`)** ![set (my variable) to (0)](../../assets/scratch/icon-block-set-variable.png) → **set (Mode) to (`1`)** ![set (my variable) to (0)](../../assets/scratch/icon-block-set-variable.png) ] |

1. Add the blocks from the table at the end of the Stage's flag script, after **set Lives to 3** and **switch backdrop to Maze 1**.
2. Click the green flag. A question box appears at the bottom of the stage. Type `H` and press **Enter**: Lives shows 1.

- [ ] The question shows at the start
- [ ] H gives 1 life, anything else gives 3

## Part 3 · Wait for the choice

| Sprite | Add right above its main **forever** |
| --- | --- |
| Player | **wait until < (Mode) > (`0`) >** ![wait until < >](../../assets/scratch/icon-block-wait-until.png) ![( ) > (50)](../../assets/scratch/icon-block-greater-than.png), under its **wait 0.1 seconds** |
| Every minion with a glide or move script | **wait (`0.1`) seconds** ![wait (1) seconds](../../assets/scratch/icon-block-wait.png) → **wait until < (Mode) > (`0`) >** ![wait until < >](../../assets/scratch/icon-block-wait-until.png) ![( ) > (50)](../../assets/scratch/icon-block-greater-than.png) |

1. Add the blocks from the table. The short wait lets the Stage set Mode back to 0 first, so nobody starts early using last game's answer.
2. Play. Nothing moves until you answer.

- [ ] The player and minions wait until you answer

## Part 4 · Faster minions

| Each **glide ( ) secs** block | Put in the seconds space |
| --- | --- |
| Enemy, Enemy2 (and any glider) | **( `3` ) - ( Mode )** |

1. On **Enemy**, drop **( ) - ( )** (Operators) into the seconds space of each glide. Type `3` on the left and drop **Mode** on the right. Easy: 3 − 1 = 2 seconds. Hard: 3 − 2 = 1 second, twice as fast.
2. Do the same on every gliding minion.
3. Play once on Easy and once on Hard.
4. Save it: click the project title box at the top of Scratch and change the name to `maze-easy-hard`. (Click the grey box to copy the name, then click in the title box and press **Ctrl+V**.) Then choose **File → Save to your computer** ![File menu](../../assets/scratch/icon-menu-file.png). Your file **maze-easy-hard.sb3** goes to your **Downloads** folder. The grey box only copies the name. It doesn't download anything.

- [ ] On Hard the minions glide twice as fast and you have 1 life
- [ ] **maze-easy-hard.sb3** is saved

## Extra · Finished early?

Optional. Add Medium: ask for E, M or H. For M, set Lives to 2 and Mode to 1.5 (glides take 1.5 seconds).

## Troubleshooting

| Problem | Fix |
| --- | --- |
| Game Over shows before I answer | The Player's **wait until Mode > 0** is missing, or it is above **wait 0.1**. |
| Hard still gives 3 lives | **set Lives to 3** comes after the ask. Move the ask to the end of the flag script. |
| Minions don't move at all | The glide seconds use **Mode** alone, or **3 - Mode** is reversed (Mode - 3 is negative). |
| The question never appears | The ask is on a sprite that is hidden. Put it on the **Stage**. |
