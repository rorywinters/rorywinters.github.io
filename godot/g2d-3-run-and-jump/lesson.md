---
title: Godot 2D 3: Run and Jump
program: Godot
foldintro: yes
blurb: Build a platformer player that runs, jumps and lands on a floor, using a CharacterBody2D, collision shapes, a StaticBody2D floor and Godot's ready-made Basic Movement script. About 35 minutes.
---
You build a player that runs left and right, jumps with **Space**, falls with gravity and lands on a floor. Godot writes the movement script for you, and you read what each part does. These steps are for Godot 4.6.

**Godot 2D series:** [1 Your first scene](../g2d-1-first-scene/) · [2 Move with the arrow keys](../g2d-2-arrow-keys/) · 3 Run and jump (this lesson) · [4 Collect the coins](../g2d-4-coins/) · [5 Keep score](../g2d-5-score/)

### About this lesson

- **Learning objective:** We are learning to use physics bodies and collision shapes so a player can stand, run and jump.
- **Prior knowledge:** [Godot 2D 2: Move with the Arrow Keys](../g2d-2-arrow-keys/) (attaching a script, `_process`, `Input`, `speed`)
- **File you need:** your MyFirst2D project
- **Time:** about 35 minutes

### Success criteria

- I can build a player from a CharacterBody2D, a Sprite2D and a CollisionShape2D.
- I can build a solid floor from a StaticBody2D.
- I can attach the Basic Movement script and explain what its parts do.
- I can run the scene, run left and right, and jump onto the floor.

### Key vocabulary

| Word | Meaning |
| --- | --- |
| **CharacterBody2D** | A body you move with code. It stops when it bumps into solid things. |
| **StaticBody2D** ![StaticBody2D icon: a blue square with dotted corners](../../assets/godot/icon-node-static-body-2d.png) | A solid body that never moves, like a floor or a wall. |
| **CollisionShape2D** | The invisible shape a body uses to bump into things. A body without one can't touch anything. |
| **Gravity** | The pull downward. Godot adds it to the player's speed every frame while it's in the air. |
| **Velocity** | Speed and direction together. `velocity.y` negative means moving up. |
| **_physics_process(delta)** | Like `_process`, but runs in step with physics. Movement code goes here. |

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
| **Scene → New Scene** | Menu bar, top-left (Shortcut: Ctrl+N) |
| **Run Current Scene** ![Run Current Scene button: a clapper board with a play triangle](../../assets/godot/icon-run-current-scene.png) | Top-right, beside Run Project (Shortcut: F6) |
| **Yellow warning triangle** | Beside a node in the Scene dock when it's missing something |
| **Scene**, **FileSystem**, **Inspector**, **Attach Script** | Same places as in [Lesson 2](../g2d-2-arrow-keys/) |

```brief
Part 1 · New level scene
1 · Level | Scene → New Scene · 2D Scene | Rename Level · save level.tscn
Part 2 · The floor
2 · Floor | StaticBody2D at 576 · 600 | CollisionShape2D: Rectangle 1152 × 40 · ColorRect −576 · −20 · 1152 × 40
Part 3 · The player
3 · Player | CharacterBody2D at 576 · 300 | Sprite2D icon.svg · CollisionShape2D: Rectangle 128 × 128
Part 4 · Movement script
4 · Script | Attach Script · Template CharacterBody2D: Basic Movement | F6 · ← → run · Space jump
Extra · Finished early? (optional)
Ledge | Copy the Floor · 300 × 40 at 300 · 420 | JUMP_VELOCITY −600
```

## Part 1 · New level scene

@figure ../../assets/godot/menu-scene-save.png Scene menu | The Scene menu: New Scene is at the top, Save Scene further down.

1. Open **MyFirst2D**. Choose **Scene → New Scene** (Shortcut: Ctrl+N). A new empty tab opens.
2. In the **Scene** dock, click **2D Scene** ![2D Scene button: a blue circle and the words 2D Scene](../../assets/godot/icon-root-2d-scene.png). Rename **Node2D** ![Node2D icon: a blue circle](../../assets/godot/icon-node-2d.png) to `Level`.
3. Choose **Scene → Save Scene** (Shortcut: Ctrl+S) and save it as `level.tscn`.

- [ ] A **level.tscn** tab is open with **Level** as the root

## Part 2 · The floor

| Node (under Level) | Setting | Value |
| --- | --- | --- |
| **StaticBody2D** ![StaticBody2D icon: a blue square with dotted corners](../../assets/godot/icon-node-static-body-2d.png) → Transform | Position | x `576`, y `600` |
| **CollisionShape2D** (under StaticBody2D) | Shape | New **RectangleShape2D** |
| RectangleShape2D | Size | x `1152`, y `40` |
| **ColorRect** (under StaticBody2D) → Layout → Transform | Position | x `-576`, y `-20` |
|  | Size | x `1152`, y `40` |
| ColorRect | Color | **#3A9D23** (green) |

1. Click **Level**, click **+** ![Add Child Node button: a plus sign](../../assets/godot/icon-add-child-node.png) (Add Child Node), type `staticbody2d` in Search, click **StaticBody2D** ![StaticBody2D icon: a blue square with dotted corners](../../assets/godot/icon-node-static-body-2d.png) and click **Create**. It shows a yellow warning triangle ![StaticBody2D in the Scene dock with a yellow warning triangle](../../assets/godot/staticbody2d-warning.png): it has no shape yet.

@figure ../../assets/godot/scene-level-staticbody2d.png StaticBody2D in Level | StaticBody2D sits under Level. The yellow triangle goes away once it has a collision shape (step 3).

@figure ../../assets/godot/search-staticbody2d.png Pick StaticBody2D | Searching staticbody2d: StaticBody2D is at the bottom of the matches, under Node2D.
2. Click **StaticBody2D** ![StaticBody2D icon: a blue square with dotted corners](../../assets/godot/icon-node-static-body-2d.png) in the **Scene** dock to select it. Then in the **Inspector** (right side), open **Transform** under **Node2D** ![Node2D icon: a blue circle](../../assets/godot/icon-node-2d.png) and set **Position** to x `576`, y `600`. That's near the bottom of the game window.
3. With **StaticBody2D** ![StaticBody2D icon: a blue square with dotted corners](../../assets/godot/icon-node-static-body-2d.png) selected, add a child **CollisionShape2D**. In the Inspector, click **Shape → <empty>** and choose **New RectangleShape2D**. A small blue box appears and the warning goes away.
4. Click the word **RectangleShape2D** in the Inspector to open it. Set **Size** to `1152` and `40`. The blue box stretches across the window.
5. Select **StaticBody2D** ![StaticBody2D icon: a blue square with dotted corners](../../assets/godot/icon-node-static-body-2d.png) again and add a child **ColorRect**. In the Inspector, open **Layout → Transform** and set **Position** to `-576`, `-20` and **Size** to `1152`, `40`. Set **Color** to **#3A9D23** (click a code on this page to copy it, then paste it into the colour picker's hex box). A green strip now covers the blue box.

> The collision shape is what the player stands on. The ColorRect is only the paint, so players can see the floor. Without the ColorRect the floor still works, but it's invisible in the game.

- [ ] A green floor strip runs across the bottom of the game window
- [ ] StaticBody2D has no warning triangle

## Part 3 · The player

| Node (under Level) | Setting | Value |
| --- | --- | --- |
| **CharacterBody2D** (rename `Player`) → Transform | Position | x `576`, y `300` |
| **Sprite2D** ![Sprite2D icon: a blue smiling face](../../assets/godot/icon-node-sprite-2d.png) (under Player) | Texture | icon.svg |
| **CollisionShape2D** (under Player) | Shape | New **RectangleShape2D**, Size `128` × `128` |

1. Click **Level** and add a child **CharacterBody2D**. Rename it `Player` and set its **Position** to `576`, `300`.
2. With **Player** selected, add a child **Sprite2D** ![Sprite2D icon: a blue smiling face](../../assets/godot/icon-node-sprite-2d.png) and drag **icon.svg** ![icon.svg in the FileSystem dock, under res://](../../assets/godot/icon-file-icon-svg.png) onto its **Texture**.
3. Select **Player** again and add a child **CollisionShape2D** with a **New RectangleShape2D**, **Size** `128` × `128`. The blue box fits around the logo.

> **Pick the right one:** **CharacterBody2D**, not **RigidBody2D** (pushed around by physics, not by your keys) or **CharacterBody3D**.

- [ ] The Scene dock shows **Player** with **Sprite2D** ![Sprite2D icon: a blue smiling face](../../assets/godot/icon-node-sprite-2d.png) and **CollisionShape2D** under it
- [ ] The blue collision box fits around the logo

## Part 4 · Movement script

| Attach Node Script | Value |
| --- | --- |
| **Template** | **CharacterBody2D: Basic Movement** |
| **Path** | res://player.gd |

1. Click **Player**, then **Attach Script**. Set **Template** to **CharacterBody2D: Basic Movement**. Change the file name at the end of **Path** to `player.gd`. Click **Create**.
2. Godot writes the script for you. Read it with the table below. You don't need to change anything.
3. Choose **Scene → Save Scene** (Shortcut: Ctrl+S), then click **Run Current Scene** ![Run Current Scene button: a clapper board with a play triangle](../../assets/godot/icon-run-current-scene.png) (top-right; Shortcut: F6). The logo falls and lands on the green floor.
4. Press **←** and **→** to run and **Space** to jump. Close the window when you're done.

| Part of the script | What it does |
| --- | --- |
| `const SPEED = 300.0` | Running speed, in pixels per second |
| `const JUMP_VELOCITY = -400.0` | Jump strength. Negative is up, because y goes down in 2D. |
| `velocity += get_gravity() * delta` | Pulls the player down while it isn't on the floor |
| `if Input.is_action_just_pressed("ui_accept") and is_on_floor():` | Jumps only when Space is pressed and the player is standing |
| `var direction := Input.get_axis("ui_left", "ui_right")` | −1 for left, 1 for right, 0 for neither |
| `move_and_slide()` | Moves the player and stops it at the floor |

- [ ] On F6, the player falls and lands on the floor
- [ ] Arrow keys run, Space jumps, and the player lands again

## Extra · Finished early?

Optional. A ledge to jump onto.

| Ledge (a copy of the floor) | Value |
| --- | --- |
| Position | x `300`, y `420` |
| CollisionShape2D Size | `300` × `40` |
| ColorRect Position / Size | `-150`, `-20` / `300` × `40` |

1. Right-click **StaticBody2D** ![StaticBody2D icon: a blue square with dotted corners](../../assets/godot/icon-node-static-body-2d.png) and choose **Duplicate** ![Duplicate in the right-click menu](../../assets/godot/menu-item-duplicate.png) (Shortcut: Ctrl+D). On the copy's CollisionShape2D, click the shape and choose **Make Unique**, so changing its size doesn't change the floor. Then set the values above.
2. If the ledge is too high to reach, change `JUMP_VELOCITY` to `-600.0`.

## Troubleshooting

| Problem | Fix |
| --- | --- |
| The player falls through the floor | The floor's StaticBody2D needs a CollisionShape2D with a shape. Check there's no warning triangle. |
| The player doesn't fall at all | The script must be on **Player** (the CharacterBody2D), using the **Basic Movement** template. |
| F6 runs the wrong scene | Click the **level.tscn** tab first. F5 runs the main scene from Lesson 1. |
| The floor can't be seen in the game | Add the ColorRect, or check its Position is `-576`, `-20`. |
| Changing the ledge size changed the floor too | Use **Make Unique** on the copy's shape. |
