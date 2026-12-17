---
title: Star Catcher 2: Polish and Share
program: Construct 3
foldintro: yes
demolink: ../demos/star-catcher/
blurb: Finish the capstone like a real game. Add a title screen with a Play button, a Game Over screen that shows your score and saved best, and sounds for catching stars and bombs. Then test it on a phone and hand it in. About one to two class periods.
---
A game feels finished when it has a beginning and an end. In this last lesson Star Catcher gets a **Title** screen, a **Game Over** screen with your score and your best score kept by **Local Storage**, and sounds. Like Lesson 23, everything here is a skill you've already used; each part links back to where. These steps are for Construct 3 in the browser ([editor.construct.net](https://editor.construct.net/)).

**Star Catcher series:** [23 The Game](../star-catcher-1/) · 24 Polish and Share (this lesson)

### About this lesson

- **Learning objective:** We are learning to polish a game with menus, a saved best score and sound, then test it on the device it's made for.
- **Prior knowledge:** [Construct 3 Lesson 23: Star Catcher 1](../star-catcher-1/) (your Catcher game). From the platformer: [Lesson 10](../title-game-over/) (title and game over), [Lesson 12](../sound-effects/) (sounds) and [Lesson 13](../best-score/) (Local Storage).
- **Files you need:** your Catcher game from Lesson 23; **button-right.png** from [Piskel Lesson 6: Touch Buttons](../../piskel/lesson-06-touch-buttons/); **coin.wav** and **hurt.wav** from [Lesson 12](../sound-effects/) (your own from sfxr.me, or the examples there).
- **Time:** one to two class periods.

### Success criteria

- I can open my saved Catcher game.
- I can add a Title screen whose Play button starts a fresh game.
- I can add a Game Over screen that shows my score and saved best score.
- I can play sounds when I catch a star or a bomb.
- I can test my finished game on a phone and get feedback from a classmate.
- I can save my finished game and hand it in.

### Key vocabulary

| Word | Meaning |
| --- | --- |
| **Polish** | The finishing touches (menus, sound, feedback) that make a game feel complete. |
| **Playtest** | Watching someone else play your game to find what's confusing, too hard or too easy. |

### Colour key

| Colour | Meaning |
| --- | --- |
| Green | Safe to change. Only changes how it looks or sounds. |
| Amber | Changes how the game plays. Use the value given first. |
| Red | Uses part of the free-edition event limit, or breaks the game if it's wrong. |

The **First layout** setting (Part 2) and the key **"catcherBest"** (Part 3) are red. The finished game has **12 events**.

### Asset library

| Picture or sound | File | What it is | From |
| --- | --- | --- | --- |
| ![Right button](../../piskel/lesson-06-touch-buttons/img/button-right.png) | [button-right.png](../../piskel/lesson-06-touch-buttons/img/button-right.png) | Play button (32 × 32) | [Piskel Lesson 6](../../piskel/lesson-06-touch-buttons/) |
| (sound) | [coin.wav](../sound-effects/coin.wav) | Catch sound | [Lesson 12](../sound-effects/) |
| (sound) | [hurt.wav](../sound-effects/hurt.wav) | Bomb sound | [Lesson 12](../sound-effects/) |

**Right-click** a sound file name and choose **Save link as** to download it.

### Where things are

Same places as in [Lesson 10](../title-game-over/): **Layout** and **Event sheet** tabs along the top of the middle area, **Project Bar** top-right (**Layouts**, **Event sheets**, **Sounds**, **Object types**; project name at the top for **First layout**), **Properties Bar** on the left, **Layers Bar** bottom-right, **Preview** ![Preview button](../../assets/construct3/icon-preview.png), the **device toolbar** (F12, then Ctrl + Shift + M in the preview window) as in [Lesson 10.5](../play-on-phone/#part2).

![Where the panels are | Where the panels are in Construct 3: Properties Bar on the left, main toolbar and the Layout 1 and Event sheet 1 tabs along the top, the Layout in the middle, the Asset Browser along the bottom, the Project Bar top right and the Layers Bar bottom right](../../assets/construct3/shots/panel-locations.png)

```brief
Part 1 · Open your game
1 · Open | Menu → Project → Open | Your Lesson 23 Catcher
Part 2 · Title screen
2A · Layout | Add layout + sheet → Title / Title sheet · 360 × 640 · 20, 24, 60 | TitleText 20, 160 · 320 × 80 · STAR CATCHER · 36 · Center | PlayButton button-right.png · 180, 360 · 96 × 96
2B · Play | First layout: Title | Title sheet: Touch On tap PlayButton → Reset global variables · Go to layout Layout 1
Part 3 · Game Over with a best score
3A · Layout | GameOver / GameOver sheet · OverText 20, 140 · FinalText 20, 240 · BestText 20, 290 · PlayButton 180, 420 | Insert Local Storage
3B · Lives ≤ 0 | Delete its 4 actions | Go to layout GameOver
3C · GameOver sheet | On start of layout: FinalText "Score: " & Score · Get item "catcherBest" | On item get: Set item max(Score, ItemValue) · BestText | On item missing: Set item Score · BestText | On tap PlayButton → Go to layout Title
Part 4 · Sounds
4 · Audio | Sounds → Import coin.wav, hurt.wav · Insert Audio | Star catch: Play coin, 0 · Bomb catch: Play hurt, 0
Part 5 · Test and playtest
5 · Phone | Title tab → Preview · F12 · Ctrl + Shift + M · upright | Export Web (HTML5) zip → Classroom · teacher's link | A classmate plays · fix one thing
Part 6 · Save and hand in
6 · Hand in | Menu → Project → Save as → Download a copy | Google Classroom
Extra · Finished early? (optional)
Your own twist | Bonus star · new sprite · or your own difficulty numbers
```

## Part 1 · Open your game

1. Go to [editor.construct.net](https://editor.construct.net/) (log in first if you used a cloud save).
2. **Menu** ![Menu button](../../assets/construct3/icon-menu-button.png) **→ Project → Open**, pick your Catcher game from Lesson 23.
3. **Preview** ![Preview button](../../assets/construct3/icon-preview.png): stars, bombs, score, lives and the speed-up all work. Close the preview tab.

- [ ] Your Catcher game is open and plays

## Part 2 · Title screen

### 2A · The Title layout

| Object | Value |
| --- | --- |
| Layout **Title** (sheet **Title sheet**) | Size 360, 640 · Layer 0 Transparent off · 20, 24, 60 |
| Text **TitleText** | Position 20, 160 · Size 320, 80 · `STAR CATCHER` · font 36 · white · Horizontal alignment Center |
| Sprite **PlayButton** | button-right.png · Position 180, 360 · Size 96, 96 |

1. Add a layout with its own event sheet, and rename them **Title** and **Title sheet**, as in [Lesson 10, step 2A](../title-game-over/#part2). Check Title's **Event sheet** reads **Title sheet**, set its Size and Layer 0 from the table.
2. On the Title layout, insert **TitleText** and **PlayButton** (Load an image from a file → button-right.png) with the values in the table.

### 2B · Start a fresh game

| Title sheet | Condition | Actions, in order |
| --- | --- | --- |
| New | Touch → On tap object → PlayButton | 1. System → Reset global variables<br>2. System → Go to layout → Layout 1 |

1. Click the project's name in the Project Bar and set **First layout** to **Title**.
2. On **Title sheet**, make the event from the table, as in [Lesson 10, step 3B](../title-game-over/#part3). Reset global variables puts Score, Lives **and FallSpeed** back to their starting values.
3. Click the **Title** tab and **Preview** ![Preview button](../../assets/construct3/icon-preview.png). Click the button: the game starts.

- [ ] The project's First layout is **Title**
- [ ] Previewing the Title tab and clicking the button starts a fresh game

## Part 3 · Game Over with a best score

### 3A · The GameOver layout

| Object | Value |
| --- | --- |
| Layout **GameOver** (sheet **GameOver sheet**) | Size 360, 640 · Layer 0 Transparent off · 20, 24, 60 |
| Text **OverText** | 20, 140 · 320 × 80 · `GAME OVER` · font 36 · white · Center |
| Text **FinalText** | 20, 240 · 320 × 40 · (empty) · font 24 · white · Center |
| Text **BestText** | 20, 290 · 320 × 40 · (empty) · font 24 · white · Center |
| **PlayButton** (from Object types) | 180, 420 · 96 × 96 |
| **Local Storage** | Insert it once (it works on every layout) |

1. Add a layout with its own event sheet, renamed **GameOver** and **GameOver sheet**. Set Size and Layer 0 from the table.
2. Insert the three Text objects, drag **PlayButton** from Object types, and insert **Local Storage**, as in [Lesson 13, Part 2](../best-score/#part2).

### 3B · Lives run out → Game Over

1. On **Event sheet 1** ![Event sheet icon](../../assets/construct3/icon-event-sheet.png), find **Lives ≤ 0**. Click each of its 4 actions and press **Delete**.
2. **Add action** → **System** ![System icon: a blue gear](../../assets/construct3/icon-system.png) → **Go to layout** → **GameOver**, as in [Lesson 10, step 4B](../title-game-over/#part4).

### 3C · The GameOver sheet

| GameOver sheet | Condition | Actions, in order |
| --- | --- | --- |
| 1 | System → On start of layout | 1. FinalText → Set text → `"Score: " & Score`<br>2. LocalStorage → Get item → `"catcherBest"` |
| 2 | LocalStorage → On item get → `"catcherBest"` | 1. LocalStorage → Set item → `"catcherBest"`, `max(Score, LocalStorage.ItemValue)`<br>2. BestText → Set text → `"Best: " & max(Score, LocalStorage.ItemValue)` |
| 3 | LocalStorage → On item missing → `"catcherBest"` | 1. LocalStorage → Set item → `"catcherBest"`, `Score`<br>2. BestText → Set text → `"Best: " & Score` |
| 4 | Touch → On tap object → PlayButton | System → Go to layout → Title |

Quick notes: events 2 and 3 are the same as [Lesson 13, Part 4](../best-score/#part4), with their own key, `"catcherBest"`, so the platformer's best score doesn't mix in; here they run on the Game Over screen, straight after the game, while Score still holds this game's points.

1. Make the four events from the table on **GameOver sheet**.
2. Click the **Title** tab and **Preview** ![Preview button](../../assets/construct3/icon-preview.png). Play and lose. **GAME OVER** shows **Score: 9** and **Best: 9** (your numbers). Tap the button: back to the title. Play again with a lower score: Best stays at the higher number.

- [ ] Losing all lives shows GAME OVER with your score and best score
- [ ] The best score stays when a later game scores lower, and after closing the preview
- [ ] The button on Game Over goes back to the title

## Part 4 · Sounds

| Event (Event sheet 1) | Add this action |
| --- | --- |
| Basket On collision with Star | Audio → Play → **coin**, not looping, Volume 0 |
| Basket On collision with Bomb | Audio → Play → **hurt**, not looping, Volume 0 |

1. Right-click **Sounds** in the Project Bar → **Import sounds** → **coin.wav** and **hurt.wav** → **Import**, as in [Lesson 12, step 3A](../sound-effects/#part3).
2. Insert the **Audio** object.
3. Add the two actions from the table. If there's a **Stereo pan** box, leave it at **0**.
4. **Preview** ![Preview button](../../assets/construct3/icon-preview.png) from the Title tab. Your first click on Play lets the browser play sound. Catching a star dings; catching a bomb crunches.

- [ ] Catching a star and a bomb each play their sound

## Part 5 · Test and playtest

1. Click the **Title** tab and **Preview** ![Preview button](../../assets/construct3/icon-preview.png). In the preview window, click the game, press **F12**, then **Ctrl + Shift + M**. Pick a phone in **Dimensions**, leave it upright, and press **F5**, as in [Lesson 10.5, Part 2](../play-on-phone/#part2). Play a full game with the grey circle: Title → play → Game Over → Title.
2. For the real phone, export as in [Lesson 10.5, Part 3](../play-on-phone/#part3): **Menu** ![Menu button](../../assets/construct3/icon-menu-button.png) **→ Project → Export → Web (HTML5) → Next → Next → Download**. Upload the zip, unopened, to the **Phone test** assignment in [Google Classroom](https://classroom.google.com/). When your teacher posts the class link, play it on your phone held **upright** ([Lesson 10.5, Part 4](../play-on-phone/#part4)).
3. Hand the phone (or the laptop) to a classmate. Don't tell them how to play. Watch, and write down one thing that confused them or felt unfair.
4. Fix that one thing. For example: stars too fast at the start → lower **FallSpeed**'s starting value; bombs too common → change **Every 2 seconds** to a bigger number, like **3**, so bombs come less often.

- [ ] The whole game loop plays in the upright phone-shaped preview
- [ ] The Web (HTML5) zip is uploaded to the Phone test assignment
- [ ] A classmate played it and you changed one thing because of what you saw

## Part 6 · Save and hand in

1. **Menu** ![Menu button](../../assets/construct3/icon-menu-button.png) **→ Project → Save as** → `Catcher final yourname`: **Cloud save** if logged in, and also **Menu** ![Menu button](../../assets/construct3/icon-menu-button.png) **→ Project → Save as → Download a copy**.
2. Upload the .c3p to [Google Classroom](https://classroom.google.com/). In the comment, write the one change you made after the playtest.

- [ ] The finished game is saved
- [ ] The .c3p and your playtest note are in Google Classroom

## Extra · Finished early?

Optional. Your own twist, using what you know. Pick **one**:

1. **Bonus star:** draw a 16 × 16 blue star in Piskel ([piskelapp.com](https://www.piskelapp.com/)), make a third pattern **BonusStar** worth **5** points, created **Every 7 seconds**.
2. **Heart pickup:** use **heart.png** from [Piskel Lesson 5](../../piskel/lesson-05-heart-and-flag/) as a falling object that adds 1 life, created **Every 15 seconds**.

## Troubleshooting

| Problem | Fix |
| --- | --- |
| The game starts in the level, not the title | Set **First layout** to **Title**, and Preview from the **Title** tab (2B). |
| A new game starts fast | **Reset global variables** is missing from the Play event (2B). |
| Game Over shows nothing under GAME OVER | The events are on Event sheet 1, or GameOver's **Event sheet** isn't GameOver sheet (3A, 3C). |
| Best never changes | The key isn't `"catcherBest"` in all three places, with quotes (3C). |
| No sound | Click the game once first; check the Audio actions are in the catch events (Part 4). |
| Losing all lives restarts instead of Game Over | The Lives ≤ 0 event still has its old actions (3B). |
