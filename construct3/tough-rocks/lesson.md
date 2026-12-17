---
title: Space Shooter 4: Tough Rocks
program: Construct 3
foldintro: yes
demolink: ../demos/space-shooter/
blurb: Give every rock its own Health with an instance variable, so each one takes 3 hits and flashes when it's hit. Then give the ship 3 lives so a crash isn't the end. About one class period.
---
One hit is too easy. In this lesson every rock gets its own **Health**, an **instance variable**: a number that each rock keeps for itself. A laser takes 1 off the rock it hits and makes it flash; only when that rock's Health reaches 0 does it break, with the sparks and +1 from Lesson 19. Then the ship gets 3 lives, the same way the platformer did. These steps are for Construct 3 in the browser ([editor.construct.net](https://editor.construct.net/)).

**Space Shooter series:** [17 A Ship That Fires](../space-ship-fires/) · [18 Falling Rocks](../falling-rocks/) · [19 Explosions](../explosions/) · 20 Tough Rocks (this lesson)

### About this lesson

- **Learning objective:** We are learning to give each copy of an object its own number to track, like health.
- **Prior knowledge:** [Construct 3 Lesson 19: Explosions](../explosions/) (your Space game with sparks and +1). From [Lesson 7](../three-lives/): **Flash**, a **Lives** variable and **Compare variable**.
- **File you need:** your Space game from Lesson 19. No new pictures.
- **Time:** about one class period.

### Success criteria

- I can open my saved Space game.
- I can give the Rock object a Health instance variable and the Flash behaviour.
- I can make a laser take 1 Health from the rock it hits.
- I can break a rock only when its own Health reaches 0.
- I can give the ship 3 lives and restart when they run out.
- I can save my game as a new file and hand it in.

### Key vocabulary

| Word | Meaning |
| --- | --- |
| **Instance variable** | A number (or text) that every copy of an object has its own version of. Each rock has its own Health. |
| **Compare instance variable** | A condition that checks an instance variable, and picks only the copies that match, like "rocks with Health ≤ 0". |
| **Picking** | Which copies of an object an event works on. A condition picks them; the actions then only change those. |

### Colour key

| Colour | Meaning |
| --- | --- |
| Green | Safe to change. Only changes how it looks. |
| Amber | Changes how the game plays. Use the value given first, then try your own. |
| Red | Uses part of the free-edition event limit, or breaks the game if it's wrong. |

The rock's **Health 3** and the ship's **Lives 3** are amber. Moving the effects out of the laser event into the new **Health ≤ 0** event (Part 4) is red: if they stay, every hit explodes. The game has **7 events** after this lesson.

### Where things are

Same places as in [Lesson 19](../explosions/): **Layout 1** ![Layout icon: a green window](../../assets/construct3/icon-layout.png) and **Event sheet 1** ![Event sheet icon](../../assets/construct3/icon-event-sheet.png) tabs along the top of the middle area, **Properties Bar** on the left, **Project Bar** top-right, **Behaviors** link and **Instance variables** link in the Properties Bar, **Preview** ![Preview button](../../assets/construct3/icon-preview.png) on the main toolbar.

![Where the panels are | Where the panels are in Construct 3: Properties Bar on the left, main toolbar and the Layout 1 and Event sheet 1 tabs along the top, the Layout in the middle, the Asset Browser along the bottom, the Project Bar top right and the Layers Bar bottom right](../../assets/construct3/shots/panel-locations.png)

```brief
Part 1 · Open your game
1 · Open | Menu → Project → Open | Your Lesson 19 Space game
Part 2 · Health for every rock
2 · Rock | Instance variables → Add: Health · Number · 3 | Behaviors → Add Flash
Part 3 · A hit takes 1
3 · Laser hits Rock | Keep: Laser Destroy | New: Rock Subtract 1 from Health · Rock Flash 0.05, 0.05, 0.3 | Delete the other 6 actions
Part 4 · Break at 0
4 · New event | Rock Compare instance variable Health ≤ 0 | Spawn Sparks · Spawn PlusText · PlusText angle 270 · Rock Destroy · Add 1 to Score · ScoreText
Part 5 · Three lives
5A · Lives | Global Lives 3 · Text LivesText 440, 6 · 190 × 30 · Lives: 3 · font 18 · white
5B · Crash | Ship On collision with Rock: Rock Destroy · Subtract 1 from Lives · LivesText "Lives: " & Lives · Ship Spawn Sparks
5C · Out | System Compare variable Lives ≤ 0 | Set value Score 0 · Set value Lives 3 · Restart layout
Part 6 · Save as a new game
6 · Save as | Menu → Project → Save as | Download a copy → Google Classroom
Extra · Finished early? (optional)
Mixed rocks | Create event: Rock Set Health to choose(1, 2, 3)
```

## Part 1 · Open your game

1. Go to [editor.construct.net](https://editor.construct.net/) (log in first if you used a cloud save).
2. **Menu** ![Menu button](../../assets/construct3/icon-menu-button.png) **→ Project → Open**, pick your Space game from Lesson 19.
3. **Preview** ![Preview button](../../assets/construct3/icon-preview.png): rocks burst into sparks. Close the preview tab.

- [ ] Your Space game is open
- [ ] Preview works

## Part 2 · Health for every rock

| Rock | Value |
| --- | --- |
| Instance variable | **Health** · Number · Initial value **3** |
| Behavior | Flash |

Quick notes: every rock that **Create object** makes starts with Health 3, and each keeps its own count.

1. Hold **Ctrl** and scroll the mouse wheel down over the layout to zoom out until you see the pattern rock waiting at -100, -100, outside the top-left corner. Click it. The Properties Bar shows **Rock**.
2. Find **Instance variables** in the Properties Bar and click its blue link (beside **Add / edit**). The **Instance Variables** window opens. Click **Add new instance variable**.
3. Type **Health** in **Name**, keep **Type** on **Number**, type **3** in **Initial value**, and click **OK**. The window lists **Health**. Close it.
4. Click the blue **Behaviors** link → **Add new behavior** → **Flash** → **Add**. Close the window. Rock behaviors lists Bullet, Destroy outside layout and Flash.

- [ ] Rock has an instance variable **Health = 3**
- [ ] Rock behaviors lists **Flash**

## Part 3 · A hit takes 1

The **Laser On collision with Rock** event breaks the rock straight away. Now it only takes 1 Health and flashes the rock. Its spawn, destroy and score actions move to a new event in Part 4.

| Laser On collision with Rock | Before (Lesson 19) | After |
| --- | --- | --- |
| Actions | Laser Destroy · Spawn Sparks · Spawn PlusText · PlusText angle 270 · Rock Destroy · Add 1 to Score · ScoreText Set text | Laser → **Destroy** · Rock → **Subtract from** → Health, **1** · Rock → **Flash** → 0.05, 0.05, 0.3 |

1. Click the **Event sheet 1** ![Event sheet icon](../../assets/construct3/icon-event-sheet.png) tab and find **Laser On collision with Rock**.
2. Click each of these actions and press **Delete**: Spawn Sparks, Spawn PlusText, PlusText Set angle of motion, Rock Destroy, Add 1 to Score, ScoreText Set text. Only **Laser → Destroy** is left. (You make them again in Part 4.)
3. **Add action** → **Rock** → **Subtract from** (in the **Instance variables** group) → Instance variable **Health**, Value **1** → **Done**.
4. **Add action** → **Rock** → **Flash** → On time **0.05**, Off time **0.05**, Duration **0.3** → **Done**.
5. **Preview** ![Preview button](../../assets/construct3/icon-preview.png). Shoot a rock: it blinks but keeps falling. Rocks no longer break; Part 4 fixes that.

> **What changed:** **Rock** here means only the rock this laser hit: the collision **picked** it. The other rocks on screen keep their own Health.

- [ ] Laser On collision with Rock has 3 actions: Laser Destroy, Subtract 1 from Health, Flash
- [ ] In Preview a hit rock flashes and keeps falling

## Part 4 · Break at 0

| Condition | Actions, in order |
| --- | --- |
| Rock → **Compare instance variable** → Health **≤** 0 | Rock → Spawn another object → Sparks, Layer 0, Image point 0 |
| | Rock → Spawn another object → PlusText, Layer 0, Image point 0 |
| | PlusText → Set angle of motion → 270 |
| | Rock → Destroy |
| | System → Add to → Score, 1 |
| | ScoreText → Set text → `"Score: " & Score` |

Quick notes: the same six actions you just deleted, now in an event that only picks rocks whose own Health is 0 or less.

1. **Add event** → **Rock** → **Compare instance variable** → Instance variable **Health**, Comparison **≤**, Value **0** → **Done**. The event reads **Rock Health ≤ 0**.
2. Add the six actions from the table, in order, as in [Lesson 19, Part 4](../explosions/#part4) and [Lesson 18, step 4B](../falling-rocks/#part4).
3. **Preview** ![Preview button](../../assets/construct3/icon-preview.png). Each rock takes three hits: blink, blink, then it bursts into sparks with a +1. Two rocks on screen keep separate counts.

- [ ] **Rock Health ≤ 0** has the 6 actions
- [ ] In Preview each rock breaks on its third hit

## Part 5 · Three lives

### 5A · Lives and LivesText

| Object or variable | Value |
| --- | --- |
| Global variable **Lives** | Number, 3 |
| Text **LivesText** | Position 440, 6 · Size 190, 30 · Text `Lives: 3` · font size 18 · Color white |

1. On Event sheet 1, right-click → **Add global variable** → **Lives**, Number, **3** → **OK**.
2. On Layout 1, insert a **Text** named **LivesText** with the values from the table. **Lives: 3** shows at the top-right.

### 5B · A crash costs a life

| Ship On collision with Rock | Before (Lesson 18) | After |
| --- | --- | --- |
| Actions | Set value Score 0 · Restart layout (and Spawn Sparks if you did the Lesson 19 Extra) | Rock → **Destroy** · System → **Subtract from** → Lives, 1 · LivesText → **Set text** → `"Lives: " & Lives` · Ship → **Spawn another object** → Sparks, Layer 0, Image point 0 |

1. Find **Ship On collision with Rock**. Click each of its actions and press **Delete**, until it has none.
2. Add the four actions from the After column, in order. The rock that hit the ship disappears, so it can't hit again.

### 5C · Out of lives

| Condition | Actions, in order |
| --- | --- |
| System → **Compare variable** → Lives **≤** 0 | System → Set value → Score, 0 |
| | System → Set value → Lives, 3 |
| | System → Restart layout |

1. **Add event** → **System** ![System icon: a blue gear](../../assets/construct3/icon-system.png) → **Compare variable** → **Lives**, **≤**, **0**. Add the three actions, as in [Lesson 7, Part 5](../three-lives/#part5).
2. **Preview** ![Preview button](../../assets/construct3/icon-preview.png). Let three rocks hit the ship. Each crash bursts and takes a life; the third restarts with **Score: 0** and **Lives: 3**.

- [ ] **Lives: 3** shows at the top-right in white
- [ ] A crash takes one life, removes that rock and bursts sparks
- [ ] Losing the third life restarts with Score 0 and Lives 3

## Part 6 · Save as a new game

1. **Menu** ![Menu button](../../assets/construct3/icon-menu-button.png) **→ Project → Save as**, new name (for example `Space tough yourname`): **Cloud save** if logged in, **Download a copy** as a guest.
2. Test it phone-shaped: **Preview** ![Preview button](../../assets/construct3/icon-preview.png), click the game, press **F12**, then **Ctrl + Shift + M**. Pick a phone in **Dimensions**, click **Rotate** so it's sideways, and press **F5**, as in [Lesson 10.5, Part 2](../play-on-phone/#part2). Drag the grey circle to steer the ship. To play it on a real phone, export it as in [Lesson 10.5, Part 3](../play-on-phone/#part3) when your teacher asks.
3. **To hand in:** **Menu** ![Menu button](../../assets/construct3/icon-menu-button.png) **→ Project → Save as → Download a copy**, upload the .c3p to [Google Classroom](https://classroom.google.com/).

- [ ] The game is saved with a new name
- [ ] In the phone-shaped preview, the rocks take 3 hits and a crash costs a life
- [ ] The .c3p file is uploaded to Google Classroom

## Extra · Finished early?

Optional. Rocks of different toughness.

1. Find the **Every 1.0 seconds** event that creates rocks. **Add action** → **Rock** → **Set value** (Instance variables group) → **Health** → `choose(1, 2, 3)` → **Done**. It goes after Set angle of motion.
2. Preview. Some rocks break in one hit, some take two or three. `choose` picks one of the numbers at random.

## Troubleshooting

| Problem | Fix |
| --- | --- |
| Rocks still break on the first hit | The old Rock Destroy is still in the laser event. Delete it (Part 3). |
| Rocks never break | The **Health ≤ 0** event is missing, or compares a global variable instead of Rock's instance variable (Part 4). |
| Rocks don't flash | Rock is missing the **Flash** behaviour (Part 2) or the Flash action (Part 3). |
| A crashed rock keeps falling past the ship | **Rock → Destroy** is missing from the crash event (5B). |
| Instance variables link isn't there | Click the pattern rock first, so the Properties Bar shows Rock (Part 2, step 1). |
