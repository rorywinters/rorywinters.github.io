---
title: Extra: Projectiles
program: Scratch
foldintro: yes
blurb: Press space to fire a shot in the direction you last moved. Each shot is a clone that flies until it hits a wall or the edge. About 25 minutes.
---
Your player can now shoot. Press space and a small black shot flies the way you last moved, until it hits a wall. This is an extra for your finished Maze Game: add any extras you like, in any order, unless a lesson says it needs another one first. These steps are for Scratch 3 at [scratch.mit.edu](https://scratch.mit.edu).

**The Maze Game Extras:** [16 Timer](../mx-timer/) · [17 Spinning items](../mx-spinning-gem/) · [18 Rainbow items](../mx-rainbow/) · [19 Fade-out items](../mx-fade-out/) · [20 Music and sound](../mx-music/) · [21 Power-ups](../mx-power-up/) · [22 Random-moving minions](../mx-wandering/) · [23 Bounce off walls](../mx-bounce/) · [24 Homing minions](../mx-homing/) · [25 Stunned](../mx-stunned/) · [26 Teleport pad](../mx-teleport/) · [27 Keys and locked doors](../mx-key-door/) · 28 Projectiles (this lesson) · [29 Destroy minions](../mx-destroy/) · [30 Level 2](../mx-level-2/) · [31 Easy or Hard](../mx-easy-hard/) · [32 Boss minion](../mx-boss/) · [33 Two players](../mx-two-player/)

### About this lesson

- **Learning objective:** We are learning to use clones as projectiles that fly in the direction the player faces.
- **Prior knowledge:** [Art and Animation for the Maze](../maze-6-art-and-animation/) (the finished Maze Game)
- **File you need:** your latest Maze Game file, for example **maze-game-art.sb3** (in your **Downloads** folder)
- **Time:** about 25 minutes

### Success criteria

- I can make the player face the way it moves without its picture turning.
- I can create a shot clone when space is pressed.
- I can make each shot fly until it hits a wall or the edge, then delete itself.

### Key vocabulary

| Word | Meaning |
| --- | --- |
| **Projectile** | Something fired that flies by itself: a bullet, arrow or fireball. |
| **Clone** | A copy of a sprite made while the game runs. Each runs **when I start as a clone** ![when I start as a clone](../../assets/scratch/icon-block-when-start-as-clone.png). |
| **( ) of ( )** | A Sensing block that reads another sprite's value, like its direction. |

### Colour key

| Colour | Meaning |
| --- | --- |
| Green | Safe to change. No real effect on speed. |
| Amber | Raises the load a little. Fine at the values given. |
| Red | Use with caution. Big effect on speed or memory. |

**create clone** is amber: each shot is a clone, and Scratch allows about 300 at once. Shots delete themselves, so normal play is fine.

### Where things are

Same places as before. **create clone of** ![create clone of (myself)](../../assets/scratch/icon-block-create-clone.png), **when I start as a clone** ![when I start as a clone](../../assets/scratch/icon-block-when-start-as-clone.png) and **delete this clone** ![delete this clone](../../assets/scratch/icon-block-delete-this-clone.png) are at the bottom of **Control** ![Control](../../assets/scratch/icon-cat-control.png). **(backdrop #) of (Stage)** is near the bottom of **Sensing** ![Sensing](../../assets/scratch/icon-cat-sensing.png).

```brief
Part 1 · Open and save a copy
1 · Open | File → Load from your computer → your latest maze game | Title: maze-shots
Part 2 · Face the way you move
2 · Player | flag: set rotation style don't rotate | in each key if: point in direction 90 · -90 · 0 · 180
Part 3 · The shot
3A · Paint | Paint · Circle · Fill #000000 · tiny | name Shot · flag → hide · when I receive clear → hide
3B · Fire | Player: when space key pressed → create clone of Shot
3C · Fly | Shot: when I start as a clone → go to Player → point in direction (direction of Player) → show | repeat until touching blue? or touching edge?: move 15 → delete this clone · Save
Extra · Finished early? (optional)
Pew | start sound in the Player's space script
```

## Part 1 · Open and save a copy

1. Go to [scratch.mit.edu](https://scratch.mit.edu), click **Create**, then choose **File → Load from your computer** ![File menu](../../assets/scratch/icon-menu-file.png) and open your latest Maze Game file.
2. Change the title box to `maze-shots`. Saving under a new name keeps your last working version safe.

- [ ] Your maze game is open and still plays
- [ ] The title says **maze-shots**

## Part 2 · Face the way you move

| Player | Add |
| --- | --- |
| Flag script, under **go to** | **set rotation style (don't rotate)** ![set rotation style](../../assets/scratch/icon-block-set-rotation-style.png) |
| **if key (right arrow)** | **point in direction (`90`)** ![point in direction (90)](../../assets/scratch/icon-block-point-in-direction.png) |
| **if key (left arrow)** | **point in direction (`-90`)** ![point in direction (90)](../../assets/scratch/icon-block-point-in-direction.png) |
| **if key (up arrow)** | **point in direction (`0`)** ![point in direction (90)](../../assets/scratch/icon-block-point-in-direction.png) |
| **if key (down arrow)** | **point in direction (`180`)** ![point in direction (90)](../../assets/scratch/icon-block-point-in-direction.png) |

1. Click **Player** and add the blocks from the table, each one at the top of its key if.
2. **don't rotate** keeps the yellow ball and its eyes upright. The direction still changes; you just can't see it. The shot will read it.

- [ ] Each key if starts with a point in direction block

## Part 3 · The shot

### 3A · Paint the shot

| Shot | Value |
| --- | --- |
| Tool | **Circle** ![Circle](../../assets/scratch/icon-paint-tool-circle.png), very small, on the crosshair |
| **Fill** ![Fill](../../assets/scratch/icon-paint-fill-colour.png) | **#000000** (black) |
| Sprite name | `Shot` |
| Scripts | **when green flag clicked** ![when green flag clicked](../../assets/scratch/icon-block-when-flag-clicked.png) → **hide** ![hide](../../assets/scratch/icon-block-hide.png)  ·  **when I receive (clear)** ![when I receive (message1)](../../assets/scratch/icon-block-when-i-receive.png) → **hide** ![hide](../../assets/scratch/icon-block-hide.png) |

1. Paint a tiny black dot on the crosshair. Name it `Shot` and build its two scripts. The original Shot stays hidden; only its clones fly.

- [ ] A hidden sprite named **Shot**

### 3B · Fire

| Player script | Blocks |
| --- | --- |
| Fire | **when (space) key pressed** ![when (space) key pressed](../../assets/scratch/icon-block-when-key-pressed.png) → **create clone of (Shot)** ![create clone of (myself)](../../assets/scratch/icon-block-create-clone.png) |

1. Click **Player** and build the Fire script. Change the clone dropdown from **myself** to **Shot**. The Player makes the clone, so pressing space makes one shot at a time.

### 3C · Fly

| Shot script | Blocks, top to bottom |
| --- | --- |
| Fly | **when I start as a clone** ![when I start as a clone](../../assets/scratch/icon-block-when-start-as-clone.png) → **go to (Player)** ![go to (random position)](../../assets/scratch/icon-block-go-to-random.png) → **point in direction ( (direction) of (Player) )** ![point in direction (90)](../../assets/scratch/icon-block-point-in-direction.png) → **show** ![show](../../assets/scratch/icon-block-show.png) → **repeat until < < touching color (blue)? > or < touching (edge)? > >** ![repeat until < >](../../assets/scratch/icon-block-repeat-until.png) ![< > or < >](../../assets/scratch/icon-block-or.png) [ **move (`15`) steps** ![move (10) steps](../../assets/scratch/icon-block-move-steps.png) ] → **delete this clone** ![delete this clone](../../assets/scratch/icon-block-delete-this-clone.png) |

1. Click **Shot** and build the Fly script.
2. For the direction: drag **(backdrop #) of (Stage)** from Sensing into **point in direction**. Change **Stage** to **Player** first, then the left dropdown to **direction**.
3. In **repeat until**, put **or** ![< > or < >](../../assets/scratch/icon-block-or.png), with **touching color** ![touching color ( )?](../../assets/scratch/icon-block-touching-color.png) (eyedropper on a wall) on the left and **touching (edge)?** ![touching ( )?](../../assets/scratch/icon-block-touching.png) on the right.
4. Play. Move, then press space. A shot flies the way you last moved and vanishes at a wall.
5. Save it: click the project title box at the top of Scratch and change the name to `maze-shots`. (Click the grey box to copy the name, then click in the title box and press **Ctrl+V**.) Then choose **File → Save to your computer** ![File menu](../../assets/scratch/icon-menu-file.png). Your file **maze-shots.sb3** goes to your **Downloads** folder. The grey box only copies the name. It doesn't download anything.

- [ ] Space fires a shot the way the player last moved
- [ ] Shots disappear at walls and the stage edge
- [ ] **maze-shots.sb3** is saved

## Extra · Finished early?

Optional. Add a sound (Effects category) to the Player and **start sound** ![start sound ( )](../../assets/scratch/icon-block-start-sound.png) under **create clone of Shot**.

## Troubleshooting

| Problem | Fix |
| --- | --- |
| Shots always go right | **point in direction** in the Fly script isn't reading **direction of Player**. |
| Hundreds of shots appear | The space script is on the **Shot** sprite. Clones run it too. Move it to the Player. |
| The player's picture turns sideways | **set rotation style (don't rotate)** is missing. |
| Shots stop straight away | The shot starts touching a wall. Fire from open floor, or make the dot smaller. |
