---
title: Unity Basics 4: Physics and Prefabs
program: Unity
foldintro: yes
blurb: Add a Rigidbody so gravity drops a ball down a ramp, make it bouncy with a Physics Material, then turn it into a prefab and drop many copies. No code yet. About 30 minutes.
---
You make a ball fall, roll down a ramp and bounce, using Unity's physics with no code. Then you save it as a **prefab** and fill the scene with copies. These steps are for Unity 6 (6000.0.30f1).

**Unity Basics:** [1 The editor tour](../u-01-editor-tour/) · [2 GameObjects and Transform](../u-02-gameobjects/) · [3 Materials and colour](../u-03-materials/) · 4 Physics and prefabs (this lesson)

### About this lesson

- **Learning objective:** We are learning to use Rigidbody physics and to make reusable prefabs.
- **Prior knowledge:** [Unity Basics 3: Materials and Colour](../u-03-materials/) (making and applying materials)
- **File you need:** your MyFirstUnity project
- **Time:** about 30 minutes

### Success criteria

- I can add a Rigidbody so gravity moves an object in Play mode.
- I can make a ramp the ball rolls down.
- I can make a bouncy Physics Material and put it on the ball's collider.
- I can make a prefab and place several copies.

### Key vocabulary

| Word | Meaning |
| --- | --- |
| **Component** | One part of a GameObject, shown as a section in the Inspector (Transform, Mesh Renderer, Collider…). |
| **Collider** | The invisible shape a GameObject uses to bump into things. Unity's 3D objects come with one. |
| **Rigidbody** | A component that hands the object to the physics engine: gravity pulls it, and it can be pushed. |
| **Physics Material** | Sets how bouncy and slippery a collider is. |
| **Prefab** | A saved GameObject you can place many times. Changing the prefab changes every copy. |

### Colour key

| Colour | Meaning |
| --- | --- |
| Green | Safe to change. No real effect on speed. |
| Amber | Raises the load a little. Fine at the values given. |
| Red | Use with caution. Big effect on speed or memory. |

The **number of Rigidbodies** is amber: 20 bouncing balls is fine; hundreds can slow the game down. This lesson has no red settings.

### Where things are

| Thing | Where on the screen |
| --- | --- |
| **Add Component** button | Bottom of the Inspector |
| **Collider** sections (Box Collider, Sphere Collider) | In the Inspector, under Mesh Renderer |
| **Project** ![Project tab: a folder and the word Project](../../assets/unity/icon-tab-project.png) window, **Hierarchy** ![Hierarchy tab: a list and the word Hierarchy](../../assets/unity/icon-tab-hierarchy.png), **Play** ![Play button: a white triangle](../../assets/unity/icon-play.png) | Same places as in [Lesson 1](../u-01-editor-tour/) |

```brief
Part 1 · A falling ball
1 · Ball | Sphere Ball · Position 0 · 5 · −3 | Add Component → Rigidbody · Play: it falls
Part 2 · The ramp
2 · Ramp | Cube Ramp · Position 0 · 1 · −3 · Rotation 30 · 0 · 0 · Scale 2 · 0.2 · 4 | Play: the ball rolls off
Part 3 · Make it bouncy
3 · Bounce | Create → Physics Material Bouncy | Bounciness 0.9 · Bounce Combine Maximum · Sphere Collider → Material
Part 4 · Prefab
4 · Prefab | Drag Ball into Assets → blue cube icon | Drag 5 copies in · change the prefab · all change
Extra · Finished early? (optional)
Marble run | More ramps | Rotation 30 and −30
```

## Part 1 · A falling ball

| Ball → Transform | X | Y | Z |
| --- | --- | --- | --- |
| **Position** | 0 | `5` | `-3` |
| **Scale** | `0.5` | `0.5` | `0.5` |

1. Add a **GameObject → 3D Object → Sphere** and rename it `Ball`. Type the Transform values. A small ball hangs in the air.
2. Look at the Inspector: it already has a **Sphere Collider**.
3. Click **Add Component** (bottom of the Inspector), type `rigidbody` and click **Rigidbody**. A Rigidbody section appears with **Use Gravity** ticked.
4. Press **Play** ![Play button: a white triangle](../../assets/unity/icon-play.png). The ball falls and lands on the floor. Stop Play mode.

> **Pick the right one:** **Rigidbody**, not **Rigidbody 2D** (only for 2D games). The 2D one won't fall in a 3D scene.

- [ ] In Play mode, the ball falls and stops on the floor

## Part 2 · The ramp

| Ramp → Transform | X | Y | Z |
| --- | --- | --- | --- |
| **Position** | 0 | `1` | `-3` |
| **Rotation** | `30` | 0 | 0 |
| **Scale** | `2` | `0.2` | `4` |

1. Add a **Cube**, rename it `Ramp`, and type the values. A tilted board sits under the ball.
2. Drag your **Wood** material onto it.
3. Press **Play** ![Play button: a white triangle](../../assets/unity/icon-play.png). The ball lands on the ramp and rolls off the end. Stop.

- [ ] The ball lands on the ramp and rolls down it

## Part 3 · Make it bouncy

| Bouncy (Physics Material) | Value |
| --- | --- |
| **Dynamic Friction** | 0.6 (leave it) |
| **Static Friction** | 0.6 (leave it) |
| **Bounciness** | `0.9` |
| **Friction Combine** | Average (leave it) |
| **Bounce Combine** | **Maximum** |

1. In the Project window, right-click in **Materials** and choose **Create → Physics Material**. Name it `Bouncy` and set the values above.
2. Click **Ball**. Drag **Bouncy** into the **Material** slot of its **Sphere Collider**.
3. Press **Play** ![Play button: a white triangle](../../assets/unity/icon-play.png). The ball bounces several times before it rolls away. Stop.

> **Bounce Combine: Maximum** means the bounciest of the two things touching wins, so the ball bounces even on the plain floor.

- [ ] In Play mode, the ball bounces high off the ramp and the floor

## Part 4 · Prefab

1. Drag **Ball** from the Hierarchy into the **Assets** folder in the Project window. A **Ball** prefab appears with a blue cube icon, and Ball turns blue in the Hierarchy.
2. Drag the **Ball** prefab into the Scene view five times, at different spots above the ramp and floor (Position Y about `5`).
3. Double-click the prefab in the Project window. It opens on its own. Give it a different material (for example **Metal**), then click the **<** arrow at the top-left of the Hierarchy to go back. Every ball changed.
4. Press **Play** ![Play button: a white triangle](../../assets/unity/icon-play.png) and watch them all bounce. Stop and save (**Ctrl+S**).

- [ ] A **Ball** prefab with a blue icon is in Assets
- [ ] Changing the prefab changed every ball in the scene

## Extra · Finished early?

Optional. A marble run: copy the ramp (Ctrl+D) and stack ramps with Rotation X `30` and `-30` so the ball zigzags down.

## Troubleshooting

| Problem | Fix |
| --- | --- |
| The ball doesn't fall | Add a **Rigidbody** (not Rigidbody 2D), and check **Use Gravity** is ticked. |
| The ball falls through the floor | The Floor needs its **Mesh Collider**; don't remove it. |
| It doesn't bounce | Put **Bouncy** in the **Sphere Collider's Material** slot, not the Mesh Renderer. |
| Changing one ball didn't change the others | Change the **prefab** (double-click it in Assets), not one ball in the scene. |
| Everything reset when I stopped Play | Changes made in Play mode don't stay. Stop first, then change. |
