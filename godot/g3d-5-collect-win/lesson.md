---
title: Godot 3D 5: Collect and Win
program: Godot
foldintro: yes
blurb: Put the 2D ideas into 3D: spinning gold coins made from an Area3D, a body_entered signal, a score Label on the screen, and a You win! message when they're all collected. About 35 minutes.
---
You add spinning gold coins to your 3D level. Walk into them to collect them, watch the counter go up, and win when they're all gone. It's Lessons 4 and 5 from the 2D series, in 3D. These steps are for Godot 4.6.

**Godot 3D series:** [1 Your first 3D scene](../g3d-1-first-3d-scene/) · [2 Spinning boxes](../g3d-2-spin/) · [3 Walk and jump in 3D](../g3d-3-walk-jump/) · [4 Falling crates](../g3d-4-physics/) · 5 Collect and win (this lesson)

### About this lesson

- **Learning objective:** We are learning to combine scenes, signals, variables and on-screen text into a small finished game.
- **Prior knowledge:** [Godot 3D 4: Falling Crates](../g3d-4-physics/) (level3d.tscn with a player). You also reuse [Collect the coins](../g2d-4-coins/) and [Keep score](../g2d-5-score/) from 2D.
- **File you need:** your MyFirst2D project
- **Time:** about 35 minutes

### Success criteria

- I can build a 3D coin scene from an Area3D that spins.
- I can connect body_entered so the coin adds a point and disappears.
- I can show the score with a Label and a You win! message.

### Key vocabulary

| Word | Meaning |
| --- | --- |
| **Area3D** | The 3D version of Area2D: it notices bodies going into it without blocking them. |
| **CylinderMesh** | A tube-shaped mesh. Flattened, it makes a coin. |
| **Metallic** | A material setting that makes a surface look like metal. |

### Colour key

| Colour | Meaning |
| --- | --- |
| Green | Safe to change. No real effect on speed. |
| Amber | Raises the load a little. Fine at the values given. |
| Red | Use with caution. Big effect on speed or memory. |

This lesson has no amber or red settings.

### Where things are

Same places as in the earlier lessons: **Scene** dock, **Inspector**, **Node** tab (Signals) beside the Inspector, **Output**, **Run Current Scene** ![Run Current Scene button: a clapper board with a play triangle](../../assets/godot/icon-run-current-scene.png) (F6).

```brief
Part 1 · The coin scene
1 · Coin | New Scene · Area3D Coin | CylinderMesh 0.4 · 0.1 · Rotation x 90° · Albedo #FFC400 · Metallic 1 · CollisionShape3D Sphere 0.5
Part 2 · Spin and collect
2 · Script | coin3d.gd: rotate_y(3 * delta) | body_entered · if Player → add_point() · queue_free()
Part 3 · Score on screen
3 · Score | level3d: Label ScoreLabel · Font Size 40 | level3d.gd: score · add_point() · You win! at 5
Part 4 · Place coins and play
4 · Play | 5 coins · y 1 | F6 · collect all
Extra · Finished early? (optional)
High coin | One coin on a platform | y 3
```

## Part 1 · The coin scene

| Node | Setting | Value |
| --- | --- | --- |
| **Area3D** (root, rename `Coin`) | — | — |
| **MeshInstance3D** (under Coin) | Mesh | New **CylinderMesh**: Top Radius `0.4`, Bottom Radius `0.4`, Height `0.1` |
|  | Transform → Rotation | `90` °, `0` °, `0` ° |
| CylinderMesh → Material | Albedo Color / Metallic / Roughness | **#FFC400** / `1` / `0.3` |
| **CollisionShape3D** (under Coin) | Shape | New **SphereShape3D**, Radius `0.5` |

1. **Scene → New Scene**, **Other Node → Area3D**, rename it `Coin`.
2. Add a child **MeshInstance3D** with a **New CylinderMesh**. Set the sizes from the table. A thin disc appears. Set its **Rotation x** to `90`. The disc stands up like a coin.
3. Give the CylinderMesh a **New StandardMaterial3D**: **Albedo Color** **#FFC400**, **Metallic** `1`, **Roughness** `0.3`. The coin turns shiny gold.
4. Add a child **CollisionShape3D** to Coin with a **New SphereShape3D**, **Radius** `0.5`. Save as `coin3d.tscn`.

- [ ] coin3d.tscn shows a standing gold coin with a blue wire sphere around it

## Part 2 · Spin and collect

1. Click **Coin**, **Attach Script** (Object: Empty), name it `coin3d.gd`, **Create**.
2. Click **Coin**, open the **Node** tab, and double-click **body_entered(body: Node3D)**, then **Connect** (as in [2D Lesson 4](../g2d-4-coins/#part2)).
3. Make the script match this box and save:

```gdscript
extends Area3D


func _process(delta):
	rotate_y(3 * delta)


func _on_body_entered(body: Node3D) -> void:
	if body.name == "Player":
		get_tree().current_scene.add_point()
		queue_free()
```

`if body.name == "Player":` makes sure only the player collects coins. Without it, the floor, the ramp or a crate touching a coin would collect it too.

- [ ] The script has a green connection icon beside `_on_body_entered`

## Part 3 · Score on screen

| ScoreLabel (under Level) | Setting | Value |
| --- | --- | --- |
| **Label** | Text | `Coins: 0` |
| **Layout → Transform** | Position | `20`, `20` |
| **Theme Overrides → Font Sizes** | Font Size | `40` |

1. Open **level3d.tscn**. Click **Level** and add a child **Label** named `ScoreLabel` with the settings above. A Label always draws on top of the 3D view, at the top-left.
2. Click **Level**, **Attach Script** (Object: Empty), name it `level3d.gd`, and make it match this box:

```gdscript
extends Node3D

var score = 0

func add_point():
	score += 1
	$ScoreLabel.text = "Coins: " + str(score)
	if score == 5:
		$ScoreLabel.text = "You win!"
```

- [ ] **Coins: 0** shows at the top-left of the level, and level3d.gd has no red errors

## Part 4 · Place coins and play

1. Drag **coin3d.tscn** into the level five times. Spread them around the floor and the ramp, each with **Position y** about `1`.
2. Choose **Scene → Save Scene** (Shortcut: Ctrl+S), then click **Run Current Scene** ![Run Current Scene button: a clapper board with a play triangle](../../assets/godot/icon-run-current-scene.png) (▶ with a clapper board, top-right; Shortcut: F6). Walk into each coin. It vanishes and the counter goes up. After the fifth, it says **You win!**

- [ ] Five spinning coins in the level
- [ ] Collecting all five shows **You win!**

## Extra · Finished early?

Optional. Put one coin up high (y `3`) on a CSG platform, so the player has to jump to reach it.

## Troubleshooting

| Problem | Fix |
| --- | --- |
| The coin spins like a wheel, not like a coin | The **mesh** gets Rotation x 90. The script turns the **Coin** (the Area3D) around y. |
| Nothing happens on touch | Check the signal's green icon, and that the player has a CollisionShape3D. |
| Error "Nonexistent function add_point" | level3d.gd must be on **Level**, and you must run **level3d.tscn** with F6. |
| Never reaches You win! | The number in `if score == 5` must match the number of coins. |
| A coin disappears as soon as the game starts | Something else touched it. Check the `if body.name == "Player":` line, and that your player node is named exactly `Player`. |
