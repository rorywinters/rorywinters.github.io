---
title: Extra: Stunned (Brief Invincibility)
program: Scratch
foldintro: yes
blurb: When a minion catches you, you flash for 2 seconds and can't lose another life, instead of being sent back to the start. About 20 minutes.
---
Getting caught now sends you back to the start. Instead, you will lose a life, stay where you are and flash for two seconds. While you flash, minions cannot hurt you. This is an extra for your finished Maze Game: add any extras you like, in any order, unless a lesson says it needs another one first. These steps are for Scratch 3 at [scratch.mit.edu](https://scratch.mit.edu).

**The Maze Game Extras:** [16 Timer](../mx-timer/) · [17 Spinning items](../mx-spinning-gem/) · [18 Rainbow items](../mx-rainbow/) · [19 Fade-out items](../mx-fade-out/) · [20 Music and sound](../mx-music/) · [21 Power-ups](../mx-power-up/) · [22 Random-moving minions](../mx-wandering/) · [23 Bounce off walls](../mx-bounce/) · [24 Homing minions](../mx-homing/) · 25 Stunned (this lesson) · [26 Teleport pad](../mx-teleport/) · [27 Keys and locked doors](../mx-key-door/) · [28 Projectiles](../mx-projectiles/) · [29 Destroy minions](../mx-destroy/) · [30 Level 2](../mx-level-2/) · [31 Easy or Hard](../mx-easy-hard/) · [32 Boss minion](../mx-boss/) · [33 Two players](../mx-two-player/)

### About this lesson

- **Learning objective:** We are learning to use a sprite-only variable as an on/off switch that changes what the game loop does.
- **Prior knowledge:** [Art and Animation for the Maze](../maze-6-art-and-animation/) (the finished Maze Game)
- **File you need:** your latest Maze Game file, for example **maze-game-art.sb3** (in your **Downloads** folder)
- **Time:** about 20 minutes

### Success criteria

- I can make a Safe variable for the Player only.
- I can flash the player with the ghost effect for 2 seconds.
- I can ignore enemy hits while Safe is 1.

### Key vocabulary

| Word | Meaning |
| --- | --- |
| **Invincibility frames** | A short time after a hit when you can't be hurt again. Most games have them. |
| **For this sprite only** | A variable only one sprite can see and change. |
| **Flag variable** | A variable used as a switch: 1 for on, 0 for off. |

### Colour key

| Colour | Meaning |
| --- | --- |
| Green | Safe to change. No real effect on speed. |
| Amber | Raises the load a little. Fine at the values given. |
| Red | Use with caution. Big effect on speed or memory. |

This lesson has no amber or red settings.

### Where things are

Same places as before. **< > and < >** ![< > and < >](../../assets/scratch/icon-block-and.png) and **( ) = ( )** ![( ) = (50)](../../assets/scratch/icon-block-equals.png) are in **Operators** ![Operators](../../assets/scratch/icon-cat-operators.png).

```brief
Part 1 · Open and save a copy
1 · Open | File → Load from your computer → your latest maze game | Title: maze-stunned
Part 2 · The Safe switch
2 · Variable | Make a Variable · Safe · For this sprite only · untick | Player flag: set Safe to 0 before forever
Part 3 · Change the hit
3 · Hit | if touching red? and Safe = 0 | change Lives by -1 → broadcast stunned · remove go to and wait 1
Part 4 · Flash
4 · Flash | when I receive stunned → set Safe to 1 → repeat 8: set ghost 70 · wait 0.125 · set ghost 0 · wait 0.125 | set Safe to 0 · Save
Extra · Finished early? (optional)
Longer | repeat 12 = 3 seconds
```

## Part 1 · Open and save a copy

1. Go to [scratch.mit.edu](https://scratch.mit.edu), click **Create**, then choose **File → Load from your computer** ![File menu](../../assets/scratch/icon-menu-file.png) and open your latest Maze Game file.
2. Change the title box to `maze-stunned`. Saving under a new name keeps your last working version safe.

- [ ] Your maze game is open and still plays
- [ ] The title says **maze-stunned**

## Part 2 · The Safe switch

1. Click **Player**. Click **Variables** ![Variables](../../assets/scratch/icon-cat-variables.png), then **Make a Variable** ![Make a Variable](../../assets/scratch/icon-block-make-a-variable.png). Type `Safe`, choose **For this sprite only**, click **OK**.
2. Untick the box beside **Safe** in the palette, so it doesn't show on the stage.
3. In the Player's flag script, put **set (Safe) to (`0`)** ![set (my variable) to (0)](../../assets/scratch/icon-block-set-variable.png) just above **forever**.

- [ ] A **Safe** variable for the Player only, hidden
- [ ] The flag script sets Safe to 0

## Part 3 · Change the hit

| Player's red check, before → after | Blocks |
| --- | --- |
| Condition | **< touching color (red)? > and < (Safe) = (`0`) >** ![< > and < >](../../assets/scratch/icon-block-and.png) ![touching color ( )?](../../assets/scratch/icon-block-touching-color.png) ![( ) = (50)](../../assets/scratch/icon-block-equals.png) |
| Inside | **change (Lives) by (`-1`)** ![change (my variable) by (1)](../../assets/scratch/icon-block-change-variable.png) → **broadcast (stunned)** ![broadcast (message1)](../../assets/scratch/icon-block-broadcast.png) |

1. Find the **if touching color (red)?** block in the Player's forever loop. Drag its **touching color** out and put it to one side.
2. Drop **< > and < >** ![< > and < >](../../assets/scratch/icon-block-and.png) (Operators) into the empty hole. Put **touching color** back in its left side. In its right side put **( ) = ( )** ![( ) = (50)](../../assets/scratch/icon-block-equals.png) with the round **Safe** block and `0`.
3. Inside the if, drag out **go to x: y:** and **wait 1 seconds** and delete them. Keep **change Lives by -1**. Add **broadcast** ![broadcast (message1)](../../assets/scratch/icon-block-broadcast.png) with a new message `stunned`.

- [ ] The hit if checks red **and** Safe = 0
- [ ] Inside: change Lives by -1, broadcast stunned

## Part 4 · Flash

| New Player script | Blocks, top to bottom |
| --- | --- |
| Flash | **when I receive (stunned)** ![when I receive (message1)](../../assets/scratch/icon-block-when-i-receive.png) → **set (Safe) to (`1`)** ![set (my variable) to (0)](../../assets/scratch/icon-block-set-variable.png) → **repeat (`8`)** ![repeat (10)](../../assets/scratch/icon-block-repeat.png) [ **set (ghost) effect to (`70`)** ![set (color) effect to (0)](../../assets/scratch/icon-block-set-effect.png) → **wait (`0.125`) seconds** ![wait (1) seconds](../../assets/scratch/icon-block-wait.png) → **set (ghost) effect to (`0`)** ![set (color) effect to (0)](../../assets/scratch/icon-block-set-effect.png) → **wait (`0.125`) seconds** ![wait (1) seconds](../../assets/scratch/icon-block-wait.png) ] → **set (Safe) to (`0`)** ![set (my variable) to (0)](../../assets/scratch/icon-block-set-variable.png) |

1. Build the Flash script as a separate script. In each **set effect to** block, change **color** to **ghost**.
2. 8 flashes × 0.25 seconds = 2 seconds of safety.
3. Play and touch a minion. Lives drops by 1 and you flash, and you can walk right through minions until the flashing stops.
4. Save it: click the project title box at the top of Scratch and change the name to `maze-stunned`. (Click the grey box to copy the name, then click in the title box and press **Ctrl+V**.) Then choose **File → Save to your computer** ![File menu](../../assets/scratch/icon-menu-file.png). Your file **maze-stunned.sb3** goes to your **Downloads** folder. The grey box only copies the name. It doesn't download anything.

- [ ] One hit costs exactly one life, then the player flashes for 2 seconds
- [ ] Minions can't hurt the player while it flashes
- [ ] **maze-stunned.sb3** is saved

## Extra · Finished early?

Optional. Change **repeat 8** to `12` for 3 seconds of safety.

## Troubleshooting

| Problem | Fix |
| --- | --- |
| Lives drops by several at once | The **and Safe = 0** part is missing, or Safe is **For all sprites** with another sprite changing it. |
| The player stays see-through | The last block in the repeat must be **set ghost effect to 0**. |
| The player is never hurt again | **set Safe to 0** is missing at the end of Flash, or at the green flag. |
| Game Over doesn't show at 0 lives | Keep the **if Lives < 1** check in the forever loop. |
