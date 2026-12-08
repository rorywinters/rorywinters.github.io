---
title: Walk Animation
program: Scratch
foldintro: yes
blurb: Make the cat face the way it walks and flip between its two costumes so its legs move, the same frame-by-frame idea used for characters in Blender and Unreal. About 25 minutes.
---
Your cat glides, but it slides like a statue and always faces right. Now it turns to face the way it walks and moves its legs by switching **costumes**, the same frame-by-frame idea behind every animated game character. These steps are for Scratch 3 at [scratch.mit.edu](https://scratch.mit.edu).

**The Scratch series:** [0 Meet Scratch](../s1-meet-scratch/) · [1 Smooth moves](../s2-forever-and-if/) · 2 Walk animation (this lesson) · [3 Draw a shaded box](../s4-shaded-box/) · [4 Far away looks small](../s5-far-looks-small/) · [5 Who's in front?](../s6-who-is-in-front/) · [6 The road comes to you](../s7-road-comes-to-you/) · [7 Dodge the barrels](../s8-dodge-the-barrels/) · [8 Score and speed](../s9-score-and-speed/) · [9 Title screen and game over](../s10-title-and-game-over/)

### About this lesson

- **Learning objective:** We are learning to animate a sprite by switching costumes while it moves.
- **Prior knowledge:** [Smooth Moves](../s2-forever-and-if/) (the forever loop and if blocks)
- **File you need:** your `smooth-moves.sb3` from Lesson 1
- **Time:** about 25 minutes

### Success criteria

- I can find a sprite's costumes and switch between them.
- I can make the cat face the way it walks without turning upside down.
- I can build a second loop that flips costumes only while an arrow key is down.

### Key vocabulary

| Word | Meaning |
| --- | --- |
| **Costume** | One picture of a sprite. Switching costumes quickly makes animation. |
| **Frame** | One picture in an animation. Films and games show many frames a second. |
| **Walk cycle** | A short set of frames that loops to make a character look like it's walking. |
| **Rotation style** | How a sprite turns. **left-right** flips it to face left or right without going upside down. |
| **or** ![< > or < >](../../assets/scratch/icon-block-or.png) | A condition that is true when either side is true. |

### Colour key

| Colour | Meaning |
| --- | --- |
| Green | Safe to change. No real effect on speed. |
| Amber | Raises the load a little. Fine at the values given. |
| Red | Use with caution. Big effect on speed or memory. |

This lesson has no amber or red settings.

### Where things are

Same places as in [Lesson 0](../s1-meet-scratch/), plus:

| Thing | Where on the screen |
| --- | --- |
| **Costumes** ![Costumes tab](../../assets/scratch/icon-tab-costumes.png) tab | Top-left, beside **Code** ![Code tab](../../assets/scratch/icon-tab-code.png) |
| Costume list | Down the left side of the Costumes tab, one thumbnail per costume |

```brief
Part 1 · Open and look at the costumes
1 · Costumes | Load smooth-moves.sb3 · Title walk-cycle | Costumes tab: costume1 · costume2
Part 2 · Face the way you walk
2A · Style | Under go to x: 0 y: 0 | set rotation style left-right
2B · Turn | right if: point in direction 90 | left if: point in direction −90
Part 3 · Walk cycle loop
3 · Legs | new when green flag clicked → forever → if right or left pressed | next costume · wait 0.15
Extra · Finished early? (optional)
Footsteps | inside the legs if | start sound Pop · volume 30
```

## Part 1 · Open and look at the costumes

1. At [scratch.mit.edu](https://scratch.mit.edu), click **Create**, then **File → Load from your computer** ![File menu](../../assets/scratch/icon-menu-file.png) and open `smooth-moves.sb3`.
2. Change the title box to `walk-cycle`.
3. Click the **Costumes** ![Costumes tab](../../assets/scratch/icon-tab-costumes.png) tab. The cat has two costumes, **costume1** and **costume2**, with its legs in different spots.
4. Click **costume2**, then **costume1**. The cat on the stage switches between them.
5. Click the **Code** ![Code tab](../../assets/scratch/icon-tab-code.png) tab to go back.

- [ ] You saw both costumes and the cat changed on the stage
- [ ] The title box says **walk-cycle**

## Part 2 · Face the way you walk

### 2A · Rotation style

| Add under **go to x: 0 y: 0** ![go to x: () y: ()](../../assets/scratch/icon-block-go-to-xy.png) | Setting |
| --- | --- |
| **set rotation style [ ]** ![set rotation style (left-right)](../../assets/scratch/icon-block-set-rotation-style.png) (Motion) | **left-right** |

1. Drag **set rotation style** ![set rotation style (left-right)](../../assets/scratch/icon-block-set-rotation-style.png) (near the bottom of **Motion** ![Motion](../../assets/scratch/icon-cat-motion.png)) between **go to x: 0 y: 0** ![go to x: () y: ()](../../assets/scratch/icon-block-go-to-xy.png) and **forever** ![forever](../../assets/scratch/icon-block-forever.png). Set it to **left-right**.

### 2B · Turn with the arrows

| if block | Add inside, above **change x by** ![change x by (10)](../../assets/scratch/icon-block-change-x.png) |
| --- | --- |
| right arrow | **point in direction** ![point in direction (90)](../../assets/scratch/icon-block-point-in-direction.png) `90` |
| left arrow | **point in direction** ![point in direction (90)](../../assets/scratch/icon-block-point-in-direction.png) `-90` |

1. Drag **point in direction (90)** ![point in direction (90)](../../assets/scratch/icon-block-point-in-direction.png) into the right-arrow **if** ![if < > then](../../assets/scratch/icon-block-if-then.png), above **change x by 5** ![change x by (10)](../../assets/scratch/icon-block-change-x.png).
2. Put another into the left-arrow **if** ![if < > then](../../assets/scratch/icon-block-if-then.png) and type `-90`.
3. Click the green flag and press left. The cat flips to face left. Press right and it faces right again.

> **Pick the right one:** without **left-right**, direction −90 turns the cat upside down.

- [ ] The cat faces left walking left and right walking right, never upside down

## Part 3 · The walk cycle loop

| Script | Blocks, top to bottom |
| --- | --- |
| Legs | **when green flag clicked** ![when green flag clicked](../../assets/scratch/icon-block-when-flag-clicked.png) → **forever** ![forever](../../assets/scratch/icon-block-forever.png) → **if < (key right arrow pressed?) or (key left arrow pressed?) > then** ![if < > then](../../assets/scratch/icon-block-if-then.png) → **next costume** ![next costume](../../assets/scratch/icon-block-next-costume.png) (Looks) → **wait (`0.15`) seconds** ![wait (1) seconds](../../assets/scratch/icon-block-wait.png) (Control) |

1. Drag a new **when green flag clicked** ![when green flag clicked](../../assets/scratch/icon-block-when-flag-clicked.png) into an empty spot. A sprite can have more than one script started by the flag; they run at the same time.
2. Snap **forever** ![forever](../../assets/scratch/icon-block-forever.png) under it, and an **if < > then** ![if < > then](../../assets/scratch/icon-block-if-then.png) inside.
3. From **Operators** ![Operators](../../assets/scratch/icon-cat-operators.png), drag **< > or < >** ![< > or < >](../../assets/scratch/icon-block-or.png) into the if's hole.
4. Drag **key (space) pressed?** ![key (space) pressed?](../../assets/scratch/icon-block-key-pressed.png) into each side of **or** ![< > or < >](../../assets/scratch/icon-block-or.png). Set them to **right arrow** and **left arrow**.
5. Inside the if, put **next costume** ![next costume](../../assets/scratch/icon-block-next-costume.png) (Looks) and then **wait (1) seconds** ![wait (1) seconds](../../assets/scratch/icon-block-wait.png) (Control). Type `0.15` in the wait.
6. Click the green flag and walk left and right. The legs move while a key is down and stop when you let go.

The **wait** ![wait (1) seconds](../../assets/scratch/icon-block-wait.png) is why this is a separate script. If it were in the movement loop, the whole cat would pause every step. Real game engines keep animation and movement apart in the same way.

- [ ] Two green-flag scripts: movement and legs
- [ ] The cat's legs move only while it walks left or right
- [ ] Saved as **walk-cycle.sb3**

## Extra · Finished early?

Optional. Footsteps: inside the legs **if** ![if < > then](../../assets/scratch/icon-block-if-then.png), under **next costume** ![next costume](../../assets/scratch/icon-block-next-costume.png), add **start sound (Meow)** ![start sound (Meow)](../../assets/scratch/icon-block-start-sound.png) (Sound) and set it to **Pop**. Add **set volume to** ![set volume to (100) %](../../assets/scratch/icon-block-set-volume.png) `30` % under the green flag so it's quiet. (Pop may need to be added first: **Sounds** ![Sounds tab](../../assets/scratch/icon-tab-sounds.png) tab → **Choose a Sound** ![Choose a Sound](../../assets/scratch/icon-choose-sound.png) → search `pop`.)

## Troubleshooting

| Problem | Fix |
| --- | --- |
| The cat is upside down | Add **set rotation style [left-right]** ![set rotation style (left-right)](../../assets/scratch/icon-block-set-rotation-style.png) under the green flag (2A). |
| The legs flip far too fast | The **wait 0.15** is missing or outside the if. |
| The whole cat stutters while walking | The **wait** ![wait (1) seconds](../../assets/scratch/icon-block-wait.png) got into the movement loop. Move it to the legs script. |
| Legs move even when standing | **next costume** ![next costume](../../assets/scratch/icon-block-next-costume.png) is outside the if. Drag it inside. |
| The legs freeze halfway | That's fine. The cat stops on whichever costume it was on. |
