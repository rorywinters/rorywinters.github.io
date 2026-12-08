---
title: Blueprint Basics 5: Collect the Coins
program: Unreal Engine
foldintro: yes
blurb: Build a spinning coin Blueprint that your character collects by walking through it: a message pops up and the coin disappears. Uses an overlap collision preset, Event ActorBeginOverlap and Destroy Actor. About 25 minutes.
---
You make a spinning coin. When your character walks into it, **Coin collected!** pops up and the coin disappears. Place a few and collect them all. These steps are for Unreal Engine 5.8.

**Blueprint Basics:** [1 Hello, World](../bp-1-hello-world/) · [2 Spinning cube](../bp-2-spinning-cube/) · [3 Spin speed variable](../bp-3-spin-speed-variable/) · [4 Press a key](../bp-4-press-a-key/) · 5 Collect the coins (this lesson)

### About this lesson

- **Learning objective:** We are learning to make something happen when the player touches an object.
- **Prior knowledge:** [Blueprint Basics 4: Press a Key](../bp-4-press-a-key/) (wiring events to nodes). You also reuse Print String from [Lesson 1](../bp-1-hello-world/) and the spin from [Lesson 2](../bp-2-spinning-cube/).
- **File you need:** your Third Person project
- **Time:** about 25 minutes

### Success criteria

- I can build a coin Blueprint from a cylinder and set it to overlap.
- I can make the coin spin.
- I can make the coin print a message and disappear when it's touched.
- I can place coins in the level and collect them all in Play.

### Key vocabulary

| Word | Meaning |
| --- | --- |
| **Collision** | How an object reacts when it touches something: stop it (block), let it pass through (overlap), or ignore it. |
| **Collision Preset** | A ready-made collision setting you pick from a list, like **BlockAll** or **OverlapAllDynamic**. |
| **Overlap** | Two objects passing into each other without stopping, like walking through a ghost. |
| **Event ActorBeginOverlap** | A red event node that fires the moment something starts overlapping this actor. |
| **Destroy Actor** | Removes an actor from the game while it's playing. It comes back the next time you press Play. |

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
| **Content Drawer** ![Content Drawer button: a folder with a magnifying glass and the words Content Drawer](../../assets/unreal/icon-content-drawer.png), **Components** ![Components panel tab: a C shape](../../assets/unreal/icon-bp-components-tab.png) panel, **+ Add** ![+ Add (Components) button: a green plus](../../assets/unreal/icon-bp-components-add.png), **Viewport** and **Event Graph** ![Event Graph tab: white boxes joined by a line](../../assets/unreal/icon-bp-event-graph.png) tabs | Same places as in [Lesson 2](../bp-2-spinning-cube/) |
| **Details** ![Details tab icon: a pencil on a page](../../assets/unreal/icon-details-tab.png) panel → **Collision** section | Right side of the Blueprint window, with the cylinder selected. Scroll down, or type `collision` in the Details search box at its top. |
| **Move** ![Move tool: four blue arrows](../../assets/unreal/icon-vp-move.png) tool | Viewport toolbar, top-left of the level viewport (Shortcut: W) |

```brief
Part 1 · Build the coin
1A · Blueprint | Content Drawer → + Add → Blueprint Class → Actor | Name BP_Coin · double-click
1B · Shape | + Add → Cylinder | Rotation X 90° · Scale 1.0 · 1.0 · 0.1
1C · Overlap | Collision Presets: OverlapAllDynamic | Generate Overlap Events ✓
Part 2 · Make it spin
2 · Spin | Event Tick → Add Actor Local Rotation | Delta Rotation Z 3.0
Part 3 · Collect it
3 · Collect | Event ActorBeginOverlap → Print String: Coin collected! | → Destroy Actor (self) · Compile · Save
Part 4 · Place coins and Play
4 · Play | 3 coins in the level · Location Z 100 | Play ▶ · walk through each · Save All
Extra · Finished early? (optional)
Coin trail | Move tool · Alt-drag copies | 10 coins in a line · Text Color FFD400
```

@figure img/graph-coin.svg The finished Event Graph for BP_Coin, with each part's nodes in a dotted frame. Part 2 spins the coin; Part 3 shows the message and removes the coin when something touches it.

## Part 1 · Build the coin

### 1A · Make the Blueprint

| Pick Parent Class | Value |
| --- | --- |
| **Common Classes** | **Actor** ![Actor icon: a grey ball on a stand](../../assets/unreal/icon-place-actor.png) |
| **Name** | `BP_Coin` |

1. Open the **Content Drawer** ![Content Drawer button: a folder with a magnifying glass and the words Content Drawer](../../assets/unreal/icon-content-drawer.png) (bottom-left). Click **+ Add → Blueprint Class** ![Blueprint Class icon: white boxes joined by lines, blue underline](../../assets/unreal/icon-add-blueprint-class.png).
2. Click **Actor** ![Actor icon: a grey ball on a stand](../../assets/unreal/icon-place-actor.png). Type `BP_Coin` and press **Enter**.
3. Double-click **BP_Coin**. Its Blueprint window opens.

### 1B · Shape it like a coin

| Cylinder (Details) → Transform | X | Y | Z |
| --- | --- | --- | --- |
| **Location** | 0.0 | 0.0 | 0.0 |
| **Rotation** | **90.0°** (Roll) | 0.0° (Pitch) | 0.0° (Yaw) |
| **Scale** | 1.0 | 1.0 | **0.1** |

1. Click the **Viewport** ![Viewport tab: four squares](../../assets/unreal/icon-bp-viewport-tab.png) tab. In the **Components** ![Components panel tab: a C shape](../../assets/unreal/icon-bp-components-tab.png) panel, click **+ Add** ![+ Add (Components) button: a green plus](../../assets/unreal/icon-bp-components-add.png), type `cylinder` and click **Cylinder**. A grey cylinder appears.
2. With **Cylinder** selected, go to the **Details** ![Details tab icon: a pencil on a page](../../assets/unreal/icon-details-tab.png) panel (right side). In **Transform**, set **Scale Z** to `0.1`. The cylinder squashes into a flat disc.
3. Set **Rotation X** to `90.0`. The disc stands up on its edge, like a coin.

> **Pick the right one:** the plain **Cylinder** shape, not **Capsule Collision** or anything with **Tool** in its name.

### 1C · Let the player pass through it

| Cylinder (Details) → Collision | Value |
| --- | --- |
| **Generate Overlap Events** | ✓ ticked |
| **Collision Presets** | **OverlapAllDynamic** |

1. With **Cylinder** still selected, type `collision` in the search box at the top of the **Details** ![Details tab icon: a pencil on a page](../../assets/unreal/icon-details-tab.png) panel. The Collision section shows.
2. Check that **Generate Overlap Events** is ticked. Tick it if it isn't.
3. Click the **Collision Presets** drop-down (it says **BlockAllDynamic**) and choose **OverlapAllDynamic**.
4. Clear the search box. Click **Compile** ![Compile button: a small grid with a coloured circle (yellow ? = needs compiling, green tick = done)](../../assets/unreal/icon-bp-compile.png), then **Save**.

> **What changed:** nothing moves in the Viewport, because collision can't be seen here. You'll see it in Part 4, when the character walks into the coin instead of bumping into it.

- [ ] A flat grey coin stands on its edge in the Viewport
- [ ] **Collision Presets** reads **OverlapAllDynamic**, and **Generate Overlap Events** is ticked

## Part 2 · Make it spin

This is the same spin as [Lesson 2, Part 3](../bp-2-spinning-cube/#part3), a little faster.

| Add Actor Local Rotation | X | Y | Z |
| --- | --- | --- | --- |
| **Delta Rotation** | 0.0 (Roll) | 0.0 (Pitch) | **3.0** (Yaw) |

1. Click the **Event Graph** ![Event Graph tab: white boxes joined by a line](../../assets/unreal/icon-bp-event-graph.png) tab. Drag from the white arrow on **Event Tick** and add **Add Actor Local Rotation**.
2. Set **Delta Rotation Z** to `3.0`.

- [ ] Event Tick is wired to Add Actor Local Rotation with Z 3.0

## Part 3 · Collect it

@figure img/graph-coin.svg Part 3 is the bottom row: Event ActorBeginOverlap → Print String → Destroy Actor.

| Node | Setting | Value |
| --- | --- | --- |
| **Event ActorBeginOverlap** | — | already on the grid (faded) |
| **Print String** | In String | `Coin collected!` |
| **Destroy Actor** | Target | self (leave it) |

1. Find the faded red **Event ActorBeginOverlap** node in the Event Graph. It fires the moment something walks into the coin.
2. Drag from its white arrow, let go on an empty spot, type `print string` and click **Print String**.
3. In the **In String** box, type `Coin collected!` and press **Enter**.
4. Drag from the white arrow on the **right** of Print String, let go, type `destroy actor` and click **Destroy Actor**. Leave its **Target** as **self**, which means this coin.
5. Click **Compile** ![Compile button: a small grid with a coloured circle (yellow ? = needs compiling, green tick = done)](../../assets/unreal/icon-bp-compile.png), then **Save**.

> **Pick the right one:** **Destroy Actor** (Target is Actor), not **Destroy Component**. Destroy Component removes only the cylinder and leaves an invisible coin behind.

The order matters: the message prints first, then the coin removes itself.

- [ ] Event ActorBeginOverlap → Print String → Destroy Actor, joined by white wires
- [ ] Compile shows a green tick

## Part 4 · Place coins and Play

| Each BP_Coin (in the level) → Transform | X | Y | Z |
| --- | --- | --- | --- |
| **Location** | where you drop it | where you drop it | **100.0** |

1. Click your level's tab. Drag **BP_Coin** from the Content Drawer into the level three times, a few steps apart, along a path your character can walk.
2. Set each coin's **Location Z** to `100.0`, about waist height on the character.
3. Click **Play** ![Play button: a green triangle](../../assets/unreal/icon-pie-play.png). Walk into the first coin. **Coin collected!** shows top-left and the coin disappears. Collect the other two.
4. Press **Esc**. All the coins are back, because Destroy Actor only removes them while the game is playing.
5. Save everything: **File → Save All** ![Save All icon: a stack of floppy disks](../../assets/unreal/icon-file-save-all.png) (Shortcut: Ctrl+Shift+S).

- [ ] Three coins spin in the level
- [ ] On Play, walking into a coin shows **Coin collected!** and the coin disappears

## Extra · Finished early?

Optional. A trail of yellow messages.

| Setting | Value |
| --- | --- |
| Coins | 10 in a line |
| Print String → **Text Color** (open its ▾) | `FFD400` (Hex sRGB, as in [Lesson 1](../bp-1-hello-world/#part3)) |
| Print String → **Duration** | `1.0` |

1. In the level, click a coin. Choose the **Move** ![Move tool: four blue arrows](../../assets/unreal/icon-vp-move.png) tool (Shortcut: W).
2. Hold **Alt** and drag one of the arrows. A copy of the coin comes with it. Repeat until you have 10 coins in a line.
3. In BP_Coin, open Print String's **▾** and set the colour and duration above. **Compile** ![Compile button: a small grid with a coloured circle (yellow ? = needs compiling, green tick = done)](../../assets/unreal/icon-bp-compile.png), **Save** and **Play** ![Play button: a green triangle](../../assets/unreal/icon-pie-play.png).

## Troubleshooting

| Problem | Fix |
| --- | --- |
| The character bumps into the coin and stops | **Collision Presets** isn't **OverlapAllDynamic**. Change it on the Cylinder, Compile and Save. |
| Walking through the coin does nothing | Tick **Generate Overlap Events** on the Cylinder, and check Event ActorBeginOverlap is wired to Print String. |
| The coin disappears but no message shows | Destroy Actor is wired before Print String. The order must be Print String, then Destroy Actor. |
| The coin vanishes the moment I press Play | It's touching something else that overlaps it. Move it up away from the floor and other objects (Location Z 100). |
| The coin lies flat | Set the Cylinder's **Rotation X** to `90.0`. |
| The coin is too big | Lower the Cylinder's **Scale X** and **Y**, for example `0.5` and `0.5`. Keep Z at `0.1`. |
