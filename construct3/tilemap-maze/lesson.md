---
title: A Maze Made of Tiles
program: Construct 3
foldintro: yes
demo: ../demos/maze/
demothumb: ../demos/maze/thumb.png
blurb: Start a new top-down game. Paint a maze with a Tilemap and your Piskel tiles, make the walls solid, and drive the rover through it with the arrow keys to the coin at the end. About one class period.
---
This is a new game. You paint a maze with a **Tilemap**, an object that draws a whole grid of tiles from one small tileset picture. The walls get the **Solid** behaviour, the rover gets **8 Direction** ![8 Direction icon](../../assets/construct3/icon-8-direction.png) set to four directions, and one event says **You escaped!** when the rover reaches the coin. These steps are for Construct 3 in the browser ([editor.construct.net](https://editor.construct.net/)).

@figure maze-plan.png The maze you'll paint: bush border, brick walls, the rover top-left and the coin bottom-right.

**Maze series:** 14 Tile Maze (this lesson) · [15 Ghost](../pathfinding-ghost/) · [16 Tap to Move](../tap-to-move/)

### About this lesson

- **Learning objective:** We are learning to build a level from tiles and to drive a top-down character through it.
- **Prior knowledge:** [Construct 3 Lesson 13: Save the Best Score](../best-score/) (you finished the platformer). From [Pong](../../pong/): **8 Direction** ![8 Direction icon](../../assets/construct3/icon-8-direction.png) and **Load an image from a file**. From [Lesson 1](../platformer-outside-assets/#part2): **Sampling Nearest**.
- **Files you need:** **maze-tiles.png** and **rover.png** from [Piskel Lesson 7: Maze Tiles and Rover](../../piskel/lesson-07-maze-tiles-rover/), and **coin.png** from [Piskel Lesson 3](../../piskel/lesson-03-spinning-coin/).
- **Time:** about one class period.

### Success criteria

- I can start a new 640 × 360 project with sharp pixels.
- I can add a Tilemap with my tileset and make it Solid.
- I can paint a maze with the Tilemap Bar.
- I can drive a rover through the maze with four-direction movement.
- I can make the game say **You escaped!** at the coin.
- I can save my game and hand it in.

### Key vocabulary

| Word | Meaning |
| --- | --- |
| **Tilemap** | An object that draws a grid of tiles from one tileset picture. You paint it like a picture, one square at a time. |
| **Tilemap Bar** | The panel that shows your tiles and the tools to paint them, when a Tilemap is selected. |
| **Tile width / height** | How big each square in the tileset is: 16 × 16 here. |
| **4 directions** | An 8 Direction setting that allows only up, down, left and right, like a maze game. |

### Asset library

| Picture | File | What it is | From |
| --- | --- | --- | --- |
| ![Maze tiles](../../piskel/lesson-07-maze-tiles-rover/img/maze-tiles.png) | [maze-tiles.png](../../piskel/lesson-07-maze-tiles-rover/img/maze-tiles.png) | Tileset: brick, bush (32 × 16) | [Piskel Lesson 7](../../piskel/lesson-07-maze-tiles-rover/) |
| ![Rover](../../piskel/lesson-07-maze-tiles-rover/img/rover.png) | [rover.png](../../piskel/lesson-07-maze-tiles-rover/img/rover.png) | Top-down rover, faces right (16 × 16) | [Piskel Lesson 7](../../piskel/lesson-07-maze-tiles-rover/) |
| ![Coin](../../piskel/lesson-03-spinning-coin/img/coin.png) | [coin.png](../../piskel/lesson-03-spinning-coin/img/coin.png) | Spinning coin, 4 frames (64 × 16) | [Piskel Lesson 3](../../piskel/lesson-03-spinning-coin/) |

### Colour key

| Colour | Meaning |
| --- | --- |
| Green | Safe to change. Only changes how it looks. |
| Amber | Changes how the game plays. Use the value given first, then try your own. |
| Red | Uses part of the free-edition event limit, or breaks the game if it's wrong. |

**Max speed** (Part 4) is amber. **Tile width and height 16** (Part 2) and **corridors at least 2 tiles wide** (Part 3) are red: the rover is a 16 × 16 square, so it gets stuck in a 1-tile gap.

### Where things are

| Thing | Where on the screen |
| --- | --- |
| **Layout 1** ![Layout icon: a green window](../../assets/construct3/icon-layout.png) and **Event sheet 1** ![Event sheet icon](../../assets/construct3/icon-event-sheet.png) tabs | Along the top of the middle area |
| **Properties Bar** | Left side panel |
| **Project Bar** | Top-right panel. Click the project's name at the top for project settings (Sampling). |
| **Layers Bar** | Bottom-right panel |
| **Tilemap Bar** | Appears when the Tilemap is selected, as a tab beside the Layers Bar (bottom-right). If it's missing: **Menu** ![Menu button](../../assets/construct3/icon-menu-button.png) **→ View → Tilemap Bar**. |
| **Preview** ![Preview button](../../assets/construct3/icon-preview.png) | Main toolbar (F5) |

![Where the panels are | Where the panels are in Construct 3: Properties Bar on the left, main toolbar and the Layout 1 and Event sheet 1 tabs along the top, the Layout in the middle, the Asset Browser along the bottom, the Project Bar top right and the Layers Bar bottom right](../../assets/construct3/shots/panel-locations.png)

```brief
Part 1 · Start the project
1A · New project | Name Maze · Viewport 640 × 360 | Layout 1 Size 640 × 360
1B · Look | Layer 0: Transparent off · 216, 200, 160 | Project → Sampling Nearest
Part 2 · The Tilemap
2A · Walls | Insert Tilemap named Walls · Load maze-tiles.png | Tile width 16 · Tile height 16
2B · Place and solid | Position 0, 0 · Size 640 × 352 | Behaviors → Solid
Part 3 · Paint the maze
3A · Border | Tilemap Bar: bush tile · Rectangle | rows 0 & 21 cols 0–39 · cols 0 & 39 rows 1–20
3B · Walls | brick tile · Rectangle | cols 5, 15, 25, 35 rows 1–15 · cols 10, 20, 30 rows 6–20
Part 4 · The rover
4 · Rover | Sprite, rover.png · 40, 40 · 16 × 16 | 8 Direction: Max speed 100 · 4 directions · Set angle 90-degree intervals
Part 5 · The goal
5A · Coin and text | Coin From Sheet 4 cols · 600, 296 · 16 × 16 · Speed 8 Loop | Text WinText 200, 150 · 240 × 60 · font 24
5B · Event | Rover On collision with Coin | Coin Destroy · WinText "You escaped!"
Part 6 · Save your game
6 · Save | Menu → Project → Save as | Cloud save or Download a copy → Google Classroom
Extra · Finished early? (optional)
Shortcut | Tilemap Bar eraser: col 15, rows 9–10
```

## Part 1 · Start the project

### 1A · A new 640 × 360 project

| New project | Value |
| --- | --- |
| Name | Maze |
| Viewport size | 640 × 360 |
| Layout 1 Size | 640, 360 |

Quick notes: half the width and height of the platformer. Tiles can't be stretched like sprites, so the whole game is made small and Construct scales it up to fill the screen.

1. Go to [editor.construct.net](https://editor.construct.net/) and log in if you have an account.
2. Click **New project**. Type **Maze** in **Name**, and **640** and **360** in **Viewport size**. Click **Create**. An empty layout opens with a dotted rectangle.
3. In the **Project Bar** (top-right panel), click **Layout 1** ![Layout icon: a green window](../../assets/construct3/icon-layout.png). In the **Properties Bar** (left side panel), open **Size** with its **▶** arrow and type **640** and **360**. The layout edge lines up with the dotted rectangle.
   ![Layout properties | The Layout properties in the Properties Bar: Name, Event sheet, Size (open it with the ▶ arrow), Unbounded scrolling, Sampling, Projection](../../assets/construct3/shots/layout-properties.png)
   ![Size 640 x 360 | Size opened with its ▼ arrow: Width 640 and Height 360 on their own rows](../../assets/construct3/shots/layout-size-open-640x360.png)

### 1B · Floor colour and sharp pixels

| Setting | Value |
| --- | --- |
| Layer 0 · Transparent | off |
| Layer 0 · Background color | 216, 200, 160 (sand) |
| Project · Sampling | Nearest |

1. In the **Layers Bar** (bottom-right panel), click **Layer 0**. Untick **Transparent** and set **Background color** to **216, 200, 160**. The layout turns sandy: that's the maze floor.
   ![Layers Bar | The Layers Bar (bottom-right panel): Layer 0 with its visible tick box and lock](../../assets/construct3/shots/layers-bar-layer0-locked.png)
2. In the Project Bar, click the project's name (**Maze**) at the top. In the Properties Bar, set **Sampling** to **Nearest**, as in [Lesson 1, step 2C](../platformer-outside-assets/#part2). Pixel art stays sharp when it's scaled up.

- [ ] A new project called Maze, 640 × 360, with a sand-coloured layout
- [ ] The project's **Sampling** is **Nearest**

## Part 2 · The Tilemap

### 2A · Insert the Walls tilemap

| Walls (Tilemap) | Value |
| --- | --- |
| Image | maze-tiles.png |
| Tile width | 16 |
| Tile height | 16 |

1. Double-click the layout. In **Create new object type**, click **Tilemap** (under **General**, or type **Tilemap** in the Search box). Type **Walls** in **Name**, click **Insert**, then click the layout. The image editor opens.
2. Click **Load an image from a file** (the folder icon) and choose **maze-tiles.png**. The brick and bush tiles show side by side. Close the editor.
3. With **Walls** selected, find **Tile width** and **Tile height** in the Properties Bar and type **16** in each.

### 2B · Place it and make it solid

| Walls | Value |
| --- | --- |
| Position | 0, 0 |
| Size | 640, 352 |
| Behavior | Solid |

Quick notes: 640 ÷ 16 = 40 tiles across, 352 ÷ 16 = 22 tiles down. Only tiles you paint are solid; empty squares let the rover through.

1. Type **Position 0, 0** and **Size 640, 352**. The tilemap's outline fills the layout (the bottom 8 pixels stay floor).
2. Click the blue **Behaviors** link → **Add new behavior** → **Solid** (in the **Attributes** group) → **Add**. Close the window. **Walls behaviors** lists **Solid**.

- [ ] Object types lists **Walls** (a Tilemap) with Tile width and height 16
- [ ] Walls has Position 0, 0, Size 640, 352 and the Solid behaviour

## Part 3 · Paint the maze

@figure maze-plan.png The maze plan. Column numbers along the top (every 5th), row numbers down the side, counting from 0.

Click **Walls** on the layout so the **Tilemap Bar** shows your two tiles: **tile 0** (brick) and **tile 1** (bush). The Tilemap Bar's tools include a **pencil** (one tile at a time), a **rectangle** (drag to fill a block), and an **eraser**. Hold the mouse over a tool to see its name.

### 3A · Bush border

| Tile | Rectangle from (column, row) | to (column, row) |
| --- | --- | --- |
| bush | 0, 0 | 39, 0 |
| bush | 0, 21 | 39, 21 |
| bush | 0, 1 | 0, 20 |
| bush | 39, 1 | 39, 20 |

1. In the Tilemap Bar, click the **bush** tile, then the **rectangle** tool.
2. On the layout, drag from the top-left tile to the top-right tile (row 0, columns 0 to 39). A row of bushes appears along the top.
3. Do the same along the bottom (row 21), down the left side (column 0) and down the right side (column 39). A green border surrounds the floor.

> **Where am I?** Each tile is 16 pixels, so tile column 10 starts at X 160. Construct's status bar (bottom of the window) shows the mouse position in pixels: divide by 16 to get the tile.

### 3B · Brick walls

| Tile | Column | Rows |
| --- | --- | --- |
| brick | 5 | 1 to 15 (from the top) |
| brick | 10 | 6 to 20 (from the bottom) |
| brick | 15 | 1 to 15 |
| brick | 20 | 6 to 20 |
| brick | 25 | 1 to 15 |
| brick | 30 | 6 to 20 |
| brick | 35 | 1 to 15 |

Quick notes: walls alternate, one hanging from the top border, the next standing on the bottom border, so the path zig-zags. The corridors are 4 tiles wide (the last one, by the coin, is 3), and every gap at a wall's end is 5 tiles.

1. In the Tilemap Bar, click the **brick** tile. Keep the **rectangle** tool.
2. Drag down **column 5** from row 1 to row 15. A brick wall hangs from the top border.
3. Drag **column 10** from row 6 to row 20. A wall stands on the bottom border.
4. Do the same for columns **15** (rows 1–15), **20** (rows 6–20), **25** (rows 1–15), **30** (rows 6–20) and **35** (rows 1–15). Seven walls zig-zag across.
5. Painted the wrong square? Choose the **eraser** in the Tilemap Bar and click it. It turns back to floor.

- [ ] A bush border runs all round the edge
- [ ] Seven brick walls match the maze plan, alternating top and bottom
- [ ] No gap anywhere is narrower than 3 tiles

## Part 4 · The rover

| Rover | Value |
| --- | --- |
| Picture | rover.png (Load an image from a file) |
| Position | 40, 40 |
| Size | 16, 16 |
| 8 Direction → Max speed | 100 |
| 8 Direction → Directions | 4 directions |
| 8 Direction → Set angle | 90-degree intervals |

Quick notes: 40, 40 is the middle of tile (2, 2). Set angle turns the rover to face the way it drives, so the headlight leads.

1. Double-click an empty floor spot → **Sprite** ![Sprite object: a blue space invader](../../assets/construct3/icon-sprite.png) → Name **Rover** → **Insert** → click the layout. In the Animations Editor, click **Load an image from a file** (folder icon) → **rover.png**. Close the editor.
2. Type **Position 40, 40** and **Size 16, 16**. The rover sits in the top-left corridor.
3. **Behaviors** → **Add new behavior** → **8 Direction** ![8 Direction icon](../../assets/construct3/icon-8-direction.png) (Movements group) → **Add**. Close the window.
4. In the Properties Bar under **8 Direction** ![8 Direction icon](../../assets/construct3/icon-8-direction.png), type **100** in **Max speed**, set **Directions** to **4 directions**, and **Set angle** to **90-degree intervals**.
5. **Preview** ![Preview button](../../assets/construct3/icon-preview.png). Drive with the arrow keys. The rover turns to face each way it drives, stops at the bricks and bushes, and can't go diagonally.

- [ ] Rover behaviors lists **8 Direction** ![8 Direction icon](../../assets/construct3/icon-8-direction.png) with Max speed 100 and 4 directions
- [ ] In Preview the rover drives with the arrow keys, faces the way it moves and can't go through walls

## Part 5 · The goal

### 5A · The coin and the message

| Object | Position X, Y | Size W × H | Other |
| --- | --- | --- | --- |
| Coin (Sprite, From Sheet) | 600, 296 | 16, 16 | Columns 4 · 16 × 16 · delete frame 0 · Speed 8 · Loop |
| WinText (Text) | 200, 150 | 240, 60 | Text empty · font size 24 · Horizontal alignment Center |

1. Insert a **Sprite** ![Sprite object: a blue space invader](../../assets/construct3/icon-sprite.png) named **Coin** and import **coin.png** with **Import Frames → From Sheet**, Columns **4**, 16 × 16, as in [Lesson 5, step 2A](../collect-coins/#part2). Delete the empty frame 0, then **Animation 1**: Speed **8**, Loop on. Close the editor.
2. Type **Position 600, 296** and **Size 16, 16**. The coin spins in the bottom-right corridor, at tile (37, 18).
3. Insert a **Text** named **WinText**. Type **Position 200, 150**, **Size 240, 60**, delete any words in **Text** so it's empty, font size **24**, and **Horizontal alignment Center**.

### 5B · The win event

| Condition | Actions, in order |
| --- | --- |
| Rover → **On collision with another object** → Coin | Coin → **Destroy** |
| | WinText → **Set text** → `"You escaped!"` |

1. Click the **Event sheet 1** ![Event sheet icon](../../assets/construct3/icon-event-sheet.png) tab. **Add event** → **Rover** → **On collision with another object** → **Coin** → **Done**.
2. **Add action** → **Coin** → **Destroy**.
3. **Add action** → **WinText** → **Set text** → `"You escaped!"` → **Done**.
4. **Preview** ![Preview button](../../assets/construct3/icon-preview.png). Drive the zig-zag to the coin. It vanishes and **You escaped!** appears in the middle.

- [ ] Event sheet 1 has **Rover On collision with Coin** with 2 actions
- [ ] In Preview, reaching the coin shows **You escaped!**

## Part 6 · Save your game

1. **Menu** ![Menu button](../../assets/construct3/icon-menu-button.png) **→ Project → Save as** and name it, for example `Maze yourname`.
   - **Logged in:** **Cloud save**. After that, **Save** ![Save button: a disk](../../assets/construct3/icon-save.png) (Ctrl+S) saves to the same place.
   - **Guest:** **Download a copy** before you close the tab.
2. **To hand in:** **Menu** ![Menu button](../../assets/construct3/icon-menu-button.png) **→ Project → Save as → Download a copy**, upload the .c3p to [Google Classroom](https://classroom.google.com/).

- [ ] The game is saved as Maze
- [ ] The .c3p file is uploaded to Google Classroom

## Extra · Finished early?

Optional. A secret shortcut.

1. Click **Walls**, choose the **eraser** in the Tilemap Bar, and erase **column 15** at **rows 9 and 10**. A 2-tile gap opens in the middle of that wall.
2. Preview. The rover drives through the 2-tile gap easily. (A 1-tile gap is exactly as wide as the rover, so it would have to be lined up to the pixel; 2 tiles is the narrowest gap that's easy to drive through.)

## Troubleshooting

| Problem | Fix |
| --- | --- |
| The tiles show as one big picture | **Tile width** and **Tile height** aren't 16 (2A). |
| The Tilemap Bar isn't there | Click **Walls** on the layout, or open **Menu** ![Menu button](../../assets/construct3/icon-menu-button.png) **→ View → Tilemap Bar**. |
| The rover drives through walls | **Walls** is missing **Solid** (2B). |
| The rover gets stuck at a gap | The gap is narrower than 2 tiles. Erase more tiles around it (Part 3). |
| The pixels look blurry | Set the project's **Sampling** to **Nearest** (1B). |
| The rover moves diagonally | Set **Directions** to **4 directions** (Part 4). |
| The rover drives backwards | rover.png faces left. Flip it in Piskel (Transform → Flip horizontally, [Piskel Lesson 2, 3B](../../piskel/lesson-02-side-view-runner/#part3)), export again and reload it with the folder icon (Part 4 step 1). |
| The coin shows as 4 coins | Use **From Sheet** with Columns 4, not Load an image (5A). |
