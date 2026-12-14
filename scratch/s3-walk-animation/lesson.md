---
title: Walk Animation
program: Scratch
status: approved
foldintro: yes
blurb: Make the cat face the way it walks and flip between its two costumes so its legs move, the same frame-by-frame idea used for characters in Blender and Unreal. About 25 minutes.
---
Your cat glides, but it slides like a statue and always faces right. Now it turns to face the way it walks and moves its legs by switching **costumes**, the same frame-by-frame idea behind every animated game character. These steps are for Scratch 3 at [scratch.mit.edu](https://scratch.mit.edu).

**The Scratch series:** [0 Meet Scratch](../s1-meet-scratch/) · [1 Smooth moves](../s2-forever-and-if/) · 2 Walk animation (this lesson) · [3 Draw a shaded box](../s4-shaded-box/) · [4 Far away looks small](../s5-far-looks-small/) · [5 Who's in front?](../s6-who-is-in-front/) · [6 The road comes to you](../s7-road-comes-to-you/) · [7 Dodge the barrels](../s8-dodge-the-barrels/) · [8 Score and speed](../s9-score-and-speed/) · [9 Title screen and game over](../s10-title-and-game-over/)

### About this lesson

- **Learning objective:** We are learning to animate a sprite by switching costumes while it moves.
- **Prior knowledge:** [Smooth Moves](../s2-forever-and-if/) (the forever loop and if blocks)
- **File you need:** none. You start a new project and build the game loop again, for practice.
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
Part 1 · New project and the game loop
1A · New | File → New · Title walk-cycle | Costumes tab: costume1 · costume2
1B · Loop again | when green flag clicked → go to x: 0 y: 0 → forever | if right arrow → change x by 5 · if left arrow → change x by −5
Part 2 · Face the way you walk
2A · Style | Under go to x: 0 y: 0 | set rotation style (already left-right)
2B · Turn | right if: point in direction 90 | left if: point in direction −90
Part 3 · Walk cycle loop
3 · Legs | new when green flag clicked → forever → if (build the or block first) | next costume · wait 0.15 · save walk-cycle.sb3
Extra · Finished early? (optional)
Footsteps | inside the legs if | start sound Pop · volume 30
```

## Part 1 · New project and the game loop

### 1A · New project and costumes

1. At [scratch.mit.edu](https://scratch.mit.edu), click **Create**. A new project opens with the cat in the middle. (Already in Scratch? Use **File → New** ![File menu](../../assets/scratch/icon-menu-file.png).)
2. Change the title box to `walk-cycle`.
3. Click the **Costumes** ![Costumes tab](../../assets/scratch/icon-tab-costumes.png) tab. The cat has two costumes, **costume1** and **costume2**, with its legs in different spots.
   ![Costumes tab with costume1 picked: costume1 and costume2 in the list on the left, the cat in the paint editor and on the stage](../../assets/scratch/shots/costumes-tab-costume1.png)
4. Click **costume2**, then **costume1**. The cat on the stage switches between them. Watch the legs: that change is the whole animation.
   ![Costumes tab with costume2 picked: the legs are in a different spot](../../assets/scratch/shots/costumes-tab-costume2.png)
5. Click the **Code** ![Code tab](../../assets/scratch/icon-tab-code.png) tab to go back.

- [ ] You saw both costumes and the cat changed on the stage
- [ ] The title box says **walk-cycle**

### 1B · Build the game loop again

You built this in Lesson 1. Build it again from memory if you can; the table is here if you need it. **This time build only two if blocks, right arrow and left arrow.** No up, down or edge ifs.

| Block, top to bottom | Category | Set it to |
| --- | --- | --- |
| **when green flag clicked** ![when green flag clicked](../../assets/scratch/icon-block-when-flag-clicked.png) | Events | |
| **go to x: () y: ()** ![go to x: () y: ()](../../assets/scratch/icon-block-go-to-xy.png) | Motion | x `0`, y `0` |
| **forever** ![forever](../../assets/scratch/icon-block-forever.png) | Control | |
| **if < > then** ![if < > then](../../assets/scratch/icon-block-if-then.png) with **key (right arrow) pressed?** ![key (space) pressed?](../../assets/scratch/icon-block-key-pressed.png) | Control + Sensing | inside: **change x by** ![change x by (10)](../../assets/scratch/icon-block-change-x.png) `5` |
| **if < > then** ![if < > then](../../assets/scratch/icon-block-if-then.png) with **key (left arrow) pressed?** ![key (space) pressed?](../../assets/scratch/icon-block-key-pressed.png) | Control + Sensing | inside: **change x by** ![change x by (10)](../../assets/scratch/icon-block-change-x.png) `-5` |

1. Build the script from the table: just two **if** blocks, both inside **forever**, one under the other.
2. Click once on the stage, then click the **green flag** ![Green flag](../../assets/scratch/icon-green-flag.png). Hold the right arrow, then the left arrow. The cat glides both ways, still facing right.

```scratch
@shot ../../assets/scratch/shots/game-loop-left-right-only.png
when green flag clicked
go to x: 0 y: 0
forever
    if <key (right arrow) pressed?> then
        change x by 5
    if <key (left arrow) pressed?> then
        change x by -5
```

- [ ] The cat glides right and left with no pause

## Part 2 · Face the way you walk

### 2A · Rotation style

| Add under **go to x: 0 y: 0** ![go to x: () y: ()](../../assets/scratch/icon-block-go-to-xy.png) | Setting |
| --- | --- |
| **set rotation style [ ]** ![set rotation style (left-right)](../../assets/scratch/icon-block-set-rotation-style.png) (Motion) | **left-right** (already set when you drag it out) |

1. Drag **set rotation style** ![set rotation style (left-right)](../../assets/scratch/icon-block-set-rotation-style.png) (near the bottom of **Motion** ![Motion](../../assets/scratch/icon-cat-motion.png)) between **go to x: 0 y: 0** ![go to x: () y: ()](../../assets/scratch/icon-block-go-to-xy.png) and **forever** ![forever](../../assets/scratch/icon-block-forever.png). Drop it so its top edge touches the bottom of **go to x: 0 y: 0** ![go to x: () y: ()](../../assets/scratch/icon-block-go-to-xy.png); the **forever** ![forever](../../assets/scratch/icon-block-forever.png) loop moves down to make room. If it lands loose, drag it again.
2. It already says **left-right**. Leave it. (The little ▼ opens the list: **left-right**, **don't rotate** and **all around**.)
   ![The set rotation style list open, with left-right ticked](../../assets/scratch/shots/set-rotation-style-dropdown.png)

### 2B · Turn with the arrows

| if block | Add inside, above **change x by** ![change x by (10)](../../assets/scratch/icon-block-change-x.png) |
| --- | --- |
| right arrow | **point in direction** ![point in direction (90)](../../assets/scratch/icon-block-point-in-direction.png) `90` |
| left arrow | **point in direction** ![point in direction (90)](../../assets/scratch/icon-block-point-in-direction.png) `-90` |

1. Drag **point in direction (90)** ![point in direction (90)](../../assets/scratch/icon-block-point-in-direction.png) into the right-arrow **if** ![if < > then](../../assets/scratch/icon-block-if-then.png), above **change x by 5** ![change x by (10)](../../assets/scratch/icon-block-change-x.png). It already says `90` (90 means facing right).
   ![The direction dial for 90: the arrow points right](../../assets/scratch/shots/direction-dial-90.png)
2. Put another into the left-arrow **if** ![if < > then](../../assets/scratch/icon-block-if-then.png), above **change x by -5**. Click the `90`: a round blue dial pops up. Type `-90` (the number in the box changes and the dial's arrow swings to point left), then click an empty spot to close the dial.
   ![The direction dial after typing -90: the arrow points left](../../assets/scratch/shots/direction-dial-minus-90.png)
3. Click the green flag and press left. The cat flips to face left. Press right and it faces right again.

> **Pick the right one:** without **left-right**, direction −90 turns the cat upside down.

```scratch
@shot ../../assets/scratch/shots/walk-cycle-movement-script.png
when green flag clicked
go to x: 0 y: 0
set rotation style (left-right)
forever
    if <key (right arrow) pressed?> then
        point in direction (90)
        change x by 5
    if <key (left arrow) pressed?> then
        point in direction (-90)
        change x by -5
```

- [ ] The cat faces left walking left and right walking right, never upside down

## Part 3 · The walk cycle loop

| Script | Blocks, top to bottom |
| --- | --- |
| Legs | **when green flag clicked** ![when green flag clicked](../../assets/scratch/icon-block-when-flag-clicked.png) → **forever** ![forever](../../assets/scratch/icon-block-forever.png) → **if < (key right arrow pressed?) or (key left arrow pressed?) > then** ![if < > then](../../assets/scratch/icon-block-if-then.png) (build the green **or** block first, then drop it in) → **next costume** ![next costume](../../assets/scratch/icon-block-next-costume.png) (Looks) → **wait (`0.15`) seconds** ![wait (1) seconds](../../assets/scratch/icon-block-wait.png) (Control) |

1. Drag a new **when green flag clicked** ![when green flag clicked](../../assets/scratch/icon-block-when-flag-clicked.png) into an empty spot. A sprite can have more than one script started by the flag; they run at the same time.
2. Snap **forever** ![forever](../../assets/scratch/icon-block-forever.png) under it, and an **if < > then** ![if < > then](../../assets/scratch/icon-block-if-then.png) inside.
3. Build the green **or** ![< > or < >](../../assets/scratch/icon-block-or.png) block on its own first. From **Operators** ![Operators](../../assets/scratch/icon-cat-operators.png), drag **< > or < >** ![< > or < >](../../assets/scratch/icon-block-or.png) into an **empty spot** of the code area, not into the if yet.
4. From **Sensing** ![Sensing](../../assets/scratch/icon-cat-sensing.png), drag **key (space) pressed?** ![key (space) pressed?](../../assets/scratch/icon-block-key-pressed.png) into the left hole of **or** ![< > or < >](../../assets/scratch/icon-block-or.png), and another into the right hole. Set them to **right arrow** and **left arrow**.
   @hint ![Right: the or block built first with both keys in its holes. Wrong: a key block dropped on an if that already holds or takes the if's hole and kicks or out](../../assets/scratch/shots/or-block-right-and-wrong.png)
5. Now drag the whole green block (grab it by the word **or** ![< > or < >](../../assets/scratch/icon-block-or.png)) into the if's hole. It's wide: if it runs off the edge or under the zoom buttons, scroll the code area.
6. Inside the if, put **next costume** ![next costume](../../assets/scratch/icon-block-next-costume.png) (Looks) and then **wait (1) seconds** ![wait (1) seconds](../../assets/scratch/icon-block-wait.png) (Control). Type `0.15` in the wait.
7. Click the green flag and walk left and right. The legs move while a key is down and stop when you let go.
   ![Both finished scripts: movement on top, legs underneath](../../assets/scratch/shots/walk-cycle-both-scripts.png)
8. Save it: click the project title box at the top of Scratch and change the name to `walk-cycle`. (Click the grey box to copy the name, then click in the title box and press **Ctrl+V**.) Then choose **File → Save to your computer** ![File menu](../../assets/scratch/icon-menu-file.png). Your file **walk-cycle.sb3** goes to your **Downloads** folder. The grey box only copies the name. It doesn't download anything.

```scratch
@shot ../../assets/scratch/shots/walk-cycle-both-scripts.png
when green flag clicked
go to x: 0 y: 0
set rotation style (left-right)
forever
    if <key (right arrow) pressed?> then
        point in direction (90)
        change x by 5
    if <key (left arrow) pressed?> then
        point in direction (-90)
        change x by -5

when green flag clicked
forever
    if <<key (right arrow) pressed?> or <key (left arrow) pressed?>> then
        next costume
        wait (0.15) seconds
```

The **wait** ![wait (1) seconds](../../assets/scratch/icon-block-wait.png) is why this is a separate script. If it were in the movement loop, the whole cat would pause every step. Real game engines keep animation and movement apart in the same way.

- [ ] Two green-flag scripts: movement and legs
- [ ] The cat's legs move only while it walks left or right
- [ ] Saved as **walk-cycle.sb3**

## Extra · Finished early?

Optional. Footsteps: inside the legs **if** ![if < > then](../../assets/scratch/icon-block-if-then.png), under **next costume** ![next costume](../../assets/scratch/icon-block-next-costume.png), add **start sound (Meow)** ![start sound (Meow)](../../assets/scratch/icon-block-start-sound.png) (Sound) and set it to **Pop**. Add **set volume to** ![set volume to (100) %](../../assets/scratch/icon-block-set-volume.png) `30` % under the green flag so it's quiet. (Pop may need to be added first: **Sounds** ![Sounds tab](../../assets/scratch/icon-tab-sounds.png) tab → **Choose a Sound** ![Choose a Sound](../../assets/scratch/icon-choose-sound.png) → search `pop`.)

## Troubleshooting

| Problem | Fix |
| --- | --- |
| The cat is upside down | Add **set rotation style (left-right)** ![set rotation style (left-right)](../../assets/scratch/icon-block-set-rotation-style.png) under the green flag (2A). |
| The legs flip far too fast | The **wait 0.15** is missing or outside the if. |
| The whole cat stutters while walking | The **wait** ![wait (1) seconds](../../assets/scratch/icon-block-wait.png) got into the movement loop. Move it to the legs script. |
| Legs move even when standing | **next costume** ![next costume](../../assets/scratch/icon-block-next-costume.png) is outside the if. Drag it inside. |
| The legs freeze halfway | That's fine. The cat stops on whichever costume it was on. |
| The if says **key [or] pressed?**, or **or** ![< > or < >](../../assets/scratch/icon-block-or.png) sits loose beside the if | A key block was dropped on the if instead of into **or** ![< > or < >](../../assets/scratch/icon-block-or.png). Build **or** ![< > or < >](../../assets/scratch/icon-block-or.png) with both keys in an empty spot, then drag it in (Part 3, step 4 Hint). |
