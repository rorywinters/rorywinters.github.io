---
title: A Rainbow Prism with Glass Dispersion
program: Blender 5.3
foldintro: yes
blurb: Cycles in Blender 5.3 can split light into colours. Make a glass prism, shine a narrow spotlight through it, and catch the rainbow on a wall. About 15 minutes.
---
Real glass bends each colour of light a different amount, so a prism splits white light into a rainbow. That is **dispersion**, and Cycles in Blender 5.3 can now do it for real. You build a glass prism, aim a narrow spotlight through it in a dark room, and catch the rainbow on a white wall. These steps are for Blender 5.3.

**The Blender 5.3 series:** [Interface 0 · Make an H Two Different Ways](../s01-sidebar-search-outliner/) · [Interface 1 · Create a Snowman: the Move, Scale and Transform Tools](../b01-snowman/) · [Rigging 0 · A Swaying Candle Flame](../r00-candle-flame/) · [Rigging 1 · An Inflatable Tube Man](../r01-tube-man/) · [Rigging 2 · A Swimming Piranha](../r02-piranha-swim/) · [Rigging 3 · A Walking Spider](../r03-spider-walk/) · [Rigging 4 · Spider Control Circles](../r04-spider-control-circles/) · [Rigging 5 · Linked Legs: the Spider Walks in a Straight Line](../r05-spider-linked-legs-walk/) · [Interface and Modelling 0 · The New Quad Sphere](../s02-quad-sphere/) · [Interface and Modelling 1 · Exact Sizes in Edit Mode and Snapping to Origins](../s03-edit-dimensions-snap-origin/) · [Interface and Modelling 2 · Round Windows with Built-in Loop Tools](../s04-round-window-looptools/) · [Interface and Modelling 3 · Sticky Notes for Your Nodes: the Comment Node](../s11-comment-node-notes/) · [Effects and Editing 0 · Glow with Scene Effects: Bloom and Vignette](../s05-bloom-vignette-effects/) · [Effects and Editing 1 · A Film Look: Grain, Chromatic Aberration and Effect Order](../s06-film-look-effect-order/) · [Effects and Editing 2 · Make Your Own Scene Effect](../s20-make-your-own-scene-effect/) · [Effects and Editing 3 · Ripple Editing in the Video Sequencer](../s07-ripple-editing/) · [Grease Pencil Drawing 0 · Grease Pencil: Fix Lines Without Leaving Draw Mode](../s15-grease-pencil-edit-while-drawing/) · [Grease Pencil Drawing 1 · Grease Pencil: The Carver Cookie Cutter](../s16-grease-pencil-carver/) · [Grease Pencil Drawing 2 · Grease Pencil: Fill Many Spaces and Gradient Colours](../s17-grease-pencil-multi-fill-gradient/) · [Cameras, Light and Shading 0 · Clay Renders with Ray-Traced Shadows in Solid Mode](../s12-clay-shadows-solid-mode/) · [Cameras, Light and Shading 1 · A Sunset with the Sky Texture Sun](../s13-sunset-sky-sun-disc/) · [Cameras, Light and Shading 2 · Real-Time Cycles with the DLSS Denoiser](../s14-realtime-cycles-dlss/) · [Cameras, Light and Shading 3 · Fisheye and 360° Shots in EEVEE](../s08-eevee-fisheye-360/) · Cameras, Light and Shading 4 · A Rainbow Prism with Glass Dispersion (this lesson) · [Cameras, Light and Shading 5 · Frosted, Streaky Glass with Anisotropy](../s18-frosted-streaky-glass/) · [Cameras, Light and Shading 6 · Cartoon Shading with Material Lighting Nodes](../s10-toon-shading-light-nodes/) · [Animation 0 · Copy Animation from One Object to Another](../s19-copy-world-space-animation/) · [Animation 1 · Fix a Flipping Spin by Converting Rotation Modes](../s21-convert-rotation-modes/) · [Animation 2 · Spell Book 1 (Simple): Open the Cover and Light the Words](../s23-spell-book-open-glow/) · [Animation 3 · Spell Book 2 (Intermediate): Writing That Lights Up Letter by Letter](../s24-spell-book-write-on/) · [Animation 4 · Spell Book 3 (Expert): One Magic Dial, Drivers and a Rising Rune Circle](../s25-spell-book-magic-drivers/) · [Simulation and Geometry Nodes 0 · Waving Canadian Flag](../b02-waving-canadian-flag/)

### About this lesson

- **Learning objective:** We are learning to make glass split light into colours with dispersion in Cycles.
- **Prior knowledge:** [Fisheye and 360° Shots](../s08-eevee-fisheye-360/) (Blender 5.3, cameras and renders)
- **File you need:** none. Start a new General file.
- **Time:** about 15 minutes

### Success criteria

- I can model a triangular prism and give it a clear glass material.
- I can light a dark scene with one narrow spotlight through the prism.
- I can turn on dispersion and render a rainbow in Cycles.

### Key vocabulary

| Word | Meaning |
| --- | --- |
| **Refraction** | Light bending as it goes into or out of glass or water. |
| **IOR** | Index of refraction: how strongly a material bends light. Glass is about 1.5. |
| **Dispersion** | Each colour bending a different amount, which splits white light into a rainbow. |
| **Abbe number** | A glass's dispersion number. A lower number spreads the colours more. |
| **Cycles** | Blender's slower, more realistic render engine that traces light rays. |

### Colour key

| Colour | Meaning |
| --- | --- |
| Green | Safe to change. No real effect on speed. |
| Amber | Raises the load a little. Fine at the values given. |
| Red | Use with caution. Big effect on speed or memory. |

**Render Samples** (Part 3) is amber: `256` is fine; 1000+ takes a long time. **Transmission Dispersion Scale** is green.

### Where things are

| Thing | Where on the screen |
| --- | --- |
| **Render Properties** ![Render Properties icon: a camera back](../../assets/blender/icon-render-properties.png) | Properties editor, near the top |
| **World Properties** | Properties editor, the red globe icon |
| **Material Properties** ![Material Properties icon](../../assets/blender5.3/icon-tab-material.png) | Properties editor, the red ball icon |
| **Object Data Properties** for a light | Properties editor, the green light bulb, with the light selected |

```brief
Part 1 · Room and prism
1A · Room | File → New → General · delete Cube · Plane Scale 6 (floor) · Plane: Z 3 · Y 4 · Rotation X 90 (wall)
1B · Prism | Add → Mesh → Cylinder · Vertices 3 · Radius 0.5 · Depth 1.2 · Z 0.6
1C · Glass | Material · Transmission Weight 1 · Roughness 0 · IOR 1.5
Part 2 · Dark room, one beam
2A · Dark | World Color #000000 · delete the Light
2B · Spot | Add → Light → Spot · X −3 · Z 0.6 · aim at prism · Power 2000 W · Spot Size 4° · Radius 0
Part 3 · Rainbow
3A · Cycles | Render Engine Cycles · Samples 256 (amber)
3B · Disperse | Prism material · Transmission Dispersion Scale 1 · Abbe Number 20 | F12 · save rainbow.png
Extra · Finished early? (optional)
Abbe | Abbe 10 vs 40 · DLSS denoiser in the viewport on NVIDIA laptops
```

## Part 1 · Room and prism

### 1A · A floor and a wall

| Object | Settings |
| --- | --- |
| Floor (Plane) | Scale `6`, `6`, `6` |
| Wall (Plane) | Location X `0`, Y `4`, Z `3` · Rotation X `90`° · Scale `6` |

1. Choose **File → New → General**. Delete the cube with **Object → Delete** ![Delete icon](../../assets/blender5.3/icon-delete-x.png).
2. Choose **Add → Mesh → Plane** ![Plane icon](../../assets/blender5.3/icon-mesh-plane.png) and type the floor values in the Sidebar Item tab.
3. Add a second plane and type the wall values. It stands up behind the floor.

### 1B · A triangular prism

| Add Cylinder (Adjust Last Operation) | Value |
| --- | --- |
| Vertices | `3` |
| Radius | `0.5` m |
| Depth | `1.2` m |
| Location Z | `0.6` m |

1. Choose **Add → Mesh → Cylinder** ![Cylinder icon](../../assets/blender5.3/svg/icon-mesh-cylinder.svg) and type the values in **Adjust Last Operation**. With only 3 sides, the cylinder becomes a triangular prism standing on the floor.

### 1C · Clear glass

| Material Properties → Principled BSDF | Value |
| --- | --- |
| Base Color | **#FFFFFF** |
| Roughness | `0` |
| IOR | `1.5` |
| Transmission → Weight | `1` |

1. With the prism selected, open **Material Properties** ![Material Properties icon](../../assets/blender5.3/icon-tab-material.png) and click **New**.
2. Set the values from the table. **Weight** is inside the **Transmission** section; click its arrow to open it.

- [ ] A triangular prism stands on a floor in front of a wall, with a glass material

## Part 2 · Dark room, one beam

### 2A · Make it dark

1. Open **World Properties** and set **Color** to **#000000** (black).
2. Click the **Light** in the Outliner and choose **Object → Delete** ![Delete icon](../../assets/blender5.3/icon-delete-x.png). The room has no light now.

### 2B · One narrow spotlight

| Spot light | Value |
| --- | --- |
| Location | X `-3`, Y `-1`, Z `0.6` |
| Power | `2000` W |
| Spot Size | `4`° |
| Radius | `0` m (a sharp beam) |

1. Choose **Add → Light → Spot**. Type the location from the table.
2. Rotate it so it points at the prism: in the Item tab, set **Rotation** to X `90`°, Y `0`°, Z `-70`°, then adjust Z until the beam hits the prism in Rendered view.
3. In the light's **Object Data Properties**, set **Power**, **Spot Size** and **Radius** from the table.

- [ ] In Rendered view, a thin beam of light hits the prism in a dark room

## Part 3 · Rainbow

### 3A · Switch to Cycles

| Render Properties | Value |
| --- | --- |
| Render Engine | Cycles |
| Device | GPU Compute |
| Render → Samples | `256` (amber) |

1. Open **Render Properties** and set the values from the table. The lab laptops have NVIDIA graphics, so pick **GPU Compute**.

### 3B · Turn on dispersion

| Principled BSDF → Transmission | Value |
| --- | --- |
| Dispersion Scale | `1` |
| Dispersion Abbe Number | `20` |

1. Click the prism. In its material's **Transmission** section, set **Dispersion Scale** to `1` and the **Abbe Number** to `20`. These are new in 5.3.
2. Choose **Render → Render Image**. (Shortcut: F12) Where the beam leaves the prism and hits the wall or floor, it splits into a rainbow band.
3. Save it as `rainbow.png` with **Image → Save As**.

Set Dispersion Scale back to `0` and render again to compare: the light stays white.

- [ ] The render shows a rainbow where the beam leaves the prism
- [ ] **rainbow.png** is saved

## Extra · Finished early?

Optional. Try **Abbe Number** `10` and `40` and compare how wide the rainbow spreads. On an NVIDIA laptop, also look in **Render Properties → Sampling → Viewport → Denoise** for the new **DLSS** denoiser, and compare how fast the Rendered viewport cleans up.

## Troubleshooting

| Problem | Fix |
| --- | --- |
| The prism is black | Transmission Weight must be 1, and the render engine must be Cycles. |
| No rainbow, just white light | Dispersion Scale is 0, or the beam misses the prism. Check in Rendered view. |
| The whole scene is grey and lit | The World colour isn't black, or the default Light is still there. |
| The beam is blurry | Set the spot's Radius to 0. |
| Rendering is very slow | Use GPU Compute and keep Samples at 256. |
