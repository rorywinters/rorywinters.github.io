---
title: Blueprint Basics 3: A Spin Speed Variable
program: Unreal Engine
foldintro: yes
blurb: Give your spinning cube a Spin Speed variable, wire it into the rotation, and make it editable so three cubes in the level can spin at three different speeds. About 20 minutes.
---
You give **BP_Spinner** a **variable** called **SpinSpeed**. Then you place three spinners in the level and give each one its own speed, without opening the Blueprint again. These steps are for Unreal Engine 5.8.

**Blueprint Basics:** [1 Hello, World](../bp-1-hello-world/) · [2 Spinning cube](../bp-2-spinning-cube/) · 3 Spin speed variable (this lesson) · [4 Press a key](../bp-4-press-a-key/) · [5 Collect the coins](../bp-5-collect-coins/)

### About this lesson

- **Learning objective:** We are learning to store a number in a variable and change it for each copy of a Blueprint.
- **Prior knowledge:** [Blueprint Basics 2: A Spinning Cube](../bp-2-spinning-cube/) (BP_Spinner, Event Tick and Add Actor Local Rotation)
- **File you need:** your Third Person project with **BP_Spinner** from Lesson 2
- **Time:** about 20 minutes

### Success criteria

- I can make a Float variable, set its default value and make it Instance Editable.
- I can split a pin and wire my variable into it.
- I can give three copies of my Blueprint three different speeds in the Details panel.

### Key vocabulary

| Word | Meaning |
| --- | --- |
| **Variable** | A named box that holds a value, like a number, that your code can use. |
| **Float** | A variable type for numbers that can have decimals, like 2.5 or −3.0. |
| **Default Value** | The value a variable starts with. |
| **Get node** | A small node that reads a variable's value so you can wire it into another node. |
| **Split Struct Pin** | Breaks a pin that holds several numbers (like X, Y and Z) into one pin for each number. |
| **Instance** | One copy of your Blueprint placed in the level. |
| **Instance Editable** | Lets you change a variable on each instance in the Details panel. |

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
| **My Blueprint** ![My Blueprint panel tab: an open book](../../assets/unreal/icon-bp-my-blueprint-tab.png) panel (in a Blueprint) | Bottom-left of the Blueprint window, under Components. It has a **Variables** section with a **+** button. |
| **Details** ![Details tab icon: a pencil on a page](../../assets/unreal/icon-details-tab.png) panel | Right side of the window. In a Blueprint, it shows the settings of whatever you last clicked. |
| **Content Drawer** ![Content Drawer button: a folder with a magnifying glass and the words Content Drawer](../../assets/unreal/icon-content-drawer.png), **Event Graph** ![Event Graph tab: white boxes joined by a line](../../assets/unreal/icon-bp-event-graph.png), **Compile** ![Compile button: a small grid with a coloured circle (yellow ? = needs compiling, green tick = done)](../../assets/unreal/icon-bp-compile.png), **Save**, **Play** ![Play button: a green triangle](../../assets/unreal/icon-pie-play.png) | Same places as in [Lesson 2](../bp-2-spinning-cube/) |

```brief
Part 1 · Make the variable
1 · SpinSpeed | My Blueprint → Variables + · name SpinSpeed | Type Float · Compile · Default 2.0 · Instance Editable ✓
Part 2 · Wire it in
2A · Split | Right-click Delta Rotation → Split Struct Pin | X · Y · Z pins
2B · Get | Drag SpinSpeed in → Get | Wire → Delta Rotation Z (Yaw) · Compile · Save
Part 3 · Three speeds
3 · Speeds | 3 spinners in the level · Details → Default → Spin Speed | 1.0 · 5.0 · −3.0 · Play
Extra · Finished early? (optional)
Giant | 4th spinner · Scale 3 · 3 · 3 | Spin Speed 0.5
```

@figure img/graph-spin-speed.svg The finished Event Graph. The green Spin Speed node feeds the Z (Yaw) pin, so the number in the variable sets how fast it spins.

## Part 1 · Make the variable

| Variable (Details panel) | Value |
| --- | --- |
| **Variable Name** | `SpinSpeed` |
| **Variable Type** | **Float** |
| **Instance Editable** | ✓ ticked |
| **Default Value → Spin Speed** | `2.0` |

1. Open the **Content Drawer** ![Content Drawer button: a folder with a magnifying glass and the words Content Drawer](../../assets/unreal/icon-content-drawer.png) (bottom-left) and double-click **BP_Spinner**. Click the **Event Graph** ![Event Graph tab: white boxes joined by a line](../../assets/unreal/icon-bp-event-graph.png) tab.
2. In the **My Blueprint** ![My Blueprint panel tab: an open book](../../assets/unreal/icon-bp-my-blueprint-tab.png) panel (bottom-left), find **Variables** and click its **+** button. A new variable called **NewVar** appears, with its name ready to type.
3. Type `SpinSpeed` and press **Enter**.
4. Look at the **Details** ![Details tab icon: a pencil on a page](../../assets/unreal/icon-details-tab.png) panel (right side). Find **Variable Type**. It shows a red pill that says **Boolean**. Click it and choose **Float**. The pill turns green.
5. Tick **Instance Editable**. In My Blueprint, the closed-eye icon beside SpinSpeed opens.
6. Click **Compile** ![Compile button: a small grid with a coloured circle (yellow ? = needs compiling, green tick = done)](../../assets/unreal/icon-bp-compile.png). A **Default Value** section appears at the bottom of the Details panel.
7. Under **Default Value**, set **Spin Speed** to `2.0` and press **Enter**. Unreal shows the name with a space, **Spin Speed**. It's the same variable.

- [ ] **SpinSpeed** is in My Blueprint → Variables with a green pill and an open eye
- [ ] Its Default Value is 2.0

## Part 2 · Wire it in

### 2A · Split the Delta Rotation pin

| Add Actor Local Rotation, after the split | Value |
| --- | --- |
| **Delta Rotation X (Roll)** | 0.0 |
| **Delta Rotation Y (Pitch)** | 0.0 |
| **Delta Rotation Z (Yaw)** | wired to Spin Speed (next step) |

1. On the **Add Actor Local Rotation** node, right-click the **Delta Rotation** pin (the small circle on its left).
2. Click **Split Struct Pin**. The one pin becomes three green pins: **Delta Rotation X (Roll)**, **Delta Rotation Y (Pitch)** and **Delta Rotation Z (Yaw)**. Each has its own box.
3. Check that the **X** and **Y** boxes say `0.0`.

### 2B · Wire in the variable

@figure img/graph-spin-speed.svg The Spin Speed Get node wired into Delta Rotation Z (Yaw).

1. Drag **SpinSpeed** from My Blueprint onto an empty spot of the graph, below Event Tick. A small menu asks **Get** or **Set**.
2. Click **Get SpinSpeed**. A small rounded node called **Spin Speed** appears, with a green pin on its right.
3. Drag from that green pin to the green pin beside **Delta Rotation Z (Yaw)**. A green wire joins them, and the Z box disappears because the variable fills it now.
4. Click **Compile** ![Compile button: a small grid with a coloured circle (yellow ? = needs compiling, green tick = done)](../../assets/unreal/icon-bp-compile.png), then **Save**.

> **Pick the right one:** **Get SpinSpeed**, not **Set SpinSpeed**. A Get node is small and rounded with only a green output pin. A Set node is a big blue node with white arrows; it changes the value instead of reading it.

- [ ] A green wire runs from Spin Speed to Delta Rotation Z (Yaw)
- [ ] Compile shows a green tick

## Part 3 · Three speeds

| Spinner in the level | Details → Default → **Spin Speed** |
| --- | --- |
| **BP_Spinner** (from Lesson 2) | `1.0` |
| Second spinner | `5.0` |
| Third spinner | `-3.0` (spins the other way) |

1. Click your level's tab at the very top of the window.
2. Drag **BP_Spinner** from the Content Drawer into the level two more times, a few steps apart. Set each one's **Location Z** to `100.0`. You now have three spinners.
3. Click the first spinner. In the **Details** ![Details tab icon: a pencil on a page](../../assets/unreal/icon-details-tab.png) panel (right side), find the **Default** section. It shows **Spin Speed** at **2.0**. Change it to `1.0`.
4. Click the second spinner and set its **Spin Speed** to `5.0`. Click the third and set it to `-3.0`.
5. Click **Play** ![Play button: a green triangle](../../assets/unreal/icon-pie-play.png). Walk around them. One turns slowly, one fast, and one turns the other way.
6. Press **Esc**. Save everything: **File → Save All** ![Save All icon: a stack of floppy disks](../../assets/unreal/icon-file-save-all.png) (Shortcut: Ctrl+Shift+S).

- [ ] Three spinners are in the level
- [ ] On Play, they spin at three different speeds, and one spins backwards

## Extra · Finished early?

Optional. A giant slow spinner.

| 4th spinner | X | Y | Z |
| --- | --- | --- | --- |
| **Location** | your choice | your choice | **200.0** |
| **Scale** | **3.0** | **3.0** | **3.0** |

Set its **Spin Speed** to `0.5`. Play and walk around it.

## Troubleshooting

| Problem | Fix |
| --- | --- |
| No **Default** section in the level's Details panel | **Instance Editable** isn't ticked. Tick it in the Blueprint, **Compile** ![Compile button: a small grid with a coloured circle (yellow ? = needs compiling, green tick = done)](../../assets/unreal/icon-bp-compile.png) and **Save**. |
| No **Default Value** box in the Blueprint | Click **Compile** ![Compile button: a small grid with a coloured circle (yellow ? = needs compiling, green tick = done)](../../assets/unreal/icon-bp-compile.png) first. It shows up after Compile. |
| The variable's pill is red | It's still **Boolean**. Change Variable Type to **Float**. |
| The green wire won't connect | Split the Delta Rotation pin first. A Float only joins a green pin. |
| All three spin at the same speed | You changed the Default Value in the Blueprint, not each spinner. Click each spinner in the level and change its own Spin Speed. |
| A spinner doesn't move at all | Its Spin Speed is 0. |
