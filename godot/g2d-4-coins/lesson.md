---
title: Godot 2D 4: Collect the Coins
program: Godot
foldintro: yes
blurb: Make a coin scene from an Area2D, connect its body_entered signal so it disappears when the player touches it, then place several copies in the level. About 30 minutes.
---
You make a **coin** as its own scene, so you can drop in as many as you like. When the player touches one, it prints a message and disappears. These steps are for Godot 4.6.

**Godot 2D series:** [1 Your first scene](../g2d-1-first-scene/) · [2 Move with the arrow keys](../g2d-2-arrow-keys/) · [3 Run and jump](../g2d-3-run-and-jump/) · 4 Collect the coins (this lesson) · [5 Keep score](../g2d-5-score/)

### About this lesson

- **Learning objective:** We are learning to make a reusable scene and to use a signal so something happens when the player touches it.
- **Prior knowledge:** [Godot 2D 3: Run and Jump](../g2d-3-run-and-jump/) (level.tscn with a floor and a Player that runs and jumps)
- **File you need:** your MyFirst2D project
- **Time:** about 30 minutes

### Success criteria

- I can build a coin scene from an Area2D with a picture and a collision shape.
- I can connect the coin's body_entered signal to a function in its script.
- I can place several coins in the level and collect them all.

### Key vocabulary

| Word | Meaning |
| --- | --- |
| **Area2D** | A node that notices when bodies go into or out of it, but doesn't block them. |
| **Signal** | A message a node sends when something happens, like "a body entered me". |
| **Connect** | Joining a signal to a function, so the function runs when the signal is sent. |
| **Instance** | One copy of a saved scene placed inside another scene. |
| **queue_free()** | Removes the node from the game. |
| **print()** | Writes a message in the **Output** panel. |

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
| **Node** tab (Signals) | Right side, beside the **Inspector** tab at the top of that panel |
| **Output** panel | Bottom of the editor. Click **Output** on the bottom bar if it's closed. |
| **Scene**, **FileSystem**, **Inspector**, **Run Current Scene** ![Run Current Scene button: a clapper board with a play triangle](../../assets/godot/icon-run-current-scene.png) (F6) | Same places as in [Lesson 3](../g2d-3-run-and-jump/) |

```brief
Part 1 · The coin scene
1 · Coin | New Scene · Other Node → Area2D · rename Coin | Sprite2D icon.svg · Scale 0.4 · Modulate #FFD400 · CollisionShape2D: Circle radius 25
Part 2 · Signal and script
2A · Script | Attach Script · Object: Empty · coin.gd | Save coin.tscn
2B · Signal | Node tab → body_entered → Connect | print("Coin collected!") · queue_free()
Part 3 · Place coins and play
3 · Play | level.tscn · drag coin.tscn in × 3 | y about 520 · F6 · collect all
Extra · Finished early? (optional)
Coin trail | 8 coins up the ledge | Ctrl+D copies
```

## Part 1 · The coin scene

| Node | Setting | Value |
| --- | --- | --- |
| **Area2D** (root, rename `Coin`) | — | — |
| **Sprite2D** ![Sprite2D icon: a blue smiling face](../../assets/godot/icon-node-sprite-2d.png) (under Coin) | Texture | icon.svg |
|  | Transform → Scale | `0.4`, `0.4` |
|  | Visibility → Modulate | **#FFD400** (yellow) |
| **CollisionShape2D** (under Coin) | Shape | New **CircleShape2D** |
| CircleShape2D | Radius | `25` |

1. Choose **Scene → New Scene**. In the **Scene** dock, click **Other Node**, find **Area2D** and click **Create**. Rename it `Coin`.
2. Add a child **Sprite2D** ![Sprite2D icon: a blue smiling face](../../assets/godot/icon-node-sprite-2d.png) to Coin, drag **icon.svg** ![icon.svg in the FileSystem dock, under res://](../../assets/godot/icon-file-icon-svg.png) onto its **Texture**, and set **Scale** to `0.4`, `0.4`. The logo shrinks to coin size.
3. Open **Visibility → Modulate**, and paste **#FFD400** into the hex box. The logo turns yellow.
4. Select **Coin** and add a child **CollisionShape2D** with a **New CircleShape2D**. Click it and set **Radius** to `25`. A blue circle fits over the small logo.
5. Choose **Scene → Save Scene** (Shortcut: Ctrl+S) and save as `coin.tscn`.

> **Pick the right one:** **Area2D**, not **StaticBody2D** ![StaticBody2D icon: a blue square with dotted corners](../../assets/godot/icon-node-static-body-2d.png). A StaticBody2D is solid, so the player would stand on the coin instead of collecting it.

- [ ] coin.tscn has **Coin** (Area2D) with a yellow Sprite2D and a CollisionShape2D under it

## Part 2 · Signal and script

### 2A · Attach the script

1. Click **Coin**, click **Attach Script**, leave **Template** on **Object: Empty**, and click **Create**. **coin.gd** opens with `extends Area2D`.

### 2B · Connect the signal

| Node tab → Signals | Value |
| --- | --- |
| **Signal** | **body_entered**(body: Node2D) |
| **Connect to** | Coin |
| **Receiver Method** | _on_body_entered (filled in for you) |

1. Click **Coin** in the Scene dock. Click the **Node** tab (beside Inspector, right side). A list of **signals** shows.
2. Under **Area2D**, double-click **body_entered(body: Node2D)**. The **Connect a Signal** window opens. Check **Coin** is picked, and click **Connect**.
3. The script editor shows a new function, with a green arrow icon beside it to show it's connected. Change `pass` to the two lines below, so the script looks like this:

```gdscript
extends Area2D


func _on_body_entered(body: Node2D) -> void:
	print("Coin collected!")
	queue_free()
```

4. Save the script: **File → Save** in the script editor's menu bar (Shortcut: Ctrl+S).

> **Pick the right one:** **body_entered**, not **area_entered** (only notices other Areas) or **body_shape_entered** (gives extra details we don't need).

- [ ] A green connection icon shows beside `func _on_body_entered` in the script editor
- [ ] The function prints the message and then calls `queue_free()`

## Part 3 · Place coins and play

| Each coin in the level | x | y |
| --- | --- | --- |
| Coin 1 | `300` | `520` |
| Coin 2 | `750` | `520` |
| Coin 3 | `950` | `520` |

1. Click the **level.tscn** tab. Drag **coin.tscn** from the FileSystem into the viewport three times. Each one shows as **Coin**, **Coin2** and **Coin3**, with a clapper-board icon that means it's an instance of a scene.
2. Set each coin's **Position** from the table, so they float just above the floor where the player can run into them.
3. Click **Run Current Scene** ![Run Current Scene button: a clapper board with a play triangle](../../assets/godot/icon-run-current-scene.png) (▶ with a clapper board, top-right; Shortcut: F6). Run into each coin. It disappears, and **Coin collected!** appears in the **Output** panel each time.

- [ ] Three coins float above the floor
- [ ] Touching a coin makes it disappear and prints **Coin collected!** in Output

## Extra · Finished early?

Optional. A trail of coins. Right-click a coin in the level, choose **Duplicate** ![Duplicate in the right-click menu](../../assets/godot/menu-item-duplicate.png) (Shortcut: Ctrl+D), and move the copy. Make 8 coins leading up to your ledge from Lesson 3, if you built it.

## Troubleshooting

| Problem | Fix |
| --- | --- |
| The player stands on the coin | The coin's root must be an **Area2D**, not a StaticBody2D. |
| Nothing happens when touching a coin | Check the green connection icon beside the function. If it's missing, connect **body_entered** again. |
| Nothing shows in Output | Open **Output** on the bottom bar. |
| Coins are too high to reach | Lower them: y about `520` sits just above the floor. |
| "Mixed use of tabs and spaces" | **Edit → Indentation → Convert Indent to Tabs**, then save. |
