---
title: Space Shooter 1: A Ship That Fires
program: Construct 3
foldintro: yes
demo: ../demos/space-shooter/
demothumb: ../demos/space-shooter/thumb.png
blurb: Start a new phone game. Your spaceship slides along the bottom of the screen under your finger (or mouse) and fires a laser up the screen every 0.3 seconds by itself. About one class period.
---
The first of four space shooter lessons. You start a new 640 × 360 game, put your ship at the bottom, and make it follow your finger left and right. The ship **spawns** a laser every 0.3 seconds; each laser flies up with the **Bullet** ![Bullet icon](../../assets/construct3/icon-bullet.png) behaviour and is removed by **Destroy outside layout** once it leaves the screen. These steps are for Construct 3 in the browser ([editor.construct.net](https://editor.construct.net/)).

@figure ../../piskel/lesson-09-spaceship-laser/img/ship-big.png The ship you bring in.

**Space Shooter series:** 17 A Ship That Fires (this lesson) · [18 Falling Rocks](../falling-rocks/) · [19 Explosions](../explosions/) · [20 Tough Rocks](../tough-rocks/)

### About this lesson

- **Learning objective:** We are learning to make an object create other objects while the game runs, and to clean them up when they leave the screen.
- **Prior knowledge:** [Construct 3 Lesson 16: Tap to Move](../tap-to-move/) (Touch with Use mouse input). From [Lesson 10.5](../play-on-phone/): the **device toolbar**. From [Lesson 15](../pathfinding-ghost/#part4): **Every X seconds**. From [Pong](../../pong/): **Bullet** ![Bullet icon](../../assets/construct3/icon-bullet.png), **Set angle of motion** and dragging a paddle with `clamp(Touch.Y, …)`.
- **Files you need:** **ship.png** and **laser.png** from [Piskel Lesson 9: Spaceship and Laser](../../piskel/lesson-09-spaceship-laser/).
- **Time:** about one class period.

### Success criteria

- I can start a new 640 × 360 project with a dark background and sharp pixels.
- I can bring in the ship and make it follow my finger along the bottom.
- I can set up a laser that flies up and is removed when it leaves the screen.
- I can make the ship fire a laser every 0.3 seconds.
- I can save my game and hand it in.

### Key vocabulary

| Word | Meaning |
| --- | --- |
| **Spawn another object** | A sprite action that creates a new object at the sprite's position, like the ship firing a laser. |
| **Destroy outside layout** | A behaviour that removes an object once it has gone completely off the layout, so the game doesn't fill up with lost lasers. |

### Asset library

| Picture | File | What it is | From |
| --- | --- | --- | --- |
| ![Ship](../../piskel/lesson-09-spaceship-laser/img/ship.png) | [ship.png](../../piskel/lesson-09-spaceship-laser/img/ship.png) | Spaceship, points up (16 × 16) | [Piskel Lesson 9](../../piskel/lesson-09-spaceship-laser/) |
| ![Laser](../../piskel/lesson-09-spaceship-laser/img/laser.png) | [laser.png](../../piskel/lesson-09-spaceship-laser/img/laser.png) | Laser bolt (4 × 8) | [Piskel Lesson 9](../../piskel/lesson-09-spaceship-laser/) |

### Colour key

| Colour | Meaning |
| --- | --- |
| Green | Safe to change. Only changes how it looks. |
| Amber | Changes how the game plays. Use the value given first, then try your own. |
| Red | Uses part of the free-edition event limit, or breaks the game if it's wrong. |

The laser **speed** and **every 0.3 seconds** (Parts 3 and 4) are amber. The laser's Bullet **Set angle** unticked and **Set angle of motion 270** (Parts 3 and 4) are red: without them the lasers fly sideways. The game has **2 events** after this lesson.

### Where things are

| Thing | Where on the screen |
| --- | --- |
| **Layout 1** ![Layout icon: a green window](../../assets/construct3/icon-layout.png) and **Event sheet 1** ![Event sheet icon](../../assets/construct3/icon-event-sheet.png) tabs | Along the top of the middle area |
| **Properties Bar** | Left side panel |
| **Project Bar** | Top-right panel (project name at the top for Sampling) |
| **Layers Bar** | Bottom-right panel |
| **Preview** ![Preview button](../../assets/construct3/icon-preview.png) | Main toolbar (F5) |
| **Device toolbar** | In the preview window: **F12**, then **Ctrl + Shift + M**, as in [Lesson 10.5](../play-on-phone/#part2) |

![Where the panels are | Where the panels are in Construct 3: Properties Bar on the left, main toolbar and the Layout 1 and Event sheet 1 tabs along the top, the Layout in the middle, the Asset Browser along the bottom, the Project Bar top right and the Layers Bar bottom right](../../assets/construct3/shots/panel-locations.png)

```brief
Part 1 · Start the project
1 · New project | Name Space · Viewport 640 × 360 · Layout 640 × 360 | Layer 0: Transparent off · 16, 16, 40 · Sampling Nearest
Part 2 · The ship
2A · Ship | Sprite Ship · ship.png · 320, 330 · 32 × 32
2B · Follow | Insert Touch (Use mouse input On) | Touch Is in touch → Ship Set X clamp(Touch.X, 16, 624)
Part 3 · The laser
3 · Laser | Sprite Laser · laser.png · 8 × 16 | Bullet: Speed 400 · Set angle off | Destroy outside layout · park it at -100, -100
Part 4 · Fire!
4 · Event | System Every 0.3 seconds | Ship Spawn another object Laser · Laser Set angle of motion 270
Part 5 · Save your game
5 · Save | Menu → Project → Save as · Phone test: F12 · Ctrl + Shift + M · sideways | Download a copy → Google Classroom
Extra · Finished early? (optional)
Double shot | Same event: Laser Set X Ship.X - 10 | Spawn Laser again · angle of motion 270 · Set X Ship.X + 10
```

## Part 1 · Start the project

| Setting | Value |
| --- | --- |
| New project | Name **Space** · Viewport size **640 × 360** |
| Layout 1 Size | 640, 360 |
| Layer 0 | Transparent off · Background color **16, 16, 40** (deep space) |
| Project Sampling | Nearest |

Quick notes: the same set-up as the Maze in [Lesson 14, Part 1](../tilemap-maze/#part1), with a dark blue background.

1. Go to [editor.construct.net](https://editor.construct.net/) and log in if you have an account. Click **New project**, name it **Space**, Viewport size **640** and **360**, **Create**.
2. In the **Project Bar** (top-right panel), click **Layout 1** ![Layout icon: a green window](../../assets/construct3/icon-layout.png) and set **Size** to **640, 360** in the **Properties Bar** (left side panel).
   ![Layout properties | The Layout properties in the Properties Bar: Name, Event sheet, Size (open it with the ▶ arrow), Unbounded scrolling, Sampling, Projection](../../assets/construct3/shots/layout-properties.png)
   ![Size 640 x 360 | Size opened with its ▼ arrow: Width 640 and Height 360 on their own rows](../../assets/construct3/shots/layout-size-open-640x360.png)
3. In the **Layers Bar** (bottom-right panel), click **Layer 0**: untick **Transparent**, set **Background color** to **16, 16, 40**. The layout turns dark blue.
   ![Layers Bar | The Layers Bar (bottom-right panel): Layer 0 with its visible tick box and lock](../../assets/construct3/shots/layers-bar-layer0-locked.png)
4. Click the project name (**Space**) at the top of the Project Bar and set **Sampling** to **Nearest**.

- [ ] A new project called Space, 640 × 360, dark blue
- [ ] Sampling is Nearest

## Part 2 · The ship

### 2A · Bring in the ship

| Ship | Value |
| --- | --- |
| Picture | ship.png (Load an image from a file) |
| Position | 320, 330 |
| Size | 32, 32 |

1. Double-click the layout → **Sprite** ![Sprite object: a blue space invader](../../assets/construct3/icon-sprite.png) → Name **Ship** → **Insert** → click the layout. In the Animations Editor click **Load an image from a file** (folder icon) → **ship.png**. Close the editor.
2. Type **Position 320, 330** and **Size 32, 32** (the Piskel size × 2). The ship sits at the bottom middle, pointing up.

### 2B · Follow the finger

| Condition | Action |
| --- | --- |
| Touch → **Is in touch** | Ship → **Set X** → `clamp(Touch.X, 16, 624)` |

Quick notes: the same idea as the Pong paddle ([Pong, step 7B](../../pong/#part7)) but sideways: the ship's X follows the finger, and clamp keeps it 16 pixels (half the ship) from each edge.

1. Double-click the layout → **Touch** ![Touch object: a pointing finger](../../assets/construct3/icon-touch.png) → **Insert**. Click **Touch** ![Touch object: a pointing finger](../../assets/construct3/icon-touch.png) under Object types and turn **Use mouse input** on.
2. Click the **Event sheet 1** ![Event sheet icon](../../assets/construct3/icon-event-sheet.png) tab. **Add event** → **Touch** ![Touch object: a pointing finger](../../assets/construct3/icon-touch.png) → **Is in touch** → **Done**.
3. **Add action** → **Ship** → **Set X**. Type `clamp(Touch.X, 16, 624)` and click **Done**.
4. **Preview** ![Preview button](../../assets/construct3/icon-preview.png). Hold the mouse button down and move left and right. The ship slides along the bottom under the mouse and stops at the edges.

- [ ] Object types lists Ship and Touch (Use mouse input on)
- [ ] In Preview, holding the mouse and moving it slides the ship along the bottom

## Part 3 · The laser

| Laser | Value |
| --- | --- |
| Picture | laser.png (Load an image from a file) |
| Size | 8, 16 |
| Bullet → Speed | 400 |
| Bullet → Set angle | unticked (Off), as in [Pong, step 4A](../../pong/#part4) |
| Behavior | Destroy outside layout |
| Position | -100, -100 (parked outside the layout) |

Quick notes: **Set angle** unticked keeps the laser upright; Part 4 sends it up the screen. Each laser is spawned by the ship, so the one you insert here is only a **pattern**. Construct copies new objects from one placed on a layout, so this pattern stays in the project, parked just outside the layout where the player never sees it. When the game starts, Destroy outside layout removes it.

1. On the **Layout 1** ![Layout icon: a green window](../../assets/construct3/icon-layout.png) tab, double-click → **Sprite** ![Sprite object: a blue space invader](../../assets/construct3/icon-sprite.png) → Name **Laser** → **Insert** → click the layout. **Load an image from a file** → **laser.png**. Close the editor. Type **Size 8, 16**.
2. **Behaviors** → **Add new behavior** → **Bullet** ![Bullet icon](../../assets/construct3/icon-bullet.png) (Movements) → **Add**. Then **Add new behavior** again → **Destroy outside layout** (in the **Attributes** group) → **Add**. Close the window. **Laser behaviors** lists both.
3. Under **Bullet** ![Bullet icon](../../assets/construct3/icon-bullet.png) in the Properties Bar, type **400** in **Speed** and untick **Set angle**.
4. With the laser still selected, type **Position -100, -100**. It jumps off the top-left corner of the layout. (Hold **Ctrl** and scroll the mouse wheel down to zoom out if you want to see it waiting there.)

> **Pick the right one:** park the pattern laser, don't delete it. Deleting it can leave Construct with no laser to copy, and deleting it from **Object types** removes Laser from the whole project.

- [ ] Object types lists **Laser** with Bullet (Speed 400, Set angle unticked) and Destroy outside layout
- [ ] The pattern laser waits at -100, -100, outside the layout

## Part 4 · Fire!

| Condition | Actions, in order |
| --- | --- |
| System → **Every X seconds** → **0.3** | Ship → **Spawn another object** → Object **Laser**, Layer **0**, Image point **0** |
| | Laser → **Set angle of motion** (Bullet) → **270** |

Quick notes: 270° is straight up in Construct (0° is right, 90° is down). After Spawn, the next action works on the new laser only.

1. **Add event** → **System** ![System icon: a blue gear](../../assets/construct3/icon-system.png) → **Every X seconds** → **0.3** → **Done**.
2. **Add action** → **Ship** → **Spawn another object** (in the **Misc** group). Pick **Laser** in **Object**, type **0** in **Layer** and **0** in **Image point**. Click **Done**.
3. **Add action** → **Laser** → **Set angle of motion** (Bullet group) → **270** → **Done**.
4. **Preview** ![Preview button](../../assets/construct3/icon-preview.png). Lasers stream up from the ship's middle, about three a second, and vanish off the top. Move the ship: the lasers come from wherever it is.

> **What changed:** each laser is removed by **Destroy outside layout** once it's completely past the top. Without it, thousands of lost lasers would pile up above the screen and slow the game down.

- [ ] Event sheet 1 has **Every 0.3 seconds** → Spawn Laser → Set angle of motion 270
- [ ] In Preview, lasers fire straight up from the ship

## Part 5 · Save your game

1. **Menu** ![Menu button](../../assets/construct3/icon-menu-button.png) **→ Project → Save as**, name it `Space yourname`: **Cloud save** if logged in, **Download a copy** as a guest.
2. Test it phone-shaped: **Preview** ![Preview button](../../assets/construct3/icon-preview.png), click the game, press **F12**, then **Ctrl + Shift + M**. Pick a phone in **Dimensions**, click **Rotate** so it's sideways, and press **F5**, as in [Lesson 10.5, Part 2](../play-on-phone/#part2). Slide the grey circle along the bottom: the ship follows and fires. To play it on a real phone, export it as in [Lesson 10.5, Part 3](../play-on-phone/#part3) when your teacher asks.
3. **To hand in:** **Menu** ![Menu button](../../assets/construct3/icon-menu-button.png) **→ Project → Save as → Download a copy**, upload the .c3p to [Google Classroom](https://classroom.google.com/).

- [ ] The game is saved as Space
- [ ] In the phone-shaped preview, dragging the grey circle moves the ship and it fires
- [ ] The .c3p file is uploaded to Google Classroom

## Extra · Finished early?

Optional. A double shot from the wing tips. All four actions go on the **Every 0.3 seconds** event, under the two you have.

1. **Add action** → **Laser** → **Set X** → `Ship.X - 10`. The first laser moves to the left wing.
2. **Add action** → **Ship** → **Spawn another object** → **Laser**, Layer **0**, Image point **0**.
3. **Add action** → **Laser** → **Set angle of motion** → **270**.
4. **Add action** → **Laser** → **Set X** → `Ship.X + 10`.
5. Preview: two lasers fire side by side, one from each wing.

## Troubleshooting

| Problem | Fix |
| --- | --- |
| Lasers fly to the right | **Set angle of motion 270** is missing after Spawn (Part 4). |
| Lasers are lying on their side | Bullet **Set angle** is ticked. Untick it (Part 3). |
| One laser flies off to the right at the start | The pattern laser is still on the layout. Type **Position -100, -100** (Part 3, step 4). |
| No lasers at all | **Laser** was deleted from Object types. Insert it again (Part 3). |
| The ship doesn't move | **Use mouse input** is off, or the event uses Set Y instead of **Set X** (2B). |
| The ship goes half off the screen | Use `clamp(Touch.X, 16, 624)` (2B). |
