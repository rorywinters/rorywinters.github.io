---
title: Blueprint Basics 2: A Spinning Cube
program: Unreal Engine
foldintro: yes
blurb: Make your own Blueprint Class: an Actor with a cube inside it that spins all by itself, using Event Tick and Add Actor Local Rotation. Place it in the level and walk up to it. About 20 minutes.
---
You make your own **Blueprint Class** ![Blueprint Class icon: white boxes joined by lines, blue underline](../../assets/unreal/icon-add-blueprint-class.png), a cube that spins on the spot. You can drop it into the level as many times as you like. These steps are for Unreal Engine 5.8.

**Blueprint Basics:** [1 Hello, World](../bp-1-hello-world/) · 2 Spinning cube (this lesson) · [3 Spin speed variable](../bp-3-spin-speed-variable/) · [4 Press a key](../bp-4-press-a-key/) · [5 Collect the coins](../bp-5-collect-coins/)

### About this lesson

- **Learning objective:** We are learning to make our own Blueprint object and give it code that runs every frame.
- **Prior knowledge:** [Blueprint Basics 1: Hello, World](../bp-1-hello-world/) (the Event Graph, dragging from a white arrow to add a node, Compile and Save)
- **File you need:** your Third Person project
- **Time:** about 20 minutes

### Success criteria

- I can make a Blueprint Class from the Actor parent class.
- I can add a cube component to my Blueprint.
- I can use Event Tick to make my Blueprint spin.
- I can place my Blueprint in the level and watch it spin when I Play.

### Key vocabulary

| Word | Meaning |
| --- | --- |
| **Actor** ![Actor icon: a grey ball on a stand](../../assets/unreal/icon-place-actor.png) | Anything that can be placed in a level: a cube, a light, a character. |
| **Blueprint Class** ![Blueprint Class icon: white boxes joined by lines, blue underline](../../assets/unreal/icon-add-blueprint-class.png) | Your own type of Actor, saved in the Content Drawer. You can place it in the level many times. |
| **Component** | A part inside a Blueprint Class, like a cube, a light or a camera. |
| **Event Tick** | A red event node that fires every frame, many times a second, for as long as the game runs. |
| **Rotation** | How far something is turned, in degrees, around X (Roll), Y (Pitch) and Z (Yaw). |
| **Yaw** | Turning around the up-and-down Z axis, like a spinning top. |

### Colour key

| Colour | Meaning |
| --- | --- |
| Green | Safe to change. No real effect on speed. |
| Amber | Raises the load a little. Fine at the values given. |
| Red | Use with caution. Big effect on speed or memory. |

This lesson has no amber or red settings. **Event Tick** runs every frame, but one small node like this has no real effect on speed.

### Where things are

| Thing | Where on the screen |
| --- | --- |
| **Content Drawer** ![Content Drawer button: a folder with a magnifying glass and the words Content Drawer](../../assets/unreal/icon-content-drawer.png) | Bottom-left corner button (Shortcut: Ctrl+Space). It opens the list of your project's files along the bottom. |
| **Components** ![Components panel tab: a C shape](../../assets/unreal/icon-bp-components-tab.png) panel (in a Blueprint) | Top-left of the Blueprint window, with **+ Add** ![+ Add (Components) button: a green plus](../../assets/unreal/icon-bp-components-add.png) at its top |
| **Viewport** and **Event Graph** ![Event Graph tab: white boxes joined by a line](../../assets/unreal/icon-bp-event-graph.png) tabs (in a Blueprint) | Along the top of the middle area of the Blueprint window |
| **Details** ![Details tab icon: a pencil on a page](../../assets/unreal/icon-details-tab.png) panel | Right side of the window (in the level and in a Blueprint) |
| **Compile** ![Compile button: a small grid with a coloured circle (yellow ? = needs compiling, green tick = done)](../../assets/unreal/icon-bp-compile.png) and **Save** | Blueprint window toolbar, top-left |
| **Play** ![Play button: a green triangle](../../assets/unreal/icon-pie-play.png) (green ▶) | Main toolbar, middle |

If a panel goes missing, open it again from the **Window** menu.

```brief
Part 1 · Make the Blueprint Class
1 · New Blueprint | Content Drawer → + Add → Blueprint Class | Parent: Actor · name BP_Spinner · double-click
Part 2 · Add a cube
2 · Cube | Components → + Add → Cube | Viewport tab: cube shows
Part 3 · Make it spin
3 · Spin | Event Graph · drag from Event Tick ▷ | Add Actor Local Rotation · Z 2.0 · Compile · Save
Part 4 · Place it and Play
4 · Place | Drag BP_Spinner into the level · Location Z 100 | Play ▶ · walk up to it · Save All
Extra · Finished early? (optional)
Tumble | Delta Rotation X 1.0 · Z 2.0 | Spins and rolls
```

@figure img/graph-spin.svg The finished Event Graph: every frame, Event Tick turns the actor 2° more around Z (Yaw).

## Part 1 · Make the Blueprint Class

| Pick Parent Class | Value |
| --- | --- |
| **Common Classes** | **Actor** ![Actor icon: a grey ball on a stand](../../assets/unreal/icon-place-actor.png) |
| **Name** | `BP_Spinner` |

1. Open your Third Person project. Click **Content Drawer** ![Content Drawer button: a folder with a magnifying glass and the words Content Drawer](../../assets/unreal/icon-content-drawer.png) (bottom-left corner). Your project's folders open along the bottom.
@figure ../../assets/unreal/content-drawer-add-menu.png + Add menu | The Content Drawer's **+ Add** ![+ Add button: a green plus sign](../../assets/unreal/icon-cd-add.png) menu. **Blueprint Class** ![Blueprint Class icon: white boxes joined by lines, blue underline](../../assets/unreal/icon-add-blueprint-class.png) (blue underline) is in the **Create** group, second from the top.

2. Click **+ Add** ![+ Add button: a green plus sign](../../assets/unreal/icon-cd-add.png) (top-left of the Content Drawer) and choose **Blueprint Class** ![Blueprint Class icon: white boxes joined by lines, blue underline](../../assets/unreal/icon-add-blueprint-class.png). The **Pick Parent Class** window opens.
3. Under **Common Classes**, click **Actor** ![Actor icon: a grey ball on a stand](../../assets/unreal/icon-place-actor.png). The window closes and a new Blueprint appears in the Content Drawer with its name ready to type.
4. Type `BP_Spinner` and press **Enter**. People start Blueprint names with **BP_** so they're easy to spot.
5. Double-click **BP_Spinner**. The Blueprint window opens in a new tab.

> **Pick the right one:** **Actor** ![Actor icon: a grey ball on a stand](../../assets/unreal/icon-place-actor.png), not **Pawn** or **Character**. A Pawn or Character is something a player controls. Your spinner just sits in the level and spins.

- [ ] **BP_Spinner** is in the Content Drawer
- [ ] The BP_Spinner Blueprint window is open

## Part 2 · Add a cube

| Cube (Details) → Transform | X | Y | Z |
| --- | --- | --- | --- |
| **Location** | 0.0 | 0.0 | 0.0 |
| **Rotation** | 0.0° (Roll) | 0.0° (Pitch) | 0.0° (Yaw) |
| **Scale** | 1.0 | 1.0 | 1.0 |

All of these are the defaults. Leave them.

1. Click the **Viewport** ![Viewport tab: four squares](../../assets/unreal/icon-bp-viewport-tab.png) tab (top of the middle area). You see an empty space with a small white ball. That ball is the Blueprint's starting point, called **DefaultSceneRoot**.
2. In the **Components** ![Components panel tab: a C shape](../../assets/unreal/icon-bp-components-tab.png) panel (top-left), click **+ Add** ![+ Add (Components) button: a green plus](../../assets/unreal/icon-bp-components-add.png). Type `cube`.
3. Click **Cube**. A grey cube appears in the Viewport, and **Cube** shows in the Components list under **DefaultSceneRoot**.
4. Click **Compile** ![Compile button: a small grid with a coloured circle (yellow ? = needs compiling, green tick = done)](../../assets/unreal/icon-bp-compile.png), then **Save**.

> **Pick the right one:** the plain **Cube** shape, not **Cube Grid Tool** or anything with **Cubemap** in its name.

- [ ] A grey cube shows in the Blueprint's Viewport tab
- [ ] **Cube** is listed in the Components panel

## Part 3 · Make it spin

@figure img/graph-spin.svg Event Tick wired to Add Actor Local Rotation, with Z set to 2.0.

| Add Actor Local Rotation | X | Y | Z |
| --- | --- | --- | --- |
| **Delta Rotation** | 0.0 (Roll) | 0.0 (Pitch) | **2.0** (Yaw) |

Leave **Target** as **self**, and leave **Sweep** and **Teleport** unticked.

1. Click the **Event Graph** ![Event Graph tab: white boxes joined by a line](../../assets/unreal/icon-bp-event-graph.png) tab (top of the middle area). You see three faded red nodes: **Event BeginPlay**, **Event ActorBeginOverlap** and **Event Tick**.
2. Drag from the white arrow on the right of **Event Tick**, and let go on an empty spot to the right. Type `add actor local rotation`.
3. Click **Add Actor Local Rotation**. A blue node appears, wired to Event Tick. Event Tick is no longer faded.
4. On the new node, find **Delta Rotation**. It has three boxes, **X**, **Y** and **Z**. Click the **Z** box, type `2.0` and press **Enter**.
5. Click **Compile** ![Compile button: a small grid with a coloured circle (yellow ? = needs compiling, green tick = done)](../../assets/unreal/icon-bp-compile.png) (green tick), then **Save**.

Every frame, the cube turns 2° more around Z. At 60 frames a second, that's 120° every second.

> **Pick the right one:** **Add Actor Local Rotation**. Its node says **Target is Actor** under the name. Avoid **Add Local Rotation** (Target is Scene Component, which turns only one part), **Add Actor World Rotation** and **Set Actor Rotation** (sets one fixed angle, so it won't keep spinning).

- [ ] Event Tick is wired to Add Actor Local Rotation
- [ ] Delta Rotation reads 0.0, 0.0, 2.0
- [ ] Compile shows a green tick

## Part 4 · Place it and Play

| BP_Spinner (in the level) → Transform | X | Y | Z |
| --- | --- | --- | --- |
| **Location** | where you drop it | where you drop it | **100.0** |

1. Click your level's tab at the very top of the window.
2. Drag **BP_Spinner** from the Content Drawer into the viewport, close to where the game character stands. The cube appears in the level and is selected.
@figure ../../assets/unreal/details-panel.png The Details panel for an actor in the level. In **Transform**, each row has three boxes: **X** (red edge), **Y** (green edge) and **Z** (blue edge). Location Z is the blue box on the Location row.

3. In the **Details** ![Details tab icon: a pencil on a page](../../assets/unreal/icon-details-tab.png) panel (right side), set **Location Z** (the blue-edged box on the **Location** row) to `100.0`. The cube sits up off the floor. It doesn't spin yet, because the code only runs when you Play.
4. Click **Play** ![Play button: a green triangle](../../assets/unreal/icon-pie-play.png) (green ▶). Walk up to the cube with **W**, **A**, **S** and **D**. It spins like a top.
5. Press **Esc**. Save everything: **File → Save All** ![Save All icon: a stack of floppy disks](../../assets/unreal/icon-file-save-all.png) (Shortcut: Ctrl+Shift+S).

- [ ] BP_Spinner is in the level, above the floor
- [ ] On Play, the cube spins on the spot

## Extra · Finished early?

Optional. Make it tumble as well as spin.

| Add Actor Local Rotation | X | Y | Z |
| --- | --- | --- | --- |
| **Delta Rotation** | **1.0** (Roll) | 0.0 (Pitch) | 2.0 (Yaw) |

1. Open **BP_Spinner**, click the **Event Graph** ![Event Graph tab: white boxes joined by a line](../../assets/unreal/icon-bp-event-graph.png) tab, and set **Delta Rotation X** to `1.0`.
2. **Compile** ![Compile button: a small grid with a coloured circle (yellow ? = needs compiling, green tick = done)](../../assets/unreal/icon-bp-compile.png), **Save** and **Play** ![Play button: a green triangle](../../assets/unreal/icon-pie-play.png). The cube rolls over while it spins. Set X back to `0.0` before Lesson 3.

## Troubleshooting

| Problem | Fix |
| --- | --- |
| The cube doesn't spin | Check the white wire joins **Event Tick** to the rotation node, then **Compile** ![Compile button: a small grid with a coloured circle (yellow ? = needs compiling, green tick = done)](../../assets/unreal/icon-bp-compile.png) and **Save**. The cube only spins in Play. |
| It spins way too fast | You typed a big number in Z. Use `2.0`. |
| It turns once and stops | You used **Set Actor Rotation**. Delete it and add **Add Actor Local Rotation**. |
| The cube is half in the floor | Select it in the level and raise **Location Z**. |
| My BP_Spinner disappeared | Look in the Content Drawer. If you dragged it into a folder, it's in there. |
| The character bumps into the cube | That's normal. The cube is solid. |
