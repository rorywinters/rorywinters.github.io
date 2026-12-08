---
title: Unity Basics 2: GameObjects and Transform
program: Unity
foldintro: yes
blurb: Build a table from cubes on a floor plane, using the Move, Rotate and Scale tools and by typing Position, Rotation and Scale in the Inspector, then group it under one parent GameObject. About 30 minutes.
---
You build a simple table from five cubes on a floor, by typing exact sizes and positions, then group it so it moves as one piece. These steps are for Unity 6 (6000.0.30f1).

**Unity Basics:** [1 The editor tour](../u-01-editor-tour/) · 2 GameObjects and Transform (this lesson) · [3 Materials and colour](../u-03-materials/) · [4 Physics and prefabs](../u-04-physics-prefabs/)

### About this lesson

- **Learning objective:** We are learning to place, size and group GameObjects with the Transform.
- **Prior knowledge:** [Unity Basics 1: The Editor Tour](../u-01-editor-tour/) (the six windows, moving around the Scene view)
- **File you need:** your MyFirstUnity project
- **Time:** about 30 minutes

### Success criteria

- I can add 3D objects and rename them.
- I can move, rotate and scale them with the tools and by typing in the Transform.
- I can build a table from five cubes, sized and placed exactly.
- I can group the table under a parent and move it as one piece.

### Key vocabulary

| Word | Meaning |
| --- | --- |
| **Transform** | Every GameObject's Position, Rotation and Scale, at the top of the Inspector. |
| **Position** | Where it is, in metres. Y is up. |
| **Scale** | How big it is compared to normal. A cube is 1 m, so Scale 2 makes it 2 m. |
| **Parent / child** | A child GameObject is dragged onto a parent. When the parent moves, its children move with it. |
| **Empty** | A GameObject with only a Transform, often used as a parent to group things. |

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
| **GameObject** menu (3D Object, Create Empty) | Menu bar along the top |
| **Tools** overlay: View (Q), Move (W), Rotate (E), Scale (R) | Top-left corner inside the Scene view |
| **Transform** | Top of the Inspector (right side) |
| **Hierarchy** ![Hierarchy tab: a list and the word Hierarchy](../../assets/unity/icon-tab-hierarchy.png), **Scene** ![Scene tab: a # grid and the word Scene](../../assets/unity/icon-tab-scene.png), **Play** ![Play button: a white triangle](../../assets/unity/icon-play.png) | Same places as in [Lesson 1](../u-01-editor-tour/) |

```brief
Part 1 · Floor and first cube
1 · Floor | GameObject → 3D Object → Plane · Floor | Position 0 · 0 · 0 · Scale 2 · 1 · 2
Part 2 · The tools
2 · Tools | W move · E rotate · R scale | Drag a handle · Ctrl+Z
Part 3 · Build the table
3A · Top | Cube TableTop · Position 0 · 1 · 0 | Scale 2 · 0.1 · 1
3B · Legs | 4 cubes · Scale 0.1 · 1 · 0.1 | x ±0.9 · y 0.5 · z ±0.4
Part 4 · Group it
4 · Group | Create Empty → Table at 0 · 0 · 0 | Drag top + legs onto Table · move Table · Ctrl+S
Extra · Finished early? (optional)
Chair | 4 legs 0.08 · 0.5 · 0.08 · seat 0.5 · 0.06 · 0.5 | Back 0.5 · 0.6 · 0.06
```

## Part 1 · Floor and first cube

| Floor → Transform | X | Y | Z |
| --- | --- | --- | --- |
| **Position** | 0 | 0 | 0 |
| **Rotation** | 0 | 0 | 0 |
| **Scale** | `2` | 1 | `2` |

1. Open **MyFirstUnity**. Choose **GameObject → 3D Object → Plane**. A flat white square appears, called **Plane** in the Hierarchy.
2. Right-click **Plane** in the Hierarchy, choose **Rename**, type `Floor` and press **Enter**.
3. In the Inspector's **Transform**, check Position is **0, 0, 0** and set **Scale** to `2`, `1`, `2`. The floor gets bigger. (A Plane is 10 m across at Scale 1, so now it's 20 m.)

- [ ] A large white **Floor** in the middle of the scene

## Part 2 · The tools

| Tool | Key | Handles |
| --- | --- | --- |
| **Move** | W | Red, green and blue arrows (X, Y, Z) |
| **Rotate** | E | Red, green and blue rings |
| **Scale** | R | Arrows with cubes on the ends; the grey middle cube scales evenly |

1. Choose **GameObject → 3D Object → Cube**. A 1 m cube appears, half in the floor.
2. Press **W** and drag the **green** arrow up. Watch **Position Y** change in the Inspector.
3. Press **E** and drag a ring to turn it. Press **R** and drag a handle to stretch it.
4. Press **Ctrl+Z** until the cube is back to normal, or delete it (**Delete** key).

- [ ] You can move, rotate and scale a cube, and see the Transform numbers change

## Part 3 · Build the table

### 3A · The top

| TableTop → Transform | X | Y | Z |
| --- | --- | --- | --- |
| **Position** | 0 | `1` | 0 |
| **Scale** | `2` | `0.1` | `1` |

1. Add a **Cube** and rename it `TableTop`. Type the Position and Scale from the table. A flat slab floats 1 m up.

### 3B · The legs

| Leg → Transform | Position X | Position Y | Position Z | Scale |
| --- | --- | --- | --- | --- |
| **Leg1** | `0.9` | `0.5` | `0.4` | `0.1`, `1`, `0.1` |
| **Leg2** | `-0.9` | `0.5` | `0.4` | same |
| **Leg3** | `0.9` | `0.5` | `-0.4` | same |
| **Leg4** | `-0.9` | `0.5` | `-0.4` | same |

1. Add a **Cube**, rename it `Leg1`, and type its values. A thin post stands under one corner.
2. Click **Leg1** and press **Ctrl+D** to duplicate it. Rename the copy `Leg2` and change its Position X to `-0.9`.
3. Make **Leg3** and **Leg4** the same way. All four corners now have a leg.

> A leg 1 m tall at **Position Y 0.5** reaches from the floor (0) to the bottom of the top (1). Position is the **middle** of a cube.

- [ ] A table with four legs standing on the floor, with no gaps

## Part 4 · Group it

1. Choose **GameObject → Create Empty**. Rename it `Table`. In its Transform, click the **⋮** menu and choose **Reset**, so it's at 0, 0, 0.
2. In the Hierarchy, drag **TableTop** onto **Table**. It moves in under Table, indented. Do the same with all four legs.
3. Click **Table** and press **W**. Drag it: the whole table moves together. Press **Ctrl+Z**.
4. Save (**Ctrl+S**).

- [ ] **Table** has TableTop and four legs indented under it in the Hierarchy
- [ ] Moving Table moves the whole table

## Extra · Finished early?

Optional. Build a chair beside the table in the same way.

| Chair part | Scale | Position Y |
| --- | --- | --- |
| 4 legs | `0.08`, `0.5`, `0.08` | `0.25` |
| Seat | `0.5`, `0.06`, `0.5` | `0.53` |
| Back | `0.5`, `0.6`, `0.06` | `0.86` (at the back edge) |

## Troubleshooting

| Problem | Fix |
| --- | --- |
| The legs poke through the top | Legs need Position Y `0.5` and Scale Y `1`. |
| The table floats or sinks | TableTop Position Y must be `1`. |
| Children jump when I drag them under Table | Table wasn't at 0, 0, 0. Reset its Transform first. |
| Scale changed the whole table, not one leg | You had **Table** selected. Click the leg itself. |
| My work vanished after I pressed Play | You built during Play mode. Stop Play mode before building. |
