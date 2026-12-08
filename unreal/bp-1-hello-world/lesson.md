---
title: Blueprint Basics 1: Hello, World
program: Unreal Engine
foldintro: yes
blurb: Your first Blueprint code. Open the Level Blueprint, wire Event BeginPlay to a Print String node, and make "Hello, World!" appear on screen when you press Play. About 15 minutes.
---
You write your first Blueprint code. When you press **Play** ![Play button: a green triangle](../../assets/unreal/icon-pie-play.png), the words **Hello, World!** appear in the top-left corner of the game. These steps are for Unreal Engine 5.8.

**Blueprint Basics:** 1 Hello, World (this lesson) · [2 Spinning cube](../bp-2-spinning-cube/) · [3 Spin speed variable](../bp-3-spin-speed-variable/) · [4 Press a key](../bp-4-press-a-key/) · [5 Collect the coins](../bp-5-collect-coins/)

### About this lesson

- **Learning objective:** We are learning to make something happen in a game by wiring two nodes together in a Blueprint.
- **Prior knowledge:** [Third Person Game Setup and Basic Editor Controls](../third-person-basics/) (your Third Person project, moving the view, pressing Play)
- **File you need:** your Third Person project from that lesson
- **Time:** about 15 minutes

### Success criteria

- I can open the Level Blueprint.
- I can wire Event BeginPlay to a Print String node, then Compile and Save.
- I can press Play, see my message, and change its colour and how long it stays.

### Key vocabulary

| Word | Meaning |
| --- | --- |
| **Blueprint** | Unreal's way of coding with boxes and wires instead of typing code. |
| **Level Blueprint** | The Blueprint that belongs to one level (map). Its code runs whenever that level is played. |
| **Event Graph** ![Event Graph tab: white boxes joined by a line](../../assets/unreal/icon-bp-event-graph.png) | The grid inside a Blueprint where you place and wire nodes. |
| **Node** | One box in the Event Graph. Each node does one job. |
| **Event** | A red node that starts the code when something happens, like the game starting. |
| **Pin** | A connection point on the side of a node. Wires go from pin to pin. |
| **Execution wire** | The white wire. It sets the order: the code runs along it from left to right. |
| **Compile** ![Compile button: a small grid with a coloured circle (yellow ? = needs compiling, green tick = done)](../../assets/unreal/icon-bp-compile.png) | Checks your Blueprint and gets it ready to run. A green tick means it worked. |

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
| **Main toolbar** | Along the top of the window, under the menu bar (**File**, **Edit**, **Window**…) |
| **Blueprints** ![Blueprints button: a small flow chart with a down arrow](../../assets/unreal/icon-lv-blueprints-menu.png) button (a small flow-chart icon) | Main toolbar, left side, just right of the **Selection Mode ▾** drop-down ![Selection Mode icon: a grey box with a mouse pointer](../../assets/unreal/icon-selection-mode.png) and the **Add** button |
| **Play** ![Play button: a green triangle](../../assets/unreal/icon-pie-play.png) (green ▶) | Main toolbar, middle |
| **Editor tabs** | Very top of the window. One tab is your level (its map name), the other is the Level Blueprint once it's open |
| **Event Graph** ![Event Graph tab: white boxes joined by a line](../../assets/unreal/icon-bp-event-graph.png) | The big grid in the middle of the Blueprint window |
| **Compile** ![Compile button: a small grid with a coloured circle (yellow ? = needs compiling, green tick = done)](../../assets/unreal/icon-bp-compile.png) and **Save** | Blueprint window toolbar, top-left |

If a panel goes missing, open it again from the **Window** menu.

```brief
Part 1 · Open the Level Blueprint
1 · Open | Your Third Person project · its level open | Blueprints button → Open Level Blueprint
Part 2 · Wire your first node
2A · Print String | Drag from Event BeginPlay ▷ · type print string | Print String (blue node)
2B · Message | In String: Hello, World! | Compile ✓ · Save
Part 3 · Play it and change it
3A · Play | Level tab · Play ▶ | Hello, World! top-left, 2 s · Esc
3B · Colour and time | ▾ on Print String | Text Color FFD400 · Duration 5.0 · Compile · Save · Play
Extra · Finished early? (optional)
Second message | Print String after the first | My name is … · Duration 5.0
```

@figure img/graph-hello.svg The finished Event Graph for Part 2. The white execution wire runs from Event BeginPlay into Print String.

## Part 1 · Open the Level Blueprint

1. Open your **Third Person** project from the last lesson. Its level opens in the big middle area (the **viewport**).
2. On the **main toolbar** (along the top), click the **Blueprints** ![Blueprints button: a small flow chart with a down arrow](../../assets/unreal/icon-lv-blueprints-menu.png) button. It's the small flow-chart icon just right of **Selection Mode ▾** and **Add**. A menu drops down.
3. Click **Open Level Blueprint**. A new window opens with a grid in the middle. This is the **Event Graph** ![Event Graph tab: white boxes joined by a line](../../assets/unreal/icon-bp-event-graph.png).
4. Look at the grid. You should see two faded red nodes, **Event BeginPlay** and **Event Tick**. Faded means they're there but not used yet.

> If you don't see **Event BeginPlay**, right-click an empty spot on the grid, type `beginplay` and click **Event BeginPlay**.

- [ ] The Level Blueprint window is open with the Event Graph grid
- [ ] A red **Event BeginPlay** node is on the grid

## Part 2 · Wire your first node

### 2A · Add Print String

@figure img/graph-hello.svg Event BeginPlay wired to Print String.

| Node | Where it comes from |
| --- | --- |
| **Event BeginPlay** | Already on the grid. It fires once, the moment the game starts. |
| **Print String** | Drag from Event BeginPlay's white arrow, then search |

1. Find the small white arrow on the right side of **Event BeginPlay**. This is its execution pin.
2. Press and hold on that arrow, drag to the right, and let go on an empty spot. A white wire follows your mouse, and a search menu opens when you let go.
3. Type `print string`. Click **Print String**. A blue node appears, already joined to Event BeginPlay by a white wire.

> **Pick the right one:** **Print String**, not **Print Text**. Print String has a pink **In String** pin. Print Text has a different, pink-red **In Text** pin and won't take the same box.

### 2B · Type the message

| Print String | Value |
| --- | --- |
| **In String** | `Hello, World!` |

1. Click in the **In String** box on the Print String node. It says **Hello**.
2. Delete **Hello**, type `Hello, World!` and press **Enter**. The box now shows your message.
3. Click **Compile** ![Compile button: a small grid with a coloured circle (yellow ? = needs compiling, green tick = done)](../../assets/unreal/icon-bp-compile.png) (Blueprint toolbar, top-left). Its icon turns to a green tick.
4. Click **Save**, just right of Compile.

- [ ] Event BeginPlay and Print String are joined by a white wire
- [ ] The In String box reads **Hello, World!**
- [ ] Compile shows a green tick

## Part 3 · Play it and change it

### 3A · Play

1. Click your level's tab at the very top of the window to go back to the level.
2. Click **Play** ![Play button: a green triangle](../../assets/unreal/icon-pie-play.png) (green ▶, main toolbar). The game starts.
3. Look at the top-left corner. **Hello, World!** shows in light blue for about 2 seconds, then disappears.
4. Press **Esc** to stop playing.

### 3B · Change the colour and how long it stays

@figure img/graph-hello-colour.svg Print String opened with the ▾ arrow. Yellow text that stays for 5 seconds.

| Print String (after ▾) | Value |
| --- | --- |
| **In String** | `Hello, World!` |
| **Print to Screen** | ✓ (leave it ticked) |
| **Print to Log** | ✓ (leave it ticked) |
| **Text Color** | `FFD400` (yellow) |
| **Duration** | `5.0` |
| **Key** | None (leave it) |

1. Click the **Level Blueprint** tab at the top.
2. Click the small **▾** arrow at the bottom of the Print String node. The node grows and shows more boxes: **Print to Screen**, **Print to Log**, **Text Color**, **Duration** and **Key**.
3. Click the light-blue colour swatch beside **Text Color**. The **Color Picker** window opens.
4. Click in the **Hex sRGB** box, select what's there, type `FFD400` and press **Enter**. The new colour square turns yellow. Click **OK**. The swatch on the node is yellow now.
5. Click in the **Duration** box, type `5.0` and press **Enter**. Duration is how many seconds the message stays.
6. Click **Compile** ![Compile button: a small grid with a coloured circle (yellow ? = needs compiling, green tick = done)](../../assets/unreal/icon-bp-compile.png), then **Save**.
7. Go back to the level tab and click **Play** ![Play button: a green triangle](../../assets/unreal/icon-pie-play.png). The message is yellow and stays for 5 seconds. Press **Esc**.
8. Save everything: **File → Save All** ![Save All icon: a stack of floppy disks](../../assets/unreal/icon-file-save-all.png) (Shortcut: Ctrl+Shift+S).

- [ ] On Play, **Hello, World!** shows in yellow in the top-left corner
- [ ] It stays for about 5 seconds before it disappears

## Extra · Finished early?

Optional. Add a second message after the first.

| Second Print String | Value |
| --- | --- |
| **In String** | `My name is` followed by your name |
| **Duration** | `5.0` |

1. Drag from the white arrow on the **right** of your first Print String and let go on an empty spot. Type `print string` and click **Print String**.
2. Type your message in its **In String** box. Open its **▾** and set **Duration** to `5.0`.
3. **Compile** ![Compile button: a small grid with a coloured circle (yellow ? = needs compiling, green tick = done)](../../assets/unreal/icon-bp-compile.png), **Save** and **Play** ![Play button: a green triangle](../../assets/unreal/icon-pie-play.png). Both lines show. The newest one is on top.

## Troubleshooting

| Problem | Fix |
| --- | --- |
| Nothing shows when I press Play | Check that the white wire joins Event BeginPlay to Print String, then **Compile** ![Compile button: a small grid with a coloured circle (yellow ? = needs compiling, green tick = done)](../../assets/unreal/icon-bp-compile.png) and **Save** again. |
| Compile shows a red or yellow icon | Click Compile again and read the message in the **Compiler Results** box at the bottom. Usually a node isn't wired. |
| The message flashes by too fast | Open the node's **▾** and raise **Duration**. |
| I closed the Level Blueprint | **Blueprints** ![Blueprints button: a small flow chart with a down arrow](../../assets/unreal/icon-lv-blueprints-menu.png) button → **Open Level Blueprint** again. Your nodes are still there. |
| I added the wrong node | Click it and press **Delete**, then add the right one. |
| The text colour didn't change | Click **OK** in the Color Picker, then Compile and Save. |
