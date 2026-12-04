---
title: Title Screen and Game Over
program: Scratch
foldintro: yes
blurb: Finish Barrel Run with a title screen, a start message that sets off the game, and a game-over screen that shows your score. Then see how every Scratch trick you used maps onto real 3D engines. About 35 minutes.
---
You turn Barrel Run into a finished game: a title screen that waits for the space bar, a **broadcast** message that starts everything at once, and a game-over screen with your score. Then you look back at every fake-3D trick from this series and see what Unreal and Godot do for you in real 3D. These steps are for Scratch 3 at [scratch.mit.edu](https://scratch.mit.edu).

**The Scratch series:** [0 Meet Scratch](../s1-meet-scratch/) · [1 Smooth moves](../s2-forever-and-if/) · [2 Walk animation](../s3-walk-animation/) · [3 Draw a shaded box](../s4-shaded-box/) · [4 Far away looks small](../s5-far-looks-small/) · [5 Who's in front?](../s6-who-is-in-front/) · [6 The road comes to you](../s7-road-comes-to-you/) · [7 Dodge the barrels](../s8-dodge-the-barrels/) · [8 Score and speed](../s9-score-and-speed/) · 9 Title screen and game over (this lesson)

### About this lesson

- **Learning objective:** We are learning to control a game's screens with backdrops and broadcast messages.
- **Prior knowledge:** [Score and Speed](../s9-score-and-speed/) (shared variables, the full Barrel Run game)
- **File you need:** your `barrel-run-3.sb3` from Lesson 8
- **Time:** about 35 minutes

### Success criteria

- I can make three backdrops: Title, Road and Game Over.
- I can start the game from the title screen with a broadcast message.
- I can end the game on a Game Over screen that still shows the score.
- I can name the 3D engine feature that replaces each Scratch trick.

### Key vocabulary

| Word | Meaning |
| --- | --- |
| **Broadcast** | Sends a message to every sprite. Any script that starts with **when I receive** that message runs. |
| **Game state** | Which part of the game you're in: title, playing or game over. |
| **wait until** | Pauses a script until its condition is true. |
| **Signal / event** | Godot's and Unreal's names for a broadcast. |

### Colour key

| Colour | Meaning |
| --- | --- |
| Green | Safe to change. No real effect on speed. |
| Amber | Raises the load a little. Fine at the values given. |
| Red | Use with caution. Big effect on speed or memory. |

This lesson has no amber or red settings.

### Where things are

Same places as before. **broadcast** and **when I receive** are in **Events** (yellow). The **Text** tool is the **T** in the paint editor's tool column.

```brief
Part 1 · Three backdrops
1 · Screens | Stage → Backdrops | Rename backdrop1 Road · duplicate → Title (BARREL RUN · Press space) · duplicate → Game Over
Part 2 · Title and start
2A · Stage | flag → switch backdrop to Title → wait until key space pressed | switch backdrop to Road → broadcast start
2B · Sprites | Car, Stripe, Barrel: flag → hide | every game script: when green flag clicked → when I receive start · Car shows itself
Part 3 · Game over
3 · End | Barrel: stop all → broadcast game over | Stage: when I receive game over → Game Over backdrop · wait 0.1 · stop all · Car hides
Part 4 · From Scratch to 3D
4 · Compare | y as depth → Z axis · size formula → camera · layers → depth buffer | clones → spawn · broadcast → signal
Extra · Finished early? (optional)
Share it | File → Save to your computer · Score shown only while playing
```

## Part 1 · Three backdrops

| Backdrop | Made from | Add with the Text tool |
| --- | --- | --- |
| `Road` | backdrop1, renamed | nothing |
| `Title` | duplicate of Road | `BARREL RUN` large, `Press space to start` smaller |
| `Game Over` | duplicate of Road | `GAME OVER` large |

1. Open `barrel-run-3.sb3` and name it `barrel-run-final`.
2. Click the **Stage** pane, then **Backdrops**. In the name box above the canvas, rename **backdrop1** to `Road`.
3. Right-click **Road** in the backdrop list and choose **duplicate**. Rename the copy `Title`.
4. On **Title**, click the **Text** tool, click on the sky and type `BARREL RUN`. Use the **Select** tool and drag a corner handle to make it big. Add `Press space to start` underneath, smaller.
5. Duplicate **Road** again, rename it `Game Over`, and add `GAME OVER` in big text.

- [ ] Three backdrops: Road, Title and Game Over

## Part 2 · Title screen and start

### 2A · The Stage runs the screens

| Stage's script | Blocks |
| --- | --- |
| Title | **when green flag clicked** → **switch backdrop to (Title)** → **wait until < key (space) pressed? >** → **switch backdrop to (Road)** → **broadcast (start)** |

1. With the **Stage** selected, click the **Code** tab and build the script. **wait until** is in **Control**.
2. For **broadcast**, click its dropdown, choose **New message**, type `start` and click **OK**.

### 2B · Sprites wait for start

| Sprite | Under **when green flag clicked** now | Scripts that change to **when I receive (start)** |
| --- | --- | --- |
| Car | just **hide** | the movement script (add **show** at its top) and the Speed timer |
| Stripe | just **hide** | the spawner (keep its **hide**) |
| Barrel | just **hide** | the spawner (keep its **hide**) |

1. On each sprite, drag the blocks off the old **when green flag clicked** hat, drop in **when I receive (start)** (Events), and snap the blocks back under it. Drag the old hat to the palette to delete it.
2. Give each sprite a new **when green flag clicked → hide** script.
3. On **Car**, put **show** at the top of its **when I receive start** movement script.
4. Click the green flag. The title screen shows with no car or barrels. Press **space**: the road appears and the game starts.

Clone scripts (**when I start as a clone**) don't change.

- [ ] The green flag shows the Title screen and nothing moves
- [ ] Space starts the game with the car and barrels

## Part 3 · Game over

| Sprite | Script |
| --- | --- |
| Barrel (clone loop) | swap **stop [all]** for **broadcast (game over)** |
| Stage | **when I receive (game over)** → **switch backdrop to (Game Over)** → **wait (`0.1`) seconds** → **stop [all]** |
| Car | **when I receive (game over)** → **hide** |

1. On **Barrel**, take **stop all** out of the crash if and put **broadcast** in its place. Make a **New message** called `game over`.
2. Build the Stage and Car scripts from the table.
3. Play and crash on purpose. The Game Over screen shows, with your **Score** still in its box. Click the green flag to go back to the title.
4. Save `barrel-run-final.sb3`. That's a finished game.

**stop all** also deletes every clone, so the barrels and stripes vanish from the Game Over screen by themselves.

- [ ] Crashing shows the Game Over screen with your score
- [ ] The green flag goes back to the title, ready to play again
- [ ] **barrel-run-final.sb3** is saved

## Part 4 · From Scratch to 3D

Everything you faked in Scratch, a 3D engine does for real. Read the table, then answer the two questions below.

| What you did in Scratch | Lesson | What a 3D engine does instead |
| --- | --- | --- |
| Used **y** to stand in for near and far | 4 | A real third axis, **Z**, for depth (Unreal: X, Y, Z; Godot: x, y, z) |
| Shaded the crate's faces by hand | 3 | Lights shade every face automatically (Blender, Unreal, Godot) |
| Size formula, 80 − y ÷ 3 | 4, 6 | The **camera** makes far things small by itself |
| Switched layers by comparing y | 5 | The **depth buffer** sorts every pixel |
| The forever loop | 1 | **Event Tick** (Unreal) or `_process` (Godot) |
| Clones | 6, 7 | **Spawn Actor** (Unreal) or `instantiate` (Godot) |
| **touching Car?** | 7 | Collision shapes and overlap events |
| Broadcast messages | 9 | **Event Dispatchers** (Unreal) or **signals** (Godot) |

1. Which of your Scratch formulas would you no longer need in a 3D engine, and why?
2. Which Scratch idea is exactly the same in a 3D engine?

Next steps in 3D: [Godot 3D 1: Your First 3D Scene](../../godot/g3d-1-first-3d-scene/) or the [Unreal Engine lessons](../../unreal/).

- [ ] You can match each Scratch trick to its 3D engine feature

## Extra · Finished early?

Optional. Show the score only while playing: on **Car**, add **hide variable [Score]** to its **when green flag clicked** script and **show variable [Score]** to its **when I receive start** script.

## Troubleshooting

| Problem | Fix |
| --- | --- |
| Space does nothing on the title | The Stage script must use **wait until key space pressed?**, and the backdrop names must match exactly. |
| The game runs behind the title screen | A sprite still has a gameplay script under **when green flag clicked**. Change it to **when I receive start**. |
| The car is missing during play | Add **show** at the top of the Car's **when I receive start** script. |
| Game Over flashes, then the road comes back | Something still says **switch backdrop to Road** after game over. Only the title script should. |
| The score resets on Game Over | **set Score to 0** should be in the Car's **when I receive start**, not the green flag. |
