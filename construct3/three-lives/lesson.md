---
title: Three Lives and a Flash
program: Construct 3
foldintro: yes
demolink: ../demos/platformer/
blurb: Give the player 3 lives shown with a heart. Touching the slime costs a life and makes the player flash, and while it flashes it can't be hurt. Out of lives, the level starts over. About one class period.
---
Right now one touch of the slime sends you back to the start. In this lesson the player gets **3 lives**. A hit takes one away and makes the player blink for 2 seconds, and while it blinks the slime can't hurt it again. When the lives run out, the level starts over. These steps are for Construct 3 in the browser ([editor.construct.net](https://editor.construct.net/)).

@figure ../../piskel/lesson-05-heart-and-flag/img/heart-big.png The heart you bring in, shown 6 times bigger.

**Platformer series:** [0 Jump and Fall](../platformer/) · [1 Outside Assets](../platformer-outside-assets/) · [2 Face the Way You Run](../face-the-way-you-run/) · [3 Jump-thru](../jump-thru-moving-platforms/) · [5 Coins](../collect-coins/) · [6 Slime](../slime-enemy/) · 7 Lives (this lesson) · [8 Scrolling](../scrolling-level/) · [9 You Win](../flag-you-win/) · [10 Title and Game Over](../title-game-over/) · [11 Touch Buttons](../touch-buttons/) · [12 Sound](../sound-effects/) · [13 Best Score](../best-score/)

### About this lesson

- **Learning objective:** We are learning to give the player lives, and to use a behaviour and an upside-down (inverted) condition so the player can't be hurt twice at once.
- **Prior knowledge:** [Construct 3 Lesson 6: A Slime Enemy](../slime-enemy/) (the slime event, Set value, Restart layout)
- **File you need:** your slime platformer from Lesson 6, and **heart.png** from [Piskel Lesson 5: Heart and Goal Flag](../../piskel/lesson-05-heart-and-flag/) (16 × 16).
- **Time:** about one class period.

### Success criteria

- I can open my saved slime platformer.
- I can show the lives on screen with a heart and a Lives variable.
- I can give the player the Flash behaviour.
- I can make the slime take a life only when the player isn't flashing.
- I can start the level over when the lives run out.
- I can save my game as a new file and hand it in.

### Key vocabulary

| Word | Meaning |
| --- | --- |
| **Flash** | A behaviour that makes an object blink on and off for a number of seconds. |
| **Is flashing** | A condition that is true while the Flash is still blinking. |
| **Invert** | Turns a condition upside down, so it's true when it would be false. Inverted **Is flashing** means "is **not** flashing". It shows a red ✗ (a "not" sign) beside the condition. |
| **Is overlapping** | A condition that is true the whole time two objects touch, not just at the first moment like On collision. |
| **Subtract from** | A System action that takes a number away from a variable. |

### Asset library

| Picture | File | What it is | From |
| --- | --- | --- | --- |
| ![The example heart](../../piskel/lesson-05-heart-and-flag/img/heart.png) | [heart.png](../../piskel/lesson-05-heart-and-flag/img/heart.png) | Heart, 16 × 16 | [Piskel Lesson 5: Heart and Goal Flag](../../piskel/lesson-05-heart-and-flag/) |
| ![The example slime](../../piskel/lesson-04-slime-enemy/img/slime.png) | [slime.png](../../piskel/lesson-04-slime-enemy/img/slime.png) | Slime, 2 frames (32 × 16) | [Piskel Lesson 4: Slime Enemy](../../piskel/lesson-04-slime-enemy/) |

No slime game yet? Do [Lesson 6](../slime-enemy/) first.

### Colour key

| Colour | Meaning |
| --- | --- |
| Green | Safe to change. Only changes how it looks. |
| Amber | Changes how the game plays. Use the value given first, then try your own. |
| Red | Uses part of the free-edition event limit, or breaks the game if it's wrong. |

The **Flash times** (Part 4) are amber. Deleting the old slime event and the **Invert** (Part 4) are red: without the ✗ the slime never hurts you, and without the Is flashing condition all 3 lives go in one touch.

### Where things are

Same places as in [Lesson 6](../slime-enemy/): **Layout 1** ![Layout icon: a green window](../../assets/construct3/icon-layout.png) and **Event sheet 1** ![Event sheet icon](../../assets/construct3/icon-event-sheet.png) tabs along the top of the middle area, **Properties Bar** on the left, **Project Bar** (Object types) top-right, **Behaviors** link in the Properties Bar, **Preview** ![Preview button](../../assets/construct3/icon-preview.png) on the main toolbar.

![Where the panels are | Where the panels are in Construct 3: Properties Bar on the left, main toolbar and the Layout 1 and Event sheet 1 tabs along the top, the Layout in the middle, the Asset Browser along the bottom, the Project Bar top right and the Layers Bar bottom right](../../assets/construct3/shots/panel-locations.png)

```brief
Part 1 · Open your platformer
1 · Open | Menu → Project → Open | Your Lesson 6 slime game
Part 2 · Lives on screen
2A · Variable | Add global variable | Lives · Number · 3
2B · Heart | Drag heart.png onto the layout | Position 46, 116 · Size 32 × 32
2C · Text | Text named LivesText | 70, 86 · 300 × 60 · Lives: 3 · font 36
Part 3 · The Flash behaviour
3 · Flash | Player → Behaviors → Add Flash | No settings
Part 4 · A hit costs a life
4A · Delete old | Delete Player On collision with Slime
4B · New event | Player Is overlapping Slime · Player Is flashing (Invert ✗) | Subtract 1 from Lives · LivesText "Lives: " & Lives · Player Flash 0.1, 0.1, 2
Part 5 · Out of lives
5 · New event | System Compare variable Lives ≤ 0 | Set value Score 0 · Set value Lives 3 · Restart layout
Part 6 · Save as a new game
6 · Save as | Menu → Project → Save as | Download a copy → Google Classroom
Extra · Finished early? (optional)
Falling costs a life | Event 1: add Subtract 1 from Lives · LivesText Set text
```

## Part 1 · Open your platformer

1. Go to [editor.construct.net](https://editor.construct.net/) (log in first if you used a cloud save).
2. **Menu** ![Menu button](../../assets/construct3/icon-menu-button.png) **→ Project → Open**, pick your slime game from Lesson 6. It opens on the **Layout 1** ![Layout icon: a green window](../../assets/construct3/icon-layout.png) tab.
3. **Preview** ![Preview button](../../assets/construct3/icon-preview.png): touching the slime restarts the level. Close the preview tab.

- [ ] Your slime platformer is open
- [ ] Preview works and the slime still restarts the level

## Part 2 · Lives on screen

The lives go under the coin counter: a heart picture and the words **Lives: 3**.

### 2A · The Lives variable

| Global variable | Type | Initial value |
| --- | --- | --- |
| Lives | Number | 3 |

1. Click the **Event sheet 1** ![Event sheet icon](../../assets/construct3/icon-event-sheet.png) tab. Right-click an empty part of the sheet and choose **Add global variable**.
2. Type **Lives**, keep **Number**, type **3** in **Initial value**, click **OK**. **Global number Lives = 3** appears under Score at the top of the sheet.

### 2B · The heart

| heart | Value |
| --- | --- |
| Position | 46, 116 |
| Size | 32, 32 |

1. Click the **Layout 1** ![Layout icon: a green window](../../assets/construct3/icon-layout.png) tab. Open your Downloads folder beside Construct and drag **heart.png** onto the layout. It becomes a sprite called **heart** under **Object types** (Project Bar, top-right panel), at its tiny real size.
2. In the **Properties Bar** (left side panel), type **Position 46, 116** and **Size 32, 32**. The heart sits just under **Coins: 0**, at the left edge.

### 2C · The LivesText object

| LivesText | Value |
| --- | --- |
| Position | 70, 86 |
| Size | 300, 60 |
| Text | Lives: 3 |
| Font size | 36 |

1. Double-click an empty part of the layout, choose **Text**, type **LivesText** in **Name**, click **Insert**, click on the layout.
2. Type **Position 70, 86** and **Size 300, 60**. Type `Lives: 3` in **Text**, and **36** in the font size box under **Font**, the same as CoinText in [Lesson 5, step 3B](../collect-coins/#part3).
3. **Preview** ![Preview button](../../assets/construct3/icon-preview.png). **Lives: 3** sits to the right of the heart, under **Coins: 0**.

- [ ] Event sheet 1 shows **Global number Lives = 3**
- [ ] The heart and **Lives: 3** show under the coin counter in Preview

## Part 3 · The Flash behaviour

**Flash** makes the player blink. On its own it does nothing; an action in Part 4 starts the blinking.

1. On the **Layout 1** ![Layout icon: a green window](../../assets/construct3/icon-layout.png) tab, click the **player**. Check the top of the Properties Bar says **Player**.
2. Click the blue **Behaviors** link (Properties Bar, **Behaviors** group). The window reads **Player behaviors** and lists **Platform** ![Platform behaviour icon: an orange running figure](../../assets/construct3/icon-platform-behavior.png) (and any others you added). Click **Add new behavior**.
3. Find **Flash** (in the **General** group, or type **Flash** in the **Search** box at the top-right). Click it, then **Add**. **Player behaviors** now also lists **Flash**. Close the window with its **X**.
4. **Preview** ![Preview button](../../assets/construct3/icon-preview.png). Nothing changes yet. That's expected.

- [ ] Player behaviors lists **Flash**

## Part 4 · A hit costs a life

The Lesson 6 event restarts the level on the first touch. You replace it with one that takes a life and starts the blinking, but only if the player **isn't** already blinking.

### 4A · Delete the old slime event

1. Click the **Event sheet 1** ![Event sheet icon](../../assets/construct3/icon-event-sheet.png) tab. Click the left edge of the event **Player On collision with Slime** (the narrow area to the left of the condition). The whole event turns highlighted.
2. Press **Delete** on the keyboard. The event and its two actions disappear.

### 4B · The new hit event

| Conditions (both) | Actions, in order |
| --- | --- |
| Player → **Is overlapping another object** → Slime | System → **Subtract from** → Lives, **1** |
| Player → Flash → **Is flashing**, then **Invert** it (red ✗) | LivesText → **Set text** → `"Lives: " & Lives` |
| | Player → **Flash** → On time **0.1**, Off time **0.1**, Duration **2** |

Quick notes: Is overlapping, not On collision · invert Is flashing · the Flash action makes the player blink 5 times a second for 2 seconds.

1. Click **Add event**. Double-click **Player**, then **Is overlapping another object** (no green arrow; it isn't a trigger). Pick **Slime**, click **Done**. The event reads **Player is overlapping Slime**.
2. Right-click that condition and choose **Add another condition**. Double-click **Player**, find the **Flash** group and double-click **Is flashing**. It's added under the first condition: **Player is flashing**.
3. Right-click **Player is flashing** and choose **Invert**. A red ✗ appears in front of it. Now it means *Player is NOT flashing*.
4. Click **Add action** on this event. **System** ![System icon: a blue gear](../../assets/construct3/icon-system.png) → **Subtract from** (Global & local variables). Pick **Lives**, type **1**, **Done**.
5. **Add action** → **LivesText** → **Set text**. Type `"Lives: " & Lives` and click **Done**.
6. **Add action** → **Player** → **Flash** (in the **Flash** group). Type **0.1** in **On time**, **0.1** in **Off time** and **2** in **Duration**. Click **Done**. The event now has 2 conditions and 3 actions.
7. **Preview** ![Preview button](../../assets/construct3/icon-preview.png). Walk into the slime. The counter drops to **Lives: 2** and the player blinks for 2 seconds. Stay in the slime: after the blinking stops, you lose another life.

> **Pick the right one:** use **Is overlapping another object**, not **On collision with another object**. On collision happens only at the first moment of touching, so a player still standing in the slime after the blinking ends would never be hurt again.

> **What changed with Invert:** without the ✗, the event would need the player to be flashing already, so the first hit would never happen. With Is overlapping and no "not flashing" check, the event runs every tick and all 3 lives vanish at once.

- [ ] The old **On collision with Slime** event is gone
- [ ] The new event has **Is overlapping Slime** and **✗ Is flashing**, with 3 actions
- [ ] In Preview, one touch takes one life and the player blinks for 2 seconds

## Part 5 · Out of lives

When Lives reaches 0, everything goes back to the start: Score to 0, Lives to 3, and the layout restarts. **Restart layout** puts the heart text back to **Lives: 3** but doesn't change the variables, so you set them first, the way you set Score in Lesson 6.

| Condition | Actions, in order |
| --- | --- |
| System → **Compare variable** → Lives **≤** 0 | System → **Set value** → Score, **0** |
| | System → **Set value** → Lives, **3** |
| | System → **Restart layout** |

1. Click **Add event** → **System** ![System icon: a blue gear](../../assets/construct3/icon-system.png) → **Compare variable** (Global & local variables). Pick **Lives**, choose **≤** (less or equal) in **Comparison**, type **0** in **Value**, **Done**. The event reads **Lives ≤ 0**.
2. **Add action** → **System** ![System icon: a blue gear](../../assets/construct3/icon-system.png) → **Set value**: **Score**, **0**, **Done**.
3. **Add action** → **System** ![System icon: a blue gear](../../assets/construct3/icon-system.png) → **Set value**: **Lives**, **3**, **Done**.
4. **Add action** → **System** ![System icon: a blue gear](../../assets/construct3/icon-system.png) → **Restart layout**. The event has 3 actions.
5. **Preview** ![Preview button](../../assets/construct3/icon-preview.png). Collect a coin, then let the slime hit you 3 times. On the third hit the level restarts with **Coins: 0** and **Lives: 3**.

- [ ] The new event reads **Lives ≤ 0** with 3 actions
- [ ] In Preview, the third hit restarts the level with Coins: 0 and Lives: 3

## Part 6 · Save as a new game

1. **Menu** ![Menu button](../../assets/construct3/icon-menu-button.png) **→ Project → Save as**, new name (for example `Platformer lives yourname`): **Cloud save** if logged in, **Download a copy** as a guest.
2. **To hand in:** **Menu** ![Menu button](../../assets/construct3/icon-menu-button.png) **→ Project → Save as → Download a copy**, upload the .c3p to [Google Classroom](https://classroom.google.com/).

- [ ] The game is saved with a new name
- [ ] The .c3p file is uploaded to Google Classroom

## Extra · Finished early?

Optional. Falling off the bottom costs a life too.

1. On **Event sheet 1** ![Event sheet icon](../../assets/construct3/icon-event-sheet.png), find **Event 1** from [Lesson 1](../platformer-outside-assets/#part4): **Player Y > 800** with Set position and Set vector Y.
2. **Add action** on it → **System** ![System icon: a blue gear](../../assets/construct3/icon-system.png) → **Subtract from**: **Lives**, **1**.
3. **Add action** → **LivesText** → **Set text**: `"Lives: " & Lives`.
4. Preview and jump off the bottom of the screen three times. The third fall restarts the level.

## Troubleshooting

| Problem | Fix |
| --- | --- |
| All 3 lives go in one touch | The **✗ Is flashing** condition is missing, or the **Flash** action is missing or has Duration 0. Check 4B steps 2, 3 and 6. |
| The slime never hurts the player | The ✗ is missing, so it waits for flashing that never starts; or the first condition names the wrong object. |
| The slime still restarts the level at once | The old Lesson 6 event is still there. Delete it (4A). |
| The counter doesn't change | The **Set text** action is missing (4B step 5). |
| The counter is one behind | Set text is above Subtract from. Drag it below, because actions run from top to bottom. |
| The player never blinks | The Flash action is missing, or **Duration** is 0 (4B step 6). |
| After 0 lives, the counter shows **Lives: -1** | The **Lives ≤ 0** event is missing or uses **=** with the wrong value (Part 5). |
| After a restart, Coins starts above 0 | **Set value Score 0** is missing from the Lives ≤ 0 event (Part 5). |
