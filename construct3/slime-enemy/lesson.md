---
title: A Slime Enemy
program: Construct 3
foldintro: yes
demolink: ../demos/platformer/
blurb: Put a wobbling slime on the top ground that slides back and forth on its own. If the player touches it, the level starts over. About one class period.
---
Your platformer gets its first enemy: the slime from Piskel. It wobbles, patrols the top ground with the **Sine** ![Sine behaviour icon: an orange wavy line](../../assets/construct3/icon-sine.png) behaviour you already know, and one event starts the level over when the player runs into it. These steps are for Construct 3 in the browser ([editor.construct.net](https://editor.construct.net/)).

@figure ../../piskel/lesson-04-slime-enemy/img/slime.gif The slime you bring in. In the game it wobbles and slides.

**Platformer series:** [0 Jump and Fall](../platformer/) · [1 Outside Assets](../platformer-outside-assets/) · [2 Face the Way You Run](../face-the-way-you-run/) · [3 Jump-thru](../jump-thru-moving-platforms/) · [5 Coins](../collect-coins/) · 6 Slime (this lesson) · [7 Lives](../three-lives/) · [8 Scrolling](../scrolling-level/) · [9 You Win](../flag-you-win/) · [10 Title and Game Over](../title-game-over/) · [11 Touch Buttons](../touch-buttons/) · [12 Sound](../sound-effects/) · [13 Best Score](../best-score/)

### About this lesson

- **Learning objective:** We are learning to add an enemy that moves on its own and makes the player start again.
- **Prior knowledge:** [Construct 3 Lesson 5: Collect Coins and Keep Score](../collect-coins/) (importing a sprite sheet, the Score variable, an On collision event)
- **File you need:** your coins platformer from Lesson 5, and **slime.png** from [Piskel Lesson 4: Slime Enemy](../../piskel/lesson-04-slime-enemy/) (2 frames, 32 × 16).
- **Time:** about one class period.

### Success criteria

- I can open my saved coins platformer.
- I can bring in the slime and place it on the top ground.
- I can make the slime patrol back and forth with Sine.
- I can make the level start over when the player touches the slime.
- I can save my game as a new file and hand it in.

### Key vocabulary

| Word | Meaning |
| --- | --- |
| **Enemy** | An object that hurts or stops the player. |
| **Restart layout** | A System action that puts every object on the layout back where it started, like pressing reset. |
| **Set value** | A System action that puts a new number in a variable, for example Score back to 0. |

### Asset library

| Picture | File | What it is | From |
| --- | --- | --- | --- |
| ![The example slime sprite sheet](../../piskel/lesson-04-slime-enemy/img/slime.png) | [slime.png](../../piskel/lesson-04-slime-enemy/img/slime.png) | Slime, 2 frames (32 × 16) | [Piskel Lesson 4: Slime Enemy](../../piskel/lesson-04-slime-enemy/) |
| ![The example coin sprite sheet](../../piskel/lesson-03-spinning-coin/img/coin.png) | [coin.png](../../piskel/lesson-03-spinning-coin/img/coin.png) | Spinning coin, 4 frames (64 × 16) | [Piskel Lesson 3: Spinning Coin](../../piskel/lesson-03-spinning-coin/) |

No coins game yet? Do [Lesson 5](../collect-coins/) first. This lesson needs its **Score** variable.

### Colour key

| Colour | Meaning |
| --- | --- |
| Green | Safe to change. Only changes how it looks. |
| Amber | Changes how the game plays. Use the value given first, then try your own. |
| Red | Uses part of the free-edition event limit, or breaks the game if it's wrong. |

**Period** and **Magnitude** (Part 3) are amber. The **event** in Part 4 is red.

### Where things are

Same places as in [Lesson 5](../collect-coins/): **Layout 1** ![Layout icon: a green window](../../assets/construct3/icon-layout.png) and **Event sheet 1** ![Event sheet icon](../../assets/construct3/icon-event-sheet.png) tabs along the top of the middle area, **Properties Bar** on the left, **Project Bar** (Object types) top-right, the **Animations Editor** frames panel bottom middle, **Preview** ![Preview button](../../assets/construct3/icon-preview.png) on the main toolbar. The **Behaviors** link is in the Properties Bar, **Behaviors** group.

![Where the panels are | Where the panels are in Construct 3: Properties Bar on the left, main toolbar and the Layout 1 and Event sheet 1 tabs along the top, the Layout in the middle, the Asset Browser along the bottom, the Project Bar top right and the Layers Bar bottom right](../../assets/construct3/shots/panel-locations.png)

```brief
Part 1 · Open your platformer
1 · Open | Menu → Project → Open | Your Lesson 5 coins game
Part 2 · Bring in the slime
2A · Slime sprite | Sprite named Slime | From Sheet: Columns 2 · Rows 1 · 16 × 16 | Delete frame 0 · Speed 3 · Loop on
2B · Place it | Position 960, 327 · Size 48 × 48 | On the top ground
Part 3 · Patrol with Sine
3 · Sine | Slime → Behaviors → Add Sine | Horizontal · Period 3 · Magnitude 80
Part 4 · Touch it and start over
4 · New event | Player On collision with Slime | System Set value Score 0 · System Restart layout
Part 5 · Save as a new game
5 · Save as | Menu → Project → Save as | New name · Download a copy → Google Classroom
Extra · Finished early? (optional)
Second slime | Drag Slime from Object types · 480, 487 | Same Sine, so it patrols the log too
```

## Part 1 · Open your platformer

1. Go to [editor.construct.net](https://editor.construct.net/) (log in first if you used a cloud save).
2. **Menu** ![Menu button](../../assets/construct3/icon-menu-button.png) **→ Project → Open** and pick your coins game from Lesson 5. It opens on the **Layout 1** ![Layout icon: a green window](../../assets/construct3/icon-layout.png) tab.
3. **Preview** ![Preview button](../../assets/construct3/icon-preview.png): the coins spin and count up. Close the preview tab.

- [ ] Your coins platformer is open
- [ ] Preview works and the coins still count

## Part 2 · Bring in the slime

### 2A · The Slime sprite

| Import Frames → From Sheet | Value |
| --- | --- |
| File | slime.png |
| Columns | 2 |
| Rows | 1 |
| Width × Height | 16 × 16 |
| **Animation 1** | Speed **3** · Loop **on** |

Quick notes: the same steps as the Coin in [Lesson 5, step 2A](../collect-coins/#part2), with Columns 2 and Speed 3.

1. On the **Layout 1** ![Layout icon: a green window](../../assets/construct3/icon-layout.png) tab (middle of the screen), double-click an empty part of the layout. Click **Sprite** ![Sprite object: a blue space invader](../../assets/construct3/icon-sprite.png), type **Slime** in **Name**, click **Insert**, then click on the layout. The **Animations Editor** opens.
2. Right-click an empty white spot in the **Animation 1 Frames** panel (bottom middle) → **Import Frames** ![Import Frames: an arrow into a box](../../assets/construct3/icon-import-frames.png) → **From Sheet**. Pick **slime.png**.
3. Type **2** in **Columns**. Check **Rows 1**, **Width 16**, **Height 16**. Click **Add all frames** ![Add all frames button: a 3 by 3 grid](../../assets/construct3/icon-add-all-frames.png). Two slimes appear along the bottom, numbered 0 and 1.
4. Click **Import frames**. The panel reads **(3)**. Right-click the empty **frame 0** → **Delete**. It reads **(2)**.
5. Click **Animation 1** in the Animations list (top-right of the editor). Type **3** in **Speed** and tick **Loop**.
6. Close the Animations Editor with its **X**. A small slime sits on the layout.

### 2B · Place it on the top ground

| Slime | Value |
| --- | --- |
| Position | 960, 327 |
| Size | 48, 48 |

Quick notes: 48 is the Piskel size × 3. Y 327 puts the slime's flat bottom on top of the top ground (the ground's top edge is at Y 348).

1. Click the slime on the layout. In the **Properties Bar** (left side panel), type **Position 960, 327** and **Size 48, 48** (open them with the **▶** arrows if needed). The slime sits on the middle of the top ground.
2. **Preview** ![Preview button](../../assets/construct3/icon-preview.png). The slime wobbles in place. The player walks straight through it for now.

- [ ] Object types lists **Slime**
- [ ] The slime sits on the top ground and wobbles in Preview

## Part 3 · Patrol with Sine

You used **Sine** ![Sine behaviour icon: an orange wavy line](../../assets/construct3/icon-sine.png) on the block in [Lesson 3, step 3A](../jump-thru-moving-platforms/#part3). The slime gets the same behaviour, so it slides left and right on its own.

| Slime → Sine | Value |
| --- | --- |
| Movement | Horizontal |
| Wave | Sine |
| Period | 3 |
| Magnitude | 80 |

Quick notes: the slime slides 80 pixels each way from 960 (from 880 to 1040) once every 3 seconds, so it stays on the top ground.

1. Click the **slime** on the layout. Check the top of the Properties Bar says **Slime**.
2. Click the blue **Behaviors** link (Properties Bar, **Behaviors** group). The window title reads **Slime behaviors**. Click **Add new behavior**.
3. In the **Movements** group, click **Sine** ![Sine behaviour icon: an orange wavy line](../../assets/construct3/icon-sine.png) and click **Add**. Close the window with its **X**.
4. In the Properties Bar, under the new **Sine** ![Sine behaviour icon: an orange wavy line](../../assets/construct3/icon-sine.png) settings, check **Movement Horizontal** and **Wave Sine**. Type **3** in **Period** and **80** in **Magnitude**, pressing **Enter** after each.
5. **Preview** ![Preview button](../../assets/construct3/icon-preview.png). The slime slides left and right across the top ground, slowing at each end.

- [ ] Slime behaviors lists **Sine** ![Sine behaviour icon: an orange wavy line](../../assets/construct3/icon-sine.png)
- [ ] In Preview the slime patrols the top ground and never slides off it

## Part 4 · Touch it and start over

In words: *when the player touches the slime, set the score back to 0 and start the level again.* Score must go back to 0 first, because **Restart layout** puts the coins back but doesn't change variables.

| Condition | Actions, in order |
| --- | --- |
| Player → On collision with another object → **Slime** ![Trigger: green arrow](../../assets/construct3/icon-trigger.png) | System → **Set value** → Score, **0** |
| | System → **Restart layout** |

1. Click the **Event sheet 1** ![Event sheet icon](../../assets/construct3/icon-event-sheet.png) tab. Click **Add event** (bottom of the sheet). Double-click **Player**, then **On collision with another object**. Pick **Slime** in **Object** and click **Done**. The event reads **Player On collision with Slime**.
2. Click **Add action** on that event. Double-click **System** ![System icon: a blue gear](../../assets/construct3/icon-system.png), then **Set value** (in the **Global & local variables** group). Pick **Score**, type **0** in **Value**, and click **Done**.
3. Click **Add action** again. Double-click **System** ![System icon: a blue gear](../../assets/construct3/icon-system.png), then **Restart layout** (in the **Layout** group). It has no settings, so it's added straight away. The event now has two actions.
4. **Preview** ![Preview button](../../assets/construct3/icon-preview.png). Collect a coin or two, then run into the slime. Everything jumps back to the start: the player at the left, all four coins back, and **Coins: 0**.

> **Test tip:** climb to the top ground and walk into the slime.

- [ ] The new event reads **Player On collision with Slime** with two actions
- [ ] In Preview, touching the slime puts everything back to the start
- [ ] After a restart the counter shows **Coins: 0** and counts up from 1 again

## Part 5 · Save as a new game

1. **Menu** ![Menu button](../../assets/construct3/icon-menu-button.png) **→ Project → Save as**, new name (for example `Platformer slime yourname`): **Cloud save** if logged in, **Download a copy** as a guest.
2. **To hand in:** **Menu** ![Menu button](../../assets/construct3/icon-menu-button.png) **→ Project → Save as → Download a copy**, upload the .c3p to [Google Classroom](https://classroom.google.com/).

- [ ] The game is saved with a new name
- [ ] The .c3p file is uploaded to Google Classroom

## Extra · Finished early?

Optional. A second slime on the first log.

| Slime (second) | Value |
| --- | --- |
| Position | 480, 487 |
| Size | 48, 48 |

1. Drag **Slime** from **Object types** onto the layout. Type **Position 480, 487** and **Size 48, 48**. It sits on the log.
2. It already has **Sine** ![Sine behaviour icon: an orange wavy line](../../assets/construct3/icon-sine.png), because behaviours belong to the object type. Click the new slime and, in the Properties Bar under **Sine** ![Sine behaviour icon: an orange wavy line](../../assets/construct3/icon-sine.png), type **Period 3** and **Magnitude 40**, so it stays over the log.
3. Preview. You now have to jump over a slime to reach the block. Touching either slime restarts the level, because the event names the **Slime** object type.

## Troubleshooting

| Problem | Fix |
| --- | --- |
| The slime shows two slimes side by side | Use **From Sheet** with Columns 2, not From Files (2A). |
| The slime floats or sinks into the ground | Check **Position 960, 327** and **Size 48, 48** (2B). |
| The slime slides off the top ground | **Magnitude** is too big. Set it to **80** (Part 3). |
| Touching the slime does nothing | The event starts with Slime instead of Player, or names the wrong object. Remake it from **Player** (Part 4). |
| The counter doesn't go back to 0 | **Set value Score 0** is missing (Part 4). |
