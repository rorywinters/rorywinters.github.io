---
title: Godot 3D 4: Falling Crates
program: Godot
foldintro: yes
blurb: Make a crate scene from a RigidBody3D so gravity drops it, stack copies into a tower, and knock it over with a bouncy ball given a starting speed and a PhysicsMaterial. About 30 minutes.
---
You make crates that fall and tumble with real physics, stack them into a tower, and knock it down with a bouncy ball. No code in this one. These steps are for Godot 4.6.

**Godot 3D series:** [1 Your first 3D scene](../g3d-1-first-3d-scene/) · [2 Spinning boxes](../g3d-2-spin/) · [3 Walk and jump in 3D](../g3d-3-walk-jump/) · 4 Falling crates (this lesson) · [5 Collect and win](../g3d-5-collect-win/)

### About this lesson

- **Learning objective:** We are learning to let the physics engine move objects with gravity, mass and bounce.
- **Prior knowledge:** [Godot 3D 3: Walk and Jump in 3D](../g3d-3-walk-jump/) (level3d.tscn, CSG floor with Use Collision, collision shapes)
- **File you need:** your MyFirst2D project
- **Time:** about 30 minutes

### Success criteria

- I can build a crate scene from a RigidBody3D with a mesh and a collision shape.
- I can stack crate instances and watch them fall in the game.
- I can launch a bouncy ball with a starting speed and a PhysicsMaterial.

### Key vocabulary

| Word | Meaning |
| --- | --- |
| **RigidBody3D** | A body the physics engine moves: gravity pulls it, and it bounces and tumbles when hit. |
| **Mass** | How heavy a rigid body is, in kilograms. Heavier things are harder to push. |
| **Linear Velocity** | A rigid body's speed and direction, in metres per second. |
| **PhysicsMaterial** | Sets how bouncy and slippery a body is. |
| **Bounce** | 0 means no bounce, 1 means it bounces back as high as it fell. |

### Colour key

| Colour | Meaning |
| --- | --- |
| Green | Safe to change. No real effect on speed. |
| Amber | Raises the load a little. Fine at the values given. |
| Red | Use with caution. Big effect on speed or memory. |

The **number of crates** is amber: each one adds physics work. 10 to 20 is fine; a few hundred can slow the game. This lesson has no red settings.

### Where things are

Same places as in [Lesson 3](../g3d-3-walk-jump/): **Scene** dock, **FileSystem**, **Inspector**, **Run Current Scene** ![Run Current Scene button: a clapper board with a play triangle](../../assets/godot/icon-run-current-scene.png) (F6).

```brief
Part 1 · The crate scene
1 · Crate | New Scene · Other Node → RigidBody3D · rename Crate | BoxMesh · Albedo #A0682E · CollisionShape3D BoxShape3D · crate.tscn
Part 2 · Stack a tower
2 · Tower | level3d.tscn · 6 crates · y 0.5 · 1.5 · 2.5 | F6 · they settle
Part 3 · Bouncy ball
3 · Ball | RigidBody3D Ball · SphereMesh · SphereShape3D | Linear Velocity z −12 · PhysicsMaterial Bounce 0.8 · F6
Extra · Finished early? (optional)
Heavy ball | Mass 10 | Knocks the tower further
```

## Part 1 · The crate scene

| Node | Setting | Value |
| --- | --- | --- |
| **RigidBody3D** (root, rename `Crate`) | Mass | 1 kg (leave it) |
| **MeshInstance3D** (under Crate) | Mesh | New **BoxMesh** (1 m) |
| BoxMesh → Material → Albedo | Color | **#A0682E** (wood brown) |
| **CollisionShape3D** (under Crate) | Shape | New **BoxShape3D** (1 m) |

1. Choose **Scene → New Scene**. Click **Other Node**, find **RigidBody3D** and click **Create**. Rename it `Crate`.
2. Add a child **MeshInstance3D** with a **New BoxMesh**. Give the BoxMesh a **New StandardMaterial3D** with **Albedo Color** **#A0682E**. A brown box appears.
3. Add a child **CollisionShape3D** to Crate with a **New BoxShape3D**. The blue wire box fits the brown one.
4. Save as `crate.tscn`.

> **Pick the right one:** **RigidBody3D**, not **StaticBody3D** (never moves) or **CharacterBody3D** (only moves when code tells it to).

- [ ] crate.tscn has **Crate** (RigidBody3D) with a brown box and a matching collision shape

## Part 2 · Stack a tower

| Crate instance | x | y | z |
| --- | --- | --- | --- |
| Bottom row (3) | `-1.1`, `0`, `1.1` | `0.5` | `-6` |
| Middle row (2) | `-0.55`, `0.55` | `1.5` | `-6` |
| Top (1) | `0` | `2.5` | `-6` |

1. Open **level3d.tscn**. Drag **crate.tscn** from the FileSystem into the viewport six times.
2. Set each crate's **Position** from the table. They make a small pyramid in front of the player.
3. Click **Run Current Scene** ![Run Current Scene button: a clapper board with a play triangle](../../assets/godot/icon-run-current-scene.png) (▶ with a clapper board, top-right; Shortcut: F6). The crates settle onto each other. Walk into them with your player: the player bumps them but can't push them far, because a CharacterBody3D isn't moved by physics.

- [ ] Six crates in a pyramid that stays standing on F6

## Part 3 · Bouncy ball

| Node | Setting | Value |
| --- | --- | --- |
| **RigidBody3D** `Ball` | Transform → Position | `0`, `1`, `2` |
|  | Linear → Velocity | `0`, `0`, `-12` |
|  | Physics Material Override | New **PhysicsMaterial**, **Bounce** `0.8` |
| **MeshInstance3D** (under Ball) | Mesh | New **SphereMesh** (radius 0.5), Albedo **#2F7DE1** |
| **CollisionShape3D** (under Ball) | Shape | New **SphereShape3D** (radius 0.5) |

1. In level3d.tscn, click **Level** and add a **RigidBody3D**. Rename it `Ball` and set **Position** to `0`, `1`, `2`.
2. Give it a child **MeshInstance3D** with a blue **SphereMesh** and a child **CollisionShape3D** with a **SphereShape3D**.
3. Click **Ball**. In the Inspector, open **Linear** and set **Velocity z** to `-12`. That's 12 m per second, straight at the tower.
4. Click **Physics Material Override → <empty> → New PhysicsMaterial**. Click it and set **Bounce** to `0.8`.
5. Click **Run Current Scene** ![Run Current Scene button: a clapper board with a play triangle](../../assets/godot/icon-run-current-scene.png) (top-right; Shortcut: F6). The ball flies into the tower and knocks the crates flying, then bounces around.

- [ ] On F6, the ball flies into the tower and knocks it down

## Extra · Finished early?

Optional. Set the Ball's **Mass** to `10` and run it again. The heavier ball sends the crates further.

## Troubleshooting

| Problem | Fix |
| --- | --- |
| Crates fall through the floor | Floor needs **Use Collision** ticked, and each crate needs its CollisionShape3D. |
| The tower falls over by itself | Crates are overlapping. Check the positions in the table; gaps of 0.1 are fine. |
| The ball just drops | Set **Linear → Velocity z** to `-12` on the Ball (the RigidBody3D, not its mesh). |
| The ball misses | Its x must be `0` to line up with the tower. |
| No bounce | Set **Bounce** inside the PhysicsMaterial, on the Ball. |
