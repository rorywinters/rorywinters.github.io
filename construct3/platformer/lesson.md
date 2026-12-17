---
title: Jump and Fall: a Platformer in Construct 3
program: Construct 3
demo: ../demos/platformer/
demothumb: ../demos/platformer/thumb.png
demotext: Where this platformer ends up after Lesson 13: coins, a slime, lives, a scrolling level, a flag and touch buttons. Try it on a laptop or a phone. It is a demo made with plain JavaScript; your version is made in Construct 3, starting today.
blurb: Draw a character and a platform right inside Construct 3, then make the character run, jump, land on platforms and fall off the edges.
---
A character that runs left and right with the arrow keys and jumps with the Up arrow. It stands on platforms, and if it walks off the edge it falls. If it falls off the bottom of the screen, it goes back to the start.

### About this lesson

- **Learning objective:** We are learning to build a game where a character runs, jumps and lands on platforms.
- **Prior knowledge:** None. This is your first Construct 3 lesson.

### Success criteria

- I can start a Construct 3 project and set up its layout.
- I can draw a character and a platform in the Animations Editor and place them on the layout.
- I can give objects the Platform and Solid behaviours so the character runs, jumps and lands.
- I can write an event that sends the character back to the start when it falls.
- (Extra) I can make the character face the way it runs.

### Key vocabulary

| Word | Meaning |
| --- | --- |
| **Layout** | The level: the space where you place everything the player sees. |
| **Sprite** ![Sprite object: a blue space invader](../../assets/construct3/icon-sprite.png) | A picture object in the game, like the character or a platform. |
| **Behaviour** | Ready-made movement you add to an object, like Platform (run and jump) or Solid (can be stood on). |
| **Preview** ![Preview button: a black play triangle](../../assets/construct3/icon-preview.png) | Runs the game in a new tab so you can play it. |
| **Event** | A rule on the event sheet: a condition on the left (when this is true) and actions on the right (do this). |
| **Mirrored** | Flipped left to right, like in a mirror. |

### Tools and notes

| Tool | What it is for | Link |
| --- | --- | --- |
| **Construct 3** | Drawing the sprites and building the game | [editor.construct.net](https://editor.construct.net/) |

- Construct 3 runs in the browser. Nothing needs installing.
- You draw the character and the platform inside Construct 3 (Part 2), so there are no image files to download or upload.
- The game uses 1 event (3 with the extra in Part 5), so it fits easily in the free version of Construct 3.
- Time: about one class period.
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
Part 1 · Start the project
1A · New project | [editor.construct.net](https://editor.construct.net/) | Name Platformer · Viewport 1280 × 720
1B · Layout and sky | Layout 1 Size 1280 × 720 | Layer 0: Transparent off | Background color 135, 206, 235
Part 2 · Add the objects
2A · Player | Sprite Player · Resize 32 × 32 | Pencil · Size 1 · feet on bottom row | Position 160, 500 · Size 64 × 64
2B · Platforms | Sprite Platform 64 × 16 · grass top 4 rows | 4 copies, Size 256 × 64 | 160, 620 · 480, 540 · 800, 460 · 1120, 380
2C · Sharp pixels | Project → Sampling Nearest
Part 3 · Run, jump and land
3A · Player: Platform | Defaults: Max speed 330 | Jump strength 650 · Gravity 1500 | Preview: falls through everything
3B · Platform: Solid | Solid on Platform (all 4 get it) | Preview: lands and stays put
3C · Test | ← → move · ↑ jump | Walk off an edge: falls
Part 4 · Back to the start
4A · Event 1 | Player Compare Y > 800 | → Set position 160, 500 | → Platform Set vector Y 0
Part 5 · Extra: face the way you walk
5A · Keyboard | Insert Keyboard
5B · Events 2–3 | Left is down → Set mirrored | Right is down → Set not mirrored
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

## Part 2 · Add the objects

Place every object by typing its numbers into the **Properties Bar**. You can also place objects by eye: left-click one on the layout and drag it. That works well, as long as each gap is small enough to jump. You'll find out in Part 3 when you Preview, and you can drag a platform closer if a jump is too far. The numbers in the tables give a layout that is known to work. If something gets nudged, press **Ctrl+Z** or type the numbers back in.

| Object | Position X | Position Y | Size W | Size H |
| --- | --- | --- | --- | --- |
| **Player** | 160 | 500 | 64 | 64 |
| **Platform** ![Platform behaviour icon: an orange running figure](../../assets/construct3/icon-platform-behavior.png) 1 | 160 | 620 | 256 | 64 |
| **Platform** ![Platform behaviour icon: an orange running figure](../../assets/construct3/icon-platform-behavior.png) 2 | 480 | 540 | 256 | 64 |
| **Platform** ![Platform behaviour icon: an orange running figure](../../assets/construct3/icon-platform-behavior.png) 3 | 800 | 460 | 256 | 64 |
| **Platform** ![Platform behaviour icon: an orange running figure](../../assets/construct3/icon-platform-behavior.png) 4 | 1120 | 380 | 256 | 64 |

### 2A · Draw the player

| Animations Editor | Value |
| --- | --- |
| Image size (Resize) | 32 × 32 |
| Tool | Pencil |
| Size (top-left, above the image) | 1 (starts at 12) |
| Zoom | About 800% (so each pixel is easy to see) |

1. On the **Layout 1** ![Layout icon: a green window](../../assets/construct3/icon-layout.png) tab (middle of the screen), double-click inside the layout (or right-click it and choose **Insert new object**).
2. The **Create new object type** window opens. Click **Sprite** ![Sprite object: a blue space invader](../../assets/construct3/icon-sprite.png) (under **General**; scroll down, or type **Sprite** in the **Search** box at the top-right). Type **Player** in **Name** at the bottom. Click **Insert**, then click on the layout. The **Animations Editor** opens over the middle of the screen. It starts with a blank 250 × 250 image (the bottom bar reads **Size: 250x250**).

![Pick Sprite | Construct 3 Create new object type window: Sprite selected under General, a Name box at the bottom, and Insert and Cancel buttons](../../assets/construct3/create-new-object-sprite.png)

![Name box | Bottom of the Create new object type window: Name box reading Player, with Insert and Cancel buttons](../../assets/construct3/name-player.png)

![Construct 3 Animations Editor for Player: colour picker and Red, Green, Blue boxes on the left, drawing tools down a narrow column, a Size box reading 12 at the top, an empty image in the middle, and Animations on the right](../../assets/construct3/animations-editor.png)

3. Click **Resize** ![Construct 3 Resize icon: two diagonal arrows pointing apart](../../assets/construct3/icon-resize.png) in the editor's top toolbar (two diagonal arrows, right of the crop icon). Type **32** for **Width** and **32** for **Height** and click **OK**. The bottom bar now reads **Size: 32x32**. **Resize before you draw.** Resizing squashes anything already drawn down to the new size.

![Bottom bar | Animations Editor bottom bar: zoom 400%, Pointer position, and Size: 32x32](../../assets/construct3/animations-editor-bottom-bar.png)

4. In the editor's top toolbar, find the three magnifiers ![Three magnifier buttons: zoom in (plus), zoom out (minus), and reset zoom](../../assets/construct3/animations-editor-zoom.png) and click the first one, **Zoom in** ![Zoom in: a magnifying glass with +](../../assets/construct3/icon-zoom-in.png) (with the **+**), until the bottom bar reads about **800%** and the small square fills the middle of the editor. The bottom-left corner shows the zoom, and **Pointer** shows which pixel the mouse is over (across, then down). The second magnifier zooms out. If the square drifts off to one side, press and hold the **mouse wheel** and drag to pan it back to the middle.

![Zoom and Pointer | Bottom-left of the Animations Editor: 800% and Pointer: 13, 17](../../assets/construct3/animations-editor-zoom-pointer.png)

5. Pick a colour in the **Color palette** (left side of the editor), or type numbers into **Red**, **Green** and **Blue** (lower-left). The big square in front (on top) is the **primary** colour, the one you draw with; the square behind it is the **secondary** colour. The **Rectangle** ![Rectangle tool icon](../../assets/piskel/icon-rectangle.png) and **Ellipse** tools use both: they **fill** with the primary colour and draw the **outline** with the secondary colour. Left-click either big square to **swap** the two. Leave **Alpha** at **255** so the colour is solid. **Have a colour code like #8B5A2B?** Click **HEX** under the boxes and paste or type the code instead. Any code on this page copies with one click.

![Construct 3 Animations Editor colour panel: a big red square in front of a white square, three small squares on the right, and Red 255, Green 0, Blue 0, Alpha 255 boxes with RGB, HSL and HEX links](../../assets/construct3/color-panel.png)

6. **Optional: save your colours.** In the **Swatches** squares (left side, under the colour picker), right-click an empty square and choose **Save primary color** (or **Save secondary color**). The colour is added to your swatches. Later, just click a saved swatch to make it the primary colour again, without typing the numbers.

![Construct 3 swatches: black, red and white saved in the first three squares, the rest empty](../../assets/construct3/swatches.png)

7. Choose the **Pencil** tool ![Pencil tool icon: a straight pencil](../../assets/construct3/icon-pencil.png?v=2) (third icon down in the narrow tool column, left of the image; it turns yellow when chosen). Then look at **Size** at the top-left of the image area: it starts at **12**, which draws big 12-pixel blobs. Type **1** in the Size box, so each click draws one pixel. The Eraser, Line and Rectangle tools use this size too. *Looks like a thin pencil line?* Check the bottom bar reads **Size: 32x32** (step 3) and zoom in (step 4) until each pixel shows as a clear square.

![Pencil and Size | Animations Editor tools column with the Pencil highlighted in yellow, and the Size slider and box reading 12 above the image](../../assets/construct3/animations-editor-tools-size.png)

8. Draw your character: a body, a head and two feet. The **Eraser** fixes mistakes. Here is one example (yours can look however you like):

![Example character | Example 32 by 32 character: a green box-shaped head with a smiling face and two long green legs](../../assets/construct3/example-player.png)

9. Make sure the **feet touch the bottom row**. If there are empty rows under the feet, the character will look like it floats above the platform.
10. Close the Animations Editor with the **X** in its top-right corner. Your drawing is now on the layout.
11. Type the Player's **Position** and **Size** from the table into the **Properties Bar** (left side panel). If Position or Size shows as one line, click the small **▶** arrow beside it to open the X and Y (or Width and Height) boxes. The character sits near the left side, above where the first platform will go.

> **Pick the right one:** use the **Pencil**
>
> ![Pencil tool icon: a straight pencil](../../assets/construct3/icon-pencil.png?v=2)
>
> , not the **Brush**
>
> ![Brush tool icon: a paintbrush with a rounded tip](../../assets/construct3/icon-brush.png)
>
> just below it. They look alike: the Pencil is a straight pencil, the Brush has a rounded tip. The Brush starts out crisp too (Hardness 1, Opacity 1, Smooth unticked), but it has extra settings: if Hardness or Opacity drops below 1, or Smooth is ticked, its edges go soft and look blurry when the sprite is made bigger. The Pencil always draws sharp pixels.

### 2B · Draw the platform and place four

| Animations Editor | Value |
| --- | --- |
| Image size (Resize) | 64 × 16 |
| Dirt colour (Red, Green, Blue) | 139, 90, 43 or **#8B5A2B** |
| Grass colour (Red, Green, Blue) | 76, 175, 80 or **#4CAF50** |

1. Insert a new **Sprite** ![Sprite object: a blue space invader](../../assets/construct3/icon-sprite.png) called **Platform** ![Platform behaviour icon: an orange running figure](../../assets/construct3/icon-platform-behavior.png) the same way: double-click the layout, click **Sprite** ![Sprite object: a blue space invader](../../assets/construct3/icon-sprite.png), type **Platform** ![Platform behaviour icon: an orange running figure](../../assets/construct3/icon-platform-behavior.png) in **Name**, and click **Insert**, then click on the layout. The Animations Editor opens.

![Named Platform | Create new object type window with Sprite selected under General and Platform typed in the Name box](../../assets/construct3/create-new-object-platform.png)

2. Click **Resize** ![Construct 3 Resize icon: two diagonal arrows pointing apart](../../assets/construct3/icon-resize.png) and set **Width 64**, **Height 16**. The bottom bar reads **Size: 64x16**. Zoom in until the strip is easy to see.
3. Type **139**, **90**, **43** into Red, Green and Blue (or click **HEX** and paste **#8B5A2B**), choose the **Fill** tool (the paint bucket), and click inside the strip. It turns brown.
4. Type **76**, **175**, **80** (or paste **#4CAF50** under HEX) and choose the **Rectangle** ![Rectangle tool icon](../../assets/piskel/icon-rectangle.png) tool. Above the image, the Rectangle has its own options: **Border Thickness**, **Fill** and **Border**. **Untick Border** and leave **Fill** ticked, so the rectangle is solid green with no edge. Drag from the top-left corner across to the right edge, only **4 rows down** (not the whole strip). The top 4 rows are now green, like grass on dirt.

![Rectangle tool options above the image: Border Thickness slider and box reading 1, a ticked Fill box and a ticked Border box](../../assets/construct3/rectangle-options.png)

5. Close the Animations Editor with the **X**.
6. Type **Platform 1** 's numbers into the Properties Bar (left side panel): **Position** **160**, **620** and **Size** **256**, **64** (open each with its **▶** arrow). A wide grass strip appears under the character.
7. In the **Project Bar** (top-right panel), find **Platform** ![Platform behaviour icon: an orange running figure](../../assets/construct3/icon-platform-behavior.png) under **Object types** and drag it onto the layout. A second platform appears. Type **Platform 2** 's numbers: **Position** **480**, **540** and **Size** **256**, **64**.

![Object types | Construct 3 Project Bar: Platformer with Layouts, Event sheets, Scripts, and Object types holding Platform and Player](../../assets/construct3/project-bar-object-types.png)

8. Drag in two more the same way. **Platform 3**: Position **800**, **460**. **Platform 4**: Position **1120**, **380**. Both are Size **256**, **64**. The four platforms step up like stairs from left to right, with gaps between them.

> **Pick the right one:** all four platforms must be the **same** object type. The Project Bar should show only one Platform (not Sprite2, Platform2 and so on). That way one behaviour in Part 3 covers all four.

### 2C · Sharp pixels

| Project properties | Value |
| --- | --- |
| Sampling | Nearest |

1. Zoom in on the character (hold **Ctrl** and scroll). The edges look soft, because the 32-pixel drawing is stretched to 64.
2. Click the project name **Platformer** at the top of the Project Bar (top-right panel). The project's settings show in the **Properties Bar** (left side panel). In the **Display** group, **Sampling** starts at **Trilinear**: Click **Trilinear** and choose **Nearest** from the list. It now reads: The edges turn sharp and blocky.

![Sampling setting | Construct 3 project properties, Display group: Viewport size 1280 x 720, Viewport fit Auto, Fullscreen mode Letterbox scale, Orientations Landscape, and Sampling set to Trilinear](../../assets/construct3/project-display-sampling.png)

![Sampling Nearest | Construct 3 project properties, Display group, with Sampling now set to Nearest](../../assets/construct3/project-display-sampling-nearest.png)

- [ ] Your character is drawn, with its feet on the bottom edge
- [ ] Your platform is a flat strip, green on top and brown below
- [ ] The character sits above the first platform
- [ ] Four platforms step up from left to right with gaps between them
- [ ] The Project Bar shows one Player and one Platform
- [ ] Edges look sharp when zoomed in

## Part 3 · Run, jump and land

Two behaviours do almost all the work. **Platform** ![Platform behaviour icon: an orange running figure](../../assets/construct3/icon-platform-behavior.png) gives the character running, jumping and gravity. **Solid** makes the platforms something to stand on.

**How to add a behaviour:** click the object on the layout. In the **Properties Bar** (left side panel), scroll down to the **Behaviors** group and click the blue **Behaviors** link beside **Add / edit**. A window opens whose title names the object, for example **Platform behaviors** or **Player behaviors**. Check it is the object you meant. Click **Add new behavior**, pick the behaviour, and click **Add**. Close the window. Its settings now show in the Properties Bar.

![Behaviors row | Construct 3 Properties Bar: Instance variables and Behaviors groups, each with an Add / edit row; the Behaviors link is highlighted](../../assets/construct3/properties-behaviors.png)

![Add new behavior | Construct 3 window titled Platform behaviors, with Name and Type columns and an Add new behavior link](../../assets/construct3/behaviors-window-platform.png)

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

1. Click your **character** (the Player) on the layout, not a platform. In the **Properties Bar**, click the **Behaviors** link. The window title must read **Player behaviors**.
2. Click **Add new behavior**. In the list, find the **Movements** group and click **Platform** ![Platform behaviour icon: an orange running figure](../../assets/construct3/icon-platform-behavior.png), the running figure at the end of the second row (or type **Platform** ![Platform behaviour icon: an orange running figure](../../assets/construct3/icon-platform-behavior.png) in the **Search** box). Under the list, the description should read **Platform: Jump and run along platforms (solid/jump-thru objects).** Click **Add**. The **Player behaviors** window now lists **Platform**: Close the window.

![Platform behavior | Construct 3 Add behavior window, Movements group, with Platform selected and the line Platform: Jump and run along platforms (solid/jump-thru objects) at the bottom, above the Add button](../../assets/construct3/add-behavior-platform.png)

![Platform added | Construct 3 Player behaviors window listing one behaviour: Platform, type Platform, with the running figure icon](../../assets/construct3/player-behaviors-platform.png)

3. The Player now has the **Platform behaviour**: running, jumping and gravity. Its settings appear in the Properties Bar under **Behaviors**. Check the values against the table.
4. Click **Preview** ![Preview button: a black play triangle](../../assets/construct3/icon-preview.png) (the play button at the top). (Shortcut: F5)
5. The character drops straight through the platform and off the bottom of the screen. Gravity works, but there is nothing solid to stand on yet. Close the preview tab.

> **Pick the right one:** the **Player** gets the **Platform behaviour** (from the Movements group). The platforms you drew are **Platform objects**, and they get **Solid** in 3B. Same word, two different things: the behaviour makes a character move like a platform-game hero; the objects are what it stands on.

### 3B · Platform: Solid behaviour

1. Click any platform and add the **Solid** behaviour (under **Attributes**). All four get it: a behaviour belongs to the object type, so every copy of Platform gets it, even ones you add later.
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

## Part 5 · Extra: face the way you walk

Right now the character always faces the same way. Two events flip it to face the direction it is running. This part is optional.

### 5A · Keyboard object

1. Go to the **Layout 1** ![Layout icon: a green window](../../assets/construct3/icon-layout.png) tab (middle of the screen) and double-click an empty part of the layout. The **Create new object type** window opens. Click **Keyboard** ![Keyboard icon: a blue keyboard](../../assets/construct3/icon-keyboard.png) (it turns grey when picked), then click **Insert**.

![Pick Keyboard | Construct 3 Create new object type window with Keyboard picked (grey) among Gamepad, Mouse and Touch](../../assets/construct3/insert-object-input-keyboard.png?v=2)

> **What changed:** nothing appears on the layout, because Keyboard is not a picture. Check that **Keyboard** ![Keyboard icon: a blue keyboard](../../assets/construct3/icon-keyboard.png) is now listed under **Object types** in the Project Bar (top-right). A message also pops up: **Added 'Keyboard'**.
>
> ![Project Bar Object types list with Keyboard added under block and ground, and the pop-up message Added Keyboard, this object is available to the entire project](../../assets/construct3/keyboard-added-object-types.png)

### 5B · Events 2 and 3

| Event | Condition | Action |
| --- | --- | --- |
| 2 | **Keyboard** ![Keyboard icon: a blue keyboard](../../assets/construct3/icon-keyboard.png) → Key is down → **Left arrow** | **Player** → Set mirrored → **Mirrored** |
| 3 | **Keyboard** ![Keyboard icon: a blue keyboard](../../assets/construct3/icon-keyboard.png) → Key is down → **Right arrow** | **Player** → Set mirrored → **Not mirrored** |

1. On the event sheet, click **Add event** at the bottom of the sheet. The **Add condition** window opens; double-click **Keyboard** ![Keyboard icon: a blue keyboard](../../assets/construct3/icon-keyboard.png). Then double-click **Key is down** ![Keyboard icon: a blue keyboard](../../assets/construct3/icon-keyboard.png) (not *On any key pressed* ![Trigger icon: a green arrow](../../assets/construct3/icon-trigger.png)). Click the key box, press the **Left arrow**, and click **Done**.

![Key is down | Keyboard conditions list with Key is down highlighted, next to On any key pressed](../../assets/construct3/keyboard-key-is-down.png)

2. Grey **Add action** → **Player** → **Set mirrored** (in the **Appearance** group, beside **Set flipped**) → **Mirrored** → **Done**.

![Set mirrored | Player actions, Appearance group: Set blend mode, Set color, Set effect enabled, Set effect parameter, Set flipped and Set mirrored (highlighted)](../../assets/construct3/appearance-set-mirrored.png)

> **Pick the right one:** use **Set mirrored**, not **Set flipped** just to its left. Mirrored turns the sprite to face the other way; Flipped turns it upside down. The little pictures beside these actions are your own sprite, so they look different in every game.

3. Now make **event 3** for the right arrow. Click **Add event** at the bottom of the sheet again. In the **Add condition** window, double-click **Keyboard** ![Keyboard icon: a blue keyboard](../../assets/construct3/icon-keyboard.png), then double-click **Key is down** ![Keyboard icon: a blue keyboard](../../assets/construct3/icon-keyboard.png). Click the key box, press the **Right arrow**, and click **Done**. A new event 3 appears under event 2.
4. On event 3, click the grey **Add action** → **Player** → **Set mirrored**. The **Parameters for Player: Set mirrored** window opens. Change the **State** dropdown from **Mirrored** to **Not mirrored**, then click **Done**.

![Not mirrored | Parameters for Player: Set mirrored window with the State dropdown set to Not mirrored](../../assets/construct3/set-mirrored-not-mirrored.png)

5. Click **Preview** ![Preview button: a black play triangle](../../assets/construct3/icon-preview.png). Run left and the character turns to face left; run right and it turns back.

> **Pick the right one:** use **Key is down** ![Keyboard icon: a blue keyboard](../../assets/construct3/icon-keyboard.png), not **On key pressed** ![Trigger icon: a green arrow](../../assets/construct3/icon-trigger.png). Both work here, but Key is down keeps working while the key is held, which is what you want for running.

- [ ] Keyboard is listed under Object types
- [ ] The character faces left when running left and right when running right

### Save your work

- **Logged in:** the first time, **Menu** ![Menu button](../../assets/construct3/icon-menu-button.png) **→ Project → Save as → Cloud save**. After that, the **Save** ![Save button: a disk](../../assets/construct3/icon-save.png) button ![Save button: a disk](../../assets/construct3/icon-save.png) (just right of Menu) saves to the same place. (Shortcut: Ctrl+S)
- **Guest:** **Menu** ![Menu button](../../assets/construct3/icon-menu-button.png) **→ Project → Save as → Download a copy** before you close the tab.
- **To hand in:** **Menu** ![Menu button](../../assets/construct3/icon-menu-button.png) **→ Project → Save as → Download a copy** and upload the.c3p file to [**Google Classroom**](https://classroom.google.com/) (classroom.google.com).
