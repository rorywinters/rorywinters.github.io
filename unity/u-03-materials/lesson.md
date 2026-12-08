---
title: Unity Basics 3: Materials and Colour
program: Unity
foldintro: yes
blurb: Make URP Lit materials in the Project window, set their Base Map colour, Metallic and Smoothness, drag them onto your table and floor, and add a coloured Point Light. About 25 minutes.
---
You make **materials** to colour your table and floor, try a shiny metal, and add a coloured lamp. These steps are for Unity 6 (6000.0.30f1).

**Unity Basics:** [1 The editor tour](../u-01-editor-tour/) · [2 GameObjects and Transform](../u-02-gameobjects/) · 3 Materials and colour (this lesson) · [4 Physics and prefabs](../u-04-physics-prefabs/)

### About this lesson

- **Learning objective:** We are learning to make materials and lights to change how a scene looks.
- **Prior knowledge:** [Unity Basics 2: GameObjects and Transform](../u-02-gameobjects/) (the table and floor)
- **File you need:** your MyFirstUnity project
- **Time:** about 25 minutes

### Success criteria

- I can make a folder and a material in the Project window.
- I can set a material's colour, metal and shine, and put it on objects.
- I can add a Point Light and change its colour, range and intensity.

### Key vocabulary

| Word | Meaning |
| --- | --- |
| **Asset** | A file in the Project window: a material, a script, a model, a sound. |
| **Material** | The look of a surface. One material can go on many objects. |
| **Base Map** | The main colour of a material. |
| **Metallic** | 0 looks like plastic or wood; 1 looks like metal. |
| **Smoothness** | 0 is rough and dull; 1 is smooth and shiny. |
| **Point Light** | A light that shines in every direction from one spot, like a light bulb. |

### Colour key

| Colour | Meaning |
| --- | --- |
| Green | Safe to change. No real effect on speed. |
| Amber | Raises the load a little. Fine at the values given. |
| Red | Use with caution. Big effect on speed or memory. |

The Point Light's **Shadow Type** is amber: shadows from many point lights cost speed. One is fine. This lesson has no red settings.

### Where things are

| Thing | Where on the screen |
| --- | --- |
| **Project** ![Project tab: a folder and the word Project](../../assets/unity/icon-tab-project.png) window → **Assets** folder | Bottom of the editor |
| **Create** menu | Right-click an empty spot in the Project window |
| Material settings | **Inspector** ![Inspector tab: an i and the word Inspector](../../assets/unity/icon-tab-inspector.png), when the material is selected in the Project window |

```brief
Part 1 · Make the materials
1 · Materials | Assets → Create → Folder Materials | Create → Material · Wood · Base Map #8B5A2B · Floor_Mat #6E8B3D
Part 2 · Put them on
2 · Apply | Drag Wood onto TableTop + legs | Drag Floor_Mat onto Floor
Part 3 · Shiny metal
3 · Metal | Material Metal · Base Map #C0C0C0 | Metallic 1 · Smoothness 0.8 · onto a Sphere
Part 4 · A coloured lamp
4 · Light | GameObject → Light → Point Light · Position 0 · 2 · 0 | Color #FFB347 · Range 6 · Intensity 3
Extra · Finished early? (optional)
Glow | Emission ✓ · #00E5FF | A glowing cube
```

## Part 1 · Make the materials

| Material | Base Map colour |
| --- | --- |
| `Wood` | **#8B5A2B** |
| `Floor_Mat` | **#6E8B3D** |

1. In the **Project** ![Project tab: a folder and the word Project](../../assets/unity/icon-tab-project.png) window, click **Assets**. Right-click an empty spot and choose **Create → Folder**. Name it `Materials` and double-click it.
2. Right-click inside **Materials** and choose **Create → Material**. Name it `Wood`. A white ball icon appears.
3. With **Wood** selected, look at the Inspector. Its shader is **Universal Render Pipeline/Lit**. Click the white colour box beside **Base Map**. In the colour picker, click the **Hexadecimal** box, paste the code (click **#8B5A2B** on this page to copy it, then **Ctrl+V**) and press **Enter**. If the box won't take the **#**, delete it. Close the picker. The ball turns brown.
4. Make a second material, `Floor_Mat`, with **6E8B3D** (grassy green).

> **Pick the right one:** **Create → Material**, not **Physics Material** or **Material Variant**.

- [ ] A **Materials** folder with a brown **Wood** and a green **Floor_Mat**

## Part 2 · Put them on

1. Drag **Wood** from the Project window onto **TableTop** in the Scene view. The top turns brown.
2. Drag **Wood** onto each leg. (Or drag it onto each leg's name in the Hierarchy.)
3. Drag **Floor_Mat** onto the **Floor**. It turns green.

- [ ] A brown table on a green floor

## Part 3 · Shiny metal

| Metal material | Value |
| --- | --- |
| **Base Map** | **#C0C0C0** (silver) |
| **Metallic** | `1` |
| **Smoothness** | `0.8` |

1. Make a material called `Metal` with the values above.
2. Add a **GameObject → 3D Object → Sphere**, set its **Position** to `0`, `1.3`, `0` so it sits on the table, and drag **Metal** onto it. It reflects the sky like a steel ball.
3. Try **Smoothness** `0.2`. It goes dull. Put it back to `0.8`.

- [ ] A shiny silver ball sitting on the table

## Part 4 · A coloured lamp

| Point Light | Value |
| --- | --- |
| **Position** | `0`, `2`, `0` |
| **Color** | **#FFB347** (warm orange) |
| **Range** | `6` |
| **Intensity** | `3` |
| **Shadow Type** (amber) | Soft Shadows |

1. Choose **GameObject → Light → Point Light**. Set it from the table. An orange glow lights the table from above.
2. Press **Play** ![Play button: a white triangle](../../assets/unity/icon-play.png) to see it in the Game view, then stop. Save (**Ctrl+S**).

- [ ] The table is lit with a warm orange glow from above

## Extra · Finished early?

Optional. A glowing cube. Make a material, tick **Emission**, set the Emission colour to **#00E5FF** and put it on a small cube.

## Troubleshooting

| Problem | Fix |
| --- | --- |
| Objects turn bright pink | The material uses the wrong shader. Set **Shader** to **Universal Render Pipeline/Lit**. |
| Dragging the material does nothing | Drop it right on the object in the Scene view, or on its name in the Hierarchy. |
| The colour won't paste | Click inside the **Hexadecimal** box first, select what's there, then paste. |
| The lamp makes no difference | Raise **Intensity** or **Range**, and check it's above the table. |
