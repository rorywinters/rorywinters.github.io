---
title: Art and Animation for the Maze
program: Scratch
foldintro: yes
blurb: Make the Maze Game look alive. Give the player a blink, the enemies a two-frame wiggle and the coins a shine with extra costumes, and decorate the floor without breaking the colour checks. About 30 minutes.
---
Your game works. Now it should look good. You add a second costume to the player, the enemies and the coins, and flip between them with short loops so everything feels alive. Then you decorate the maze floor, using colours the game doesn't check. These steps are for Scratch 3 at [scratch.mit.edu](https://scratch.mit.edu).

**The Maze Game series:** [10 Draw a maze and move](../maze-1-draw-and-move/) · [11 Walls that stop you](../maze-2-walls/) · [12 Coins and points](../maze-3-coins-and-points/) · [13 Enemies and lives](../maze-4-enemies-and-lives/) · [14 Win and lose screens](../maze-5-win-and-lose/) · 15 Art and animation (this lesson)

### About this lesson

- **Learning objective:** We are learning to animate sprites by switching costumes and to decorate a level without breaking the game.
- **Prior knowledge:** [Win and Lose Screens](../maze-5-win-and-lose/) (the finished maze), [Walk Animation](../s3-walk-animation/) (costumes)
- **File you need:** your **maze-game-final.sb3** (in your **Downloads** folder) from Win and Lose Screens
- **Time:** about 30 minutes

### Success criteria

- I can duplicate a costume and change the copy.
- I can run a separate animation loop that flips costumes while the game loop keeps running.
- I can decorate the backdrop using colours that the touching color checks ignore.

### Key vocabulary

| Word | Meaning |
| --- | --- |
| **Costume** | One picture of a sprite. A sprite can have many. |
| **Frame** | One picture in an animation. Two costumes = a two-frame animation. |
| **Animation loop** | A second **forever** ![forever](../../assets/scratch/icon-block-forever.png) on the same sprite that only changes costumes. |
| **Reserved colour** | A colour the game code checks (wall blue, goal green, enemy red). Never use it for decoration. |

### Colour key

| Colour | Meaning |
| --- | --- |
| Green | Safe to change. No real effect on speed. |
| Amber | Raises the load a little. Fine at the values given. |
| Red | Use with caution. Big effect on speed or memory. |

This lesson has no amber or red settings.

### Where things are

Same places as before. In the **Costumes** ![Costumes tab](../../assets/scratch/icon-tab-costumes.png) tab, the costume list is down the left side; right-click a costume to **duplicate** it. **next costume** ![next costume](../../assets/scratch/icon-block-next-costume.png) and **switch costume to** ![switch costume to ( )](../../assets/scratch/icon-block-switch-costume.png) are in **Looks** ![Looks](../../assets/scratch/icon-cat-looks.png) (purple).

```brief
Part 1 · Open and save a copy
1 · Open | Load maze-game-final.sb3 | Title: maze-game-art
Part 2 · The player blinks
2A · Costumes | costume1: 2 eyes · Circle · Fill #000000 | duplicate → costume2: eyes as flat lines
2B · Loop | new flag script: forever | switch to costume1 · wait 2 · switch to costume2 · wait 0.15
Part 3 · Enemies wiggle
3 · Enemy | add white eyes #FFFFFF · duplicate costume · move eyes sideways | flag → forever: next costume · wait 0.3 · copy to Enemy2
Part 4 · Coins shine
4 · Coin | duplicate costume · Select → squash it narrower | flag → forever: next costume · wait 0.2 · drag onto every coin
Part 5 · Decorate the floor
5 · Floor | Maze 1 backdrop · grey #808080 dots or tiles | never use wall blue, goal green or enemy red · Save
Extra · Finished early? (optional)
Title screen | Paint a Title backdrop · Stage: wait until key space pressed
```

## Part 1 · Open and save a copy

1. Choose **File → Load from your computer** ![File menu](../../assets/scratch/icon-menu-file.png) and open **maze-game-final.sb3** from your **Downloads** folder.
2. Change the title box to `maze-game-art`.

- [ ] The finished maze game is back
- [ ] The title says **maze-game-art**

## Part 2 · The player blinks

### 2A · Two costumes

| Costume | Change |
| --- | --- |
| **costume1** | two small round eyes, **Fill** ![Fill](../../assets/scratch/icon-paint-fill-colour.png) **#000000** (black) |
| **costume2** | a copy of costume1 with each eye replaced by a flat black line (closed eyes) |

1. Click **Player**, then the **Costumes** ![Costumes tab](../../assets/scratch/icon-tab-costumes.png) tab.
2. Use the **Circle** ![Circle](../../assets/scratch/icon-paint-tool-circle.png) tool with black fill to add two small eyes near the top of the yellow ball.
3. Right-click **costume1** in the costume list and choose **duplicate**. **costume2** appears and is picked.
4. On costume2, click each eye with **Select** ![Select tool](../../assets/scratch/icon-paint-tool-select.png) and press **Delete**. Draw a short flat line for each with the **Line** ![Line](../../assets/scratch/icon-paint-tool-line.png) tool, **Outline** ![Outline](../../assets/scratch/icon-paint-outline-colour.png) black.
5. Click **costume1** again in the list, so the player starts with open eyes.

- [ ] costume1 has open eyes, costume2 has closed eyes

### 2B · The blink loop

| New Player script | Blocks, top to bottom |
| --- | --- |
| Blink | **when green flag clicked** ![when green flag clicked](../../assets/scratch/icon-block-when-flag-clicked.png) → **forever** ![forever](../../assets/scratch/icon-block-forever.png) [ **switch costume to (costume1)** ![switch costume to ( )](../../assets/scratch/icon-block-switch-costume.png) → **wait (`2`) seconds** ![wait (1) seconds](../../assets/scratch/icon-block-wait.png) → **switch costume to (costume2)** ![switch costume to ( )](../../assets/scratch/icon-block-switch-costume.png) → **wait (`0.15`) seconds** ![wait (1) seconds](../../assets/scratch/icon-block-wait.png) ] |

1. Click the **Code** ![Code tab](../../assets/scratch/icon-tab-code.png) tab. Build the Blink script as a **new, separate** script beside the game loop. Don't put it inside the game loop: its waits would freeze your movement.
2. Click the green flag. The player blinks every two seconds while you drive.

- [ ] The player blinks and still moves smoothly

## Part 3 · Enemies wiggle

| Enemy | Change |
| --- | --- |
| **costume1** | two eyes, **Fill** ![Fill](../../assets/scratch/icon-paint-fill-colour.png) **#FFFFFF** (white), looking left |
| **costume2** | duplicate, eyes moved a little to the right |
| Script | **when green flag clicked** ![when green flag clicked](../../assets/scratch/icon-block-when-flag-clicked.png) → **forever** ![forever](../../assets/scratch/icon-block-forever.png) [ **next costume** ![next costume](../../assets/scratch/icon-block-next-costume.png) → **wait (`0.3`) seconds** ![wait (1) seconds](../../assets/scratch/icon-block-wait.png) ] |

1. Click **Enemy**, then **Costumes** ![Costumes tab](../../assets/scratch/icon-tab-costumes.png). Add two white eyes on the left side of the square. Keep most of the square red, so the player's red check still works.
2. Duplicate the costume. On costume2, drag both eyes a little to the right with **Select** ![Select tool](../../assets/scratch/icon-paint-tool-select.png).
3. Click **Code** ![Code tab](../../assets/scratch/icon-tab-code.png) and build the wiggle script as a new separate script.
4. Give **Enemy2** the same art. In Enemy's **Costumes** ![Costumes tab](../../assets/scratch/icon-tab-costumes.png) tab, drag **costume2** from the costume list onto Enemy2's tile in the sprite list, then drag **costume1** onto it too. Drag the wiggle script onto Enemy2's tile.
5. Click **Enemy2**, then **Costumes** ![Costumes tab](../../assets/scratch/icon-tab-costumes.png). It now has its old plain square plus the two new costumes. Right-click the plain square and choose **delete**, so only the two eyed costumes are left.

- [ ] Both enemies look side to side as they patrol
- [ ] Getting caught still takes a life

## Part 4 · Coins shine

| Coin | Change |
| --- | --- |
| **costume2** | duplicate of costume1, squashed to about half as wide |
| Script | **when green flag clicked** ![when green flag clicked](../../assets/scratch/icon-block-when-flag-clicked.png) → **forever** ![forever](../../assets/scratch/icon-block-forever.png) [ **next costume** ![next costume](../../assets/scratch/icon-block-next-costume.png) → **wait (`0.2`) seconds** ![wait (1) seconds](../../assets/scratch/icon-block-wait.png) ] |

1. Click **Coin**, then **Costumes** ![Costumes tab](../../assets/scratch/icon-tab-costumes.png). Duplicate costume1.
2. On costume2, click the circle with **Select** ![Select tool](../../assets/scratch/icon-paint-tool-select.png) and drag the middle handle on its right side inward until it is about half as wide. The coin now looks turned.
3. Build the shine script on **Coin**, then drag it onto each other coin's tile.
4. Drag **costume2** from Coin's costume list onto each other coin's tile, so every coin gets the narrow picture too.

- [ ] Every coin flips between round and narrow

## Part 5 · Decorate the floor

| Decoration | Value |
| --- | --- |
| Floor dots or tiles | **#808080** (grey), or any colour that is not a reserved colour |
| Reserved, do not use | wall blue **#2060FF**, goal green **#20C040**, enemy red **#E02020** |

1. Click the **Stage** pane, then **Backdrops**, then **Maze 1**.
2. Add small grey dots or thin floor-tile lines in the paths with the **Circle** ![Circle](../../assets/scratch/icon-paint-tool-circle.png) or **Line** ![Line](../../assets/scratch/icon-paint-tool-line.png) tool. Keep them off the walls.
3. Play the whole game once more: walls stop you, coins collect, enemies hurt, the goal wins.
4. Save it: click the project title box at the top of Scratch and change the name to `maze-game-art`. (Click the grey box to copy the name, then click in the title box and press **Ctrl+V**.) Then choose **File → Save to your computer** ![File menu](../../assets/scratch/icon-menu-file.png). Your file **maze-game-art.sb3** goes to your **Downloads** folder. The grey box only copies the name. It doesn't download anything.

- [ ] The floor is decorated and the game still plays exactly as before
- [ ] **maze-game-art.sb3** is saved

## Extra · Finished early?

Optional. Paint a **Title** backdrop with your game's name. On the Stage flag script, switch to **Title**, then **wait until < key (space) pressed? >** ![wait until < >](../../assets/scratch/icon-block-wait-until.png), then switch to **Maze 1**. (The player and minions would need to wait too; the [Easy or Hard](../mx-easy-hard/) extra shows how.)

## Troubleshooting

| Problem | Fix |
| --- | --- |
| The player stutters or stops moving | The costume loop is inside the game loop. Make it a separate script. |
| You walk through a wall after decorating | You used the wall blue on the floor, or painted over a wall. Undo or recolour. |
| Enemies stopped hurting you | Too little red is left on the costume. Make the eyes smaller. |
| A coin doesn't shine | It has only one costume, or the shine script wasn't copied to it. |
| The player starts with closed eyes | Pick **costume1** in the list, or check the Blink script starts with **switch costume to costume1**. |
