---
status: approved
title: Jump Up Through and Ride: Jump-thru and Moving Platforms
program: Construct 3
foldintro: yes
video: https://youtu.be/NK9VvvWP_Zs
demolink: ../demos/platformer/
blurb: Open your saved platformer, turn the log into a platform you can jump up through from below, and make the block slide back and forth so the player rides it. About half a class.
---
You start from the platformer you already saved. You change the log so the player can jump up through it from underneath and land on top, stack three more logs like stairs above the starting ground, and make the block slide left and right like a moving platform the player can ride. No new drawing and no new events. These steps are for Construct 3 in the browser ([editor.construct.net](https://editor.construct.net/)).

### About this lesson

- **Learning objective:** We are learning to use behaviours to change how platforms act: one you can jump through from below, and one that moves.
- **Prior knowledge:** [Construct 3 Lesson 2: Face the Way You Run](../face-the-way-you-run/) (opening a saved project, adding a behaviour, Save as). Your saved platformer from [Lesson 1: Jump and Fall with Outside Assets](../platformer-outside-assets/) or Lesson 2 works. It needs a **Player**, a **ground**, a **log** and a **block**.
- **File you need:** your saved platformer (cloud save or the .c3p file you downloaded). No saved game? Use the starter game in the Asset library below.
- **Time:** about half a class period.

### Success criteria

- I can open my saved platformer in Construct 3.
- I can give a platform the Jump-thru behaviour so the player jumps up through it and lands on top.
- I can make a platform slide back and forth with the Sine behaviour and ride it.
- I can save my game as a new file and hand it in.

### Key vocabulary

| Word | Meaning |
| --- | --- |
| **Jump-thru** | A behaviour that makes a platform solid only from above. The player passes up through it from below and stands on top. |
| **Sine** ![Sine behaviour icon: an orange wavy line](../../assets/construct3/icon-sine.png) | A behaviour that moves an object back and forth smoothly, over and over, with no events. |
| **Magnitude** | How far Sine moves the object each way from where you placed it, in pixels. |
| **Period** | How many seconds one full trip there and back takes. A smaller number is faster. |

### Asset library

Missing a picture from Piskel? Use these examples. Click a file name to download it, then drag it in the way you did in Lesson 1.

| Picture | File | What it is | From |
| --- | --- | --- | --- |
| ![The example grassy ground strip](../../piskel/lesson-00-three-platforms/img/ground.png) | [ground.png](../../piskel/lesson-00-three-platforms/img/ground.png) | Ground platform, 64 × 16 | [Piskel Lesson 0: Three Platforms](../../piskel/lesson-00-three-platforms/) |
| ![The example log](../../piskel/lesson-00-three-platforms/img/log.png) | [log.png](../../piskel/lesson-00-three-platforms/img/log.png) | Log platform, 48 × 16 | [Piskel Lesson 0: Three Platforms](../../piskel/lesson-00-three-platforms/) |
| ![The example stone block](../../piskel/lesson-00-three-platforms/img/block.png) | [block.png](../../piskel/lesson-00-three-platforms/img/block.png) | Stone block, 16 × 16 | [Piskel Lesson 0: Three Platforms](../../piskel/lesson-00-three-platforms/) |
| ![The example alien sprite sheet](../../piskel/lesson-00-jumping-alien/img/finished-sprite-sheet.png) | [alien.png](../../piskel/lesson-00-jumping-alien/img/finished-sprite-sheet.png) | Jumping Alien, 5 poses (160 × 32) | [Piskel Lesson 1: Jumping Alien Sprite](../../piskel/lesson-00-jumping-alien/) |
| ![The example side-view runner sprite sheet](../../piskel/lesson-02-side-view-runner/img/runner-sheet.png) | [runner.png](../../piskel/lesson-02-side-view-runner/img/runner-sheet.png) | Side-view runner, 2 frames (64 × 32) | [Piskel Lesson 2: Side-View Runner](../../piskel/lesson-02-side-view-runner/) |

**No saved platformer?** Download the starter game, [platformer-starter.c3p](platformer-starter.c3p): the finished Lesson 2 platformer with the runner, ground, log and block, ready for this lesson. Open it with **Menu** ![Menu button](../../assets/construct3/icon-menu-button.png) **→ Project → Open** (Part 1). Or build your own first in [Lesson 1: Jump and Fall with Outside Assets](../platformer-outside-assets/) Parts 1 to 4.

### Where things are

| Thing | Where on the screen |
| --- | --- |
| **Layout 1** ![Layout icon: a green window](../../assets/construct3/icon-layout.png) and **Event sheet 1** ![Event sheet icon](../../assets/construct3/icon-event-sheet.png) tabs | Along the top of the middle area |
| **Properties Bar** | Left side panel. Shows the settings of whatever you clicked. |
| **Project Bar** (**Object types**) | Top-right panel |
| **Behaviors** link | Properties Bar, **Behaviors** group, beside **Add / edit** |
| **Preview** ![Preview button: a black play triangle](../../assets/construct3/icon-preview.png) | Main toolbar, top of the window, right of the undo arrows (Shortcut: F5) |
| **Save** ![Save button: a disk](../../assets/construct3/icon-save.png) | Main toolbar, just right of **Menu** ![Menu button](../../assets/construct3/icon-menu-button.png) (Shortcut: Ctrl+S) |

If a bar is missing, open **Menu** ![Menu button](../../assets/construct3/icon-menu-button.png) **→ View** and tick it.

![Where the panels are | Where the panels are in Construct 3: Properties Bar on the left, main toolbar and the Layout 1 and Event sheet 1 tabs along the top, the Layout in the middle, the Asset Browser along the bottom, the Project Bar top right and the Layers Bar bottom right](../../assets/construct3/shots/panel-locations.png)

```brief
Part 1 · Open your platformer
1 · Open | Menu → Project → Open | Your Lesson 1 or 2 platformer | Preview still works | [▶ 0:00](https://youtu.be/NK9VvvWP_Zs?t=0)
Part 2 · Jump up through a log
2A · Jump-thru | log → Behaviors | Remove Solid · Add Jump-thru (Attributes) | [▶ 1:42](https://youtu.be/NK9VvvWP_Zs?t=102)
2B · Log stairs | Drag log from Object types ×3 | Positions 160, 492 · 160, 364 · 160, 236 | [▶ 2:20](https://youtu.be/NK9VvvWP_Zs?t=140)
2C · Test | Stand on the starting ground | Jump straight up: through each log, up, up, up | [▶ 3:20](https://youtu.be/NK9VvvWP_Zs?t=200)
Part 3 · A moving block
3A · Sine | block → Behaviors → Add Sine (Movements) | Movement Horizontal · Wave Sine | Period 4 · Magnitude 40 | [▶ 3:43](https://youtu.be/NK9VvvWP_Zs?t=223)
3B · Ride it | Preview · land on the block | It slides 40 px each way and carries you | [▶ 4:26](https://youtu.be/NK9VvvWP_Zs?t=266)
Part 4 · Save as a new game
4 · Save as | Menu → Project → Save as | New name · Download a copy → Google Classroom | [▶ 4:51](https://youtu.be/NK9VvvWP_Zs?t=291)
Extra · Finished early? (optional)
Drop down | Keyboard Down is down | Player → Platform → Fall through
Faster ride | block Sine Period 2
```

## Part 1 · Open your platformer

[▶ Watch this part (0:00)](https://youtu.be/NK9VvvWP_Zs?t=0)

You don't start from scratch. You open the platformer you already built and saved.

1. Go to [editor.construct.net](https://editor.construct.net/). If you used a cloud save, log in first.
2. Choose **Menu** ![Menu button](../../assets/construct3/icon-menu-button.png) **→ Project → Open**, then pick where your project is: your cloud save, or the .c3p file you downloaded (check your Downloads folder). Your platformer opens on the **Layout 1** ![Layout icon: a green window](../../assets/construct3/icon-layout.png) tab (middle of the screen), with the player, the ground, the log and the block.
3. Look in the **Project Bar** (top-right panel) under **Object types**. You should see **Player**, **ground**, **log** and **block**.
4. Click **Preview** ![Preview button: a black play triangle](../../assets/construct3/icon-preview.png) (the play button at the top). The player still runs, jumps and lands. Close the preview tab.

- [ ] Your platformer is open, with the player, ground, log and block on the layout
- [ ] **Object types** lists Player, ground, log and block
- [ ] Preview still works

## Part 2 · Jump up through a log

[▶ Watch this part (1:42)](https://youtu.be/NK9VvvWP_Zs?t=102)

Right now every platform is **Solid**: the player bumps its head on the underside. In this part the log becomes **Jump-thru**, so the player can jump up through it from below and land on top. Then you stack three more logs right above the starting ground, like stairs, so the player can jump straight up through them: up, up, up.

### 2A · Solid becomes Jump-thru

[▶ Watch (1:42)](https://youtu.be/NK9VvvWP_Zs?t=102)

| log behaviours | Before | After |
| --- | --- | --- |
| Solid | On | Removed |
| Jump-thru | — | Added (in the **Attributes** group) |

Quick notes: one platform gets **either** Solid **or** Jump-thru, never both. Behaviours belong to the object type, so every log changes at once.

1. On the **Layout 1** ![Layout icon: a green window](../../assets/construct3/icon-layout.png) tab, click the **log** once. The Properties Bar (left side panel) shows the log's settings. Check the top of the Properties Bar says **log**, not ground or block.
2. In the Properties Bar, scroll down to the **Behaviors** group and click the blue **Behaviors** link beside **Add / edit**. A window opens. Its title must read **log behaviors**, and it lists **Solid**.

@figure ../../assets/construct3/properties-behaviors.png Behaviors row | The Properties Bar's Behaviors group. The blue Behaviors link beside Add / edit opens the behaviours window.

3. Right-click **Solid** in the list and choose **Delete**. Solid disappears from the list.
4. Click **Add new behavior**. In the **Attributes** group, click **Jump-thru** (or type **Jump** in the **Search** box at the top-right). Click **Add**. The **log behaviors** window now lists **JumpThru** and no Solid.
5. Close the window with its **X**.
6. Click **Preview** ![Preview button: a black play triangle](../../assets/construct3/icon-preview.png). Jump onto the log from the first ground the way you always have. You still land on it and stand on it, because Jump-thru is solid from above.

> **Pick the right one:** remove **Solid** before you test. If the log has both, Solid wins and the player still bumps its head from underneath.

### 2B · Log stairs above the start

[▶ Watch (2:20)](https://youtu.be/NK9VvvWP_Zs?t=140)

| Object | Position X, Y |
| --- | --- |
| log (stair 1) | `160`, `492` |
| log (stair 2) | `160`, `364` |
| log (stair 3) | `160`, `236` |

Quick notes: X 160 puts every log right above the starting ground, where the player begins. Each log is 128 pixels above the one below, inside the player's jump of about 140, so each jump just makes it. Leave **Size** at **192 x 64**; a log dragged from Object types already has that size.

1. In the **Project Bar** (top-right panel), drag **log** from **Object types** onto the layout. Drop it anywhere; the next step moves it. A new log appears, selected.
2. In the Properties Bar (left side panel), look at **Position**. If it shows as one line, click the small **▶** arrow beside it to open the **X** and **Y** boxes. If X and Y already show, skip this: clicking the arrow again closes them.
3. Type `160` in **X** and press **Enter**, then `492` in **Y** and press **Enter**. The log jumps to just above the starting ground.
4. Do steps 1 to 3 twice more, with Y `364` for the second log and Y `236` for the third. You now have a staircase of three logs above the start.

> **Pick the right one:** drag **log** from Object types, not log.png from your Downloads. log.png makes a new object type called **log2**, which has Solid and none of the log's new Jump-thru.

> **Dropped one too many?** Click the extra log and press **Delete**.

### 2C · Test it

[▶ Watch (3:20)](https://youtu.be/NK9VvvWP_Zs?t=200)

1. Click **Preview** ![Preview button: a black play triangle](../../assets/construct3/icon-preview.png). The player starts on the starting ground, right under the stairs.
2. Press the **Up arrow**. The player jumps straight up **through** the first log and lands **on top** of it. Press Up again for the second log, and again for the third: up, up, up.
3. Walk off the end of a log. The player drops back down.

- [ ] The log behaviors window lists Jump-thru and no Solid
- [ ] Three logs are stacked above the starting ground
- [ ] In Preview, jumping from underneath goes up through the log and lands on top

## Part 3 · A moving block

[▶ Watch this part (3:43)](https://youtu.be/NK9VvvWP_Zs?t=223)

The **Sine** ![Sine behaviour icon: an orange wavy line](../../assets/construct3/icon-sine.png) behaviour slides the block left and right on its own, forever, with no events. The block keeps its **Solid**, so the player can stand on it, and the **Platform** ![Platform behaviour icon: an orange running figure](../../assets/construct3/icon-platform-behavior.png) behaviour carries the player along while it moves.

### 3A · Add Sine to the block

[▶ Watch (3:43)](https://youtu.be/NK9VvvWP_Zs?t=223)

| block → Sine | Value |
| --- | --- |
| Movement | Horizontal |
| Wave | Sine |
| Period | 4 |
| Magnitude | 40 |
| Enabled | On (ticked) |

Leave the other Sine settings as they are.

Quick notes: the block slides 40 pixels each way from where you placed it (700), so from X 660 to X 740 and back, once every 4 seconds. That keeps both jumps, from the log and onto the top ground, short enough to make.

1. On the **Layout 1** ![Layout icon: a green window](../../assets/construct3/icon-layout.png) tab, click the **block** once. Check the top of the Properties Bar says **block**.
2. Click the blue **Behaviors** link (Properties Bar, Behaviors group). The window title must read **block behaviors**, and it lists **Solid**. Leave Solid there.
3. Click **Add new behavior**. In the **Movements** group, click **Sine** ![Sine behaviour icon: an orange wavy line](../../assets/construct3/icon-sine.png), the wavy line at the bottom beside **Rotate**. Under the list, the description starts with **Sine:**. Click **Add**.

@figure ../../assets/construct3/add-behavior-platform.png Platform behavior | The Add behavior window's Movements group. Sine is the wavy line on the bottom row, beside Rotate. (Platform is highlighted here from Lesson 1; you click Sine.)

4. The **block behaviors** window now lists **Solid** and **Sine** ![Sine behaviour icon: an orange wavy line](../../assets/construct3/icon-sine.png). Close it with its **X**.
5. In the Properties Bar, find the new **Sine** ![Sine behaviour icon: an orange wavy line](../../assets/construct3/icon-sine.png) settings under **Behaviors**. Check **Movement** is **Horizontal** and **Wave** is **Sine** ![Sine behaviour icon: an orange wavy line](../../assets/construct3/icon-sine.png). Type **4** in **Period** and **40** in **Magnitude**, pressing **Enter** after each.

> **Pick the right one:** Sine goes on the **block**, not the player. On the player it would shove the character left and right on its own.

### 3B · Ride it

[▶ Watch (4:26)](https://youtu.be/NK9VvvWP_Zs?t=266)

1. Click **Preview** ![Preview button: a black play triangle](../../assets/construct3/icon-preview.png). The block slides smoothly left and right, slowing down at each end, then coming back.
2. Climb onto the log, wait for the block to come close, and jump onto it. Stand still. The block carries the player left and right.
3. When the block slides toward the top ground, jump across.

> **Test tip:** time your jump. The jump from the log is shortest when the block slides left, toward the log. The jump to the top ground is shortest when it slides right.

- [ ] block behaviors lists Solid and Sine
- [ ] In Preview, the block slides left and right by itself
- [ ] Standing still on the block, the player rides along with it

## Part 4 · Save as a new game

[▶ Watch this part (4:51)](https://youtu.be/NK9VvvWP_Zs?t=291)

Use **Save as**, not Save, so your earlier game stays as it was and this becomes a new game.

1. Choose **Menu** ![Menu button](../../assets/construct3/icon-menu-button.png) **→ Project → Save as** and give it a new name, for example `Platformer jump-thru yourname`.
   - **Logged in:** choose **Cloud save**. After that, the **Save** ![Save button: a disk](../../assets/construct3/icon-save.png) button ![Save button: a disk](../../assets/construct3/icon-save.png) (just right of Menu) saves to the same place. (Shortcut: Ctrl+S)
   - **Guest:** choose **Download a copy** before you close the tab.
2. **To hand in:** **Menu** ![Menu button](../../assets/construct3/icon-menu-button.png) **→ Project → Save as → Download a copy** and upload the .c3p file to [Google Classroom](https://classroom.google.com/).

- [ ] The game is saved with a new name
- [ ] The .c3p file is uploaded to Google Classroom

## Extra · Finished early?

Optional. Try one or both, then Save again.

| Event | Condition | Action |
| --- | --- | --- |
| New | Keyboard ![Keyboard icon: a blue keyboard](../../assets/construct3/icon-keyboard.png) → Key is down → Down arrow | Player → Platform → Fall through |

1. **Drop down through a log:** on the **Event sheet 1** ![Event sheet icon](../../assets/construct3/icon-event-sheet.png) tab, click **Add event** at the bottom of the sheet → **Keyboard** ![Keyboard icon: a blue keyboard](../../assets/construct3/icon-keyboard.png) → **Key is down** ![Keyboard icon: a blue keyboard](../../assets/construct3/icon-keyboard.png). Click the key box, press the **Down arrow**, and click **Done**. Then click the grey **Add action** on that row → **Player** → **Fall through** (in the **Platform** ![Platform behaviour icon: an orange running figure](../../assets/construct3/icon-platform-behavior.png) group) → **Done**. Preview, stand on a log and press the Down arrow: the player drops through it. On the ground or the block nothing happens, because they're Solid.
   - No **Keyboard** ![Keyboard icon: a blue keyboard](../../assets/construct3/icon-keyboard.png) in the Add condition list? Your game came from Lesson 1. Insert it first: double-click an empty part of the layout, click **Keyboard** ![Keyboard icon: a blue keyboard](../../assets/construct3/icon-keyboard.png), click **Insert**, as in [Lesson 2, Part 3A](../face-the-way-you-run/).
2. **Faster ride:** click the block and change its Sine **Period** from 4 to **2**. Preview. The block slides twice as fast, so the timing is harder.

## Troubleshooting

| Problem | Fix |
| --- | --- |
| The player still bumps its head under the log | The log still has **Solid**. Open **log behaviors** and delete Solid (2A). |
| The player falls through the log from above too | The log has no behaviour at all. Add **Jump-thru** (2A). |
| The project now has **log2** | You dragged log.png in again. Delete log2 from the layout and drag **log** from Object types instead (2B). |
| You can't reach a log in the stairs | Check the Positions are **160, 492**, **160, 364** and **160, 236**, and that Size is still **192 x 64**. Jump from directly underneath. |
| The Position boxes disappeared | You clicked the **▶** arrow while X and Y were already open, which closes them. Click it once more. |
| The block doesn't move | Sine is on the wrong object, or **Enabled** is unticked. Click the block and check its Behaviors (3A). |
| The player slides off the moving block, or the player moves by itself | Sine went on the player. Open **Player behaviors**, delete Sine, and add it to the block. |
| The block moves up and down | **Movement** is set to Vertical. Change it to **Horizontal**. |
| The jump from the block is too far | **Magnitude** is too big. Set it back to **40**. |
