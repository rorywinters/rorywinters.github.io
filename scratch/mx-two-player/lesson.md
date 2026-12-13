---
title: Extra: Second Player Mode
program: Scratch
foldintro: yes
blurb: Add a black second player on W A S D who shares the keyboard, the lives and the score. Either player can reach the goal. About 30 minutes.
---
A friend joins on the same keyboard. Player 2 is a black ball moved with **W A S D**. You share the lives and the score, and either of you can reach the goal. This is an extra for your finished Maze Game: add any extras you like, in any order, unless a lesson says it needs another one first. These steps are for Scratch 3 at [scratch.mit.edu](https://scratch.mit.edu).

**The Maze Game Extras:** [16 Timer](../mx-timer/) · [17 Spinning items](../mx-spinning-gem/) · [18 Rainbow items](../mx-rainbow/) · [19 Fade-out items](../mx-fade-out/) · [20 Music and sound](../mx-music/) · [21 Power-ups](../mx-power-up/) · [22 Random-moving minions](../mx-wandering/) · [23 Bounce off walls](../mx-bounce/) · [24 Homing minions](../mx-homing/) · [25 Stunned](../mx-stunned/) · [26 Teleport pad](../mx-teleport/) · [27 Keys and locked doors](../mx-key-door/) · [28 Projectiles](../mx-projectiles/) · [29 Destroy minions](../mx-destroy/) · [30 Level 2](../mx-level-2/) · [31 Easy or Hard](../mx-easy-hard/) · [32 Boss minion](../mx-boss/) · 33 Two players (this lesson)

### About this lesson

- **Learning objective:** We are learning to reuse a sprite's code for a second player and make other sprites react to either player.
- **Prior knowledge:** [Art and Animation for the Maze](../maze-6-art-and-animation/) (the finished Maze Game)
- **File you need:** your latest Maze Game file, for example **maze-game-art.sb3** (in your **Downloads** folder)
- **Time:** about 30 minutes

### Success criteria

- I can duplicate the player and change its keys to W A S D.
- I can give Player 2 its own look and start spot.
- I can make coins count for either player.

### Key vocabulary

| Word | Meaning |
| --- | --- |
| **Local multiplayer** | Two people playing on one computer. |
| **Co-op** | Players work together for one shared score. |
| **< > or < >** | True when either side is true: touching Player **or** Player2. |

### Colour key

| Colour | Meaning |
| --- | --- |
| Green | Safe to change. No real effect on speed. |
| Amber | Raises the load a little. Fine at the values given. |
| Red | Use with caution. Big effect on speed or memory. |

This lesson has no amber or red settings.

### Where things are

Same places as before. **< > or < >** ![< > or < >](../../assets/scratch/icon-block-or.png) is in **Operators** ![Operators](../../assets/scratch/icon-cat-operators.png).

```brief
Part 1 · Open and save a copy
1 · Open | File → Load from your computer → your latest maze game | Title: maze-two-player
Part 2 · Make Player 2
2A · Copy | right-click Player → duplicate → Player2 | Costumes: recolour the ball #000000 · eyes #FFFFFF
2B · Keys | right → d · left → a · up → w · down → s | start spot: x -170 y -150 (or a free spot) in flag and hit scripts
Part 3 · Pickups for both
3 · Coins | wait until < touching Player? > or < touching Player2? > | every coin, gem and heart · Save
Extra · Finished early? (optional)
Own scores | Score2 for Player 2
```

## Part 1 · Open and save a copy

1. Go to [scratch.mit.edu](https://scratch.mit.edu), click **Create**, then choose **File → Load from your computer** ![File menu](../../assets/scratch/icon-menu-file.png) and open your latest Maze Game file.
2. Change the title box to `maze-two-player`. Saving under a new name keeps your last working version safe.

- [ ] Your maze game is open and still plays
- [ ] The title says **maze-two-player**

## Part 2 · Make Player 2

### 2A · The copy

| Player2 costumes | Value |
| --- | --- |
| Ball **Fill** ![Fill](../../assets/scratch/icon-paint-fill-colour.png) | **#000000** (black) |
| Eyes **Fill** ![Fill](../../assets/scratch/icon-paint-fill-colour.png) | **#FFFFFF** (white) |

1. Right-click **Player** and choose **duplicate**. Rename the copy `Player2`. It has all of Player's scripts and costumes.
2. Click **Costumes** ![Costumes tab](../../assets/scratch/icon-tab-costumes.png). On each costume, click the ball with **Select** ![Select tool](../../assets/scratch/icon-paint-tool-select.png) and set its **Fill** ![Fill](../../assets/scratch/icon-paint-fill-colour.png) to black, then set the eyes to white.

- [ ] **Player2** is a black ball with white eyes

### 2B · Keys and start spot

| Player2's key ifs | Change the key to |
| --- | --- |
| right arrow | `d` |
| left arrow | `a` |
| up arrow | `w` |
| down arrow | `s` |

1. Click **Player2**, then **Code** ![Code tab](../../assets/scratch/icon-tab-code.png). In each key if, change the **key pressed?** dropdown as in the table.
2. Pick a free start spot next to Player 1's, for example x `-170` y `-150` if that's open floor. Type it into Player2's flag **go to x: y:** and any **go to x: y:** in its hit if.
3. If you have the Projectiles extra, delete Player2's **when space key pressed** script: shots only follow Player 1.
4. Play with a friend: one on the arrows, one on W A S D. Getting caught takes a shared life.

- [ ] Both players move at once on their own keys
- [ ] Both are stopped by walls and hurt by minions

## Part 3 · Pickups for both

| Each coin (and Gem, Heart, Key) | Condition |
| --- | --- |
| **wait until** | **< touching (Player)? > or < touching (Player2)? >** ![< > or < >](../../assets/scratch/icon-block-or.png) ![touching ( )?](../../assets/scratch/icon-block-touching.png) |

1. Click **Coin**. Drag **touching (Player)?** out of its **wait until**, drop **or** ![< > or < >](../../assets/scratch/icon-block-or.png) in, put it back on the left, and add **touching (Player2)?** ![touching ( )?](../../assets/scratch/icon-block-touching.png) on the right.
2. Do the same on every coin, and on any gem, heart or key you've added.
3. Save it: click the project title box at the top of Scratch and change the name to `maze-two-player`. (Click the grey box to copy the name, then click in the title box and press **Ctrl+V**.) Then choose **File → Save to your computer** ![File menu](../../assets/scratch/icon-menu-file.png). Your file **maze-two-player.sb3** goes to your **Downloads** folder. The grey box only copies the name. It doesn't download anything.

- [ ] Either player can collect every pickup
- [ ] Either player reaching the goal shows You Win
- [ ] **maze-two-player.sb3** is saved

## Extra · Finished early?

Optional. Make it a race: a **Score2** variable for Player 2's coins. Each coin uses **if touching Player2 then change Score2 else change Score**.

## Troubleshooting

| Problem | Fix |
| --- | --- |
| Both players move with the arrows | Player2's key dropdowns still say arrow keys. |
| Player 2 starts inside a wall | Change its **go to x: y:** numbers. |
| Player 2 can't pick up coins | That coin's **wait until** is missing the **or touching Player2** part. |
| One arrow key moves Player 2 | One key if was missed. Check all four. |
