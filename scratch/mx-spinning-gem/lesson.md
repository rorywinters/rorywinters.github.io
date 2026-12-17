---
title: Extra: A Spinning Gem
program: Scratch
foldintro: yes
blurb: Paint a gem worth 3 points that spins on the spot with a turn block in a forever loop. About 15 minutes.
---
You add a special pickup: a purple gem that spins all the time and is worth 3 points. This is an extra for your finished Maze Game: add any extras you like, in any order, unless a lesson says it needs another one first. These steps are for Scratch 3 at [scratch.mit.edu](https://scratch.mit.edu).

**The Maze Game Extras:** [16 Timer](../mx-timer/) · 17 Spinning items (this lesson) · [18 Rainbow items](../mx-rainbow/) · [19 Fade-out items](../mx-fade-out/) · [20 Music and sound](../mx-music/) · [21 Power-ups](../mx-power-up/) · [22 Random-moving minions](../mx-wandering/) · [23 Bounce off walls](../mx-bounce/) · [24 Homing minions](../mx-homing/) · [25 Stunned](../mx-stunned/) · [26 Teleport pad](../mx-teleport/) · [27 Keys and locked doors](../mx-key-door/) · [28 Projectiles](../mx-projectiles/) · [29 Destroy minions](../mx-destroy/) · [30 Level 2](../mx-level-2/) · [31 Easy or Hard](../mx-easy-hard/) · [32 Boss minion](../mx-boss/) · [33 Two players](../mx-two-player/)

### About this lesson

- **Learning objective:** We are learning to make a sprite spin by turning it a few degrees every frame.
- **Prior knowledge:** [Art and Animation for the Maze](../maze-6-art-and-animation/) (the finished Maze Game)
- **File you need:** your latest Maze Game file, for example **maze-game-art.sb3** (in your **Downloads** folder)
- **Time:** about 15 minutes

### Success criteria

- I can paint a gem and make it worth 3 points.
- I can make it spin with turn right in a forever loop.

### Key vocabulary

| Word | Meaning |
| --- | --- |
| **Rotate** | Turn around a centre point. Scratch measures it in degrees. |
| **Degrees** | How far to turn. 360 is all the way round. |
| **Costume centre** | The point a sprite turns around: the crosshair in the paint editor. |

### Colour key

| Colour | Meaning |
| --- | --- |
| Green | Safe to change. No real effect on speed. |
| Amber | Raises the load a little. Fine at the values given. |
| Red | Use with caution. Big effect on speed or memory. |

This lesson has no amber or red settings.

### Where things are

Same places as before. **turn right ( ) degrees** ![turn right (15) degrees](../../assets/scratch/icon-block-turn-right.png) is in **Motion** ![Motion](../../assets/scratch/icon-cat-motion.png).

```brief
Part 1 · Open and save a copy
1 · Open | File → Load from your computer → your latest maze game | Title: maze-gem
Part 2 · Paint the gem
2 · Gem | Paint · Rectangle · Fill #9030E0 · on the crosshair | Select → turn it into a diamond · name Gem · in a dead end
Part 3 · Collect and spin
3A · Collect | flag → show → wait until touching Player? | change Score by 3 → start sound pop → hide · when I receive clear → hide
3B · Spin | new script: flag → forever: turn right 5 degrees | Save
Extra · Finished early? (optional)
Wobble | turn right 10 · wait 0.2 · turn left 10
```

## Part 1 · Open and save a copy

1. Go to [scratch.mit.edu](https://scratch.mit.edu), click **Create**, then choose **File → Load from your computer** ![File menu](../../assets/scratch/icon-menu-file.png) and open your latest Maze Game file.
2. Change the title box to `maze-gem`. Saving under a new name keeps your last working version safe.

- [ ] Your maze game is open and still plays
- [ ] The title says **maze-gem**

## Part 2 · Paint the gem

| Gem | Value |
| --- | --- |
| Tool | **Rectangle** ![Rectangle](../../assets/scratch/icon-paint-tool-rectangle.png), Shift-drag a square on the crosshair |
| **Fill** ![Fill](../../assets/scratch/icon-paint-fill-colour.png) | **#9030E0** (purple) |
| Shape | turn the square 45° so it's a diamond |
| Sprite name | `Gem` |

1. Hover **Choose a Sprite** ![Choose a Sprite](../../assets/scratch/icon-choose-sprite.png) and click **Paint** ![Paint](../../assets/scratch/icon-sprite-menu-paint.png). Draw a purple square right on the crosshair, so it spins around its middle.
   ![Paint button | The cat button under the stage with its column of buttons open and the mouse on Paint, the paintbrush, second up from the cat](../../assets/scratch/shots/choose-sprite-menu-paint.png)
2. Click it with **Select** ![Select tool](../../assets/scratch/icon-paint-tool-select.png). Drag the round arrow handle under it to turn it into a diamond shape.
3. Name the sprite `Gem`, make it a bit bigger than a coin, and drag it into a dead end.

- [ ] A purple diamond named **Gem** in a dead end

## Part 3 · Collect and spin

### 3A · Collect it

| Gem script | Blocks, top to bottom |
| --- | --- |
| Collect | **when green flag clicked** ![when green flag clicked](../../assets/scratch/icon-block-when-flag-clicked.png) → **show** ![show](../../assets/scratch/icon-block-show.png) → **wait until < touching (Player)? >** ![wait until < >](../../assets/scratch/icon-block-wait-until.png) → **change (Score) by (`3`)** ![change (my variable) by (1)](../../assets/scratch/icon-block-change-variable.png) → **start sound (pop)** ![start sound ( )](../../assets/scratch/icon-block-start-sound.png) → **hide** ![hide](../../assets/scratch/icon-block-hide.png) |
| Hide at the end | **when I receive (clear)** ![when I receive (message1)](../../assets/scratch/icon-block-when-i-receive.png) → **hide** ![hide](../../assets/scratch/icon-block-hide.png) |

1. Click **Code** ![Code tab](../../assets/scratch/icon-tab-code.png) and build both scripts. They are the same as a coin's, with `3` points.

- [ ] Touching the gem adds 3 to Score

### 3B · Spin it

| New Gem script | Blocks |
| --- | --- |
| Spin | **when green flag clicked** ![when green flag clicked](../../assets/scratch/icon-block-when-flag-clicked.png) → **forever** ![forever](../../assets/scratch/icon-block-forever.png) [ **turn right (`5`) degrees** ![turn right (15) degrees](../../assets/scratch/icon-block-turn-right.png) ] |

1. Build the Spin script as a separate script.
2. Click the green flag. The gem spins all the time, even while you play.
3. Save it: click the project title box at the top of Scratch and change the name to `maze-gem`. (Click the grey box to copy the name, then click in the title box and press **Ctrl+V**.) Then choose **File → Save to your computer** ![File menu](../../assets/scratch/icon-menu-file.png). Your file **maze-gem.sb3** goes to your **Downloads** folder. The grey box only copies the name. It doesn't download anything.

- [ ] The gem spins smoothly around its middle
- [ ] **maze-gem.sb3** is saved

## Extra · Finished early?

Optional. Try `15` for a fast spin, or `-5` to spin the other way.

## Troubleshooting

| Problem | Fix |
| --- | --- |
| The gem swings around in a big circle | It wasn't drawn on the crosshair. In **Costumes** ![Costumes tab](../../assets/scratch/icon-tab-costumes.png), drag the shape onto the crosshair. |
| The gem is spinning but can't be collected | Check the touching dropdown says **Player**. |
| The gem stays hidden on a new game | **show** ![show](../../assets/scratch/icon-block-show.png) is missing at the top of the Collect script. |
