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
| **or** | A condition that is true when either side is true. |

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
| **Costumes** tab | Top-left, beside **Code** |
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

1. At [scratch.mit.edu](https://scratch.mit.edu), click **Create**, then **File → Load from your computer** and open `smooth-moves.sb3`.
2. Change the title box to `walk-cycle`.
3. Click the **Costumes** tab. The cat has two costumes, **costume1** and **costume2**, with its legs in different spots.
4. Click **costume2**, then **costume1**. The cat on the stage switches between them.
5. Click the **Code** tab to go back.

- [ ] You saw both costumes and the cat changed on the stage
- [ ] The title box says **walk-cycle**

## Part 2 · Face the way you walk

### 2A · Rotation style

| Add under **go to x: 0 y: 0** | Setting |
| --- | --- |
| **set rotation style [ ]** (Motion) | **left-right** |

1. Drag **set rotation style** (near the bottom of **Motion**) between **go to x: 0 y: 0** and **forever**. Set it to **left-right**.

### 2B · Turn with the arrows

| if block | Add inside, above **change x by** |
| --- | --- |
| right arrow | **point in direction** `90` |
| left arrow | **point in direction** `-90` |

1. Drag **point in direction (90)** into the right-arrow **if**, above **change x by 5**.
2. Put another into the left-arrow **if** and type `-90`.
3. Click the green flag and press left. The cat flips to face left. Press right and it faces right again.

> **Pick the right one:** without **left-right**, direction −90 turns the cat upside down.

- [ ] The cat faces left walking left and right walking right, never upside down

## Part 3 · The walk cycle loop

| Script | Blocks, top to bottom |
| --- | --- |
| Legs | **when green flag clicked** → **forever** → **if < (key right arrow pressed?) or (key left arrow pressed?) > then** → **next costume** (Looks) → **wait (`0.15`) seconds** (Control) |

1. Drag a new **when green flag clicked** into an empty spot. A sprite can have more than one script started by the flag; they run at the same time.
2. Snap **forever** under it, and an **if < > then** inside.
3. From **Operators**, drag **< > or < >** into the if's hole.
4. Drag **key (space) pressed?** into each side of **or**. Set them to **right arrow** and **left arrow**.
5. Inside the if, put **next costume** (Looks) and then **wait (1) seconds** (Control). Type `0.15` in the wait.
6. Click the green flag and walk left and right. The legs move while a key is down and stop when you let go.

The **wait** is why this is a separate script. If it were in the movement loop, the whole cat would pause every step. Real game engines keep animation and movement apart in the same way.

- [ ] Two green-flag scripts: movement and legs
- [ ] The cat's legs move only while it walks left or right
- [ ] Saved as **walk-cycle.sb3**

## Extra · Finished early?

Optional. Footsteps: inside the legs **if**, under **next costume**, add **start sound (Meow)** (Sound) and set it to **Pop**. Add **set volume to** `30` % under the green flag so it's quiet. (Pop may need to be added first: **Sounds** tab → **Choose a Sound** → search `pop`.)

## Troubleshooting

| Problem | Fix |
| --- | --- |
| The cat is upside down | Add **set rotation style [left-right]** under the green flag (2A). |
| The legs flip far too fast | The **wait 0.15** is missing or outside the if. |
| The whole cat stutters while walking | The **wait** got into the movement loop. Move it to the legs script. |
| Legs move even when standing | **next costume** is outside the if. Drag it inside. |
| The legs freeze halfway | That's fine. The cat stops on whichever costume it was on. |
