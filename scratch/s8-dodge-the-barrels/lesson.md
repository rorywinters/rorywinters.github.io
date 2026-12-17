---
title: Dodge the Barrels
program: Scratch
demolink: ../demos/barrel-run/
foldintro: yes
blurb: Draw a car seen from behind and steer it with the arrow keys, then spawn orange barrels in three lanes that spread apart as they come toward you. Hit one and the game stops. About 40 minutes.
---
Now the road needs a driver and something to dodge. You draw a car from behind, steer it left and right, and send barrels down three lanes. The lanes start together at the horizon and spread apart as they come closer, just like the edges of the road. These steps are for Scratch 3 at [scratch.mit.edu](https://scratch.mit.edu).

**The Scratch series:** [0 Meet Scratch](../s1-meet-scratch/) · [1 Smooth moves](../s2-forever-and-if/) · [2 Walk animation](../s3-walk-animation/) · [3 Draw a shaded box](../s4-shaded-box/) · [4 Far away looks small](../s5-far-looks-small/) · [5 Who's in front?](../s6-who-is-in-front/) · [6 The road comes to you](../s7-road-comes-to-you/) · 7 Dodge the barrels (this lesson) · [8 Score and speed](../s9-score-and-speed/) · [9 Title screen and game over](../s10-title-and-game-over/)

### About this lesson

- **Learning objective:** We are learning to place clones in lanes with perspective and detect when they hit the player.
- **Prior knowledge:** [The Road Comes to You](../s7-road-comes-to-you/) (clones, the perspective formula)
- **File you need:** your **barrel-run.sb3** (in your **Downloads** folder) from Lesson 6
- **Time:** about 40 minutes

### Success criteria

- I can draw a car from behind and steer it, kept on the road.
- I can make a "for this sprite only" variable that gives each clone its own lane.
- I can make barrels spread into lanes as they come toward me.
- I can stop the game when a barrel touches the car.

### Key vocabulary

| Word | Meaning |
| --- | --- |
| **Variable** | A named box that holds a number, like lane. |
| **For this sprite only** | Each clone gets its own copy of the variable, so every barrel keeps its own lane. |
| **Lane** | One of three paths down the road: −1 left, 0 middle, 1 right. |
| **Collision** | Two objects touching. Games check for it every frame. |
| **pick random** | Gives a different number each time, between the two you type. |

### Colour key

| Colour | Meaning |
| --- | --- |
| Green | Safe to change. No real effect on speed. |
| Amber | Raises the load a little. Fine at the values given. |
| Red | Use with caution. Big effect on speed or memory. |

The barrel spawner's **wait** ![wait (1) seconds](../../assets/scratch/icon-block-wait.png) (Part 3) is red, the same as the stripes: don't go below 0.5 seconds.

### Where things are

Same places as before. **Make a Variable** ![Make a Variable](../../assets/scratch/icon-block-make-a-variable.png) is at the top of **Variables** ![Variables](../../assets/scratch/icon-cat-variables.png) (dark orange). **touching (mouse-pointer)?** is at the top of **Sensing** ![Sensing](../../assets/scratch/icon-cat-sensing.png).

```brief
Part 1 · The car
1A · Draw | Paint · name Car | Body #D93636 80×40 · window #BDE7F7 · 2 black wheels
1B · Steer | flag → go to x 0 y −140 → forever | ← → change x by ±10 · keep x between −150 and 150
Part 2 · The barrel
2 · Draw | Paint · name Barrel | Orange circle #F28C28 about 30 · white stripe across
Part 3 · Lanes
3A · Variable | Make a Variable lane · For this sprite only
3B · Spawner | flag → hide → forever | create clone of myself · wait (pick random 1 to 2) (red)
3C · Clone | set lane to (pick random −1 to 1) · go to x 0 y 60 · show | repeat until y < −170: change y by ((y − 70) ÷ 15) · size (70 − y) · set x to (lane × (70 − y) × 0.6)
Part 4 · Crash
4 · Hit | inside the clone loop: if touching Car? | stop all
Extra · Finished early? (optional)
Crash sound | Sounds tab → Choose a Sound → Crash Cymbal · play sound until done before stop all
```

## Part 1 · The car

### 1A · Draw it from behind

Set the three sliders in Scratch's colour box to the numbers in the table. The little square shows the colour to aim for.

| Rectangle | Color | Saturation | Brightness | Looks like | Size and place |
| --- | --- | --- | --- | --- | --- |
| Body | `0` | `75` | `85` | **#D93636** | about 80 wide × 40 tall, in the middle |
| Back window | `55` | `23` | `97` | **#BDE7F7** | about 50 × 15, on top of the body |
| Wheels (2) | `0` | `0` | `13` | **#222222** | about 15 × 15, at the bottom corners, sticking out a little below the body |

1. Choose **File → Load from your computer** ![File menu](../../assets/scratch/icon-menu-file.png) and open **barrel-run.sb3** from your **Downloads** folder. Then click the project title box at the top of Scratch and change the name to `barrel-run-2` (click the grey box to copy it, then press **Ctrl+V** in the title box).
2. **Choose a Sprite → Paint** ![Paint](../../assets/scratch/icon-sprite-menu-paint.png). Name the sprite `Car`.
   ![Paint button | The cat button under the stage with its column of buttons open and the mouse on Paint, the paintbrush, second up from the cat](../../assets/scratch/shots/choose-sprite-menu-paint.png)
3. Click the **Rectangle** ![Rectangle](../../assets/scratch/icon-paint-tool-rectangle.png) tool and set **Outline** ![Outline colour](../../assets/scratch/icon-paint-outline-colour.png) to none.
   ![No outline | The Outline pop-up with the red-line swatch picked at the bottom left: no outline](../../assets/scratch/shots/outline-none.png)
4. Draw the parts in the same order as the table: **body**, **back window**, then the **two wheels**. Each new rectangle goes on top of the last one. Before each colour change, click an empty spot on the canvas with **Select** ![Select tool](../../assets/scratch/icon-paint-tool-select.png).
   @hint ![Finished car | The finished car from behind: a red body, a light-blue back window near the top, and two black wheels at the bottom corners, sticking out a little below the body](../../assets/scratch/shots/car-from-behind-finished.png)
5. Select everything and drag it onto the canvas centre mark.

### 1B · Steer

| Car's script | Blocks |
| --- | --- |
| Start | **when green flag clicked** ![when green flag clicked](../../assets/scratch/icon-block-when-flag-clicked.png) → **go to x:** `0` **y:** `-140` → **go to [front] layer** ![go to (front) layer](../../assets/scratch/icon-block-go-to-layer.png) → **forever** ![forever](../../assets/scratch/icon-block-forever.png) |
| In the loop | right arrow if: **change x by** ![change x by (10)](../../assets/scratch/icon-block-change-x.png) `10` (already there) · left arrow if: **change x by** ![change x by (10)](../../assets/scratch/icon-block-change-x.png) `-10` |
| Keep on the road | **if x position > 150 → set x to** `150` · **if x position < -150 → set x to** `-150` |

```scratch
@shot ../../assets/scratch/shots/car-steer-script.png
when green flag clicked
go to x: 0 y: -140
go to [front] layer
forever
    if <key (right arrow) pressed?> then
        change x by (10)
    if <key (left arrow) pressed?> then
        change x by (-10)
    if <(x position) > (150)> then
        set x to (150)
    if <(x position) < (-150)> then
        set x to (-150)
```

1. Click **Car** and the **Code** ![Code tab](../../assets/scratch/icon-tab-code.png) tab. Build the car's script. The ifs are the same as [Lesson 1](../s2-forever-and-if/#part2).
2. Click the green flag. The car sits at the bottom of the road, and the arrows steer it while the stripes rush past.

- [ ] The car steers left and right and stops at the road edges

## Part 2 · The barrel

| Shape | Color | Saturation | Brightness | Looks like |
| --- | --- | --- | --- | --- |
| Circle, about 30 across | `8` | `83` | `95` | **#F28C28** |
| Thin rectangle across its middle | `0` | `0` | `100` | **#FFFFFF** |

1. **Choose a Sprite → Paint** ![Paint](../../assets/scratch/icon-sprite-menu-paint.png). Name it `Barrel`.
   ![Paint button | The cat button under the stage with its column of buttons open and the mouse on Paint, the paintbrush, second up from the cat](../../assets/scratch/shots/choose-sprite-menu-paint.png)
2. Click the **Circle** ![Circle](../../assets/scratch/icon-paint-tool-circle.png) tool. Set **Fill** ![Fill colour](../../assets/scratch/icon-paint-fill-colour.png) to the orange numbers and **Outline** ![Outline colour](../../assets/scratch/icon-paint-outline-colour.png) to none. Hold **Shift** and drag to draw a circle about 30 across.
3. Click an empty spot on the canvas with **Select** ![Select tool](../../assets/scratch/icon-paint-tool-select.png), then set **Fill** ![Fill colour](../../assets/scratch/icon-paint-fill-colour.png) to the white numbers. With the **Rectangle** ![Rectangle](../../assets/scratch/icon-paint-tool-rectangle.png) tool, draw a thin stripe across the middle, about 30 wide and 6 tall.
   @hint ![Finished barrel | The finished barrel: an orange circle with a white stripe straight across the middle, edge to edge](../../assets/scratch/shots/barrel-finished.png)
4. Select both and drag them onto the centre mark.

- [ ] A sprite called **Barrel**: an orange circle with a white stripe

## Part 3 · Lanes

### 3A · A lane for each barrel

1. Click **Barrel**, then **Variables** ![Variables](../../assets/scratch/icon-cat-variables.png). Click **Make a Variable** ![Make a Variable](../../assets/scratch/icon-block-make-a-variable.png).
2. Name it `lane`, choose **For this sprite only** and click **OK**.
3. Untick the box beside **lane** in the palette so it doesn't show on the stage.

### 3B · Spawner

| Barrel's script | Blocks |
| --- | --- |
| Spawner | **when green flag clicked** ![when green flag clicked](../../assets/scratch/icon-block-when-flag-clicked.png) → **hide** ![hide](../../assets/scratch/icon-block-hide.png) → **forever** ![forever](../../assets/scratch/icon-block-forever.png) → **create clone of (myself)** ![create clone of (myself)](../../assets/scratch/icon-block-create-clone.png) → **wait ( pick random (`1`) to (`2`) ) seconds** ![wait (1) seconds](../../assets/scratch/icon-block-wait.png) |

```scratch
@shot ../../assets/scratch/shots/barrel-spawner-script.png
when green flag clicked
hide
forever
    create clone of (myself)
    wait (pick random (1) to (2)) seconds
```

### 3C · Each barrel's trip

| Barrel's clone script | Blocks |
| --- | --- |
| Start | **when I start as a clone** ![when I start as a clone](../../assets/scratch/icon-block-when-start-as-clone.png) → **set [lane] to ( pick random (`-1`) to (`1`) )** ![set (my variable) to (0)](../../assets/scratch/icon-block-set-variable.png) → **go to x:** `0` **y:** `60` → **show** ![show](../../assets/scratch/icon-block-show.png) |
| Loop | **repeat until < (y position) < (`-170`) >** ![repeat until < >](../../assets/scratch/icon-block-repeat-until.png) |
| Inside | **change y by ( ( (y position) − (`70`) ) / (`15`) )** ![change y by (10)](../../assets/scratch/icon-block-change-y.png) → **set size to ( (`70`) − (y position) ) %** ![set size to (100) %](../../assets/scratch/icon-block-set-size.png) → **set x to ( ( (lane) × ( (`70`) − (y position) ) ) × (`0.6`) )** |
| End | **delete this clone** ![delete this clone](../../assets/scratch/icon-block-delete-this-clone.png) |

1. Build the clone script. It's the stripe's script from [Lesson 6](../s7-road-comes-to-you/#part4) with two more blocks: **set lane** at the start and **set x** in the loop. You can drag the stripe's clone script onto **Barrel** to copy it, then add them. Change the `12` in **change y by** to `15`, so the barrels come a little slower than the stripes.
2. Click the green flag. Barrels appear at the horizon and slide down the left, middle or right lane, spreading apart as they come.
   @hint ![Barrels running | The game while it runs: the red car at the bottom of the road, a big orange barrel in the right lane and a tiny one far away in the left lane. The posts on the right are Lesson 6's Extra](../../assets/scratch/shots/barrels-in-lanes-running.png)

```scratch
@shot ../../assets/scratch/shots/barrel-clone-script-lanes.png
when I start as a clone
set [lane] to (pick random (-1) to (1))
go to x: 0 y: 60
show
repeat until <(y position) < (-170)>
    change y by (((y position) - (70)) / (15))
    set size to ((70) - (y position)) %
    set x to (((lane) * ((70) - (y position))) * (0.6))
```

The loop's bottom edge and **delete this clone** ![delete this clone](../../assets/scratch/icon-block-delete-this-clone.png) come right after these blocks, the same as on the stripe.

Lane × (70 − y) is close to 0 far away, so every barrel starts near the vanishing point, and it grows as the barrel gets close. At the bottom, the left lane is near x −144 and the right lane near x 144.

- [ ] Barrels come down three lanes and spread apart toward the bottom

## Part 4 · Crash

| Add inside the barrel's **repeat until** ![repeat until < >](../../assets/scratch/icon-block-repeat-until.png), at the bottom | Blocks |
| --- | --- |
| Hit | **if < touching (Car)? > then** ![if < > then](../../assets/scratch/icon-block-if-then.png) → **stop [all]** ![stop (all)](../../assets/scratch/icon-block-stop.png) |

```scratch
if <touching (Car)?> then
    stop [all]
```

1. Add the if from the table. Change **mouse-pointer** to **Car**.
2. Click the green flag and steer into a barrel. Everything freezes. Click the green flag to play again.
3. Save it: click the project title box at the top of Scratch and change the name to `barrel-run-2`. (Click the grey box to copy the name, then click in the title box and press **Ctrl+V**.) Then choose **File → Save to your computer** ![File menu](../../assets/scratch/icon-menu-file.png). Your file **barrel-run-2.sb3** goes to your **Downloads** folder. The grey box only copies the name. It doesn't download anything.

- [ ] Hitting a barrel stops the game, and missing it lets it pass
- [ ] **barrel-run-2.sb3** is saved

## Extra · Finished early?

Optional. A crash sound:

1. On **Barrel**, open the **Sounds** ![Sounds tab](../../assets/scratch/icon-tab-sounds.png) tab.
2. Click **Choose a Sound** ![Choose a Sound](../../assets/scratch/icon-choose-sound.png), search `crash` and pick **Crash Cymbal**.
3. Go back to the **Code** ![Code tab](../../assets/scratch/icon-tab-code.png) tab. In the crash if, put **play sound (Crash Cymbal) until done** ![play sound (Meow) until done](../../assets/scratch/icon-block-play-sound-until-done.png) above **stop all** ![stop (all)](../../assets/scratch/icon-block-stop.png).

```scratch
@shot ../../assets/scratch/shots/barrel-crash-if-with-sound.png
if <touching (Car)?> then
    play sound (Crash Cymbal) until done
    stop [all]
```

## Troubleshooting

| Problem | Fix |
| --- | --- |
| All barrels come down the middle | **lane** was made **For all sprites**. Delete it and make it again **For this sprite only**. |
| Barrels jump to the side at the start | **set x** must use **70 − y**, which is near 0 at the horizon. |
| The game stops as soon as it starts | A barrel starts touching the car. Check the car is at y −140 and barrels start at y 60. |
| The car hides behind barrels | Add **go to [front] layer** ![go to (front) layer](../../assets/scratch/icon-block-go-to-layer.png) under the car's green flag. |
| Barrels miss the car in the side lanes | Change **0.6** a little (0.5 or 0.7) until the lanes line up with where the car can steer. |
