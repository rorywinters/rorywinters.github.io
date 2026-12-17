---
title: Coins and Points
program: Scratch
demolink: ../demos/maze-game/
foldintro: yes
blurb: Paint a coin that waits until the player touches it, adds 1 to a Score variable, pops and hides. Duplicate it around the maze. About 25 minutes.
---
Now there is something to collect. You paint one coin, give it a short script that waits for the player, adds a point and disappears, then copy it around the maze. A **Score** variable counts what you've picked up. These steps are for Scratch 3 at [scratch.mit.edu](https://scratch.mit.edu).

**The Maze Game series:** [10 Draw a maze and move](../maze-1-draw-and-move/) · [11 Walls that stop you](../maze-2-walls/) · 12 Coins and points (this lesson) · [13 Enemies and lives](../maze-4-enemies-and-lives/) · [14 Win and lose screens](../maze-5-win-and-lose/) · [15 Art and animation](../maze-6-art-and-animation/)

### About this lesson

- **Learning objective:** We are learning to use a variable to count points and make items that react when the player touches them.
- **Prior knowledge:** [Walls That Stop You](../maze-2-walls/) (the working maze)
- **File you need:** your **maze-game-2.sb3** (in your **Downloads** folder) from Walls That Stop You
- **Time:** about 25 minutes

### Success criteria

- I can make a Score variable for all sprites and set it to 0 when the game starts.
- I can make a coin that adds 1 to Score, plays a sound and hides when the player touches it.
- I can duplicate the coin and spread five coins around the maze.

### Key vocabulary

| Word | Meaning |
| --- | --- |
| **Variable** | A named box that holds a number. **Score** holds your points. |
| **For all sprites** | One shared variable every sprite can read and change. |
| **wait until < >** ![wait until < >](../../assets/scratch/icon-block-wait-until.png) | Pauses a script until its condition is true. |
| **Pickup** | An item the player collects by touching it. |

### Colour key

| Colour | Meaning |
| --- | --- |
| Green | Safe to change. No real effect on speed. |
| Amber | Raises the load a little. Fine at the values given. |
| Red | Use with caution. Big effect on speed or memory. |

This lesson has no amber or red settings.

### Where things are

Same places as before. **Make a Variable** ![Make a Variable](../../assets/scratch/icon-block-make-a-variable.png) is at the top of **Variables** ![Variables](../../assets/scratch/icon-cat-variables.png) (dark orange). **touching ( )?** ![touching ( )?](../../assets/scratch/icon-block-touching.png) is the first **Sensing** ![Sensing](../../assets/scratch/icon-cat-sensing.png) block.

```brief
Part 1 · Open and save a copy
1 · Open | Load maze-game-2.sb3 | Title: maze-game-3
Part 2 · The Score
2 · Score | Variables → Make a Variable · Score · For all sprites | Stage: flag → set Score to 0
Part 3 · One coin
3A · Paint | Paint a sprite · Circle · Fill #FF6A00 · smaller than the player | name Coin · put it in a path
3B · Script | flag → show → wait until touching Player? | change Score by 1 → start sound pop → hide
Part 4 · Five coins
4 · Copies | right-click Coin → duplicate × 4 | drag each into a different path · dead ends too · Save
Extra · Finished early? (optional)
Big coin | one coin Size 150 · change Score by 5
```

## Part 1 · Open and save a copy

1. Choose **File → Load from your computer** ![File menu](../../assets/scratch/icon-menu-file.png) and open **maze-game-2.sb3** from your **Downloads** folder.
2. Change the title box to `maze-game-3`.

- [ ] The maze with solid walls is back
- [ ] The title says **maze-game-3**

## Part 2 · The Score

| Variable | Who can use it | Shown on stage |
| --- | --- | --- |
| `Score` | **For all sprites** | ticked |

| Stage script | Blocks, top to bottom |
| --- | --- |
| Reset | **when green flag clicked** ![when green flag clicked](../../assets/scratch/icon-block-when-flag-clicked.png) → **set (Score) to (`0`)** ![set (my variable) to (0)](../../assets/scratch/icon-block-set-variable.png) |

1. Click **Variables** ![Variables](../../assets/scratch/icon-cat-variables.png), then **Make a Variable** ![Make a Variable](../../assets/scratch/icon-block-make-a-variable.png). Type `Score`, leave **For all sprites** chosen and click **OK**. A **Score** box appears top-left of the stage.
2. Drag the Score box on the stage to a corner where it doesn't cover a path.
3. Click the **Stage** pane, then the **Code** ![Code tab](../../assets/scratch/icon-tab-code.png) tab. Build the reset script from the table. Pick **Score** in the dropdown of **set to** ![set (my variable) to (0)](../../assets/scratch/icon-block-set-variable.png).

- [ ] A **Score** box on the stage
- [ ] The Stage has flag → set Score to 0

## Part 3 · One coin

### 3A · Paint the coin

| Coin | Value |
| --- | --- |
| Tool | **Circle** ![Circle](../../assets/scratch/icon-paint-tool-circle.png), on the crosshair |
| **Fill** ![Fill](../../assets/scratch/icon-paint-fill-colour.png) | **#FF6A00** (orange) |
| Size | a bit smaller than the player |
| Sprite name | `Coin` |

1. Hover **Choose a Sprite** ![Choose a Sprite](../../assets/scratch/icon-choose-sprite.png) and click **Paint** ![Paint](../../assets/scratch/icon-sprite-menu-paint.png).
   ![Paint button | The cat button under the stage with its column of buttons open and the mouse on Paint, the paintbrush, second up from the cat](../../assets/scratch/shots/choose-sprite-menu-paint.png)
2. Draw an orange circle on the crosshair with the **Circle** ![Circle](../../assets/scratch/icon-paint-tool-circle.png) tool, holding **Shift**.
3. Name the sprite `Coin`. Lower its **Size** until it is smaller than the player, then drag it into a path on the stage. Keep it off the walls.

- [ ] An orange **Coin** sitting in a path

### 3B · The coin script

| Coin script | Blocks, top to bottom |
| --- | --- |
| Collect | **when green flag clicked** ![when green flag clicked](../../assets/scratch/icon-block-when-flag-clicked.png) → **show** ![show](../../assets/scratch/icon-block-show.png) → **wait until < touching (Player)? >** ![wait until < >](../../assets/scratch/icon-block-wait-until.png) → **change (Score) by (`1`)** ![change (my variable) by (1)](../../assets/scratch/icon-block-change-variable.png) → **start sound (pop)** ![start sound ( )](../../assets/scratch/icon-block-start-sound.png) → **hide** ![hide](../../assets/scratch/icon-block-hide.png) |

1. With **Coin** picked, click the **Code** ![Code tab](../../assets/scratch/icon-tab-code.png) tab and build the script from the table.
2. **wait until** ![wait until < >](../../assets/scratch/icon-block-wait-until.png) is in **Control** ![Control](../../assets/scratch/icon-cat-control.png). Drop **touching ( )?** ![touching ( )?](../../assets/scratch/icon-block-touching.png) (Sensing) into its hole and pick **Player** in the dropdown.
3. Pick **Score** in the dropdown of **change by** ![change (my variable) by (1)](../../assets/scratch/icon-block-change-variable.png).
4. **show** ![show](../../assets/scratch/icon-block-show.png) at the top matters: it brings the coin back each time you click the green flag.
5. Click the green flag and drive into the coin. It pops, disappears and Score goes to 1.

- [ ] Touching the coin makes it pop and hide
- [ ] Score shows 1, and goes back to 0 with the green flag

## Part 4 · Five coins

1. Right-click **Coin** in the sprite list and choose **duplicate**. **Coin2** appears with the same script.
2. Do it three more times, so you have five coins.
3. Drag each coin on the stage into a different path. Put one or two in dead ends, so players have to explore.
4. Play the whole maze and pick up all five. Score should end at 5.
5. Save it: click the project title box at the top of Scratch and change the name to `maze-game-3`. (Click the grey box to copy the name, then click in the title box and press **Ctrl+V**.) Then choose **File → Save to your computer** ![File menu](../../assets/scratch/icon-menu-file.png). Your file **maze-game-3.sb3** goes to your **Downloads** folder. The grey box only copies the name. It doesn't download anything.

- [ ] Five coins in different paths
- [ ] Collecting all five gives Score 5
- [ ] **maze-game-3.sb3** is saved

## Extra · Finished early?

Optional. Make one coin a big prize: set its **Size** to `150` and change its script to **change Score by** `5`. Hide it at the end of a long dead end.

## Troubleshooting

| Problem | Fix |
| --- | --- |
| Score doesn't change | The **change by** ![change (my variable) by (1)](../../assets/scratch/icon-block-change-variable.png) dropdown says **my variable**. Pick **Score**. |
| Coins stay hidden on a new game | **show** ![show](../../assets/scratch/icon-block-show.png) is missing at the top of the coin script. |
| Score goes up by a lot from one coin | **hide** ![hide](../../assets/scratch/icon-block-hide.png) is missing, or the script is in a **forever** ![forever](../../assets/scratch/icon-block-forever.png). The script must run once, top to bottom. |
| Score doesn't reset | The reset script must be on the **Stage**, starting with the green flag. |
| A copied coin doesn't work | Check its touching dropdown still says **Player**. |
