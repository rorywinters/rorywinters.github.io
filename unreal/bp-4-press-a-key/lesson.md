---
title: Blueprint Basics 4: Press a Key
program: Unreal Engine
foldintro: yes
blurb: Make a spinner hop up when you press F and drop back down when you let go. Uses a key event, an actor reference in the Level Blueprint, and Add Actor World Offset. About 20 minutes.
---
You make one of your spinners hop up 1 metre while you hold the **F** key, and drop back down when you let go. These steps are for Unreal Engine 5.8.

**Blueprint Basics:** [1 Hello, World](../bp-1-hello-world/) · [2 Spinning cube](../bp-2-spinning-cube/) · [3 Spin speed variable](../bp-3-spin-speed-variable/) · 4 Press a key (this lesson) · [5 Collect the coins](../bp-5-collect-coins/)

### About this lesson

- **Learning objective:** We are learning to make the game respond when the player presses and releases a key.
- **Prior knowledge:** [Blueprint Basics 3: A Spin Speed Variable](../bp-3-spin-speed-variable/) (spinners placed in the level, wiring pins). You also use the Level Blueprint from [Lesson 1](../bp-1-hello-world/).
- **File you need:** your Third Person project with the spinners from Lesson 3
- **Time:** about 20 minutes

### Success criteria

- I can make a reference to an actor in the Level Blueprint.
- I can add a key event and see its Pressed and Released pins.
- I can make an actor move up when I press the key and down when I let go.

### Key vocabulary

| Word | Meaning |
| --- | --- |
| **Reference** | A node that points to one actor in the level, so the code knows which one to change. |
| **Target** | The pin on a node that says which actor the node acts on. |
| **Key event** | A red event node that fires when the player presses or lets go of one key. |
| **Pressed / Released** | The two white pins on a key event. Pressed fires when the key goes down; Released fires when it comes back up. |
| **Offset** | A move from where something is now, like "100 up", instead of to a fixed spot. |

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
| **Outliner** ![Outliner icon: three lines like a list](../../assets/unreal/icon-outliner-tab.png) | Top-right panel. It lists everything in the level. If it's missing: **Window → Outliner**. |
| **Blueprints** ![Blueprints button: a small flow chart with a down arrow](../../assets/unreal/icon-lv-blueprints-menu.png) button | Main toolbar, left side, as in [Lesson 1](../bp-1-hello-world/) |
| **Event Graph** ![Event Graph tab: white boxes joined by a line](../../assets/unreal/icon-bp-event-graph.png), **Compile** ![Compile button: a small grid with a coloured circle (yellow ? = needs compiling, green tick = done)](../../assets/unreal/icon-bp-compile.png), **Save**, **Play** ![Play button: a green triangle](../../assets/unreal/icon-pie-play.png) | Same places as in [Lesson 1](../bp-1-hello-world/) |

```brief
Part 1 · Point to a spinner
1 · Reference | Outliner: click a BP_Spinner | Blueprints → Open Level Blueprint · right-click → Create a Reference to BP_Spinner
Part 2 · The F key
2 · F | Right-click · type F | Keyboard Events → F · Pressed · Released
Part 3 · Hop up and down
3A · Up | Drag from BP_Spinner pin → Add Actor World Offset | Delta Location Z 100.0 · wire Pressed
3B · Down | Second Add Actor World Offset · Z −100.0 | Wire Released · Compile · Save · Play · hold F
Extra · Finished early? (optional)
Second hopper | Another spinner · key G | Z 200.0 and −200.0
```

@figure img/graph-hop.svg The finished Level Blueprint. Pressing F moves the spinner up 100; letting go moves it down 100. The blue wires tell both nodes which actor to move.

## Part 1 · Point to a spinner

1. Open your Third Person project. In the **Outliner** ![Outliner icon: three lines like a list](../../assets/unreal/icon-outliner-tab.png) (top-right panel), click one of your spinners, for example **BP_Spinner**. It's selected in the viewport too, with an orange outline.
2. Click the **Blueprints** ![Blueprints button: a small flow chart with a down arrow](../../assets/unreal/icon-lv-blueprints-menu.png) button on the main toolbar and choose **Open Level Blueprint**. You see your Hello, World nodes from Lesson 1. Leave them.
3. Right-click an empty spot of the grid, below your Lesson 1 nodes. At the very top of the menu is **Create a Reference to BP_Spinner**. Click it.
4. A small rounded node called **BP_Spinner** appears, with a blue pin on its right.

> The name in the menu matches the actor you selected. If it says **BP_Spinner2**, that's fine. If the menu doesn't show **Create a Reference to…** at the top, nothing was selected: go back to the level tab, click a spinner in the Outliner, and try again.

- [ ] A **BP_Spinner** reference node is in the Level Blueprint

## Part 2 · The F key

| Node | Where it comes from |
| --- | --- |
| **F** (key event) | Right-click → **Input → Keyboard Events → F** |

1. Right-click an empty spot to the left of the reference node. Type `F`.
2. The list is long. Look for **Keyboard Events**, under **Input**, and click **F** in it. A red node called **F** appears.
3. Look at its pins: **Pressed** and **Released** (white arrows), and **Key**.

> **Pick the right one:** the red **F** node under **Input → Keyboard Events**. It has **Pressed** and **Released** pins. If the node you got has no Pressed pin, delete it (**Delete** key) and try again.

- [ ] A red **F** node with **Pressed** and **Released** pins is on the grid

## Part 3 · Hop up and down

### 3A · Up when F is pressed

@figure img/graph-hop.svg Pressed goes to the top node (Z 100.0), Released to the bottom one (Z −100.0).

| Add Actor World Offset (top) | X | Y | Z |
| --- | --- | --- | --- |
| **Delta Location** | 0.0 | 0.0 | **100.0** |

Leave **Sweep** and **Teleport** unticked.

1. Drag from the blue pin on the **BP_Spinner** node and let go on an empty spot to the right. Type `add actor world offset`.
2. Click **Add Actor World Offset**. A blue node appears with its **Target** already wired to BP_Spinner.
3. Drag from the **Pressed** arrow on the F node to the white arrow at the top-left of the new node. A white wire joins them.
4. In **Delta Location**, click the **Z** box, type `100.0` and press **Enter**. 100 is 100 cm, or 1 metre.

> **Pick the right one:** **Add Actor World Offset** (Target is Actor). Avoid **Add Actor Local Offset** (moves along the cube's own turning axes), **Add World Offset** (Target is Scene Component) and **Set Actor Location** (jumps to one fixed spot).

### 3B · Down when F is released

| Add Actor World Offset (bottom) | X | Y | Z |
| --- | --- | --- | --- |
| **Delta Location** | 0.0 | 0.0 | **-100.0** |

1. Drag from the **BP_Spinner** pin again and add a second **Add Actor World Offset** below the first. Its Target is wired too.
2. Drag from the **Released** arrow on the F node to the white arrow on this second node.
3. Set its **Delta Location Z** to `-100.0`.
4. Click **Compile** ![Compile button: a small grid with a coloured circle (yellow ? = needs compiling, green tick = done)](../../assets/unreal/icon-bp-compile.png), then **Save**.
5. Click your level's tab. Click **Play** ![Play button: a green triangle](../../assets/unreal/icon-pie-play.png), then click inside the game view.
6. Hold **F**. The spinner jumps up 1 metre and keeps spinning. Let go: it drops back down. Press **Esc**.
7. Save everything: **File → Save All** ![Save All icon: a stack of floppy disks](../../assets/unreal/icon-file-save-all.png) (Shortcut: Ctrl+Shift+S).

- [ ] Pressed goes to Z 100.0 and Released goes to Z −100.0
- [ ] On Play, holding F lifts the spinner and letting go drops it back

## Extra · Finished early?

Optional. Make a second spinner hop higher with the **G** key.

| Setting | Value |
| --- | --- |
| Reference | a different spinner (select it in the Outliner first) |
| Key event | **G** |
| Pressed → Delta Location Z | `200.0` |
| Released → Delta Location Z | `-200.0` |

## Troubleshooting

| Problem | Fix |
| --- | --- |
| Pressing F does nothing | Click inside the game view after pressing Play, so the game gets the keys. Then check that Pressed and Released are wired and you clicked **Compile** ![Compile button: a small grid with a coloured circle (yellow ? = needs compiling, green tick = done)](../../assets/unreal/icon-bp-compile.png) and **Save**. |
| The wrong spinner moves | The reference points to a different one. Select the spinner you want in the Outliner, make a new reference, and wire it to both Target pins. |
| It goes up and never comes down | **Released** isn't wired, or the second Z isn't **-100.0** (with the minus sign). |
| It climbs higher every time | The two Z numbers don't match. Use `100.0` and `-100.0`. |
| No **Create a Reference** in the menu | Select the spinner in the Outliner first, then right-click in the Level Blueprint. |
| Target pin is empty | Wire the blue BP_Spinner pin to it. Without a target, nothing moves. |
