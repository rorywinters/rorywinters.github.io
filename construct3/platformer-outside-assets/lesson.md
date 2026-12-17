---
title: Jump and Fall with Outside Assets: a Platformer in Construct 3
program: Construct 3
demolink: ../demos/platformer/
blurb: Bring your Piskel alien and platforms into Construct 3, then make the alien run, jump, land on platforms and fall off the edges.
---
Your alien runs left and right with the arrow keys and jumps with the Up arrow. It stands on your ground, log and block, and if it walks off the edge it falls. If it falls off the bottom of the screen, it goes back to the start.

### About this lesson

- **Learning objective:** We are learning to build a platformer game from our own Piskel art.
- **Prior knowledge:** [Construct 3 Lesson 0: Jump and Fall](../platformer/) (layouts, behaviours, events), plus your files from [Piskel Lesson 0: Three Platforms](../../piskel/lesson-00-three-platforms/) and [Piskel Lesson 1: Jumping Alien Sprite](../../piskel/lesson-00-jumping-alien/)

### Success criteria

- I can start a Construct 3 project and set up its layout.
- I can bring in a sprite sheet and PNG files and size them on the layout.
- I can make my alien run, jump and land on my own platforms.
- I can send the alien back to the start when it falls.
- (Extra) I can make the alien's animation play on a loop.

### Key vocabulary

| Word | Meaning |
| --- | --- |
| **Sprite sheet** | One picture with several poses (frames) side by side. |
| **Import frames From Sheet** | Cuts a sprite sheet into separate frames inside Construct 3. |
| **Sampling: Nearest** | Keeps pixel art sharp instead of blurry when it's made bigger. |
| **Animation speed** | How many frames play each second. 0 holds one pose. |
| **Loop** | Plays the animation again from the start, over and over. |

### Files you need (in your Downloads folder)

| File | What it is | From |
| --- | --- | --- |
| **ground.png**, **block.png**, **log.png** | The three platforms | [**Piskel Lesson 0: Three Platforms**](../../piskel/lesson-00-three-platforms/) |
| Your alien **sprite sheet PNG** (5 poses in one row, 160 × 32) | The player | [**Piskel Lesson 1: Jumping Alien Sprite**](../../piskel/lesson-00-jumping-alien/) |

### Asset library

Missing a picture from Piskel? Use these examples. Click a file name to download it.

| Picture | File | What it is | From |
| --- | --- | --- | --- |
| ![The example grassy ground strip](../../piskel/lesson-00-three-platforms/img/ground.png) | [ground.png](../../piskel/lesson-00-three-platforms/img/ground.png) | Ground platform, 64 × 16 | [Piskel Lesson 0: Three Platforms](../../piskel/lesson-00-three-platforms/) |
| ![The example log](../../piskel/lesson-00-three-platforms/img/log.png) | [log.png](../../piskel/lesson-00-three-platforms/img/log.png) | Log platform, 48 × 16 | [Piskel Lesson 0: Three Platforms](../../piskel/lesson-00-three-platforms/) |
| ![The example stone block](../../piskel/lesson-00-three-platforms/img/block.png) | [block.png](../../piskel/lesson-00-three-platforms/img/block.png) | Stone block, 16 × 16 | [Piskel Lesson 0: Three Platforms](../../piskel/lesson-00-three-platforms/) |
| ![The example alien sprite sheet](../../piskel/lesson-00-jumping-alien/img/finished-sprite-sheet.png) | [alien.png](../../piskel/lesson-00-jumping-alien/img/finished-sprite-sheet.png) | Jumping Alien, 5 poses (160 × 32) | [Piskel Lesson 1: Jumping Alien Sprite](../../piskel/lesson-00-jumping-alien/) |

- Construct 3 runs in the browser. Nothing needs installing.
- Everything you see in the game comes from your Piskel files. Nothing is drawn in Construct 3.
- The game uses 1 event, so it fits easily in the free version of Construct 3.
- Time: about one class period.
- Click a part to open it. Opening one part closes the others. Tick every checkpoint box before you move on; your ticks are remembered on this computer.

### Tools and notes

| Tool | What it is for | Link |
| --- | --- | --- |
| **Construct 3** | Building the game | [editor.construct.net](https://editor.construct.net/) |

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
Part 1 · Start the project
1A · New project | [editor.construct.net](https://editor.construct.net/) | Name Platformer · Viewport 1280 × 720
1B · Layout and sky | Layout 1 Size 1280 × 720 | Layer 0: Transparent off | Background color 135, 206, 235
Part 2 · Bring in your assets
2A · Player | Sprite Player · Import Frames | From Sheet: Columns 5 · Rows 1 | Width 32 · Height 32 · Add all frames | Import frames | Delete empty frame 0 · Speed 0 | Position 160, 500 · Size 64 × 64
2B · Platforms | Drag in PNGs · Size = Piskel × 4 | Player 160, 500 · 64 × 64 | ground 160, 620 · 256 × 64 | log 480, 540 · 192 × 64 | block 700, 460 · 64 × 64 | ground (Object types) 960, 380
2C · Sharp pixels | Project → Sampling Nearest
Part 3 · Run, jump and land
3A · Player: Platform | Defaults: Max speed 330 | Jump strength 650 · Gravity 1500 | Preview: falls through everything
3B · Solid | Solid on ground, log and block | Preview: lands and stays put
3C · Test | ← → move · ↑ jump | Walk off an edge: falls
Part 4 · Back to the start
4A · Event 1 | Player Compare Y > 800 | → Set position 160, 500 | → Platform Set vector Y 0
Part 5 · Extra: ready to go
5A · Animation on | Double-click alien · Animation 1 | Speed 8 · Loop on · Preview
```

## Part 1 · Start the project

The game area is 1280 × 720 with a sky-blue background.

| Where things are in Construct 3 | Location on screen |
| --- | --- |
| **Properties Bar** | Left side panel |
| **Project Bar** | Top-right panel |
| **Layers Bar** | Bottom-right panel |
| **Layout 1** ![Layout icon: a green window](../../assets/construct3/icon-layout.png) and **Event sheet 1** ![Event sheet icon](../../assets/construct3/icon-event-sheet.png) tabs | Along the top of the middle area |
| **Preview** ![Preview button: a black play triangle](../../assets/construct3/icon-preview.png) | Main toolbar, top of the window |

If a bar is missing, open **Menu** ![Menu button](../../assets/construct3/icon-menu-button.png) **→ View** and tick it.

### 1A · New project

| New project | Value |
| --- | --- |
| Name | Platformer |
| Viewport size | 1280 × 720 |

1. Go to [editor.construct.net](https://editor.construct.net/) and log in if you have an account.
2. Click **New project**, type **Platformer** in **Name**, and **1280** and **720** in **Viewport size**. Click **Create**.
3. An empty layout opens with a dotted rectangle on it: that is what the player will see.

### 1B · Layout size and sky

| Properties | Field | Value |
| --- | --- | --- |
| **Layout 1** ![Layout icon: a green window](../../assets/construct3/icon-layout.png) | Size | 1280 × 720 |
| **Layer 0** | Initially visible | On (leave it) |
|  | Transparent | Off (already off to start) |
|  | Background color | Red 135, Green 206, Blue 235 |

1. In the **Project Bar** (top-right panel), open **Platformer** → **Layouts** and click **Layout 1** ![Layout icon: a green window](../../assets/construct3/icon-layout.png). In the **Properties Bar** (left side panel), find **Size** and click the small **▶** (play) arrow beside it. It opens into two boxes, **Width** and **Height**. Type **1280** and **720**. The arrow now points down, and the Properties Bar should look like this: The layout edge lines up with the dotted rectangle.

![Layout 1 | Construct 3 Project Bar: the Platformer project folder, its Layouts folder open, and Layout 1 inside](../../assets/construct3/project-bar-layout1.png)

![Layout size | Construct 3 Properties Bar for Layout 1: Size opened with its arrow pointing down, showing 1280 x 720, Width 1280 and Height 720](../../assets/construct3/layout-size-1280x720.png)

2. In the **Layers Bar** (bottom-right panel), click **Layer 0**. Its settings appear in the **Properties Bar** (left side panel). Under **Appearance**, check that **Transparent** is unticked. It is unticked to start, so you usually only need to look. Leave **Initially visible** ticked.

![Layers Bar | Construct 3 Layers Bar for Layout 1: Layer 0 with a ticked visibility box and a padlock](../../assets/construct3/layers-bar-layer0.png)

![Transparent off | Construct 3 Properties Bar, Appearance group: Transparent with an empty tick box](../../assets/construct3/layer-transparent-off.png)

3. Click **Background color** (left side panel, under Layer 0) and type **135**, **206**, **235** for Red, Green and Blue. The layout turns sky blue, and the Properties Bar shows:

![Sky blue background | Construct 3 Properties Bar, Appearance group: Transparent unticked and Background color showing a sky-blue square with 135, 206, 235](../../assets/construct3/layer-background-sky.png)

> **Looks small?** The editor zooms the layout out to fit (the zoom percentage is at the bottom). Hold **Ctrl** and scroll the mouse wheel to zoom in and out. To move around, hold the **left** mouse button on an empty spot and drag to pan the view. Neither one changes your game, only what you see in the editor.

- [ ] The project is called Platformer
- [ ] The layout edge and the dotted rectangle line up
- [ ] The layout is sky blue

## Part 2 · Bring in your assets

Place every object by typing its numbers into the **Properties Bar** (left side panel). You can also place objects by eye: left-click one on the layout and drag it. That works well, as long as each gap is small enough to jump. You'll find out in Part 3 when you Preview. If something gets nudged, press **Ctrl+Z** or type the numbers back in.

| Object | File | Position X | Position Y | Size W | Size H |
| --- | --- | --- | --- | --- | --- |
| **Player** | alien sprite sheet | 160 | 500 | 64 | 64 |
| **ground** (first) | ground.png | 160 | 620 | 256 | 64 |
| **log** | log.png | 480 | 540 | 192 | 64 |
| **block** | block.png | 700 | 460 | 64 | 64 |
| **ground** (second) | from Object types | 960 | 380 | 256 | 64 |

Each size is 4 times the Piskel size: the 32 × 32 alien shows at 64 × 64, and the 64 × 16 ground shows at 256 × 64.

> **Quick notes:** Player = Sprite with Import Frames → From Sheet, Columns 5, Rows 1, 32 × 32, then Speed 0. Platforms = drag the PNGs straight onto the layout. Type the table numbers into the Properties Bar.

### 2A · Player: your Jumping Alien

| Import Frames → From Sheet | Value |
| --- | --- |
| File | Your alien sprite sheet PNG |
| Columns | 5 (type it) |
| Rows | 1 |
| Width | 32 |
| Height | 32 |
| Order | Left to right |
| Animation Speed (after importing) | 0 |

1. On the **Layout 1** ![Layout icon: a green window](../../assets/construct3/icon-layout.png) tab (middle of the screen), double-click inside the layout (or right-click it and choose **Insert new object**).
2. The **Create new object type** window opens. Click **Sprite** ![Sprite object: a blue space invader](../../assets/construct3/icon-sprite.png) (under **General**; scroll down, or type **Sprite** in the **Search** box at the top-right). Type **Player** in **Name** at the bottom. Click **Insert**, then click on the layout. The **Animations Editor** opens over the middle of the screen with one blank frame.

![Pick Sprite | Construct 3 Create new object type window: Sprite selected under General, a Name box at the bottom, and Insert and Cancel buttons](../../assets/construct3/create-new-object-sprite.png)

![Name box | Bottom of the Create new object type window: Name box reading Player, with Insert and Cancel buttons](../../assets/construct3/name-player.png)

![Construct 3 Animations Editor for Player: colour picker on the left, drawing tools down a narrow column, an empty image in the middle, Animations on the right, and Animation frames along the bottom](../../assets/construct3/animations-editor.png)

3. Find the **Animation 1 Frames** panel (bottom middle of the Animations Editor, under the image, with a blue title bar). It shows one blank frame, numbered **0**. Right-click an empty white spot in that panel. A menu opens: Hold the mouse over **Import Frames** ![Import Frames: an arrow into a box](../../assets/construct3/icon-import-frames.png) (the arrow ▶ on its right opens two more choices, **From Files** and **From Sheet**) and click **From Sheet**.

![Construct 3 Animations Editor, bottom middle: a blue bar titled Animation 1 Frames (1) with one blank frame numbered 0 under it](../../assets/construct3/animation-frames-panel.png)

![Right-click menu | Construct 3 right-click menu in the frames panel with Import Frames open and From Sheet highlighted below From Files](../../assets/construct3/frames-right-click-menu.png?v=3)

> **Pick the right one:** choose **From Sheet**, not **From Files**. Your alien is one picture with 5 poses in a row (a sprite sheet). From Sheet cuts it into 5 frames; From Files would bring it in as one wide frame.

4. Pick your alien sprite sheet PNG from Downloads and click **Open**. A window opens with a row of boxes along the top and your sheet underneath. Type **5** in **Columns**. The rest are already right, so just check them: **Rows 1**, **Width 32**, **Height 32**, **Order: Left to right**. This cuts the sheet into 5 poses across, 1 row down, each 32 × 32 pixels. Then click **Add all frames** ![Add all frames button: a 3 by 3 grid of small black squares](../../assets/construct3/icon-add-all-frames.png) (the grid button at the left end of that bar). Your five poses appear along the bottom of this window, numbered **0** to **4**, each **32x32**. Frame **0** is your alien standing.

![From Sheet settings | Construct 3 From Sheet window: Columns 5, Rows 1, Width 32, Height 32, Order Left to right, with the five alien poses shown underneath](../../assets/construct3/from-sheet-settings.png)

![Bottom of the From Sheet window: Current frame 4, and five alien frames numbered 0 to 4, each 32x32: stand, crouch, jump, top and land](../../assets/construct3/alien-frames-imported.png)

> **Pick the right one:** click **Add all frames** ![Add all frames button](../../assets/construct3/icon-add-all-frames.png)
>
> ![Add all frames button: a 3 by 3 grid of small black squares](../../assets/construct3/icon-add-all-frames.png)
>
> (grid), not **Add frames from selected** ![Add frames from selected: a plus](../../assets/construct3/icon-add-selected-frames.png)
>
> ![Add frames from selected button: a plus sign](../../assets/construct3/icon-add-selected-frames.png)
>
> (plus). The plus adds only the poses you have selected.

5. Click **Import frames** (bottom-right of the window, beside Cancel). The window closes. The **Animation 1 Frames** panel now reads **(6)**: the empty frame **0** from the start, then your five poses as frames 1 to 5.

![Bottom-right of the From Sheet window: an Import frames button beside Cancel](../../assets/construct3/import-frames-button.png)

![Six frames | Animation 1 Frames (6): an empty frame 0, then the five alien poses as frames 1 to 5](../../assets/construct3/frames-panel-6-blank.png)

6. **Delete the empty frame:** right-click frame **0** (the empty one at the far left) and choose **Delete**. The panel now reads **Animation 1 Frames (5)**, and frame **0** is your alien standing.
7. In the **Animations** ![Animations group icon: a green film strip](../../assets/construct3/icon-animations.png) list (top-right of the editor), click **Animation 1**. The panel under it changes to **Animation Properties**. (While a frame is selected, that panel shows **Frame Properties** instead, with Index and Duration and no Speed.) In **Animation Properties**, **Speed** starts at **5**. Click the 5 and type **0**, then press **Enter**, so the alien stays in its standing pose instead of jumping on the spot all the time. It should now look like this (leave **Loop** and **Ping Pong** unticked):

![Construct 3 Frame Properties panel: Index 0, Duration 1, Tag empty, More Information Help](../../assets/construct3/frame-properties.png)

![Construct 3 Animation Properties panel: Name Animation 1, Speed 5, Loop unticked, Repeat Count 1, Repeat To 0, Ping Pong unticked](../../assets/construct3/animation-properties.png)

![Speed 0 | Construct 3 Animation Properties after the change: Name Animation 1, Speed 0, Loop unticked, Repeat Count 1, Repeat To 0, Ping Pong unticked](../../assets/construct3/animation-properties-speed0.png)

8. Close the Animations Editor with the **X** in its top-right corner. The standing alien is now on the layout.
9. Click the alien on the layout. In the **Properties Bar** (left side panel), type **Position** **160**, **500** and **Size** **64**, **64** (the Piskel size 32 × 32 times 4). The alien grows to twice its height and sits above where the first ground will go. If Position or Size shows as one line, click the small **▶** arrow beside it to open the X and Y (or Width and Height) boxes.

> **Pick the right one:** use **Import Frames → From Sheet**, not **Load an image from a file** (the folder icon). The folder icon loads the whole sheet as one wide picture, so you would see five aliens side by side.

### 2B · Platforms: ground, log and block

| Object | File | Piskel size | Size W × H to type · (Piskel size × 4) | Position X, Y |
| --- | --- | --- | --- | --- |
| **Player** (alien, from 2A) | alien sprite sheet | 32 × 32 | 64 × 64 | 160, 500 |
| **ground** (first) | ground.png | 64 × 16 | 256 × 64 | 160, 620 |
| **log** | log.png | 48 × 16 | 192 × 64 | 480, 540 |
| **block** | block.png | 16 × 16 | 64 × 64 | 700, 460 |
| **ground** (second) | from Object types | 64 × 16 | 256 × 64 | 960, 380 |

> **How do I scale an object?** Construct 3 has no Scale box. You scale an object by typing its **Size** in the **Properties Bar** (left side panel): the Piskel size times 4. You can also drag the small squares on the corners of a selected object on the layout, but that is by eye, so typing the Size keeps everything at exactly × 4.

> **Quick notes:** each Size is the Piskel size times 4 (64 × 16 becomes 256 × 64), the same as the alien (32 × 32 becomes 64 × 64). Each platform is 80 higher than the one before (620, 540, 460, 380), and the gaps between them are about 95 wide, so every jump works. Want a different layout? Keep each step up about 80 and each gap under about 150.

1. Open your **Downloads** folder beside Construct. Drag **ground.png** straight onto the layout. It becomes a sprite called **ground**, listed under **Object types** in the **Project Bar** (top-right panel). It looks tiny at first.

![Ground in Object types | Construct 3 Project Bar: Object types folder containing a sprite called ground](../../assets/construct3/drop-ground-object.png)

2. With the ground still selected, in the **Properties Bar** (left side panel) type **Position** **160**, **620** and **Size** **256**, **64** (open each with its **▶** arrow). It grows into a wide grassy strip under the alien.
3. Drag in **log.png**. Type **Position** **480**, **540** and **Size** **192**, **64**. The log sits up and to the right of the ground.
4. Drag in **block.png**. Type **Position** **700**, **460** and **Size** **64**, **64**. The block sits up and to the right of the log.
5. For the last one, drag **ground** from **Object types** in the Project Bar onto the layout (not ground.png again). Type **Position** **960**, **380** and **Size** **256**, **64**. The four platforms now step up like stairs from left to right.

> **Pick the right one:** the second ground must come from the **Project Bar**, so it is the same **ground** object. Dragging ground.png in again makes a second object type (ground2), which would need its own behaviour later.

> **Player moved or the wrong size?** Click it and type **Position** **160**, **500** and **Size** **64**, **64** again (top row of the table).

> **Blurry?** That is normal until you finish 2C, which makes stretched pixel art sharp.

### 2C · Sharp pixels

| Project properties | Value |
| --- | --- |
| Sampling | Nearest |

1. Zoom in on the alien (hold **Ctrl** and scroll). The edges look soft, because the 32-pixel alien is stretched to 64.
2. Click the project name **Platformer** at the top of the Project Bar (top-right panel). The project's settings show in the **Properties Bar** (left side panel). In the **Display** group, **Sampling** starts at **Trilinear**: Click **Trilinear** and choose **Nearest** from the list. It now reads: Zoom in on the alien again: every pixel is now a sharp square.

![Sampling setting | Construct 3 project properties, Display group: Viewport size 1280 x 720, Viewport fit Auto, Fullscreen mode Letterbox scale, Orientations Landscape, and Sampling set to Trilinear](../../assets/construct3/project-display-sampling.png)

![Sampling Nearest | Construct 3 project properties, Display group, with Sampling now set to Nearest](../../assets/construct3/project-display-sampling-nearest.png)

![Sharp alien | The alien zoomed in on the layout after Sampling Nearest: every pixel is a sharp square](../../assets/construct3/alien-sharp-zoomed.png)

**Your layout should look like this:** the alien above the first ground, then the log, the block and the second ground stepping up to the right.

![Finished layout | Construct 3 layout on a sky-blue background: the 64 by 64 alien above a grassy ground at the bottom-left, then a log, a grey stone block and a second grassy ground stepping up to the right](../../assets/construct3/outside-assets-layout.png?v=2)

- [ ] The standing alien is on the layout (one alien, not five side by side)
- [ ] The alien sits above the first ground
- [ ] ground, log, block and a second ground step up from left to right with gaps between them
- [ ] The Project Bar shows Player, ground, log and block (no ground2)
- [ ] Edges look sharp when zoomed in

## Part 3 · Run, jump and land

Two behaviours do almost all the work. **Platform** ![Platform behaviour icon: an orange running figure](../../assets/construct3/icon-platform-behavior.png) gives the character running, jumping and gravity. **Solid** makes the ground, log and block something to stand on.

**How to add a behaviour:** click the object on the layout. In the **Properties Bar** (left side panel), scroll down to the **Behaviors** group and click the blue **Behaviors** link beside **Add / edit**. A window opens whose title names the object, for example **Player behaviors** or **ground behaviors**. Check it is the object you meant. Click **Add new behavior**, pick the behaviour, and click **Add**. Close the window. Its settings now show in the Properties Bar.

![Behaviors row | Construct 3 Properties Bar: Instance variables and Behaviors groups, each with an Add / edit row; the Behaviors link is highlighted](../../assets/construct3/properties-behaviors.png)

### 3A · Player: Platform behaviour

| Platform | Value |
| --- | --- |
| Max speed | 330 |
| Acceleration | 1500 |
| Deceleration | 1500 |
| Jump strength | 650 |
| Gravity | 1500 |
| Max fall speed | 1000 |
| Double-jump | Off |
| Jump sustain | 0 |
| Default controls | On |
| Enabled | On |

These are Construct's starting values, so you only need to check them.

1. Click your **alien** (the Player) on the layout, not a platform. In the **Properties Bar**, click the **Behaviors** link. The window title must read **Player behaviors**.
2. Click **Add new behavior**. In the list, find the **Movements** group and click **Platform** ![Platform behaviour icon: an orange running figure](../../assets/construct3/icon-platform-behavior.png), the running figure at the end of the second row (or type **Platform** ![Platform behaviour icon: an orange running figure](../../assets/construct3/icon-platform-behavior.png) in the **Search** box). Under the list, the description should read **Platform: Jump and run along platforms (solid/jump-thru objects).** Click **Add**. The **Player behaviors** window now lists **Platform**: Close the window.

![Platform behavior | Construct 3 Add behavior window, Movements group, with Platform selected and the line Platform: Jump and run along platforms (solid/jump-thru objects) at the bottom, above the Add button](../../assets/construct3/add-behavior-platform.png)

![Platform added | Construct 3 Player behaviors window listing one behaviour: Platform, type Platform, with the running figure icon](../../assets/construct3/player-behaviors-platform.png)

3. The Player now has the **Platform behaviour**: running, jumping and gravity. Its settings appear in the Properties Bar under **Behaviors**. Check the values against the table.
4. Click **Preview** ![Preview button: a black play triangle](../../assets/construct3/icon-preview.png) (the play button at the top). (Shortcut: F5)
5. The alien drops straight through the ground and off the bottom of the screen. Gravity works, but there is nothing solid to stand on yet. Close the preview tab.

> **Pick the right one:** the **Player** gets the **Platform behaviour** (from the Movements group). The ground, log and block get **Solid** in 3B. The Platform behaviour makes a character move like a platform-game hero; Solid makes something it can stand on.

### 3B · Solid on ground, log and block

1. Click the **ground** and add the **Solid** behaviour (under **Attributes**). Then do the same for the **log** and the **block**. Each object type needs its own Solid. Both grounds get it together, because they are the same object.
2. Click **Preview** ![Preview button: a black play triangle](../../assets/construct3/icon-preview.png). The character falls, lands on the first platform, and stays put.

### 3C · Test the controls

| Key | What it does |
| --- | --- |
| ← Left arrow | Run left |
| → Right arrow | Run right |
| ↑ Up arrow | Jump |

1. Click **Preview** ![Preview button: a black play triangle](../../assets/construct3/icon-preview.png), then click inside the game once so it has the keyboard.
2. Run right and jump up onto each platform in turn.
3. Walk off the edge of a platform. The character falls. If it falls past the bottom of the screen, it is gone for good. Part 4 fixes that.

> **Can't reach the next platform?** Each platform is 80 pixels higher than the one before, and a jump goes about 140 pixels up, so every jump is possible. Run and jump at the same time.

- [ ] The character lands on the first platform and stays put
- [ ] Left and Right arrows run, Up arrow jumps
- [ ] You can climb all four platforms
- [ ] Walking off an edge makes the character fall

## Part 4 · Back to the start

One event puts the character back on the first platform when it falls off the bottom of the screen.

| Event | Condition (left side) | Actions (right side) |
| --- | --- | --- |
| 1 | **Player** → Compare Y → **Greater than** → **800** | 1. **Player** → Set position → **160**, **500**<br>2. **Player** → Platform → Set vector Y → **0** |

In words: if the character is below the bottom of the screen (the screen is 720 tall), move it back to the start and stop its fall speed.

1. Click the **Event sheet 1** ![Event sheet icon](../../assets/construct3/icon-event-sheet.png) tab (along the top of the middle area, beside Layout 1).
2. Click **Add event** → double-click **Player** → double-click **Compare Y**. Choose **Greater than**, type **800**, click **Done**. The condition appears on the left.
3. On the same row, click the faint grey **Add action** text in the middle of the row (it looks greyed out, but it works). Double-click **Player** → **Set position**. Type **160** and **500**, click **Done**.
4. Click the grey **Add action** under that action → **Player** → **Set vector Y** (in the **Platform** ![Platform behaviour icon: an orange running figure](../../assets/construct3/icon-platform-behavior.png) group). Type **0**, click **Done**. The event now has two actions.
5. Click **Preview** ![Preview button: a black play triangle](../../assets/construct3/icon-preview.png) and walk off a platform into a gap. The character falls off the screen, then drops back onto the first platform.

> **Events remaining box:** after your first event, a blue box may appear saying how many events you have left. **Do not click Purchase a plan.** Click the **Add event** link on the event sheet and the box goes away.

> **Pick the right one:** if the window title says **Add 'Player' condition** when you wanted an action, click **Cancel** and use the grey **Add action** instead. **Set vector Y** is in the **Platform** ![Platform behaviour icon: an orange running figure](../../assets/construct3/icon-platform-behavior.png) group under Player. Without it the character can land at full falling speed.

- [ ] Event 1 shows Player Y > 800 on the left and two actions on the right
- [ ] Falling off the bottom puts the character back on the first platform

## Part 5 · Extra: ready to go

Your alien has five poses from Piskel (stand, crouch, jump, top, land), but so far it only shows the first one. In this part it plays all five over and over, bouncing on the spot like it's ready to go. It's one setting, no events. This part is optional.

### 5A · Turn the animation on

| Animation Properties (Animation 1) | Value |
| --- | --- |
| Speed | **8** (it was 0) |
| Loop | **On** (ticked) |

1. On the **Layout 1** ![Layout icon: a green window](../../assets/construct3/icon-layout.png) tab, double-click the alien. The **Animations Editor** opens over the middle of the screen, the same one you used in Part 2.
2. In the **Animations** ![Animations group icon: a green film strip](../../assets/construct3/icon-animations.png) list (top-right of the editor), click **Animation 1**. The panel under it shows **Animation Properties**.
3. Click the **0** in **Speed**, type **8** and press **Enter**. Tick **Loop**, two rows down.

![Speed 8, Loop on | Animations list with Animation 1, and Animation Properties showing Speed 8 and Loop ticked](../../assets/construct3/animation-properties-speed8-loop.png)

4. Click the **Preview animation** ![Preview animation button: a play triangle in a circle](../../assets/construct3/icon-preview-animation.png) button ![Preview animation button: a play triangle in a circle](../../assets/construct3/icon-preview-animation.png) in the Animations Editor. A small **Preview - Animation 1** window opens and the alien bounces through its five poses. **Restart** plays it from the first pose again. Close the window with its **X**.

![Preview window | Preview - Animation 1 window showing the green one-eyed alien, with a Restart button underneath](../../assets/construct3/preview-animation-window.png)

5. Close the Animations Editor and click **Preview** ![Preview button: a black play triangle](../../assets/construct3/icon-preview.png). The alien now bounces through all five poses the whole time, even while it runs and jumps.

> Speed is how many frames play each second. 8 shows the whole five-pose cycle a bit faster than once a second.

- [ ] Animation 1 shows Speed 8 with Loop ticked
- [ ] In Preview, the alien bounces through all five poses while it runs and jumps

### Save your work

- **Logged in:** the first time, **Menu** ![Menu button](../../assets/construct3/icon-menu-button.png) **→ Project → Save as → Cloud save**. After that, the **Save** ![Save button: a disk](../../assets/construct3/icon-save.png) button ![Save button: a disk](../../assets/construct3/icon-save.png) (just right of Menu) saves to the same place. (Shortcut: Ctrl+S)
- **Guest:** **Menu** ![Menu button](../../assets/construct3/icon-menu-button.png) **→ Project → Save as → Download a copy** before you close the tab.
- **To hand in:** **Menu** ![Menu button](../../assets/construct3/icon-menu-button.png) **→ Project → Save as → Download a copy** and upload the.c3p file to [**Google Classroom**](https://classroom.google.com/) (classroom.google.com).
