---
title: Extra: Destroy Minions
program: Scratch
foldintro: yes
blurb: Shots now stop when they hit a red minion, and the minion vanishes with a sound and 5 bonus points. About 15 minutes.
---
Your shots fly straight through minions. Now a shot that hits a minion destroys it, for 5 bonus points. This is an extra for your finished Maze Game: add any extras you like, in any order, unless a lesson says it needs another one first. These steps are for Scratch 3 at [scratch.mit.edu](https://scratch.mit.edu).

**The Maze Game Extras:** [16 Timer](../mx-timer/) · [17 Spinning items](../mx-spinning-gem/) · [18 Rainbow items](../mx-rainbow/) · [19 Fade-out items](../mx-fade-out/) · [20 Music and sound](../mx-music/) · [21 Power-ups](../mx-power-up/) · [22 Random-moving minions](../mx-wandering/) · [23 Bounce off walls](../mx-bounce/) · [24 Homing minions](../mx-homing/) · [25 Stunned](../mx-stunned/) · [26 Teleport pad](../mx-teleport/) · [27 Keys and locked doors](../mx-key-door/) · [28 Projectiles](../mx-projectiles/) · 29 Destroy minions (this lesson) · [30 Level 2](../mx-level-2/) · [31 Easy or Hard](../mx-easy-hard/) · [32 Boss minion](../mx-boss/) · [33 Two players](../mx-two-player/)

### About this lesson

- **Learning objective:** We are learning to detect when a clone hits an enemy and remove both.
- **Prior knowledge:** [Art and Animation for the Maze](../maze-6-art-and-animation/) (the finished Maze Game), [Projectiles](../mx-projectiles/) (the Shot clones)
- **File you need:** your latest Maze Game file, for example **maze-game-art.sb3** (in your **Downloads** folder)
- **Time:** about 15 minutes

### Success criteria

- I can make a shot stop when it hits a minion.
- I can make a minion hide and give points when a shot touches it.

### Key vocabulary

| Word | Meaning |
| --- | --- |
| **Hit detection** | Checking whether a projectile touched a target. |
| **Bonus** | Extra points for a harder action. |

### Colour key

| Colour | Meaning |
| --- | --- |
| Green | Safe to change. No real effect on speed. |
| Amber | Raises the load a little. Fine at the values given. |
| Red | Use with caution. Big effect on speed or memory. |

This lesson has no amber or red settings.

### Where things are

Same places as before.

```brief
Part 1 · Open and save a copy
1 · Open | File → Load from your computer → your latest maze game | Title: maze-destroy
Part 2 · Shots stop on minions
2 · Shot | repeat until: … or touching color red? | after the loop: wait 0.05 → delete this clone
Part 3 · Minions get destroyed
3 · Enemy | new script: flag → wait until touching Shot? → start sound → change Score by 5 → hide | drag onto every minion · Save
Extra · Finished early? (optional)
Two hits | a Hits variable for this sprite only
```

## Part 1 · Open and save a copy

1. Go to [scratch.mit.edu](https://scratch.mit.edu), click **Create**, then choose **File → Load from your computer** ![File menu](../../assets/scratch/icon-menu-file.png) and open your latest Maze Game file.
2. Change the title box to `maze-destroy`. Saving under a new name keeps your last working version safe.

- [ ] Your maze game is open and still plays
- [ ] The title says **maze-destroy**

## Part 2 · Shots stop on minions

| Shot's Fly script | Change |
| --- | --- |
| **repeat until** | **< < touching color (blue)? > or < touching (edge)? > > or < touching color (red)? >** ![< > or < >](../../assets/scratch/icon-block-or.png) |
| After the repeat | **wait (`0.05`) seconds** ![wait (1) seconds](../../assets/scratch/icon-block-wait.png) → **delete this clone** ![delete this clone](../../assets/scratch/icon-block-delete-this-clone.png) |

1. Click **Shot**. Drag the whole **or** block out of **repeat until** and drop a new **or** ![< > or < >](../../assets/scratch/icon-block-or.png) in its place. Put the old **or** in the left side, and a new **touching color** ![touching color ( )?](../../assets/scratch/icon-block-touching-color.png) on the right, set to the minion red with the eyedropper.
2. Put **wait 0.05 seconds** ![wait (1) seconds](../../assets/scratch/icon-block-wait.png) above **delete this clone**. That short pause leaves the shot on the minion long enough for the minion to notice it.

- [ ] Shots stop when they reach a minion

## Part 3 · Minions get destroyed

| New minion script | Blocks, top to bottom |
| --- | --- |
| Destroyed | **when green flag clicked** ![when green flag clicked](../../assets/scratch/icon-block-when-flag-clicked.png) → **wait until < touching (Shot)? >** ![wait until < >](../../assets/scratch/icon-block-wait-until.png) → **start sound (pop)** ![start sound ( )](../../assets/scratch/icon-block-start-sound.png) → **change (Score) by (`5`)** ![change (my variable) by (1)](../../assets/scratch/icon-block-change-variable.png) → **hide** ![hide](../../assets/scratch/icon-block-hide.png) |

1. Click **Enemy** and build the Destroyed script. Touching **Shot** counts every shot clone.
2. Drag the script onto every other minion's tile.
3. Play and shoot a minion. It disappears and Score jumps by 5. Its patrol keeps running while hidden, but a hidden sprite can't hurt you.
4. Save it: click the project title box at the top of Scratch and change the name to `maze-destroy`. (Click the grey box to copy the name, then click in the title box and press **Ctrl+V**.) Then choose **File → Save to your computer** ![File menu](../../assets/scratch/icon-menu-file.png). Your file **maze-destroy.sb3** goes to your **Downloads** folder. The grey box only copies the name. It doesn't download anything.

- [ ] One shot destroys a minion and gives 5 points
- [ ] Destroyed minions come back with the green flag
- [ ] **maze-destroy.sb3** is saved

## Extra · Finished early?

Optional. Make a tough minion: give it a **Hits** variable (for this sprite only), set it to 0 at the flag, and use **repeat until Hits = 2** around **wait until touching Shot → change Hits by 1 → wait 0.3**.

## Troubleshooting

| Problem | Fix |
| --- | --- |
| Shots stop but the minion doesn't vanish | The **wait 0.05** before delete is missing, or this minion doesn't have the Destroyed script. |
| A minion vanishes at the start | The original Shot is touching it. The Shot's flag script must **hide** it. |
| Minions stay hidden in the next game | Each minion's flag script must start with **show**. |
