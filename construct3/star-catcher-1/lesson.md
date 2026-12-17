---
title: Star Catcher 1: The Game
program: Construct 3
foldintro: yes
demo: ../demos/star-catcher/
demothumb: ../demos/star-catcher/thumb.png
blurb: The capstone game, played with the phone held upright. Slide a basket to catch falling stars and dodge bombs; everything falls a little faster every 5 seconds. Every step uses a skill you already know. About one to two class periods.
---
Your final project puts the whole course together. **Star Catcher** is played with the phone held upright: you slide a basket along the bottom, stars and bombs fall from random places, stars score, bombs cost a life, and the game speeds up as you go. There's **nothing new** in this lesson: each part links back to the lesson where you learned it, so you can look back whenever you need to. These steps are for Construct 3 in the browser ([editor.construct.net](https://editor.construct.net/)).

@figure ../../piskel/lesson-13-star-catcher-set/img/star-big.png Catch the stars, dodge the bombs.

**Star Catcher series:** 23 The Game (this lesson) · [24 Polish and Share](../star-catcher-2/)

### About this lesson

- **Learning objective:** We are learning to plan and build a complete game by combining skills from earlier lessons.
- **Prior knowledge:** [Construct 3 Lesson 22: Knock Down the Tower](../physics-tower/), and the whole Space Shooter series ([Lessons 17 to 20](../space-ship-fires/)), which this game reuses most.
- **Files you need:** **basket.png**, **star.png** and **bomb.png** from [Piskel Lesson 13: Star Catcher Set](../../piskel/lesson-13-star-catcher-set/).
- **Time:** one to two class periods.

### Success criteria

- I can start a portrait 360 × 640 project.
- I can make a basket that follows my finger along the bottom.
- I can set up star and bomb patterns that fall and clean themselves up.
- I can create stars and bombs at random places on a timer.
- I can count the score and the lives, and restart when the lives run out.
- I can make the game get faster over time.
- I can save my game and hand it in.

### Key vocabulary

| Word | Meaning |
| --- | --- |
| **Portrait** | A screen that is taller than it is wide, the way you usually hold a phone. |
| **Difficulty curve** | How a game gets harder as you play, so it stays interesting. |

### Colour key

| Colour | Meaning |
| --- | --- |
| Green | Safe to change. Only changes how it looks. |
| Amber | Changes how the game plays. Use the value given first, then try your own. |
| Red | Uses part of the free-edition event limit, or breaks the game if it's wrong. |

The timings (**0.8**, **2** and **5** seconds) and **FallSpeed** numbers are amber: they're your difficulty curve. The game has **7 events** after this lesson, well inside the free limit.

### Asset library

| Picture | File | What it is | From |
| --- | --- | --- | --- |
| ![Basket](../../piskel/lesson-13-star-catcher-set/img/basket.png) | [basket.png](../../piskel/lesson-13-star-catcher-set/img/basket.png) | Basket (32 × 16) | [Piskel Lesson 13](../../piskel/lesson-13-star-catcher-set/) |
| ![Star](../../piskel/lesson-13-star-catcher-set/img/star.png) | [star.png](../../piskel/lesson-13-star-catcher-set/img/star.png) | Star (16 × 16) | [Piskel Lesson 13](../../piskel/lesson-13-star-catcher-set/) |
| ![Bomb](../../piskel/lesson-13-star-catcher-set/img/bomb.png) | [bomb.png](../../piskel/lesson-13-star-catcher-set/img/bomb.png) | Bomb (16 × 16) | [Piskel Lesson 13](../../piskel/lesson-13-star-catcher-set/) |

### Where things are

Same places as in [Lesson 17](../space-ship-fires/#part1): **Layout 1** ![Layout icon: a green window](../../assets/construct3/icon-layout.png) and **Event sheet 1** ![Event sheet icon](../../assets/construct3/icon-event-sheet.png) tabs along the top of the middle area, **Properties Bar** on the left, **Project Bar** top-right, **Layers Bar** bottom-right, **Behaviors** and **Instance variables** links in the Properties Bar, **Preview** ![Preview button](../../assets/construct3/icon-preview.png), the **device toolbar** (F12, then Ctrl + Shift + M in the preview window) as in [Lesson 10.5](../play-on-phone/#part2).

![Where the panels are | Where the panels are in Construct 3: Properties Bar on the left, main toolbar and the Layout 1 and Event sheet 1 tabs along the top, the Layout in the middle, the Asset Browser along the bottom, the Project Bar top right and the Layers Bar bottom right](../../assets/construct3/shots/panel-locations.png)

```brief
Part 1 · Start the project
1 · Portrait | Name Catcher · Viewport 360 × 640 · Layout 360 × 640 | Layer 0: 20, 24, 60 · Sampling Nearest
Part 2 · The basket
2 · Basket | Sprite · basket.png · 180, 600 · 64 × 32 · Flash | Touch (Use mouse input) · Is in touch → Set X clamp(Touch.X, 32, 328)
Part 3 · Star and bomb patterns
3 · Patterns | Star, Bomb: 32 × 32 · Bullet Speed 150 · Set angle off · Destroy outside layout | Both parked at -100, -100
Part 4 · Things fall
4 · Two events | Global FallSpeed 150 | Every 0.8 s: Create Star random(16, 344), 0 · angle 90 · Set speed FallSpeed | Every 2 s: same for Bomb
Part 5 · Score and lives
5A · Texts | Globals Score 0, Lives 3 | ScoreText 10, 10 · LivesText 190, 10 · 160 × 30 · 18 · white
5B · Catch | Basket On collision with Star: Star Destroy · Add 1 Score · ScoreText | Basket On collision with Bomb: Bomb Destroy · Subtract 1 Lives · LivesText · Basket Flash 0.1, 0.1, 1
5C · Out | Lives ≤ 0 | Score 0 · Lives 3 · FallSpeed 150 · Restart layout
Part 6 · Faster and faster
6 · Event | Every 5 seconds | Add 15 to FallSpeed
Part 7 · Save your game
7 · Save | Menu → Project → Save as · Phone test: F12 · Ctrl + Shift + M · upright | Download a copy → Google Classroom
Extra · Finished early? (optional)
More stars later | Every 0.8 → Every 0.6 · Bombs every 1.5
```

## Part 1 · Start the project

| Setting | Value |
| --- | --- |
| New project | Name **Catcher** · Viewport **360 × 640** (portrait) |
| Layout 1 Size | 360, 640 |
| Layer 0 | Transparent off · Background color **20, 24, 60** (night sky) |
| Project Sampling | Nearest |

1. Go to [editor.construct.net](https://editor.construct.net/) and click **New project**: Name **Catcher**, Viewport **360** wide and **640** tall, **Create**. The dotted rectangle is tall and thin, like an upright phone.
2. **Layout 1** ![Layout icon: a green window](../../assets/construct3/icon-layout.png) Size **360, 640**; **Layer 0** Transparent off, colour **20, 24, 60**; project **Sampling Nearest**, as in [Lesson 17, Part 1](../space-ship-fires/#part1).

- [ ] A tall, dark-blue 360 × 640 project called Catcher, Sampling Nearest

## Part 2 · The basket

| Basket | Value |
| --- | --- |
| Picture | basket.png |
| Position | 180, 600 |
| Size | 64, 32 |
| Behavior | Flash |

| Condition | Action |
| --- | --- |
| Touch → **Is in touch** | Basket → **Set X** → `clamp(Touch.X, 32, 328)` |

Quick notes: the same finger control as the ship in [Lesson 17, step 2B](../space-ship-fires/#part2); 32 is half the basket's width.

1. Insert a **Sprite** ![Sprite object: a blue space invader](../../assets/construct3/icon-sprite.png) named **Basket** → **Load an image from a file** → **basket.png**. Type its Position and Size. Add the **Flash** behaviour (you'll use it in Part 5).
2. Insert **Touch** ![Touch object: a pointing finger](../../assets/construct3/icon-touch.png) and turn **Use mouse input** on.
3. Make the event from the table on **Event sheet 1** ![Event sheet icon](../../assets/construct3/icon-event-sheet.png).
4. **Preview** ![Preview button](../../assets/construct3/icon-preview.png). Hold the mouse and move it: the basket slides along the bottom and stops at the edges.

- [ ] The basket sits at the bottom and follows the mouse while it's held

## Part 3 · Star and bomb patterns

| Object | Picture | Size | Bullet | Behavior | Position |
| --- | --- | --- | --- | --- | --- |
| Star | star.png | 32, 32 | Speed 150 · Set angle unticked | Destroy outside layout | -100, -100 |
| Bomb | bomb.png | 32, 32 | Speed 150 · Set angle unticked | Destroy outside layout | -100, -100 |

Quick notes: the same pattern idea as the laser and rock in [Lesson 17, Part 3](../space-ship-fires/#part3) and [Lesson 18, Part 2](../falling-rocks/#part2).

1. Insert a **Sprite** ![Sprite object: a blue space invader](../../assets/construct3/icon-sprite.png) named **Star** → **star.png**. Size **32, 32**. Add **Bullet** ![Bullet icon](../../assets/construct3/icon-bullet.png) (Speed 150, untick Set angle) and **Destroy outside layout**. Type **Position -100, -100**.
2. Insert a **Sprite** ![Sprite object: a blue space invader](../../assets/construct3/icon-sprite.png) named **Bomb** → **bomb.png** and set it up exactly the same way, ending at **Position -100, -100**.

- [ ] Star and Bomb are under Object types, both parked at -100, -100

## Part 4 · Things fall

| Condition | Actions, in order |
| --- | --- |
| System → **Every X seconds** → 0.8 | System → **Create object** → Star, Layer 0, X `random(16, 344)`, Y 0 |
| | Star → **Set angle of motion** → 90 |
| | Star → **Set speed** (Bullet) → `FallSpeed` |
| System → **Every X seconds** → 2 | System → **Create object** → Bomb, Layer 0, X `random(16, 344)`, Y 0 |
| | Bomb → **Set angle of motion** → 90 |
| | Bomb → **Set speed** (Bullet) → `FallSpeed` |

Quick notes: **FallSpeed** is a global variable (Number, **150**) so Part 6 can raise it. Stars come often (0.8 s), bombs less often (2 s).

1. Add a global variable **FallSpeed**, Number, **150**.
2. Make the two events from the table, as in [Lesson 18, Part 3](../falling-rocks/#part3).
3. **Preview** ![Preview button](../../assets/construct3/icon-preview.png). Stars and the odd bomb fall from random places. They pass through the basket for now.

- [ ] Stars fall about every 0.8 seconds and bombs every 2 seconds, from random places

## Part 5 · Score and lives

### 5A · Variables and text

| Object or variable | Value |
| --- | --- |
| Global **Score** | Number, 0 |
| Global **Lives** | Number, 3 |
| Text **ScoreText** | Position 10, 10 · Size 160, 30 · `Score: 0` · font 18 · white |
| Text **LivesText** | Position 190, 10 · Size 160, 30 · `Lives: 3` · font 18 · white · Horizontal alignment Right |

1. Add the two global variables and insert the two Text objects from the table.

### 5B · Catching

| Condition | Actions, in order |
| --- | --- |
| Basket → On collision with another object → **Star** | 1. Star → Destroy<br>2. System → Add to → Score, 1<br>3. ScoreText → Set text → `"Score: " & Score` |
| Basket → On collision with another object → **Bomb** | 1. Bomb → Destroy<br>2. System → Subtract from → Lives, 1<br>3. LivesText → Set text → `"Lives: " & Lives`<br>4. Basket → Flash → 0.1, 0.1, 1 |

1. Make the two events from the table, as in [Lesson 18, step 4B](../falling-rocks/#part4) and [Lesson 20, step 5B](../tough-rocks/#part5).

### 5C · Out of lives

| Condition | Actions, in order |
| --- | --- |
| System → Compare variable → Lives **≤** 0 | 1. Set value Score 0<br>2. Set value Lives 3<br>3. Set value FallSpeed 150<br>4. Restart layout |

1. Make the event from the table, as in [Lesson 7, Part 5](../three-lives/#part5). FallSpeed goes back to 150 too, so the next game starts slow.
2. **Preview** ![Preview button](../../assets/construct3/icon-preview.png). Catch stars: Score goes up. Catch a bomb: Lives goes down and the basket blinks. Catch three bombs: the game starts over.

- [ ] Catching a star adds 1; catching a bomb takes a life and the basket blinks
- [ ] After 3 bombs the game restarts with Score 0 and Lives 3

## Part 6 · Faster and faster

| Condition | Action |
| --- | --- |
| System → **Every X seconds** → 5 | System → **Add to** → FallSpeed, 15 |

1. Make the event from the table.
2. **Preview** ![Preview button](../../assets/construct3/icon-preview.png) and play for a minute. Every 5 seconds new stars and bombs fall a little faster: 150, 165, 180… After a minute they're nearly twice as fast.

- [ ] After a minute, things fall clearly faster than at the start

## Part 7 · Save your game

1. **Menu** ![Menu button](../../assets/construct3/icon-menu-button.png) **→ Project → Save as** → `Catcher yourname`: **Cloud save** if logged in, **Download a copy** as a guest.
2. Test it phone-shaped: **Preview** ![Preview button](../../assets/construct3/icon-preview.png), click the game, press **F12**, then **Ctrl + Shift + M**. Pick a phone in **Dimensions**, leave it upright (don't click Rotate), and press **F5**, as in [Lesson 10.5, Part 2](../play-on-phone/#part2). Drag the grey circle to slide the basket. To play it on a real phone, export it as in [Lesson 10.5, Part 3](../play-on-phone/#part3) when your teacher asks.
3. **To hand in:** **Menu** ![Menu button](../../assets/construct3/icon-menu-button.png) **→ Project → Save as → Download a copy**, upload the .c3p to [Google Classroom](https://classroom.google.com/).

- [ ] The game is saved as Catcher
- [ ] In the upright phone-shaped preview, dragging the grey circle slides the basket
- [ ] The .c3p file is uploaded to Google Classroom

## Extra · Finished early?

Optional. More to catch, more to dodge.

1. Double-click **Every 0.8 seconds** and change it to **0.6**. Double-click **Every 2.0 seconds** and change it to **1.5**.
2. Preview. Is it still fair? Adjust until it's hard but fun, and write down your final numbers for Lesson 24.

## Troubleshooting

| Problem | Fix |
| --- | --- |
| The layout is wide, not tall | The viewport was typed 640 × 360. Click the project's name at the top of the Project Bar and set **Viewport size** to **360 × 640** (Part 1). |
| Stars fall but go through the basket | The catch event starts with Star or names the wrong object (5B). |
| Stars stop getting faster | **Set speed** uses 150 instead of `FallSpeed` (Part 4). |
| A star slides off to the right at the start | A pattern is still on the layout. Park it at **-100, -100** (Part 3). |
| After a restart, it's still fast | **Set value FallSpeed 150** is missing from Lives ≤ 0 (5C). |
| The basket doesn't blink | Basket is missing the **Flash** behaviour (Part 2). |
