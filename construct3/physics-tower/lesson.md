---
title: Knock Down the Tower
program: Construct 3
foldintro: yes
demo: ../demos/physics-tower/
demothumb: ../demos/physics-tower/thumb.png
blurb: Build a tower of crates that obeys real-world physics, then tap anywhere to launch a ball at it and watch the crates tumble. A one-event phone game. About one class period.
---
The **Physics** ![Physics behaviour: an atom](../../assets/construct3/icon-physics.png) behaviour makes objects fall, stack, bounce and topple like real things. You build a tower of eight crates on the ground, and each tap launches a ball from the left towards the spot you tapped, with an **impulse**: a sudden push. These steps are for Construct 3 in the browser ([editor.construct.net](https://editor.construct.net/)).

@figure ../../piskel/lesson-12-crate-ball/img/crate-big.png The crate you stack into a tower.

### About this lesson

- **Learning objective:** We are learning to use physics so objects move, stack and fall like real things.
- **Prior knowledge:** [Construct 3 Lesson 21: Tap to Fly](../tap-to-fly/) (a new 640 × 360 project, On any touch start, Touch.X and Touch.Y).
- **Files you need:** **crate.png** and **ball.png** from [Piskel Lesson 12: Crate and Ball](../../piskel/lesson-12-crate-ball/), and **ground.png** from [Piskel Lesson 0: Three Platforms](../../piskel/lesson-00-three-platforms/).
- **Time:** about one class period.

### Success criteria

- I can start a new 640 × 360 project with a sky background and sharp pixels.
- I can make a ground that never moves.
- I can stack a tower of crates that obey physics.
- I can set up a heavy round ball.
- I can launch the ball towards the spot I tap.
- I can save my game and test it in a phone-shaped window (and on a real phone from the class link).

### Key vocabulary

| Word | Meaning |
| --- | --- |
| **Physics** ![Physics behaviour: an atom](../../assets/construct3/icon-physics.png) | A behaviour that moves objects with gravity, weight, friction and bounce, like the real world. |
| **Immovable** | A Physics setting for things that never move, like the ground. Other physics objects bump into it. |
| **Density** | How heavy an object is for its size. A dense ball knocks crates over more easily. |
| **Collision mask** | The shape Physics uses for an object. **Circle** makes the ball roll. |
| **Impulse** | A sudden push, like a kick, in one direction. |

### Asset library

| Picture | File | What it is | From |
| --- | --- | --- | --- |
| ![Crate](../../piskel/lesson-12-crate-ball/img/crate.png) | [crate.png](../../piskel/lesson-12-crate-ball/img/crate.png) | Crate (16 × 16) | [Piskel Lesson 12](../../piskel/lesson-12-crate-ball/) |
| ![Ball](../../piskel/lesson-12-crate-ball/img/ball.png) | [ball.png](../../piskel/lesson-12-crate-ball/img/ball.png) | Ball (8 × 8) | [Piskel Lesson 12](../../piskel/lesson-12-crate-ball/) |
| ![Ground](../../piskel/lesson-00-three-platforms/img/ground.png) | [ground.png](../../piskel/lesson-00-three-platforms/img/ground.png) | Ground (64 × 16) | [Piskel Lesson 0](../../piskel/lesson-00-three-platforms/) |

### Colour key

| Colour | Meaning |
| --- | --- |
| Green | Safe to change. Only changes how it looks. |
| Amber | Changes how the game plays. Use the value given first, then try your own. |
| Red | Uses part of the free-edition event limit, or breaks the game if it's wrong. |

The ball's **Density 5** and the **Impulse 4** (Parts 4 and 5) are amber: tune them until the launch feels right. The ground's **Immovable** (Part 2) is red: without it, the ground falls off the screen with everything on it. The game has **1 event**.

### Where things are

Same places as in [Lesson 21](../tap-to-fly/): **Layout 1** ![Layout icon: a green window](../../assets/construct3/icon-layout.png) and **Event sheet 1** ![Event sheet icon](../../assets/construct3/icon-event-sheet.png) tabs along the top of the middle area, **Properties Bar** on the left, **Project Bar** top-right, **Behaviors** link in the Properties Bar, **Preview** ![Preview button](../../assets/construct3/icon-preview.png) on the main toolbar, the **device toolbar** (F12, then Ctrl + Shift + M in the preview window) as in [Lesson 10.5](../play-on-phone/#part2).

![Where the panels are | Where the panels are in Construct 3: Properties Bar on the left, main toolbar and the Layout 1 and Event sheet 1 tabs along the top, the Layout in the middle, the Asset Browser along the bottom, the Project Bar top right and the Layers Bar bottom right](../../assets/construct3/shots/panel-locations.png)

```brief
Part 1 · Start the project
1 · New project | Name Tower · 640 × 360 · Layout 640 × 360 | Layer 0: 135, 206, 235 · Sampling Nearest
Part 2 · The ground
2 · Ground | Sprite Ground · ground.png · 320, 408 · 640 × 160 | Physics: Immovable ticked
Part 3 · The tower
3 · Crates | Sprite Crate · crate.png · 32 × 32 · Physics | x 464 & 496 · y 312, 280, 248, 216 (8 crates)
Part 4 · The ball
4 · Ball | Sprite Ball · ball.png · 100, 300 · 16 × 16 | Physics: Density 5 · Collision mask Circle
Part 5 · Launch
5 · Event | Touch (Use mouse input On) · On any touch start | Ball Set position 100, 300 · Set velocity 0, 0 · Apply impulse toward position 4, Touch.X, Touch.Y
Part 6 · Save and play on a phone
6 · Save | Menu → Project → Save as · Phone test: F12 · Ctrl + Shift + M · sideways | Download a copy → Google Classroom
Extra · Finished early? (optional)
Start again | Keyboard R → Restart layout
```

## Part 1 · Start the project

| Setting | Value |
| --- | --- |
| New project | Name **Tower** · Viewport **640 × 360** |
| Layout 1 Size | 640, 360 |
| Layer 0 | Transparent off · Background color **135, 206, 235** |
| Project Sampling | Nearest |

1. Go to [editor.construct.net](https://editor.construct.net/) and click **New project**: Name **Tower**, Viewport **640** × **360**, **Create**.
2. Set **Layout 1** ![Layout icon: a green window](../../assets/construct3/icon-layout.png) Size, **Layer 0** colour and **Sampling** as in [Lesson 21, Part 1](../tap-to-fly/#part1). The layout turns sky blue.

- [ ] A sky-blue 640 × 360 project called Tower, Sampling Nearest

## Part 2 · The ground

| Ground | Value |
| --- | --- |
| Picture | ground.png |
| Position | 320, 408 |
| Size | 640, 160 (10 × the Piskel size) |
| Physics → Immovable | ticked |

Quick notes: the ground's top edge is at Y 328; the rest hangs below the screen.

1. Insert a **Sprite** ![Sprite object: a blue space invader](../../assets/construct3/icon-sprite.png) named **Ground** → **Load an image from a file** → **ground.png**. Close the editor. Type **Position 320, 408** and **Size 640, 160**. Big grass and dirt fill the bottom of the screen.
2. **Behaviors** → **Add new behavior** → **Physics** ![Physics behaviour: an atom](../../assets/construct3/icon-physics.png) (Movements group) → **Add**. Close the window.
3. Under **Physics** ![Physics behaviour: an atom](../../assets/construct3/icon-physics.png), tick **Immovable**.
4. **Preview** ![Preview button](../../assets/construct3/icon-preview.png). The ground stays put.

- [ ] Ground has **Physics** ![Physics behaviour: an atom](../../assets/construct3/icon-physics.png) with **Immovable** ticked
- [ ] The ground fills the bottom of the screen in Preview

## Part 3 · The tower

| Crate | X | Y | Size |
| --- | --- | --- | --- |
| 1 and 2 (bottom) | 464 and 496 | 312 | 32, 32 |
| 3 and 4 | 464 and 496 | 280 | 32, 32 |
| 5 and 6 | 464 and 496 | 248 | 32, 32 |
| 7 and 8 (top) | 464 and 496 | 216 | 32, 32 |

Quick notes: two columns of four, touching. Each crate is 32 tall, so each row is 32 higher. The bottom row sits on the ground's top edge (312 + 16 = 328).

1. Insert a **Sprite** ![Sprite object: a blue space invader](../../assets/construct3/icon-sprite.png) named **Crate** → **Load an image from a file** → **crate.png**. Close the editor. Type **Position 464, 312** and **Size 32, 32**.
2. **Behaviors** → add **Physics** ![Physics behaviour: an atom](../../assets/construct3/icon-physics.png). Leave **Immovable** unticked.
3. Drag **Crate** from **Object types** seven more times, typing each Position from the table and **Size 32, 32**. A tower of eight crates stands on the right.
4. **Preview** ![Preview button](../../assets/construct3/icon-preview.png). The tower stands still (it may settle a tiny bit as the crates touch).

- [ ] 8 crates stand in two columns of four on the ground
- [ ] In Preview the tower doesn't fall over by itself

## Part 4 · The ball

| Ball | Value |
| --- | --- |
| Picture | ball.png |
| Position | 100, 300 |
| Size | 16, 16 |
| Physics → Density | 5 |
| Physics → Collision mask | Circle |

1. Insert a **Sprite** ![Sprite object: a blue space invader](../../assets/construct3/icon-sprite.png) named **Ball** → **Load an image from a file** → **ball.png**. Close the editor. Type **Position 100, 300** and **Size 16, 16**.
2. **Behaviors** → add **Physics** ![Physics behaviour: an atom](../../assets/construct3/icon-physics.png). Under **Physics** ![Physics behaviour: an atom](../../assets/construct3/icon-physics.png), type **5** in **Density** and set **Collision mask** to **Circle**.
3. **Preview** ![Preview button](../../assets/construct3/icon-preview.png). The ball drops onto the ground on the left and settles.

- [ ] Ball has Physics with Density 5 and Collision mask Circle
- [ ] In Preview the ball drops onto the ground

## Part 5 · Launch

| Condition | Actions, in order |
| --- | --- |
| Touch → **On any touch start** ![Trigger: green arrow](../../assets/construct3/icon-trigger.png) | Ball → **Set position** → 100, 300 |
| | Ball → **Set velocity** (Physics) → X 0, Y 0 |
| | Ball → **Apply impulse toward position** (Physics) → Impulse **4**, X `Touch.X`, Y `Touch.Y`, Image point 0 |

Quick notes: each tap puts the ball back at the launch spot, stops it, then kicks it towards your finger. Tap above the tower to lob it; tap at the tower to throw it straight.

1. Insert **Touch** ![Touch object: a pointing finger](../../assets/construct3/icon-touch.png) and turn **Use mouse input** on.
2. **Event sheet 1** ![Event sheet icon](../../assets/construct3/icon-event-sheet.png) → **Add event** → **Touch** ![Touch object: a pointing finger](../../assets/construct3/icon-touch.png) → **On any touch start** ![Trigger: green arrow](../../assets/construct3/icon-trigger.png).
3. **Add action** → **Ball** → **Set position** → X **100**, Y **300**.
4. **Add action** → **Ball** → **Set velocity** (Physics group) → X **0**, Y **0**.
5. **Add action** → **Ball** → **Apply impulse toward position** (Physics group) → Impulse **4**, X `Touch.X`, Y `Touch.Y`, Image point **0**.
6. **Preview** ![Preview button](../../assets/construct3/icon-preview.png). Click just above the top of the tower. The ball flies in an arc and the crates tumble.

> **Test tip:** if the ball barely moves, change Impulse to **8**; if it shoots off the screen, try **2**. Physics numbers aren't pixels, so one round of testing is normal.

- [ ] Event sheet 1 has **On any touch start** ![Trigger: green arrow](../../assets/construct3/icon-trigger.png) with the 3 actions
- [ ] In Preview, clicking launches the ball towards the click and knocks crates over

## Part 6 · Save and play on a phone

1. **Menu** ![Menu button](../../assets/construct3/icon-menu-button.png) **→ Project → Save as** → `Tower yourname`: **Cloud save** if logged in, **Download a copy** as a guest.
2. Test it phone-shaped: **Preview** ![Preview button](../../assets/construct3/icon-preview.png), click the game, press **F12**, then **Ctrl + Shift + M**. Pick a phone in **Dimensions**, click **Rotate** so it's sideways, and press **F5**, as in [Lesson 10.5, Part 2](../play-on-phone/#part2). Click with the grey circle to throw. To play it on a real phone, export it as in [Lesson 10.5, Part 3](../play-on-phone/#part3) when your teacher asks.
3. **To hand in:** **Menu** ![Menu button](../../assets/construct3/icon-menu-button.png) **→ Project → Save as → Download a copy**, upload the .c3p to [Google Classroom](https://classroom.google.com/).

- [ ] The game is saved as Tower
- [ ] In the phone-shaped preview, clicking with the grey circle throws the ball
- [ ] The .c3p file is uploaded to Google Classroom

## Extra · Finished early?

Optional. A key to build the tower again on the laptop.

1. Insert **Keyboard** ![Keyboard icon: a blue keyboard](../../assets/construct3/icon-keyboard.png) (double-click the layout → **Keyboard** ![Keyboard icon: a blue keyboard](../../assets/construct3/icon-keyboard.png) → **Insert**).
2. **Add event** → **Keyboard** ![Keyboard icon: a blue keyboard](../../assets/construct3/icon-keyboard.png) → **On key pressed** ![Trigger icon: a green arrow](../../assets/construct3/icon-trigger.png) → press **R** → **Done**. **Add action** → **System** ![System icon: a blue gear](../../assets/construct3/icon-system.png) → **Restart layout**.
3. Preview, knock the tower down, press **R**: it stands again.

## Troubleshooting

| Problem | Fix |
| --- | --- |
| Everything falls off the bottom | The ground's **Immovable** isn't ticked, or it has no Physics (Part 2). |
| The crates fall through the ground | The ground has no **Physics** ![Physics behaviour: an atom](../../assets/construct3/icon-physics.png) behaviour (only physics objects bump into each other). |
| The tower falls over at the start | Two crates overlap. Check each Position against the table (Part 3). |
| The ball slides instead of rolling | **Collision mask** isn't Circle (Part 4). |
| The ball barely moves | Make the Impulse bigger, for example **8** (Part 5). |
| The ball always flies the same way | Use `Touch.X` and `Touch.Y`, not numbers (Part 5). |
