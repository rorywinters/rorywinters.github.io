---
title: Draw a Maze and Move the Player
program: Scratch
demo: ../demos/maze-game/
demothumb: ../demos/maze-game/thumb.png
demotext: Where this game ends up after Lesson 14: solid walls, coins, enemies, lives and a win screen. Try it on a laptop or a phone. It is a demo made with plain JavaScript; your version is made in Scratch, starting today.
foldintro: yes
blurb: Paint a maze backdrop with blue walls and a green goal, paint a small round player, and drive it with a smooth arrow-key game loop. First lesson of the Maze Game. About 30 minutes.
---
You start the **Maze Game**: a maze painted on the backdrop, a small round player that you steer with the arrow keys, and a green square to reach. In the next lessons you add walls that stop you, coins, enemies, lives and win and lose screens. These steps are for Scratch 3 at [scratch.mit.edu](https://scratch.mit.edu).

**The Maze Game series:** 10 Draw a maze and move (this lesson) · [11 Walls that stop you](../maze-2-walls/) · [12 Coins and points](../maze-3-coins-and-points/) · [13 Enemies and lives](../maze-4-enemies-and-lives/) · [14 Win and lose screens](../maze-5-win-and-lose/) · [15 Art and animation](../maze-6-art-and-animation/)

### About this lesson

- **Learning objective:** We are learning to plan a game level on the backdrop and move a sprite through it with a game loop.
- **Prior knowledge:** [Smooth Moves with Forever and If](../s2-forever-and-if/) (forever loop, four if blocks)
- **File you need:** none. You start a new project, which you keep using for the whole Maze Game series.
- **Time:** about 30 minutes

### Success criteria

- I can paint a maze backdrop with walls in one colour and a goal in another.
- I can paint a small player sprite and size it to fit the maze paths.
- I can move the player smoothly with the arrow keys from a fixed start spot.

### Key vocabulary

| Word | Meaning |
| --- | --- |
| **Level** | One playable area of a game. Here, one maze. |
| **Backdrop** | The picture behind all the sprites. The maze lives here. |
| **Spawn point** | Where the player starts each game. Here, x `-200`, y `-150`. |
| **Game loop** | The **forever** ![forever](../../assets/scratch/icon-block-forever.png) loop that checks the keys and moves the player many times a second. |

### Colour key

| Colour | Meaning |
| --- | --- |
| Green | Safe to change. No real effect on speed. |
| Amber | Raises the load a little. Fine at the values given. |
| Red | Use with caution. Big effect on speed or memory. |

This lesson has no amber or red settings.

### Where things are

| Thing | Where |
| --- | --- |
| **Stage** pane | Bottom right, beside the sprite list. Click it to work on backdrops. |
| **Backdrops** tab | Top left, where **Costumes** ![Costumes tab](../../assets/scratch/icon-tab-costumes.png) is when a sprite is picked. |
| **Rectangle** ![Rectangle](../../assets/scratch/icon-paint-tool-rectangle.png) and **Circle** ![Circle](../../assets/scratch/icon-paint-tool-circle.png) | The paint editor's tool column, left of the canvas. |
| **Choose a Sprite** ![Choose a Sprite](../../assets/scratch/icon-choose-sprite.png) | Round blue button, bottom right of the sprite list. Hover it to see **Paint** ![Paint](../../assets/scratch/icon-sprite-menu-paint.png). |

```brief
Part 1 · Start the project
1 · New | scratch.mit.edu → Create | Title: maze-game · delete the cat
Part 2 · Paint the maze
2A · Walls | Stage → Backdrops · Rectangle · Fill #2060FF · no outline | 4 border walls + 6 to 8 inside walls · paths about 2 fingers wide
2B · Goal | Rectangle · Fill #20C040 | square in the top-right corner · rename backdrop Maze 1
Part 3 · Paint the player
3 · Player | Choose a Sprite → Paint · Circle · Fill #FFD400 · Shift-drag | name Player · Size until it fits a path easily
Part 4 · Move the player
4 · Loop | flag → go to x: -200 y: -150 → forever | 4 ifs: key arrow pressed? → change x/y by 10 · Save maze-game.sb3
Extra · Finished early? (optional)
Speed | try 5 instead of 10 · keep all four the same
```

## Part 1 · Start the project

1. Go to [scratch.mit.edu](https://scratch.mit.edu) and click **Create**. A new project opens with the cat.
2. Change the title box (top, next to the menus) to `maze-game`.
3. Click the small **trash can** ![Delete sprite](../../assets/scratch/icon-delete-sprite.png) on the cat's tile in the sprite list. The cat disappears from the stage. Your player will be a simple shape, which works much better in a maze.

- [ ] The title says **maze-game**
- [ ] The stage is empty and white

## Part 2 · Paint the maze

### 2A · The walls

| Wall rectangles | Value |
| --- | --- |
| **Fill** ![Fill](../../assets/scratch/icon-paint-fill-colour.png) | **#2060FF** (blue). Within 2 or 3 of each number is fine. |
| **Outline** ![Outline](../../assets/scratch/icon-paint-outline-colour.png) | none (the swatch with the red line through it) |
| Thickness | about the width of your little finger on the screen |
| Path width | about two fingers wide, so the player has room |

1. Click the **Stage** pane (bottom right). Then click the **Backdrops** tab at the top left. The paint editor opens with a blank white **backdrop1**. The paler rectangle in the middle is the part that shows on the stage.
   ![Blank backdrop | The Backdrops tab with a blank backdrop open in the paint editor. The paler rectangle in the middle is the stage. The name box here says backdrop2; yours may say backdrop1](../../assets/scratch/shots/backdrops-tab-blank.png)
2. Click the **Rectangle** ![Rectangle](../../assets/scratch/icon-paint-tool-rectangle.png) tool. Click **Fill** ![Fill](../../assets/scratch/icon-paint-fill-colour.png) and slide **Color**, **Saturation** and **Brightness** to the numbers in the table (a strong blue). Set **Outline** ![Outline](../../assets/scratch/icon-paint-outline-colour.png) to none.
   ![No outline | The Outline pop-up with the red-line swatch picked at the bottom left: no outline](../../assets/scratch/shots/outline-none.png)
3. Draw four long thin rectangles along the four edges of the canvas. This is the border, so the player can't leave.
4. Draw 6 to 8 more walls inside to make a maze. Leave a path from the **bottom-left** corner to the **top-right** corner. Make some dead ends too.
5. Keep every wall the **same blue**. Next lesson the player checks for that exact colour.

- [ ] A blue border all the way round the stage
- [ ] Blue inside walls with a path from bottom-left to top-right

### 2B · The goal

| Goal square | Value |
| --- | --- |
| **Fill** ![Fill](../../assets/scratch/icon-paint-fill-colour.png) | **#20C040** (green) |
| Place | inside the top-right corner, not touching any wall |

1. Keep the **Rectangle** ![Rectangle](../../assets/scratch/icon-paint-tool-rectangle.png) tool. Change **Fill** ![Fill](../../assets/scratch/icon-paint-fill-colour.png) to green.
2. Hold **Shift** and drag a square in the top-right corner of the maze.
3. In the name box above the canvas, change **backdrop1** to `Maze 1`.

- [ ] A green square in the top-right corner
- [ ] The backdrop is named **Maze 1**

## Part 3 · Paint the player

| Player | Value |
| --- | --- |
| Tool | **Circle** ![Circle](../../assets/scratch/icon-paint-tool-circle.png) |
| **Fill** ![Fill](../../assets/scratch/icon-paint-fill-colour.png) | **#FFD400** (yellow) |
| **Outline** ![Outline](../../assets/scratch/icon-paint-outline-colour.png) | none |
| Sprite name | `Player` |

1. Hover over **Choose a Sprite** ![Choose a Sprite](../../assets/scratch/icon-choose-sprite.png) and click **Paint** ![Paint](../../assets/scratch/icon-sprite-menu-paint.png). A new empty sprite opens in the **Costumes** ![Costumes tab](../../assets/scratch/icon-tab-costumes.png) tab.
   ![Paint button | The cat button under the stage with its column of buttons open and the mouse on Paint, the paintbrush, second up from the cat](../../assets/scratch/shots/choose-sprite-menu-paint.png)
2. Click the **Circle** ![Circle](../../assets/scratch/icon-paint-tool-circle.png) tool and set **Fill** ![Fill](../../assets/scratch/icon-paint-fill-colour.png) to yellow, **Outline** ![Outline](../../assets/scratch/icon-paint-outline-colour.png) to none.
3. Hold **Shift** and drag a small circle right on the grey crosshair in the middle of the canvas. Drawing on the crosshair keeps the sprite's centre in the middle of the ball.
4. In the sprite info under the stage, change the **Sprite** ![Sprite name](../../assets/scratch/icon-sprite-name.png) name box from **Sprite1** to `Player`.
5. Drag the ball on the stage into a path. If it is wider than about half a path, change **Size** in the sprite info (try `50`, then smaller) until it fits with room on both sides.

- [ ] A yellow ball named **Player** that fits easily inside a path

## Part 4 · Move the player

| Script | Blocks, top to bottom |
| --- | --- |
| Start | **when green flag clicked** ![when green flag clicked](../../assets/scratch/icon-block-when-flag-clicked.png) → **go to x: (`-200`) y: (`-150`)** ![go to x: () y: ()](../../assets/scratch/icon-block-go-to-xy.png) → **forever** ![forever](../../assets/scratch/icon-block-forever.png) |

| if … then | Condition (Sensing) | Block inside (Motion) |
| --- | --- | --- |
| 1 | **key (right arrow) pressed?** ![key (space) pressed?](../../assets/scratch/icon-block-key-pressed.png) | **change x by** ![change x by (10)](../../assets/scratch/icon-block-change-x.png) `10` (already there) |
| 2 | **key (left arrow) pressed?** ![key (space) pressed?](../../assets/scratch/icon-block-key-pressed.png) | **change x by** ![change x by (10)](../../assets/scratch/icon-block-change-x.png) `-10` |
| 3 | **key (up arrow) pressed?** ![key (space) pressed?](../../assets/scratch/icon-block-key-pressed.png) | **change y by** ![change y by (10)](../../assets/scratch/icon-block-change-y.png) `10` (already there) |
| 4 | **key (down arrow) pressed?** ![key (space) pressed?](../../assets/scratch/icon-block-key-pressed.png) | **change y by** ![change y by (10)](../../assets/scratch/icon-block-change-y.png) `-10` |

1. With **Player** picked, click the **Code** ![Code tab](../../assets/scratch/icon-tab-code.png) tab.
2. Build the start script from the first table. Type `-200` and `-150` into **go to x: y:** ![go to x: () y: ()](../../assets/scratch/icon-block-go-to-xy.png). That spot is the bottom-left of the maze, your spawn point.
3. Inside **forever** ![forever](../../assets/scratch/icon-block-forever.png), build the four **if** ![if < > then](../../assets/scratch/icon-block-if-then.png) blocks from the second table, the same way as in [Smooth Moves Part 2C](../s2-forever-and-if/#part2).
4. Click the **green flag** ![Green flag](../../assets/scratch/icon-green-flag.png). The player jumps to the bottom-left and glides with the arrow keys. It still goes straight through walls; you fix that next lesson.
5. If the start spot lands on a wall, drag the player to an open spot near the bottom-left, read its **x** ![x position](../../assets/scratch/icon-sprite-x.png) and **y** ![y position](../../assets/scratch/icon-sprite-y.png) in the sprite info, and type those numbers into **go to x: y:** ![go to x: () y: ()](../../assets/scratch/icon-block-go-to-xy.png) instead.
6. Save it: click the project title box at the top of Scratch and change the name to `maze-game`. (Click the grey box to copy the name, then click in the title box and press **Ctrl+V**.) Then choose **File → Save to your computer** ![File menu](../../assets/scratch/icon-menu-file.png). Your file **maze-game.sb3** goes to your **Downloads** folder. The grey box only copies the name. It doesn't download anything.

- [ ] The green flag puts the player at the bottom-left, on the floor (not on a wall)
- [ ] The arrow keys glide it smoothly in all four directions
- [ ] **maze-game.sb3** is saved in your folder

## Extra · Finished early?

Optional. Is the player too fast for your maze? Try `5` and `-5` instead of `10` and `-10`. Keep all four numbers the same size. In the next lesson, use your own number wherever it says `10`.

## Troubleshooting

| Problem | Fix |
| --- | --- |
| The **Backdrops** tab isn't there | Click the **Stage** pane first. With a sprite picked the tab says **Costumes** ![Costumes tab](../../assets/scratch/icon-tab-costumes.png). |
| Walls are slightly different blues | Next lesson's wall check needs one colour. Click each wall with **Select** ![Select tool](../../assets/scratch/icon-paint-tool-select.png) and set its **Fill** ![Fill](../../assets/scratch/icon-paint-fill-colour.png) to match, or redraw it. |
| The player is too big for the paths | Lower **Size** in the sprite info, or make the paths wider. |
| The player moves by itself | A **change** block is outside its **if** ![if < > then](../../assets/scratch/icon-block-if-then.png). Drag it inside. |
| The player starts on a wall | Change the numbers in **go to x: y:** ![go to x: () y: ()](../../assets/scratch/icon-block-go-to-xy.png) (Part 4, step 5). |
