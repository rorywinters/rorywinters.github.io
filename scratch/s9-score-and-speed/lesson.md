---
title: Score and Speed
program: Scratch
demolink: ../demos/barrel-run/
foldintro: yes
blurb: Add a Score that goes up for every barrel you dodge and a Speed that slowly climbs, so the road, stripes and barrels all get faster the longer you survive. About 30 minutes.
---
A game needs a goal and a challenge that grows. You add a **Score** for every barrel you get past, and a **Speed** that creeps up every second, so the whole road rushes faster the longer you last. One variable controls the speed of everything, the same way a game designer tunes difficulty in Unreal or Godot. These steps are for Scratch 3 at [scratch.mit.edu](https://scratch.mit.edu).

**The Scratch series:** [0 Meet Scratch](../s1-meet-scratch/) · [1 Smooth moves](../s2-forever-and-if/) · [2 Walk animation](../s3-walk-animation/) · [3 Draw a shaded box](../s4-shaded-box/) · [4 Far away looks small](../s5-far-looks-small/) · [5 Who's in front?](../s6-who-is-in-front/) · [6 The road comes to you](../s7-road-comes-to-you/) · [7 Dodge the barrels](../s8-dodge-the-barrels/) · 8 Score and speed (this lesson) · [9 Title screen and game over](../s10-title-and-game-over/)

### About this lesson

- **Learning objective:** We are learning to use shared variables to keep score and raise the difficulty over time.
- **Prior knowledge:** [Dodge the Barrels](../s8-dodge-the-barrels/) (variables, clones in lanes)
- **File you need:** your **barrel-run-2.sb3** (in your **Downloads** folder) from Lesson 7
- **Time:** about 30 minutes

### Success criteria

- I can make Score and Speed variables for all sprites and reset them at the start.
- I can add 1 to Score when a barrel gets past the car.
- I can make Speed go up over time and use it in the stripe and barrel movement.

### Key vocabulary

| Word | Meaning |
| --- | --- |
| **For all sprites** | One shared variable that every sprite and clone can read and change. |
| **Score** | A number that shows how well the player is doing. |
| **Difficulty curve** | How a game gets harder over time. |
| **Multiply** | Times (×). Scratch uses **\*** for multiply. |

### Colour key

| Colour | Meaning |
| --- | --- |
| Green | Safe to change. No real effect on speed. |
| Amber | Raises the load a little. Fine at the values given. |
| Red | Use with caution. Big effect on speed or memory. |

**Change Speed by** ![change (my variable) by (1)](../../assets/scratch/icon-block-change-variable.png) (Part 3) is amber: `0.05` each second is fair; `0.2` gets impossible within a minute.

### Where things are

Same places as before. The stage shows a small box for each variable whose tick box is ticked.

```brief
Part 1 · Two shared variables
1 · Make | Variables → Make a Variable | Score · Speed · both For all sprites · ticked
Part 2 · Score
2A · Reset | Car's flag script top: set Score to 0 · set Speed to 1
2B · Points | Barrel clone, after the loop: change Score by 1 | then delete this clone
Part 3 · Speed up
3A · Timer | Car: new flag script → forever | wait 1 · change Speed by 0.05 (amber)
3B · Use it | Stripe and Barrel: change y by ((old formula) × Speed) | Barrel spawner: wait 1 after hide · wait (pick random 1 to 2) ÷ Speed
Extra · Finished early? (optional)
High score | Make High Score · if Score > High Score → set High Score to Score
```

## Part 1 · Two shared variables

| Variable | Option | On stage |
| --- | --- | --- |
| `Score` | **For all sprites** | ticked (shows) |
| `Speed` | **For all sprites** | ticked for now (untick when you're done testing) |

1. Choose **File → Load from your computer** ![File menu](../../assets/scratch/icon-menu-file.png) and open **barrel-run-2.sb3** from your **Downloads** folder. Then click the project title box at the top of Scratch and change the name to `barrel-run-3` (click the grey box to copy it, then press **Ctrl+V** in the title box).
2. Click **Variables** ![Variables](../../assets/scratch/icon-cat-variables.png), then **Make a Variable** ![Make a Variable](../../assets/scratch/icon-block-make-a-variable.png). Type `Score`, leave **For all sprites** chosen, click **OK**. A **Score** box appears top-left of the stage.
3. Do the same for `Speed`.

- [ ] Score and Speed boxes show on the stage

## Part 2 · Score

### 2A · Reset at the start

| Car's green flag script, right under **when green flag clicked** ![when green flag clicked](../../assets/scratch/icon-block-when-flag-clicked.png) | Blocks |
| --- | --- |
| Reset | **set [Score] to** ![set (my variable) to (0)](../../assets/scratch/icon-block-set-variable.png) `0` → **set [Speed] to** ![set (my variable) to (0)](../../assets/scratch/icon-block-set-variable.png) `1` |

```scratch
@shot ../../assets/scratch/shots/car-reset-score-speed.png
when green flag clicked
set [Score] to (0)
set [Speed] to (1)
```

1. Click **Car**. Snap the two **set** blocks right under its **when green flag clicked** ![when green flag clicked](../../assets/scratch/icon-block-when-flag-clicked.png). Use the dropdowns to pick **Score** and **Speed**.

### 2B · A point for every barrel you dodge

| Barrel's clone script, after the **repeat until** ![repeat until < >](../../assets/scratch/icon-block-repeat-until.png) loop | Blocks |
| --- | --- |
| Point | **change [Score] by** ![change (my variable) by (1)](../../assets/scratch/icon-block-change-variable.png) `1` → then **delete this clone** ![delete this clone](../../assets/scratch/icon-block-delete-this-clone.png) |

```scratch
@shot ../../assets/scratch/shots/barrel-change-score.png
change [Score] by (1)
delete this clone
```

1. Click **Barrel**. Drag **change [Score] by (1)** ![change (my variable) by (1)](../../assets/scratch/icon-block-change-variable.png) between the end of the **repeat until** ![repeat until < >](../../assets/scratch/icon-block-repeat-until.png) loop and **delete this clone** ![delete this clone](../../assets/scratch/icon-block-delete-this-clone.png).
2. Click the green flag and dodge a few barrels. Score goes up each time one reaches the bottom. A barrel that hits you stops the game first, so it never scores.

- [ ] Score starts at 0 and goes up by 1 for each barrel you get past

## Part 3 · Speed up

### 3A · Speed climbs every second

| Car's new script | Blocks |
| --- | --- |
| Timer | **when green flag clicked** ![when green flag clicked](../../assets/scratch/icon-block-when-flag-clicked.png) → **forever** ![forever](../../assets/scratch/icon-block-forever.png) → **wait (`1`) seconds** ![wait (1) seconds](../../assets/scratch/icon-block-wait.png) → **change [Speed] by** ![change (my variable) by (1)](../../assets/scratch/icon-block-change-variable.png) `0.05` |

```scratch
@shot ../../assets/scratch/shots/car-speed-timer.png
when green flag clicked
forever
    wait (1) seconds
    change [Speed] by (0.05)
```

1. On **Car**, build the timer script as a separate script, beside the first one. Click the green flag: **Speed** counts up 1, 1.05, 1.1… But nothing moves faster yet.

### 3B · Use Speed in the movement

| Sprite | Change this block | To this |
| --- | --- | --- |
| Stripe (clone loop) | **change y by ( (y − 70) / 12 )** ![change y by (10)](../../assets/scratch/icon-block-change-y.png) | **change y by ( ( (y position − 70) / 12 ) × (Speed) )** |
| Barrel (clone loop) | **change y by ( (y − 70) / 15 )** ![change y by (10)](../../assets/scratch/icon-block-change-y.png) | **change y by ( ( (y position − 70) / 15 ) × (Speed) )** |
| Barrel (spawner) | **wait ( pick random 1 to 2 )** | **wait ( ( pick random (`1`) to (`2`) ) / (Speed) )** |
| Barrel (spawner) | between **hide** ![hide](../../assets/scratch/icon-block-hide.png) and **forever** ![forever](../../assets/scratch/icon-block-forever.png) | add **wait (`1`) seconds** ![wait (1) seconds](../../assets/scratch/icon-block-wait.png) |

**Stripe**, the changed block:

```scratch
@shot ../../assets/scratch/shots/stripe-change-y-speed.png
change y by ((((y position) - (70)) / (12)) * (Speed))
```

**Barrel**, the changed block:

```scratch
@shot ../../assets/scratch/shots/barrel-change-y-speed.png
change y by ((((y position) - (70)) / (15)) * (Speed))
```

**Barrel**, the spawner:

```scratch
@shot ../../assets/scratch/shots/barrel-spawner-speed.png
when green flag clicked
hide
wait (1) seconds
forever
    create clone of (myself)
    wait ((pick random (1) to (2)) / (Speed)) seconds
```

1. On **Stripe**, drag a **( ) × ( )** ![( ) * ( )](../../assets/scratch/icon-block-multiply.png) (Operators) into an empty spot. Drag the whole old **( ) / ( )** ![( ) / ( )](../../assets/scratch/icon-block-divide.png) out of **change y by** ![change y by (10)](../../assets/scratch/icon-block-change-y.png) into its left side. Drag **Speed** into the right side. Put the new block back into **change y by** ![change y by (10)](../../assets/scratch/icon-block-change-y.png).
2. Do the same on **Barrel**. Keep its `15`.
   - Made roadside posts in [Lesson 6](../s7-road-comes-to-you/)'s Extra? Do the same on **Post** too, so the posts keep up with the stripes.
3. In the barrel spawner, wrap **pick random 1 to 2** ![pick random (1) to (10)](../../assets/scratch/icon-block-pick-random.png) in a **( ) / ( )** ![( ) / ( )](../../assets/scratch/icon-block-divide.png) with **Speed** on the right. As Speed goes up, barrels come more often.
4. Also in the barrel spawner, put **wait (`1`) seconds** ![wait (1) seconds](../../assets/scratch/icon-block-wait.png) between **hide** ![hide](../../assets/scratch/icon-block-hide.png) and **forever** ![forever](../../assets/scratch/icon-block-forever.png). That gives the Car a moment to set Speed to 1 first, so the spawner never divides by 0, and gives the player a second to get ready.
5. Click the green flag and survive as long as you can. After a minute, the road is clearly faster.
   @hint ![Game running | The game while it runs: a Score box at the top left showing 6, an orange barrel in the middle lane, and the red car on the left, staying clear of it](../../assets/scratch/shots/score-and-speed-running.png)
6. Untick **Speed** in the palette so only **Score** shows. Save it: click the project title box at the top of Scratch and change the name to `barrel-run-3`. (Click the grey box to copy the name, then click in the title box and press **Ctrl+V**.) Then choose **File → Save to your computer** ![File menu](../../assets/scratch/icon-menu-file.png). Your file **barrel-run-3.sb3** goes to your **Downloads** folder. The grey box only copies the name. It doesn't download anything.

- [ ] The stripes and barrels get faster the longer you play
- [ ] Only Score shows on the stage, and **barrel-run-3.sb3** is saved

## Extra · Finished early?

Optional. A high score that stays while the project is open:

1. Make a variable called `High Score`. Leave **For all sprites** chosen.
2. On **Barrel**, find the crash if. Just above **stop all** ![stop (all)](../../assets/scratch/icon-block-stop.png), add an **if < > then** ![if < > then](../../assets/scratch/icon-block-if-then.png) with **(Score) > (High Score)** in its slot.
3. Inside the new if, put **set [High Score] to** ![set (my variable) to (0)](../../assets/scratch/icon-block-set-variable.png) and drop **Score** into its space.
4. Don't reset High Score at the green flag, or it goes back to 0 every game.

```scratch
@shot ../../assets/scratch/shots/barrel-high-score.png
if <touching (Car)?> then
    play sound (Crash Cymbal) until done
    if <(Score) > (High Score)> then
        set [High Score] to (Score)
    stop [all]
```

The **play sound** block is from [Lesson 7](../s8-dodge-the-barrels/)'s Extra. No sound in yours? That's fine, it works without it.

## Troubleshooting

| Problem | Fix |
| --- | --- |
| Score doesn't reset | **set Score to 0** ![set (my variable) to (0)](../../assets/scratch/icon-block-set-variable.png) must be under the Car's green flag, not inside the forever loop. |
| Score goes up by a lot at once | **change Score by 1** ![change (my variable) by (1)](../../assets/scratch/icon-block-change-variable.png) is inside the loop. Move it after the loop. |
| Stripes stopped moving | **Speed** is 0. Check **set Speed to 1** ![set (my variable) to (0)](../../assets/scratch/icon-block-set-variable.png) at the start. |
| Barrels stopped, stripes still go | You put Speed only on Stripe. Do the same change on Barrel. |
| Each barrel has its own score | Score was made **For this sprite only**. Delete it and make it **For all sprites**. |
