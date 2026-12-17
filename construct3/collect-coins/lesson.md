---
title: Collect Coins and Keep Score
program: Construct 3
foldintro: yes
demo: ../demos/platformer/
demothumb: ../demos/platformer/thumb.png
blurb: Add four spinning coins to your platformer. When the player touches one, it disappears and the score at the top of the screen goes up. About one class period.
---
You open your platformer, bring in the spinning coin from Piskel, and place four coins where the player has to run and jump to reach them. One event makes a coin vanish when the player touches it and adds 1 to a **Coins:** counter at the top of the screen. These steps are for Construct 3 in the browser ([editor.construct.net](https://editor.construct.net/)).

@figure ../../piskel/lesson-03-spinning-coin/img/coin.gif The coin you bring in. In the game it spins on its own.

**Platformer series:** [0 Jump and Fall](../platformer/) · [1 Outside Assets](../platformer-outside-assets/) · [2 Face the Way You Run](../face-the-way-you-run/) · [3 Jump-thru](../jump-thru-moving-platforms/) · 5 Coins (this lesson) · [6 Slime](../slime-enemy/) · [7 Lives](../three-lives/) · [8 Scrolling](../scrolling-level/) · [9 You Win](../flag-you-win/) · [10 Title and Game Over](../title-game-over/) · [11 Touch Buttons](../touch-buttons/) · [12 Sound](../sound-effects/) · [13 Best Score](../best-score/)

### About this lesson

- **Learning objective:** We are learning to make objects that the player collects, and to show a score that changes as the game runs.
- **Prior knowledge:** [Construct 3 Lesson 4: Pong](../../pong/) (global variables, Text objects, collision events) and your platformer from [Lesson 3: Jump Up Through and Ride](../jump-thru-moving-platforms/) (opening a saved project, Save as).
- **File you need:** your saved platformer, and **coin.png** from [Piskel Lesson 3: Spinning Coin](../../piskel/lesson-03-spinning-coin/) (4 frames in a row, 64 × 16). No coin yet? Use the example in the Asset library below.
- **Time:** about one class period.

### Success criteria

- I can open my saved platformer.
- I can bring in a 4-frame sprite sheet and make it loop.
- I can make a global variable and a Text object that shows it.
- I can make an event that collects a coin and adds to the score.
- I can save my game as a new file and hand it in.

### Key vocabulary

| Word | Meaning |
| --- | --- |
| **Destroy** | An action that removes one object from the game while it runs. |
| **&** (join) | Joins words and numbers into one piece of text: `"Coins: " & Score` shows **Coins: 3**. |
| **Instance** | One copy of an object on the layout. Four coins are four instances of the Coin object. |

### Asset library

Missing a picture from Piskel? Use these examples. Click a file name to download it.

| Picture | File | What it is | From |
| --- | --- | --- | --- |
| ![The example coin sprite sheet](../../piskel/lesson-03-spinning-coin/img/coin.png) | [coin.png](../../piskel/lesson-03-spinning-coin/img/coin.png) | Spinning coin, 4 frames (64 × 16) | [Piskel Lesson 3: Spinning Coin](../../piskel/lesson-03-spinning-coin/) |

**No saved platformer?** Download [platformer-starter.c3p](../jump-thru-moving-platforms/platformer-starter.c3p) (the finished Lesson 2 game) and open it in Part 1. All four coins in this lesson can be reached in it.

### Colour key

| Colour | Meaning |
| --- | --- |
| Green | Safe to change. Only changes how it looks. |
| Amber | Changes how the game plays. Use the value given first, then try your own. |
| Red | Uses up part of the free-edition limit (25 events as a guest, 50 logged in) or breaks the game if it's wrong. |

The **coin positions** (Part 2B) are amber. The **event** in Part 4 is red: it's one of your free events, and it only works if it starts with **Player**.

### Where things are

| Thing | Where on the screen |
| --- | --- |
| **Layout 1** ![Layout icon: a green window](../../assets/construct3/icon-layout.png) and **Event sheet 1** ![Event sheet icon](../../assets/construct3/icon-event-sheet.png) tabs | Along the top of the middle area |
| **Properties Bar** | Left side panel. Shows the settings of whatever you clicked. |
| **Project Bar** (**Object types**) | Top-right panel |
| **Animation 1 Frames** panel | Animations Editor, bottom middle, blue title bar |
| **Animations** ![Animations group icon: a green film strip](../../assets/construct3/icon-animations.png) list and **Animation Properties** | Animations Editor, right side |
| **Add event** | Bottom of the event sheet |
| **Preview** ![Preview button: a black play triangle](../../assets/construct3/icon-preview.png) | Main toolbar, top of the window (Shortcut: F5) |
| **Save** ![Save button: a disk](../../assets/construct3/icon-save.png) | Main toolbar, just right of **Menu** ![Menu button](../../assets/construct3/icon-menu-button.png) (Shortcut: Ctrl+S) |

If a bar is missing, open **Menu** ![Menu button](../../assets/construct3/icon-menu-button.png) **→ View** and tick it.

![Where the panels are | Where the panels are in Construct 3: Properties Bar on the left, main toolbar and the Layout 1 and Event sheet 1 tabs along the top, the Layout in the middle, the Asset Browser along the bottom, the Project Bar top right and the Layers Bar bottom right](../../assets/construct3/shots/panel-locations.png)

```brief
Part 1 · Open your platformer
1 · Open | Menu → Project → Open | Your Lesson 3 platformer | Preview still works
Part 2 · Bring in the coin
2A · Coin sprite | Sprite named Coin | Import Frames → From Sheet: Columns 4 · Rows 1 · 16 × 16 | Delete empty frame 0 · Speed 8 · Loop on
2B · Four coins | Size 32 × 32 | 320, 480 · 480, 470 · 700, 390 · 1040, 310
Part 3 · A score on screen
3A · Variable | Event sheet: Add global variable | Score · Number · 0
3B · Text | Text named CoinText | Position 30, 20 · Size 300 × 60 | Text Coins: 0 · Font size 36
Part 4 · Collect a coin
4 · New event | Player On collision with Coin | Coin Destroy · System Add to Score 1 | CoinText Set text "Coins: " & Score
Part 5 · Save as a new game
5 · Save as | Menu → Project → Save as | New name · Download a copy → Google Classroom
Extra · Finished early? (optional)
High coin | 5th coin 960, 190 over the high log
```

## Part 1 · Open your platformer

1. Go to [editor.construct.net](https://editor.construct.net/). If you used a cloud save, log in first.
2. Choose **Menu** ![Menu button](../../assets/construct3/icon-menu-button.png) **→ Project → Open** and pick your platformer from Lesson 3 (cloud save, or the .c3p file in your Downloads folder). It opens on the **Layout 1** ![Layout icon: a green window](../../assets/construct3/icon-layout.png) tab (middle of the screen).
3. Click **Preview** ![Preview button: a black play triangle](../../assets/construct3/icon-preview.png). The player runs, jumps and lands as before. Close the preview tab.

- [ ] Your platformer is open on the Layout 1 tab
- [ ] Preview still works

## Part 2 · Bring in the coin

The coin is one sprite with 4 frames. You import it the same way as the Jumping Alien in [Lesson 1, step 2A](../platformer-outside-assets/#part2), but with 4 columns of 16 × 16.

### 2A · The Coin sprite

| Import Frames → From Sheet | Value |
| --- | --- |
| File | coin.png |
| Columns | 4 (type it) |
| Rows | 1 |
| Width | 16 |
| Height | 16 |
| **Animation 1** (after importing) | Speed **8** · Loop **on** |

Quick notes: Sprite named **Coin** · From Sheet, not From Files · delete the empty frame 0 so the panel reads (4) · Speed 8 + Loop makes it spin with no events.

1. On the **Layout 1** ![Layout icon: a green window](../../assets/construct3/icon-layout.png) tab (middle of the screen), double-click an empty part of the layout. The **Create new object type** window opens.
2. Click **Sprite** ![Sprite object: a blue space invader](../../assets/construct3/icon-sprite.png) (under **General**), type **Coin** in **Name** at the bottom, and click **Insert**. Click on the layout. The **Animations Editor** opens with one blank frame.

@figure ../../assets/construct3/create-new-object-sprite.png Pick Sprite | The Create new object type window: Sprite under General, with the Name box at the bottom.

3. Right-click an empty white spot in the **Animation 1 Frames** panel (bottom middle of the editor, blue title bar). Hold the mouse over **Import Frames** ![Import Frames: an arrow into a box](../../assets/construct3/icon-import-frames.png) and click **From Sheet**. Pick **coin.png** and click **Open**.
4. In the From Sheet window, type **4** in **Columns**. Check **Rows 1**, **Width 16**, **Height 16**. Click **Add all frames** ![Add all frames button: a 3 by 3 grid of small squares](../../assets/construct3/icon-add-all-frames.png) (the grid button at the left end of the bar). Four coins appear along the bottom, numbered **0 to 3**.
5. Click **Import frames** (bottom-right, beside Cancel). The panel reads **Animation 1 Frames (5)**: the empty frame 0, then your 4 coins.
6. Right-click the empty **frame 0** and choose **Delete**. The panel reads **(4)**.
7. In the **Animations** ![Animations group icon: a green film strip](../../assets/construct3/icon-animations.png) list (top-right of the editor), click **Animation 1**. In **Animation Properties** under it, type **8** in **Speed** and tick **Loop** (two rows below Speed).
8. Click **Preview animation** ![Preview animation button: a play triangle in a circle](../../assets/construct3/icon-preview-animation.png). A small window plays the coin spinning. Close it with its X, then close the Animations Editor with the **X** in its top-right corner. A small coin sits on the layout.

@figure ../../assets/construct3/animation-properties-speed8-loop.png Speed 8, Loop on | Animation Properties with Speed 8 and Loop ticked (this picture is from the alien; yours says the same).

> **Pick the right one:** choose **From Sheet**, not From Files. From Files brings the sheet in as one wide frame with 4 coins side by side.

### 2B · Place four coins

| Coin | Position X, Y | Size W × H | Where it is |
| --- | --- | --- | --- |
| 1 | 320, 480 | 32, 32 | Over the gap between the first ground and the log: jump for it |
| 2 | 480, 470 | 32, 32 | Just above the log |
| 3 | 700, 390 | 32, 32 | Just above the block |
| 4 | 1040, 310 | 32, 32 | On the top ground, right side |

Quick notes: Size is the Piskel size × 2 (16 × 16 shows at 32 × 32). Coins 2 to 4 hang at the height of the player's body when it stands on that platform, so walking into them collects them.

1. Click the coin on the layout. In the **Properties Bar** (left side panel), type **Position 320, 480** and **Size 32, 32**. If Position or Size shows as one line, click the small **▶** arrow beside it to open the boxes. The coin grows and floats over the first gap.
2. In the **Project Bar** (top-right panel), drag **Coin** from **Object types** onto the layout. A second coin appears. Type **Position 480, 470** and **Size 32, 32**. It floats just above the log.
3. Drag **Coin** from Object types again. Type **Position 700, 390** and **Size 32, 32**. It floats above the block.
4. Drag **Coin** from Object types one more time. Type **Position 1040, 310** and **Size 32, 32**. It sits on the right of the top ground.
5. Click **Preview** ![Preview button](../../assets/construct3/icon-preview.png). All four coins spin. The player runs straight through them for now.

> **Pick the right one:** drag **Coin** from Object types, not coin.png from Downloads. coin.png makes a new object called **coin2**, and the event in Part 4 won't collect it.

- [ ] Object types lists **Coin**
- [ ] Four coins spin on the layout in Preview
- [ ] Each coin is the size of half the player

## Part 3 · A score on screen

The game needs to remember how many coins you have. A **global variable** holds the number, the same as the scores in [Pong, step 6A](../../pong/#part6). A **Text** object shows it.

### 3A · The Score variable

| Global variable | Type | Initial value |
| --- | --- | --- |
| Score | Number | 0 |

1. Click the **Event sheet 1** ![Event sheet icon](../../assets/construct3/icon-event-sheet.png) tab (along the top of the middle area, beside Layout 1).
2. Right-click an empty part of the event sheet and choose **Add global variable**.
3. Type **Score**, keep **Type** on **Number** and **Initial value** on **0**, and click **OK**. A line **Global number Score = 0** appears at the top of the sheet.

### 3B · The CoinText object

| CoinText | Value |
| --- | --- |
| Position | 30, 20 |
| Size | 300, 60 |
| Text | Coins: 0 |
| Font size | 36 |
| Color | leave it black |

1. Click the **Layout 1** ![Layout icon: a green window](../../assets/construct3/icon-layout.png) tab. Double-click an empty part of the layout, choose **Text** (under **General**), type **CoinText** in **Name**, click **Insert**, then click on the layout. A text box appears.
2. In the Properties Bar, type **Position 30, 20** and **Size 300, 60**.
3. Find **Text** in the Properties Bar and type `Coins: 0`. Just under it, below **Font**, find the font size box (it may be called **Size**, with **pt** after the number). It's not the Size with the ▶ arrow you used in step 2. Type **36**. **Coins: 0** grows in the top-left corner of the layout.
4. Click **Preview** ![Preview button](../../assets/construct3/icon-preview.png). **Coins: 0** sits in the top-left corner, in black.

- [ ] Event sheet 1 shows **Global number Score = 0** at the top
- [ ] **Coins: 0** shows in black in the top-left corner in Preview

## Part 4 · Collect a coin

One event does everything. In words: *when the player touches a coin, remove that coin, add 1 to Score, and show the new Score.*

| Condition | Actions, in order |
| --- | --- |
| Player → On collision with another object → **Coin** ![Trigger: green arrow](../../assets/construct3/icon-trigger.png) | Coin → **Destroy** |
| | System → **Add to** → Variable **Score**, Value **1** |
| | CoinText → **Set text** → `"Coins: " & Score` |

Quick notes: the condition starts with **Player** · Destroy removes only the coin that was touched · type the quotes in Set text, and the space after the colon.

1. Click the **Event sheet 1** ![Event sheet icon](../../assets/construct3/icon-event-sheet.png) tab. Click **Add event** at the bottom of the sheet. The **Add condition** window opens.
2. Double-click **Player**. Find **On collision with another object** (it has a green trigger arrow ![Trigger: green arrow](../../assets/construct3/icon-trigger.png)) and double-click it. Click the **Object** box, pick **Coin**, and click **Done**. A new event appears: **Player On collision with Coin**.
3. On that event, click **Add action**. Double-click **Coin**, then double-click **Destroy**. The action **Coin: Destroy** appears on the right.
4. Click **Add action** on the same event again. Double-click **System** ![System icon: a blue gear](../../assets/construct3/icon-system.png), then **Add to** (in the **Global & local variables** group). Pick **Score** in **Variable**, type **1** in **Value**, and click **Done**. **Add 1 to Score** appears under Destroy.
5. Click **Add action** once more. Double-click **CoinText**, then **Set text**. In **Text**, type `"Coins: " & Score` and click **Done**. The event now has three actions.
6. Click **Preview** ![Preview button](../../assets/construct3/icon-preview.png). Run into each coin. It disappears, and the counter goes up: **Coins: 1**, **2**, **3**, **4**.

> **Pick the right one:** the condition must start with **Player**. **Coin → On collision with Coin** never happens, so no coin is collected.

> **Test tip:** counter stays at **0** while coins vanish? The Set text action is missing. Counter one behind (**Coins: 3** after 4 coins)? Set text is above Add to: drag it below.

- [ ] The new event reads **Player On collision with Coin** with three actions
- [ ] In Preview, each coin vanishes when the player touches it
- [ ] The counter shows **Coins: 4** after the last coin

## Part 5 · Save as a new game

1. Choose **Menu** ![Menu button](../../assets/construct3/icon-menu-button.png) **→ Project → Save as** and give it a new name, for example `Platformer coins yourname`.
   - **Logged in:** choose **Cloud save**. After that, the **Save** ![Save button: a disk](../../assets/construct3/icon-save.png) button ![Save button: a disk](../../assets/construct3/icon-save.png) saves to the same place. (Shortcut: Ctrl+S)
   - **Guest:** choose **Download a copy** before you close the tab.
2. **To hand in:** **Menu** ![Menu button](../../assets/construct3/icon-menu-button.png) **→ Project → Save as → Download a copy** and upload the .c3p file to [Google Classroom](https://classroom.google.com/).

- [ ] The game is saved with a new name
- [ ] The .c3p file is uploaded to Google Classroom

## Extra · Finished early?

Optional. A fifth coin that only the best jumpers get. It needs the high log from [Lesson 3, Part 2B](../jump-thru-moving-platforms/#part2). Using the starter file? Do Lesson 3 Part 2 first.

| Coin | Position X, Y | Size W × H |
| --- | --- | --- |
| 5 | 960, 190 | 32, 32 |

1. Drag **Coin** from Object types onto the layout and type **Position 960, 190** and **Size 32, 32**. It floats just above the high log from Lesson 3.
2. Preview. Jump up through the high log and stand on it to grab the coin. The counter reaches **Coins: 5**.

## Troubleshooting

| Problem | Fix |
| --- | --- |
| The coin shows as 4 coins side by side | You used From Files. Open the Animations Editor, delete the frame and import again with **From Sheet** (2A). |
| The coin doesn't spin | Click **Animation 1** and check Speed **8** and **Loop** ticked (2A). |
| The project now has **coin2** | You dragged coin.png in again. Delete coin2 and drag **Coin** from Object types (2B). |
| Coins don't vanish | The condition starts with Coin, not Player. Delete the event and make it again starting with **Player** (Part 4). |
| The counter stays at 0 | The **Set text** action is missing. Add it (Part 4, step 5). |
| The counter is one behind (**Coins: 3** after 4 coins) | Set text is above Add to. Drag it below Add to, because actions run from top to bottom. |
| The text reads **Coins: Score** | The quotes are in the wrong place. Type exactly `"Coins: " & Score`. |
| Construct says something about a missing quote | Type both quote marks around `Coins: ` (Part 4). |
