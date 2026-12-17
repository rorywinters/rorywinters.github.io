---
title: Face the Way You Run: Mirroring in Construct 3
program: Construct 3
demolink: ../demos/platformer/
blurb: Swap the alien in your platformer for the side-view runner from Piskel, then add two events so it turns to face left or right as it runs. About half a class.
---
The same platformer with the same ground, log and block, but the player is now your side-view runner. Press ← and it turns to face left; press → and it turns back to face right.

@figure ../../piskel/lesson-02-side-view-runner/img/turn.gif The runner turning from facing right to facing left

### About this lesson

- **Learning objective:** We are learning to make a character face the way it moves.
- **Prior knowledge:** [Construct 3 Lesson 1: Jump and Fall with Outside Assets](../platformer-outside-assets/) (your saved project), and your sprite sheet from [Piskel Lesson 2: Side-View Runner](../../piskel/lesson-02-side-view-runner/)

### Success criteria

- I can open my saved Construct 3 project.
- I can swap a sprite's frames for a new sprite sheet.
- I can use Keyboard events to mirror the player so it faces the way it runs.
- I can save my game as a new file and hand it in.

### Key vocabulary

| Word | Meaning |
| --- | --- |
| **Keyboard object** | Lets events check which keys are pressed. It isn't a picture, so it never shows on the layout. |
| **Key is down** ![Keyboard icon: a blue keyboard](../../assets/construct3/icon-keyboard.png) | A condition that is true the whole time a key is held. |
| **Set mirrored** | An action that flips a sprite left to right (Mirrored) or back to normal (Not mirrored). |

| File you need | From |
| --- | --- |
| Your Outside Assets project (cloud save or the.c3p file you downloaded) | [Construct 3 Lesson 1](../platformer-outside-assets/) |
| Your runner sprite sheet PNG (2 frames in one row, 64 × 32) | [Piskel Lesson 2](../../piskel/lesson-02-side-view-runner/) |

### Asset library

Missing a picture from Piskel? Use these examples. Click a file name to download it. You need the runner for this lesson; the others are the platformer pictures from Lesson 1.

| Picture | File | What it is | From |
| --- | --- | --- | --- |
| ![The example side-view runner sprite sheet](../../piskel/lesson-02-side-view-runner/img/runner-sheet.png) | [runner.png](../../piskel/lesson-02-side-view-runner/img/runner-sheet.png) | Side-view runner, 2 frames (64 × 32) | [Piskel Lesson 2: Side-View Runner](../../piskel/lesson-02-side-view-runner/) |
| ![The example alien sprite sheet](../../piskel/lesson-00-jumping-alien/img/finished-sprite-sheet.png) | [alien.png](../../piskel/lesson-00-jumping-alien/img/finished-sprite-sheet.png) | Jumping Alien, 5 poses (160 × 32) | [Piskel Lesson 1: Jumping Alien Sprite](../../piskel/lesson-00-jumping-alien/) |
| ![The example grassy ground strip](../../piskel/lesson-00-three-platforms/img/ground.png) | [ground.png](../../piskel/lesson-00-three-platforms/img/ground.png) | Ground platform, 64 × 16 | [Piskel Lesson 0: Three Platforms](../../piskel/lesson-00-three-platforms/) |
| ![The example log](../../piskel/lesson-00-three-platforms/img/log.png) | [log.png](../../piskel/lesson-00-three-platforms/img/log.png) | Log platform, 48 × 16 | [Piskel Lesson 0: Three Platforms](../../piskel/lesson-00-three-platforms/) |
| ![The example stone block](../../piskel/lesson-00-three-platforms/img/block.png) | [block.png](../../piskel/lesson-00-three-platforms/img/block.png) | Stone block, 16 × 16 | [Piskel Lesson 0: Three Platforms](../../piskel/lesson-00-three-platforms/) |

- The game ends up with 3 events, so it still fits in the free version of Construct 3.
- Time: about half a class period.
- Click a part to open it. Opening one part closes the others. Tick every checkpoint box before you move on; your ticks are remembered on this computer.

### Where things are

| Thing | Where on the screen |
| --- | --- |
| **Properties Bar** | Left side panel. Shows the settings of whatever you clicked. |
| **Layout 1** ![Layout icon: a green window](../../assets/construct3/icon-layout.png) and **Event sheet 1** ![Event sheet icon](../../assets/construct3/icon-event-sheet.png) tabs | Along the top of the middle area |
| **Project Bar** (**Object types**) | Top-right panel |
| **Layers Bar** | Bottom-right panel |
| **Menu** ![Menu button](../../assets/construct3/icon-menu-button.png), **Save** ![Save button: a disk](../../assets/construct3/icon-save.png) and **Preview** ![Preview button: a black play triangle](../../assets/construct3/icon-preview.png) | Main toolbar, top left |

![Where the panels are | Where the panels are in Construct 3: Properties Bar on the left, main toolbar and the Layout 1 and Event sheet 1 tabs along the top, the Layout in the middle, the Asset Browser along the bottom, the Project Bar top right and the Layers Bar bottom right](../../assets/construct3/shots/panel-locations.png)

```brief
Part 1 · Open your platformer
1 · Open | Menu → Project → Open | Your Outside Assets project
Part 2 · Swap in the runner
2A · Import | Double-click alien · Import Frames → From Sheet | runner PNG · Columns 2 · Rows 1 · 32 × 32 | Add all frames · Import frames
2B · Tidy up | Delete the 5 alien frames (frame 0, five times) | Animation 1: Speed 0 · Loop off
Part 3 · Face the way you run
3A · Keyboard | Insert Keyboard
3B · Events 2–3 | Left is down → Set mirrored: Mirrored | Right is down → Set mirrored: Not mirrored
Part 4 · Save as a new game
4 · Save as | Menu → Project → Save as | New name · Download a copy → Google Classroom
Extra · Finished early? (optional)
Your own left frame | Set mirrored → Set frame | Left: frame 1 · Right: frame 0
```

## Part 1 · Open your platformer

You don't start from scratch. You open the platformer you built in the Outside Assets lesson.

1. Go to [**editor.construct.net**](https://editor.construct.net/). If you used a cloud save, log in first.
2. Choose **Menu** ![Menu button](../../assets/construct3/icon-menu-button.png) **→ Project → Open**, then pick where your project is: your cloud save, or the **.c3p** file you downloaded (check your Downloads folder).
3. Your platformer opens on the **Layout 1** ![Layout icon: a green window](../../assets/construct3/icon-layout.png) tab (middle of the screen), with the alien, the ground, the log and the block.

> **No saved project?** Do [Jump and Fall with Outside Assets](../platformer-outside-assets/) first, Parts 1 to 4.

- [ ] Your platformer is open, with the alien and the platforms on the layout
- [ ] Preview still works: the alien runs, jumps and lands

## Part 2 · Swap in the runner

The player keeps its name, its size, its Platform behaviour and its event. Only its pictures change: the five alien poses come out and the two runner frames go in.

### 2A · Import the runner

| Import Frames → From Sheet | Value |
| --- | --- |
| File | Your runner sprite sheet PNG |
| Columns | **2** (type it) |
| Rows | 1 |
| Width | 32 |
| Height | 32 |

1. On the **Layout 1** ![Layout icon: a green window](../../assets/construct3/icon-layout.png) tab, double-click the alien. The **Animations Editor** opens, showing the five alien poses in the **Animation 1 Frames** panel (bottom middle).
2. Right-click an empty white spot in that panel, after the last frame. Hold the mouse over **Import Frames** ![Import Frames: an arrow into a box](../../assets/construct3/icon-import-frames.png) and click **From Sheet**. This is the same as in [Outside Assets, step 2A](../platformer-outside-assets/#part2).
3. Pick your runner PNG and click **Open**. In the window that opens, type **2** in **Columns** and check **Rows 1**, **Width 32**, **Height 32**.
4. Click **Add all frames** ![Add all frames button: a 3 by 3 grid of small black squares](../../assets/construct3/icon-add-all-frames.png) (the grid button at the left end of the bar). Two frames appear along the bottom, numbered **0** and **1**: facing right and facing left.
5. Click **Import frames** (bottom-right, beside Cancel). The panel now reads **Animation 1 Frames (7)**: the five alien poses as frames 0 to 4, then the runner as frames 5 and 6.

### 2B · Remove the alien

| Animation Properties (Animation 1) | Value |
| --- | --- |
| Speed | **0** (it was 8 from Outside Assets Part 5) |
| Loop | **Off** (unticked) |

1. Right-click frame **0** (the first alien pose) and choose **Delete**. The next alien pose slides into its place.
2. Do it four more times, always on frame **0**, until only the two runner frames are left. The panel reads **Animation 1 Frames (2)**: frame **0** faces right, frame **1** faces left.
3. In the **Animations** ![Animations group icon: a green film strip](../../assets/construct3/icon-animations.png) list (top-right of the editor), click **Animation 1**. In **Animation Properties**, set **Speed** to **0** and untick **Loop**, so the runner stays on frame 0 instead of flipping back and forth. It should look like this:

![Speed 0, Loop off | Animation Properties for Animation 1: Speed 0, Loop unticked, Repeat Count 1, Repeat To 0, Ping Pong unticked](../../assets/construct3/animation-properties-speed0-loop-off.png)

4. Close the Animations Editor with the **X** in its top-right corner. The runner is on the layout where the alien was, at the same 64 × 64 size.
5. Click **Preview** ![Preview button: a black play triangle](../../assets/construct3/icon-preview.png). The runner runs, jumps and lands, but it always faces right, even when it runs left.

> **Pick the right one:** delete only the alien poses. If you delete a runner frame by mistake, press **Ctrl+Z**.

- [ ] Animation 1 Frames shows (2): the runner facing right, then facing left
- [ ] Speed is 0 and Loop is unticked
- [ ] In Preview, the runner plays the game but always faces right

## Part 3 · Face the way you run

Two events flip the runner to face the direction it is running. **Mirrored** turns the picture left to right, so frame 0 (facing right) faces left.

### 3A · Keyboard object

1. Go to the **Layout 1** ![Layout icon: a green window](../../assets/construct3/icon-layout.png) tab (middle of the screen) and double-click an empty part of the layout. The **Create new object type** window opens. Click **Keyboard** ![Keyboard icon: a blue keyboard](../../assets/construct3/icon-keyboard.png) (it turns grey when picked), then click **Insert**.

![Pick Keyboard | Construct 3 Create new object type window with Keyboard picked (grey) among Gamepad, Mouse and Touch](../../assets/construct3/insert-object-input-keyboard.png?v=2)

> **What changed:** nothing appears on the layout, because Keyboard is not a picture. Check that **Keyboard** ![Keyboard icon: a blue keyboard](../../assets/construct3/icon-keyboard.png) is now listed under **Object types** in the Project Bar (top-right). A message also pops up: **Added 'Keyboard'**.
>
> ![Project Bar Object types list with Keyboard added under block and ground, and the pop-up message Added Keyboard, this object is available to the entire project](../../assets/construct3/keyboard-added-object-types.png)

### 3B · Events 2 and 3

| Event | Condition | Action |
| --- | --- | --- |
| 2 | **Keyboard** ![Keyboard icon: a blue keyboard](../../assets/construct3/icon-keyboard.png) → Key is down → **Left arrow** | **Player** → Set mirrored → **Mirrored** |
| 3 | **Keyboard** ![Keyboard icon: a blue keyboard](../../assets/construct3/icon-keyboard.png) → Key is down → **Right arrow** | **Player** → Set mirrored → **Not mirrored** |

1. On the event sheet, click **Add event** at the bottom of the sheet. The **Add condition** window opens; double-click **Keyboard** ![Keyboard icon: a blue keyboard](../../assets/construct3/icon-keyboard.png). Then double-click **Key is down** ![Keyboard icon: a blue keyboard](../../assets/construct3/icon-keyboard.png) (not *On any key pressed* ![Trigger icon: a green arrow](../../assets/construct3/icon-trigger.png)). Click the key box, press the **Left arrow**, and click **Done**.

![Keyboard condition | Construct 3 Add condition window: System, block, ground, Keyboard (highlighted) and log](../../assets/construct3/add-condition-keyboard-outside.png)

![Key is down | Keyboard conditions list with Key is down highlighted, next to On any key pressed](../../assets/construct3/keyboard-key-is-down.png)

2. Grey **Add action** → **Player** → **Set mirrored** (in the **Appearance** group, beside **Set flipped**) → **Mirrored** → **Done**.

![Set mirrored | Player actions, Appearance group: Set blend mode, Set color, Set effect enabled, Set effect parameter, Set flipped and Set mirrored (highlighted)](../../assets/construct3/appearance-set-mirrored.png)

> **Pick the right one:** use **Set mirrored**, not **Set flipped** just to its left. Mirrored turns the sprite to face the other way; Flipped turns it upside down. The little pictures beside these actions are your own sprite, so they look different in every game.

3. Now make **event 3** for the right arrow. Click **Add event** at the bottom of the sheet again. In the **Add condition** window, double-click **Keyboard** ![Keyboard icon: a blue keyboard](../../assets/construct3/icon-keyboard.png), then double-click **Key is down** ![Keyboard icon: a blue keyboard](../../assets/construct3/icon-keyboard.png). Click the key box, press the **Right arrow**, and click **Done**. A new event 3 appears under event 2.
4. On event 3, click the grey **Add action** → **Player** → **Set mirrored**. The **Parameters for Player: Set mirrored** window opens. Change the **State** dropdown from **Mirrored** to **Not mirrored**, then click **Done**.

![Not mirrored | Parameters for Player: Set mirrored window with the State dropdown set to Not mirrored](../../assets/construct3/set-mirrored-not-mirrored.png)

5. Click **Preview** ![Preview button: a black play triangle](../../assets/construct3/icon-preview.png). Run left and the character turns to face left; run right and it turns back.

> **Pick the right one:** use **Key is down** ![Keyboard icon: a blue keyboard](../../assets/construct3/icon-keyboard.png), not **On key pressed** ![Trigger icon: a green arrow](../../assets/construct3/icon-trigger.png). Both work here, but Key is down keeps working while the key is held, which is what you want for running.

> **What about frame 1?** **Set mirrored** flips frame 0 (facing right) so it faces left. The left-facing frame you drew in Piskel (frame 1) isn't used yet. The [Extra](#part5) at the end swaps Set mirrored for **Set frame**, so the runner shows your own left-facing drawing instead.

- [ ] Keyboard is listed under Object types
- [ ] The event sheet has event 1 (back to the start) and events 2 and 3 (Left and Right arrows)
- [ ] The runner faces left when running left and right when running right

## Part 4 · Save as a new game

Use **Save as**, not Save, so your Outside Assets game stays as it was and this becomes a new game.

### Save your work

- **Logged in:** the first time, **Menu** ![Menu button](../../assets/construct3/icon-menu-button.png) **→ Project → Save as → Cloud save**. After that, the **Save** ![Save button: a disk](../../assets/construct3/icon-save.png) button ![Save button: a disk](../../assets/construct3/icon-save.png) (just right of Menu) saves to the same place. (Shortcut: Ctrl+S)
- **Guest:** **Menu** ![Menu button](../../assets/construct3/icon-menu-button.png) **→ Project → Save as → Download a copy** before you close the tab.
- **To hand in:** **Menu** ![Menu button](../../assets/construct3/icon-menu-button.png) **→ Project → Save as → Download a copy** and upload the.c3p file to [**Google Classroom**](https://classroom.google.com/) (classroom.google.com).

- [ ] The game is saved with a new name
- [ ] The.c3p file is uploaded to Google Classroom

## Extra · Finished early? Use your own left frame

Optional. Mirroring flips the right-facing picture. You also drew a left-facing frame in Piskel (frame 1). Here you use it instead.

| Event | Condition | Action (replaces Set mirrored) |
| --- | --- | --- |
| 2 | **Keyboard** ![Keyboard icon: a blue keyboard](../../assets/construct3/icon-keyboard.png) → Key is down → **Left arrow** | **Player** → Set frame → **1** |
| 3 | **Keyboard** ![Keyboard icon: a blue keyboard](../../assets/construct3/icon-keyboard.png) → Key is down → **Right arrow** | **Player** → Set frame → **0** |

1. On event 2, click the **Set mirrored** action and press **Delete**. Click the grey **Add action** → **Player** → **Set frame** (in the **Animations** ![Animations group icon: a green film strip](../../assets/construct3/icon-animations.png) group). Type **1** and click **Done**.
2. On event 3, delete **Set mirrored** the same way. Click the grey **Add action** → **Player** → **Set frame**. Type **0** and click **Done**.
3. Click **Preview** ![Preview button: a black play triangle](../../assets/construct3/icon-preview.png). The runner turns the same way, but now it shows the frame you drew.

> **Why both?** Mirroring needs only one picture and works on any character. Separate frames let the left side look different, for example a backpack strap that only shows on one side.

## Troubleshooting

| Problem | Fix |
| --- | --- |
| **Keyboard** ![Keyboard icon: a blue keyboard](../../assets/construct3/icon-keyboard.png) is already under **Object types** before 3A (for example, from an earlier extra part) | A project only needs one Keyboard. Skip 3A and go to 3B. Or right-click **Keyboard** ![Keyboard icon: a blue keyboard](../../assets/construct3/icon-keyboard.png) in the Project Bar, choose **Delete** (any events that use it go too), then do 3A and 3B again. |
| No **Keyboard** ![Keyboard icon: a blue keyboard](../../assets/construct3/icon-keyboard.png) in the Add condition window | Keyboard isn't in the project yet. Do 3A first. |
| The runner keeps flipping back and forth by itself | Animation 1 is still playing. Set **Speed** to **0** and untick **Loop** (2B). |
| You see two runners side by side in one frame | The sheet came in with **From Files**. Delete that frame and use **Import Frames → From Sheet** with **Columns 2** (2A). |
| The runner faces the wrong way when it runs | The two events are swapped. Left arrow gets **Mirrored**; Right arrow gets **Not mirrored** (3B). |
