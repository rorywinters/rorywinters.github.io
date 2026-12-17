---
title: Walls That Stop You
program: Scratch
demolink: ../demos/maze-game/
foldintro: yes
blurb: Make the maze walls solid. After each step the player checks if it is touching the wall colour, and if it is, it steps straight back. About 25 minutes.
---
Your player glides straight through the walls. Now each move checks **touching color** ![touching color ( )?](../../assets/scratch/icon-block-touching-color.png): if the player is on the blue wall, it takes the same step backwards. The wall feels solid. These steps are for Scratch 3 at [scratch.mit.edu](https://scratch.mit.edu).

**The Maze Game series:** [10 Draw a maze and move](../maze-1-draw-and-move/) · 11 Walls that stop you (this lesson) · [12 Coins and points](../maze-3-coins-and-points/) · [13 Enemies and lives](../maze-4-enemies-and-lives/) · [14 Win and lose screens](../maze-5-win-and-lose/) · [15 Art and animation](../maze-6-art-and-animation/)

### About this lesson

- **Learning objective:** We are learning to detect a collision with a colour and undo the move that caused it.
- **Prior knowledge:** [Draw a Maze and Move the Player](../maze-1-draw-and-move/) (the maze backdrop, the Player game loop)
- **File you need:** your **maze-game.sb3** (in your **Downloads** folder) from Draw a Maze and Move
- **Time:** about 25 minutes

### Success criteria

- I can set a touching color block to the exact wall colour with the colour picker.
- I can put a wall check after each arrow-key move.
- I can steer through the maze without passing through any wall.

### Key vocabulary

| Word | Meaning |
| --- | --- |
| **Collision** | Two things touching in a game. |
| **touching color ( )?** ![touching color ( )?](../../assets/scratch/icon-block-touching-color.png) | A Sensing block. True when any part of the sprite sits on that colour. |
| **Undo the move** | Take the same step backwards (10 forward, then −10) so the player ends up where it was. |
| **Nested if** | An **if** ![if < > then](../../assets/scratch/icon-block-if-then.png) inside another **if** ![if < > then](../../assets/scratch/icon-block-if-then.png). |

### Colour key

| Colour | Meaning |
| --- | --- |
| Green | Safe to change. No real effect on speed. |
| Amber | Raises the load a little. Fine at the values given. |
| Red | Use with caution. Big effect on speed or memory. |

This lesson has no amber or red settings.

### Where things are

Same places as before. **touching color ( )?** ![touching color ( )?](../../assets/scratch/icon-block-touching-color.png) is in **Sensing** ![Sensing](../../assets/scratch/icon-cat-sensing.png) (light blue), the second block down.

```brief
Part 1 · Open and save a copy
1 · Open | File → Load from your computer → maze-game.sb3 | Title: maze-game-2
Part 2 · Pick the wall colour
2 · Colour | touching color ( )? → click the colour circle | eyedropper → click a blue wall
Part 3 · Check after every move
3A · Right | inside if right arrow: after change x by 10 | if touching wall blue? → change x by -10
3B · The rest | duplicate the inner if into left, up, down | left +10 · up change y by -10 · down change y by 10
Part 4 · Test the maze
4 · Test | drive every path · slide along walls | Save maze-game-2.sb3
Extra · Finished early? (optional)
Bump | start sound pop inside each wall if
```

## Part 1 · Open and save a copy

1. Go to [scratch.mit.edu](https://scratch.mit.edu) and click **Create**.
2. Choose **File → Load from your computer** ![File menu](../../assets/scratch/icon-menu-file.png) and open **maze-game.sb3** from your **Downloads** folder.
3. Change the title box to `maze-game-2`.

- [ ] Your maze and yellow player are back
- [ ] The title says **maze-game-2**

## Part 2 · Pick the wall colour

1. Click **Player**, then the **Code** ![Code tab](../../assets/scratch/icon-tab-code.png) tab and **Sensing** ![Sensing](../../assets/scratch/icon-cat-sensing.png).
2. Drag **touching color ( )?** ![touching color ( )?](../../assets/scratch/icon-block-touching-color.png) into an empty part of the code area for now.
3. Click the small colour circle on the block. A colour chooser opens with sliders.
4. At the bottom of the chooser, click the **eyedropper** button. The stage gets a magnifier.
5. Click right on one of the blue walls. The circle on the block turns the same blue.

- [ ] The colour circle on **touching color** ![touching color ( )?](../../assets/scratch/icon-block-touching-color.png) shows your wall blue exactly

## Part 3 · Check after every move

### 3A · The right arrow

| Inside **if key (right arrow) pressed?** | Blocks, top to bottom |
| --- | --- |
| 1 | **change x by** ![change x by (10)](../../assets/scratch/icon-block-change-x.png) `10` (already there) |
| 2 | **if** ![if < > then](../../assets/scratch/icon-block-if-then.png) **touching color (blue)?** ![touching color ( )?](../../assets/scratch/icon-block-touching-color.png) **then** → **change x by** ![change x by (10)](../../assets/scratch/icon-block-change-x.png) `-10` |

1. Drag a new **if** ![if < > then](../../assets/scratch/icon-block-if-then.png) (Control) inside the **right arrow** if, under **change x by 10**.
2. Drop your blue **touching color** ![touching color ( )?](../../assets/scratch/icon-block-touching-color.png) into its pointed hole.
3. Inside the new if, put **change x by** ![change x by (10)](../../assets/scratch/icon-block-change-x.png) and type `-10`.
4. Click the green flag and drive right into a wall. The player stops at the wall.

The player moves 3, checks, and if it landed on blue it moves back 3. Both happen before the screen redraws, so you never see it inside the wall.

- [ ] Driving right into a wall stops the player

### 3B · Left, up and down

| Key | Move | Inner if (touching blue) |
| --- | --- | --- |
| left arrow | **change x by** ![change x by (10)](../../assets/scratch/icon-block-change-x.png) `-10` | **change x by** ![change x by (10)](../../assets/scratch/icon-block-change-x.png) `10` |
| up arrow | **change y by** ![change y by (10)](../../assets/scratch/icon-block-change-y.png) `10` | **change y by** ![change y by (10)](../../assets/scratch/icon-block-change-y.png) `-10` |
| down arrow | **change y by** ![change y by (10)](../../assets/scratch/icon-block-change-y.png) `-10` | **change y by** ![change y by (10)](../../assets/scratch/icon-block-change-y.png) `10` |

1. Right-click the inner **if touching color** block and choose **duplicate**. Drop the copy inside the **left arrow** if, under its change block.
2. Change its number to `10`, so it undoes the step left.
3. Do the same for **up arrow** and **down arrow**. For those two, drag **change x by** ![change x by (10)](../../assets/scratch/icon-block-change-x.png) out to the palette and snap in **change y by** ![change y by (10)](../../assets/scratch/icon-block-change-y.png) with the number from the table. The undo is always the opposite of the move.

- [ ] Four key ifs, each with its own wall if inside
- [ ] Each undo number is the opposite of its move number

## Part 4 · Test the maze

1. Click the green flag. Drive along every path and push into every wall.
2. Hold up and right together while touching a wall. The player slides along the wall instead of sticking, because x and y are checked separately.
3. Save it: click the project title box at the top of Scratch and change the name to `maze-game-2`. (Click the grey box to copy the name, then click in the title box and press **Ctrl+V**.) Then choose **File → Save to your computer** ![File menu](../../assets/scratch/icon-menu-file.png). Your file **maze-game-2.sb3** goes to your **Downloads** folder. The grey box only copies the name. It doesn't download anything.

- [ ] No wall lets the player through, from any side
- [ ] Holding two arrows slides the player along a wall
- [ ] **maze-game-2.sb3** is saved

## Extra · Finished early?

Optional. Put **start sound (pop)** ![start sound ( )](../../assets/scratch/icon-block-start-sound.png) (Sound) inside each wall if, so you hear a bump. Too noisy? Try **change volume by** ![change volume by (-10)](../../assets/scratch/icon-block-change-volume.png) `-50` in the flag script.

## Troubleshooting

| Problem | Fix |
| --- | --- |
| The player still goes through walls | The colour circle isn't exactly the wall blue. Use the eyedropper again and click the middle of a wall. |
| Some walls work and others don't | Those walls are a slightly different blue. Fix their **Fill** ![Fill](../../assets/scratch/icon-paint-fill-colour.png) in the backdrop so all walls match. |
| The player gets stuck and can't move at all | It started on a wall. Change the start numbers in **go to x: y:** ![go to x: () y: ()](../../assets/scratch/icon-block-go-to-xy.png). |
| One direction gets stuck | That inner if has the same sign as its move. The undo must be the opposite (10 → −10). |
| The player shakes at walls | Make sure each wall if is inside its own key if, not loose in the forever loop. |
