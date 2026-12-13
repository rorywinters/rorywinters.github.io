---
title: Extra: Keys and Locked Doors
program: Scratch
foldintro: yes
blurb: A locked brown door blocks the way to the goal. Find the gold key, and the door disappears. About 20 minutes.
---
A brown door blocks the path to the goal and acts like a wall. Somewhere else is a gold key. Touch the key and the door unlocks. This is an extra for your finished Maze Game: add any extras you like, in any order, unless a lesson says it needs another one first. These steps are for Scratch 3 at [scratch.mit.edu](https://scratch.mit.edu).

**The Maze Game Extras:** [16 Timer](../mx-timer/) · [17 Spinning items](../mx-spinning-gem/) · [18 Rainbow items](../mx-rainbow/) · [19 Fade-out items](../mx-fade-out/) · [20 Music and sound](../mx-music/) · [21 Power-ups](../mx-power-up/) · [22 Random-moving minions](../mx-wandering/) · [23 Bounce off walls](../mx-bounce/) · [24 Homing minions](../mx-homing/) · [25 Stunned](../mx-stunned/) · [26 Teleport pad](../mx-teleport/) · 27 Keys and locked doors (this lesson) · [28 Projectiles](../mx-projectiles/) · [29 Destroy minions](../mx-destroy/) · [30 Level 2](../mx-level-2/) · [31 Easy or Hard](../mx-easy-hard/) · [32 Boss minion](../mx-boss/) · [33 Two players](../mx-two-player/)

### About this lesson

- **Learning objective:** We are learning to use a broadcast to change one sprite when another is touched, and add a new kind of wall.
- **Prior knowledge:** [Art and Animation for the Maze](../maze-6-art-and-animation/) (the finished Maze Game)
- **File you need:** your latest Maze Game file, for example **maze-game-art.sb3** (in your **Downloads** folder)
- **Time:** about 20 minutes

### Success criteria

- I can make a door the player can't walk through.
- I can make a key that broadcasts unlock and hides.
- I can make the door disappear when it hears unlock.

### Key vocabulary

| Word | Meaning |
| --- | --- |
| **Locked door** | A barrier that stays until the player finds the key. |
| **< > or < >** | An Operators block: true if either side is true. |
| **Gate** | A point in a level the player must unlock to pass. |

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
1 · Open | File → Load from your computer → your latest maze game | Title: maze-key-door
Part 2 · Door and key
2A · Door | Paint · Rectangle · Fill #8B4513 | name Door · blocks the only path to the goal
2B · Key | Paint · Circle + Rectangle · Fill #C8A000 | name Key · far from the door
Part 3 · Make the door solid
3 · Player | each of the 4 wall ifs: < touching color blue? > or < touching Door? >
Part 4 · Unlock
4 · Scripts | Key: flag → show → wait until touching Player? → start sound → broadcast unlock → hide | Door: flag → show · when I receive unlock → hide · both: when I receive clear → hide · Save
Extra · Finished early? (optional)
Key count | Keys variable shown on stage
```

## Part 1 · Open and save a copy

1. Go to [scratch.mit.edu](https://scratch.mit.edu), click **Create**, then choose **File → Load from your computer** ![File menu](../../assets/scratch/icon-menu-file.png) and open your latest Maze Game file.
2. Change the title box to `maze-key-door`. Saving under a new name keeps your last working version safe.

- [ ] Your maze game is open and still plays
- [ ] The title says **maze-key-door**

## Part 2 · Door and key

### 2A · The door

| Door | Value |
| --- | --- |
| Tool | **Rectangle** ![Rectangle](../../assets/scratch/icon-paint-tool-rectangle.png) |
| **Fill** ![Fill](../../assets/scratch/icon-paint-fill-colour.png) | **#8B4513** (brown) |
| Size | as thick as a wall, as wide as the gap it fills |
| Sprite name | `Door` |

1. Paint a new sprite: a brown rectangle on the crosshair. Name it `Door`.
2. Drag it into the only path to the goal so it fills the gap from wall to wall. If your maze has two ways to the goal, add a blue wall to close one in the **Maze 1** backdrop.

- [ ] A brown **Door** closes the only way to the goal

### 2B · The key

| Key | Value |
| --- | --- |
| Tools | **Circle** ![Circle](../../assets/scratch/icon-paint-tool-circle.png) for the ring, **Rectangle** ![Rectangle](../../assets/scratch/icon-paint-tool-rectangle.png) for the shaft |
| **Fill** ![Fill](../../assets/scratch/icon-paint-fill-colour.png) | **#C8A000** (gold) |
| Sprite name | `Key` |

1. Paint a new sprite: a gold circle with a gold bar sticking out. Name it `Key`, size it like a coin, and put it far from the door.

- [ ] A gold **Key** somewhere away from the door

## Part 3 · Make the door solid

| Player's 4 wall ifs, before → after | Condition |
| --- | --- |
| Each one | **< touching color (blue)? > or < touching (Door)? >** ![< > or < >](../../assets/scratch/icon-block-or.png) ![touching color ( )?](../../assets/scratch/icon-block-touching-color.png) ![touching ( )?](../../assets/scratch/icon-block-touching.png) |

1. Click **Player**. In the **right arrow** if, find the inner **if touching color (blue)?**. Drag the **touching color** block out.
2. Drop **< > or < >** ![< > or < >](../../assets/scratch/icon-block-or.png) in the empty hole. Put **touching color** back in its left side and **touching (Door)?** ![touching ( )?](../../assets/scratch/icon-block-touching.png) in its right side.
3. Do the same for the left, up and down ifs.
4. Play. The door now stops you, just like a wall.

- [ ] The player can't pass the door from any side

## Part 4 · Unlock

| Sprite | Scripts |
| --- | --- |
| Key | **when green flag clicked** ![when green flag clicked](../../assets/scratch/icon-block-when-flag-clicked.png) → **show** ![show](../../assets/scratch/icon-block-show.png) → **wait until < touching (Player)? >** ![wait until < >](../../assets/scratch/icon-block-wait-until.png) → **start sound (pop)** ![start sound ( )](../../assets/scratch/icon-block-start-sound.png) → **broadcast (unlock)** ![broadcast (message1)](../../assets/scratch/icon-block-broadcast.png) → **hide** ![hide](../../assets/scratch/icon-block-hide.png) |
| Door | **when green flag clicked** ![when green flag clicked](../../assets/scratch/icon-block-when-flag-clicked.png) → **show** ![show](../../assets/scratch/icon-block-show.png)  ·  **when I receive (unlock)** ![when I receive (message1)](../../assets/scratch/icon-block-when-i-receive.png) → **hide** ![hide](../../assets/scratch/icon-block-hide.png) |
| Both | **when I receive (clear)** ![when I receive (message1)](../../assets/scratch/icon-block-when-i-receive.png) → **hide** ![hide](../../assets/scratch/icon-block-hide.png) |

1. Build the Key script. Make a new message `unlock` in the **broadcast** dropdown.
2. Build the Door scripts.
3. Play. The door blocks you, you fetch the key, and the door disappears. A hidden sprite can't be touched, so the path is open.
4. Save it: click the project title box at the top of Scratch and change the name to `maze-key-door`. (Click the grey box to copy the name, then click in the title box and press **Ctrl+V**.) Then choose **File → Save to your computer** ![File menu](../../assets/scratch/icon-menu-file.png). Your file **maze-key-door.sb3** goes to your **Downloads** folder. The grey box only copies the name. It doesn't download anything.

- [ ] Touching the key makes the door vanish
- [ ] The green flag brings back the key and a locked door
- [ ] **maze-key-door.sb3** is saved

## Extra · Finished early?

Optional. Make a **Keys** variable for all sprites. The Stage sets it to 0 at the flag; the Key adds 1 before **broadcast unlock**, so players see they're carrying it.

## Troubleshooting

| Problem | Fix |
| --- | --- |
| I walk through the door | One of the 4 wall ifs is missing the **or touching Door** part. |
| The door is gone at the start | **show** ![show](../../assets/scratch/icon-block-show.png) is missing on the Door's flag script. |
| I get stuck in the door after a new game | The door's spot overlaps the start. Move it. |
