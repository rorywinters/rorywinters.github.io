---
title: Meet Scratch and Move the Cat
program: Scratch
foldintro: yes
status: approved
video: https://youtu.be/aixkGM5Jo7I
blurb: Your first time in Scratch. Find your way around the editor, snap blocks together, move the cat with the arrow keys, and save your project. About 25 minutes.
---
You open Scratch, learn where everything is, and make the cat move around the stage with the arrow keys. This is the first step toward the fake-3D driving game you'll build by Lesson 9. These steps are for Scratch 3 in a web browser at [scratch.mit.edu](https://scratch.mit.edu). Parts 2 and 3 have a ▶ link that jumps the video to that step.

**The Scratch series:** 0 Meet Scratch (this lesson) · [1 Smooth moves](../s2-forever-and-if/) · [2 Walk animation](../s3-walk-animation/) · [3 Draw a shaded box](../s4-shaded-box/) · [4 Far away looks small](../s5-far-looks-small/) · [5 Who's in front?](../s6-who-is-in-front/) · [6 The road comes to you](../s7-road-comes-to-you/) · [7 Dodge the barrels](../s8-dodge-the-barrels/) · [8 Score and speed](../s9-score-and-speed/) · [9 Title screen and game over](../s10-title-and-game-over/)

### About this lesson

- **Learning objective:** We are learning to find our way around Scratch and make a sprite move with code blocks.
- **Prior knowledge:** none. This is the first Scratch lesson.
- **File you need:** none. You start a new project.
- **Time:** about 25 minutes

### Success criteria

- I can open a new Scratch project and name it.
- I can find the block palette, code area, stage and sprite pane.
- I can make the cat move with the four arrow keys.
- I can save my project to my computer and open it again.

### Key vocabulary

| Word | Meaning |
| --- | --- |
| **Sprite** | A character or object in a Scratch project, like the cat. |
| **Stage** | The white area top-right where your project plays. |
| **Block** | One instruction. Blocks snap together like LEGO to make code. |
| **Script** | A stack of blocks snapped together. |
| **Event** | Something that starts a script, like clicking the green flag or pressing a key. |
| **x and y** | Where a sprite is on the stage. x is left–right, y is up–down. In 3D games there is a third one, z, for near–far. |

### Colour key

| Colour | Meaning |
| --- | --- |
| Green | Safe to change. No real effect on speed. |
| Amber | Raises the load a little. Fine at the values given. |
| Red | Use with caution. Big effect on speed or memory. |

This lesson has no amber or red settings.

### Where things are

| Thing | Where on the screen |
| --- | --- |
| **Project title box** | Top bar, beside the **File** ![File menu](../../assets/scratch/icon-menu-file.png) and **Edit** ![Edit menu](../../assets/scratch/icon-menu-edit.png) menus. It says **Untitled** at first. |
| **Code** ![Code tab](../../assets/scratch/icon-tab-code.png) / **Costumes** ![Costumes tab](../../assets/scratch/icon-tab-costumes.png) / **Sounds** ![Sounds tab](../../assets/scratch/icon-tab-sounds.png) tabs | Top-left, under the menu bar |
| **Block categories** | The column of coloured circles down the far left: **Motion** ![Motion](../../assets/scratch/icon-cat-motion.png) (blue), **Looks** ![Looks](../../assets/scratch/icon-cat-looks.png) (purple), **Sound** ![Sound](../../assets/scratch/icon-cat-sound.png), **Events** ![Events](../../assets/scratch/icon-cat-events.png) (yellow), **Control** ![Control](../../assets/scratch/icon-cat-control.png) (orange), **Sensing** ![Sensing](../../assets/scratch/icon-cat-sensing.png), **Operators** ![Operators](../../assets/scratch/icon-cat-operators.png) (green), **Variables** ![Variables](../../assets/scratch/icon-cat-variables.png) |
| **Block palette** | Beside the categories. It shows the blocks of the category you clicked. |
| **Code area** | The big empty middle area. Drag blocks here. |
| **Stage** | Top-right |
| **Green flag** ![Green flag](../../assets/scratch/icon-green-flag.png) and **Stop** ![Stop](../../assets/scratch/icon-stop.png) sign | Just above the stage, on the left |
| **Sprite pane** | Under the stage. It shows the selected sprite's **x** ![x position](../../assets/scratch/icon-sprite-x.png), **y** ![y position](../../assets/scratch/icon-sprite-y.png), **Size** and **Direction**, and a thumbnail of every sprite. |

```brief
Part 1 · Open Scratch
1 · New project | scratch.mit.edu → Create | Title box: my-first-scratch
Part 2 · Look around
2 · Tour | Categories · palette · code area · stage | Click move 10 steps → cat moves | [▶ 0:00](https://youtu.be/aixkGM5Jo7I?t=0)
Part 3 · Arrow keys
3A · Right | when right arrow key pressed | change x by 10 | [▶ 0:37](https://youtu.be/aixkGM5Jo7I?t=37)
3B · Other three | left: change x by −10 · up: change y by 10 · down: change y by −10 | [▶ 1:09](https://youtu.be/aixkGM5Jo7I?t=69)
3C · Start spot | when green flag clicked | go to x: 0 y: 0
Part 4 · Save
4 · Save | File → Save to your computer | my-first-scratch.sb3 · reopen with Load from your computer
Extra · Finished early? (optional)
Say hi | when space key pressed | say Hello! for 2 seconds
```

## Part 1 · Open Scratch

1. Open your web browser and go to [scratch.mit.edu](https://scratch.mit.edu).
2. Click **Create** in the top bar. The Scratch editor opens with an orange cat in the middle of the stage.
3. Click in the **project title box** (it says **Untitled**), select the text, type `my-first-scratch` and press **Enter**. The new name shows in the box.

> You don't need an account for these lessons. You save your work to your computer in Part 4.

- [ ] The editor is open with the cat on the stage
- [ ] The title box says **my-first-scratch**

## Part 2 · Look around

[▶ Watch this part (0:00)](https://youtu.be/aixkGM5Jo7I?t=0)

1. Find each thing in the **Where things are** table above.
2. Click the blue **Motion** ![Motion](../../assets/scratch/icon-cat-motion.png) circle in the block categories. The palette shows blue blocks.
3. Click the **move (10) steps** ![move (10) steps](../../assets/scratch/icon-block-move-steps.png) block right in the palette (don't drag it). The cat moves a little to the right. Watch the **x** ![x position](../../assets/scratch/icon-sprite-x.png) box in the sprite pane: the number goes up by 10.
4. Click the block four more times. The cat keeps going right.
5. In the sprite pane, click in the **x** ![x position](../../assets/scratch/icon-sprite-x.png) box, type `0` and press **Enter**. Do the same for **y** ![y position](../../assets/scratch/icon-sprite-y.png). The cat jumps back to the middle.

The stage is 480 steps wide and 360 high. The middle is **x 0, y 0**.

| Where on the stage | x | y |
| --- | --- | --- |
| Middle | `0` | `0` |
| Right edge | `240` | |
| Left edge | `-240` | |
| Top edge | | `180` |
| Bottom edge | | `-180` |

- [ ] You clicked a block and the cat moved
- [ ] The cat is back at x 0, y 0

## Part 3 · Make the arrow keys move the cat

### 3A · The right arrow

[▶ Watch this part (0:37)](https://youtu.be/aixkGM5Jo7I?t=37)

| Script | Blocks, top to bottom |
| --- | --- |
| Right | **when [right arrow] key pressed** ![when (space) key pressed](../../assets/scratch/icon-block-when-key-pressed.png) (Events) → **change x by (10)** ![change x by (10)](../../assets/scratch/icon-block-change-x.png) (Motion) |

```scratch
@shot ../../assets/scratch/shots/arrow-key-right-script.png
when (right arrow) key pressed
change x by 10
```

1. Click **Events** ![Events](../../assets/scratch/icon-cat-events.png) (yellow). Drag **when [space] key pressed** ![when (space) key pressed](../../assets/scratch/icon-block-when-key-pressed.png) into the code area. It has a rounded top, because it starts a script.
2. Click the small **▾** on **space** ![Key dropdown (space)](../../assets/scratch/icon-dropdown-key.png) and choose **right arrow**.
   ![Key list | The key list open, with right arrow ticked](../../assets/scratch/shots/key-dropdown-open.png)
3. Click **Motion** ![Motion](../../assets/scratch/icon-cat-motion.png). Drag **change x by (10)** ![change x by (10)](../../assets/scratch/icon-block-change-x.png) under the yellow block until a grey shadow shows, then let go. It snaps on.
4. Click once on the **stage** (the white area with the cat, top right). Scratch only hears the keyboard after you click there.
5. Press the **right arrow** key on the keyboard. The cat moves right, and the script glows yellow while it runs. The glow means that script is running, not that something is wrong.

### 3B · The other three arrows

[▶ Watch this part (1:09)](https://youtu.be/aixkGM5Jo7I?t=69) · up and down at [▶ 2:06](https://youtu.be/aixkGM5Jo7I?t=126)

| Key | Block under it | Type this number |
| --- | --- | --- |
| left arrow | **change x by ( )** ![change x by (10)](../../assets/scratch/icon-block-change-x.png) | `-10` |
| up arrow | **change y by ( )** ![change y by (10)](../../assets/scratch/icon-block-change-y.png) | `10` |
| down arrow | **change y by ( )** ![change y by (10)](../../assets/scratch/icon-block-change-y.png) | `-10` |

```scratch
@shot ../../assets/scratch/shots/arrow-key-scripts.png
when (right arrow) key pressed
change x by 10

when (left arrow) key pressed
change x by -10

when (up arrow) key pressed
change y by 10

when (down arrow) key pressed
change y by -10
```

1. Right-click your right-arrow script and choose **duplicate**. A copy follows your mouse. Click to drop it.
2. On the copy, change **right arrow** to **left arrow**. Click in the white oval, type `-10`.
3. Make two more copies. For **up arrow** and **down arrow**, drag the **change x** block back into the palette (that deletes it) and snap on **change y by** ![change y by (10)](../../assets/scratch/icon-block-change-y.png) instead. Type the numbers from the table.
4. Press all four arrow keys. The cat moves in each direction.
   ![Four arrow scripts | The four arrow-key scripts: right change x by 10, left change x by -10, up change y by 10, down change y by -10](../../assets/scratch/shots/arrow-key-scripts.png)

### 3C · A starting spot

[▶ Watch this part (Scratch Lesson 1 video, 1:21)](https://youtu.be/6JDcW1XM36w?t=81)

| Script | Blocks |
| --- | --- |
| Start | **when green flag clicked** ![when green flag clicked](../../assets/scratch/icon-block-when-flag-clicked.png) (Events) → **go to x: (0) y: (0)** ![go to x: () y: ()](../../assets/scratch/icon-block-go-to-xy.png) (Motion) |

```scratch
@shot ../../assets/scratch/shots/green-flag-go-to-start.png
when green flag clicked
go to x: 0 y: 0
```

1. Drag **when green flag clicked** ![when green flag clicked](../../assets/scratch/icon-block-when-flag-clicked.png) into an empty spot. Snap **go to x: () y: ()** ![go to x: () y: ()](../../assets/scratch/icon-block-go-to-xy.png) under it and type `0` and `0`.
   ![Start script | The start script: when green flag clicked, then go to x: 0 y: 0](../../assets/scratch/shots/green-flag-go-to-start.png)
2. Move the cat away with the arrows, then click the **green flag** ![Green flag](../../assets/scratch/icon-green-flag.png). The cat jumps back to the middle.

- [ ] Five scripts in the code area: four arrow keys and the green flag
- [ ] All four arrows move the cat, and the green flag sends it to the middle

## Part 4 · Save and reopen

1. Save it: check the project title box at the top of Scratch says `my-first-scratch` (you typed it in Part 1). If it doesn't, click the grey box to copy the name, then click in the title box and press **Ctrl+V**. Then choose **File → Save to your computer** ![File menu](../../assets/scratch/icon-menu-file.png). Your file **my-first-scratch.sb3** goes to your **Downloads** folder. The grey box only copies the name. It doesn't download anything. If it asks where, pick your class folder. The browser's download list shows the file when it's done. If the name ends in **(1)** or **(2)**, an older copy is already there: open the newest one.
   ![Downloads list | The browser's Downloads list showing my-first-scratch (1).sb3 with Open file under it](../../assets/scratch/shots/browser-downloads-sb3.png)
2. To check it worked, choose **File → Load from your computer** ![File menu](../../assets/scratch/icon-menu-file.png), go to **Downloads** (or your class folder), pick the newest **my-first-scratch** file and click **Open**. The newest is the one with the biggest number, e.g. **my-first-scratch (2).sb3**, at the top under **Today**. Your five scripts come back.
   ![Open window | The Open window on Downloads, showing my-first-scratch (2).sb3, (1).sb3 and my-first-scratch.sb3 under Today](../../assets/scratch/shots/open-dialog-downloads-sb3.png)

> Save often. If the browser tab closes, anything you didn't save is gone.

- [ ] **my-first-scratch.sb3** is in your folder
- [ ] Loading it brings your scripts back

## Extra · Finished early?

Optional.

| Script | Blocks |
| --- | --- |
| Say hi | **when [space] key pressed** ![when (space) key pressed](../../assets/scratch/icon-block-when-key-pressed.png) → **say (Hello!) for (2) seconds** ![say (Hello!) for (2) seconds](../../assets/scratch/icon-block-say-for-secs.png) (Looks) |

```scratch
@shot ../../assets/scratch/shots/space-say-hello.png
when (space) key pressed
say (Hello!) for 2 seconds
```

Press **space** ![Key dropdown (space)](../../assets/scratch/icon-dropdown-key.png). The cat says Hello! in a speech bubble. Change the words to your own.

![Say hi script | The Say hi script: when space key pressed, then say Hello! for 2 seconds](../../assets/scratch/shots/space-say-hello.png)
![Cat says Hello! | On the stage: the cat with a Hello! speech bubble](../../assets/scratch/shots/stage-cat-says-hello.png)

## Troubleshooting

| Problem | Fix |
| --- | --- |
| A block won't snap on | Drag it until the grey shadow shows right under the other block, then let go. |
| The cat moved off the stage | Click the green flag, or type 0 in the x and y boxes. |
| An arrow key does nothing | Click on the stage once, then try again. Check the dropdown says the right arrow. |
| The up arrow moves the cat sideways | That script still has **change x**. Swap it for **change y**. |
| You deleted a block by mistake | Right-click an empty part of the code area and choose **Undo**. |
| The saved file isn't in your folder | Look in **Downloads**. Move it to your class folder. |

## Video chapters

```
0:00 Scratch 3 and the block categories
0:37 Move the cat with the space bar
1:01 Left and right arrow keys
1:48 Zoom in on the cat
2:06 Up and down arrow keys
2:49 Wrap-up: try WASD keys
```
