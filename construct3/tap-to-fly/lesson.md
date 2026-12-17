---
title: Tap to Fly
program: Construct 3
foldintro: yes
demo: ../demos/tap-to-fly/
demothumb: ../demos/tap-to-fly/thumb.png
blurb: A one-touch phone game. Gravity pulls the bird down; every tap flaps it up. Pairs of pipes with a gap at a random height slide in from the right. Squeeze through as many as you can. About one class period.
---
A quick game that needs only one finger. The bird uses the **Bullet** ![Bullet icon](../../assets/construct3/icon-bullet.png) behaviour with **Gravity**, so it falls on its own; each tap sends it upward. Every 2 seconds, two pipes are created with a gap between them at a random height and slide to the left. Hit a pipe or the ground and it starts again. These steps are for Construct 3 in the browser ([editor.construct.net](https://editor.construct.net/)).

@figure ../../piskel/lesson-11-bird-pipe/img/bird.gif The bird you bring in. It flaps all the time in the game.

### About this lesson

- **Learning objective:** We are learning to use gravity and a single tap to control a character.
- **Prior knowledge:** [Construct 3 Lesson 20: Space Shooter 4](../tough-rocks/). From [Lesson 18](../falling-rocks/): **Create object** with **random()**, Bullet, Destroy outside layout. From [Lesson 16](../tap-to-move/#part3): **On any touch start** ![Trigger: green arrow](../../assets/construct3/icon-trigger.png).
- **Files you need:** **bird.png** and **pipe.png** from [Piskel Lesson 11: Bird and Pipe](../../piskel/lesson-11-bird-pipe/).
- **Time:** about one class period.

### Success criteria

- I can start a new 640 × 360 project with a sky background and sharp pixels.
- I can make the bird fall with Bullet gravity and flap up on each tap.
- I can create a pair of pipes with a gap at a random height every 2 seconds.
- I can restart when the bird hits a pipe or falls off the bottom.
- I can save my game and test it in a phone-shaped window (and on a real phone from the class link).

### Key vocabulary

| Word | Meaning |
| --- | --- |
| **Gravity (Bullet)** | A Bullet setting that pulls the object down faster and faster, like a thrown ball. |
| **Flap** | Setting the bird's motion straight up on a tap, so gravity has to slow it down again. |
| **One-touch game** | A game you play with just taps, so it suits a phone. |

### Asset library

| Picture | File | What it is | From |
| --- | --- | --- | --- |
| ![Bird](../../piskel/lesson-11-bird-pipe/img/bird.png) | [bird.png](../../piskel/lesson-11-bird-pipe/img/bird.png) | Bird, 2 frames (32 × 16) | [Piskel Lesson 11](../../piskel/lesson-11-bird-pipe/) |
| ![Pipe](../../piskel/lesson-11-bird-pipe/img/pipe.png) | [pipe.png](../../piskel/lesson-11-bird-pipe/img/pipe.png) | Pipe piece (16 × 16) | [Piskel Lesson 11](../../piskel/lesson-11-bird-pipe/) |

### Colour key

| Colour | Meaning |
| --- | --- |
| Green | Safe to change. Only changes how it looks. |
| Amber | Changes how the game plays. Use the value given first, then try your own. |
| Red | Uses part of the free-edition event limit, or breaks the game if it's wrong. |

**Gravity 900**, **flap speed 300** and the **gap of 140** (Parts 2 and 3) are amber: they decide how hard the game is. **X 650** for new pipes (Part 3) is red: a pipe made completely right of the layout is removed by Destroy outside layout at once. The game has **4 events**.

### Where things are

Same places as in [Lesson 17](../space-ship-fires/#part1): **Layout 1** ![Layout icon: a green window](../../assets/construct3/icon-layout.png) and **Event sheet 1** ![Event sheet icon](../../assets/construct3/icon-event-sheet.png) tabs along the top of the middle area, **Properties Bar** on the left, **Project Bar** top-right (project name for Sampling), **Layers Bar** bottom-right, **Preview** ![Preview button](../../assets/construct3/icon-preview.png) on the main toolbar, the **device toolbar** (F12, then Ctrl + Shift + M in the preview window) as in [Lesson 10.5](../play-on-phone/#part2).

![Where the panels are | Where the panels are in Construct 3: Properties Bar on the left, main toolbar and the Layout 1 and Event sheet 1 tabs along the top, the Layout in the middle, the Asset Browser along the bottom, the Project Bar top right and the Layers Bar bottom right](../../assets/construct3/shots/panel-locations.png)

```brief
Part 1 · Start the project
1 · New project | Name Flappy · 640 × 360 · Layout 640 × 360 | Layer 0: Transparent off · 135, 206, 235 · Sampling Nearest
Part 2 · The bird
2A · Bird | From Sheet 2 cols · 16 × 16 · Speed 6 · Loop | 160, 180 · 32 × 32
2B · Gravity | Bullet: Speed 0 · Gravity 900 · Set angle off
2C · Flap | Touch (Use mouse input On) | On any touch start → Bird Set angle of motion 270 · Set speed 300
Part 3 · Pipes
3A · Pipe | Sprite Pipe · pipe.png · 32 × 400 | Bullet Speed 120 · Set angle off · Destroy outside layout · park at -100, -100
3B · Pairs | Global GapY · Every 2 seconds | Set value GapY random(110, 250) · Create Pipe 650, GapY - 270 · angle 180 | Create Pipe 650, GapY + 270 · angle 180 · Add 1 to Score · ScoreText
Part 4 · Crash
4 · Two events | Bird On collision with Pipe | Bird Compare Y > 370 | both: Set value Score 0 · Restart layout
Part 5 · Save and play on a phone
5 · Save | Menu → Project → Save as · Phone test: F12 · Ctrl + Shift + M · sideways | Download a copy → Google Classroom
Extra · Finished early? (optional)
Harder | Pipe Bullet Speed 160 · Every 1.6 seconds
```

## Part 1 · Start the project

| Setting | Value |
| --- | --- |
| New project | Name **Flappy** · Viewport **640 × 360** |
| Layout 1 Size | 640, 360 |
| Layer 0 | Transparent off · Background color **135, 206, 235** |
| Project Sampling | Nearest |

1. Go to [editor.construct.net](https://editor.construct.net/), log in if you can, and click **New project**: Name **Flappy**, Viewport **640** × **360**, **Create**.
2. **Layout 1** ![Layout icon: a green window](../../assets/construct3/icon-layout.png) → **Size 640, 360**. **Layer 0** → Transparent off, Background color **135, 206, 235**. Project name → **Sampling Nearest**. These are the same steps as [Lesson 17, Part 1](../space-ship-fires/#part1).
   ![Sky blue background | Layer 0 Appearance: Transparent unticked and Background color 135, 206, 235 (sky blue)](../../assets/construct3/shots/layer-appearance-transparent-off-sky-blue.png)
   ![Size 640 x 360 | Size opened with its ▼ arrow: Width 640 and Height 360 on their own rows](../../assets/construct3/shots/layout-size-open-640x360.png)

- [ ] A sky-blue 640 × 360 project called Flappy, Sampling Nearest

## Part 2 · The bird

### 2A · Bring in the bird

| Bird | Value |
| --- | --- |
| Import Frames → From Sheet | bird.png · Columns 2 · 16 × 16 · delete frame 0 |
| Animation 1 | Speed 6 · Loop on |
| Position | 160, 180 |
| Size | 32, 32 |

1. Insert a **Sprite** ![Sprite object: a blue space invader](../../assets/construct3/icon-sprite.png) named **Bird**. In the Animations Editor, **Import Frames → From Sheet** → **bird.png**, Columns **2**, 16 × 16, **Add all frames** ![Add all frames button](../../assets/construct3/icon-add-all-frames.png), **Import frames**. Delete the empty frame 0. **Animation 1**: Speed **6**, Loop on. Close the editor.
2. Type **Position 160, 180** and **Size 32, 32**. The bird flaps on the left, halfway up.

### 2B · Gravity

| Bird → Bullet | Value |
| --- | --- |
| Speed | 0 |
| Gravity | 900 |
| Set angle | unticked |

1. **Behaviors** → **Add new behavior** → **Bullet** ![Bullet icon](../../assets/construct3/icon-bullet.png) → **Add**. Close the window.
2. Under **Bullet** ![Bullet icon](../../assets/construct3/icon-bullet.png), type **0** in **Speed** and **900** in **Gravity**, and untick **Set angle**.
3. **Preview** ![Preview button](../../assets/construct3/icon-preview.png). The bird drops off the bottom of the screen, faster and faster.

### 2C · Flap on a tap

| Condition | Actions, in order |
| --- | --- |
| Touch → **On any touch start** ![Trigger: green arrow](../../assets/construct3/icon-trigger.png) | Bird → **Set angle of motion** → 270 |
| | Bird → **Set speed** (Bullet) → 300 |

1. Insert **Touch** ![Touch object: a pointing finger](../../assets/construct3/icon-touch.png) and turn **Use mouse input** on.
2. **Event sheet 1** ![Event sheet icon](../../assets/construct3/icon-event-sheet.png) → **Add event** → **Touch** ![Touch object: a pointing finger](../../assets/construct3/icon-touch.png) → **On any touch start** ![Trigger: green arrow](../../assets/construct3/icon-trigger.png).
3. **Add action** → **Bird** → **Set angle of motion** (Bullet) → **270**. **Add action** → **Bird** → **Set speed** (Bullet group) → **300**.
4. **Preview** ![Preview button](../../assets/construct3/icon-preview.png). Click again and again: each click throws the bird upward, and gravity pulls it back down. Find the rhythm that keeps it in the middle.

> **Pick the right one:** there are two **Set speed** actions for Bird; use the one in the **Bullet** ![Bullet icon](../../assets/construct3/icon-bullet.png) group, as in [Pong, step 6B](../../pong/#part6).

- [ ] Bird behaviors lists **Bullet** ![Bullet icon](../../assets/construct3/icon-bullet.png) with Speed 0, Gravity 900, Set angle unticked
- [ ] In Preview, each click flaps the bird up and it falls in between

## Part 3 · Pipes

### 3A · The pipe

| Pipe | Value |
| --- | --- |
| Picture | pipe.png (Load an image from a file) |
| Size | 32, 400 |
| Bullet | Speed 120 · Set angle unticked |
| Behavior | Destroy outside layout |
| Position | -100, -100 (parked pattern) |

Quick notes: 32 × 400 stretches the 16 × 16 piece 25 times taller; the stripes go straight down, so it still looks right.

1. Insert a **Sprite** ![Sprite object: a blue space invader](../../assets/construct3/icon-sprite.png) named **Pipe** → **Load an image from a file** → **pipe.png**. Close the editor. Type **Size 32, 400**.
2. **Behaviors**: add **Bullet** ![Bullet icon](../../assets/construct3/icon-bullet.png) (Speed **120**, untick **Set angle**) and **Destroy outside layout**.
3. Type **Position -100, -100**. The pipe moves outside the layout as the pattern, as in [Lesson 17, Part 3](../space-ship-fires/#part3).

### 3B · A pair every 2 seconds

| Event sheet 1 | Value |
| --- | --- |
| Global variable **GapY** | Number, 0 |
| Global variable **Score** | Number, 0 |
| Text **ScoreText** | Position 270, 6 · Size 100, 40 · Text `0` · font size 24 · Horizontal alignment Center |

| Condition | Actions, in order |
| --- | --- |
| System → **Every X seconds** → **2** | System → **Set value** → GapY, `random(110, 250)` |
| | System → **Create object** → Pipe, Layer 0, X **650**, Y `GapY - 270` |
| | Pipe → **Set angle of motion** → 180 |
| | System → **Create object** → Pipe, Layer 0, X **650**, Y `GapY + 270` |
| | Pipe → **Set angle of motion** → 180 |
| | System → **Add to** → Score, 1 |
| | ScoreText → **Set text** → `Score` |

Quick notes: GapY is the middle of the gap. Each pipe is 400 tall, so its middle is 270 away: 200 (half the pipe) + 70 (half of the 140 gap). 180° is straight left.

1. On Event sheet 1, add the global variables **GapY** and **Score** (Number, 0). On Layout 1, insert the **ScoreText** Text with the values in the first table.
2. **Add event** → **System** ![System icon: a blue gear](../../assets/construct3/icon-system.png) → **Every X seconds** → **2**.
3. Add the seven actions from the second table, in order.
4. **Preview** ![Preview button](../../assets/construct3/icon-preview.png). Every 2 seconds a top pipe and a bottom pipe slide in from the right with a gap between them, each pair at a different height. The number at the top counts the pairs. Flap through the gaps.

- [ ] Every 2 seconds a pair of pipes slides in with a gap at a random height
- [ ] The score at the top goes up with each pair

## Part 4 · Crash

| Condition | Actions, in order |
| --- | --- |
| Bird → **On collision with another object** → Pipe | 1. System → Set value → Score, 0<br>2. System → Restart layout |
| Bird → **Compare Y** → **>** 370 | 1. System → Set value → Score, 0<br>2. System → Restart layout |

1. **Add event** → **Bird** → **On collision with another object** → **Pipe**. Add **System → Set value → Score, 0** and **System → Restart layout**.
2. **Add event** → **Bird** → **Compare Y** → **>** (Greater than) → **370**, as in [Lesson 1, Part 4](../platformer-outside-assets/#part4). Add the same two actions.
3. **Preview** ![Preview button](../../assets/construct3/icon-preview.png). Hit a pipe, or stop clicking and fall: the game starts again at 0.

- [ ] Hitting a pipe restarts the game
- [ ] Falling below the screen restarts the game

## Part 5 · Save and play on a phone

1. **Menu** ![Menu button](../../assets/construct3/icon-menu-button.png) **→ Project → Save as** → `Flappy yourname`: **Cloud save** if logged in, **Download a copy** as a guest.
2. Test it phone-shaped: **Preview** ![Preview button](../../assets/construct3/icon-preview.png), click the game, press **F12**, then **Ctrl + Shift + M**. Pick a phone in **Dimensions**, click **Rotate** so it's sideways, and press **F5**, as in [Lesson 10.5, Part 2](../play-on-phone/#part2). Click with the grey circle to flap. To play it on a real phone, export it as in [Lesson 10.5, Part 3](../play-on-phone/#part3) when your teacher asks.
3. **To hand in:** **Menu** ![Menu button](../../assets/construct3/icon-menu-button.png) **→ Project → Save as → Download a copy**, upload the .c3p to [Google Classroom](https://classroom.google.com/).

- [ ] The game is saved as Flappy
- [ ] In the phone-shaped preview, clicking with the grey circle flaps the bird
- [ ] The .c3p file is uploaded to Google Classroom

## Extra · Finished early?

Optional. A harder game.

1. Zoom out (Ctrl + mouse wheel), click the pattern pipe at -100, -100 and change its Bullet **Speed** from 120 to **160**. New pipes copy the pattern.
2. On Event sheet 1, double-click **Every 2.0 seconds** and change it to **1.6**.
3. Preview. Pipes come faster and closer together. How far can you get?

## Troubleshooting

| Problem | Fix |
| --- | --- |
| The bird doesn't fall | Bullet **Gravity** is 0. Type **900** (2B). |
| The bird flies off sideways | **Set angle of motion 270** is missing, or Speed isn't 0 at the start (2B, 2C). |
| The bird spins | Bullet **Set angle** is ticked. Untick it (2B). |
| No pipes appear | X is more than 650, so the new pipes are fully off the layout and removed. Use **650** (3B). |
| The pipes sit still | **Set angle of motion 180** is missing after a Create object (3B). |
| The gap is too small to fly through | Check both Y values: `GapY - 270` and `GapY + 270` (3B). |
| The pipes look blurry | Set the project's **Sampling** to **Nearest** (Part 1). |
