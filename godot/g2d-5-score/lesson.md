---
title: Godot 2D 5: Keep Score
program: Godot
foldintro: yes
blurb: Add an on-screen Coins counter with a Label node, a score variable and an add_point function on the level, then have each coin call it. Show "You win!" when all three are collected. About 25 minutes.
---
You put a **Coins: 0** counter on the screen. Each coin adds 1 when you collect it, and when all three are gone the counter says **You win!** These steps are for Godot 4.6.

**Godot 2D series:** [1 Your first scene](../g2d-1-first-scene/) · [2 Move with the arrow keys](../g2d-2-arrow-keys/) · [3 Run and jump](../g2d-3-run-and-jump/) · [4 Collect the coins](../g2d-4-coins/) · 5 Keep score (this lesson)

### About this lesson

- **Learning objective:** We are learning to keep a score in a variable and show it on screen.
- **Prior knowledge:** [Godot 2D 4: Collect the Coins](../g2d-4-coins/) (coin.tscn, signals, `queue_free()`)
- **File you need:** your MyFirst2D project
- **Time:** about 25 minutes

### Success criteria

- I can add a Label to the level and set its text and size.
- I can write a function on the level that adds a point and updates the Label.
- I can make each coin call that function, and see the score go up to "You win!".

### Key vocabulary

| Word | Meaning |
| --- | --- |
| **Label** | A node that shows text on the screen. |
| **str()** | Turns a number into text, so it can be joined to other text. |
| **$ScoreLabel** | A shortcut to the node called ScoreLabel, under this node. |
| **get_tree().current_scene** | The scene that's running right now: here, the Level. |
| **if** | Runs the lines under it only when something is true. |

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
| **Theme Overrides** (in the Inspector, for a Label) | Near the bottom of the Inspector. Click it to open it. |
| **Scene**, **Inspector**, **Attach Script**, **Run Current Scene** ![Run Current Scene button: a clapper board with a play triangle](../../assets/godot/icon-run-current-scene.png) (F6) | Same places as in [Lesson 4](../g2d-4-coins/) |

```brief
Part 1 · The score label
1 · Label | level.tscn · Level → Label · rename ScoreLabel | Text Coins: 0 · Position 20 · 20 · Font Size 40
Part 2 · Score code on the level
2 · Level script | Attach to Level · level.gd | var score = 0 · func add_point()
Part 3 · Coins call it
3 · Coin | coin.gd: get_tree().current_scene.add_point() | F6 · Coins: 1 · 2 · You win!
Extra · Finished early? (optional)
More coins | 5 coins · if score == 5 | Color yellow
```

## Part 1 · The score label

| ScoreLabel (Inspector) | Setting | Value |
| --- | --- | --- |
| **Label** | Text | `Coins: 0` |
| **Layout → Transform** | Position | x `20`, y `20` |
| **Theme Overrides → Font Sizes** | Font Size | `40` |

1. Click the **level.tscn** tab. Click **Level**, add a child **Label**, and rename it `ScoreLabel`. Spelling and capitals matter: the code uses this name.
2. In the Inspector, type `Coins: 0` in **Text**. Small white text appears at the top-left of the game window.
3. Open **Layout → Transform** and set **Position** to `20`, `20`.
4. Open **Theme Overrides → Font Sizes**, tick **Font Size** and type `40`. The text gets bigger.

> **Pick the right one:** **Label**, not **RichTextLabel** or **Label3D**.

- [ ] **Coins: 0** shows in big text at the top-left of the game window

## Part 2 · Score code on the level

1. Click **Level**, click **Attach Script**, leave **Template** on **Object: Empty**, name it `level.gd` and click **Create**.
2. Type the code so it matches this box, then save:

```gdscript
extends Node2D

var score = 0

func add_point():
	score += 1
	$ScoreLabel.text = "Coins: " + str(score)
	if score == 3:
		$ScoreLabel.text = "You win!"
```

| Line | What it does |
| --- | --- |
| `var score = 0` | The score starts at 0. |
| `func add_point():` | A function any coin can call. |
| `score += 1` | Adds 1 to the score. |
| `$ScoreLabel.text = "Coins: " + str(score)` | Shows the new score on the label. |
| `if score == 3:` | When all 3 coins are collected (two `=` signs means "is equal to")… |
| `$ScoreLabel.text = "You win!"` | …the label says You win!. |

- [ ] **Level** has a scroll icon, and level.gd matches the box with no red errors

## Part 3 · Coins call it

1. Double-click **coin.gd** in the FileSystem. Add one line at the start of `_on_body_entered`, so it looks like this:

```gdscript
extends Area2D


func _on_body_entered(body: Node2D) -> void:
	get_tree().current_scene.add_point()
	print("Coin collected!")
	queue_free()
```

2. Save. Because all three coins are copies of coin.tscn, they all get the new line.
3. Click the **level.tscn** tab and click **Run Current Scene** ![Run Current Scene button: a clapper board with a play triangle](../../assets/godot/icon-run-current-scene.png) (▶ with a clapper board, top-right; Shortcut: F6). Collect the coins. The label counts **Coins: 1**, **Coins: 2**, then says **You win!**

- [ ] The counter goes up by 1 for each coin
- [ ] After the third coin, the label says **You win!**

## Extra · Finished early?

Optional. Five coins and a yellow win message.

1. Add two more coins to the level (drag coin.tscn in, or right-click a coin → **Duplicate**).
2. In level.gd, change `3` to `5`. Under the You win! line, add `$ScoreLabel.modulate = Color.YELLOW`, indented the same.

## Troubleshooting

| Problem | Fix |
| --- | --- |
| Error "Node not found: ScoreLabel" | The Label must be named exactly `ScoreLabel` and sit right under **Level**. |
| Error "Nonexistent function add_point" | level.gd must be attached to **Level**, and you must run **level.tscn** with **F6**. |
| Error "Invalid operands String and int" | Use `str(score)` to turn the number into text. |
| The score never reaches You win! | The number in `if score == 3` must match how many coins are in the level. |
| The label is tiny | Tick **Font Size** under Theme Overrides before typing 40. |
