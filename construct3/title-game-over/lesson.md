---
title: Title Screen and Game Over
program: Construct 3
foldintro: yes
demolink: ../demos/platformer/
blurb: Add a title screen with a Play button that works with a tap or a click, a Game Over screen for when the lives run out, and a button on the Win screen, so the game loops like a real one. About one class period.
---
Your game starts straight in the level and restarts when the lives run out. In this lesson it gets a **Title** screen with a **Play** button, a **Game Over** screen, and a way back to the title from both Game Over and Win. Buttons use the **Touch** ![Touch object: a pointing finger](../../assets/construct3/icon-touch.png) object, so the same button works with a mouse click on the laptop and a finger tap on a phone. These steps are for Construct 3 in the browser ([editor.construct.net](https://editor.construct.net/)).

@figure ../../piskel/lesson-06-touch-buttons/img/button-right-big.png The right button from Piskel becomes the Play button.

**Platformer series:** [0 Jump and Fall](../platformer/) · [1 Outside Assets](../platformer-outside-assets/) · [2 Face the Way You Run](../face-the-way-you-run/) · [3 Jump-thru](../jump-thru-moving-platforms/) · [5 Coins](../collect-coins/) · [6 Slime](../slime-enemy/) · [7 Lives](../three-lives/) · [8 Scrolling](../scrolling-level/) · [9 You Win](../flag-you-win/) · 10 Title and Game Over (this lesson) · [11 Touch Buttons](../touch-buttons/) · [12 Sound](../sound-effects/) · [13 Best Score](../best-score/)

### About this lesson

- **Learning objective:** We are learning to join layouts into a game loop with buttons that work with a tap or a click.
- **Prior knowledge:** [Construct 3 Lesson 9: Reach the Flag: You Win!](../flag-you-win/) (adding a layout with its own event sheet, Go to layout, On start of layout). From [Pong, step 7A](../../pong/#part7): inserting **Touch** ![Touch object: a pointing finger](../../assets/construct3/icon-touch.png).
- **File you need:** your You Win platformer from Lesson 9, and **button-right.png** from [Piskel Lesson 6: Touch Buttons](../../piskel/lesson-06-touch-buttons/) (32 × 32).
- **Time:** about one class period.

### Success criteria

- I can open my saved You Win platformer.
- I can add a Title layout with a Play button and make it the first layout.
- I can make the Play button reset the game and start Layout 1 when it's tapped or clicked.
- I can send the player to a Game Over screen when the lives run out.
- I can add a button on Game Over and Win that goes back to the title.
- I can save my game as a new file and hand it in.

### Key vocabulary

| Word | Meaning |
| --- | --- |
| **Title screen** | The first screen of a game, with its name and a Play button. |
| **First layout** | A project setting that says which layout the game starts on. |
| **On tap object** | A Touch trigger that runs when a finger (or a click, with Use mouse input on) taps a sprite. |
| **Reset global variables** | A System action that puts every global variable back to its starting value (Score 0, Lives 3). |
| **Game loop** | The path a game follows over and over: Title → play → Game Over or Win → Title. |

### Asset library

| Picture | File | What it is | From |
| --- | --- | --- | --- |
| ![The example right button](../../piskel/lesson-06-touch-buttons/img/button-right.png) | [button-right.png](../../piskel/lesson-06-touch-buttons/img/button-right.png) | Right-arrow button, 32 × 32 | [Piskel Lesson 6: Touch Buttons](../../piskel/lesson-06-touch-buttons/) |

### Colour key

| Colour | Meaning |
| --- | --- |
| Green | Safe to change. Only changes how it looks. |
| Amber | Changes how the game plays. Use the value given first, then try your own. |
| Red | Uses part of the free-edition event limit, or breaks the game if it's wrong. |

The **First layout** setting (Part 2) and changing the **Lives ≤ 0** event (Part 4) are red. The game ends this lesson with **11 events** across all its event sheets.

### Where things are

| Thing | Where on the screen |
| --- | --- |
| **Layout** and **Event sheet** tabs | Along the top of the middle area |
| **Project Bar** | Top-right panel. The project's name is at the top; **Layouts**, **Event sheets** and **Object types** are under it. |
| **Properties Bar** | Left side panel. Shows the project's settings when you click the project's name. |
| **Layers Bar** | Bottom-right panel |
| **Preview** ![Preview button](../../assets/construct3/icon-preview.png) | Main toolbar. It previews the layout whose tab is open. |

![Where the panels are | Where the panels are in Construct 3: Properties Bar on the left, main toolbar and the Layout 1 and Event sheet 1 tabs along the top, the Layout in the middle, the Asset Browser along the bottom, the Project Bar top right and the Layers Bar bottom right](../../assets/construct3/shots/panel-locations.png)

```brief
Part 1 · Open your platformer
1 · Open | Menu → Project → Open | Your Lesson 9 You Win game
Part 2 · The Title screen
2A · Title layout | Layouts → Add layout (with event sheet) → rename Title | Rename its sheet Title sheet · 1280 × 720 · Layer 0 sky blue
2B · Words and button | TitleText 240, 160 · 800 × 120 · your game's name · 72 | Sprite PlayButton · button-right.png · 640, 440 · 128 × 128
2C · First layout | Click the project name | First layout: Title
Part 3 · Play with a tap or a click
3A · Touch | Insert Touch | Use mouse input: On
3B · Play event | Title sheet: Touch On tap object PlayButton | System Reset global variables · Go to layout Layout 1
Part 4 · Game Over
4A · GameOver layout | Add layout (with event sheet) → rename GameOver · sheet GameOver sheet | Text GAME OVER · drag PlayButton from Object types
4B · Lives ≤ 0 | Event sheet 1: delete its 3 actions | Add Go to layout GameOver
Part 5 · Back to the title
5 · Two events | GameOver sheet + Event sheet 2: On tap object PlayButton | Go to layout Title · Win gets a PlayButton too
Part 6 · Save as a new game
6 · Save as | Menu → Project → Save as | Download a copy → Google Classroom
Extra · Finished early? (optional)
Tap to play | Text TAP TO PLAY under the button · Flash 0.5, 0.5, 600
```

## Part 1 · Open your platformer

1. Go to [editor.construct.net](https://editor.construct.net/) (log in first if you used a cloud save).
2. **Menu** ![Menu button](../../assets/construct3/icon-menu-button.png) **→ Project → Open**, pick your You Win game from Lesson 9.
3. Click the **Layout 1** ![Layout icon: a green window](../../assets/construct3/icon-layout.png) tab and **Preview** ![Preview button](../../assets/construct3/icon-preview.png): touching the flag still opens the Win screen. Close the preview tab.

- [ ] Your You Win platformer is open
- [ ] Preview from Layout 1 still reaches the Win screen

## Part 2 · The Title screen

### 2A · The Title layout

| Title layout | Value |
| --- | --- |
| Name | Title |
| Size | 1280, 720 |
| Event sheet | its own new sheet, renamed **Title sheet** |
| Layer 0 | Transparent off · Background color 135, 206, 235 |

Quick notes: the same steps as the Win layout in [Lesson 9, Part 3](../flag-you-win/#part3).

1. In the **Project Bar** (top-right panel), right-click **Layouts** → **Add layout**, and choose to add an event sheet too. A new layout and event sheet appear, and the layout opens in a new tab.
2. Right-click the new layout → **Rename** → type **Title** → **Enter**.
3. Right-click the new event sheet under **Event sheets** → **Rename** → type **Title sheet** → **Enter**. Now you can tell it apart from Event sheets 1 and 2.
4. Click **Title** in the Project Bar. In the **Properties Bar**, set **Size** to **1280, 720**, and check **Event sheet** reads **Title sheet**.
   ![Layout properties | The Layout properties in the Properties Bar: Name, Event sheet, Size (open it with the ▶ arrow), Unbounded scrolling, Sampling, Projection](../../assets/construct3/shots/layout-properties.png)
   ![Size opened | Size opened with its ▼ arrow: Width 1280 and Height 720 on their own rows](../../assets/construct3/shots/layout-size-open-width-height.png)
5. In the **Layers Bar** (bottom-right panel), click **Layer 0**, untick **Transparent**, and set **Background color** to **135, 206, 235**. The Title layout turns sky blue.
   ![Layers Bar | The Layers Bar (bottom-right panel): Layer 0 with its visible tick box and lock](../../assets/construct3/shots/layers-bar-layer0-locked.png)
   ![Sky blue background | Layer 0 Appearance: Transparent unticked and Background color 135, 206, 235 (sky blue)](../../assets/construct3/shots/layer-appearance-transparent-off-sky-blue.png)

### 2B · The words and the Play button

| Object | Type | Position X, Y | Size W × H | Other |
| --- | --- | --- | --- | --- |
| TitleText | Text | 240, 160 | 800, 120 | Text: your game's name · Font size 72 |
| PlayButton | Sprite (button-right.png) | 640, 440 | 128, 128 | 4 × the Piskel size |

1. On the **Title** tab, double-click the layout → **Text** → Name **TitleText** → **Insert** → click the layout. Type its Position and Size, type your game's name (for example `Coin Runner`) in **Text**, and **72** in the font size box under **Font**.
2. Double-click the layout → **Sprite** ![Sprite object: a blue space invader](../../assets/construct3/icon-sprite.png) → Name **PlayButton** → **Insert** → click the layout. The Animations Editor opens.
3. In the Animations Editor's toolbar, click **Load an image from a file** (the folder icon) and choose **button-right.png**, the same way as the paddle in [Pong, step 3A](../../pong/#part3). The blue button shows in the editor. Close the Animations Editor.
4. Click the button on the layout and type **Position 640, 440** and **Size 128, 128**. A big blue Play button sits under the title.

> **Pick the right one:** for this one-frame picture, **Load an image from a file** (folder icon) is right. Import Frames → From Sheet is only for sprite sheets with several frames.

### 2C · Start the game on the Title

1. In the **Project Bar**, click the **project's name** at the very top. The Properties Bar shows the project's settings.
2. Find **First layout** and pick **Title**.
3. Click the **Title** tab and **Preview** ![Preview button](../../assets/construct3/icon-preview.png). The title and the Play button show. Clicking the button does nothing yet.

- [ ] The Project Bar lists **Title** under Layouts
- [ ] The project's **First layout** is **Title**
- [ ] Preview from the Title tab shows your game's name and the Play button

## Part 3 · Play with a tap or a click

### 3A · The Touch object

| Touch | Value |
| --- | --- |
| Use mouse input | On |

1. Double-click the **Title** layout → **Touch** ![Touch object: a pointing finger](../../assets/construct3/icon-touch.png) → **Insert**. Nothing appears on the layout, because Touch isn't a picture. **Touch** ![Touch object: a pointing finger](../../assets/construct3/icon-touch.png) shows under **Object types**.
2. Click **Touch** ![Touch object: a pointing finger](../../assets/construct3/icon-touch.png) under Object types and turn **Use mouse input** on, as in [Pong, step 7A](../../pong/#part7). Now a mouse click counts as a tap, so you can test on the laptop.

### 3B · The Play event

| Title sheet | Condition | Actions, in order |
| --- | --- | --- |
| New | Touch → **On tap object** → PlayButton ![Trigger: green arrow](../../assets/construct3/icon-trigger.png) | System → **Reset global variables** |
| | | System → **Go to layout** → Layout 1 |

Quick notes: Reset global variables puts Score back to 0 and Lives back to 3 before every new game.

1. Double-click **Title sheet** under **Event sheets** in the Project Bar. Its tab opens, empty.
2. **Add event** → **Touch** ![Touch object: a pointing finger](../../assets/construct3/icon-touch.png) → **On tap object** → pick **PlayButton** → **Done**.
3. **Add action** → **System** ![System icon: a blue gear](../../assets/construct3/icon-system.png) → **Reset global variables** (Global & local variables group). It has no settings.
4. **Add action** → **System** ![System icon: a blue gear](../../assets/construct3/icon-system.png) → **Go to layout** → **Layout 1** ![Layout icon: a green window](../../assets/construct3/icon-layout.png) → **Done**.
5. Click the **Title** tab and **Preview** ![Preview button](../../assets/construct3/icon-preview.png). Click the Play button. The level starts with **Coins: 0** and **Lives: 3**.

> **Pick the right one:** use **On tap object**, not **Is touching object**. Is touching is true every moment the button is held, which is right for the arrow buttons in Lesson 11 but not for a button you press once.

- [ ] Touch is under Object types with **Use mouse input** on
- [ ] Title sheet has **On tap PlayButton** with 2 actions
- [ ] In Preview, clicking Play starts the level with Coins: 0 and Lives: 3

## Part 4 · Game Over

### 4A · The GameOver layout

| Object | Type | Position X, Y | Size W × H | Other |
| --- | --- | --- | --- | --- |
| OverText | Text | 240, 160 | 800, 120 | Text: GAME OVER · Font size 72 |
| PlayButton | from Object types | 640, 440 | 128, 128 | the same button |

1. Add another layout with its own event sheet (**Layouts** → **Add layout**, add the event sheet). Rename the layout **GameOver** and its new event sheet **GameOver sheet**. Set the layout's **Size 1280, 720** and check its **Event sheet** reads **GameOver sheet**.
2. On the **GameOver** tab, set **Layer 0**: Transparent off, Background color **135, 206, 235**.
   ![Sky blue background | Layer 0 Appearance: Transparent unticked and Background color 135, 206, 235 (sky blue)](../../assets/construct3/shots/layer-appearance-transparent-off-sky-blue.png)
3. Insert a **Text** named **OverText** with the values in the table.
4. Drag **PlayButton** from **Object types** onto the GameOver layout. Type **Position 640, 440** and **Size 128, 128**.

### 4B · Lives run out → Game Over

The **Lives ≤ 0** event from [Lesson 7, Part 5](../three-lives/#part5) restarts the level. Now it goes to Game Over instead, and the Play button does the resetting.

| Event sheet 1 | Condition | Before | After |
| --- | --- | --- | --- |
| Lives ≤ 0 | System → Compare variable Lives ≤ 0 | Set value Score 0 · Set value Lives 3 · Restart layout | System → **Go to layout** → GameOver |

1. Click the **Event sheet 1** ![Event sheet icon](../../assets/construct3/icon-event-sheet.png) tab and find the **Lives ≤ 0** event.
2. Click its **Restart layout** action and press **Delete**. It disappears. Do the same for both **Set value** actions. The event has no actions left.
3. **Add action** on it → **System** ![System icon: a blue gear](../../assets/construct3/icon-system.png) → **Go to layout** → **GameOver** → **Done**.
4. Click the **Title** tab, **Preview** ![Preview button](../../assets/construct3/icon-preview.png), click Play, and let the slime take all 3 lives. The **GAME OVER** screen appears. Its button does nothing yet.

- [ ] The Project Bar lists **GameOver** and **GameOver sheet**
- [ ] The Lives ≤ 0 event has only **Go to layout GameOver**
- [ ] In Preview, losing all 3 lives shows GAME OVER

## Part 5 · Back to the title

Both end screens get a button back to the title.

| Event sheet | Condition | Action |
| --- | --- | --- |
| GameOver sheet | Touch → **On tap object** → PlayButton | System → **Go to layout** → Title |
| Event sheet 2 (Win) | Touch → **On tap object** → PlayButton | System → **Go to layout** → Title |

1. Double-click **GameOver sheet** under Event sheets. **Add event** → **Touch** ![Touch object: a pointing finger](../../assets/construct3/icon-touch.png) → **On tap object** → **PlayButton** → **Done**. **Add action** → **System** ![System icon: a blue gear](../../assets/construct3/icon-system.png) → **Go to layout** → **Title** → **Done**.
2. Click the **Win** tab. Drag **PlayButton** from Object types onto it. Type **Position 640, 560** and **Size 128, 128**. It sits under the coins line; tapping it takes you back to the title.
3. Open **Event sheet 2** (Win's sheet). Make the same event: **Touch → On tap object → PlayButton**, action **System → Go to layout → Title**.
4. Click the **Title** tab and **Preview** ![Preview button](../../assets/construct3/icon-preview.png). Play, lose, tap the button on GAME OVER: you're back on the title. Play again and reach the flag, tap the button on the Win screen: back on the title. The loop works.

- [ ] GameOver sheet and Event sheet 2 each have **On tap PlayButton → Go to layout Title**
- [ ] In Preview you can go Title → play → Game Over → Title → play → Win → Title

## Part 6 · Save as a new game

1. **Menu** ![Menu button](../../assets/construct3/icon-menu-button.png) **→ Project → Save as**, new name (for example `Platformer menus yourname`): **Cloud save** if logged in, **Download a copy** as a guest.
2. **To hand in:** **Menu** ![Menu button](../../assets/construct3/icon-menu-button.png) **→ Project → Save as → Download a copy**, upload the .c3p to [Google Classroom](https://classroom.google.com/).

- [ ] The game is saved with a new name
- [ ] The .c3p file is uploaded to Google Classroom

## Extra · Finished early?

Optional. A blinking "TAP TO PLAY" under the button.

1. On the **Title** layout, insert a **Text** named **TapText**: **Position 440, 540**, **Size 400, 60**, Text `TAP TO PLAY`, font size **36**.
2. Give TapText the **Flash** behaviour (**Behaviors** → **Add new behavior** → **Flash**).
3. On **Title sheet**, add an action to a new event **System → On start of layout**: **TapText → Flash** with **On time 0.5**, **Off time 0.5**, **Duration 600**. Preview: the words blink slowly for ten minutes.

## Troubleshooting

| Problem | Fix |
| --- | --- |
| Preview starts in the level, not the title | Preview uses the open tab. Click the **Title** tab first. When you share the game, it starts on **First layout** (2C). |
| Clicking Play does nothing | **Use mouse input** is off (3A), or the event is on the wrong sheet: check the Title layout's **Event sheet** reads **Title sheet** (2A). |
| Play starts the level with the old score | **Reset global variables** is missing from the Play event (3B). |
| The button is a tiny square | Type **Size 128, 128** (2B). |
| Losing all lives restarts the level | The old actions are still in the Lives ≤ 0 event. Delete them and add Go to layout GameOver (4B). |
| The Win button does nothing | Its event is on Event sheet 1 instead of Event sheet 2 (Part 5). |
