---
title: Glow with Scene Effects: Bloom and Vignette
program: Blender 5.3
foldintro: yes
blurb: Blender 5.3's new Scene Effects stack adds Bloom with one click. Make three glowing balls, add Bloom and a Vignette in the Compositor tab, and render. About 12 minutes.
---
In Blender 5.3 you can add finishing effects like a glow or dark corners straight from the Properties editor, without building a node tree. You make three glowing balls, then add **Bloom** and **Vignette** from the new **Compositor** tab. These steps are for Blender 5.3.

**The Blender 5.3 series:** [Interface 0 · Make an H Two Different Ways](../s01-sidebar-search-outliner/) · [Interface 1 · Create a Snowman: the Move, Scale and Transform Tools](../b01-snowman/) · [Rigging 0 · A Swaying Candle Flame](../r00-candle-flame/) · [Rigging 1 · An Inflatable Tube Man](../r01-tube-man/) · [Rigging 2 · A Swimming Piranha](../r02-piranha-swim/) · [Rigging 3 · A Walking Spider](../r03-spider-walk/) · [Rigging 4 · Spider Control Circles](../r04-spider-control-circles/) · [Rigging 5 · Linked Legs: the Spider Walks in a Straight Line](../r05-spider-linked-legs-walk/) · [Interface and Modelling 0 · The New Quad Sphere](../s02-quad-sphere/) · [Interface and Modelling 1 · Exact Sizes in Edit Mode and Snapping to Origins](../s03-edit-dimensions-snap-origin/) · [Interface and Modelling 2 · Round Windows with Built-in Loop Tools](../s04-round-window-looptools/) · [Interface and Modelling 3 · Sticky Notes for Your Nodes: the Comment Node](../s11-comment-node-notes/) · Effects and Editing 0 · Glow with Scene Effects: Bloom and Vignette (this lesson) · [Effects and Editing 1 · A Film Look: Grain, Chromatic Aberration and Effect Order](../s06-film-look-effect-order/) · [Effects and Editing 2 · Make Your Own Scene Effect](../s20-make-your-own-scene-effect/) · [Effects and Editing 3 · Ripple Editing in the Video Sequencer](../s07-ripple-editing/) · [Grease Pencil Drawing 0 · Grease Pencil: Fix Lines Without Leaving Draw Mode](../s15-grease-pencil-edit-while-drawing/) · [Grease Pencil Drawing 1 · Grease Pencil: The Carver Cookie Cutter](../s16-grease-pencil-carver/) · [Grease Pencil Drawing 2 · Grease Pencil: Fill Many Spaces and Gradient Colours](../s17-grease-pencil-multi-fill-gradient/) · [Cameras, Light and Shading 0 · Clay Renders with Ray-Traced Shadows in Solid Mode](../s12-clay-shadows-solid-mode/) · [Cameras, Light and Shading 1 · A Sunset with the Sky Texture Sun](../s13-sunset-sky-sun-disc/) · [Cameras, Light and Shading 2 · Real-Time Cycles with the DLSS Denoiser](../s14-realtime-cycles-dlss/) · [Cameras, Light and Shading 3 · Fisheye and 360° Shots in EEVEE](../s08-eevee-fisheye-360/) · [Cameras, Light and Shading 4 · A Rainbow Prism with Glass Dispersion](../s09-glass-dispersion-rainbow/) · [Cameras, Light and Shading 5 · Frosted, Streaky Glass with Anisotropy](../s18-frosted-streaky-glass/) · [Cameras, Light and Shading 6 · Cartoon Shading with Material Lighting Nodes](../s10-toon-shading-light-nodes/) · [Animation 0 · Copy Animation from One Object to Another](../s19-copy-world-space-animation/) · [Animation 1 · Fix a Flipping Spin by Converting Rotation Modes](../s21-convert-rotation-modes/) · [Animation 2 · Spell Book 1 (Simple): Open the Cover and Light the Words](../s23-spell-book-open-glow/) · [Animation 3 · Spell Book 2 (Intermediate): Writing That Lights Up Letter by Letter](../s24-spell-book-write-on/) · [Animation 4 · Spell Book 3 (Expert): One Magic Dial, Drivers and a Rising Rune Circle](../s25-spell-book-magic-drivers/) · [Simulation and Geometry Nodes 0 · Waving Canadian Flag](../b02-waving-canadian-flag/)

### About this lesson

- **Learning objective:** We are learning to add finishing effects to a render with the Scene Effects stack.
- **Prior knowledge:** [Round Windows with Loop Tools](../s04-round-window-looptools/) (adding objects and settings in Blender 5.3)
- **File you need:** none. Start a new General file.
- **Time:** about 12 minutes

### Success criteria

- I can make objects glow with an Emission material.
- I can add Bloom from the Compositor tab and see the glow.
- I can add a Vignette and render the final picture.

### Key vocabulary

| Word | Meaning |
| --- | --- |
| **Emission** | A material that gives off light, like a light bulb or neon sign. |
| **Bloom** | A soft glow that spills around very bright parts of the picture. |
| **Vignette** | Darkened edges that pull the eye to the middle of the picture. |
| **Scene Effects** | Blender 5.3's stack of compositing effects. Each one changes the picture, then hands it to the next. |

### Colour key

| Colour | Meaning |
| --- | --- |
| Green | Safe to change. No real effect on speed. |
| Amber | Raises the load a little. Fine at the values given. |
| Red | Use with caution. Big effect on speed or memory. |

**Emission Strength** (Part 1) is amber: `10` is fine; very high numbers wash out the picture.

### Where things are

| Thing | Where on the screen |
| --- | --- |
| **Material Properties** ![Material Properties icon](../../assets/blender5.3/icon-tab-material.png) | Properties editor, the red ball icon |
| **Render Properties** ![Render Properties icon: a camera back](../../assets/blender/icon-render-properties.png) | Properties editor, near the top |
| **Compositor** tab | Properties editor, new in 5.3: hover the icons to find the one called Compositor |
| **Viewport Shading** buttons | 3D Viewport header, top-right: four circles. The last one is Rendered. |

```brief
Part 1 · Make three glowing balls
1A · Floor | File → New → General · delete Cube · Add → Mesh → Plane · Scale 5
1B · Balls | Add → Mesh → Quad Sphere ×3 · X −2 · 0 · 2 · Z 1
1C · Glow | Material → New · Surface: Emission · Colour per ball · Strength 10 (amber)
Part 2 · Add Bloom
2 · Bloom | Render Engine EEVEE · Compositor tab → Add Effect → Bloom | Viewport Shading: Rendered
Part 3 · Vignette and render
3A · Vignette | Compositor tab → Add Effect → Vignette | corners darken
3B · Render | Render → Render Image (F12) | Image → Save As glow_v1.png
Extra · Finished early? (optional)
Bloom size | Open the Bloom effect's settings · make the glow wider
```

## Part 1 · Make three glowing balls

### 1A · A floor

1. Choose **File → New → General**. Click the cube and choose **Object → Delete** ![Delete icon](../../assets/blender5.3/icon-delete-x.png).
2. Choose **Add → Mesh → Plane** ![Plane icon](../../assets/blender5.3/icon-mesh-plane.png). In the Sidebar **Item** tab, type `5` in all three **Scale** boxes. A big floor appears.

### 1B · Three balls

| Quad Sphere | Location X | Location Z |
| --- | --- | --- |
| 1 | `-2` | `1` |
| 2 | `0` | `1` |
| 3 | `2` | `1` |

1. Choose **Add → Mesh → Quad Sphere** (the Quad Sphere lesson) and type its location from the table. Do this three times.

### 1C · Make them glow

| Material Properties (each ball) | Value |
| --- | --- |
| Surface | Emission |
| Color | **#FF3B3B**, **#3BC4FF**, **#FFD23B** (one each) |
| Strength | `10` (amber) |

1. Click the first ball. Open **Material Properties** ![Material Properties icon](../../assets/blender5.3/icon-tab-material.png) and click **New**.
2. Click the **Surface** box (it says Principled BSDF) and choose **Emission**.
3. Set **Color** to the first code and **Strength** to `10`.
4. Repeat for the other two balls with the other colours.

- [ ] Three coloured balls sit on a floor, each with an Emission material

## Part 2 · Add Bloom

1. Open **Render Properties** and check **Render Engine** says **EEVEE**.
2. Click the **Rendered** ![Rendered icon](../../assets/blender5.3/icon-shading-rendered.png) viewport shading button (the last of the four circles, top-right). The balls glow brightly, but with hard edges.
3. In the Properties editor, open the new **Compositor** tab. Click **Add Effect** and choose **Bloom**. Bloom appears in the effects list.
4. Look at the viewport. A soft glow spreads around each ball and onto the floor.

> If the viewport shows no glow, open the **Viewport Shading** ▾ popover and set **Compositor** to **Always**, then look again.

- [ ] Bloom is listed in the Compositor tab
- [ ] The balls have a soft glow around them

## Part 3 · Vignette and render

### 3A · Add a Vignette

1. In the **Compositor** tab, click **Add Effect** again and choose **Vignette**. It goes in the list under Bloom.
2. Look at the corners of the picture: they darken, and your eye goes to the middle.

### 3B · Render it

1. Choose **Render → Render Image**. (Shortcut: F12) A render window opens with the glow and the dark corners.
2. In the render window, choose **Image → Save As** and name it `glow_v1.png`.

- [ ] The render shows glowing balls and darker corners
- [ ] **glow_v1.png** is saved in your folder

## Extra · Finished early?

Optional. Click the Bloom effect in the list and look for its settings. Make the glow wider, render again and save `glow_v2.png`. Compare the two.

## Troubleshooting

| Problem | Fix |
| --- | --- |
| No Compositor tab | Check Blender 5.3. Hover each Properties icon to read its name. |
| The balls are white, not coloured | The Emission colour is still white. Set **Color** in Material Properties. |
| No glow in the viewport | Use **Rendered** ![Rendered icon](../../assets/blender5.3/icon-shading-rendered.png) shading, and set Viewport Shading ▾ → Compositor → Always. |
| The whole picture is white | Strength is too high. Go back to 10. |
| The render has no glow but the viewport does | Check the effect's eye icon is on in the Compositor tab list. |
