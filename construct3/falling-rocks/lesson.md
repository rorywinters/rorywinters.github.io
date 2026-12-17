---
title: Space Shooter 2: Falling Rocks
program: Construct 3
foldintro: yes
demolink: ../demos/space-shooter/
blurb: Rocks appear at random places along the top every second and fall towards your ship. Lasers break them for points; a rock that hits the ship starts the game over. About one class period.
---
Your ship can fire, so now it needs something to shoot. Every second a **System → Create object** action makes a new rock at a **random** spot along the top, and the rock falls with the Bullet behaviour. A laser that hits a rock destroys both and adds a point; a rock that hits the ship sets the score back to 0 and restarts. These steps are for Construct 3 in the browser ([editor.construct.net](https://editor.construct.net/)).

@figure ../../piskel/lesson-10-rock-spark/img/rock-big.png The rock you bring in.

**Space Shooter series:** [17 A Ship That Fires](../space-ship-fires/) · 18 Falling Rocks (this lesson) · [19 Explosions](../explosions/) · [20 Tough Rocks](../tough-rocks/)

### About this lesson

- **Learning objective:** We are learning to create objects at random places while the game runs.
- **Prior knowledge:** [Construct 3 Lesson 17: Space Shooter 1](../space-ship-fires/) (your Space project, Spawn another object, Destroy outside layout). From [Lesson 5](../collect-coins/#part3): a Score variable and Text. From [Lesson 6](../slime-enemy/#part4): Set value and Restart layout.
- **File you need:** your Space game from Lesson 17, and **rock.png** from [Piskel Lesson 10: Space Rock and Spark](../../piskel/lesson-10-rock-spark/).
- **Time:** about one class period.

### Success criteria

- I can open my saved Space game.
- I can set up a rock that falls and is removed below the screen.
- I can create a rock at a random spot along the top every second.
- I can break rocks with lasers and count the score.
- I can restart the game when a rock hits the ship.
- I can save my game as a new file and hand it in.

### Key vocabulary

| Word | Meaning |
| --- | --- |
| **Create object** | A System action that makes a new object at any X and Y you choose. (Spawn another object makes it at a sprite's position instead.) |
| **random(a, b)** | Gives a different number between a and b each time, like `random(16, 624)` for anywhere across the screen. |

### Asset library

| Picture | File | What it is | From |
| --- | --- | --- | --- |
| ![Rock](../../piskel/lesson-10-rock-spark/img/rock.png) | [rock.png](../../piskel/lesson-10-rock-spark/img/rock.png) | Space rock (16 × 16) | [Piskel Lesson 10](../../piskel/lesson-10-rock-spark/) |

### Colour key

| Colour | Meaning |
| --- | --- |
| Green | Safe to change. Only changes how it looks. |
| Amber | Changes how the game plays. Use the value given first, then try your own. |
| Red | Uses part of the free-edition event limit, or breaks the game if it's wrong. |

The rock **Speed 120** and **every 1 second** (Parts 2 and 3) are amber. **Y 0** in Create object (Part 3) is red: a rock made completely above the layout is removed by Destroy outside layout before it can fall. The game has **5 events** after this lesson.

### Where things are

Same places as in [Lesson 17](../space-ship-fires/): **Layout 1** ![Layout icon: a green window](../../assets/construct3/icon-layout.png) and **Event sheet 1** ![Event sheet icon](../../assets/construct3/icon-event-sheet.png) tabs along the top of the middle area, **Properties Bar** on the left, **Project Bar** top-right, **Behaviors** link in the Properties Bar, **Preview** ![Preview button](../../assets/construct3/icon-preview.png) on the main toolbar.

![Where the panels are | Where the panels are in Construct 3: Properties Bar on the left, main toolbar and the Layout 1 and Event sheet 1 tabs along the top, the Layout in the middle, the Asset Browser along the bottom, the Project Bar top right and the Layers Bar bottom right](../../assets/construct3/shots/panel-locations.png)

```brief
Part 1 · Open your game
1 · Open | Menu → Project → Open | Your Lesson 17 Space game
Part 2 · The rock
2 · Rock | Sprite Rock · rock.png · 32 × 32 | Bullet Speed 120 · Set angle off · Destroy outside layout | Park it at -100, -100
Part 3 · Rocks from the sky
3 · Event | System Every 1 seconds | System Create object Rock · Layer 0 · X random(16, 624) · Y 0 | Rock Set angle of motion 90
Part 4 · Score
4A · Score | Global Score 0 · Text ScoreText 10, 6 · 200 × 30 · Score: 0 · font 18 · white
4B · Hit | Laser On collision with Rock | Laser Destroy · Rock Destroy · Add 1 to Score · ScoreText "Score: " & Score
Part 5 · Crash
5 · Event | Ship On collision with Rock | Set value Score 0 · Restart layout
Part 6 · Save as a new game
6 · Save as | Menu → Project → Save as | Download a copy → Google Classroom
Extra · Finished early? (optional)
Wobbly rocks | Rock Set angle of motion random(80, 100)
```

## Part 1 · Open your game

1. Go to [editor.construct.net](https://editor.construct.net/) (log in first if you used a cloud save).
2. **Menu** ![Menu button](../../assets/construct3/icon-menu-button.png) **→ Project → Open**, pick your Space game from Lesson 17.
3. **Preview** ![Preview button](../../assets/construct3/icon-preview.png): the ship follows the mouse and fires. Close the preview tab.

- [ ] Your Space game is open
- [ ] Preview works

## Part 2 · The rock

| Rock | Value |
| --- | --- |
| Picture | rock.png (Load an image from a file) |
| Size | 32, 32 |
| Bullet → Speed | 120 |
| Bullet → Set angle | unticked (Off), as in [Pong, step 4A](../../pong/#part4) |
| Behavior | Destroy outside layout |
| Position | -100, -100 (parked) |

Quick notes: the same set-up as the laser in [Lesson 17, Part 3](../space-ship-fires/#part3), slower, and parked outside the layout as a pattern so only created rocks appear.

1. Double-click the layout → **Sprite** ![Sprite object: a blue space invader](../../assets/construct3/icon-sprite.png) → Name **Rock** → **Insert** → click the layout → **Load an image from a file** → **rock.png**. Close the editor. Type **Size 32, 32**.
2. **Behaviors** → add **Bullet** ![Bullet icon](../../assets/construct3/icon-bullet.png), then **Destroy outside layout**. Close the window.
3. Under **Bullet** ![Bullet icon](../../assets/construct3/icon-bullet.png), type **120** in **Speed** and untick **Set angle**.
4. Type **Position -100, -100**. The rock jumps off the top-left corner of the layout, where it waits as the pattern.

- [ ] Object types lists **Rock** with Bullet (Speed 120, Set angle unticked) and Destroy outside layout
- [ ] The pattern rock waits at -100, -100

## Part 3 · Rocks from the sky

| Condition | Actions, in order |
| --- | --- |
| System → **Every X seconds** → **1** | System → **Create object** → Object **Rock**, Layer **0**, X `random(16, 624)`, Y **0** |
| | Rock → **Set angle of motion** (Bullet) → **90** |

Quick notes: 90° is straight down. Y 0 puts the new rock half above the top edge, so it slides into view.

1. Click the **Event sheet 1** ![Event sheet icon](../../assets/construct3/icon-event-sheet.png) tab. **Add event** → **System** ![System icon: a blue gear](../../assets/construct3/icon-system.png) → **Every X seconds** → **1** → **Done**.
2. **Add action** → **System** ![System icon: a blue gear](../../assets/construct3/icon-system.png) → **Create object** (in the **General** group). Object **Rock**, Layer **0**, X `random(16, 624)`, Y **0**. **Done**.
3. **Add action** → **Rock** → **Set angle of motion** → **90** → **Done**.
4. **Preview** ![Preview button](../../assets/construct3/icon-preview.png). A rock appears somewhere along the top every second and falls past the ship. Each one starts in a different place. Lasers go straight through them for now.

- [ ] **Every 1.0 seconds → Create object Rock at random(16, 624), 0 → Set angle of motion 90**
- [ ] In Preview, rocks fall from random places along the top

## Part 4 · Score

### 4A · Score and ScoreText

| Object or variable | Value |
| --- | --- |
| Global variable **Score** | Number, 0 |
| Text **ScoreText** | Position 10, 6 · Size 200, 30 · Text `Score: 0` · font size 18 · Color white |

1. On **Event sheet 1** ![Event sheet icon](../../assets/construct3/icon-event-sheet.png), right-click an empty spot → **Add global variable** → **Score**, Number, **0** → **OK**.
2. On **Layout 1** ![Layout icon: a green window](../../assets/construct3/icon-layout.png), insert a **Text** named **ScoreText**. Type its Position, Size, Text and font size from the table. Click **Color** and choose **white** (Hex `FFFFFF`; click the code to copy it), so it shows on the dark background.

### 4B · Laser hits rock

| Condition | Actions, in order |
| --- | --- |
| Laser → **On collision with another object** → Rock | Laser → **Destroy** |
| | Rock → **Destroy** |
| | System → **Add to** → Score, 1 |
| | ScoreText → **Set text** → `"Score: " & Score` |

1. **Add event** → **Laser** → **On collision with another object** → **Rock** → **Done**.
2. Add the four actions from the table, in order.
3. **Preview** ![Preview button](../../assets/construct3/icon-preview.png). Shoot the rocks: both the laser and the rock vanish and **Score** goes up.

- [ ] **Score: 0** shows in white at the top-left
- [ ] In Preview, a laser that hits a rock removes both and adds 1

## Part 5 · Crash

| Condition | Actions, in order |
| --- | --- |
| Ship → **On collision with another object** → Rock | System → **Set value** → Score, 0 |
| | System → **Restart layout** |

1. **Add event** → **Ship** → **On collision with another object** → **Rock** → **Done**.
2. **Add action** → **System** ![System icon: a blue gear](../../assets/construct3/icon-system.png) → **Set value** → **Score**, **0**. **Add action** → **System** ![System icon: a blue gear](../../assets/construct3/icon-system.png) → **Restart layout**.
3. **Preview** ![Preview button](../../assets/construct3/icon-preview.png). Let a rock hit the ship. The game starts again with **Score: 0**.

- [ ] **Ship On collision with Rock → Set value Score 0 → Restart layout**
- [ ] In Preview, a rock hitting the ship restarts the game

## Part 6 · Save as a new game

1. **Menu** ![Menu button](../../assets/construct3/icon-menu-button.png) **→ Project → Save as**, new name (for example `Space rocks yourname`): **Cloud save** if logged in, **Download a copy** as a guest.
2. **To hand in:** **Menu** ![Menu button](../../assets/construct3/icon-menu-button.png) **→ Project → Save as → Download a copy**, upload the .c3p to [Google Classroom](https://classroom.google.com/).

- [ ] The game is saved with a new name
- [ ] The .c3p file is uploaded to Google Classroom

## Extra · Finished early?

Optional. Rocks that drift a little sideways as they fall.

1. On the **Every 1.0 seconds** event, double-click the **Set angle of motion** action and change **90** to `random(80, 100)`.
2. Preview. Each rock falls at a slightly different slant.

## Troubleshooting

| Problem | Fix |
| --- | --- |
| No rocks appear | Y is below 0, so each rock is made completely above the layout and removed at once. Use **Y 0** (Part 3). |
| Rocks fly sideways | **Set angle of motion 90** is missing (Part 3). |
| One rock slides off to the right at the start | The pattern rock is still on the layout. Type **Position -100, -100** (Part 2, step 4). |
| All rocks fall in the same place | X is a number instead of `random(16, 624)` (Part 3). |
| Lasers pass through rocks | The event starts with Rock, or names Ship. Make it from **Laser** (4B). |
| The score text is invisible | It's black on dark blue. Set its **Color** to white, Hex `FFFFFF` (4A). |
