---
title: Extra: Teleport Pad
program: Scratch
foldintro: yes
blurb: Step on a glowing pad and the player jumps across the maze to a second pad, with a sound. About 15 minutes.
---
You add two cyan pads. Step on Pad A and you appear on Pad B, far across the maze. This is an extra for your finished Maze Game: add any extras you like, in any order, unless a lesson says it needs another one first. These steps are for Scratch 3 at [scratch.mit.edu](https://scratch.mit.edu).

**The Maze Game Extras:** [16 Timer](../mx-timer/) · [17 Spinning items](../mx-spinning-gem/) · [18 Rainbow items](../mx-rainbow/) · [19 Fade-out items](../mx-fade-out/) · [20 Music and sound](../mx-music/) · [21 Power-ups](../mx-power-up/) · [22 Random-moving minions](../mx-wandering/) · [23 Bounce off walls](../mx-bounce/) · [24 Homing minions](../mx-homing/) · [25 Stunned](../mx-stunned/) · 26 Teleport pad (this lesson) · [27 Keys and locked doors](../mx-key-door/) · [28 Projectiles](../mx-projectiles/) · [29 Destroy minions](../mx-destroy/) · [30 Level 2](../mx-level-2/) · [31 Easy or Hard](../mx-easy-hard/) · [32 Boss minion](../mx-boss/) · [33 Two players](../mx-two-player/)

### About this lesson

- **Learning objective:** We are learning to move one sprite to another sprite's position when they touch.
- **Prior knowledge:** [Art and Animation for the Maze](../maze-6-art-and-animation/) (the finished Maze Game)
- **File you need:** your latest Maze Game file, for example **maze-game-art.sb3** (in your **Downloads** folder)
- **Time:** about 15 minutes

### Success criteria

- I can paint two pads and place them in different parts of the maze.
- I can send the player to Pad B when it touches Pad A.

### Key vocabulary

| Word | Meaning |
| --- | --- |
| **Teleport** | Jumping from one place to another without travelling between. |
| **go to (sprite)** | The **go to (random position)** ![go to (random position)](../../assets/scratch/icon-block-go-to-random.png) block with a sprite picked in its dropdown: jumps to where that sprite is. |
| **One-way** | Pad A sends you to Pad B; Pad B sends you nowhere. |

### Colour key

| Colour | Meaning |
| --- | --- |
| Green | Safe to change. No real effect on speed. |
| Amber | Raises the load a little. Fine at the values given. |
| Red | Use with caution. Big effect on speed or memory. |

This lesson has no amber or red settings.

### Where things are

Same places as before. **go to (random position)** ![go to (random position)](../../assets/scratch/icon-block-go-to-random.png) is in **Motion** ![Motion](../../assets/scratch/icon-cat-motion.png), just under **move**.

```brief
Part 1 · Open and save a copy
1 · Open | File → Load from your computer → your latest maze game | Title: maze-teleport
Part 2 · Two pads
2 · Pads | Paint · Circle · Fill #00C8C8 · flat oval | name Pad A · duplicate → Pad B · far apart, in open floor
Part 3 · Teleport
3 · Player | forever: if touching Pad A? → go to Pad B → start sound pop | Pads: flag → show · when I receive clear → hide · Save
Extra · Finished early? (optional)
Two-way | Pad B → Pad A · then wait 1 so you don't bounce back
```

## Part 1 · Open and save a copy

1. Go to [scratch.mit.edu](https://scratch.mit.edu), click **Create**, then choose **File → Load from your computer** ![File menu](../../assets/scratch/icon-menu-file.png) and open your latest Maze Game file.
2. Change the title box to `maze-teleport`. Saving under a new name keeps your last working version safe.

- [ ] Your maze game is open and still plays
- [ ] The title says **maze-teleport**

## Part 2 · Two pads

| Pads | Value |
| --- | --- |
| Tool | **Circle** ![Circle](../../assets/scratch/icon-paint-tool-circle.png), a wide flat oval on the crosshair |
| **Fill** ![Fill](../../assets/scratch/icon-paint-fill-colour.png) | **#00C8C8** (cyan) |
| Names | `Pad A`, `Pad B` |

1. Hover **Choose a Sprite** ![Choose a Sprite](../../assets/scratch/icon-choose-sprite.png) and click **Paint** ![Paint](../../assets/scratch/icon-sprite-menu-paint.png). Draw a cyan oval on the crosshair, about as wide as the player.
   ![Paint button | The cat button under the stage with its column of buttons open and the mouse on Paint, the paintbrush, second up from the cat](../../assets/scratch/shots/choose-sprite-menu-paint.png)
2. Name it `Pad A`. Right-click it in the sprite list, choose **duplicate**, and rename the copy `Pad B`.
3. Drag Pad A into a path near the start and Pad B far away, in open floor (not touching a wall).

- [ ] **Pad A** near the start, **Pad B** far away

## Part 3 · Teleport

| Where | Blocks |
| --- | --- |
| Player's **forever**, at the bottom | **if < touching (Pad A)? > then** ![if < > then](../../assets/scratch/icon-block-if-then.png) ![touching ( )?](../../assets/scratch/icon-block-touching.png) [ **go to (Pad B)** ![go to (random position)](../../assets/scratch/icon-block-go-to-random.png) → **start sound (pop)** ![start sound ( )](../../assets/scratch/icon-block-start-sound.png) ] |
| Pad A and Pad B | **when green flag clicked** ![when green flag clicked](../../assets/scratch/icon-block-when-flag-clicked.png) → **show** ![show](../../assets/scratch/icon-block-show.png)  ·  **when I receive (clear)** ![when I receive (message1)](../../assets/scratch/icon-block-when-i-receive.png) → **hide** ![hide](../../assets/scratch/icon-block-hide.png) |

1. Click **Player**. At the bottom of its forever, add the if from the table. Set **touching** to **Pad A**. Drag **go to (random position)** ![go to (random position)](../../assets/scratch/icon-block-go-to-random.png) inside and change its dropdown to **Pad B**.
2. Give Pad A both pad scripts, then drag them onto Pad B's tile.
3. Play and step onto Pad A. You appear on Pad B.
4. Save it: click the project title box at the top of Scratch and change the name to `maze-teleport`. (Click the grey box to copy the name, then click in the title box and press **Ctrl+V**.) Then choose **File → Save to your computer** ![File menu](../../assets/scratch/icon-menu-file.png). Your file **maze-teleport.sb3** goes to your **Downloads** folder. The grey box only copies the name. It doesn't download anything.

- [ ] Touching Pad A puts the player on Pad B
- [ ] Standing on Pad B does nothing
- [ ] **maze-teleport.sb3** is saved

## Extra · Finished early?

Optional. Make it two-way: add a second if for **touching (Pad B)?** → **go to (Pad A)**. Add **wait (`1`) seconds** ![wait (1) seconds](../../assets/scratch/icon-block-wait.png) after each jump, or you'll bounce back and forth forever. Step off the pad during that second.

## Troubleshooting

| Problem | Fix |
| --- | --- |
| Nothing happens on Pad A | The **touching** dropdown still says **mouse-pointer**. Pick **Pad A**. |
| The player lands in a wall | Pad B touches a wall. Move it into open floor. |
| The player flickers between pads | You made it two-way without the **wait 1**. |
