---
title: Sound Effects
program: Construct 3
foldintro: yes
demolink: ../demos/platformer/
blurb: Make retro jump, coin and hurt sounds in your browser at sfxr.me, bring them into Construct 3, and play each one at the right moment with the Audio object. About one class period.
---
Games feel alive when they make noise. You make three retro sound effects at **sfxr.me**, import them into your platformer, and add an **Audio** object. Then one new event and two new actions play a jump sound, a coin sound and a hurt sound. These steps are for Construct 3 in the browser ([editor.construct.net](https://editor.construct.net/)).

**Platformer series:** [0 Jump and Fall](../platformer/) · [1 Outside Assets](../platformer-outside-assets/) · [2 Face the Way You Run](../face-the-way-you-run/) · [3 Jump-thru](../jump-thru-moving-platforms/) · [5 Coins](../collect-coins/) · [6 Slime](../slime-enemy/) · [7 Lives](../three-lives/) · [8 Scrolling](../scrolling-level/) · [9 You Win](../flag-you-win/) · [10 Title and Game Over](../title-game-over/) · [11 Touch Buttons](../touch-buttons/) · 12 Sound (this lesson) · [13 Best Score](../best-score/)

### About this lesson

- **Learning objective:** We are learning to add sound effects that play when things happen in a game.
- **Prior knowledge:** [Construct 3 Lesson 11: Touch Buttons](../touch-buttons/) (your touch platformer). The coin event is from [Lesson 5](../collect-coins/#part4) and the hit event from [Lesson 7](../three-lives/#part4).
- **File you need:** your touch platformer from Lesson 11. The three sounds you make in Part 2 (or the examples below).
- **Also:** headphones or speakers.
- **Time:** about one class period.

### Success criteria

- I can open my saved touch platformer.
- I can make and download three sound effects at sfxr.me.
- I can import sounds into my project and add the Audio object.
- I can play the right sound when the player jumps, collects a coin and gets hurt.
- I can save my game as a new file and hand it in.

### Key vocabulary

| Word | Meaning |
| --- | --- |
| **Sound effect** | A short sound that plays when something happens, like a coin pickup. |
| **WAV** | A sound file type. sfxr.me saves WAV files, and Construct 3 converts them when you import. |
| **Audio object** | The object that plays sounds. Like Keyboard and Touch, it isn't a picture. |
| **On jump** ![Trigger: green arrow](../../assets/construct3/icon-trigger.png) | A Platform trigger that runs at the moment the player jumps, whether from a key or a button. |
| **Volume (dB)** | How loud a sound plays. **0** is its normal loudness; negative numbers like **-10** are quieter. |

### Asset library

Example sounds, if you can't use sfxr.me. **Right-click** a file name and choose **Save link as** (a normal click may just play it).

| File | What it is |
| --- | --- |
| [jump.wav](jump.wav) | A rising bleep for jumping |
| [coin.wav](coin.wav) | A two-note ding for coins |
| [hurt.wav](hurt.wav) | A falling crunch for getting hit |

### Colour key

| Colour | Meaning |
| --- | --- |
| Green | Safe to change. Only changes how it sounds. |
| Amber | Changes how the game plays or how loud it is. Use the value given first. |
| Red | Uses part of the free-edition event limit, or breaks the game if it's wrong. |

The **Volume** values (Part 4) are amber. The **On jump** ![Trigger: green arrow](../../assets/construct3/icon-trigger.png) event (Part 4) is red: it's one more of your free events (15 in all).

### Where things are

| Thing | Where on the screen |
| --- | --- |
| **Project Bar**, its **Sounds** folder | Top-right panel, under Object types and the other folders |
| **Event sheet 1** ![Event sheet icon](../../assets/construct3/icon-event-sheet.png) tab | Along the top of the middle area |
| **Preview** ![Preview button](../../assets/construct3/icon-preview.png) | Main toolbar |
| **sfxr.me** buttons | Left side of the [sfxr.me](https://sfxr.me/) page: **Pickup/coin**, **Jump**, **Hit/hurt** and more. The **sfx.wav** download link is in the **Download** area under the sound settings. |

![Where the panels are | Where the panels are in Construct 3: Properties Bar on the left, main toolbar and the Layout 1 and Event sheet 1 tabs along the top, the Layout in the middle, the Asset Browser along the bottom, the Project Bar top right and the Layers Bar bottom right](../../assets/construct3/shots/panel-locations.png)

```brief
Part 1 · Open your platformer
1 · Open | Menu → Project → Open | Your Lesson 11 touch game
Part 2 · Make three sounds
2 · sfxr.me | Jump → sfx.wav link → rename jump.wav | Pickup/coin → coin.wav · Hit/hurt → hurt.wav
Part 3 · Bring them in
3A · Import | Project Bar → right-click Sounds → Import sounds | jump, coin, hurt
3B · Audio | Insert Audio
Part 4 · Play them
4A · Coin | Coin event: add Audio Play coin | Volume 0
4B · Jump | New event: Player On jump | Audio Play jump · Volume -10
4C · Hurt | Hit event: add Audio Play hurt | Volume 0
Part 5 · Save as a new game
5 · Save as | Menu → Project → Save as | Download a copy → Google Classroom
Extra · Finished early? (optional)
Win sound | Win's sheet: On start of layout → Audio Play coin, Volume 0
```

## Part 1 · Open your platformer

1. Go to [editor.construct.net](https://editor.construct.net/) (log in first if you used a cloud save).
2. **Menu** ![Menu button](../../assets/construct3/icon-menu-button.png) **→ Project → Open**, pick your touch game from Lesson 11.
3. Click the **Title** tab and **Preview** ![Preview button](../../assets/construct3/icon-preview.png). Play a little. It's silent. Close the preview tab.

- [ ] Your touch platformer is open
- [ ] Preview works from the Title tab

## Part 2 · Make three sounds

[sfxr.me](https://sfxr.me/) makes a new random sound in a style each time you click a button, and plays it. Click until you like one, then download it with the **sfx.wav** link (in the **Download** area under the sound settings).

| Sound | sfxr.me button | Rename the download to |
| --- | --- | --- |
| Jump | **Jump** | jump.wav |
| Coin | **Pickup/coin** | coin.wav |
| Hurt | **Hit/hurt** | hurt.wav |

1. Open [sfxr.me](https://sfxr.me/) in a new tab. Put your headphones on.
2. Click **Jump**. A short sound plays. Click **Jump** again for a different one, until you like it.
3. Click the **sfx.wav** link (in the **Download** area under the sound settings). A file called **sfx.wav** downloads. In your Downloads folder, rename it **jump.wav**.
4. Click **Pickup/coin** until you like the sound, then click the **sfx.wav** link. Rename it **coin.wav**.
5. Click **Hit/hurt** until you like the sound, then click the **sfx.wav** link. Rename it **hurt.wav**.

> **Pick the right one:** rename each file right after you download it. Otherwise your Downloads fills with **sfx.wav**, **sfx (1).wav**, **sfx (2).wav** and it's hard to tell them apart.

- [ ] jump.wav, coin.wav and hurt.wav are in your Downloads folder
- [ ] Each one plays the right kind of sound when you open it

## Part 3 · Bring them in

### 3A · Import the sounds

1. In the **Project Bar** (top-right panel), find the **Sounds** folder. Right-click it and choose **Import sounds**. A window opens to pick files.
2. Pick **jump.wav**, **coin.wav** and **hurt.wav** (hold **Ctrl** and click each one), then click **Open**. Construct shows an import window listing the three files. Click **Import**.
3. Open the **Sounds** folder in the Project Bar. It lists **jump**, **coin** and **hurt**.

> **Pick the right one:** use the **Sounds** folder, not **Music**. Music is for long songs that stream; short effects belong in Sounds so they play straight away.

### 3B · The Audio object

1. Click the **Layout 1** ![Layout icon: a green window](../../assets/construct3/icon-layout.png) tab. Double-click the layout → **Audio** → **Insert**. Nothing appears on the layout. **Audio** now shows under **Object types**.

- [ ] The Sounds folder lists jump, coin and hurt
- [ ] **Audio** is under Object types

## Part 4 · Play them

### 4A · Coin sound

| Event sheet 1 | Event | Add this action | Audio file | Loop | Volume |
| --- | --- | --- | --- | --- | --- |
| Lesson 5 | Player On collision with Coin | Audio → **Play** | coin | not looping | 0 |

1. Click the **Event sheet 1** ![Event sheet icon](../../assets/construct3/icon-event-sheet.png) tab and find **Player On collision with Coin**.
2. Click **Add action** on that event → **Audio** → **Play**. Pick **coin** in **Audio file**, leave **Loop** on **not looping**, type **0** in **Volume**, and leave **Tag** empty. If there's a **Stereo pan** box, leave it at **0**. Click **Done**. The coin event now has 4 actions.

### 4B · Jump sound

| Event sheet 1 | Condition | Action | Volume |
| --- | --- | --- | --- |
| New | Player → **On jump** ![Trigger: green arrow](../../assets/construct3/icon-trigger.png) (Platform) | Audio → **Play** → jump | -10 |

1. **Add event** → **Player** → **On jump** ![Trigger: green arrow](../../assets/construct3/icon-trigger.png) (in the **Platform** ![Platform behaviour icon: an orange running figure](../../assets/construct3/icon-platform-behavior.png) group; it has a green trigger arrow) → it's added straight away.
2. **Add action** → **Audio** → **Play** → **jump**, not looping, Volume **-10**, Tag empty → **Done**.

> **What changed:** On jump runs for every jump, from the Up arrow key and from the ▲ button, so one event covers both. The jump plays often, so -10 makes it quieter than the coin.

### 4C · Hurt sound

1. Find the hit event from Lesson 7: **Player is overlapping Slime** with **✗ Player is flashing**.
2. **Add action** on it → **Audio** → **Play** → **hurt**, not looping, Volume **0**, Tag empty → **Done**. The hit event now has 4 actions.
3. Click the **Title** tab and **Preview** ![Preview button](../../assets/construct3/icon-preview.png). Click Play. Jump: bleep. Grab a coin: ding. Touch a slime: crunch.

> **Test tip:** browsers stay silent until you click or tap the page once. Your first click on **Play** does that, so the sounds work from then on.

- [ ] The coin event and the hit event each have an **Audio Play** action
- [ ] A new **Player On jump** event plays **jump**
- [ ] In Preview you hear all three sounds at the right moments

## Part 5 · Save as a new game

1. **Menu** ![Menu button](../../assets/construct3/icon-menu-button.png) **→ Project → Save as**, new name (for example `Platformer sound yourname`): **Cloud save** if logged in, **Download a copy** as a guest.
2. **To hand in:** **Menu** ![Menu button](../../assets/construct3/icon-menu-button.png) **→ Project → Save as → Download a copy**, upload the .c3p to [Google Classroom](https://classroom.google.com/).

- [ ] The game is saved with a new name
- [ ] The .c3p file is uploaded to Google Classroom

## Extra · Finished early?

Optional. A sound when you win.

1. Open **Event sheet 2** (the Win layout's sheet). On the **On start of layout** ![Trigger: green arrow](../../assets/construct3/icon-trigger.png) event, **Add action** → **Audio** → **Play** → **coin**, not looping, Volume **0**.
2. Want a different win sound? Make one at [sfxr.me](https://sfxr.me/) with **Powerup**, save it as **win.wav**, import it into **Sounds**, and pick **win** instead.

## Troubleshooting

| Problem | Fix |
| --- | --- |
| No sound at all | Click the game once first (browsers block sound until then). Check the laptop's volume and your headphones. |
| One sound is missing | Its **Play** action is missing or picks the wrong file. Check 4A–4C. |
| The jump sound plays twice | There are two **On jump** ![Trigger: green arrow](../../assets/construct3/icon-trigger.png) events. Delete one. |
| The sound plays late | It's in the **Music** folder. Right-click it in Music → **Delete**, then import it into **Sounds** (3A). |
| **Audio** isn't in the Add action list | Insert the Audio object first (3B). |
| A sound is far too loud | Type a negative Volume, like **-10** (4B). |
