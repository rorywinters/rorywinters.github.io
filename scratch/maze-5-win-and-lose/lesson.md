---
title: Win and Lose Screens
program: Scratch
demolink: ../demos/maze-game/
foldintro: yes
blurb: Finish the Maze Game. Reaching the green square broadcasts "you win", running out of lives broadcasts "game over", and the Stage switches to the right screen while every sprite hides. About 30 minutes.
---
Your maze needs an ending. You paint a **You Win** screen and a **Game Over** screen, then use **broadcast** ![broadcast (message1)](../../assets/scratch/icon-block-broadcast.png) messages so the player can tell the whole game what happened. The Stage shows the right screen and every sprite hides. These steps are for Scratch 3 at [scratch.mit.edu](https://scratch.mit.edu).

**The Maze Game series:** [10 Draw a maze and move](../maze-1-draw-and-move/) · [11 Walls that stop you](../maze-2-walls/) · [12 Coins and points](../maze-3-coins-and-points/) · [13 Enemies and lives](../maze-4-enemies-and-lives/) · 14 Win and lose screens (this lesson) · [15 Art and animation](../maze-6-art-and-animation/)

### About this lesson

- **Learning objective:** We are learning to use broadcast messages so one sprite can tell the whole game to change screens.
- **Prior knowledge:** [Enemies and Lives](../maze-4-enemies-and-lives/) (Lives, touching color)
- **File you need:** your **maze-game-4.sb3** (in your **Downloads** folder) from Enemies and Lives
- **Time:** about 30 minutes

### Success criteria

- I can paint You Win and Game Over backdrops.
- I can broadcast a message when the player reaches the goal or runs out of lives.
- I can make the Stage switch screens and every sprite hide when a message arrives.
- I can start a fresh game with the green flag.

### Key vocabulary

| Word | Meaning |
| --- | --- |
| **Broadcast** | Sends a message to every sprite and the Stage. |
| **when I receive** ![when I receive (message1)](../../assets/scratch/icon-block-when-i-receive.png) | A hat block. Its script runs when that message is sent. |
| **Win condition** | What the player must do to win. Here: touch the green square. |
| **Lose condition** | What ends the game badly. Here: Lives drops below 1. |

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
| **Choose a Backdrop** ![Choose a Backdrop](../../assets/scratch/icon-choose-backdrop.png) | Round button under the Stage pane, bottom right. Hover it to see **Paint** ![Paint](../../assets/scratch/icon-sprite-menu-paint.png). |
| **Text** ![Text](../../assets/scratch/icon-paint-tool-text.png) | The **T** in the paint editor's tool column. |
| **broadcast** ![broadcast (message1)](../../assets/scratch/icon-block-broadcast.png), **when I receive** ![when I receive (message1)](../../assets/scratch/icon-block-when-i-receive.png) | **Events** ![Events](../../assets/scratch/icon-cat-events.png) (yellow) |

```brief
Part 1 · Open and save a copy
1 · Open | Load maze-game-4.sb3 | Title: maze-game-final
Part 2 · Two new screens
2 · Paint | Choose a Backdrop → Paint × 2 | You Win: text YOU WIN! · Game Over: text GAME OVER
Part 3 · Send the messages
3 · Player | forever: if touching color green? → broadcast you win | if Lives < 1 → broadcast game over
Part 4 · Answer the messages
4A · Stage | when I receive you win → switch backdrop to You Win → broadcast clear → stop all | same for game over · flag: switch backdrop to Maze 1
4B · Sprites | when I receive clear → hide · drag onto every sprite | enemies: show under the flag · Player: go to → show → wait 0.1 → forever
Part 5 · Play it through
5 · Test | win once · lose once · green flag resets everything | Save maze-game-final.sb3
Extra · Finished early? (optional)
Sound | Stage plays a sound on each screen
```

## Part 1 · Open and save a copy

1. Choose **File → Load from your computer** ![File menu](../../assets/scratch/icon-menu-file.png) and open **maze-game-4.sb3** from your **Downloads** folder.
2. Change the title box to `maze-game-final`.

- [ ] Maze, player, coins and two enemies are back
- [ ] The title says **maze-game-final**

## Part 2 · Two new screens

| Backdrop name | Big text | Text colour |
| --- | --- | --- |
| `You Win` | `YOU WIN!` | **#20C040** (green) |
| `Game Over` | `GAME OVER` | **#E02020** (red) |

1. Hover **Choose a Backdrop** ![Choose a Backdrop](../../assets/scratch/icon-choose-backdrop.png) and click **Paint** ![Paint](../../assets/scratch/icon-sprite-menu-paint.png). A blank backdrop opens.
   ![Paint button | The round picture button under the Stage pane with its buttons open and the mouse on Paint, second up from the bottom button](../../assets/scratch/shots/choose-backdrop-menu-paint.png)
2. Click the **Text** ![Text](../../assets/scratch/icon-paint-tool-text.png) tool, set **Fill** ![Fill](../../assets/scratch/icon-paint-fill-colour.png) to green, click near the middle and type `YOU WIN!`.
3. Click the **Select** ![Select tool](../../assets/scratch/icon-paint-tool-select.png) tool and drag a corner handle to make the words big.
4. In the name box above the canvas, name it `You Win`.
5. Do the same again for `Game Over`, with red text `GAME OVER`.

- [ ] Three backdrops: **Maze 1**, **You Win** and **Game Over**

## Part 3 · Send the messages

| Inside the Player's **forever** ![forever](../../assets/scratch/icon-block-forever.png), at the bottom | Blocks |
| --- | --- |
| **if** ![if < > then](../../assets/scratch/icon-block-if-then.png) **touching color (green)?** ![touching color ( )?](../../assets/scratch/icon-block-touching-color.png) | **broadcast (you win)** ![broadcast (message1)](../../assets/scratch/icon-block-broadcast.png) |
| **if** ![if < > then](../../assets/scratch/icon-block-if-then.png) **(Lives) < (`1`)** ![( ) < (50)](../../assets/scratch/icon-block-less-than.png) | **broadcast (game over)** ![broadcast (message1)](../../assets/scratch/icon-block-broadcast.png) |

1. Click the **Stage** pane and pick the **Maze 1** backdrop, so you can see the green goal.
2. Click **Player**. At the bottom of its **forever** ![forever](../../assets/scratch/icon-block-forever.png), add an **if** ![if < > then](../../assets/scratch/icon-block-if-then.png) with **touching color** ![touching color ( )?](../../assets/scratch/icon-block-touching-color.png). Use the eyedropper on the green goal square.
3. Inside it, put **broadcast** ![broadcast (message1)](../../assets/scratch/icon-block-broadcast.png). Click its dropdown, choose **New message**, type `you win` and click **OK**.
4. Add a second **if** ![if < > then](../../assets/scratch/icon-block-if-then.png). Put **( ) < ( )** ![( ) < (50)](../../assets/scratch/icon-block-less-than.png) (Operators) in it, drop the round **Lives** variable in the left side and type `1` on the right.
5. Inside it, put **broadcast** ![broadcast (message1)](../../assets/scratch/icon-block-broadcast.png) with a new message `game over`.

- [ ] Two new ifs at the bottom of the Player's loop
- [ ] Messages **you win** and **game over** exist

## Part 4 · Answer the messages

### 4A · The Stage switches screens

| Stage script | Blocks, top to bottom |
| --- | --- |
| Reset (add to it) | under **when green flag clicked** ![when green flag clicked](../../assets/scratch/icon-block-when-flag-clicked.png): **switch backdrop to (Maze 1)** ![switch backdrop to ( )](../../assets/scratch/icon-block-switch-backdrop.png) |
| Win | **when I receive (you win)** ![when I receive (message1)](../../assets/scratch/icon-block-when-i-receive.png) → **switch backdrop to (You Win)** ![switch backdrop to ( )](../../assets/scratch/icon-block-switch-backdrop.png) → **broadcast (clear)** ![broadcast (message1)](../../assets/scratch/icon-block-broadcast.png) → **wait (`0.1`) seconds** ![wait (1) seconds](../../assets/scratch/icon-block-wait.png) → **stop (all)** ![stop (all)](../../assets/scratch/icon-block-stop.png) |
| Lose | the same, with **when I receive (game over)** ![when I receive (message1)](../../assets/scratch/icon-block-when-i-receive.png) and **switch backdrop to (Game Over)** ![switch backdrop to (backdrop1)](../../assets/scratch/icon-block-switch-backdrop.png) |

1. Click the **Stage** pane, then **Code** ![Code tab](../../assets/scratch/icon-tab-code.png). Add **switch backdrop to (Maze 1)** ![switch backdrop to ( )](../../assets/scratch/icon-block-switch-backdrop.png) (Looks) to the reset script. Without it, the next game would start on the win screen.
2. Build the Win script. For **broadcast (clear)** ![broadcast (message1)](../../assets/scratch/icon-block-broadcast.png), make a new message `clear`.
3. Right-click the Win script's hat and choose **duplicate**. Change the copy to **game over** and **Game Over**.

The short wait gives every sprite time to hide before **stop all** ![stop (all)](../../assets/scratch/icon-block-stop.png) freezes the game.

- [ ] The Stage has three scripts: reset, win and lose

### 4B · Every sprite hides

| Script | Blocks |
| --- | --- |
| Hide (every sprite) | **when I receive (clear)** ![when I receive (message1)](../../assets/scratch/icon-block-when-i-receive.png) → **hide** ![hide](../../assets/scratch/icon-block-hide.png) |
| Show again (Enemy, Enemy2) | **show** ![show](../../assets/scratch/icon-block-show.png) right under **when green flag clicked** ![when green flag clicked](../../assets/scratch/icon-block-when-flag-clicked.png) |
| Player flag script | **when green flag clicked** ![when green flag clicked](../../assets/scratch/icon-block-when-flag-clicked.png) → **go to x: y:** ![go to x: () y: ()](../../assets/scratch/icon-block-go-to-xy.png) → **show** ![show](../../assets/scratch/icon-block-show.png) → **wait (`0.1`) seconds** ![wait (1) seconds](../../assets/scratch/icon-block-wait.png) → **forever** ![forever](../../assets/scratch/icon-block-forever.png) |

1. Click **Player** and build the Hide script.
2. Drag the whole Hide script onto each other sprite's tile in the sprite list (every coin and both enemies). The tile wiggles, and the script is copied there.
3. On **Enemy** and **Enemy2**, put **show** ![show](../../assets/scratch/icon-block-show.png) right under **when green flag clicked** ![when green flag clicked](../../assets/scratch/icon-block-when-flag-clicked.png). The coins already have it.
4. On **Player**, put **show** ![show](../../assets/scratch/icon-block-show.png) under **go to x: y:** ![go to x: () y: ()](../../assets/scratch/icon-block-go-to-xy.png), then **wait (`0.1`) seconds** ![wait (1) seconds](../../assets/scratch/icon-block-wait.png) above **forever** ![forever](../../assets/scratch/icon-block-forever.png). Showing after the jump means the player can't grab a coin on its way back to the start, and the short wait lets the Stage reset Lives to 3 before the player checks it.

- [ ] Every sprite has **when I receive clear → hide**
- [ ] Player and both enemies show at the green flag
- [ ] Player's flag script: go to → show → wait 0.1 → forever

## Part 5 · Play it through

1. Click the green flag and reach the green square. The You Win screen shows with your Score.
2. Click the green flag again. Everything comes back: maze, coins, enemies, Score 0, Lives 3.
3. Now let the enemies catch you three times. The Game Over screen shows.
4. Save it: click the project title box at the top of Scratch and change the name to `maze-game-final`. (Click the grey box to copy the name, then click in the title box and press **Ctrl+V**.) Then choose **File → Save to your computer** ![File menu](../../assets/scratch/icon-menu-file.png). Your file **maze-game-final.sb3** goes to your **Downloads** folder. The grey box only copies the name. It doesn't download anything.

- [ ] Reaching the goal shows **You Win** with nothing else on screen but the variables
- [ ] Losing three lives shows **Game Over**
- [ ] The green flag always starts a clean new game
- [ ] **maze-game-final.sb3** is saved

## Extra · Finished early?

Optional. On the Stage, add **start sound** ![start sound ( )](../../assets/scratch/icon-block-start-sound.png) before **broadcast clear** in each message script: a cheer for winning and a sad sound for losing. Add sounds to the Stage first with **Choose a Sound** ![Choose a Sound](../../assets/scratch/icon-choose-sound.png) on its **Sounds** ![Sounds tab](../../assets/scratch/icon-tab-sounds.png) tab.

## Troubleshooting

| Problem | Fix |
| --- | --- |
| The game starts on the You Win screen | Add **switch backdrop to (Maze 1)** ![switch backdrop to ( )](../../assets/scratch/icon-block-switch-backdrop.png) to the Stage's flag script. |
| Sprites stay on the win screen | That sprite has no **when I receive clear → hide**. Drag it onto the sprite. |
| The player or enemies are missing at the start | Add **show** ![show](../../assets/scratch/icon-block-show.png) to their flag scripts. |
| Touching the goal does nothing | The touching colour isn't the goal green. Use the eyedropper on the goal again. |
| Game Over shows right at the start | The Player checked Lives before the Stage reset it. Add **wait 0.1 seconds** above the Player's **forever** ![forever](../../assets/scratch/icon-block-forever.png) (Part 4B, step 4), and check the Stage's set block says **Lives**. |
