---
title: Extra: Level 2
program: Scratch
foldintro: yes
blurb: Reaching the goal on Maze 1 now takes you to a new maze with new coin spots and its own minions. Win on Level 2 to finish. About 35 minutes.
---
One maze isn't enough. Reaching the green square on Maze 1 now takes you to **Maze 2**, with coins in new places and new minions. You win at the end of Level 2. This is an extra for your finished Maze Game: add any extras you like, in any order, unless a lesson says it needs another one first. These steps are for Scratch 3 at [scratch.mit.edu](https://scratch.mit.edu).

**The Maze Game Extras:** [16 Timer](../mx-timer/) · [17 Spinning items](../mx-spinning-gem/) · [18 Rainbow items](../mx-rainbow/) · [19 Fade-out items](../mx-fade-out/) · [20 Music and sound](../mx-music/) · [21 Power-ups](../mx-power-up/) · [22 Random-moving minions](../mx-wandering/) · [23 Bounce off walls](../mx-bounce/) · [24 Homing minions](../mx-homing/) · [25 Stunned](../mx-stunned/) · [26 Teleport pad](../mx-teleport/) · [27 Keys and locked doors](../mx-key-door/) · [28 Projectiles](../mx-projectiles/) · [29 Destroy minions](../mx-destroy/) · 30 Level 2 (this lesson) · [31 Easy or Hard](../mx-easy-hard/) · [32 Boss minion](../mx-boss/) · [33 Two players](../mx-two-player/)

### About this lesson

- **Learning objective:** We are learning to use a Level variable and broadcasts to move the game to a second level.
- **Prior knowledge:** [Art and Animation for the Maze](../maze-6-art-and-animation/) (the finished Maze Game)
- **File you need:** your latest Maze Game file, for example **maze-game-art.sb3** (in your **Downloads** folder)
- **Time:** about 35 minutes

### Success criteria

- I can make a second maze backdrop.
- I can use an if … else to go to Level 2 or win.
- I can move coins and swap minions when Level 2 starts.

### Key vocabulary

| Word | Meaning |
| --- | --- |
| **Level variable** | A number that says which level you are on. |
| **if … then … else** | Runs the top blocks when the condition is true, and the bottom blocks when it is false. |
| **stop (other scripts in sprite)** | Stops this sprite's other scripts, but keeps the current one running. |

### Colour key

| Colour | Meaning |
| --- | --- |
| Green | Safe to change. No real effect on speed. |
| Amber | Raises the load a little. Fine at the values given. |
| Red | Use with caution. Big effect on speed or memory. |

This lesson has no amber or red settings.

### Where things are

Same places as before. **if … then … else** ![if < > then else](../../assets/scratch/icon-block-if-then-else.png) and **stop** ![stop (all)](../../assets/scratch/icon-block-stop.png) are in **Control** ![Control](../../assets/scratch/icon-cat-control.png); **switch backdrop to** ![switch backdrop to ( )](../../assets/scratch/icon-block-switch-backdrop.png) is in **Looks** ![Looks](../../assets/scratch/icon-cat-looks.png).

```brief
Part 1 · Open and save a copy
1 · Open | File → Load from your computer → your latest maze game | Title: maze-level-2
Part 2 · Maze 2 and the Level variable
2A · Backdrop | Stage → Backdrops · right-click Maze 1 → duplicate → Maze 2 | move inside walls · keep border, blue walls, green goal, start spot open
2B · Level | Make a Variable · Level · For all sprites | Stage flag: set Level to 1 · when I receive level 2 → switch backdrop to Maze 2
Part 3 · Player goes up a level
3 · Goal if | if touching green?: if Level = 1 then | set Level to 2 → broadcast level 2 → go to x: -200 y: -150 · else: broadcast you win
Part 4 · Coins and minions on Level 2
4A · Coins | flag: go to (Maze 1 spot) · when I receive level 2 → stop other scripts in sprite → go to (Maze 2 spot) → show | wait until touching Player? → change Score by 1 → start sound → hide
4B · Minions | Level 1 minions: when I receive level 2 → hide | Level 2 minions: duplicate Enemy · flag → hide · when I receive level 2 → show · glides in Maze 2 · Save
Extra · Finished early? (optional)
Level 3 | same pattern · if Level = 2
```

## Part 1 · Open and save a copy

1. Go to [scratch.mit.edu](https://scratch.mit.edu), click **Create**, then choose **File → Load from your computer** ![File menu](../../assets/scratch/icon-menu-file.png) and open your latest Maze Game file.
2. Change the title box to `maze-level-2`. Saving under a new name keeps your last working version safe.

- [ ] Your maze game is open and still plays
- [ ] The title says **maze-level-2**

## Part 2 · Maze 2 and the Level variable

### 2A · The Maze 2 backdrop

1. Click the **Stage** pane, then **Backdrops**. Right-click **Maze 1** and choose **duplicate**. Rename the copy `Maze 2`.
2. On **Maze 2**, use **Select** ![Select tool](../../assets/scratch/icon-paint-tool-select.png) to drag the inside walls into a new layout. Keep the blue border, keep every wall the same blue, keep the green goal, and keep the start spot (bottom-left) open.

- [ ] Backdrops **Maze 1**, **Maze 2**, **You Win** and **Game Over**

### 2B · The Level variable

| Stage | Add |
| --- | --- |
| Flag script | **set (Level) to (`1`)** ![set (my variable) to (0)](../../assets/scratch/icon-block-set-variable.png) |
| New script | **when I receive (level 2)** ![when I receive (message1)](../../assets/scratch/icon-block-when-i-receive.png) → **switch backdrop to (Maze 2)** ![switch backdrop to ( )](../../assets/scratch/icon-block-switch-backdrop.png) |

1. Make a variable `Level` for all sprites, ticked, and drag its box beside Score.
2. On the **Stage**, add **set Level to 1** to the flag script. Build the new script; make the message `level 2` in the **when I receive** dropdown with **New message**.

- [ ] Level shows 1 at the green flag

## Part 3 · The player goes up a level

| Player's **if touching color (green)?**, inside | Blocks |
| --- | --- |
| **if < (Level) = (`1`) > then** ![if < > then else](../../assets/scratch/icon-block-if-then-else.png) ![( ) = (50)](../../assets/scratch/icon-block-equals.png) | **set (Level) to (`2`)** ![set (my variable) to (0)](../../assets/scratch/icon-block-set-variable.png) → **broadcast (level 2)** ![broadcast (message1)](../../assets/scratch/icon-block-broadcast.png) → **go to x: (`-200`) y: (`-150`)** ![go to x: () y: ()](../../assets/scratch/icon-block-go-to-xy.png) |
| **else** | **broadcast (you win)** ![broadcast (message1)](../../assets/scratch/icon-block-broadcast.png) |

1. Click **Player**. Drag **broadcast (you win)** out of the green if for a moment.
2. Put **if … then … else** ![if < > then else](../../assets/scratch/icon-block-if-then-else.png) inside the green if. Give it **( ) = ( )** ![( ) = (50)](../../assets/scratch/icon-block-equals.png) with **Level** and `1`.
3. Fill the top part from the table (use your own start numbers). Put **broadcast (you win)** back in the **else** part.

- [ ] Reaching the goal on Maze 1 switches to Maze 2 and puts you at the start
- [ ] Reaching the goal on Maze 2 shows You Win

## Part 4 · Coins and minions on Level 2

### 4A · Coins move to new spots

| New script on each coin | Blocks, top to bottom |
| --- | --- |
| Level 2 coin | **when I receive (level 2)** ![when I receive (message1)](../../assets/scratch/icon-block-when-i-receive.png) → **stop (other scripts in sprite)** ![stop (all)](../../assets/scratch/icon-block-stop.png) → **go to x: () y: ()** ![go to x: () y: ()](../../assets/scratch/icon-block-go-to-xy.png) (its Maze 2 spot) → **show** ![show](../../assets/scratch/icon-block-show.png) → **wait until < touching (Player)? >** ![wait until < >](../../assets/scratch/icon-block-wait-until.png) → **change (Score) by (`1`)** ![change (my variable) by (1)](../../assets/scratch/icon-block-change-variable.png) → **start sound (pop)** ![start sound ( )](../../assets/scratch/icon-block-start-sound.png) → **hide** ![hide](../../assets/scratch/icon-block-hide.png) |

1. First, lock in each coin's Level 1 spot. With **Maze 1** showing, click each coin and drag **go to x: y:** ![go to x: () y: ()](../../assets/scratch/icon-block-go-to-xy.png) from the palette into its flag script, right under **when green flag clicked**. (Skip coins that already have one from [Coins That Fade Away](../mx-fade-out/).) Without it, the next game would start with coins in their Maze 2 spots.
2. On the Stage, click the **Maze 2** backdrop so you can see the new layout.
3. Click **Coin**. Drag it on the stage into a Maze 2 path. Build the Level 2 coin script, dragging **go to x: y:** ![go to x: () y: ()](../../assets/scratch/icon-block-go-to-xy.png) straight from the palette so it holds that spot. Set **stop** to **other scripts in sprite**.
4. Drag the script onto each other coin. On each, drag the coin to a new Maze 2 spot and drag a fresh **go to** from the palette over the old one in its Level 2 script.

**stop other scripts in sprite** cancels the Level 1 collect script, so an uncollected coin can't score twice. It also stops the shine, which is fine.

- [ ] On Level 2 every coin shows in a Maze 2 path

### 4B · Swap the minions

| Sprite | Change |
| --- | --- |
| Every Level 1 minion | new script: **when I receive (level 2)** ![when I receive (message1)](../../assets/scratch/icon-block-when-i-receive.png) → **hide** ![hide](../../assets/scratch/icon-block-hide.png) |
| New **Enemy L2** (duplicate of Enemy) | flag script: **hide** ![hide](../../assets/scratch/icon-block-hide.png) instead of **show**; new script: **when I receive (level 2)** ![when I receive (message1)](../../assets/scratch/icon-block-when-i-receive.png) → **show** ![show](../../assets/scratch/icon-block-show.png); glides set to a Maze 2 corridor |

1. Give every Level 1 minion the hide-on-level-2 script.
2. Right-click **Enemy**, **duplicate**, rename it `Enemy L2`. Delete the hide-on-level-2 script it copied. Change its flag script's **show** to **hide** and add the show-on-level-2 script.
3. With **Maze 2** showing, set Enemy L2's **go to** and both **glide** blocks to a Maze 2 corridor, as in [Enemies and Lives Part 3](../maze-4-enemies-and-lives/#part3).
4. Click **Maze 1** on the Stage again. Play both levels from the green flag.
5. Save it: click the project title box at the top of Scratch and change the name to `maze-level-2`. (Click the grey box to copy the name, then click in the title box and press **Ctrl+V**.) Then choose **File → Save to your computer** ![File menu](../../assets/scratch/icon-menu-file.png). Your file **maze-level-2.sb3** goes to your **Downloads** folder. The grey box only copies the name. It doesn't download anything.

- [ ] Level 1 minions vanish and Enemy L2 patrols Maze 2
- [ ] The green flag always starts on Maze 1, Level 1
- [ ] **maze-level-2.sb3** is saved

## Extra · Finished early?

Optional. Add **Maze 3** the same way: inside the **else**, check **Level = 2** before you broadcast **you win**.

## Troubleshooting

| Problem | Fix |
| --- | --- |
| The game starts on Maze 2 | The Stage's flag script must **switch backdrop to Maze 1** and **set Level to 1**. |
| You win straight away on Maze 1 | **broadcast you win** is in the top part of the if-else. Move it to **else**. |
| A coin on Level 2 is inside a wall | Its Level 2 **go to** numbers are from Maze 1. Redo Part 4A, step 3 with Maze 2 showing. |
| Score goes up 2 for one coin on Level 2 | The coin's Level 2 script is missing **stop other scripts in sprite**. |
| Enemy L2 hurts you on Level 1 | Its flag script must **hide** it. |
