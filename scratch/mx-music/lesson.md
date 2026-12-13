---
title: Extra: Music and Sound Effects
program: Scratch
foldintro: yes
blurb: Loop background music on the Stage and add sound effects for getting caught, winning and losing. About 15 minutes.
---
You add a music loop that plays all through the game, plus sounds for getting caught, winning and losing. This is an extra for your finished Maze Game: add any extras you like, in any order, unless a lesson says it needs another one first. These steps are for Scratch 3 at [scratch.mit.edu](https://scratch.mit.edu).

**The Maze Game Extras:** [16 Timer](../mx-timer/) · [17 Spinning items](../mx-spinning-gem/) · [18 Rainbow items](../mx-rainbow/) · [19 Fade-out items](../mx-fade-out/) · 20 Music and sound (this lesson) · [21 Power-ups](../mx-power-up/) · [22 Random-moving minions](../mx-wandering/) · [23 Bounce off walls](../mx-bounce/) · [24 Homing minions](../mx-homing/) · [25 Stunned](../mx-stunned/) · [26 Teleport pad](../mx-teleport/) · [27 Keys and locked doors](../mx-key-door/) · [28 Projectiles](../mx-projectiles/) · [29 Destroy minions](../mx-destroy/) · [30 Level 2](../mx-level-2/) · [31 Easy or Hard](../mx-easy-hard/) · [32 Boss minion](../mx-boss/) · [33 Two players](../mx-two-player/)

### About this lesson

- **Learning objective:** We are learning to add sounds from the library and loop background music.
- **Prior knowledge:** [Art and Animation for the Maze](../maze-6-art-and-animation/) (the finished Maze Game)
- **File you need:** your latest Maze Game file, for example **maze-game-art.sb3** (in your **Downloads** folder)
- **Time:** about 15 minutes

### Success criteria

- I can add a music loop to the Stage and repeat it forever.
- I can play a sound effect when something happens in the game.

### Key vocabulary

| Word | Meaning |
| --- | --- |
| **Loop (music)** | A piece of music made to repeat with no gap. |
| **Sound effect** | A short sound for one event, like a hit or a win. |
| **play sound until done** | Waits for the sound to finish before the next block. **start sound** does not wait. |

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
| **Sounds** ![Sounds tab](../../assets/scratch/icon-tab-sounds.png) tab | Top left, beside **Code** and **Costumes** (Backdrops for the Stage) |
| **Choose a Sound** ![Choose a Sound](../../assets/scratch/icon-choose-sound.png) | Round button at the bottom left of the Sounds tab |
| **Loops** category | Along the top of the sound library |

```brief
Part 1 · Open and save a copy
1 · Open | File → Load from your computer → your latest maze game | Title: maze-music
Part 2 · Background music
2 · Music | Stage → Sounds → Choose a Sound → Loops · pick one | Stage: flag → forever: play sound until done
Part 3 · Sound effects
3A · Caught | Player → Sounds → add a hit sound | red-touch if: start sound (hit) first
3B · Win and lose | Stage → add a cheer and a sad sound | each message script: play sound until done before broadcast clear · Save
Extra · Finished early? (optional)
Quieter music | set volume to 40 % before the forever
```

## Part 1 · Open and save a copy

1. Go to [scratch.mit.edu](https://scratch.mit.edu), click **Create**, then choose **File → Load from your computer** ![File menu](../../assets/scratch/icon-menu-file.png) and open your latest Maze Game file.
2. Change the title box to `maze-music`. Saving under a new name keeps your last working version safe.

- [ ] Your maze game is open and still plays
- [ ] The title says **maze-music**

## Part 2 · Background music

| New Stage script | Blocks |
| --- | --- |
| Music | **when green flag clicked** ![when green flag clicked](../../assets/scratch/icon-block-when-flag-clicked.png) → **forever** ![forever](../../assets/scratch/icon-block-forever.png) [ **play sound ( ) until done** ![play sound ( ) until done](../../assets/scratch/icon-block-play-sound-until-done.png) ] |

1. Click the **Stage** pane, then the **Sounds** ![Sounds tab](../../assets/scratch/icon-tab-sounds.png) tab.
2. Click **Choose a Sound** ![Choose a Sound](../../assets/scratch/icon-choose-sound.png). Click the **Loops** category at the top. Hover a sound to hear it, then click one you like. It appears in the Stage's sound list.
3. Click **Code** ![Code tab](../../assets/scratch/icon-tab-code.png) and build the Music script. Pick your loop in the **play sound until done** dropdown.
4. Click the green flag. The music plays and repeats. It stops at the end of the game, because **stop all** ![stop (all)](../../assets/scratch/icon-block-stop.png) stops sounds too.

- [ ] Music loops while you play and stops at You Win or Game Over

## Part 3 · Sound effects

### 3A · Getting caught

1. Click **Player**, then **Sounds** ![Sounds tab](../../assets/scratch/icon-tab-sounds.png). Use **Choose a Sound** ![Choose a Sound](../../assets/scratch/icon-choose-sound.png) to add a short hit sound (try the **Effects** category).
2. Click **Code** ![Code tab](../../assets/scratch/icon-tab-code.png). In the Player's **if touching color (red)?** block, put **start sound** ![start sound ( )](../../assets/scratch/icon-block-start-sound.png) first, set to your hit sound. Use **start sound**, not **play sound until done**, so the game doesn't pause.

- [ ] Getting caught makes a sound

### 3B · Win and lose sounds

| Stage message scripts | Add |
| --- | --- |
| **when I receive (you win)** | **play sound (cheer) until done** ![play sound ( ) until done](../../assets/scratch/icon-block-play-sound-until-done.png) right before **broadcast (clear)** |
| **when I receive (game over)** | **play sound (sad sound) until done** ![play sound ( ) until done](../../assets/scratch/icon-block-play-sound-until-done.png) right before **broadcast (clear)** |

1. On the Stage, add a cheering sound and a sad sound with **Choose a Sound** ![Choose a Sound](../../assets/scratch/icon-choose-sound.png).
2. Add the blocks from the table. Use **play sound until done** here, so the sound finishes before **stop all** cuts it off.
3. Win once and lose once to hear both. Save it: click the project title box at the top of Scratch and change the name to `maze-music`. (Click the grey box to copy the name, then click in the title box and press **Ctrl+V**.) Then choose **File → Save to your computer** ![File menu](../../assets/scratch/icon-menu-file.png). Your file **maze-music.sb3** goes to your **Downloads** folder. The grey box only copies the name. It doesn't download anything.

- [ ] Each ending plays its own sound
- [ ] **maze-music.sb3** is saved

## Extra · Finished early?

Optional. Put **set volume to (`40`) %** (Sound) before the music's **forever**, so the music sits under the sound effects.

## Troubleshooting

| Problem | Fix |
| --- | --- |
| The win sound is cut off | You used **start sound**. Use **play sound until done** before **broadcast clear**. |
| The game freezes when I'm caught | You used **play sound until done** in the Player's loop. Use **start sound**. |
| The music plays once and stops | The **play sound until done** block isn't inside **forever**. |
| I can't find my sound in the dropdown | It was added to another sprite. Each sprite and the Stage has its own sounds. |
