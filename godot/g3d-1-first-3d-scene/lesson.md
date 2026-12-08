---
title: Godot 3D 1: Your First 3D Scene
program: Godot
foldintro: yes
blurb: Build a 3D scene in Godot: a floor and a coloured box from MeshInstance3D nodes, a sun and sky so it's lit in the game, and a camera to see it through. Move around the 3D view and run it. About 30 minutes.
---
You build your first **3D** scene: a floor, a red box, a sun, a sky and a camera, then run it. These steps are for Godot 4.6.

**Godot 3D series:** 1 Your first 3D scene (this lesson) · [2 Spinning boxes](../g3d-2-spin/) · [3 Walk and jump in 3D](../g3d-3-walk-jump/) · [4 Falling crates](../g3d-4-physics/) · [5 Collect and win](../g3d-5-collect-win/)

### About this lesson

- **Learning objective:** We are learning to build, light and view a simple 3D scene in Godot.
- **Prior knowledge:** [Godot 2D 5: Keep Score](../g2d-5-score/) (nodes, the Scene dock, the Inspector, running a scene). 3D uses the same ideas with one more axis.
- **File you need:** your MyFirst2D project (3D scenes can go in the same project)
- **Time:** about 30 minutes

### Success criteria

- I can move around the 3D viewport.
- I can make shapes with MeshInstance3D and colour them with a material.
- I can add a sun and an environment so the game is lit.
- I can add a camera and run the 3D scene.

### Key vocabulary

| Word | Meaning |
| --- | --- |
| **Node3D** ![Node3D icon: a red circle](../../assets/godot/icon-node-3d.png) | The basic 3D node. Its root is the top of a 3D scene. |
| **MeshInstance3D** | A node that shows a 3D shape (a **mesh**), like a box or a plane. |
| **Material** | The look of a surface: its colour, shine and roughness. |
| **DirectionalLight3D** | A light like the sun: it lights everything from one direction. |
| **WorldEnvironment** | Sets the sky and the background light of the scene. |
| **Camera3D** | The game sees the scene through this. |
| **Metre** | In 3D, Godot measures in metres. A new box is 1 m on each side. |

### Colour key

| Colour | Meaning |
| --- | --- |
| Green | Safe to change. No real effect on speed. |
| Amber | Raises the load a little. Fine at the values given. |
| Red | Use with caution. Big effect on speed or memory. |

**Shadow** on the sun is amber: it costs a little speed, but it's fine here. This lesson has no red settings.

### Where things are

| Thing | Where on the screen |
| --- | --- |
| **3D** main screen button | Top middle, beside 2D |
| **Sun** and **globe** buttons, and the **⋮** menu beside them | 3D viewport toolbar, along the top of the viewport |
| **Transform** tools: Move (W), Rotate (E), Scale (R) | 3D viewport toolbar, top-left |
| **Scene**, **FileSystem**, **Inspector**, **Run Current Scene** ![Run Current Scene button: a clapper board with a play triangle](../../assets/godot/icon-run-current-scene.png) (F6) | Same places as in the 2D lessons |

```brief
Part 1 · New 3D scene
1 · World | Scene → New Scene · 3D Scene · rename World | Save world.tscn · right-drag + WASD to fly
Part 2 · Floor and box
2A · Floor | MeshInstance3D Floor · New PlaneMesh | Size 20 × 20
2B · Box | MeshInstance3D Box · New BoxMesh · Position 0 · 0.5 · 0 | Material: New StandardMaterial3D · Albedo #D93A3A
Part 3 · Light and sky
3 · Sun + sky | ⋮ → Add Sun to Scene | ⋮ → Add Environment to Scene
Part 4 · Camera and run
4 · Camera | Camera3D · Position 0 · 2 · 5 · Rotation x −20° | F6
Extra · Finished early? (optional)
Snowman | 3 SphereMesh · 0.6 · 0.45 · 0.3 radius | White · orange cone nose
```

## Part 1 · New 3D scene

| To do this in the 3D viewport | Do this |
| --- | --- |
| Look around and fly | Hold the **right mouse button**, move the mouse, and press **W A S D** |
| Orbit around the middle | Hold the **middle mouse button** and drag |
| Zoom | Scroll the mouse wheel |
| Frame the selected node | Press **F** |

1. Open **MyFirst2D**. Choose **Scene → New Scene**. In the **Scene** dock, click **3D Scene**. The main screen switches to **3D**.
2. Rename **Node3D** ![Node3D icon: a red circle](../../assets/godot/icon-node-3d.png) to `World` and save as `world.tscn`.
3. Hold the right mouse button in the viewport and press **W**, **A**, **S** and **D** to fly around. The red, green and blue lines are the **X**, **Y** and **Z** axes. **Y** (green) points up.

- [ ] **world.tscn** is open with **World** as the root
- [ ] You can fly around the 3D view

## Part 2 · Floor and box

### 2A · The floor

| Floor (MeshInstance3D) | Setting | Value |
| --- | --- | --- |
| **Mesh** | | New **PlaneMesh** |
| PlaneMesh | Size | `20`, `20` m |

1. Click **World** and add a child **MeshInstance3D**. Rename it `Floor`.
2. In the Inspector, click **Mesh → <empty>** and choose **New PlaneMesh**. A flat square appears.
3. Click **PlaneMesh** to open it and set **Size** to `20` and `20`. The floor gets much bigger.

### 2B · The box

| Box (MeshInstance3D) | Setting | Value |
| --- | --- | --- |
| **Mesh** | | New **BoxMesh** |
| **Transform** | Position | `0`, `0.5`, `0` |
| BoxMesh → **Material** | | New **StandardMaterial3D** |
| StandardMaterial3D → **Albedo** | Color | **#D93A3A** (red) |

1. Click **World** and add another **MeshInstance3D**. Rename it `Box` and give it a **New BoxMesh**. Half of it is under the floor.
2. Set **Transform → Position** to `0`, `0.5`, `0`. The box sits on the floor (it's 1 m tall, so its middle is at 0.5 m).
3. Click **BoxMesh** to open it. Click **Material → <empty>** and choose **New StandardMaterial3D**. Click the material to open it, open **Albedo**, click the **Color** swatch, and paste **#D93A3A**. The box turns red.

> **Pick the right one:** **MeshInstance3D**, not **MeshInstance2D** or **MultiMeshInstance3D**.

- [ ] A large floor with a red 1 m box sitting on it

## Part 3 · Light and sky

| DirectionalLight3D (added for you) | Value |
| --- | --- |
| **Shadow** (amber) | On |

The viewport has a **preview** sun and sky, but they don't show up in the game. Add real ones:

1. In the 3D viewport toolbar, click the **⋮** menu beside the sun and globe buttons and choose **Add Sun to Scene**. A **DirectionalLight3D** appears in the Scene dock.
2. Open the **⋮** menu again and choose **Add Environment to Scene**. A **WorldEnvironment** appears. The scene looks the same as before, but now the game will have the light and sky too.

- [ ] The Scene dock shows **DirectionalLight3D** and **WorldEnvironment**

## Part 4 · Camera and run

| Camera3D → Transform | x | y | z |
| --- | --- | --- | --- |
| **Position** | `0` | `2` | `5` |
| **Rotation** | `-20` ° | `0` ° | `0` ° |

1. Click **World**, add a child **Camera3D**, and type the Position and Rotation from the table. A purple camera shape points at the box.
2. Tick **Preview** at the top-left of the viewport (it appears when the camera is selected) to look through the camera. Untick it again.
3. Choose **Scene → Save Scene** (Shortcut: Ctrl+S), then click **Run Current Scene** ![Run Current Scene button: a clapper board with a play triangle](../../assets/godot/icon-run-current-scene.png) (▶ with a clapper board, top-right; Shortcut: F6). A game window shows the red box on the floor, lit by the sun, with a sky behind.

- [ ] On F6, the game shows a lit red box on a floor with a sky

## Extra · Finished early?

Optional. A snowman from three spheres.

| Ball | SphereMesh Radius / Height | Position y |
| --- | --- | --- |
| Bottom | `0.6` / `1.2` | `0.6` |
| Middle | `0.45` / `0.9` | `1.6` |
| Head | `0.3` / `0.6` | `2.3` |

Give them a white material (**#FFFFFF**), set x to `3`, and add an orange **CylinderMesh** nose (Top Radius `0`, so it's a cone).

## Troubleshooting

| Problem | Fix |
| --- | --- |
| The game is dark grey with no sky | Do Part 3: **Add Sun to Scene** and **Add Environment to Scene**. |
| The game window shows nothing | There's no Camera3D, or it points away. Use the values from Part 4. |
| The box is half under the floor | Position y must be `0.5`. |
| I can't see the ⋮ menu | Make the editor window wider; it's at the right end of the viewport's toolbar. |
| WASD moves an object instead of flying | Hold the **right** mouse button while pressing WASD. |
