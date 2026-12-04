---
title: Godot 3D 3: Walk and Jump in 3D
program: Godot
foldintro: yes
blurb: Build a 3D player from a CharacterBody3D with a capsule, give it Godot's Basic Movement script and a camera that follows behind, and walk and jump around a solid CSG floor. About 35 minutes.
---
You make a 3D player that walks with the arrow keys and jumps with **Space**, with a camera that rides along behind it. These steps are for Godot 4.6.

**Godot 3D series:** [1 Your first 3D scene](../g3d-1-first-3d-scene/) · [2 Spinning boxes](../g3d-2-spin/) · 3 Walk and jump in 3D (this lesson) · [4 Falling crates](../g3d-4-physics/) · [5 Collect and win](../g3d-5-collect-win/)

### About this lesson

- **Learning objective:** We are learning to build a 3D player with a physics body, collision and a following camera.
- **Prior knowledge:** [Godot 3D 2: Spinning Boxes](../g3d-2-spin/) and [Godot 2D 3: Run and Jump](../g2d-3-run-and-jump/) (the same Basic Movement idea, in 2D)
- **File you need:** your MyFirst2D project
- **Time:** about 35 minutes

### Success criteria

- I can make a solid floor with a CSGBox3D.
- I can build a player from a CharacterBody3D, a capsule mesh and a capsule collision shape.
- I can attach the 3D Basic Movement script and a camera that follows the player.
- I can walk and jump around the level.

### Key vocabulary

| Word | Meaning |
| --- | --- |
| **CSGBox3D** | A quick box for building levels. With **Use Collision** ticked, it's solid. |
| **CharacterBody3D** | The 3D version of CharacterBody2D: a body you move with code. |
| **CapsuleMesh** | A pill-shaped mesh, a common stand-in for a person. |
| **Child camera** | A camera placed under the player node, so it moves wherever the player goes. |

### Colour key

| Colour | Meaning |
| --- | --- |
| Green | Safe to change. No real effect on speed. |
| Amber | Raises the load a little. Fine at the values given. |
| Red | Use with caution. Big effect on speed or memory. |

This lesson has no amber or red settings.

### Where things are

Same places as in [Lesson 1](../g3d-1-first-3d-scene/): **Scene** dock (top-left), **Inspector** (right), the **⋮** menu in the 3D viewport toolbar, **Run Current Scene** ![Run Current Scene button: a clapper board with a play triangle](../../assets/godot/icon-run-current-scene.png) (F6, top-right).

```brief
Part 1 · A new level
1 · Level | New Scene · 3D Scene · rename Level · level3d.tscn | ⋮ Add Sun + Add Environment
Part 2 · Solid floor
2 · Floor | CSGBox3D Floor · Size 20 · 1 · 20 · Position y −0.5 | Use Collision ✓ · ramp: CSGBox3D 4 · 1 · 6 · Rotation x 20°
Part 3 · The player
3 · Player | CharacterBody3D Player · Position y 1 | MeshInstance3D CapsuleMesh · CollisionShape3D CapsuleShape3D
Part 4 · Script and camera
4 · Move | Attach Script · CharacterBody3D: Basic Movement | Camera3D under Player · 0 · 2 · 4 · Rotation x −20° · F6
Extra · Finished early? (optional)
Higher jump | JUMP_VELOCITY 7.0 | Platforms to climb
```

## Part 1 · A new level

1. Choose **Scene → New Scene**, click **3D Scene**, rename the root `Level` and save as `level3d.tscn`.
2. In the viewport's **⋮** menu, choose **Add Sun to Scene**, then **Add Environment to Scene** (as in [Lesson 1, Part 3](../g3d-1-first-3d-scene/#part3)).

- [ ] **level3d.tscn** has **Level**, **DirectionalLight3D** and **WorldEnvironment**

## Part 2 · Solid floor

| Node | Setting | Value |
| --- | --- | --- |
| **CSGBox3D** `Floor` | Size | `20`, `1`, `20` |
|  | Transform → Position | `0`, `-0.5`, `0` |
|  | Use Collision | ✓ |
| **CSGBox3D** `Ramp` | Size | `4`, `1`, `6` |
|  | Transform → Position | `4`, `0.5`, `-4` |
|  | Transform → Rotation | `20` °, `0` °, `0` ° |
|  | Use Collision | ✓ |

1. Click **Level** and add a child **CSGBox3D**. Rename it `Floor`. Set **Size** to `20`, `1`, `20` and **Position y** to `-0.5`, so its top is exactly at 0.
2. In the Inspector, tick **Use Collision**. Nothing changes on screen, but the floor is now solid.
3. Add another **CSGBox3D** named `Ramp` with the values in the table, and tick **Use Collision**. A tilted slab appears.

> **What changed:** **Use Collision** can't be seen in the editor. You'll see it in Part 4, when the player stands on the floor instead of falling through.

- [ ] A large floor slab and a tilted ramp, both with **Use Collision** ticked

## Part 3 · The player

| Node (under Level) | Setting | Value |
| --- | --- | --- |
| **CharacterBody3D** `Player` | Transform → Position | `0`, `1`, `0` |
| **MeshInstance3D** (under Player) | Mesh | New **CapsuleMesh** (radius 0.5, height 2: the defaults) |
| **CollisionShape3D** (under Player) | Shape | New **CapsuleShape3D** (the same defaults) |

1. Click **Level**, add a child **CharacterBody3D**, rename it `Player` and set **Position y** to `1`.
2. Add a child **MeshInstance3D** to Player and give it a **New CapsuleMesh**. A white pill stands on the floor.
3. Add a child **CollisionShape3D** to Player and give it a **New CapsuleShape3D**. A blue wire pill fits around the white one, and Player's warning triangle goes away.

- [ ] **Player** has a MeshInstance3D and a CollisionShape3D under it, with no warning triangle

## Part 4 · Script and camera

| Camera3D (under Player) → Transform | x | y | z |
| --- | --- | --- | --- |
| **Position** | `0` | `2` | `4` |
| **Rotation** | `-20` ° | `0` ° | `0` ° |

1. Click **Player**, click **Attach Script**, choose **Template → CharacterBody3D: Basic Movement**, name it `player3d.gd`, and click **Create**. Godot writes the movement script.
2. Click **Player** again and add a child **Camera3D**. Type the values from the table. The camera sits behind and above the player, looking down at it.
3. Choose **Scene → Save Scene** (Shortcut: Ctrl+S), then click **Run Current Scene** ![Run Current Scene button: a clapper board with a play triangle](../../assets/godot/icon-run-current-scene.png) (▶ with a clapper board, top-right; Shortcut: F6). Walk with the **arrow keys** and jump with **Space**. Walk up the ramp. The camera follows because it's a child of Player.

| Part of the script | What it does |
| --- | --- |
| `const SPEED = 5.0` | Walking speed, in metres per second |
| `const JUMP_VELOCITY = 4.5` | Jump strength. In 3D, **up is positive** y. |
| `var input_dir := Input.get_vector(...)` | Reads the arrow keys |
| `move_and_slide()` | Moves the player and stops it at walls and floors |

> **Pick the right one:** the template **CharacterBody3D: Basic Movement**, not the 2D one. In 3D, Godot uses metres, so the numbers are much smaller than in 2D.

- [ ] On F6, the player stands on the floor and the camera looks at it from behind
- [ ] Arrow keys walk, Space jumps, and the player can walk up the ramp

## Extra · Finished early?

Optional. Change `JUMP_VELOCITY` to `7.0`, then add a few more CSGBox3D platforms (Use Collision ✓) at different heights to climb.

## Troubleshooting

| Problem | Fix |
| --- | --- |
| The player falls forever | Tick **Use Collision** on the Floor, and make sure Player has a CollisionShape3D with a shape. |
| The game shows nothing or is dark | Check the Camera3D is **under Player**, and that you added the sun and environment. |
| The camera points at the sky | The camera's Rotation x must be **−20**, not 20. |
| The ramp is too steep to walk up | Lower its Rotation x to about `15`. |
| Left and right seem backwards | The camera must be behind the player at z `4` (positive). |
