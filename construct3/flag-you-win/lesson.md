---
title: Reach the Flag: You Win!
program: Construct 3
foldintro: yes
demolink: ../demos/platformer/
blurb: Put a waving flag at the end of your scrolling level. Touching it opens a new You win! screen that shows how many coins you collected. About one class period.
---
Your level needs an ending. You put the waving flag from Piskel on the last platform, make a second layout called **Win** with its own event sheet, and add one event that sends the player there when it touches the flag. The Win screen shows the coins you collected, because global variables keep their values when the game changes layout. These steps are for Construct 3 in the browser ([editor.construct.net](https://editor.construct.net/)).

@figure ../../piskel/lesson-05-heart-and-flag/img/flag.gif The flag you bring in. In the game it waves on its own.

**Platformer series:** [0 Jump and Fall](../platformer/) · [1 Outside Assets](../platformer-outside-assets/) · [2 Face the Way You Run](../face-the-way-you-run/) · [3 Jump-thru](../jump-thru-moving-platforms/) · [5 Coins](../collect-coins/) · [6 Slime](../slime-enemy/) · [7 Lives](../three-lives/) · [8 Scrolling](../scrolling-level/) · 9 You Win (this lesson) · [10 Title and Game Over](../title-game-over/) · [11 Touch Buttons](../touch-buttons/) · [12 Sound](../sound-effects/) · [13 Best Score](../best-score/)

### About this lesson

- **Learning objective:** We are learning to move the game from one layout to another and run an event when a layout starts.
- **Prior knowledge:** [Construct 3 Lesson 8: A Bigger Level That Scrolls](../scrolling-level/) (your 3-screen level). From [Lesson 1](../platformer-outside-assets/#part1): Layout size and Layer 0 background colour.
- **File you need:** your scrolling platformer from Lesson 8, and **flag.png** from [Piskel Lesson 5: Heart and Goal Flag](../../piskel/lesson-05-heart-and-flag/) (2 frames, 32 × 16).
- **Time:** about one class period.

### Success criteria

- I can open my saved scrolling platformer.
- I can bring in the waving flag and put it at the end of the level.
- I can add a Win layout with its own event sheet and text.
- I can show the coin score when the Win layout starts.
- I can send the player to the Win layout when it touches the flag.
- I can save my game as a new file and hand it in.

### Key vocabulary

| Word | Meaning |
| --- | --- |
| **Go to layout** | A System action that stops this layout and starts another one. |
| **Event sheet** | The list of events for a layout. Each layout uses one event sheet, set in the layout's properties. |
| **On start of layout** ![Trigger: green arrow](../../assets/construct3/icon-trigger.png) | A System trigger that runs once, as soon as a layout begins. |

### Asset library

| Picture | File | What it is | From |
| --- | --- | --- | --- |
| ![The example flag sprite sheet](../../piskel/lesson-05-heart-and-flag/img/flag.png) | [flag.png](../../piskel/lesson-05-heart-and-flag/img/flag.png) | Waving flag, 2 frames (32 × 16) | [Piskel Lesson 5: Heart and Goal Flag](../../piskel/lesson-05-heart-and-flag/) |

No scrolling level yet? Do [Lesson 8](../scrolling-level/) first; the flag goes on its last platform.

### Colour key

| Colour | Meaning |
| --- | --- |
| Green | Safe to change. Only changes how it looks. |
| Amber | Changes how the game plays. Use the value given first, then try your own. |
| Red | Uses part of the free-edition event limit, or breaks the game if it's wrong. |

The **flag position** (Part 2) is amber. The Win layout's **Event sheet** setting (Part 3) and the **flag event** (Part 5) are red: with the wrong event sheet, the Win text never changes.

### Where things are

| Thing | Where on the screen |
| --- | --- |
| **Layout** and **Event sheet** tabs | Along the top of the middle area. Each layout or sheet you open gets its own tab. |
| **Project Bar** (**Layouts**, **Event sheets**, **Object types**) | Top-right panel |
| **Properties Bar** | Left side panel |
| **Layers Bar** | Bottom-right panel |
| **Preview** ![Preview button](../../assets/construct3/icon-preview.png) | Main toolbar. It previews the layout whose tab is open. |

![Where the panels are | Where the panels are in Construct 3: Properties Bar on the left, main toolbar and the Layout 1 and Event sheet 1 tabs along the top, the Layout in the middle, the Asset Browser along the bottom, the Project Bar top right and the Layers Bar bottom right](../../assets/construct3/shots/panel-locations.png)

```brief
Part 1 · Open your platformer
1 · Open | Menu → Project → Open | Your Lesson 8 scrolling game
Part 2 · The flag
2A · Flag sprite | Sprite named Flag | From Sheet: Columns 2 · 16 × 16 | Delete frame 0 · Speed 3 · Loop on
2B · Place it | Layer 0 · Position 3640, 336 · Size 64 × 64 | On the last platform
Part 3 · A Win layout
3A · Add layout | Project Bar → Layouts → Add layout (with event sheet) | Rename Win
3B · Set it up | Size 1280 × 720 · Layer 0: Transparent off · 135, 206, 235 | Check Event sheet = its own sheet
3C · Text | WinTitle 340, 180 · 600 × 120 · You win! · 72 | WinText 340, 340 · 600 × 80 · 48
Part 4 · Show the score on the Win screen
4 · Win event | Win's sheet: System On start of layout | WinText Set text "You collected " & Score & " coins"
Part 5 · Touch the flag
5 · Flag event | Event sheet 1: Player On collision with Flag | System Go to layout Win
Part 6 · Save as a new game
6 · Save as | Menu → Project → Save as | Download a copy → Google Classroom
Extra · Finished early? (optional)
Lives too | WinText: … & " coins with " & Lives & " lives left"
```

## Part 1 · Open your platformer

1. Go to [editor.construct.net](https://editor.construct.net/) (log in first if you used a cloud save).
2. **Menu** ![Menu button](../../assets/construct3/icon-menu-button.png) **→ Project → Open**, pick your scrolling game from Lesson 8. It opens on the **Layout 1** ![Layout icon: a green window](../../assets/construct3/icon-layout.png) tab.
3. **Preview** ![Preview button](../../assets/construct3/icon-preview.png): the camera follows and the counters stay put. Close the preview tab.

- [ ] Your scrolling platformer is open on the Layout 1 tab
- [ ] Preview works

## Part 2 · The flag

### 2A · The Flag sprite

| Import Frames → From Sheet | Value |
| --- | --- |
| File | flag.png |
| Columns | 2 |
| Rows | 1 |
| Width × Height | 16 × 16 |
| **Animation 1** | Speed **3** · Loop **on** |

1. Click **Layer 0** in the **Layers Bar** (bottom-right panel), so the flag lands on the game layer.
2. Scroll the layout to the right end. Double-click an empty spot, choose **Sprite** ![Sprite object: a blue space invader](../../assets/construct3/icon-sprite.png), type **Flag** in **Name**, click **Insert**, click on the layout. The Animations Editor opens.
3. Right-click the **Animation 1 Frames** panel → **Import Frames** ![Import Frames: an arrow into a box](../../assets/construct3/icon-import-frames.png) → **From Sheet** → **flag.png**. Type **2** in **Columns**, check **Rows 1** and **16 × 16**, click **Add all frames** ![Add all frames button](../../assets/construct3/icon-add-all-frames.png), then **Import frames**.
4. Right-click the empty **frame 0** → **Delete**. The panel reads **(2)**.
5. Click **Animation 1**: **Speed 3**, tick **Loop**. Close the Animations Editor.

### 2B · Put it on the last platform

| Flag | Value |
| --- | --- |
| Layer | Layer 0 |
| Position | 3640, 336 |
| Size | 64, 64 |

Quick notes: 64 is the Piskel size × 4. The pole's bottom touches the top of platform 10 (Y 368).

1. Click the flag. Type **Position 3640, 336** and **Size 64, 64**. The flag stands on the right side of the last platform.
2. **Preview** ![Preview button](../../assets/construct3/icon-preview.png) and run to the end of the level. The flag waves there. Touching it does nothing yet.

- [ ] Object types lists **Flag**
- [ ] The flag waves on the last platform in Preview

## Part 3 · A Win layout

A new layout is like a new screen. When you add it, Construct offers to add an event sheet for it too, so the Win screen has its own events.

### 3A · Add the layout

1. In the **Project Bar** (top-right panel), right-click **Layouts** and choose **Add layout**.
2. Construct asks whether to add an event sheet as well. Choose to **add** one. A new **Layout 2** appears under **Layouts** and a new **Event sheet 2** under **Event sheets**, and Layout 2 opens in a new tab.
3. Right-click **Layout 2** in the Project Bar, choose **Rename**, type **Win** and press **Enter**. The tab now reads **Win**.

### 3B · Set it up like Layout 1

| Win layout | Value |
| --- | --- |
| Size | 1280, 720 |
| Event sheet | Event sheet 2 |
| Layer 0 · Transparent | off |
| Layer 0 · Background color | 135, 206, 235 (sky blue) |

1. Click **Win** in the Project Bar. In the Properties Bar, set **Size** to **1280, 720** (open it with the **▶** arrow).
   ![Layout properties | The Layout properties in the Properties Bar: Name, Event sheet, Size (open it with the ▶ arrow), Unbounded scrolling, Sampling, Projection](../../assets/construct3/shots/layout-properties.png)
   ![Size opened | Size opened with its ▼ arrow: Width 1280 and Height 720 on their own rows](../../assets/construct3/shots/layout-size-open-width-height.png)
2. In the same list, find **Event sheet**. Check it reads **Event sheet 2**. If it reads **(none)** or Event sheet 1, click it and pick **Event sheet 2**.
3. In the **Layers Bar**, click **Layer 0**. Untick **Transparent** and set **Background color** to **135, 206, 235**, as in [Lesson 1, step 1B](../platformer-outside-assets/#part1). The Win layout turns sky blue.
   ![Layers Bar | The Layers Bar (bottom-right panel): Layer 0 with its visible tick box and lock](../../assets/construct3/shots/layers-bar-layer0-locked.png)
   ![Sky blue background | Layer 0 Appearance: Transparent unticked and Background color 135, 206, 235 (sky blue)](../../assets/construct3/shots/layer-appearance-transparent-off-sky-blue.png)

### 3C · The words

| Text object | Position X, Y | Size W × H | Text | Font size |
| --- | --- | --- | --- | --- |
| WinTitle | 340, 180 | 600, 120 | You win! | 72 |
| WinText | 340, 340 | 600, 80 | (leave the default) | 48 |

Both: **Horizontal alignment Center**, so the words sit in the middle of the screen.

1. On the **Win** tab, double-click the layout → **Text** → Name **WinTitle** → **Insert** → click the layout. Type the Position and Size from the table, `You win!` in **Text**, and **72** in the font size box under **Font**. Set **Horizontal alignment** to **Center**. **You win!** appears big in the middle of the top half.
2. Insert another **Text** named **WinText**. Type its Position, Size and **48** for the font size, and set **Horizontal alignment** to **Center**. Leave its Text as it is; an event fills it in.

- [ ] The Project Bar lists **Win** under Layouts and **Event sheet 2** under Event sheets
- [ ] Win's **Event sheet** property is **Event sheet 2**
- [ ] The Win layout is sky blue with **You win!** on it

## Part 4 · Show the score on the Win screen

| Event sheet 2 | Condition | Action |
| --- | --- | --- |
| New | System → **On start of layout** ![Trigger: green arrow](../../assets/construct3/icon-trigger.png) | WinText → **Set text** → `"You collected " & Score & " coins"` |

Quick notes: the spaces inside the quotes keep the words apart · Score still holds the coins from Layout 1.

1. Click the **Event sheet 2** tab (or double-click **Event sheet 2** in the Project Bar). It's empty.
2. **Add event** → **System** ![System icon: a blue gear](../../assets/construct3/icon-system.png) → **On start of layout** ![Trigger: green arrow](../../assets/construct3/icon-trigger.png) (in the **Start & end** group) → it's added straight away.
3. **Add action** → **WinText** → **Set text**. Type `"You collected " & Score & " coins"` and click **Done**.
4. Click the **Win** tab and click **Preview** ![Preview button](../../assets/construct3/icon-preview.png). The Win screen opens on its own and reads **You collected 0 coins** (you didn't play Layout 1 this time, so Score is 0). Close the preview tab.

- [ ] Event sheet 2 has **On start of layout** ![Trigger: green arrow](../../assets/construct3/icon-trigger.png) → WinText Set text
- [ ] Previewing the Win tab shows **You collected 0 coins**

## Part 5 · Touch the flag

| Event sheet 1 | Condition | Action |
| --- | --- | --- |
| New | Player → **On collision with another object** → Flag | System → **Go to layout** → **Win** |

1. Click the **Event sheet 1** ![Event sheet icon](../../assets/construct3/icon-event-sheet.png) tab. **Add event** → **Player** → **On collision with another object** → **Flag** → **Done**.
2. **Add action** → **System** ![System icon: a blue gear](../../assets/construct3/icon-system.png) → **Go to layout** (in the **Layout** group). Pick **Win** and click **Done**.
3. Click the **Layout 1** ![Layout icon: a green window](../../assets/construct3/icon-layout.png) tab, then **Preview** ![Preview button](../../assets/construct3/icon-preview.png). Play the level and touch the flag. The Win screen appears: **You win!** and **You collected 7 coins** (or however many you got).

> **Pick the right one:** Preview from the **Layout 1** ![Layout icon: a green window](../../assets/construct3/icon-layout.png) tab to play the level. Preview always starts on the layout whose tab is open.

- [ ] Event sheet 1 has **Player On collision with Flag** → Go to layout Win
- [ ] In Preview, touching the flag opens the Win screen with your coin count

## Part 6 · Save as a new game

1. **Menu** ![Menu button](../../assets/construct3/icon-menu-button.png) **→ Project → Save as**, new name (for example `Platformer win yourname`): **Cloud save** if logged in, **Download a copy** as a guest.
2. **To hand in:** **Menu** ![Menu button](../../assets/construct3/icon-menu-button.png) **→ Project → Save as → Download a copy**, upload the .c3p to [Google Classroom](https://classroom.google.com/).

- [ ] The game is saved with a new name
- [ ] The .c3p file is uploaded to Google Classroom

## Extra · Finished early?

Optional. Show the lives left too.

1. On **Event sheet 2**, double-click the **Set text** action to edit it. Change the text to `"You collected " & Score & " coins with " & Lives & " lives left"` and click **Done**.
2. On the **Win** layout, make **WinText** wider: **Size 900, 80** and **Position 190, 340**. Preview from Layout 1 and win.

## Troubleshooting

| Problem | Fix |
| --- | --- |
| The flag shows two flags side by side | Use **From Sheet** with Columns 2 (2A). |
| The flag is frozen on the screen while the level scrolls | It's on HUD. Right-click it → **Move to layer → Layer 0**. |
| Preview starts on the Win screen | The Win tab was open. Click **Layout 1** ![Layout icon: a green window](../../assets/construct3/icon-layout.png)'s tab, then Preview. |
| The Win screen says nothing under **You win!** | Win's **Event sheet** isn't Event sheet 2, or the On start of layout event is on Event sheet 1 (3B, Part 4). |
| It always says **0 coins** after a win | You previewed from the Win tab. Preview from Layout 1 and play. |
| Touching the flag does nothing | The event names the wrong object, or starts with Flag. Make it from **Player** (Part 5). |
| The text reads **You collected7coins** | Add the spaces inside the quotes: `"You collected "` and `" coins"`. |
