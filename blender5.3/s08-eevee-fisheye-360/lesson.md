---
title: Fisheye and 360° Shots in EEVEE
program: Blender 5.3
foldintro: yes
blurb: EEVEE can now render panoramic cameras, which used to need Cycles. Build a ring of coloured pillars, render a fisheye shot, then a full 360° picture. About 15 minutes.
---
Until 5.3, only Cycles could render fisheye and 360° pictures. Now EEVEE can too, which is much faster. You build a ring of colourful pillars, stand a camera in the middle, and render a fisheye shot and a full 360° panorama. These steps are for Blender 5.3.

**The Blender 5.3 series:** [Interface 0 · Make an H Two Different Ways](../s01-sidebar-search-outliner/) · [Interface 1 · Create a Snowman: the Move, Scale and Transform Tools](../b01-snowman/) · [Rigging 0 · A Swaying Candle Flame](../r00-candle-flame/) · [Rigging 1 · An Inflatable Tube Man](../r01-tube-man/) · [Rigging 2 · A Swimming Piranha](../r02-piranha-swim/) · [Rigging 3 · A Walking Spider](../r03-spider-walk/) · [Rigging 4 · Spider Control Circles](../r04-spider-control-circles/) · [Rigging 5 · Linked Legs: the Spider Walks in a Straight Line](../r05-spider-linked-legs-walk/) · [Interface and Modelling 0 · The New Quad Sphere](../s02-quad-sphere/) · [Interface and Modelling 1 · Exact Sizes in Edit Mode and Snapping to Origins](../s03-edit-dimensions-snap-origin/) · [Interface and Modelling 2 · Round Windows with Built-in Loop Tools](../s04-round-window-looptools/) · [Interface and Modelling 3 · Sticky Notes for Your Nodes: the Comment Node](../s11-comment-node-notes/) · [Effects and Editing 0 · Glow with Scene Effects: Bloom and Vignette](../s05-bloom-vignette-effects/) · [Effects and Editing 1 · A Film Look: Grain, Chromatic Aberration and Effect Order](../s06-film-look-effect-order/) · [Effects and Editing 2 · Make Your Own Scene Effect](../s20-make-your-own-scene-effect/) · [Effects and Editing 3 · Ripple Editing in the Video Sequencer](../s07-ripple-editing/) · [Grease Pencil Drawing 0 · Grease Pencil: Fix Lines Without Leaving Draw Mode](../s15-grease-pencil-edit-while-drawing/) · [Grease Pencil Drawing 1 · Grease Pencil: The Carver Cookie Cutter](../s16-grease-pencil-carver/) · [Grease Pencil Drawing 2 · Grease Pencil: Fill Many Spaces and Gradient Colours](../s17-grease-pencil-multi-fill-gradient/) · [Cameras, Light and Shading 0 · Clay Renders with Ray-Traced Shadows in Solid Mode](../s12-clay-shadows-solid-mode/) · [Cameras, Light and Shading 1 · A Sunset with the Sky Texture Sun](../s13-sunset-sky-sun-disc/) · [Cameras, Light and Shading 2 · Real-Time Cycles with the DLSS Denoiser](../s14-realtime-cycles-dlss/) · Cameras, Light and Shading 3 · Fisheye and 360° Shots in EEVEE (this lesson) · [Cameras, Light and Shading 4 · A Rainbow Prism with Glass Dispersion](../s09-glass-dispersion-rainbow/) · [Cameras, Light and Shading 5 · Frosted, Streaky Glass with Anisotropy](../s18-frosted-streaky-glass/) · [Cameras, Light and Shading 6 · Cartoon Shading with Material Lighting Nodes](../s10-toon-shading-light-nodes/) · [Animation 0 · Copy Animation from One Object to Another](../s19-copy-world-space-animation/) · [Animation 1 · Fix a Flipping Spin by Converting Rotation Modes](../s21-convert-rotation-modes/) · [Animation 2 · Spell Book 1 (Simple): Open the Cover and Light the Words](../s23-spell-book-open-glow/) · [Animation 3 · Spell Book 2 (Intermediate): Writing That Lights Up Letter by Letter](../s24-spell-book-write-on/) · [Animation 4 · Spell Book 3 (Expert): One Magic Dial, Drivers and a Rising Rune Circle](../s25-spell-book-magic-drivers/) · [Simulation and Geometry Nodes 0 · Waving Canadian Flag](../b02-waving-canadian-flag/)

### About this lesson

- **Learning objective:** We are learning to choose a camera projection for fisheye and 360° renders.
- **Prior knowledge:** [Ripple Editing](../s07-ripple-editing/) (Blender 5.3), and [Camera Moves 1](../../blender/camera-1-push-in/) for cameras and lenses
- **File you need:** none. Start a new General file.
- **Time:** about 15 minutes

### Success criteria

- I can make a ring of objects with an Array modifier around an Empty.
- I can switch the camera to Panoramic and render a fisheye shot in EEVEE.
- I can render a 2:1 equirectangular 360° picture.

### Key vocabulary

| Word | Meaning |
| --- | --- |
| **Panoramic camera** | A camera that bends the view to see far more than a normal lens, up to all the way around. |
| **Fisheye** | A very wide, round view where straight lines bend, like a door peephole. |
| **Equirectangular** | A flat 2:1 picture of everything all the way around, like a world map. VR viewers wrap it back into a sphere. |
| **Empty** | An invisible helper object, used here as the centre the ring spins around. |

### Colour key

| Colour | Meaning |
| --- | --- |
| Green | Safe to change. No real effect on speed. |
| Amber | Raises the load a little. Fine at the values given. |
| Red | Use with caution. Big effect on speed or memory. |

**Resolution** (Part 3) is amber: 2048 × 1024 is fine; 8K panoramas take a long time.

### Where things are

| Thing | Where on the screen |
| --- | --- |
| **Object Data Properties** for a camera ![Object Data Properties icon for a camera: a green movie camera](../../assets/blender/icon-camera-data.png) | Properties editor, the green movie camera, with the camera selected |
| **Output Properties** ![Output Properties icon: a printer](../../assets/blender/icon-output-properties.png) | Properties editor, the printer icon |
| **Modifier Properties** ![Modifiers tab](../../assets/blender5.3/icon-tab-modifiers.png) | Properties editor, the blue wrench icon |

```brief
Part 1 · Build a ring of pillars
1A · Pillar | Cube · Scale 0.3 · 0.3 · 1.5 · X 4 · Z 1.5
1B · Ring | Add → Empty → Plain Axes · Pillar: Array · Count 8 · Object Offset: Empty · Empty Rotation Z 45°
1C · Colour | Material · Base Color #E8414F (any bright colour)
Part 2 · Fisheye
2A · Camera | Camera X 0 · Y 0 · Z 1.5 · Rotation 90 · 0 · 0
2B · Lens | Camera data → Lens Type Panoramic → Fisheye Equisolid · F12
Part 3 · Full 360°
3 · 360 | Panorama Type Equirectangular · Resolution 2048 × 1024 (amber) · Rotation 90 · 0 · −90 · F12 · save pano_360.png
Extra · Finished early? (optional)
Mirror Ball | Panorama Type Mirror Ball · F12 · compare
```

## Part 1 · Build a ring of pillars

### 1A · One pillar

| Cube | Value |
| --- | --- |
| Scale | `0.3`, `0.3`, `1.5` |
| Location | X `4`, Y `0`, Z `1.5` |

1. Choose **File → New → General**. Click the cube and type the values from the table in the Sidebar **Item** tab. It becomes a tall pillar 4 m to the right.

### 1B · Copy it into a ring

| Array modifier | Value |
| --- | --- |
| Count | `8` |
| Relative Offset | off |
| Object Offset | on, Object: **Empty** |
| Empty → Rotation Z | `45`° (360 ÷ 8) |

1. Choose **Add → Empty → Plain Axes**. An Empty appears at the centre.
2. Click the pillar. In **Modifier Properties** ![Modifiers tab](../../assets/blender5.3/icon-tab-modifiers.png), choose **Add Modifier → Generate → Array**.
3. Set **Count** to `8`, untick **Relative Offset**, tick **Object Offset** and pick **Empty** in its box.
4. Click the Empty and type `45` in **Rotation Z**. The eight pillars spread into a full ring around the centre.

### 1C · Colour

1. Click the pillar, open Material Properties, click **New**, and set **Base Color** to **#E8414F** or any bright colour you like.

- [ ] Eight pillars stand in a ring around the middle

## Part 2 · Fisheye

### 2A · Camera in the middle

| Camera | Value |
| --- | --- |
| Location | X `0`, Y `0`, Z `1.5` |
| Rotation | X `90`°, Y `0`°, Z `0`° |

1. Click the **Camera** in the Outliner and type the values in the Item tab. It stands in the middle, looking toward one side of the ring.

### 2B · Make it fisheye

| Camera Object Data → Lens | Value |
| --- | --- |
| Type | Panoramic |
| Panorama Type | Fisheye Equisolid |
| Field of View | `180`° |

1. Open **Render Properties** and check **Render Engine** says **EEVEE**.
2. With the camera selected, open its **Object Data Properties** (green camera). Under **Lens**, set **Type** to **Panoramic**, then **Panorama Type** to **Fisheye Equisolid**, and **Field of View** to `180`.
3. Choose **Render → Render Image**. (Shortcut: F12) A round fisheye picture shows half the ring at once, with the pillars bending outward.

Before 5.3 this only worked in Cycles. EEVEE renders it in seconds.

- [ ] The render is a round fisheye view with bent pillars

## Part 3 · Full 360°

| Setting | Value |
| --- | --- |
| Panorama Type | Equirectangular |
| Output → Resolution | `2048` × `1024` (amber) |
| Camera Rotation | X `90`°, Y `0`°, Z `-90`° |

1. Set **Panorama Type** to **Equirectangular**.
2. In **Output Properties**, set **Resolution X** to `2048` and **Y** to `1024`. A 360° picture must be twice as wide as it is tall.
3. Set the camera's rotation to the values in the table.
4. Press **F12**. The render is a long strip showing all eight pillars, all the way around.
5. Choose **Image → Save As** and name it `pano_360.png`.

- [ ] The render shows all eight pillars in one 2:1 picture
- [ ] **pano_360.png** is saved

## Extra · Finished early?

Optional. Set **Panorama Type** to **Mirror Ball**, render, and compare it with the fisheye. Upload `pano_360.png` to a free online 360° viewer to look around inside your ring.

## Troubleshooting

| Problem | Fix |
| --- | --- |
| Only one pillar | Object Offset must point to the Empty, and the Empty needs Rotation Z 45°. |
| The panorama looks normal in the viewport | Panoramic views only show in the render or in camera view with Rendered shading. |
| The 360° picture looks squashed | Resolution must be exactly 2:1, like 2048 × 1024. |
| No blur from depth of field | Panoramic EEVEE cameras don't support depth of field yet. |
