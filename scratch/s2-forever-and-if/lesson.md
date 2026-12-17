---
title: Smooth Moves with Forever and If
program: Scratch
foldintro: yes
status: approved
video: https://youtu.be/6JDcW1XM36w
blurb: Swap the jerky key scripts for one smooth game loop with forever and if blocks, the way real games check the keys every frame, and keep the cat on the stage. About 25 minutes.
---
In Lesson 0 the cat jerked and paused when you held a key down. Now you build one **game loop** that checks the keys over and over, so the cat glides smoothly, and you stop it from walking off the edge. Every game engine, Unreal and Godot included, runs a loop like this. These steps are for Scratch 3 at [scratch.mit.edu](https://scratch.mit.edu). Each part from Part 2 on has a ▶ link that jumps the video to that step.

**The Scratch series:** [0 Meet Scratch](../s1-meet-scratch/) · 1 Smooth moves (this lesson) · [2 Walk animation](../s3-walk-animation/) · [3 Draw a shaded box](../s4-shaded-box/) · [4 Far away looks small](../s5-far-looks-small/) · [5 Who's in front?](../s6-who-is-in-front/) · [6 The road comes to you](../s7-road-comes-to-you/) · [7 Dodge the barrels](../s8-dodge-the-barrels/) · [8 Score and speed](../s9-score-and-speed/) · [9 Title screen and game over](../s10-title-and-game-over/)

### About this lesson

- **Learning objective:** We are learning to use a forever loop and if blocks to check the keys every frame.
- **Prior knowledge:** [Meet Scratch](../s1-meet-scratch/) (blocks, x and y, saving a project)
- **File you need:** your **my-first-scratch.sb3** (in your **Downloads** folder) from Lesson 0
- **Time:** about 25 minutes

### Success criteria

- I can open my Lesson 0 project and save a new version.
- I can build a forever loop with four if blocks that moves the cat smoothly.
- I can stop the cat at the edges of the stage.

### Key vocabulary

| Word | Meaning |
| --- | --- |
| **Loop** | Blocks that run again and again. **forever** ![forever](../../assets/scratch/icon-block-forever.png) never stops until you click Stop. |
| **Game loop** | The loop that checks the keys and moves things, many times a second. Every game has one. |
| **Condition** | A yes/no question, like "is the right arrow pressed?". It has pointed ends. |
| **if … then** | Runs the blocks inside it only when its condition is true. |

### Colour key

| Colour | Meaning |
| --- | --- |
| Green | Safe to change. No real effect on speed. |
| Amber | Raises the load a little. Fine at the values given. |
| Red | Use with caution. Big effect on speed or memory. |

This lesson has no amber or red settings.

### Where things are

Same places as in [Lesson 0](../s1-meet-scratch/). **Control** ![Control](../../assets/scratch/icon-cat-control.png) (orange) holds **forever** ![forever](../../assets/scratch/icon-block-forever.png) and **if** ![if < > then](../../assets/scratch/icon-block-if-then.png). **Sensing** ![Sensing](../../assets/scratch/icon-cat-sensing.png) (light blue) holds **key (space) pressed?** ![key (space) pressed?](../../assets/scratch/icon-block-key-pressed.png).

```brief
Part 1 · Open and save a copy
1 · Open | File → Load from your computer → my-first-scratch.sb3 | Title: smooth-moves
Part 2 · Build the game loop
2A · Clear out | Drag the 4 arrow scripts to the palette | Keep when green flag clicked | [▶ 0:53](https://youtu.be/6JDcW1XM36w?t=53)
2B · Loop | go to x: 0 y: 0 → forever | [▶ 1:21](https://youtu.be/6JDcW1XM36w?t=81)
2C · Four ifs | if key right arrow pressed? → change x by 5 | left −5 · up y 5 · down y −5 | [▶ 1:49](https://youtu.be/6JDcW1XM36w?t=109)
2D · Optional: W A S D keys | d: x 10 · a: x −10 | w: y 10 · s: y −10 | [▶ 4:54](https://youtu.be/6JDcW1XM36w?t=294)
Part 3 · Stay on the stage
3 · Edges | Each edge if goes right under its arrow if | right: x > 220 → set x to 220 · left: x < −220 → set x to −220 | Your turn: up: y > 160 → 160 · down: y < −160 → −160 | [▶ 5:46](https://youtu.be/6JDcW1XM36w?t=346)
Part 4 · Bounce or Screen Wrap
4A · Bounce | set x to 200 / −200 | set y to 150 / −150 | [▶ 12:49](https://youtu.be/6JDcW1XM36w?t=769)
4B · Screen Wrap or Infinity Movement | Try different set x / set y numbers | Code Hint has the answer | [▶ 11:46](https://youtu.be/6JDcW1XM36w?t=706)
```

## Part 1 · Open and save a copy

1. Go to [scratch.mit.edu](https://scratch.mit.edu) and click **Create**.
2. Choose **File → Load from your computer** ![File menu](../../assets/scratch/icon-menu-file.png) pick **my-first-scratch.sb3** in your **Downloads** folder and click **Open**. Your five scripts appear.
3. Change the title box to `smooth-moves`. Saving under a new name keeps Lesson 0 safe.

- [ ] Your Lesson 0 scripts are in the code area
- [ ] The title box says **smooth-moves**

## Part 2 · Build the game loop

### 2A · Clear out the old key scripts

[▶ Watch this part (0:53)](https://youtu.be/6JDcW1XM36w?t=53)

1. Hold the right arrow key down. The cat moves once, pauses, then keeps going. That pause is your keyboard's repeat delay. It feels bad in a game.
2. Drag each of the four **when [ ] key pressed** ![when (space) key pressed](../../assets/scratch/icon-block-when-key-pressed.png) scripts back onto the block palette. They disappear.
3. Keep the **when green flag clicked → go to x: 0 y: 0** script.

### 2B · Add the loop

[▶ Watch this part (1:21)](https://youtu.be/6JDcW1XM36w?t=81)

| Script | Blocks, top to bottom |
| --- | --- |
| Game loop | **when green flag clicked** ![when green flag clicked](../../assets/scratch/icon-block-when-flag-clicked.png) → **go to x: (0) y: (0)** ![go to x: () y: ()](../../assets/scratch/icon-block-go-to-xy.png) → **forever** ![forever](../../assets/scratch/icon-block-forever.png) (Control) |

1. Click **Control** ![Control](../../assets/scratch/icon-cat-control.png) (orange). Drag **forever** ![forever](../../assets/scratch/icon-block-forever.png) under **go to x: 0 y: 0** ![go to x: () y: ()](../../assets/scratch/icon-block-go-to-xy.png). It snaps on and opens like a C-shaped mouth.
   ![Loop so far | The game loop so far: when green flag clicked, go to x: 0 y: 0, then an empty forever](../../assets/scratch/shots/flag-goto-forever.png)

### 2C · Four if blocks inside the loop

[▶ Watch this part (1:49)](https://youtu.be/6JDcW1XM36w?t=109) · up and down at [▶ 3:19](https://youtu.be/6JDcW1XM36w?t=199)

| if … then | Condition (Sensing) | Block inside (Motion) |
| --- | --- | --- |
| 1 | **key (right arrow) pressed?** ![key (space) pressed?](../../assets/scratch/icon-block-key-pressed.png) | **change x by** ![change x by (10)](../../assets/scratch/icon-block-change-x.png) `5` |
| 2 | **key (left arrow) pressed?** ![key (space) pressed?](../../assets/scratch/icon-block-key-pressed.png) | **change x by** ![change x by (10)](../../assets/scratch/icon-block-change-x.png) `-5` |
| 3 | **key (up arrow) pressed?** ![key (space) pressed?](../../assets/scratch/icon-block-key-pressed.png) | **change y by** ![change y by (10)](../../assets/scratch/icon-block-change-y.png) `5` |
| 4 | **key (down arrow) pressed?** ![key (space) pressed?](../../assets/scratch/icon-block-key-pressed.png) | **change y by** ![change y by (10)](../../assets/scratch/icon-block-change-y.png) `-5` |

1. Drag **if < > then** ![if < > then](../../assets/scratch/icon-block-if-then.png) (Control) inside the **forever** ![forever](../../assets/scratch/icon-block-forever.png) mouth.
   ![Empty if | An empty if < > then inside the forever loop, under when green flag clicked and go to x: 0 y: 0](../../assets/scratch/shots/forever-with-empty-if.png)
2. Click **Sensing** ![Sensing](../../assets/scratch/icon-cat-sensing.png) (light blue). Drag **key (space) pressed?** ![key (space) pressed?](../../assets/scratch/icon-block-key-pressed.png) into the pointed hole of the **if** ![if < > then](../../assets/scratch/icon-block-if-then.png). The hole fits only pointed blocks. Change **space** ![Key dropdown (space), Sensing](../../assets/scratch/icon-dropdown-key-sensing.png) to **right arrow**.
   ![Key list | The blue key list open under key (right arrow) pressed?, with right arrow ticked](../../assets/scratch/shots/key-dropdown-open-sensing-right-arrow.png)
   ![If with its key | The if now holds key (right arrow) pressed?, inside the forever loop](../../assets/scratch/shots/if-key-right-arrow.png)
3. Drag **change x by (10)** ![change x by (10)](../../assets/scratch/icon-block-change-x.png) inside the **if** ![if < > then](../../assets/scratch/icon-block-if-then.png) and type `5`.
   ![First if | change x by 5 inside the if key (right arrow) pressed? then](../../assets/scratch/shots/if-right-arrow-change-x-5.png)
4. Right-click the **if** ![if < > then](../../assets/scratch/icon-block-if-then.png) block and choose **duplicate**. Drop the copy under the first **if** ![if < > then](../../assets/scratch/icon-block-if-then.png), still inside **forever** ![forever](../../assets/scratch/icon-block-forever.png). Do this until you have four. Change each one to match the table. For **up arrow** and **down arrow**, drag **change x by** ![change x by (10)](../../assets/scratch/icon-block-change-x.png) back into the palette (that deletes it) and snap **change y by** ![change y by (10)](../../assets/scratch/icon-block-change-y.png) in its place.
   ![Finished loop | The finished game loop: four ifs for right, left, up and down arrow, with change x by 5, change x by -5, change y by 5 and change y by -5](../../assets/scratch/shots/game-loop-four-ifs.png)
5. Click the **green flag** ![Green flag](../../assets/scratch/icon-green-flag.png), then hold the arrow keys. The cat glides with no pause. Hold two keys to go diagonally.

**Technical note: how fast is the loop?** Scratch redraws the stage about 30 times a second, and a **forever** ![forever](../../assets/scratch/icon-block-forever.png) loop like this goes round once each time, about a thirtieth of a second per trip. Holding an arrow moves the cat 5 steps 30 times a second, about 150 steps a second, so it crosses the 480-step stage in about 3 seconds. Real games call each trip round the loop a **frame**, and 30 trips a second is **30 frames per second (fps)**.

The forever loop runs about 30 times a second. Each time round it asks four questions and moves the cat a little. Small steps, many times a second, look smooth. Godot calls this loop `_process`; in Unreal it's **Event Tick**.

```scratch
@shot ../../assets/scratch/shots/game-loop-four-ifs.png
when green flag clicked
go to x: 0 y: 0
forever
    if <key (right arrow) pressed?> then
        change x by 5
    if <key (left arrow) pressed?> then
        change x by -5
    if <key (up arrow) pressed?> then
        change y by 5
    if <key (down arrow) pressed?> then
        change y by -5
```

### 2D · Optional: use the W A S D keys

[▶ Watch this part (4:54)](https://youtu.be/6JDcW1XM36w?t=294)

> **Either way is fine.** You can use the arrow keys or **W A S D**. Pick the one you like. The rest of the lesson works with both.

Optional. Many computer games move with **W A S D** instead of the arrows. Happy with the arrows? Skip this and go to Part 3. To switch, keep the loop you just built and change the key and the number in each **if** ![if < > then](../../assets/scratch/icon-block-if-then.png):

| Direction | Key now | Change the key to | Change the number to |
| --- | --- | --- | --- |
| Right | right arrow | **d** | **change x by** ![change x by (10)](../../assets/scratch/icon-block-change-x.png) `10` |
| Left | left arrow | **a** | **change x by** ![change x by (10)](../../assets/scratch/icon-block-change-x.png) `-10` |
| Up | up arrow | **w** | **change y by** ![change y by (10)](../../assets/scratch/icon-block-change-y.png) `10` |
| Down | down arrow | **s** | **change y by** ![change y by (10)](../../assets/scratch/icon-block-change-y.png) `-10` |

1. In the first **if** ![if < > then](../../assets/scratch/icon-block-if-then.png), click the small arrow beside **right arrow** in the **key (right arrow) pressed?** ![key (space) pressed?](../../assets/scratch/icon-block-key-pressed.png) block. Scroll down the list and choose **d**. The letters start under **any**, in order, so **s** and **w** are farther down.
   ![Key list | The key list scrolled down: right arrow, left arrow, any, a, b, c, and d with a tick beside it](../../assets/scratch/shots/key-dropdown-scrolled-d.png)
2. Click in the white oval of the **change x by** ![change x by (10)](../../assets/scratch/icon-block-change-x.png) block inside it and type `10`.
3. Do the same for the other three ifs, using the table.
   ![W A S D loop | The finished W A S D game loop: four ifs for d, a, w and s, with change x by 10, change x by -10, change y by 10 and change y by -10](../../assets/scratch/shots/game-loop-wasd.png)
4. Click the **green flag** ![Green flag](../../assets/scratch/icon-green-flag.png) and hold **W**, **A**, **S** or **D**. The cat moves twice as fast as before, because each step is 10 instead of 5. For the old speed, type `5` and `-5` instead.

**Going on to Part 3 with W A S D?** Where a step says right arrow, use your **d** if. Left arrow is **a**, up arrow is **w** and down arrow is **s**.

```scratch
@shot ../../assets/scratch/shots/game-loop-wasd.png
when green flag clicked
go to x: 0 y: 0
forever
    if <key (d) pressed?> then
        change x by 10
    if <key (a) pressed?> then
        change x by -10
    if <key (w) pressed?> then
        change y by 10
    if <key (s) pressed?> then
        change y by -10
```

- [ ] One script: green flag → go to → forever with four ifs inside
- [ ] Holding an arrow (or W A S D, if you did 2D) glides the cat with no pause, and diagonals work

## Part 3 · Stay on the stage

### 3A · Left and right edges

[▶ Watch this part (5:46)](https://youtu.be/6JDcW1XM36w?t=346)

Each edge check goes right under the arrow that walks the cat toward that edge, so each direction and its stop sit together.

| New if … then | Goes right under | Condition (Operators + Motion) | Block inside |
| --- | --- | --- | --- |
| Right edge | if key (right arrow) pressed? | **(x position) > (`220`)** | **set x to** ![set x to (0)](../../assets/scratch/icon-block-set-x.png) `220` |
| Left edge | if key (left arrow) pressed? | **(x position) < (`-220`)** | **set x to** ![set x to (0)](../../assets/scratch/icon-block-set-x.png) `-220` |

1. Drag a new **if** ![if < > then](../../assets/scratch/icon-block-if-then.png) into the code area on its own for now.
2. Click **Operators** ![Operators](../../assets/scratch/icon-cat-operators.png) (green). Drag the **( ) > ( )** ![( ) > (50)](../../assets/scratch/icon-block-greater-than.png) block into the if's pointed hole.
3. Click **Motion** ![Motion](../../assets/scratch/icon-cat-motion.png). Scroll to the bottom of the palette and drag the round **x position** ![x position](../../assets/scratch/icon-block-x-position.png) block into the left space of **>**. Type `220` in the right space.
4. Inside the if, put **set x to** ![set x to (0)](../../assets/scratch/icon-block-set-x.png) and type `220`.
5. Drag this if into the forever loop, right under the **if key (right arrow) pressed?** block, until a grey shadow shows there, then let go. The left-arrow if moves down to make room.
   ![Right edge | The right-edge if sits right under the right-arrow if, with change x by 5, set x to 220, and the left-arrow if below](../../assets/scratch/shots/game-loop-right-edge-under-right-arrow.png)
6. Right-click it and choose **duplicate**. Change it to the left edge: **( ) < ( )** ![( ) < (50)](../../assets/scratch/icon-block-less-than.png), `-220` and **set x to** ![set x to (0)](../../assets/scratch/icon-block-set-x.png) `-220`. Drop it right under the **if key (left arrow) pressed?** block.
7. Click the green flag and hold the right arrow, then the left arrow. The cat stops at each edge instead of walking off.

### 3B · Your turn: top and bottom edges

[▶ Watch this part (9:14)](https://youtu.be/6JDcW1XM36w?t=554)

Do the same for the top and bottom edges on your own. Use **y position** ![y position](../../assets/scratch/icon-block-y-position.png) (bottom of the Motion palette) and **set y to** ![set y to (0)](../../assets/scratch/icon-block-set-y.png). The stage is shorter than it is wide, so use `160` for the top and `-160` for the bottom.

1. Build two more **if** ![if < > then](../../assets/scratch/icon-block-if-then.png) blocks yourself. Put the top-edge one right under the up-arrow if, and the bottom-edge one right under the down-arrow if.
2. Click the green flag and hold the up arrow, then the down arrow. The cat should stop at the top and bottom.

@fold Show the answer · top and bottom
| New if … then | Goes right under | Condition (Operators + Motion) | Block inside |
| --- | --- | --- | --- |
| Top edge | if key (up arrow) pressed? | **(y position) > (`160`)** | **set y to** ![set y to (0)](../../assets/scratch/icon-block-set-y.png) `160` |
| Bottom edge | if key (down arrow) pressed? | **(y position) < (`-160`)** | **set y to** ![set y to (0)](../../assets/scratch/icon-block-set-y.png) `-160` |
@endfold

```scratch
@shot ../../assets/scratch/shots/game-loop-edges-under-arrows-full.png
when green flag clicked
go to x: 0 y: 0
forever
    if <key (right arrow) pressed?> then
        change x by 5
    if <(x position) > 220> then
        set x to 220
    if <key (left arrow) pressed?> then
        change x by -5
    if <(x position) < -220> then
        set x to -220
    if <key (up arrow) pressed?> then
        change y by 5
    if <(y position) > 160> then
        set y to 160
    if <key (down arrow) pressed?> then
        change y by -5
    if <(y position) < -160> then
        set y to -160
```

### 3C · Save it

1. Save it: click the project title box at the top of Scratch and change the name to `smooth-moves`. (Click the grey box to copy the name, then click in the title box and press **Ctrl+V**.) Then choose **File → Save to your computer** ![File menu](../../assets/scratch/icon-menu-file.png). Your file **smooth-moves.sb3** goes to your **Downloads** folder. The grey box only copies the name. It doesn't download anything.

- [ ] The cat stops at all four edges
- [ ] **smooth-moves.sb3** is saved in your folder

## Part 4 · Bounce or Screen Wrap

Optional. Try one or both. Save a copy first (**File → Save to your computer** ![File menu](../../assets/scratch/icon-menu-file.png)) so you can get back to the stop version.

### 4A · Bounce

[▶ Watch this part (12:49)](https://youtu.be/6JDcW1XM36w?t=769)

Change the number in each **set** block so the cat is pushed back a few steps when it goes past the edge:

| if … then | Block inside |
| --- | --- |
| **(x position) > (`220`)** | **set x to** ![set x to (0)](../../assets/scratch/icon-block-set-x.png) `200` |
| **(x position) < (`-220`)** | **set x to** ![set x to (0)](../../assets/scratch/icon-block-set-x.png) `-200` |
| **(y position) > (`160`)** | **set y to** ![set y to (0)](../../assets/scratch/icon-block-set-y.png) `150` |
| **(y position) < (`-160`)** | **set y to** ![set y to (0)](../../assets/scratch/icon-block-set-y.png) `-150` |

**Note:** the screenshot and Code Hint in 4A show all four arrow ifs first, then the four edge ifs. Your script has each edge if under its arrow. Both work, because every if inside **forever** ![forever](../../assets/scratch/icon-block-forever.png) runs each time round the loop. Just change the numbers in your own edge ifs.

1. Click in each **set** block's white oval and type the new number from the table.
2. Click the green flag ![Green flag](../../assets/scratch/icon-green-flag.png). Tap an arrow key into a wall. The cat jumps back, like it bounced off.
3. Now hold the arrow key against the wall. The cat shudders: it walks past the edge, jumps back, and walks past again. Games usually use the stop version for walls, and save bounces for things like a ball hitting a paddle.
   ![Bounce numbers | The bounce version: set x to 200 and -200, set y to 150 and -150 inside the edge ifs](../../assets/scratch/shots/game-loop-bounce-all-edges.png)

```scratch
@shot ../../assets/scratch/shots/game-loop-bounce-all-edges.png
when green flag clicked
go to x: 0 y: 0
forever
    if <key (right arrow) pressed?> then
        change x by 5
    if <key (left arrow) pressed?> then
        change x by -5
    if <key (up arrow) pressed?> then
        change y by 5
    if <key (down arrow) pressed?> then
        change y by -5
    if <(x position) > 220> then
        set x to 200
    if <(x position) < -220> then
        set x to -200
    if <(y position) > 160> then
        set y to 150
    if <(y position) < -160> then
        set y to -150
```

### 4B · Screen Wrap or Infinity Movement

[▶ Watch this part (11:46)](https://youtu.be/6JDcW1XM36w?t=706)

Can you make the cat walk off one side and come back on the other side, like Pac-Man? Then it can keep walking the same way forever. That is why it's also called infinity movement.

1. Keep the same four edge **if** ![if < > then](../../assets/scratch/icon-block-if-then.png) blocks. Try different numbers in the **set x to** ![set x to (0)](../../assets/scratch/icon-block-set-x.png) and **set y to** ![set y to (0)](../../assets/scratch/icon-block-set-y.png) blocks.
2. Click the **green flag** ![Green flag](../../assets/scratch/icon-green-flag.png) and hold an arrow key. With the right numbers, the cat leaves one side and comes back on the other, and never has to stop.

Stuck? Open the Code Hint. It moves the cat `10` steps at a time. Your `5` works too; the cat just goes slower.

```scratch
@shot ../../assets/scratch/shots/game-loop-screen-wrap-under-arrows.png
when green flag clicked
go to x: 0 y: 0
forever
    if <key (right arrow) pressed?> then
        change x by 10
    if <(x position) > 220> then
        set x to -220
    if <key (left arrow) pressed?> then
        change x by -10
    if <(x position) < -220> then
        set x to 220
    if <key (up arrow) pressed?> then
        change y by 10
    if <(y position) > 160> then
        set y to -160
    if <key (down arrow) pressed?> then
        change y by -10
    if <(y position) < -160> then
        set y to 160
```

- [ ] If you did 4A: tapping into any wall makes the cat jump back
- [ ] If you did 4B: walking off any edge brings the cat back on the opposite side

## Troubleshooting

| Problem | Fix |
| --- | --- |
| Nothing moves | Click the green flag ![Green flag](../../assets/scratch/icon-green-flag.png) first. The loop only starts from the flag, and the script glows yellow while it runs. Still nothing? Click once on the stage so the arrow keys go to Scratch, not to a number box or the title box. |
| The cat moves by itself without a key | A **change** block is outside an **if** ![if < > then](../../assets/scratch/icon-block-if-then.png), straight in the forever loop. Drag it inside its if. |
| One arrow goes the wrong way | Check the number: right and up are positive, left and down are negative. |
| The cat goes through the edge | Check **>** for 220 / 160 and **<** for −220 / −160, and that the ifs are inside **forever** ![forever](../../assets/scratch/icon-block-forever.png). |
| The cat is too fast or slow | Change the 5s to 3 (slower) or 8 (faster). Keep all four the same. |

## Video chapters

```
0:00 Recap of Lesson 0
0:38 Zoom, pan and deleting blocks
1:21 Green flag: go to the middle
1:49 Forever loop and if-then
2:37 Left and right arrow keys
3:19 Up and down arrow keys
4:54 WASD keys
5:46 Stop at the left and right edges
9:14 Stop at the top and bottom
11:46 Wrap around the screen
12:49 Bounce at the edge
```
