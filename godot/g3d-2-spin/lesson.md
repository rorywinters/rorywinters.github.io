---
title: Godot 3D 2: Spinning Boxes
program: Godot
foldintro: yes
blurb: Make the red box spin with a three-line script, then add an @export variable so each copy can spin at its own speed, set right in the Inspector. About 20 minutes.
---
You make your red box spin, then make the speed a setting in the **Inspector**, so three boxes can spin at three different speeds. These steps are for Godot 4.6.

**Godot 3D series:** [1 Your first 3D scene](../g3d-1-first-3d-scene/) · 2 Spinning boxes (this lesson) · [3 Walk and jump in 3D](../g3d-3-walk-jump/) · [4 Falling crates](../g3d-4-physics/) · [5 Collect and win](../g3d-5-collect-win/)

### About this lesson

- **Learning objective:** We are learning to rotate a 3D node in code and to show a script variable in the Inspector.
- **Prior knowledge:** [Godot 3D 1: Your First 3D Scene](../g3d-1-first-3d-scene/) (world.tscn with a floor, a red Box, a sun, a sky and a camera)
- **File you need:** your MyFirst2D project with world.tscn
- **Time:** about 20 minutes

### Success criteria

- I can write a script that spins a box around the Y axis.
- I can use @export so a variable shows in the Inspector.
- I can give three copies three different speeds and see them in the game.

### Key vocabulary

| Word | Meaning |
| --- | --- |
| **rotate_y()** | Turns a 3D node around its up-and-down Y axis. |
| **Radian** | Godot's unit for angles in code. 1 radian is about 57°, and a full turn is about 6.28. |
| **@export** | Put in front of a `var`, it shows the variable in the Inspector so you can change it there. |
| **Duplicate** | Makes a copy of a node, its script and settings included (Shortcut: Ctrl+D). |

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
| **Script Variables** | Top of the **Inspector** when a node with an @export variable is selected |
| **Scene**, **Inspector**, **Attach Script**, **Run Current Scene** ![Run Current Scene button: a clapper board with a play triangle](../../assets/godot/icon-run-current-scene.png) (F6) | Same places as in [Lesson 1](../g3d-1-first-3d-scene/) |

```brief
Part 1 · Spin it
1 · Script | Box → Attach Script · spin.gd | func _process(delta): rotate_y(2 * delta)
Part 2 · Speed in the Inspector
2 · Export | @export var spin_speed = 2.0 | rotate_y(spin_speed * delta)
Part 3 · Three speeds
3 · Copies | Ctrl+D × 2 · x −3 and 3 | Spin Speed 0.5 · 2 · −4 · F6
Extra · Finished early? (optional)
Tumble | rotate_x(spin_speed * delta) | Rolls and spins
```

## Part 1 · Spin it

1. Open **world.tscn**. Click **Box**, click **Attach Script**, leave **Object: Empty**, name it `spin.gd` and click **Create**.
2. Type the code so it matches this box, then save:

```gdscript
extends MeshInstance3D

func _process(delta):
	rotate_y(2 * delta)
```

3. Click **Run Current Scene** ![Run Current Scene button: a clapper board with a play triangle](../../assets/godot/icon-run-current-scene.png) (▶ with a clapper board, top-right; Shortcut: F6). The box spins on the spot, about a third of a turn every second.

- [ ] On F6, the red box spins around its up-and-down axis

## Part 2 · Speed in the Inspector

1. Change the script so it matches this box, then save:

```gdscript
extends MeshInstance3D

@export var spin_speed = 2.0

func _process(delta):
	rotate_y(spin_speed * delta)
```

2. Click **Box** in the Scene dock. At the top of the Inspector, a new **Spin Speed** box shows **2**. Godot turns `spin_speed` into the nicer name **Spin Speed**.

- [ ] **Spin Speed** shows in the Inspector for Box

## Part 3 · Three speeds

| Box | Position x | Spin Speed |
| --- | --- | --- |
| **Box** | `0` | `0.5` |
| **Box2** | `-3` | `2` |
| **Box3** | `3` | `-4` (spins the other way) |

1. Right-click **Box** and choose **Duplicate** ![Duplicate in the right-click menu](../../assets/godot/menu-item-duplicate.png) (Shortcut: Ctrl+D). Do it twice. **Box2** and **Box3** appear. They're all in the same spot.
2. Set each one's **Position x** and **Spin Speed** from the table.
3. Click **Run Current Scene** ![Run Current Scene button: a clapper board with a play triangle](../../assets/godot/icon-run-current-scene.png) (top-right; Shortcut: F6). One spins slowly, one at normal speed, and one fast the other way.

- [ ] Three boxes side by side
- [ ] On F6, they spin at three different speeds, one backwards

## Extra · Finished early?

Optional. Add `rotate_x(spin_speed * delta)` as another line in `_process`, indented the same. The boxes roll over as they spin.

## Troubleshooting

| Problem | Fix |
| --- | --- |
| No Spin Speed in the Inspector | Check `@export` is at the start of the `var` line, save, then click Box again. |
| All boxes spin at the same speed | You changed the number in the script. Change **Spin Speed** in the Inspector on each box. |
| The box spins way too fast | Use small numbers. 6 is about one full turn per second. |
| "Mixed use of tabs and spaces" | **Edit → Indentation → Convert Indent to Tabs**, then save. |
