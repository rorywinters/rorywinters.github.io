---
title: The Road Comes to You
program: Scratch
demo: ../demos/barrel-run/
demothumb: ../demos/barrel-run/thumb.png
demotext: Where this game ends up after Lesson 9: a car, barrels, a score and a road that keeps getting faster. Try it on a laptop or a phone. It is a demo made with plain JavaScript; your version is made in Scratch, starting today.
foldintro: yes
blurb: Start a fake-3D driving game. Paint a road that narrows to the horizon, then use clones to send white stripes rushing toward you, speeding up and growing as they get closer. About 35 minutes.
---
You start the driving game you'll finish in Lesson 9. Old arcade racers didn't move the car forward; they moved the road toward the player. You paint a road that narrows to the horizon, then make white stripes that start tiny far away and grow and speed up as they come at you. These steps are for Scratch 3 at [scratch.mit.edu](https://scratch.mit.edu).

**The Scratch series:** [0 Meet Scratch](../s1-meet-scratch/) · [1 Smooth moves](../s2-forever-and-if/) · [2 Walk animation](../s3-walk-animation/) · [3 Draw a shaded box](../s4-shaded-box/) · [4 Far away looks small](../s5-far-looks-small/) · [5 Who's in front?](../s6-who-is-in-front/) · 6 The road comes to you (this lesson) · [7 Dodge the barrels](../s8-dodge-the-barrels/) · [8 Score and speed](../s9-score-and-speed/) · [9 Title screen and game over](../s10-title-and-game-over/)

### About this lesson

- **Learning objective:** We are learning to use clones and a perspective formula to make a road that moves toward the player.
- **Prior knowledge:** [Who's in Front?](../s6-who-is-in-front/) (y as depth, the size formula, painting backdrops)
- **File you need:** none. You start a new project, which you keep using in Lessons 7 to 9.
- **Time:** about 35 minutes

### Success criteria

- I can paint a road that narrows toward the horizon.
- I can paint a small stripe sprite centred on its canvas.
- I can make the stripe hide itself and create clones over and over.
- I can make each clone move down, speed up and grow, then delete itself at the bottom.

### Key vocabulary

| Word | Meaning |
| --- | --- |
| **Clone** | A copy of a sprite made while the project runs. It runs its own scripts. |
| **Spawn** | Making a new object while the game runs. Unreal and Godot spawn objects the same way. |
| **repeat until** ![repeat until < >](../../assets/scratch/icon-block-repeat-until.png) | A loop that keeps going until its condition becomes true. |
| **Vanishing point** | The spot on the horizon where the edges of the road meet. |

### Colour key

| Colour | Meaning |
| --- | --- |
| Green | Safe to change. No real effect on speed. |
| Amber | Raises the load a little. Fine at the values given. |
| Red | Use with caution. Big effect on speed or memory. |

**Wait** in the clone loop (Part 3) is red: below **0.2** seconds, the clones pile up and the project slows. Scratch stops making clones at 300.

### Where things are

Same places as in [Lesson 3](../s4-shaded-box/) and [Lesson 4](../s5-far-looks-small/). The clone blocks are at the bottom of **Control** ![Control](../../assets/scratch/icon-cat-control.png) (orange).

```brief
Part 1 · New project and the road
1A · Start | Create · Title barrel-run | Delete the cat (right-click → delete → confirm)
1B · Backdrop | Click empty canvas first · sliders: sky 56/42/96 · grass 31/58/69 | Road 0/0/33 rectangle · Reshape top corners together at the middle
Part 2 · Draw one road stripe
2 · Stripe | Paint · name Stripe · zoom in on the grey + | White (0/0/100), no outline · about 10 wide × 30 tall · + in its middle
Part 3 · Spawn clones
3 · Spawner | flag → hide → forever | create clone of myself · wait 0.4 (red)
Part 4 · Rush toward you
4 · Clone | when I start as a clone → go to x 0 y 60 → show | repeat until y < −170: change y by ((y − 70) ÷ 12) · set size to (70 − y) (outside block first, y position last) | delete this clone · save barrel-run.sb3
Extra · Finished early? (optional)
Side posts | Duplicate Stripe → rename Stripe2 to Post · x = (70 − y) × 1.2
```

## Part 1 · New project and the road

### 1A · Start and remove the cat

1. At [scratch.mit.edu](https://scratch.mit.edu), click **Create**. Click the **project title box** at the top (it says **Untitled**) and type `barrel-run`.
2. Delete the cat. This game uses sprites you draw.
   - Right-click the cat's **tile** in the **sprite pane** (below the stage, on the right), not the cat on the stage. Right-clicking the stage only opens your browser's menu (Save image as, Copy image).
   - Choose **delete**. (The purple trash can ![Delete sprite](../../assets/scratch/icon-delete-sprite.png) on the tile's corner does the same.)
   - Scratch asks **Are you sure you want to delete this sprite?** Click the button that says yes.
   ![Delete the cat | Right-click menu on the cat's tile in the sprite pane: duplicate, export, delete, with the purple trash can on the tile's corner](../../assets/scratch/shots/sprite-tile-right-click-menu.png)

### 1B · Paint the road

Set the three sliders in Scratch's colour box to the numbers in the table. The little square shows the colour to aim for.

| Backdrop rectangle | Color | Saturation | Brightness | Looks like | Shape |
| --- | --- | --- | --- | --- | --- |
| Sky | `56` | `42` | `96` | **#8FD3F5** | top third, edge to edge |
| Grass | `31` | `58` | `69` | **#5AB04A** | the rest, edge to edge |
| Road | `0` | `0` | `33` | **#555555** | wide at the bottom, top corners pulled together at the horizon |

1. Click the **Stage** pane, then **Backdrops**. Paint the sky and grass the same way as [Lesson 4](../s5-far-looks-small/#part1).
   - **Before every colour change, click an empty spot on the canvas with Select** ![Select tool](../../assets/scratch/icon-paint-tool-select.png) so nothing is selected. If a shape is still selected, the new colour goes onto that shape. That is how a sky turns green by accident.
   - The colour box covers the tool buttons. Click an empty spot on the canvas to close it, then pick your tool.
   ![Sky blue Fill | The Fill pop-up with Color 56, Saturation 42 and Brightness 96: sky blue](../../assets/scratch/shots/fill-sliders-sky-blue.png)
   ![Sky and grass | The finished backdrop: light-blue sky across the top third, green grass below, going a little past the edges of the stage area](../../assets/scratch/shots/backdrop-sky-and-grass.png)
2. Click an empty spot, set **Fill** ![Fill colour](../../assets/scratch/icon-paint-fill-colour.png) to the road sliders, and draw a dark grey rectangle from the horizon to the bottom, as wide as the whole canvas. The grey covers all the grass for now. Make it edge to edge: in Lesson 7, a car and three lanes of barrels drive on this road.
3. With **Reshape** ![Reshape tool](../../assets/scratch/icon-paint-tool-reshape.png), drag its **top-left** corner right and its **top-right** corner left until they almost meet in the middle of the horizon. The road now narrows into the distance like a real road. **Check:** the point is in the middle of the screen, and the bottom goes from edge to edge.
   @hint ![Road | 1, a grey rectangle edge to edge over the grass. 2, Reshape: drag both top corners to the middle of the horizon. 3, done: wide at the bottom, a point in the middle](../../assets/scratch/shots/road-reshape-steps.png)
   - **Corners hard to grab?** Click **Zoom in** ![Zoom in](../../assets/scratch/icon-paint-zoom-in.png) at the bottom right. (**Shortcut:** hold **Ctrl** and roll the **center mouse wheel** to zoom in and out.)

- [ ] The backdrop shows a grey road shrinking to a point on the horizon

## Part 2 · Draw one road stripe

**What this is for:** a real road has white dashes down the middle. You draw **one small white dash**. In Part 3, Scratch makes lots of copies of it. In Part 4, the copies rush toward you, and it looks like you're driving.

1. Make a new sprite. Hover **Choose a Sprite** ![Choose a Sprite](../../assets/scratch/icon-choose-sprite.png) (under the stage, bottom right) and click **Paint** ![Paint](../../assets/scratch/icon-sprite-menu-paint.png).
   ![Paint button | The cat button under the stage with its column of buttons open and the mouse on Paint, the paintbrush, second up from the cat](../../assets/scratch/shots/choose-sprite-menu-paint.png)
2. In the sprite pane, change the name to `Stripe` and press **Enter**.
3. Find the small grey **+** in the middle of the canvas. Click **Zoom in** ![Zoom in](../../assets/scratch/icon-paint-zoom-in.png) (bottom right) three or four times to make it bigger. (**Shortcut:** hold **Ctrl** and roll the **center mouse wheel** to zoom in and out.)
4. Click the **Rectangle** ![Rectangle](../../assets/scratch/icon-paint-tool-rectangle.png) tool. Set **Fill** ![Fill colour](../../assets/scratch/icon-paint-fill-colour.png) to white: **Saturation** `0`, **Brightness** `100` (**#FFFFFF**). **Color** can be any number, because it makes no difference when Saturation is 0. Set **Outline** ![Outline colour](../../assets/scratch/icon-paint-outline-colour.png) to none.
   ![White Fill | The Fill pop-up set to white: Saturation 0 and Brightness 100, with Outline set to none beside it](../../assets/scratch/shots/fill-sliders-white.png)
   ![No outline | The Outline pop-up with the red-line swatch picked at the bottom left: no outline](../../assets/scratch/shots/outline-none.png)
5. Draw a skinny, upright rectangle over the grey **+**, so the **+** is in its middle. Make it **3 times as tall as it is wide**. You can count the squares on the canvas, for example 6 across and 18 up. White is hard to see here, but a blue box shows you where it is.
   @hint ![Stripe | 1, zoom in on the grey +, the middle of the canvas. 2, draw one white dash, about 10 wide and 30 tall, with the + in its middle. On the right, what it turns into: copies rushing down the road](../../assets/scratch/shots/stripe-draw-steps.png)
   ![Stripe drawn | The dash drawn: a white upright rectangle in a blue box, 6 squares wide and 18 squares tall](../../assets/scratch/shots/stripe-drawn-six-by-eighteen.png)
6. Check its size. The small numbers under its picture on the left say the width and height. Aim for about **10 x 30**. Close is fine. To change it, click **Select** ![Select tool](../../assets/scratch/icon-paint-tool-select.png) and drag one of the blue dots.
7. Optional: make it look like it's lying on the road. Click **Reshape** ![Reshape tool](../../assets/scratch/icon-paint-tool-reshape.png), then click the dash. Drag the **top-left** corner one square right and the **top-right** corner one square left. Now the top is narrower than the bottom.
   ![Narrow top | The dash after Reshape: 4 squares wide at the top, 6 squares wide at the bottom, the same on both sides](../../assets/scratch/shots/stripe-narrow-top.png)

- [ ] A sprite called **Stripe** is in the sprite pane
- [ ] It's one small white dash, about 10 x 30, with the grey **+** in its middle

## Part 3 · Spawn clones

| Stripe's script | Blocks |
| --- | --- |
| Spawner | **when green flag clicked** ![when green flag clicked](../../assets/scratch/icon-block-when-flag-clicked.png) → **hide** ![hide](../../assets/scratch/icon-block-hide.png) → **forever** ![forever](../../assets/scratch/icon-block-forever.png) → **create clone of (myself)** ![create clone of (myself)](../../assets/scratch/icon-block-create-clone.png) → **wait (`0.4`) seconds** ![wait (1) seconds](../../assets/scratch/icon-block-wait.png) |

1. Click **Stripe** and the **Code** ![Code tab](../../assets/scratch/icon-tab-code.png) tab. Build the spawner from the table. **create clone of (myself)** ![create clone of (myself)](../../assets/scratch/icon-block-create-clone.png) is near the bottom of **Control** ![Control](../../assets/scratch/icon-cat-control.png).
2. The original stripe hides itself and just makes copies. Each clone starts hidden too, because it copies the original.
3. Click the green flag. The white stripe disappears from the stage. Nothing else shows yet, because the clones are hidden until Part 4.

```scratch
@shot ../../assets/scratch/shots/stripe-spawner-script.png
when green flag clicked
hide
forever
    create clone of (myself)
    wait (0.4) seconds
```

- [ ] After the green flag, the original stripe is hidden and the stage shows only the road

## Part 4 · Rush toward you

| Stripe's second script | Blocks |
| --- | --- |
| Start | **when I start as a clone** ![when I start as a clone](../../assets/scratch/icon-block-when-start-as-clone.png) → **go to x:** `0` **y:** `60` → **show** ![show](../../assets/scratch/icon-block-show.png) |
| Loop | **repeat until < (y position) < (`-170`) >** ![repeat until < >](../../assets/scratch/icon-block-repeat-until.png) |
| Inside the loop | **change y by ( ( (y position) − (`70`) ) / (`12`) )** ![change y by (10)](../../assets/scratch/icon-block-change-y.png) → **set size to ( (`70`) − (y position) ) %** ![set size to (100) %](../../assets/scratch/icon-block-set-size.png) |
| End | **delete this clone** ![delete this clone](../../assets/scratch/icon-block-delete-this-clone.png) (after the loop) |

1. Drag **when I start as a clone** ![when I start as a clone](../../assets/scratch/icon-block-when-start-as-clone.png) (Control) into an empty spot. Add **go to x: y:** ![go to x: () y: ()](../../assets/scratch/icon-block-go-to-xy.png) (`0`, `60`), **show** ![show](../../assets/scratch/icon-block-show.png), **repeat until** ![repeat until < >](../../assets/scratch/icon-block-repeat-until.png) and, under the loop, **delete this clone** ![delete this clone](../../assets/scratch/icon-block-delete-this-clone.png).
2. Inside the loop, add **change y by** ![change y by (10)](../../assets/scratch/icon-block-change-y.png) and **set size to** ![set size to (100) %](../../assets/scratch/icon-block-set-size.png), still with their plain number in them.
3. Fill the green blocks **from the outside in, and y position last**. If you drop a block on a slot that's already full, it knocks the old block out of the script.
   - **repeat until:** drop **( ) < ( )** ![( ) < (50)](../../assets/scratch/icon-block-less-than.png) in its slot. Type `-170` on the right.
   - **change y by:** drop **( ) / ( )** ![( ) / ( )](../../assets/scratch/icon-block-divide.png) in. Type `12` on its right. Then drop **( ) − ( )** ![( ) − ( )](../../assets/scratch/icon-block-subtract.png) into its **left** space and type `70` on the minus's right.
   - **set size to:** drop **( ) − ( )** ![( ) − ( )](../../assets/scratch/icon-block-subtract.png) in. Type `70` on its **left**.
   - **Last,** drag **y position** ![y position](../../assets/scratch/icon-block-y-position.png) (Motion) into the three empty spaces that are left: the left of **<**, the left of the minus inside change y, and the right of the minus in set size.
   - If a block pops out and lands loose, right-click the code area and choose **Clean up Blocks** to find it, then drag it back.
4. Check your script against the Code Hint below.
5. Click the green flag. Stripes appear at the horizon, tiny, then rush down the road, growing and speeding up, and vanish at the bottom.
   @hint ![Stripes running | The project while it runs: white stripes down the middle of the road, tiny at the horizon and big near the bottom](../../assets/scratch/shots/road-stripes-running.png)
6. Save it: click the project title box at the top of Scratch and change the name to `barrel-run`. (Click the grey box to copy the name, then click in the title box and press **Ctrl+V**.) Then choose **File → Save to your computer** ![File menu](../../assets/scratch/icon-menu-file.png). Your file **barrel-run.sb3** goes to your **Downloads** folder. The grey box only copies the name. It doesn't download anything. You keep adding to this file in Lessons 7 to 9.

```scratch
@shot ../../assets/scratch/shots/stripe-clone-rush-script.png
when I start as a clone
go to x: 0 y: 60
show
repeat until <(y position) < (-170)>
    change y by (((y position) - (70)) / (12))
    set size to ((70) - (y position)) %
delete this clone
```

**Fit the stripes to your road.** Your road may not match the lesson's exactly, so your numbers can be different. Change one number at a time, then click the green flag to see what it did.

| What you see | Number to change |
| --- | --- |
| Stripes start above or below the top of your road | **go to y:** (`60`). Lower it if they start in the sky. |
| Stripes are left or right of the middle | **go to x:** (`0`). A minus number moves them left. |
| Stripes are too big or too small | The `70` in **set size to**. A smaller number makes smaller stripes. |
| Stripes are too fast or too slow | The `12` in **change y by**. A bigger number makes them slower. |
| Stripes vanish too early or too late | The `-170` in **repeat until**. `-180` is the bottom of the stage. |

Leave the `70` in **change y by** alone. It has to be bigger than your **go to y** number, or the stripes won't come down.

For example, these numbers fit a road with a lower top, a little left of the middle:

![Script for a different road | The clone script fitted to a different road: go to x -10 y 40, repeat until y position is less than -140, and set size to 30 minus y position](../../assets/scratch/shots/stripe-clone-fitted-to-road.png)

Why it speeds up: **y − 70** is a small number near the horizon and a big one near you, so each clone moves farther every frame as it comes closer. Size works the same way.

| Clone's y position | Moves per frame | Size |
| --- | --- | --- |
| `60` (horizon) | 0.8 down | 10% |
| `-60` (middle) | 10.8 down | 130% |
| `-170` (bottom) | 20 down | 240% |

- [ ] White stripes appear tiny at the horizon and rush toward you down the middle of the road
- [ ] Stripes get bigger and faster as they come, then disappear
- [ ] Saved as **barrel-run.sb3**

## Extra · Finished early?

Optional. Roadside posts:

1. Right-click **Stripe** → **duplicate**. Scratch names the copy **Stripe2**. Rename it `Post` in the sprite name box.
   ![Duplicate menu | The right-click menu on the stripe's tile in the sprite pane: duplicate, export, delete](../../assets/scratch/shots/stripe-tile-duplicate-menu.png)
2. In Post's clone script, drag **set x to** ![set x to (0)](../../assets/scratch/icon-block-set-x.png) (Motion) inside the loop, under **set size to** ![set size to (100) %](../../assets/scratch/icon-block-set-size.png).
3. Build its inside from the outside in: drop **( ) × ( )** ![( ) * ( )](../../assets/scratch/icon-block-multiply.png) in and type `1.2` on its right. Drop **( ) − ( )** ![( ) − ( )](../../assets/scratch/icon-block-subtract.png) into its left space and type `70` on the minus's left. Last, drag **y position** ![y position](../../assets/scratch/icon-block-y-position.png) into the minus's right.
4. Click the green flag. Posts slide out to the right edge of the road as they come. (A second copy with `-1.2` gives the left side.)
   @hint ![Posts running | The project while it runs: stripes down the middle of the road, and posts along its right side, spreading out as they come closer](../../assets/scratch/shots/road-stripes-and-posts-running.png)

```scratch
when I start as a clone
go to x: 0 y: 60
show
repeat until <(y position) < (-170)>
    change y by (((y position) - (70)) / (12))
    set size to ((70) - (y position)) %
    set x to (((70) - (y position)) * (1.2))
delete this clone
```

**Do the posts start on the road?** Your road is wide at the top, so the posts have to start farther out. Change two numbers in Post's **set x to**:

| Number | What it does | Try |
| --- | --- | --- |
| The `70` | How far out the posts start. A bigger number moves them farther right. | `140` |
| The `1.2` | How much they spread apart as they come. A smaller number keeps them closer to the road. | `0.6` |

For example, this script fits a road with a wide top. Its posts start at x 60, beside the road:

![Wide road script | Post's clone script for a road with a wide top: go to x 0 y 40, repeat until y position is less than -140, change y by y position minus 70 divided by 24, set size to 30 minus y position, set x to 140 minus y position times 0.6](../../assets/scratch/shots/post-clone-script-wide-road-top.png)

Keep the number after the **/** in **change y by** the same in **Stripe** and **Post**, so the stripes and posts move at the same speed.

## Troubleshooting

| Problem | Fix |
| --- | --- |
| Nothing appears | The clone script needs **show** ![show](../../assets/scratch/icon-block-show.png). The original is hidden, so clones start hidden. |
| Stripes go up, not down | The subtraction must be **y position − 70** (y on the left). Also check that the formula with the **/** is in **change y by**, not in **set size to**. To move it, drag it by the **/** sign. |
| Stripes never disappear | Check **repeat until y position < -170** and **delete this clone** ![delete this clone](../../assets/scratch/icon-block-delete-this-clone.png) after the loop. |
| One big stripe sits in the middle | That's the original. Add **hide** ![hide](../../assets/scratch/icon-block-hide.png) at the top of the spawner script. |
| The project gets slow | **wait** ![wait (1) seconds](../../assets/scratch/icon-block-wait.png) is too short. Keep it at 0.4 or more (red setting). |
| Stripes are off the road | The road's vanishing point isn't at x 0. Reshape the road so its top meets the middle. |
