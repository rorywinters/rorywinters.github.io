---
title: A Ghost That Finds You
program: Construct 3
foldintro: yes
demolink: ../demos/maze/
blurb: Add a ghost to your maze that works out its own way around the walls to chase the rover, using the Pathfinding behaviour and a System event that repeats every second. One to two class periods.
---
A chaser that moves in a straight line gets stuck on the first wall. The **Pathfinding** ![Pathfinding behaviour: a winding path to an X](../../assets/construct3/icon-pathfinding.png) behaviour works out a route around the walls instead. You add a ghost, tell it once a second to **find a path** to the rover, and when the path is ready, to **move along** it. If it catches you, the maze starts over. These steps are for Construct 3 in the browser ([editor.construct.net](https://editor.construct.net/)).

@figure ../../piskel/lesson-08-ghost/img/ghost.gif The ghost you bring in. In the game it floats after the rover.

**Maze series:** [14 Tile Maze](../tilemap-maze/) · 15 Ghost (this lesson) · [16 Tap to Move](../tap-to-move/)

### About this lesson

- **Learning objective:** We are learning to make an enemy that finds its own way to the player around obstacles.
- **Prior knowledge:** [Construct 3 Lesson 14: A Maze Made of Tiles](../tilemap-maze/) (your Maze project: the Solid tilemap and the rover). From [Lesson 6](../slime-enemy/#part4): **Restart layout**.
- **File you need:** your Maze project from Lesson 14, and **ghost.png** from [Piskel Lesson 8: Ghost](../../piskel/lesson-08-ghost/) (2 frames, 32 × 16).
- **Time:** one to two class periods. Parts 1–3 in the first, Parts 4–6 in the second if needed.

### Success criteria

- I can open my saved maze.
- I can bring in the ghost and place it in the maze.
- I can give the ghost the Pathfinding behaviour with a 16-pixel grid.
- I can make the ghost find a path to the rover every second and follow it.
- I can restart the maze when the ghost catches the rover.
- I can save my game as a new file and hand it in.

### Key vocabulary

| Word | Meaning |
| --- | --- |
| **Pathfinding** ![Pathfinding behaviour: a winding path to an X](../../assets/construct3/icon-pathfinding.png) | A behaviour that works out a route around obstacles to a spot, then moves along it. |
| **Obstacles** | What the path must go around. Here, every object with **Solid**: the Walls tilemap. |
| **Cell size** | Pathfinding cuts the layout into squares this big to plan the route. 16 matches the tiles. |
| **Find path** | An action that asks for a route to a spot. The answer comes a moment later. |
| **On path found** ![Trigger: green arrow](../../assets/construct3/icon-trigger.png) | A trigger that runs when the route is ready. |
| **Move along path** | An action that starts the object moving along the route it found. |
| **Every X seconds** | A System condition that is true once every so many seconds, like a timer that repeats. |

### Asset library

| Picture | File | What it is | From |
| --- | --- | --- | --- |
| ![Ghost](../../piskel/lesson-08-ghost/img/ghost.png) | [ghost.png](../../piskel/lesson-08-ghost/img/ghost.png) | Ghost, 2 frames (32 × 16) | [Piskel Lesson 8: Ghost](../../piskel/lesson-08-ghost/) |

### Colour key

| Colour | Meaning |
| --- | --- |
| Green | Safe to change. Only changes how it looks. |
| Amber | Changes how the game plays. Use the value given first, then try your own. |
| Red | Uses part of the free-edition event limit, or breaks the game if it's wrong. |

The ghost's **Max speed** and the **every 1 second** (Parts 3 and 4) are amber. **Cell size 16** (Part 3) is red: a bigger cell can block the 4-tile corridors. This lesson adds **3 events** (4 in all).

### Where things are

Same places as in [Lesson 14](../tilemap-maze/): **Layout 1** ![Layout icon: a green window](../../assets/construct3/icon-layout.png) and **Event sheet 1** ![Event sheet icon](../../assets/construct3/icon-event-sheet.png) tabs along the top of the middle area, **Properties Bar** on the left, **Project Bar** top-right, **Behaviors** link in the Properties Bar, **Preview** ![Preview button](../../assets/construct3/icon-preview.png) on the main toolbar.

![Where the panels are | Where the panels are in Construct 3: Properties Bar on the left, main toolbar and the Layout 1 and Event sheet 1 tabs along the top, the Layout in the middle, the Asset Browser along the bottom, the Project Bar top right and the Layers Bar bottom right](../../assets/construct3/shots/panel-locations.png)

```brief
Part 1 · Open your maze
1 · Open | Menu → Project → Open | Your Lesson 14 Maze
Part 2 · The ghost
2 · Ghost sprite | From Sheet: Columns 2 · 16 × 16 · delete frame 0 · Speed 4 · Loop | Position 600, 40 · Size 16 × 16
Part 3 · Pathfinding
3 · Behaviour | Ghost → Add Pathfinding (Movements) | Max speed 60 · Cell size 16 · Rotate object No · Obstacles Solids
Part 4 · Chase the rover
4A · Ask | System Every 1 seconds | Ghost Find path to Rover.X, Rover.Y
4B · Go | Ghost On path found | Ghost Move along path
Part 5 · Caught!
5 · Event | Rover On collision with Ghost | System Restart layout
Part 6 · Save as a new game
6 · Save as | Menu → Project → Save as | Download a copy → Google Classroom
Extra · Finished early? (optional)
Faster ghost | Max speed 80 · Every 0.5 seconds
```

## Part 1 · Open your maze

1. Go to [editor.construct.net](https://editor.construct.net/) (log in first if you used a cloud save).
2. **Menu** ![Menu button](../../assets/construct3/icon-menu-button.png) **→ Project → Open**, pick your Maze from Lesson 14.
3. **Preview** ![Preview button](../../assets/construct3/icon-preview.png): the rover drives the zig-zag to the coin. Close the preview tab.

- [ ] Your Maze project is open
- [ ] Preview works

## Part 2 · The ghost

| Ghost | Value |
| --- | --- |
| Import Frames → From Sheet | ghost.png · Columns 2 · Rows 1 · 16 × 16 |
| Animation 1 | delete empty frame 0 · Speed 4 · Loop on |
| Position | 600, 40 |
| Size | 16, 16 |

Quick notes: 600, 40 is tile (37, 2), the top-right corridor, as far from the rover as the maze allows.

1. Double-click an empty floor spot → **Sprite** ![Sprite object: a blue space invader](../../assets/construct3/icon-sprite.png) → Name **Ghost** → **Insert** → click the layout.
2. In the Animations Editor, right-click the **Animation 1 Frames** panel → **Import Frames** ![Import Frames: an arrow into a box](../../assets/construct3/icon-import-frames.png) → **From Sheet** → **ghost.png**. Columns **2**, Rows 1, 16 × 16 → **Add all frames** ![Add all frames button](../../assets/construct3/icon-add-all-frames.png) → **Import frames**.
3. Right-click the empty **frame 0** → **Delete**. Click **Animation 1**: Speed **4**, tick **Loop**. Close the editor.
4. Type **Position 600, 40** and **Size 16, 16**. The ghost floats in the top-right corridor.

- [ ] Object types lists **Ghost**
- [ ] The ghost floats in the top-right corridor in Preview

## Part 3 · Pathfinding

| Ghost → Pathfinding | Value |
| --- | --- |
| Max speed | 60 |
| Cell size | 16 |
| Rotate object | No |
| Obstacles | Solids |

Leave the other Pathfinding settings as they are.

Quick notes: 60 is a bit slower than the rover's 100, so you can escape. Rotate object No keeps the ghost upright, because it faces you.

1. Click the **ghost**. **Behaviors** → **Add new behavior** → **Pathfinding** ![Pathfinding behaviour: a winding path to an X](../../assets/construct3/icon-pathfinding.png) (Movements group, or search **Path**) → **Add**. Close the window.
2. In the Properties Bar under **Pathfinding** ![Pathfinding behaviour: a winding path to an X](../../assets/construct3/icon-pathfinding.png), type **60** in **Max speed** and **16** in **Cell size**. Set **Rotate object** to **No**, and check **Obstacles** reads **Solids**.
3. **Preview** ![Preview button](../../assets/construct3/icon-preview.png). The ghost floats in place. It doesn't move until an event tells it where to go.

- [ ] Ghost behaviors lists **Pathfinding** ![Pathfinding behaviour: a winding path to an X](../../assets/construct3/icon-pathfinding.png)
- [ ] Max speed 60, Cell size 16, Rotate object No, Obstacles Solids

## Part 4 · Chase the rover

Pathfinding works in two steps: **ask** for a route, then **go** when it's ready. The rover keeps moving, so the ghost asks again every second.

### 4A · Ask every second

| Condition | Action |
| --- | --- |
| System → **Every X seconds** → **1** | Ghost → **Find path** → X `Rover.X`, Y `Rover.Y` |

1. Click the **Event sheet 1** ![Event sheet icon](../../assets/construct3/icon-event-sheet.png) tab. **Add event** → **System** ![System icon: a blue gear](../../assets/construct3/icon-system.png) → **Every X seconds** (in the **Time** group). Type **1** in **Interval (seconds)** and click **Done**. The event reads **Every 1.0 seconds**.
2. **Add action** → **Ghost** → **Find path** (Pathfinding group). Type `Rover.X` in **X** and `Rover.Y` in **Y**. Click **Done**.

### 4B · Go when the route is ready

| Condition | Action |
| --- | --- |
| Ghost → **On path found** ![Trigger: green arrow](../../assets/construct3/icon-trigger.png) | Ghost → **Move along path** |

1. **Add event** → **Ghost** → **On path found** ![Trigger: green arrow](../../assets/construct3/icon-trigger.png) (Pathfinding group, green trigger arrow).
2. **Add action** → **Ghost** → **Move along path**.
3. **Preview** ![Preview button](../../assets/construct3/icon-preview.png). After about a second the ghost sets off, goes round the ends of the brick walls, and follows the rover wherever it drives.

> **What changed:** **Find path** only plans the route; nothing moves until **On path found** ![Trigger: green arrow](../../assets/construct3/icon-trigger.png) runs **Move along path**. Every second the ghost plans again from where it is to where the rover is now.

- [ ] **Every 1.0 seconds → Ghost Find path to Rover.X, Rover.Y**
- [ ] **Ghost On path found → Move along path**
- [ ] In Preview the ghost goes round the walls towards the rover

## Part 5 · Caught!

| Condition | Action |
| --- | --- |
| Rover → **On collision with another object** → Ghost | System → **Restart layout** |

1. **Add event** → **Rover** → **On collision with another object** → **Ghost** → **Done**.
2. **Add action** → **System** ![System icon: a blue gear](../../assets/construct3/icon-system.png) → **Restart layout**.
3. **Preview** ![Preview button](../../assets/construct3/icon-preview.png). Let the ghost catch you. The maze starts again with the rover top-left and the ghost top-right. Then try to reach the coin before it catches you.

- [ ] **Rover On collision with Ghost → Restart layout**
- [ ] In Preview, getting caught restarts the maze

## Part 6 · Save as a new game

1. **Menu** ![Menu button](../../assets/construct3/icon-menu-button.png) **→ Project → Save as**, new name (for example `Maze ghost yourname`): **Cloud save** if logged in, **Download a copy** as a guest.
2. **To hand in:** **Menu** ![Menu button](../../assets/construct3/icon-menu-button.png) **→ Project → Save as → Download a copy**, upload the .c3p to [Google Classroom](https://classroom.google.com/).

- [ ] The game is saved with a new name
- [ ] The .c3p file is uploaded to Google Classroom

## Extra · Finished early?

Optional. A smarter, faster ghost.

1. Click the ghost and change Pathfinding **Max speed** to **80**.
2. On Event sheet 1, double-click **Every 1.0 seconds** and change it to **0.5**. The ghost updates its route twice a second, so it cuts corners after you sooner. Can you still escape?

## Troubleshooting

| Problem | Fix |
| --- | --- |
| The ghost never moves | The **On path found → Move along path** event is missing (4B), or **Find path** is on the wrong object. |
| The ghost moves once, then stops | **Every X seconds** is missing; the Find path ran only at the start (4A). |
| The ghost goes through walls | **Obstacles** isn't **Solids**, or Walls lost its **Solid** behaviour (Part 3, Lesson 14 step 2B). |
| The ghost won't go down a corridor | **Cell size** is bigger than 16 (Part 3). |
| The ghost spins or lies on its side | Set **Rotate object** to **No** (Part 3). |
| Getting caught does nothing | The event starts with Ghost instead of Rover, or names the wrong object (Part 5). |
| Construct says Rover.X is wrong | The rover's object name isn't exactly **Rover**. Use the name shown under Object types. |
