---
title: Pong in Construct 3
program: Construct 3
blurb: Draw the sprites in Piskel, build the game in Construct 3, and play it in the browser with the keyboard and mouse.
---
A one-player Pong game: you control the left paddle and the computer controls the right one. The ball bounces off the walls and paddles, speeds up a little with every hit, and the score goes up when someone misses.

### About this lesson

- **Learning objective:** We are learning to build a complete game with movement, collisions, scoring and mouse controls.
- **Prior knowledge:** [Construct 3 Lesson 0: Jump and Fall](../construct3/platformer/) (layouts, behaviours, events) and [Piskel Lesson 0: Three Platforms](../piskel/lesson-00-three-platforms/) (drawing and saving PNGs in Piskel)

### Success criteria

- I can draw and save simple sprites in Piskel.
- I can start a Construct 3 project and set up its layout.
- I can place paddles, a ball, walls and score text.
- I can make the ball move on its own and the paddle move with the arrow keys.
- I can make the computer paddle follow the ball.
- I can make the ball bounce off paddles, speed up and change the score.
- I can drag my paddle with the mouse in Preview.

### Key vocabulary

| Word | Meaning |
| --- | --- |
| **Bullet** | A behaviour that moves an object forward on its own, like the ball. |
| **8 Direction** | A behaviour that moves an object with the arrow keys. |
| **Collision** | When two objects touch. An event can react to it, like bouncing the ball. |
| **Global variable** | A number the whole game remembers, like each player's score. |
| **Text object** | An object that shows words or numbers on screen. |
| **Touch** | An object that reads touches. With **Use mouse input** on, holding the mouse button counts as a touch. |
| **Preview** | Plays the game in a new browser tab so you can test it. |

### Tools and notes

| Tool | What it is for | Link |
| --- | --- | --- |
| **Piskel** | Drawing the paddle and ball sprites | [piskelapp.com](https://www.piskelapp.com/) |
| **Construct 3** | Building the game | [editor.construct.net](https://editor.construct.net/) |

- Both tools run in the browser. Nothing needs installing.
- The finished game uses 7 events and 1 layer. The free version of Construct 3 allows 50 events when you are logged in, so there is plenty of room.
- Time: about two class periods. Parts 1 to 4 in the first, Parts 5 to 7 in the second.
- Click a part to open it. Opening one part closes the others. Tick every checkpoint box before you move on; your ticks are remembered on this computer.

### Where things are

| Thing | Where on the screen |
| --- | --- |
| **Properties Bar** | Left side panel. Shows the settings of whatever you clicked. |
| **Layout 1** ![Layout icon: a green window](../assets/construct3/icon-layout.png) and **Event sheet 1** ![Event sheet icon](../assets/construct3/icon-event-sheet.png) tabs | Along the top of the middle area |
| **Project Bar** (**Object types**) | Top-right panel |
| **Layers Bar** | Bottom-right panel |
| **Menu** ![Menu button](../assets/construct3/icon-menu-button.png), **Save** ![Save button: a disk](../assets/construct3/icon-save.png) and **Preview** ![Preview button: a black play triangle](../assets/construct3/icon-preview.png) | Main toolbar, top left |

![Where the panels are | Where the panels are in Construct 3: Properties Bar on the left, main toolbar and the Layout 1 and Event sheet 1 tabs along the top, the Layout in the middle, the Asset Browser along the bottom, the Project Bar top right and the Layers Bar bottom right](../assets/construct3/shots/panel-locations.png)

```brief
Part 1 · Draw the sprites in Piskel
1A · Paddle | [piskelapp.com](https://www.piskelapp.com/) → Create Sprite | Resize 8 × 32, aspect ratio off | Fill white · Export → PNG: paddle.png
1B · Ball | New sprite, Resize 8 × 8 | Fill white · optional: erase 4 corners | Export → PNG: ball.png
Part 2 · Start the Construct 3 project
2A · New project | [editor.construct.net](https://editor.construct.net/) | Name Pong · Viewport 1280 × 720
2B · Layout size | Layout 1 → Size 1280 × 720
2C · Background | Layer 0: Transparent off | Background color black | Keep Initially visible on
Part 3 · Add the objects
3A · PaddleLeft | Sprite, paddle.png | Position 40, 360 · Size 16 × 96
3B · PaddleRight | New Sprite, paddle.png | Position 1240, 360 · 16 × 96 | Not a copy of PaddleLeft
3C · Ball | Sprite, ball.png | Position 640, 360 · 16 × 16 | Angle 20°
3D · Wall × 2 | Sprite, paddle.png, 1280 × 16 | Top 640, 8 · Bottom 640, 712 | Drag Wall in for the 2nd one
3E · Score text | TextLeft 520, 30 · TextRight 660, 30 | 100 × 60 · text 0 · size 36 | White · align Center
3F · Sharp pixels | Project Pong → Sampling Nearest
Part 4 · Make things move
4A · Ball: Bullet | Speed 400 · Set angle off | Bounce off solids on | Preview: flies off screen
4B · Wall: Solid | Solid on Wall only | Not on the paddles | Preview: bounces off walls
4C · Left paddle | 8 Direction · Max speed 400 | Accel 2000 · Decel 2000 | Up & down · Default controls on
Part 5 · The computer paddle
5A · Right paddle | 8 Direction · Max speed 250 | Up & down · Accel/Decel 2000 | Default controls off
5B · Event 1 | PaddleRight Compare Y | Greater than Ball.Y + 10 | → Simulate control Up
5B · Event 2 | PaddleRight Compare Y | Less than Ball.Y - 10 | → Simulate control Down
Part 6 · Bouncing, speed-up and scoring
6A · Global variables | ScoreLeft, ScoreRight | Number · Initial value 0
6B · Events 3–4 | Ball On collision → paddle | → Bounce off object (paddle) | → Set speed Ball.Bullet.Speed + 25
6C · Event 5 | Ball X < 0 → ScoreRight + 1 | Set text · 640, 360 · speed 400 | Set angle of motion 20
6D · Event 6 | Ball X > 1280 → ScoreLeft + 1 | Set text · 640, 360 · speed 400 | Set angle of motion 160
6E · Try it | Preview · miss on purpose | Score goes up · ball serves again
Part 7 · Drag the paddle with the mouse
7A · Touch object | Insert Touch | Use mouse input on
7B · Event 7 | Touch Is in touch | → PaddleLeft Set Y | clamp(Touch.Y, 64, 656)
7C · Try it and save | Preview · hold the mouse button | Paddle follows, stops at walls | Save your work
```

## Part 1 · Draw the sprites in Piskel

You need two images: a white paddle and a white ball. The walls will reuse the paddle image, so there is no third drawing.

### 1A · Paddle

| Panel | Field | Value |
| --- | --- | --- |
| **Resize** | Width | 8 |
|  | Height | 32 |
|  | Maintain aspect ratio | Off |
| **Save** | Title | paddle |

All other settings stay at their defaults.

1. Go to [piskelapp.com](https://www.piskelapp.com/) and click **Create Sprite**. A blank 32 × 32 grid appears.
2. On the right side, click the **Resize** button ![Piskel Resize button: a square with an arrow](../assets/piskel/icon-resize.png) (the square with arrows). Untick **Maintain aspect ratio**, type **8** for **Width** and **32** for **Height**, then click **Resize**. The grid turns into a tall, thin strip.
3. On the left, click the top colour square and choose **white** (**#FFFFFF**; click the code to copy it).
4. Pick the **Paint bucket** tool and click inside the grid. The whole strip turns white.
5. Click the **Save** button ![Piskel Save button: a floppy disk](../assets/piskel/icon-save.png) on the right and type **paddle** in the **Title** box. The name at the top of the screen changes to paddle.
6. Click the **Export** button on the right, open the **PNG** tab, and click **Download**. A file called **paddle.png** appears in your Downloads folder. If it is called New Piskel.png, rename it **paddle.png**.

### 1B · Ball

| Panel | Field | Value |
| --- | --- | --- |
| **Resize** | Width | 8 |
|  | Height | 8 |
| **Save** | Title | ball |

1. Reload [piskelapp.com](https://www.piskelapp.com/) and click **Create Sprite** again.
2. Click **Resize** ![Piskel Resize button: a square with an arrow](../assets/piskel/icon-resize.png), type **8** and **8**, and click **Resize**. The grid becomes a small square.
3. Choose **white** (**#FFFFFF**) and fill the square with the **Paint bucket**.
4. Optional: pick the **Eraser** and click each of the four corner pixels. The square now looks rounder.
5. Set the **Title** to **ball** in the **Save** panel.
6. **Export → PNG → Download**. Check that **ball.png** is in your Downloads folder.

- [ ] paddle.png is in Downloads and opens as a thin white strip
- [ ] ball.png is in Downloads and opens as a small white square (or rounded square)

## Part 2 · Start the Construct 3 project

The game area is 1280 × 720, landscape, with a black background.

### Paddle and ball files from Part 1

Missing your Piskel pictures, or starting here? Use these copies of the Part 1 paddle and ball. Click a file name to download it. It lands in your **Downloads** folder, ready for Part 3. (They are white, so they are shown on black here.)

| Picture | File | What it is | From |
| --- | --- | --- | --- |
| ![The white paddle on black](img/paddle-preview.png) | [paddle.png](img/paddle.png) | White paddle, 8 × 32 (also used for the walls) | Part 1A |
| ![The white ball on black, corners rounded](img/ball-preview.png) | [ball.png](img/ball.png) | White ball, 8 × 8, rounded corners | Part 1B |

### 2A · New project

| New project | Value |
| --- | --- |
| Name | Pong |
| Viewport size | 1280 × 720 |

1. Go to [editor.construct.net](https://editor.construct.net/). If you have an account, log in first. Logged in, the free version allows 50 events.
2. Click **New project**.
3. Type **Pong** in **Name**, and **1280** and **720** in **Viewport size**. Click **Create**.
4. An empty layout opens with a dotted rectangle on it. The dotted rectangle is what the player will see.

> Already working as a Guest and want to log in? Save first with **Menu** ![Menu button](../assets/construct3/icon-menu-button.png) **→ Project → Save as → Download a copy**, log in, then open the file again with **Menu** ![Menu button](../assets/construct3/icon-menu-button.png) **→ Project → Open**. Nothing is lost.

### 2B · Layout size

| Layout properties | X | Y |
| --- | --- | --- |
| **Size** | 1280 | 720 |

1. In the **Project Bar** on the right, click **Layout 1** ![Layout icon: a green window](../assets/construct3/icon-layout.png) under **Layouts**.
2. In the **Properties Bar** on the left, click the **▶** arrow beside **Size**. It turns to **▼** and opens **Width** and **Height** under it. Type `1280` in **Width** and `720` in **Height**, pressing **Enter** after each. The edge of the layout now lines up with the dotted rectangle.
   ![Where the panels are | Where the panels are: the Properties Bar is the tall panel on the left](../assets/construct3/shots/panel-locations.png)
   ![Layout properties | The Layout properties in the Properties Bar: Name, Event sheet, Size (open it with the ▶ arrow), Unbounded scrolling, Sampling, Projection](../assets/construct3/shots/layout-properties.png)
   ![Size opened | Size opened with its ▼ arrow: Width 1280 and Height 720 on their own rows](../assets/construct3/shots/layout-size-open-width-height.png)

> **Looks small?** The editor shows the layout zoomed out to fit (the zoom percentage is at the bottom of the layout view). Hold **Ctrl** and scroll to zoom. This only changes the view, not the game.

### 2C · Black background

| Layer properties | Value |
| --- | --- |
| Initially visible | On (leave it) |
| Transparent | Off |
| Background color | Black |

1. In the **Layers Bar** (bottom-right panel), click **Layer 0**.
   ![Layers Bar | The Layers Bar (bottom-right panel): Layer 0 with its visible tick box and lock](../assets/construct3/shots/layers-bar-layer0-locked.png)
2. In the **Properties Bar**, untick **Transparent** if it is ticked (leave **Initially visible** ticked, or the whole layer disappears), then click **Background color** and choose **black** (**#000000**; click the code to copy it). The layout turns black.

- [ ] The project is called Pong
- [ ] The layout edge and the dotted rectangle line up
- [ ] The layout is black

## Part 3 · Add the objects

Every object is placed by typing its numbers into the **Properties Bar**, not by dragging. If something gets nudged by accident, press **Ctrl+Z** or type its numbers back in.

| Object | Image | Position X | Position Y | Size W | Size H | Angle |
| --- | --- | --- | --- | --- | --- | --- |
| **PaddleLeft** | paddle.png | 40 | 360 | 16 | 96 | 0° |
| **PaddleRight** | paddle.png | 1240 | 360 | 16 | 96 | 0° |
| **Ball** | ball.png | 640 | 360 | 16 | 16 | 20° |
| **Wall** (top) | paddle.png | 640 | 8 | 1280 | 16 | 0° |
| **Wall** (bottom) | paddle.png | 640 | 712 | 1280 | 16 | 0° |

### 3A · Left paddle

1. On the **Layout 1** tab (middle of the screen), double-click anywhere inside the black area (or right-click it and choose **Insert new object**). The **Create new object** window opens.
2. Click **Sprite**, type **PaddleLeft** in **Name**, and click **Insert**.
3. Click on the layout. The **Animations Editor** opens.
4. In the editor's toolbar, click **Load an image from a file** (the folder icon) and choose **paddle.png**. The bottom bar shows **Size: 8x32** and the frame at the bottom shows the white strip. It is hard to see in the middle because it is white on a light checkerboard.
5. Close the Animations Editor with the **X** in its top-right corner. The small paddle is now on the layout.
6. In the **Properties Bar**, type the **Position** and **Size** from the table. The paddle jumps to the left side and gets taller.

### 3B · Right paddle

1. Repeat 3A with the name **PaddleRight** and **paddle.png**.
2. Type its **Position** and **Size**. It sits on the right side.

> **Pick the right one:** make PaddleRight a **new** Sprite, not a copy of PaddleLeft. A copy is the same object, and in Part 5 the two paddles need different events.

### 3C · Ball

1. Insert a new **Sprite** called **Ball** and load **ball.png**.
2. Type its **Position**, **Size** and **Angle** from the table. The ball sits in the centre. Its angle is the direction it will fly at the start.

### 3D · Walls

1. Insert a new **Sprite** called **Wall** and load **paddle.png**.
2. Type the **top** wall's Position and Size. A thin white line runs across the top.
3. In the **Project Bar**, find **Wall** under **Object types** and drag it onto the layout. A second wall appears.
4. Type the **bottom** wall's Position and Size. Now there is a line across the bottom too.

> **Pick the right one:** both walls must be the **same** object type. In the Project Bar there should be only one Wall. This way one behaviour in Part 4 covers both.

### 3E · Score text

| Object | Position X | Position Y | Size W | Size H | Text | Font size | Color | Horizontal alignment |
| --- | --- | --- | --- | --- | --- | --- | --- | --- |
| **TextLeft** | 520 | 30 | 100 | 60 | 0 | 36 | White | Center |
| **TextRight** | 660 | 30 | 100 | 60 | 0 | 36 | White | Center |

1. Double-click the layout, choose **Text**, name it **TextLeft**, click **Insert**, then click on the layout.
2. Type the Position, Size, **Text** (`0`) and **Font size** (`36`) from the table into the **Properties Bar**.
3. **Colour:** the text starts black, so on the black background you can't see it yet. In the **Properties Bar**, click the **Color** box, type `FFFFFF` (white) in the **HEX** box and click **OK**. A white 0 appears left of centre near the top. Set **Horizontal alignment** to **Center**.
4. Repeat steps 1 to 3 with a new **Text** object called **TextRight**, using its row of the table. A second white 0 appears right of centre.

> **Can't see the 0?** Check the **Color** is white `FFFFFF`, **Text** is `0`, and the box is **100 × 60**. A box smaller than the number hides it.

### 3F · Sharp pixels

| Project properties | Value |
| --- | --- |
| Sampling | Nearest |

1. Zoom in on the ball (hold **Ctrl** and scroll). Its edges look soft and blurry, because the 8-pixel image is stretched to 16.
2. In the **Project Bar** (top-right panel), click the project name **Pong** at the top. The project's settings show in the **Properties Bar** (left side panel). In the **Display** group, **Sampling** starts at **Trilinear**: Click **Trilinear** and choose **Nearest** from the list. It now reads:

![Sampling setting | Construct 3 project properties, Display group: Viewport size 1280 x 720, Viewport fit Auto, Fullscreen mode Letterbox scale, Orientations Landscape, and Sampling set to Trilinear](../../assets/construct3/project-display-sampling.png)

![Sampling Nearest | Construct 3 project properties, Display group, with Sampling now set to Nearest](../../assets/construct3/project-display-sampling-nearest.png)

3. The ball's edges turn sharp and blocky, like the drawing in Piskel.

- [ ] Two paddles, one on each side, the same height
- [ ] A ball in the centre
- [ ] A white wall along the top and the bottom, and only one Wall in the Project Bar
- [ ] Two white 0s near the top
- [ ] The ball's edges look sharp when zoomed in

## Part 4 · Make things move

Behaviours are ready-made movement. You add one to an object, set a few values, and press **Preview** ![Preview button: a black play triangle](../assets/construct3/icon-preview.png) to watch it work.

**How to add a behaviour (used in every step below):** click the object on the layout, find **Behaviors** in the **Properties Bar**, and click the **Behaviors** link. In the window that opens, click **Add new behavior**, pick the behaviour, and click **Add**. Close the window. The behaviour's settings now show in the Properties Bar.

### 4A · Ball: Bullet

| Bullet | Value |
| --- | --- |
| Speed | 400 |
| Acceleration | 0 |
| Gravity | 0 |
| Bounce off solids | On |
| Set angle | Off |

1. Add the **Bullet** ![Bullet behaviour icon: an orange bullet](../assets/construct3/icon-bullet.png) behaviour to **Ball** (it is under **Movements**).
2. Type the values from the table.
3. Click **Preview** ![Preview button: a black play triangle](../assets/construct3/icon-preview.png) (the play button at the top). (Shortcut: F5)
4. The ball flies down and to the right, straight through the bottom wall and off the screen. Nothing stops it yet. Close the preview tab.

### 4B · Walls: Solid

1. Click either wall and add the **Solid** behaviour (it is under **Attributes**). Both walls get it, because they are the same object.
2. Click **Preview** ![Preview button: a black play triangle](../assets/construct3/icon-preview.png) again. The ball now bounces off the top and bottom walls. It still goes straight through the paddles. That gets fixed in Part 6.

> **Pick the right one:** do **not** give the paddles Solid. In Part 6 an event makes the ball bounce off them and speed up at the same time.

### 4C · Left paddle: 8 Direction

| 8 Direction | Value |
| --- | --- |
| Max speed | 400 |
| Acceleration | 2000 |
| Deceleration | 2000 |
| Directions | Up & down |
| Set angle | Off |
| Default controls | On |

1. Add the **8 Direction** ![8 Direction behaviour icon: an orange dot with arrows all around](../assets/construct3/icon-8-direction.png) behaviour to **PaddleLeft** (under **Movements**) and type the values from the table.
2. Click **Preview** ![Preview button: a black play triangle](../assets/construct3/icon-preview.png). The **Up** and **Down** arrow keys move the left paddle. It stops at the walls, because the walls are Solid.

> **Pick the right one:** if the paddle also slides left and right, **Directions** is still on **8 directions**. Change it to **Up & down**.

- [ ] In Preview the ball moves on its own and bounces off the top and bottom walls
- [ ] The ball passes through the paddles (this is expected for now)
- [ ] The arrow keys move the left paddle up and down only, and it stops at the walls

## Part 5 · The computer paddle

The right paddle chases the ball, but its top speed is lower than the ball's, so it can be beaten.

### 5A · Right paddle: 8 Direction

| 8 Direction | Value |
| --- | --- |
| Max speed | 250 |
| Acceleration | 2000 |
| Deceleration | 2000 |
| Directions | Up & down |
| Set angle | Off |
| Default controls | **Off** |

1. Add **8 Direction** ![8 Direction behaviour icon: an orange dot with arrows all around](../assets/construct3/icon-8-direction.png) to **PaddleRight** and type the values from the table.

> **What changed:** nothing moves yet in Preview. Check that **8 Direction** is listed under **PaddleRight → Behaviors** in the Properties Bar. **Default controls** is off so the arrow keys don't move this paddle. The events in 5B do.

### 5B · Events: follow the ball

@figure+ ../assets/construct3/shots/pong-events-1-2.png Events 1 and 2 when they're finished: **PaddleRight Y > Ball.Y + 10** → Simulate pressing **Up**, and **Y < Ball.Y - 10** → pressing **Down**.

In words: if the paddle is below the ball, move up. If it is above the ball, move down. The 10 gives it a small dead zone so it doesn't shake.

Each event is one row with two halves: the **condition** on the left says *when*, and the **action** on the right says *what happens*.

1. Click the **Event sheet 1** ![Event sheet icon](../assets/construct3/icon-event-sheet.png) tab, along the top of the middle area (beside **Layout 1** ![Layout icon: a green window](../assets/construct3/icon-layout.png)).
2. Click the faint grey **Add event** text at the bottom-left of the event sheet. The **Add condition** window opens. Double-click **PaddleRight**. The paddles and the ball show their own white pictures here, so on the white window they look like a blank space above the name. Then double-click **Compare Y** (in the **Size & Position** group).
   @hint ![Pick PaddleRight | Add condition: double-click PaddleRight (it looks blank, its picture is white)](../assets/construct3/shots/pong-pick-paddleright.png) > ![Size & Position: double-click Compare Y](../assets/construct3/shots/size-position-pick-compare-y.png)
3. Set **Comparison** to **Greater than**, type `Ball.Y + 10` in **Y co-ordinate**, and click **Done**. The condition appears on the left of the event.
4. On the same event row, find the faint grey **Add action** text in the middle of the row. It looks greyed out, but it works. (Not **Add event** underneath.) Click it. Double-click **PaddleRight**; the window title should say **Add 'PaddleRight' action**. Double-click **Simulate control** in the **8Direction** group. Choose **Up** and click **Done**. The action appears on the right.
   ![Event 1 finished | Event 1 finished: PaddleRight Y > Ball.Y + 10 on the left, Simulate 8Direction pressing Up on the right](../assets/construct3/shots/pong-event1.png)
5. Add **event 2** as a new row: click **Add event** at the bottom of the sheet, below event 1. (Not the grey **Add action** under event 1's action, which would add a second action to event 1, and not **Add...**.) Then do it the same way, with **Less than**, `Ball.Y - 10` and **Down**.
   ![Compare Y | Parameters for PaddleRight: Compare Y, for event 2: Comparison set to Less than and Y co-ordinate Ball.Y - 10, with Ball in green and .Y - 10 in purple](../assets/construct3/shots/pong-compare-y-event2-less-than.png)
6. Click **Preview** ![Preview button: a black play triangle](../assets/construct3/icon-preview.png). The right paddle now follows the ball up and down.

> **Events remaining box:** after your first event, a blue box may appear saying how many events you have left. It has no close button. **Do not click Purchase a plan.** Click the **Add event** link on the event sheet and the box goes away. You can keep working as normal.
>
> ![The events remaining box, with only a Purchase a plan link and no close button](shots/remaining.png)

> **Pick the right one:** if the window title says **Add 'PaddleRight' condition**, you are in the conditions list. Simulate control is an action: click **Cancel** and use the grey **Add action** instead. Use **Simulate control** from the **8Direction** group, not **Set Y**, which teleports the paddle so it can't be beaten. In the Y field, type `Ball.Y` with a capital B and a dot, and no space.

- [ ] The event sheet shows events 1 and 2, each with a condition on the left and an action on the right
- [ ] In Preview the right paddle follows the ball, a little slower than the ball moves
- [ ] The arrow keys still move only the left paddle

## Part 6 · Bouncing, speed-up and scoring

The ball bounces off each paddle and gets a little faster every hit. When it leaves the screen, the other side scores and the ball is served again from the centre.

### 6A · Global variables

| Global variable | Type | Initial value |
| --- | --- | --- |
| **ScoreLeft** | Number | 0 |
| **ScoreRight** | Number | 0 |

1. Right-click an empty part of the event sheet and choose **Add global variable**.
2. Type **ScoreLeft**, keep **Type** on **Number** and **Initial value** on **0**, and click **OK**. A line **Global number ScoreLeft = 0** appears at the top of the sheet.
3. Add **ScoreRight** the same way.

### 6B · Bounce and speed up

@figure+ ../assets/construct3/shots/pong-events-3-4.png Events 3 and 4 when they're finished: each **Ball On collision with** a paddle, then **Bounce off** that paddle and **Set Bullet speed to Ball.Bullet.Speed + 25**.

1. **Add event** → **Ball** → **On collision with another object**. Pick **PaddleLeft** and click **Done**.
2. **Add action** → **Ball** → **Bounce off object** (Bullet group) → **PaddleLeft** → **Done**.
   @hint ![Pick Ball | Add action: double-click Ball (it looks blank, its picture is white)](../assets/construct3/shots/pong-action-pick-ball.png) > ![Bullet group: double-click Bounce off object](../assets/construct3/shots/bullet-actions-pick-bounce-off-object.png)
3. **Add action** again → **Ball** → **Set speed** (Bullet group). Type `Ball.Bullet.Speed + 25` and click **Done**. The event now has two actions.
   @hint ![Pick Ball | Add action: double-click Ball (it looks blank, its picture is white)](../assets/construct3/shots/pong-action-pick-ball.png) > ![Bullet group: double-click Set speed](../assets/construct3/shots/bullet-actions-pick-set-speed.png)
4. Make **event 4** the same way with **PaddleRight**.
5. Click **Preview** ![Preview button: a black play triangle](../assets/construct3/icon-preview.png). The ball bounces off both paddles, and each rally gets faster.

Check your event sheet. Events 3 and 4 both start with **Ball** on the left.

![Events 1 to 4 | Event sheet with events 1 to 4: the computer paddle events and the two Ball collision events](../assets/construct3/shots/pong-event-sheet-events-1-to-4.png)

> **Pick the right one:** there are two Set speed actions. Use the one in the **Bullet** group. **Bounce off object** is also in the Bullet group, under Ball, not under the paddles. Both collision conditions must start with **Ball**. "PaddleRight → On collision with PaddleRight" never happens, so the ball goes straight through.

> **Test tip:** the ball starts out heading right. To check the left paddle first, set the ball's **Angle** to **160°** on the Layout 1 tab, preview, then set it back to **20°**.

### 6C · Event 5: the ball goes off the left edge

@figure+ ../assets/construct3/shots/pong-event5-five-actions.png Event 5 when it's finished: **Ball X < 0** on the left, five actions on the right. Event 6 (6D) is the same with **X > 1280**, **ScoreLeft**, **TextLeft** and angle **160**.

In words: if the ball goes off the left edge, the computer scores. If it goes off the right edge, you score. Either way the ball goes back to the centre at its starting speed.

Each event has **one condition** and **five actions**. Take them one at a time. After each **Done**, look at the event sheet: the new action appears on the right side of the event.

Work on the **Event Sheet 1** tab ![Event sheet icon](../assets/construct3/icon-event-sheet.png) (middle of the screen).

1. Click **Add event** at the bottom of the sheet, below event 4. (Not the grey **Add action**, which would add to event 4.) The **Add condition** window opens.
2. Double-click **Ball**. Double-click **Compare X** (in the **Size & Position** group).
   @hint ![Pick Ball | Add condition: double-click Ball (the small square with a dot)](../assets/construct3/shots/pong-pick-ball.png) > ![Size & Position: double-click Compare X](../assets/construct3/shots/size-position-pick-compare-x.png)
3. Set **Comparison** to **Less than**. In the **X co-ordinate** box type `0`. Click **Done**. Event 5 appears with **Ball X < 0** on the left.
   ![Compare X | Parameters for Ball: Compare X, for event 5: Comparison Less than and X co-ordinate 0](../assets/construct3/shots/pong-compare-x-event5-less-than-0.png)

Action 1 of 5: add 1 to the computer's score.

4. On event 5, click the faint grey **Add action**. Double-click **System** ![System icon: a blue gear](../assets/construct3/icon-system.png).
   @hint ![Pick System | Add action: double-click System (the blue gear)](../assets/construct3/shots/pong-action-pick-system.png) > ![Global & local variables: double-click Add to](../assets/construct3/shots/system-actions-pick-add-to.png)
5. Double-click **Add to** (in the **Global & local variables** group).
6. Set **Variable** to **ScoreRight**. In **Value** type `1`. Click **Done**. Event 5 now reads **Add 1 to ScoreRight**.
   ![Add 1 to ScoreRight | Parameters for System: Add to: Variable ScoreRight, Value 1](../assets/construct3/shots/pong-add-to-scoreright-1.png)
   ![Event 5 so far | Event 5: Ball X < 0 on the left, System Add 1 to ScoreRight on the right](../assets/construct3/shots/pong-event5-add-1-to-scoreright.png)

Action 2 of 5: show the new score.

7. Click the grey **Add action** on event 5 again. Double-click **TextRight**.
   @hint ![Pick TextRight | Add action: double-click TextRight](../assets/construct3/shots/pong-action-pick-textright.png) > ![Text group: double-click Set text](../assets/construct3/shots/text-actions-pick-set-text.png)
8. Double-click **Set text** (in the **Text** group).
9. In the **Text** box type `ScoreRight` (no quote marks, so it shows the number, not the word). Click **Done**. Event 5 now has a second action: **TextRight: Set text to ScoreRight**.
   ![Text ScoreRight | Parameters for TextRight: Set text: Text ScoreRight, in dark blue with no quote marks](../assets/construct3/shots/pong-set-text-scoreright.png)

**Quick test:** click **Preview** ![Preview button: a black play triangle](../assets/construct3/icon-preview.png) and miss the ball on purpose. When it goes off the left edge, the right-hand 0 starts counting up very fast (1, 2, 3...). That's right for now: the ball stays off the screen, so event 5 keeps adding 1. Action 3 brings the ball back, which stops it. Close the preview tab.

- [ ] Missing the ball makes the right-hand number count up

> **Score not working?** If it shows the word **ScoreRight**, double-click the action and take out the quote marks. If it stays at **0**, check the action says **TextRight** (not TextLeft), the variable at the top of the sheet says **Global number ScoreRight**, and **Add 1 to ScoreRight** is the first action, above Set text.

Action 3 of 5: put the ball back in the centre.

10. Grey **Add action** → double-click **Ball** → double-click **Set position** (in the **Size & Position** group).
   @hint ![Pick Ball | Add action: double-click Ball (it looks blank, its picture is white)](../assets/construct3/shots/pong-action-pick-ball.png) > ![Size & Position: double-click Set position](../assets/construct3/shots/sprite-actions-pick-set-position.png)
11. Type `640` in **X** and `360` in **Y**. Click **Done**.
   ![Position 640, 360 | Parameters for Ball: Set position: X 640, Y 360](../assets/construct3/shots/pong-set-position-640-360.png)
   ![Event 5 finished | Event 5 with three actions: System Add 1 to ScoreRight, TextRight Set text to ScoreRight, Ball Set position to (640, 360)](../assets/construct3/shots/pong-event5-three-actions.png)

Action 4 of 5: back to the starting speed.

12. Grey **Add action** → double-click **Ball** → double-click **Set speed** in the **Bullet** ![Bullet behaviour icon: an orange bullet](../assets/construct3/icon-bullet.png) group (not the other Set speed).
   @hint ![Pick Ball | Add action: double-click Ball (it looks blank, its picture is white)](../assets/construct3/shots/pong-action-pick-ball.png) > ![Bullet group: double-click Set speed](../assets/construct3/shots/bullet-actions-pick-set-speed.png)
13. Type `400` and click **Done**.
   ![Event 5, four actions | Event 5 with four actions, the fourth: Ball Set Bullet speed to 400](../assets/construct3/shots/pong-event5-four-actions.png)

Action 5 of 5: serve toward your opponent.

14. Grey **Add action** → double-click **Ball** → double-click **Set angle of motion** in the **Bullet** ![Bullet behaviour icon: an orange bullet](../assets/construct3/icon-bullet.png) group.
   @hint ![Pick Ball | Add action: double-click Ball (it looks blank, its picture is white)](../assets/construct3/shots/pong-action-pick-ball.png) > ![Bullet group: double-click Set angle of motion](../assets/construct3/shots/bullet-actions-pick-set-angle-of-motion.png)
15. Type `20` and click **Done**.
   ![Angle 20 | Parameters for Bullet: Set angle of motion: Angle 20](../assets/construct3/shots/pong-set-angle-of-motion-20.png)
16. Check event 5 against the picture at the top of 6C: one condition on the left, five actions on the right, in the same order.
   ![Event 5, five actions | Event 5 finished: Ball X < 0, then Add 1 to ScoreRight, Set text to ScoreRight, Set position to (640, 360), Set Bullet speed to 400, Set Bullet angle of motion to 20 degrees](../assets/construct3/shots/pong-event5-five-actions.png)

### 6D · Event 6: the ball goes off the right edge

@figure+ ../assets/construct3/shots/pong-event6-five-actions.png Event 6 when it's finished: **Ball X > 1280** on the left, five actions on the right. It's event 5 with **ScoreLeft**, **TextLeft** and angle **160**.

17. Click **Add event** at the bottom of the sheet, below event 5. Double-click **Ball**, then double-click **Compare X** (in the **Size & Position** group).
   @hint ![Pick Ball | Add condition: double-click Ball (the small square with a dot)](../assets/construct3/shots/pong-pick-ball.png) > ![Size & Position: double-click Compare X](../assets/construct3/shots/size-position-pick-compare-x.png)
18. Set **Comparison** to **Greater than**. In the **X co-ordinate** box type `1280`. Click **Done**. Event 6 shows **Ball X > 1280**.
   ![Compare X | Parameters for Ball: Compare X, for event 6: Comparison Greater than and X co-ordinate 1280](../assets/construct3/shots/pong-compare-x-event6-greater-than-1280.png)
   ![Event 6 condition | Event 6 so far: Ball X > 1280 on the left, the grey Add action text on the right](../assets/construct3/shots/pong-event6-condition-only.png)

Action 1 of 5: add 1 to your score.

19. On event 6, click the grey **Add action**. Double-click **System** ![System icon: a blue gear](../assets/construct3/icon-system.png), then double-click **Add to**.
   @hint ![Pick System | Add action: double-click System (the blue gear)](../assets/construct3/shots/pong-action-pick-system.png) > ![Global & local variables: double-click Add to](../assets/construct3/shots/system-actions-pick-add-to.png)
20. Set **Variable** to **ScoreLeft**. In **Value** type `1`. Click **Done**.
   ![Add 1 to ScoreLeft | Parameters for System: Add to: Variable ScoreLeft, Value 1](../assets/construct3/shots/pong-add-to-scoreleft-1.png)
   ![Event 6 so far | Event 6 so far: Ball X > 1280, then System Add 1 to ScoreLeft](../assets/construct3/shots/pong-event6-add-1-to-scoreleft.png)

Action 2 of 5: show the new score.

21. Click the grey **Add action** on event 6 again. Double-click **TextLeft**, then double-click **Set text** (in the **Text** group).
   @hint ![Pick TextLeft | Add action: double-click TextLeft](../assets/construct3/shots/pong-action-pick-textleft.png) > ![Text group: double-click Set text](../assets/construct3/shots/text-actions-pick-set-text.png)
22. In the **Text** box type `ScoreLeft` (no quote marks). Click **Done**. Event 6 now has a second action: **TextLeft: Set text to ScoreLeft**.
   ![Text ScoreLeft | Parameters for TextLeft: Set text: Text ScoreLeft, in dark blue with no quote marks](../assets/construct3/shots/pong-set-text-scoreleft.png)

Action 3 of 5: put the ball back in the centre.

23. Grey **Add action** → double-click **Ball** → double-click **Set position** (in the **Size & Position** group). Type `640` in **X** and `360` in **Y**. Click **Done**.
   @hint ![Pick Ball | Add action: double-click Ball (it looks blank, its picture is white)](../assets/construct3/shots/pong-action-pick-ball.png) > ![Size & Position: double-click Set position](../assets/construct3/shots/sprite-actions-pick-set-position.png)
   ![Position 640, 360 | Parameters for Ball: Set position: X 640, Y 360](../assets/construct3/shots/pong-set-position-640-360.png)
   ![Event 6 finished | Event 6 with three actions: Add 1 to ScoreLeft, Set text to ScoreLeft, Set position to (640, 360)](../assets/construct3/shots/pong-event6-three-actions.png)

Action 4 of 5: back to the starting speed.

24. Grey **Add action** → double-click **Ball** → double-click **Set speed** in the **Bullet** ![Bullet behaviour icon: an orange bullet](../assets/construct3/icon-bullet.png) group. Type `400` and click **Done**.
   @hint ![Pick Ball | Add action: double-click Ball (it looks blank, its picture is white)](../assets/construct3/shots/pong-action-pick-ball.png) > ![Bullet group: double-click Set speed](../assets/construct3/shots/bullet-actions-pick-set-speed.png)

Action 5 of 5: serve toward the computer.

25. Grey **Add action** → double-click **Ball** → double-click **Set angle of motion** in the **Bullet** ![Bullet behaviour icon: an orange bullet](../assets/construct3/icon-bullet.png) group. Type `160` and click **Done**.
   @hint ![Pick Ball | Add action: double-click Ball (it looks blank, its picture is white)](../assets/construct3/shots/pong-action-pick-ball.png) > ![Bullet group: double-click Set angle of motion](../assets/construct3/shots/bullet-actions-pick-set-angle-of-motion.png)
26. Check event 6 against the picture at the top of 6D.

### 6E · Try it

27. Click **Preview** ![Preview button: a black play triangle](../assets/construct3/icon-preview.png). Miss the ball on purpose: the right score goes to 1 and the ball serves again from the centre. Then get one past the computer: the left score goes to 1.

> **Pick the right one:** **Set angle of motion** (Bullet group) changes the direction the ball travels. The plain **Set angle** rotates the picture and the ball keeps going the same way.

- [ ] Two global variables at the top of the event sheet
- [ ] The event sheet has events 1 to 6
- [ ] The ball bounces off both paddles and speeds up during a rally
- [ ] Missing the ball raises the other side's score, and the ball serves again from the centre

**If the score doesn't show or go up**

| Problem | Fix |
| --- | --- |
| No 0 at the top | The text is black. Click the Text object, then the **Color** box, and type `FFFFFF` in **HEX**. Also check its box is **100 × 60**. |
| It shows the word ScoreRight | You typed quote marks. Double-click the **Set text** action and type `ScoreRight` with no quote marks. |
| The number stays at 0 | The **Set text** action is missing or on the wrong Text object. Event 5 needs **TextRight**, event 6 needs **TextLeft**. |
| The number shows 1 less than it should | **Set text** is above **Add to**. Drag **Add to** up so it is the first action. |
| The number counts up very fast and the ball never comes back | **Set position** (`640`, `360`) is missing from that event. |
| ScoreRight isn't in the Variable list | It wasn't made, or it was made inside an event. At the top of the sheet you need **Global number ScoreRight = 0** (step 6A). |

## Part 7 · Drag the paddle with the mouse

One more event lets you drag the left paddle by holding the mouse button. Everything is tested in the browser with **Preview** ![Preview button: a black play triangle](../assets/construct3/icon-preview.png).

### 7A · Touch object

| Touch | Value |
| --- | --- |
| Use mouse input | On |

1. Go back to the **Layout 1** tab (middle of the screen). Double-click the layout, choose **Touch**, and click **Insert**.
   ![Pick Touch | Create new object type: Touch picked in the Input group](../assets/construct3/shots/create-new-object-type-touch.png)
2. Click **Touch** under **Object types** in the Project Bar and turn **Use mouse input** on.

> **What changed:** nothing appears on the layout, because Touch is not a picture. Check that **Touch** is now listed under **Object types**. Use mouse input lets you test touch with the mouse on the school computer.

### 7B · Event: drag the paddle

| Event | Condition | Action |
| --- | --- | --- |
| 7 | **Touch** → Is in touch | **PaddleLeft** → Set Y → `clamp(Touch.Y, 64, 656)` |

In words: while a finger is on the screen, the paddle moves to the finger's height. **clamp** keeps it between the walls (48 for half the paddle + 16 for the wall).

1. On **Event sheet 1**, **Add event** → **Touch** → **Is in touch** → **Done**.
   @hint ![Pick Touch | Add condition: double-click Touch (the hand icon)](../assets/construct3/shots/pong-condition-pick-touch.png) > ![Touch group: double-click Is in touch](../assets/construct3/shots/touch-conditions-pick-is-in-touch.png)
2. Grey **Add action** → **PaddleLeft** → **Set Y**. Type `clamp(Touch.Y, 64, 656)` and click **Done**.
   @hint ![Pick PaddleLeft | Add action: double-click PaddleLeft (the white paddle)](../assets/construct3/shots/pong-action-pick-paddleleft.png) > ![Size & Position: double-click Set Y](../assets/construct3/shots/size-position-pick-set-y.png)
3. Click **Preview** ![Preview button: a black play triangle](../assets/construct3/icon-preview.png). Hold the left mouse button and move the mouse up and down. The paddle follows it and stops at the walls. The arrow keys still work too.

> **Pick the right one:** use **Is in touch**, not **On touch start**. On touch start happens once, so the paddle would jump one time and then stop following.

### 7C · Try it

1. Click **Preview** ![Preview button: a black play triangle](../assets/construct3/icon-preview.png). Play a full game against the computer: drag the paddle with the mouse, or use the arrow keys.
2. Close the preview tab when you are done.

> **Remote Preview:** the small arrow beside Preview has a **Remote preview** choice. It needs a paid plan, so the free edition shows a **Free edition limit** window. Click **Cancel**. Everything in this lesson is tested with the normal Preview.
>
> ![Free edition limit: Remote Preview is not available in the Free Edition](../assets/construct3/shots/free-edition-remote-preview-limit.png)

### Save your work

- **Logged in:** the first time, **Menu** ![Menu button](../assets/construct3/icon-menu-button.png) **→ Project → Save as → Cloud save** and pick where to keep it (for example Google Drive). After that, the **Save** button ![Save button: a disk](../assets/construct3/icon-save.png) (just right of Menu) saves to the same place. (Shortcut: Ctrl+S)
- **Guest:** **Menu** ![Menu button](../assets/construct3/icon-menu-button.png) **→ Project → Save as → Download a copy** before you close the tab.
- **To hand in:** **Menu** ![Menu button](../assets/construct3/icon-menu-button.png) **→ Project → Save as → Download a copy** and upload the.c3p file to [**Google Classroom**](https://classroom.google.com/) (classroom.google.com).

- [ ] Touch is listed under Object types
- [ ] The event sheet has events 1 to 7
- [ ] In Preview, holding the mouse button and moving up and down drags the left paddle, and it stops at the walls
- [ ] You can play a full game in Preview with the mouse or the arrow keys
