---
title: Save the Best Score
program: Construct 3
foldintro: yes
demolink: ../demos/platformer/
blurb: Show a Best score on the title screen that is kept by the browser with Local Storage, so it's still there after you close the game and come back tomorrow. About one class period.
---
Variables forget everything when the game closes. **Local Storage** saves a value in the browser, like a tiny file, so it's still there next time. In this lesson the title screen checks the saved best score each time it opens, keeps whichever is bigger, the saved best or the score you just got, and shows **Best: 12**. These steps are for Construct 3 in the browser ([editor.construct.net](https://editor.construct.net/)).

**Platformer series:** [0 Jump and Fall](../platformer/) · [1 Outside Assets](../platformer-outside-assets/) · [2 Face the Way You Run](../face-the-way-you-run/) · [3 Jump-thru](../jump-thru-moving-platforms/) · [5 Coins](../collect-coins/) · [6 Slime](../slime-enemy/) · [7 Lives](../three-lives/) · [8 Scrolling](../scrolling-level/) · [9 You Win](../flag-you-win/) · [10 Title and Game Over](../title-game-over/) · [11 Touch Buttons](../touch-buttons/) · [12 Sound](../sound-effects/) · 13 Best Score (this lesson)

### About this lesson

- **Learning objective:** We are learning to save a value so a game remembers it after it's closed.
- **Prior knowledge:** [Construct 3 Lesson 12: Sound Effects](../sound-effects/) (your platformer with sound). From [Lesson 10](../title-game-over/): the Title layout, **Title sheet** and **On start of layout** ![Trigger: green arrow](../../assets/construct3/icon-trigger.png).
- **File you need:** your sound platformer from Lesson 12.
- **Time:** about one class period.

### Success criteria

- I can open my saved sound platformer.
- I can add Local Storage and a Best text to the title screen.
- I can load the saved best score when the title opens.
- I can save the bigger of the best score and my new score, and show it.
- I can save my game as a new file and hand it in.

### Key vocabulary

| Word | Meaning |
| --- | --- |
| **Local Storage** | An object that saves values in this browser on this device, so they're kept after the game closes. |
| **Key** | The name a value is saved under, like a label on a box: here **"best"**. |
| **Get item** | A Local Storage action that asks for the value saved under a key. The answer comes back a moment later. |
| **On item get / On item missing** | Triggers that run when the answer comes back: the value was found, or nothing is saved under that key yet. |
| **ItemValue** | The value that came back from Get item. |
| **max()** | Gives the bigger of two numbers: `max(12, 7)` is 12. |

### Colour key

| Colour | Meaning |
| --- | --- |
| Green | Safe to change. Only changes how it looks. |
| Amber | Changes how the game plays. Use the value given first. |
| Red | Uses part of the free-edition event limit, or breaks the game if it's wrong. |

The **key "best"** (Part 3 and 4) is red: it must be typed exactly the same, with the quotes, in all three events. This lesson adds **3 events** (18 in all).

### Where things are

Same places as in [Lesson 10](../title-game-over/): **Title** and **Title sheet** tabs along the top of the middle area, **Properties Bar** on the left, **Project Bar** top-right (Layouts, Event sheets, Object types), **Preview** ![Preview button](../../assets/construct3/icon-preview.png) on the main toolbar.

![Where the panels are | Where the panels are in Construct 3: Properties Bar on the left, main toolbar and the Layout 1 and Event sheet 1 tabs along the top, the Layout in the middle, the Asset Browser along the bottom, the Project Bar top right and the Layers Bar bottom right](../../assets/construct3/shots/panel-locations.png)

```brief
Part 1 · Open your platformer
1 · Open | Menu → Project → Open | Your Lesson 12 sound game
Part 2 · Local Storage and the Best text
2A · Local Storage | Insert Local Storage
2B · BestText | Title layout · Text 440, 560 · 400 × 60 | Best: 0 · font 36
Part 3 · Load the best score
3 · Title sheet | System On start of layout | LocalStorage Get item "best"
Part 4 · Keep the bigger one
4A · Found | LocalStorage On item get "best" | Set item "best" = max(Score, LocalStorage.ItemValue) · BestText "Best: " & max(…)
4B · Missing | LocalStorage On item missing "best" | Set item "best" = Score · BestText "Best: " & Score
Part 5 · Save as a new game
5 · Save as | Menu → Project → Save as | Download a copy → Google Classroom
Extra · Finished early? (optional)
Reset best | Title: Text ResetText 1040, 660 · 220 × 40 · font 20 | Touch On tap ResetText → Set item "best" 0 · BestText "Best: 0"
```

## Part 1 · Open your platformer

1. Go to [editor.construct.net](https://editor.construct.net/) (log in first if you used a cloud save).
2. **Menu** ![Menu button](../../assets/construct3/icon-menu-button.png) **→ Project → Open**, pick your sound game from Lesson 12.
3. Click the **Title** tab and **Preview** ![Preview button](../../assets/construct3/icon-preview.png). Play, collect some coins, lose or win, and go back to the title. Nothing remembers your score yet. Close the preview tab.

- [ ] Your sound platformer is open
- [ ] Preview from the Title tab works

## Part 2 · Local Storage and the Best text

### 2A · The Local Storage object

1. Click the **Title** tab. Double-click the layout → **Local Storage** (in the **Data & storage** group, or type **Local** in the Search box) → **Insert**. Nothing appears on the layout. **LocalStorage** ![Local storage object: a blue box with a lid](../../assets/construct3/icon-local-storage.png) shows under **Object types**.

### 2B · The BestText object

| BestText | Value |
| --- | --- |
| Position | 440, 560 |
| Size | 400, 60 |
| Text | Best: 0 |
| Font size | 36 |

1. On the **Title** layout, double-click → **Text** → Name **BestText** → **Insert** → click the layout.
2. Type **Position 440, 560**, **Size 400, 60**, `Best: 0` in **Text**, and **36** in the font size box under **Font**. **Best: 0** shows under the Play button.

- [ ] **LocalStorage** ![Local storage object: a blue box with a lid](../../assets/construct3/icon-local-storage.png) is under Object types
- [ ] **Best: 0** shows under the Play button on the Title layout

## Part 3 · Load the best score

Local Storage doesn't answer straight away, so this is done in two steps: **ask** when the title opens (this part), then **react** when the answer comes back (Part 4).

| Title sheet | Condition | Action |
| --- | --- | --- |
| New | System → **On start of layout** ![Trigger: green arrow](../../assets/construct3/icon-trigger.png) | LocalStorage → **Get item** → Key `"best"` |

1. Double-click **Title sheet** under **Event sheets** in the Project Bar.
2. **Add event** → **System** ![System icon: a blue gear](../../assets/construct3/icon-system.png) → **On start of layout** ![Trigger: green arrow](../../assets/construct3/icon-trigger.png).
3. **Add action** → **LocalStorage** ![Local storage object: a blue box with a lid](../../assets/construct3/icon-local-storage.png) → **Get item**. In **Key**, type `"best"` (with the quotes). Click **Done**.

- [ ] Title sheet has **On start of layout → LocalStorage Get item "best"**

## Part 4 · Keep the bigger one

When the title opens after a game, **Score** still holds that game's coins (it's only reset when you tap Play). So the title compares them: if there's a saved best, keep the bigger of the two; if there isn't one yet, save this score as the first best.

### 4A · A best score was found

| Title sheet | Condition | Actions, in order |
| --- | --- | --- |
| New | LocalStorage → **On item get** → Key `"best"` ![Trigger: green arrow](../../assets/construct3/icon-trigger.png) | LocalStorage → **Set item** → Key `"best"`, Value `max(Score, LocalStorage.ItemValue)` |
| | | BestText → **Set text** → `"Best: " & max(Score, LocalStorage.ItemValue)` |

1. **Add event** → **LocalStorage** ![Local storage object: a blue box with a lid](../../assets/construct3/icon-local-storage.png) → **On item get**. Key: `"best"`. **Done**.
2. **Add action** → **LocalStorage** ![Local storage object: a blue box with a lid](../../assets/construct3/icon-local-storage.png) → **Set item**. Key: `"best"`. Value: `max(Score, LocalStorage.ItemValue)`. **Done**.
3. **Add action** → **BestText** → **Set text**: `"Best: " & max(Score, LocalStorage.ItemValue)`. **Done**.

### 4B · Nothing saved yet

| Title sheet | Condition | Actions, in order |
| --- | --- | --- |
| New | LocalStorage → **On item missing** → Key `"best"` ![Trigger: green arrow](../../assets/construct3/icon-trigger.png) | LocalStorage → **Set item** → Key `"best"`, Value `Score` |
| | | BestText → **Set text** → `"Best: " & Score` |

1. **Add event** → **LocalStorage** ![Local storage object: a blue box with a lid](../../assets/construct3/icon-local-storage.png) → **On item missing**. Key: `"best"`. **Done**.
2. **Add action** → **LocalStorage** ![Local storage object: a blue box with a lid](../../assets/construct3/icon-local-storage.png) → **Set item**. Key: `"best"`. Value: `Score`. **Done**.
3. **Add action** → **BestText** → **Set text**: `"Best: " & Score`. **Done**.

### 4C · Test it

1. Click the **Title** tab and **Preview** ![Preview button](../../assets/construct3/icon-preview.png). The title shows **Best: 0** (nothing saved yet, so 4B saved 0).
2. Click Play, collect 3 coins, then lose all your lives and tap the button on GAME OVER. The title shows **Best: 3**.
3. Play again and collect only 1 coin before losing. Back on the title it still shows **Best: 3**, because 3 is bigger than 1.
4. **Close the preview tab**, then Preview again from the Title tab. It still shows **Best: 3**. The browser remembered it.

> **Pick the right one:** type the key with the quotes, `"best"`, the same in all three events. `best` without quotes is treated as a variable name, and `"Best"` with a capital is a different key.

- [ ] Title sheet has **On item get "best"** and **On item missing "best"**, each with 2 actions
- [ ] After a game, the title shows the higher score
- [ ] After closing and reopening the preview, the best score is still there

## Part 5 · Save as a new game

1. **Menu** ![Menu button](../../assets/construct3/icon-menu-button.png) **→ Project → Save as**, new name (for example `Platformer best yourname`): **Cloud save** if logged in, **Download a copy** as a guest.
2. **To hand in:** **Menu** ![Menu button](../../assets/construct3/icon-menu-button.png) **→ Project → Save as → Download a copy**, upload the .c3p to [Google Classroom](https://classroom.google.com/).

- [ ] The game is saved with a new name
- [ ] The .c3p file is uploaded to Google Classroom

## Extra · Finished early?

Optional. A way to clear the best score, for testing.

1. On the **Title** layout, insert a **Text** named **ResetText**: **Position 1040, 660**, **Size 220, 40**, Text `reset best`, font size **20**.
2. On **Title sheet**, **Add event** → **Touch** ![Touch object: a pointing finger](../../assets/construct3/icon-touch.png) → **On tap object** → **ResetText**. Actions: **LocalStorage → Set item** Key `"best"`, Value `0`; then **BestText → Set text** `"Best: 0"`.
3. Preview and tap **reset best**. The title shows **Best: 0**.

## Troubleshooting

| Problem | Fix |
| --- | --- |
| The title always shows **Best: 0** | The **Get item** on start of layout is missing, or its key is spelled differently from the other two (Part 3). |
| Best never goes up | **Set item** is missing in 4A or 4B, or it saves `LocalStorage.ItemValue` instead of `max(Score, LocalStorage.ItemValue)`. |
| Construct says **best** isn't a variable | The quotes are missing around `"best"`. |
| The best score is gone the next day | Local Storage belongs to one browser on one device. A different laptop, a different browser or a private window starts empty. |
| The phone shows a different best | Same reason: the phone keeps its own Local Storage. |
| These events are on Event sheet 1 | Move them: they must be on **Title sheet**, so they run when the title opens. |
