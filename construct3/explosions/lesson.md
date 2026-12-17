---
title: Space Shooter 3: Explosions
program: Construct 3
foldintro: yes
demolink: ../demos/space-shooter/
blurb: When a laser breaks a rock, a burst of sparks flies out with a Particles object and a small "+1" floats up and fades away with the Fade behaviour. About one class period.
---
Breaking a rock should feel good. You add a **Particles** ![Particles object: a cluster of dots](../../assets/construct3/icon-particles.png) object that throws out a one-time burst of your Piskel sparks, and a **+1** text that drifts up and fades out. Both are spawned by the rock in the laser-hits-rock event you already have, so the game still has 5 events. These steps are for Construct 3 in the browser ([editor.construct.net](https://editor.construct.net/)).

@figure ../../piskel/lesson-10-rock-spark/img/spark-big.png The spark you bring in. Particles scatters dozens of copies of it.

**Space Shooter series:** [17 A Ship That Fires](../space-ship-fires/) · [18 Falling Rocks](../falling-rocks/) · 19 Explosions (this lesson) · [20 Tough Rocks](../tough-rocks/)

### About this lesson

- **Learning objective:** We are learning to add visual effects that show the player something happened.
- **Prior knowledge:** [Construct 3 Lesson 18: Falling Rocks](../falling-rocks/) (your Space game, the laser-hits-rock event, Spawn another object, parking a pattern object outside the layout).
- **File you need:** your Space game from Lesson 18, and **spark.png** from [Piskel Lesson 10: Space Rock and Spark](../../piskel/lesson-10-rock-spark/) (4 × 4).
- **Time:** about one class period.

### Success criteria

- I can open my saved Space game.
- I can set up a Particles object that makes one burst of sparks.
- I can set up a +1 text that floats up and fades away.
- I can spawn both when a laser breaks a rock.
- I can save my game as a new file and hand it in.

### Key vocabulary

| Word | Meaning |
| --- | --- |
| **Particles** ![Particles object: a cluster of dots](../../assets/construct3/icon-particles.png) | An object that throws out many tiny copies of one picture, for sparks, smoke or rain. |
| **One-shot** | A Particles type that makes one burst, then removes itself. |
| **Spray cone** | How wide the particles spread, in degrees. 360 sprays in every direction. |
| **Fade** | A behaviour that fades an object out (and in) over a few seconds, then can destroy it. |
| **Juice** | Game-maker slang for small effects (sparks, sounds, shakes) that make actions feel good. |

### Asset library

| Picture | File | What it is | From |
| --- | --- | --- | --- |
| ![Spark](../../piskel/lesson-10-rock-spark/img/spark.png) | [spark.png](../../piskel/lesson-10-rock-spark/img/spark.png) | Spark (4 × 4) | [Piskel Lesson 10](../../piskel/lesson-10-rock-spark/) |

### Colour key

| Colour | Meaning |
| --- | --- |
| Green | Safe to change. Only changes how it looks. |
| Amber | Changes how the game plays or runs. Use the value given first. |
| Red | Breaks the game if it's wrong. |

The Particles **Rate 30** (Part 2) is amber: hundreds of particles at once can slow a phone down. **Type One-shot** (Part 2) is red: Continuous spray never stops and never removes itself.

### Where things are

Same places as in [Lesson 18](../falling-rocks/): **Layout 1** ![Layout icon: a green window](../../assets/construct3/icon-layout.png) and **Event sheet 1** ![Event sheet icon](../../assets/construct3/icon-event-sheet.png) tabs along the top of the middle area, **Properties Bar** on the left, **Project Bar** top-right, **Behaviors** link in the Properties Bar, **Preview** ![Preview button](../../assets/construct3/icon-preview.png) on the main toolbar.

![Where the panels are | Where the panels are in Construct 3: Properties Bar on the left, main toolbar and the Layout 1 and Event sheet 1 tabs along the top, the Layout in the middle, the Asset Browser along the bottom, the Project Bar top right and the Layers Bar bottom right](../../assets/construct3/shots/panel-locations.png)

```brief
Part 1 · Open your game
1 · Open | Menu → Project → Open | Your Lesson 18 Space game
Part 2 · The sparks
2 · Sparks | Insert Particles named Sparks · Image: spark.png | One-shot · Rate 30 · Spray cone 360 · Speed 150 · Size 8 · Timeout 0.6 | Park it at -100, -100
Part 3 · The +1
3 · PlusText | Text +1 · 40 × 20 · font 14 · white | Bullet Speed 40 · Set angle off · Fade: Wait 0.2 · Fade out 0.6 · Destroy on | Park it at -100, -100
Part 4 · Spawn them
4 · Laser hits Rock | Rock Spawn Sparks · Rock Spawn PlusText | PlusText Set angle of motion 270 · drag above Rock Destroy
Part 5 · Save as a new game
5 · Save as | Menu → Project → Save as | Download a copy → Google Classroom
Extra · Finished early? (optional)
Crash burst | Ship On collision with Rock: Ship Spawn Sparks (above Restart layout)
```

## Part 1 · Open your game

1. Go to [editor.construct.net](https://editor.construct.net/) (log in first if you used a cloud save).
2. **Menu** ![Menu button](../../assets/construct3/icon-menu-button.png) **→ Project → Open**, pick your Space game from Lesson 18.
3. **Preview** ![Preview button](../../assets/construct3/icon-preview.png): rocks fall and break. Close the preview tab.

- [ ] Your Space game is open
- [ ] Preview works

## Part 2 · The sparks

| Sparks (Particles) | Value |
| --- | --- |
| Image | spark.png |
| Type | One-shot |
| Rate | 30 |
| Spray cone | 360 |
| Speed | 150 |
| Size | 8 |
| Timeout | 0.6 |

Leave the other Particles settings as they are.

Quick notes: one burst of 30 sparks, 8 pixels each (the 4 × 4 spark doubled), flying out in every direction at 150 pixels a second and fading over 0.6 seconds.

1. Double-click the layout → **Particles** ![Particles object: a cluster of dots](../../assets/construct3/icon-particles.png) (under **General**, or search **Particles** ![Particles object: a cluster of dots](../../assets/construct3/icon-particles.png)) → Name **Sparks** → **Insert** → click the layout. A Particles object appears, spraying a default picture.
2. In the **Properties Bar**, find **Image** and click it. The image editor opens. Click **Load an image from a file** (folder icon) → **spark.png**. Close the editor.
3. Set **Type** to **One-shot**, then type **Rate 30**, **Spray cone 360**, **Speed 150**, **Size 8** and **Timeout 0.6**.
4. Type **Position -100, -100** for Sparks. It moves outside the layout as the pattern: at the start it bursts once where nobody sees it.

- [ ] Object types lists **Sparks** (Particles) with the settings above
- [ ] The pattern Sparks waits at -100, -100

## Part 3 · The +1

| PlusText | Value |
| --- | --- |
| Text | +1 |
| Size | 40, 20 |
| Font size | 14 |
| Color | white |
| Bullet → Speed · Set angle | 40 · unticked |
| Fade → Fade in time · Wait time · Fade out time · Destroy | 0 · 0.2 · 0.6 · on |

Quick notes: the +1 drifts up slowly, stays for 0.2 seconds, fades out over 0.6 seconds and removes itself.

1. Insert a **Text** named **PlusText**. Type `+1` in **Text**, **Size 40, 20**, font size **14**, **Color** white.
2. **Behaviors** → add **Bullet** ![Bullet icon](../../assets/construct3/icon-bullet.png), then **Fade** (General group). Close the window.
3. Under **Bullet** ![Bullet icon](../../assets/construct3/icon-bullet.png): **Speed 40**, untick **Set angle**. Under **Fade**: **Fade in time 0**, **Wait time 0.2**, **Fade out time 0.6**, **Destroy** on (after fade-out).
4. Type **Position -100, -100** for PlusText. It waits outside the layout as the pattern, and fades away on its own at the start.

- [ ] Object types lists **PlusText** with Bullet and Fade
- [ ] The pattern PlusText waits at -100, -100

## Part 4 · Spawn them

You add three actions to the **Laser On collision with Rock** event from [Lesson 18, step 4B](../falling-rocks/#part4), and move them above **Rock → Destroy**, so the rock makes its effects before it's removed.

| Laser On collision with Rock | Actions, in order (new ones in bold) |
| --- | --- |
| 1 | Laser → Destroy |
| 2 | **Rock → Spawn another object → Sparks, Layer 0, Image point 0** |
| 3 | **Rock → Spawn another object → PlusText, Layer 0, Image point 0** |
| 4 | **PlusText → Set angle of motion (Bullet) → 270** |
| 5 | Rock → Destroy |
| 6 | System → Add 1 to Score |
| 7 | ScoreText → Set text |

1. Click the **Event sheet 1** ![Event sheet icon](../../assets/construct3/icon-event-sheet.png) tab and find **Laser On collision with Rock**.
2. **Add action** → **Rock** → **Spawn another object** → **Sparks**, Layer **0**, Image point **0** → **Done**. It's added at the bottom of the event.
3. **Add action** → **Rock** → **Spawn another object** → **PlusText**, Layer **0**, Image point **0** → **Done**.
4. **Add action** → **PlusText** → **Set angle of motion** → **270** → **Done**.
5. Drag the three new actions, one at a time, up so they sit between **Laser → Destroy** and **Rock → Destroy**, in the order of the table. Each one shows a line where it will drop.
6. **Preview** ![Preview button](../../assets/construct3/icon-preview.png). Shoot a rock. Sparks burst out in a ring and fade, and a white **+1** floats up and fades away.

> **Pick the right one:** spawn from the **Rock**, not the Laser or the Ship, so the burst appears where the rock was.

- [ ] The event has 7 actions in the table's order
- [ ] In Preview, each broken rock bursts into sparks and shows a floating +1

## Part 5 · Save as a new game

1. **Menu** ![Menu button](../../assets/construct3/icon-menu-button.png) **→ Project → Save as**, new name (for example `Space boom yourname`): **Cloud save** if logged in, **Download a copy** as a guest.
2. **To hand in:** **Menu** ![Menu button](../../assets/construct3/icon-menu-button.png) **→ Project → Save as → Download a copy**, upload the .c3p to [Google Classroom](https://classroom.google.com/).

- [ ] The game is saved with a new name
- [ ] The .c3p file is uploaded to Google Classroom

## Extra · Finished early?

Optional. A burst when the ship crashes too.

1. Find **Ship On collision with Rock**. **Add action** → **Ship** → **Spawn another object** → **Sparks**, Layer **0**, Image point **0**.
2. Drag it above **Set value Score 0**. Preview and crash. (The restart comes very quickly, so the burst is brief; Lesson 20 adds lives, and then you'll see it properly.)

## Troubleshooting

| Problem | Fix |
| --- | --- |
| Sparks spray forever | **Type** is Continuous spray. Set it to **One-shot** (Part 2). |
| Sparks burst in the middle at the start | The pattern Sparks is still on the layout. Type **Position -100, -100** (Part 2, step 4). |
| The sparks are the default picture | Load **spark.png** through the **Image** property (Part 2, step 2). |
| The +1 flies sideways | **Set angle of motion 270** is missing (Part 4). |
| The +1 never disappears | Fade's **Destroy** is off, or Fade out time is 0 (Part 3). |
| Nothing appears when a rock breaks | Check the three new actions spawn from **Rock** (not Laser or Ship) and are in the table's order (Part 4). |
| The game stutters | **Rate** is too high. Keep it at **30** (Part 2). |
