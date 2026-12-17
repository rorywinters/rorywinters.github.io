---
title: Enemies and Lives
program: Scratch
demolink: ../demos/maze-game/
foldintro: yes
blurb: Paint a red enemy that patrols a corridor with two glide blocks, add a Lives variable, and send the player back to the start with one life less when an enemy catches it. About 30 minutes.
---
The maze gets dangerous. A red enemy (we'll call them **minions**) glides back and forth along a corridor. If it touches the player, you lose a life and go back to the start. A second variable, **Lives**, keeps count. These steps are for Scratch 3 at [scratch.mit.edu](https://scratch.mit.edu).

**The Maze Game series:** [10 Draw a maze and move](../maze-1-draw-and-move/) · [11 Walls that stop you](../maze-2-walls/) · [12 Coins and points](../maze-3-coins-and-points/) · 13 Enemies and lives (this lesson) · [14 Win and lose screens](../maze-5-win-and-lose/) · [15 Art and animation](../maze-6-art-and-animation/)

### About this lesson

- **Learning objective:** We are learning to move an enemy on a patrol path and use a second variable to track lives.
- **Prior knowledge:** [Coins and Points](../maze-3-coins-and-points/) (variables, the Stage reset script)
- **File you need:** your **maze-game-3.sb3** (in your **Downloads** folder) from Coins and Points
- **Time:** about 30 minutes

### Success criteria

- I can make an enemy patrol between two points with glide blocks.
- I can make a Lives variable that starts at 3.
- I can lose a life and go back to the start when an enemy touches me.

### Key vocabulary

| Word | Meaning |
| --- | --- |
| **Enemy / minion** | A sprite that hurts the player. |
| **Patrol** | Moving back and forth along the same path, again and again. |
| **glide ( ) secs to x: y:** ![glide (1) secs to x: () y: ()](../../assets/scratch/icon-block-glide-xy.png) | Slides a sprite smoothly to a spot over a set time. |
| **Respawn** | Putting the player back at the start after losing a life. |

### Colour key

| Colour | Meaning |
| --- | --- |
| Green | Safe to change. No real effect on speed. |
| Amber | Raises the load a little. Fine at the values given. |
| Red | Use with caution. Big effect on speed or memory. |

This lesson has no amber or red settings.

### Where things are

Same places as before. **glide ( ) secs to x: y:** ![glide (1) secs to x: () y: ()](../../assets/scratch/icon-block-glide-xy.png) is in **Motion** ![Motion](../../assets/scratch/icon-cat-motion.png). Its x and y boxes in the palette always show where the picked sprite is right now.

```brief
Part 1 · Open and save a copy
1 · Open | Load maze-game-3.sb3 | Title: maze-game-4
Part 2 · Paint the enemy
2 · Enemy | Paint · Rectangle · Fill #E02020 · about player size | name Enemy · in a long straight corridor
Part 3 · Patrol
3 · Glide | drag to end A → go to x: y: · drag to end B → glide 2 secs | flag → go to A → forever: glide 2 to B · glide 2 to A
Part 4 · Lives
4A · Variable | Make a Variable · Lives · For all sprites | Stage reset: set Lives to 3
4B · Get caught | Player forever: if touching color red? | change Lives by -1 → go to x: -200 y: -150 → wait 1
Part 5 · A second enemy
5 · Copy | duplicate Enemy → new corridor | drag to new A and B · retype both glides · Save
Extra · Finished early? (optional)
Faster | glide 1 secs · or 3 enemies
```

## Part 1 · Open and save a copy

1. Choose **File → Load from your computer** ![File menu](../../assets/scratch/icon-menu-file.png) and open **maze-game-3.sb3** from your **Downloads** folder.
2. Change the title box to `maze-game-4`.

- [ ] The maze, player, coins and Score are back
- [ ] The title says **maze-game-4**

## Part 2 · Paint the enemy

| Enemy | Value |
| --- | --- |
| Tool | **Rectangle** ![Rectangle](../../assets/scratch/icon-paint-tool-rectangle.png), Shift-drag a square on the crosshair |
| **Fill** ![Fill](../../assets/scratch/icon-paint-fill-colour.png) | **#E02020** (red) |
| Size | about the same as the player |
| Sprite name | `Enemy` |

1. Hover **Choose a Sprite** ![Choose a Sprite](../../assets/scratch/icon-choose-sprite.png) and click **Paint** ![Paint](../../assets/scratch/icon-sprite-menu-paint.png). Draw a red square on the crosshair.
   ![Paint button | The cat button under the stage with its column of buttons open and the mouse on Paint, the paintbrush, second up from the cat](../../assets/scratch/shots/choose-sprite-menu-paint.png)
2. Name it `Enemy`. Set its **Size** so it is about as big as the player.
3. Find a long straight corridor in your maze, away from the start. Drag the enemy into one end of it.

- [ ] A red **Enemy** square at one end of a long corridor

## Part 3 · Patrol

| Enemy script | Blocks, top to bottom |
| --- | --- |
| Patrol | **when green flag clicked** ![when green flag clicked](../../assets/scratch/icon-block-when-flag-clicked.png) → **go to x: y:** ![go to x: () y: ()](../../assets/scratch/icon-block-go-to-xy.png) (end A) → **forever** ![forever](../../assets/scratch/icon-block-forever.png) [ **glide (`2`) secs to x: y:** ![glide (1) secs to x: () y: ()](../../assets/scratch/icon-block-glide-xy.png) (end B) → **glide (`2`) secs to x: y:** ![glide (1) secs to x: () y: ()](../../assets/scratch/icon-block-glide-xy.png) (end A) ] |

1. With the enemy still at end A, click **Motion** ![Motion](../../assets/scratch/icon-cat-motion.png). Look at **go to x: y:** ![go to x: () y: ()](../../assets/scratch/icon-block-go-to-xy.png) in the palette: its numbers match where the enemy is. Drag it into the code area and snap it under **when green flag clicked** ![when green flag clicked](../../assets/scratch/icon-block-when-flag-clicked.png).
2. Add **forever** ![forever](../../assets/scratch/icon-block-forever.png) under it.
3. On the stage, drag the enemy to the other end of the corridor (end B). Now drag **glide (1) secs to x: y:** ![glide (1) secs to x: () y: ()](../../assets/scratch/icon-block-glide-xy.png) into the forever. It already holds end B's numbers. Change **1** to `2`.
4. Drag a second **glide** ![glide (1) secs to x: () y: ()](../../assets/scratch/icon-block-glide-xy.png) under the first. Type end A's numbers into it (copy them from the **go to** ![go to (random position)](../../assets/scratch/icon-block-go-to-random.png) block at the top). Change **1** to `2`.
5. Click the green flag. The enemy glides to end B, back to A, and keeps going.

- [ ] The enemy patrols back and forth along its corridor without touching a wall

## Part 4 · Lives

### 4A · The Lives variable

| Change | Where |
| --- | --- |
| **Make a Variable** ![Make a Variable](../../assets/scratch/icon-block-make-a-variable.png) `Lives`, **For all sprites**, ticked | **Variables** ![Variables](../../assets/scratch/icon-cat-variables.png) |
| **set (Lives) to (`3`)** ![set (my variable) to (0)](../../assets/scratch/icon-block-set-variable.png) under **set Score to 0** ![set (my variable) to (0)](../../assets/scratch/icon-block-set-variable.png) | Stage, the reset script |

1. Make the variable `Lives` for all sprites. Drag its box on the stage next to Score.
2. Click the **Stage** pane. In the reset script, add **set (Lives) to** ![set (my variable) to (0)](../../assets/scratch/icon-block-set-variable.png) `3` under **set Score to 0** ![set (my variable) to (0)](../../assets/scratch/icon-block-set-variable.png).

- [ ] Lives shows 3 after the green flag

### 4B · Getting caught

| Inside the Player's **forever** ![forever](../../assets/scratch/icon-block-forever.png), at the bottom | Blocks |
| --- | --- |
| **if** ![if < > then](../../assets/scratch/icon-block-if-then.png) **touching color (red)?** ![touching color ( )?](../../assets/scratch/icon-block-touching-color.png) **then** | **change (Lives) by (`-1`)** ![change (my variable) by (1)](../../assets/scratch/icon-block-change-variable.png) → **go to x: (`-200`) y: (`-150`)** ![go to x: () y: ()](../../assets/scratch/icon-block-go-to-xy.png) → **wait (`1`) seconds** ![wait (1) seconds](../../assets/scratch/icon-block-wait.png) |

1. Click **Player**. At the bottom of its **forever** ![forever](../../assets/scratch/icon-block-forever.png), under the four key ifs, add a new **if** ![if < > then](../../assets/scratch/icon-block-if-then.png).
2. Put **touching color** ![touching color ( )?](../../assets/scratch/icon-block-touching-color.png) in it. Click its colour circle, use the eyedropper and click the red enemy on the stage.
3. Inside, add the three blocks from the table. Use the same start numbers as your flag script.
4. Play and let the enemy catch you. Lives drops by 1 and you jump back to the start. The **wait 1** gives you a second to get ready.

Checking the red colour, instead of the sprite name, means every red enemy you add later works with no new code.

- [ ] Getting caught takes one life and sends the player to the start
- [ ] Lives goes back to 3 with the green flag

## Part 5 · A second enemy

1. Right-click **Enemy** and choose **duplicate**. Drag **Enemy2** into a different corridor, at its end A.
2. Click **Enemy2**. Drag a fresh **go to x: y:** ![go to x: () y: ()](../../assets/scratch/icon-block-go-to-xy.png) from the palette over the old one, or type the new numbers in. Do the same for both glides, as in Part 3.
3. Play the whole game. Save it: click the project title box at the top of Scratch and change the name to `maze-game-4`. (Click the grey box to copy the name, then click in the title box and press **Ctrl+V**.) Then choose **File → Save to your computer** ![File menu](../../assets/scratch/icon-menu-file.png). Your file **maze-game-4.sb3** goes to your **Downloads** folder. The grey box only copies the name. It doesn't download anything.

- [ ] Two enemies patrol two different corridors
- [ ] **maze-game-4.sb3** is saved

## Extra · Finished early?

Optional. Make one enemy faster with **glide** ![glide (1) secs to x: () y: ()](../../assets/scratch/icon-block-glide-xy.png) `1` secs, or add a third enemy in a corridor near the goal.

## Troubleshooting

| Problem | Fix |
| --- | --- |
| The enemy glides through a wall | End A or B is past the corridor's end. Drag it back and redo the numbers. |
| Enemy2 patrols Enemy's corridor | Its blocks still hold Enemy's numbers. Redo Part 5, step 2. |
| Lives drops by 2 or 3 at once | **wait 1 seconds** is missing, or **go to** ![go to (random position)](../../assets/scratch/icon-block-go-to-random.png) is missing so you stay touching the enemy. |
| Getting caught does nothing | The touching colour isn't exactly the enemy red. Use the eyedropper again. |
| Lives keeps going below 0 | That's fine for now. Next lesson ends the game at 0. |
