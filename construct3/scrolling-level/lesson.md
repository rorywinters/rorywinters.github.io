---
title: A Bigger Level That Scrolls
program: Construct 3
foldintro: yes
demolink: ../demos/platformer/
blurb: Make the level three screens long, let the camera follow the player with Scroll To, and put the coin and lives counters on a HUD layer so they stay on the screen. About one class period.
---
Your level is one screen wide. In this lesson you make it **three screens** long, add more platforms, coins and a second slime, and give the player the **Scroll To** behaviour so the camera follows. The counters move to a new **HUD** layer that doesn't scroll, so they stay in the corner. These steps are for Construct 3 in the browser ([editor.construct.net](https://editor.construct.net/)).

**Platformer series:** [0 Jump and Fall](../platformer/) · [1 Outside Assets](../platformer-outside-assets/) · [2 Face the Way You Run](../face-the-way-you-run/) · [3 Jump-thru](../jump-thru-moving-platforms/) · [5 Coins](../collect-coins/) · [6 Slime](../slime-enemy/) · [7 Lives](../three-lives/) · 8 Scrolling (this lesson) · [9 You Win](../flag-you-win/) · [10 Title and Game Over](../title-game-over/) · [11 Touch Buttons](../touch-buttons/) · [12 Sound](../sound-effects/) · [13 Best Score](../best-score/)

### About this lesson

- **Learning objective:** We are learning to make a level bigger than the screen, with a camera that follows the player and a HUD that stays still.
- **Prior knowledge:** [Construct 3 Lesson 7: Three Lives and a Flash](../three-lives/) (your lives game). From [Lesson 1](../platformer-outside-assets/): Layout size and Layer 0 settings.
- **File you need:** your lives platformer from Lesson 7. No new pictures.
- **Time:** about one class period.

### Success criteria

- I can open my saved lives platformer.
- I can make the layout three screens wide.
- I can make the camera follow the player with Scroll To.
- I can put the counters on a HUD layer that doesn't scroll.
- I can build the rest of the level from platforms, coins and a slime.
- I can save my game as a new file and hand it in.

### Key vocabulary

| Word | Meaning |
| --- | --- |
| **Viewport** | The part of the layout you can see on the screen at once: 1280 × 720 here. |
| **Scroll To** | A behaviour that keeps the camera centred on an object as it moves. |
| **Layer** | A see-through sheet that objects sit on. Layers stack on top of each other. |
| **HUD** | Heads-up display: the score, lives and buttons that stay on the screen while the game scrolls. |
| **Parallax** | How much a layer moves when the camera scrolls. **100** moves with the level; **0** never moves. |

### Colour key

| Colour | Meaning |
| --- | --- |
| Green | Safe to change. Only changes how it looks. |
| Amber | Changes how the game plays. Use the value given first, then try your own. |
| Red | Uses up a free-edition limit, or breaks the game if it's wrong. |

The **platform positions** (Part 5) are amber. The **HUD layer** (Part 4) is red: the free edition allows only **2 layers** per layout, and this is your second one, so later HUD things (buttons in Lesson 11) go on this same layer.

### Where things are

| Thing | Where on the screen |
| --- | --- |
| **Layout 1** ![Layout icon: a green window](../../assets/construct3/icon-layout.png) and **Event sheet 1** ![Event sheet icon](../../assets/construct3/icon-event-sheet.png) tabs | Along the top of the middle area |
| **Properties Bar** | Left side panel |
| **Project Bar** (Layouts, Object types) | Top-right panel |
| **Layers Bar** | Bottom-right panel. Lists **Layer 0** now. |
| **Behaviors** link | Properties Bar, **Behaviors** group |
| **Preview** ![Preview button](../../assets/construct3/icon-preview.png) | Main toolbar, top of the window (F5) |

If a bar is missing, open **Menu** ![Menu button](../../assets/construct3/icon-menu-button.png) **→ View** and tick it. To see the whole long layout, hold **Ctrl** and scroll the mouse wheel over it (this only zooms the editor view).

![Where the panels are | Where the panels are in Construct 3: Properties Bar on the left, main toolbar and the Layout 1 and Event sheet 1 tabs along the top, the Layout in the middle, the Asset Browser along the bottom, the Project Bar top right and the Layers Bar bottom right](../../assets/construct3/shots/panel-locations.png)

```brief
Part 1 · Open your platformer
1 · Open | Menu → Project → Open | Your Lesson 7 lives game
Part 2 · A wider layout
2 · Layout size | Project Bar → Layout 1 | Size 3840 × 720 (3 screens)
Part 3 · The camera follows
3 · Scroll To | Player → Behaviors → Add Scroll To | Preview: camera follows
Part 4 · A HUD layer
4A · New layer | Layers Bar → Add layer at top | Name HUD · Parallax 0, 0
4B · Move the counters | CoinText, LivesText, heart → layer HUD | They stay put in Preview
Part 5 · Build the rest of the level
5A · Platforms | Drag from Object types · Layer 0 | block 1200,420 · ground 1440,500 · log 1720,440 · ground 2000,520 · block 2240,440 | log 2440,380 · ground 2720,460 · ground 3100,560 · block 3340,480 · ground 3560,400 | Blocks: Sine Period 4 · Magnitude 40
5B · Coins and slime | Coins 1440,436 · 1720,376 · 2000,456 · 2440,316 · 3100,496 · 3520,336 | Slime 2720, 407 · Sine Period 3 · Magnitude 80
Part 6 · Save as a new game
6 · Save as | Menu → Project → Save as | Download a copy → Google Classroom
Extra · Finished early? (optional)
No running off the left | Player → Add Bound to layout
```

## Part 1 · Open your platformer

1. Go to [editor.construct.net](https://editor.construct.net/) (log in first if you used a cloud save).
2. **Menu** ![Menu button](../../assets/construct3/icon-menu-button.png) **→ Project → Open**, pick your lives game from Lesson 7. It opens on the **Layout 1** ![Layout icon: a green window](../../assets/construct3/icon-layout.png) tab.
3. **Preview** ![Preview button](../../assets/construct3/icon-preview.png): coins, slime and lives all work. Close the preview tab.

- [ ] Your lives platformer is open
- [ ] Preview works

## Part 2 · A wider layout

| Layout 1 | Before | After |
| --- | --- | --- |
| Size | 1280, 720 | 3840, 720 |

Quick notes: 3840 is 3 × 1280. The height stays 720, so the level is three screens wide and one screen tall. The viewport stays 1280 × 720.

1. In the **Project Bar** (top-right panel), open **Layouts** and click **Layout 1** ![Layout icon: a green window](../../assets/construct3/icon-layout.png). The Properties Bar (left side panel) shows the layout's settings.
2. Find **Size** and click its **▶** arrow. Type **3840** in **Width** and leave **Height** at **720**. Press **Enter**. The layout's white area stretches far to the right of the dotted rectangle (the dotted rectangle is still one screen).
   ![Layout properties | The Layout properties in the Properties Bar: Name, Event sheet, Size (open it with the ▶ arrow), Unbounded scrolling, Sampling, Projection](../../assets/construct3/shots/layout-properties.png)
3. Hold **Ctrl** and scroll the mouse wheel down over the layout to zoom out until you see the whole long layout. Your platforms are all on the left third.

- [ ] Layout 1's Size reads 3840, 720
- [ ] The layout is three times as wide as the dotted rectangle

## Part 3 · The camera follows

1. On the **Layout 1** ![Layout icon: a green window](../../assets/construct3/icon-layout.png) tab, click the **player**. Check the top of the Properties Bar says **Player**.
2. Click the blue **Behaviors** link → **Add new behavior**. Find **Scroll To** (in the **General** group, or type **Scroll** in the **Search** box). Click it, then **Add**. **Player behaviors** now lists Scroll To. Close the window.
3. **Preview** ![Preview button](../../assets/construct3/icon-preview.png). Run to the right past the top ground. The view slides along with the player, and you can see the empty sky to the right. Run back left: the view stops at the left edge of the layout. The empty sky is expected: Part 5 fills it with platforms.

> **What changed:** Scroll To has no settings to type. It keeps the player in the middle of the screen, except near the ends of the layout, where the camera stops so you never see past the edge.

Notice the **Coins** and **Lives** counters slide off the screen to the left as you run right. Part 4 fixes that.

- [ ] Player behaviors lists **Scroll To**
- [ ] In Preview the view follows the player to the right

## Part 4 · A HUD layer

The counters are on **Layer 0** with everything else, so they scroll away. You put them on a new layer with **Parallax 0**, so that layer never moves.

### 4A · Make the HUD layer

| New layer | Value |
| --- | --- |
| Name | HUD |
| Parallax | 0, 0 |
| Transparent | ticked (see-through) |

Quick notes: the HUD layer must be **above** Layer 0 in the Layers Bar, so the counters draw on top of the game.

1. In the **Layers Bar** (bottom-right panel), right-click **Layer 0** and choose **Add layer at top**. A new layer (**Layer 1**) appears above Layer 0 in the list.
   ![Layers Bar | The Layers Bar (bottom-right panel): Layer 0 with its visible tick box and lock](../../assets/construct3/shots/layers-bar-layer0-locked.png)
2. Click the new layer. In the **Properties Bar**, type **HUD** in **Name** and press **Enter**. The Layers Bar now shows **HUD** above **Layer 0**.
3. Find **Parallax** and click its **▶** arrow. Type **0** in **X** and **0** in **Y**.
4. Check **Transparent** is ticked. If it isn't, tick it, or the HUD layer would cover the whole game with a solid colour.

### 4B · Move the counters onto it

1. On the **Layout 1** ![Layout icon: a green window](../../assets/construct3/icon-layout.png) tab, right-click **Coins: 0** (the CoinText) and choose **Move to layer → HUD**. Nothing seems to move. That's expected: it's in the same spot, now on HUD.
2. Do the same for **Lives: 3** (LivesText): right-click it → **Move to layer → HUD**.
3. Do the same for the **heart**: right-click it → **Move to layer → HUD**.
4. Check: click **CoinText**. In the Properties Bar, **Layer** reads **HUD**. Do the same for LivesText and the heart.
5. **Preview** ![Preview button](../../assets/construct3/icon-preview.png). Run right. The level scrolls, and the counters stay in the top-left corner the whole time.

> **Pick the right one:** move **only** the three counters. If the player or a platform ends up on HUD, it will stay frozen on the screen while everything else scrolls.

- [ ] The Layers Bar shows **HUD** above **Layer 0**
- [ ] HUD has **Parallax 0, 0**
- [ ] In Preview the counters stay in the corner while the level scrolls

## Part 5 · Build the rest of the level

Click **Layer 0** in the Layers Bar first, so the new objects land on the game layer, not on HUD.

### 5A · Platforms

| # | Object | Position X, Y | Size W × H |
| --- | --- | --- | --- |
| 1 | block | 1200, 420 | 64, 64 |
| 2 | ground | 1440, 500 | 256, 64 |
| 3 | log | 1720, 440 | 192, 64 |
| 4 | ground | 2000, 520 | 256, 64 |
| 5 | block | 2240, 440 | 64, 64 |
| 6 | log | 2440, 380 | 192, 64 |
| 7 | ground | 2720, 460 | 256, 64 |
| 8 | ground | 3100, 560 | 256, 64 |
| 9 | block | 3340, 480 | 64, 64 |
| 10 | ground | 3560, 400 | 256, 64 |

Quick notes: every step up is 80 or less and every gap is 124 or less, so each jump can be made. The blocks share the Lesson 3 Sine (behaviours belong to the object type), so they slide too: give each one **Period 4** and **Magnitude 40** under **Sine** ![Sine behaviour icon: an orange wavy line](../../assets/construct3/icon-sine.png) in the Properties Bar. The logs are Jump-thru.

1. Click **Layer 0** in the **Layers Bar**. It's highlighted.
2. Drag the **scroll bar** along the bottom of the layout view to the right, until you see the empty area right of the top ground.
3. Drag **block** from **Object types** (Project Bar) onto the layout. Type **Position 1200, 420** and **Size 64, 64**. Under **Sine** ![Sine behaviour icon: an orange wavy line](../../assets/construct3/icon-sine.png) in the Properties Bar, type **Period 4** and **Magnitude 40**. The block appears just right of the top ground, a little lower.
4. Drag **ground** from Object types. Type **Position 1440, 500**, **Size 256, 64**.
5. Drag **log** from Object types. Type **Position 1720, 440**, **Size 192, 64**.
6. Drag **ground**. Type **Position 2000, 520**, **Size 256, 64**.
7. Drag **block**. Type **Position 2240, 440**, **Size 64, 64**, Sine **Period 4**, **Magnitude 40**.
8. Drag **log**. Type **Position 2440, 380**, **Size 192, 64**.
9. Drag **ground**. Type **Position 2720, 460**, **Size 256, 64**.
10. Drag **ground**. Type **Position 3100, 560**, **Size 256, 64**.
11. Drag **block**. Type **Position 3340, 480**, **Size 64, 64**, Sine **Period 4**, **Magnitude 40**.
12. Drag **ground**. Type **Position 3560, 400**, **Size 256, 64**. This is the last platform, near the right end of the layout.
13. **Preview** ![Preview button](../../assets/construct3/icon-preview.png) and run the whole level, left to right.

> **Pick the right one:** drag the platforms from **Object types**, never the PNGs from Downloads (that makes ground2, log2, block2, which aren't Solid or Jump-thru).

### 5B · Coins and a second slime

| Object | Position X, Y | Size W × H | Sits above |
| --- | --- | --- | --- |
| Coin | 1440, 436 | 32, 32 | platform 2 |
| Coin | 1720, 376 | 32, 32 | platform 3 |
| Coin | 2000, 456 | 32, 32 | platform 4 |
| Coin | 2440, 316 | 32, 32 | platform 6 |
| Coin | 3100, 496 | 32, 32 | platform 8 |
| Coin | 3520, 336 | 32, 32 | platform 10 |
| Slime | 2720, 407 | 48, 48 | platform 7 · Sine **Period 3** · **Magnitude 80** |

Quick notes: each coin is 32 above its platform's top, at the height of the player's body. The slime's bottom sits on platform 7 and its patrol (2640 to 2800) stays on it.

1. Drag **Coin** from Object types six times, typing each Position from the table and **Size 32, 32**. Six coins spin over the new platforms.
2. Drag **Slime** from Object types. Type **Position 2720, 407**, **Size 48, 48**, and under **Sine** ![Sine behaviour icon: an orange wavy line](../../assets/construct3/icon-sine.png) type **Period 3** and **Magnitude 80**.
3. **Preview** ![Preview button](../../assets/construct3/icon-preview.png). Run the whole level, collecting coins. The second slime patrols platform 7 and takes a life like the first.

- [ ] 10 new platforms reach from the top ground to near the right end
- [ ] 6 new coins and a second slime are on Layer 0
- [ ] In Preview you can run and jump from the start to the last platform

## Part 6 · Save as a new game

1. **Menu** ![Menu button](../../assets/construct3/icon-menu-button.png) **→ Project → Save as**, new name (for example `Platformer scrolling yourname`): **Cloud save** if logged in, **Download a copy** as a guest.
2. **To hand in:** **Menu** ![Menu button](../../assets/construct3/icon-menu-button.png) **→ Project → Save as → Download a copy**, upload the .c3p to [Google Classroom](https://classroom.google.com/).

- [ ] The game is saved with a new name
- [ ] The .c3p file is uploaded to Google Classroom

## Extra · Finished early?

Optional. Stop the player running off the left edge of the layout.

1. Click the **player** → **Behaviors** → **Add new behavior** → **Bound to layout** (General group) → **Add**.
2. Preview and run left from the start. The player stops at the left edge instead of falling off.

## Troubleshooting

| Problem | Fix |
| --- | --- |
| The layout didn't get wider | You changed the Size of an object, not of Layout 1. Click **Layout 1** ![Layout icon: a green window](../../assets/construct3/icon-layout.png) in the Project Bar first (Part 2). |
| The camera doesn't move | Scroll To is on the wrong object, or missing. Check **Player behaviors** (Part 3). |
| The counters still scroll away | They're still on Layer 0, or HUD's Parallax isn't 0, 0 (Part 4). |
| The whole game is hidden behind a colour | HUD's **Transparent** is unticked. Tick it (4A). |
| A platform or the player is frozen on the screen | It's on the HUD layer. Right-click it → **Move to layer → Layer 0**. |
| New objects keep landing on HUD | Click **Layer 0** in the Layers Bar before you drag (Part 5). |
| A block slides too far to jump | Its Sine Magnitude is bigger than 40. Type **40** (5A). |
| A gap is too far to jump | Check that platform's Position against the table (5A). |
