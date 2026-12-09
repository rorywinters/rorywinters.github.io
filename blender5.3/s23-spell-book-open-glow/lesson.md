---
title: Spell Book 1 (Simple): Open the Cover and Light the Words
program: Blender 5.3
foldintro: yes
blurb: Build a closed book from three boxes, keyframe the cover swinging open, then keyframe the words on the page so they light up blue and glow. About 35 minutes.
---
You build a closed spell book from three flat boxes, animate the cover swinging open, and then make a magic word on the page light up and glow. This is the first of three spell book lessons. These steps are for Blender 5.3.

**The Blender 5.3 series:** [Interface 0 · Make an H Two Different Ways](../s01-sidebar-search-outliner/) · [Interface 1 · Create a Snowman: the Move, Scale and Transform Tools](../b01-snowman/) · [Rigging 0 · A Swaying Candle Flame](../r00-candle-flame/) · [Rigging 1 · An Inflatable Tube Man](../r01-tube-man/) · [Rigging 2 · A Swimming Piranha](../r02-piranha-swim/) · [Rigging 3 · A Walking Spider](../r03-spider-walk/) · [Rigging 4 · Spider Control Circles](../r04-spider-control-circles/) · [Rigging 5 · Linked Legs: the Spider Walks in a Straight Line](../r05-spider-linked-legs-walk/) · [Interface and Modelling 0 · The New Quad Sphere](../s02-quad-sphere/) · [Interface and Modelling 1 · Exact Sizes in Edit Mode and Snapping to Origins](../s03-edit-dimensions-snap-origin/) · [Interface and Modelling 2 · Round Windows with Built-in Loop Tools](../s04-round-window-looptools/) · [Interface and Modelling 3 · Sticky Notes for Your Nodes: the Comment Node](../s11-comment-node-notes/) · [Effects and Editing 0 · Glow with Scene Effects: Bloom and Vignette](../s05-bloom-vignette-effects/) · [Effects and Editing 1 · A Film Look: Grain, Chromatic Aberration and Effect Order](../s06-film-look-effect-order/) · [Effects and Editing 2 · Make Your Own Scene Effect](../s20-make-your-own-scene-effect/) · [Effects and Editing 3 · Ripple Editing in the Video Sequencer](../s07-ripple-editing/) · [Grease Pencil Drawing 0 · Grease Pencil: Fix Lines Without Leaving Draw Mode](../s15-grease-pencil-edit-while-drawing/) · [Grease Pencil Drawing 1 · Grease Pencil: The Carver Cookie Cutter](../s16-grease-pencil-carver/) · [Grease Pencil Drawing 2 · Grease Pencil: Fill Many Spaces and Gradient Colours](../s17-grease-pencil-multi-fill-gradient/) · [Cameras, Light and Shading 0 · Clay Renders with Ray-Traced Shadows in Solid Mode](../s12-clay-shadows-solid-mode/) · [Cameras, Light and Shading 1 · A Sunset with the Sky Texture Sun](../s13-sunset-sky-sun-disc/) · [Cameras, Light and Shading 2 · Real-Time Cycles with the DLSS Denoiser](../s14-realtime-cycles-dlss/) · [Cameras, Light and Shading 3 · Fisheye and 360° Shots in EEVEE](../s08-eevee-fisheye-360/) · [Cameras, Light and Shading 4 · A Rainbow Prism with Glass Dispersion](../s09-glass-dispersion-rainbow/) · [Cameras, Light and Shading 5 · Frosted, Streaky Glass with Anisotropy](../s18-frosted-streaky-glass/) · [Cameras, Light and Shading 6 · Cartoon Shading with Material Lighting Nodes](../s10-toon-shading-light-nodes/) · [Animation 0 · Copy Animation from One Object to Another](../s19-copy-world-space-animation/) · [Animation 1 · Fix a Flipping Spin by Converting Rotation Modes](../s21-convert-rotation-modes/) · Animation 2 · Spell Book 1 (Simple): Open the Cover and Light the Words (this lesson) · [Animation 3 · Spell Book 2 (Intermediate): Writing That Lights Up Letter by Letter](../s24-spell-book-write-on/) · [Animation 4 · Spell Book 3 (Expert): One Magic Dial, Drivers and a Rising Rune Circle](../s25-spell-book-magic-drivers/) · [Simulation and Geometry Nodes 0 · Waving Canadian Flag](../b02-waving-canadian-flag/)

### About this lesson

- **Learning objective:** We are learning to keyframe a hinged rotation and a material's glow so two things happen one after the other.
- **Prior knowledge:** [Exact Sizes in Edit Mode and Snapping to Origins](../s03-edit-dimensions-snap-origin/) (typing sizes in Edit Mode) and [Glow with Scene Effects: Bloom and Vignette](../s05-bloom-vignette-effects/) (Bloom)
- **File you need:** none. Start a new General file.
- **Time:** about 35 minutes

### Success criteria

- I can build a book from three boxes, with the cover's origin on the spine so it swings like a hinge.
- I can keyframe the cover opening between frame 1 and frame 40.
- I can keyframe Emission Strength so the words start to glow at frame 40 and are fully lit by frame 70.

### Key vocabulary

| Word | Meaning |
| --- | --- |
| **Origin** | The orange dot on an object. The object turns around this point. |
| **Hinge** | The edge something swings around. Here the origin sits on the spine, so the cover swings like a door. |
| **Keyframe** | A saved value on one frame. Blender fills in the frames between two keyframes. |
| **Emission** | Light that comes from the material itself. **Strength** sets how bright it is. |
| **Bloom** | A soft glow added around bright parts of the picture. |

### Colour key

| Colour | Meaning |
| --- | --- |
| Green | Safe to change. No real effect on speed. |
| Amber | Raises the load a little. Fine at the values given. |
| Red | Use with caution. Big effect on speed or memory. |

This lesson's amber settings: **Rendered** ![Rendered icon](../../assets/blender5.3/icon-shading-rendered.png) shading and **Bloom**. There are no red settings.

### Where things are

| Thing | Where on the screen |
| --- | --- |
| **Sidebar → Item** tab ![Sidebar Item tab](../../assets/blender5.3/icon-sidebar-item-tab-flat.png) | Right edge of the 3D Viewport. **View → Sidebar** (Shortcut: N) |
| **Mode** menu ![Edit Mode icon](../../assets/blender5.3/svg/icon-mode-edit.svg) ![Object Mode icon](../../assets/blender5.3/svg/icon-object-mode.svg) | Top-left of the 3D Viewport |
| **Material Properties** ![Material Properties icon: a red ball](../../assets/blender5.3/icon-tab-material.png) | Properties editor, the red checkered ball near the bottom |
| **Compositor** tab ![Compositor tab icon](../../assets/blender5.3/icon-tab-compositor-effects.png) | Properties editor, new in 5.3 (from the Bloom lesson) |
| **Viewport shading** buttons ![Material Preview icon](../../assets/blender5.3/icon-shading-material-preview.png) ![Rendered icon](../../assets/blender5.3/icon-shading-rendered.png) | Top-right of the 3D Viewport, the four circles |
| **Timeline** ![Play icon](../../assets/blender5.3/svg/icon-play.svg) | Bottom of the screen. Current frame, Start and End boxes on the right |

```brief
Part 1 · Build the closed book
1A · Back cover | Edit Mode · Select All | Dimensions 3 · 4 · 0.1 | Median X 1.5 · Z 0.05 | name BackCover
1B · Pages | Add Cube · Edit Mode | Dimensions 2.9 · 3.8 · 0.4 | Median X 1.45 · Z 0.3 | name Pages
1C · Cover | Add Cube · Object Location Z 0.55 | Edit Mode · Dimensions 3 · 4 · 0.1 · Median X 1.5 | name Cover · dot on spine
1D · Colours | Leather #5A1E1E (Cover + BackCover) | Paper #E8D9B0 (Pages) | Material Preview
Part 2 · Open the cover
2A · Length | Timeline End 120
2B · Closed key | Frame 1 · Cover Rotation Y 0° | right-click → Insert Keyframes
2C · Open key | Frame 40 · Rotation Y −190° · key | Play: cover swings open
Part 3 · Write the spell
3A · Text | Add → Text · Edit Mode · type Ignis Lux | name Spell
3B · Place it | Location 0.5 · −0.15 · 0.51 | Scale 0.45 · 0.45 · 0.45
Part 4 · Make the words glow
4A · Material | Glow · Base Color #1A1208 | Emission Color #36C8FF · Strength 0
4B · Glow keys | Frame 40 · Strength 0 · key | Frame 70 · Strength 8 · key
4C · Bloom | Rendered shading (amber) | Compositor → Add Effect → Bloom (amber) | Play · save spellbook.blend
Extra · Finished early? (optional)
Dark room | World Properties → Color #050508 | the glow stands out more
```

## Part 1 · Build the closed book

The book lies flat with its spine along the left edge, at X = 0. Each piece keeps its origin on that edge, so the cover can swing open around it later.

### 1A · The back cover

| Sidebar → Item (Edit Mode) | Axis | Value |
| --- | --- | --- |
| **Median** | X | `1.5` m |
|  | Y | `0` m |
|  | Z | `0.05` m |
| **Dimensions** | X | `3` m |
|  | Y | `4` m |
|  | Z | `0.1` m |

1. Choose **File → New → General**. Click the cube.
2. In the **Mode** menu ![Edit Mode icon](../../assets/blender5.3/svg/icon-mode-edit.svg), choose **Edit Mode** ![Edit Mode icon](../../assets/blender5.3/svg/icon-mode-edit.svg). (Shortcut: Tab) The cube's points show.
3. Choose **Select → All**. (Shortcut: A) The whole cube turns orange.
4. Choose **View → Sidebar** and click the **Item** tab ![Sidebar Item tab](../../assets/blender5.3/icon-sidebar-item-tab-flat.png). Type the **Dimensions** from the table. The cube flattens into a thin board.
5. Type **Median X** `1.5` and **Median Z** `0.05`. The board slides right and sits on the floor, but the orange origin dot stays where it was, on the board's left edge.
6. In the **Mode** menu ![Object Mode icon](../../assets/blender5.3/svg/icon-object-mode.svg), choose **Object Mode** ![Object Mode icon](../../assets/blender5.3/svg/icon-object-mode.svg).
7. In the Outliner (top-right), double-click **Cube** and type `BackCover`.

> **Pick the right one:** In Edit Mode, the Item tab shows **Median** (the middle of what you selected), not **Location**. Moving the Median moves the shape but leaves the origin behind. That's what you want here.

- [ ] A thin 3 × 4 m board lies on the floor, to the right of the origin
- [ ] Its orange dot sits on its left edge
- [ ] The Outliner says **BackCover**

### 1B · The pages

| Sidebar → Item (Edit Mode) | Axis | Value |
| --- | --- | --- |
| **Median** | X | `1.45` m |
|  | Y | `0` m |
|  | Z | `0.3` m |
| **Dimensions** | X | `2.9` m |
|  | Y | `3.8` m |
|  | Z | `0.4` m |

1. Choose **Add → Mesh → Cube** ![Cube icon](../../assets/blender5.3/svg/icon-mesh-cube.svg). A new cube appears at the origin, half sunk into the back cover.
2. Choose **Edit Mode** ![Edit Mode icon](../../assets/blender5.3/svg/icon-mode-edit.svg), then **Select → All** (Shortcut: A), and type the values from the table. A thick block of pages sits on the back cover, a little smaller so the cover sticks out around it.
3. Choose **Object Mode** ![Object Mode icon](../../assets/blender5.3/svg/icon-object-mode.svg) and rename it `Pages`.

- [ ] A thick block of pages sits on top of the back cover
- [ ] The cover sticks out a little on three sides

### 1C · The front cover

| Sidebar → Item (Object Mode) | Axis | Value |
| --- | --- | --- |
| **Location** | X | `0` m |
|  | Y | `0` m |
|  | Z | `0.55` m |

| Sidebar → Item (Edit Mode) | Axis | Value |
| --- | --- | --- |
| **Median** | X | `1.5` m |
| **Dimensions** | X | `3` m |
|  | Y | `4` m |
|  | Z | `0.1` m |

1. Choose **Add → Mesh → Cube** ![Cube icon](../../assets/blender5.3/svg/icon-mesh-cube.svg). In **Object Mode** ![Object Mode icon](../../assets/blender5.3/svg/icon-object-mode.svg), type **Location Z** `0.55`. The cube and its origin rise to the top of the pages.
2. Choose **Edit Mode** ![Edit Mode icon](../../assets/blender5.3/svg/icon-mode-edit.svg), then **Select → All** (Shortcut: A). Type the **Dimensions** from the second table, then **Median X** `1.5`. Leave Median Y and Z as they are. The cover slides right and lies on the pages.
3. Choose **Object Mode** ![Object Mode icon](../../assets/blender5.3/svg/icon-object-mode.svg) and rename it `Cover`.
4. Look at the cover's orange dot. It sits on the top-left edge, right on the spine. This is the hinge.

- [ ] The book looks closed: a cover on top, pages, and a back cover
- [ ] The Cover's orange dot sits on the top-left edge, at the spine

### 1D · Colours

| Material Properties | Leather | Paper |
| --- | --- | --- |
| Base Color | **#5A1E1E** | **#E8D9B0** |

1. Click **Cover**. Open **Material Properties** ![Material Properties icon](../../assets/blender5.3/icon-tab-material.png) and click **New**. Double-click the name **Material** and type `Leather`.
2. Click the **Base Color** swatch, click **Hex**, and type `5A1E1E`.
3. Click **BackCover**. In Material Properties, click the **Browse Material** dropdown ![Browse Material icon](../../assets/blender5.3/icon-browse-material.png) (left of the New button) and pick **Leather**. Now both covers share one material.
4. Click **Pages**, click **New**, name it `Paper` and set **Base Color** to `E8D9B0`.
5. Click the **Material Preview** shading button ![Material Preview icon](../../assets/blender5.3/icon-shading-material-preview.png). The book shows dark red-brown covers and cream pages.

6. Choose **File → Save As** and name it `spellbook.blend`.

- [ ] Both covers are dark red-brown, and the pages are cream
- [ ] **spellbook.blend** is saved

## Part 2 · Open the cover

| Cover keyframes | Rotation X | Rotation Y | Rotation Z |
| --- | --- | --- | --- |
| Frame 1 | `0`° | `0`° | `0`° |
| Frame 40 | `0`° | `-190`° | `0`° |

Why −190 and not 180? At −180 the cover would lie flat in mid-air at the height of the pages. Going 10° further tips its far edge down onto the table, like a real hardcover. Why minus? A plus angle would swing the cover down through the table.

### 2A · Make the animation 5 seconds

1. In the **Timeline** at the bottom, click the **End** box and type `120`. At 24 frames a second, that's 5 seconds.

### 2B · Key the closed cover

1. Click **Cover**. Check the current frame box in the Timeline says `1`.
2. In the Item tab, right-click the **Rotation Y** box and choose **Insert Keyframes**. (Shortcut: hover over it and press I) All three Rotation boxes turn yellow ![Keyframe icon](../../assets/blender5.3/svg/icon-keyframe.svg), and a diamond appears in the Timeline at frame 1.

### 2C · Key the open cover

1. Type `40` in the current frame box. The Rotation boxes turn green: they're animated, but there's no key on this frame.
2. Type `-190` in **Rotation Y**. The cover swings up and over to the left, and the box turns orange (changed, not keyed yet).
3. Right-click **Rotation Y** and choose **Insert Keyframes**. The boxes turn yellow and a second diamond appears at frame 40.
4. Click **Play** ![Play icon](../../assets/blender5.3/svg/icon-play.svg). (Shortcut: Spacebar) The cover lifts, swings over the spine and lands on the left, its edge resting on the table. Click **Pause**.

- [ ] Two diamonds in the Timeline, at frames 1 and 40
- [ ] On Play, the cover swings open to the left and stays open

## Part 3 · Write the spell

| Sidebar → Item (Object Mode) | Axis | Value |
| --- | --- | --- |
| **Location** | X | `0.5` m |
|  | Y | `-0.15` m |
|  | Z | `0.51` m |
| **Scale** | X | `0.45` |
|  | Y | `0.45` |
|  | Z | `0.45` |

### 3A · Add the words

1. Go to frame `40`, so the book is open.
2. Choose **Add → Text** ![Text icon](../../assets/blender5.3/icon-add-text.png). The word **Text** appears lying flat at the origin, partly hidden under the book.
3. Choose **Edit Mode** ![Edit Mode icon](../../assets/blender5.3/svg/icon-mode-edit.svg). A cursor line appears at the end of the word.
4. Press **Backspace** four times to delete **Text**, then type `Ignis Lux` (Latin for "fire light"). The new words appear as you type.
5. Choose **Object Mode** ![Object Mode icon](../../assets/blender5.3/svg/icon-object-mode.svg) and rename it `Spell`.

### 3B · Put it on the page

1. Type the **Location** and **Scale** from the table. The words jump onto the page, lying flat a hair above the paper.
2. Look down from above with **View → Viewpoint → Top**. (Shortcut: Numpad 7) If the words aren't centred on the page, nudge **Location X** until they are.

- [ ] **Ignis Lux** lies flat in the middle of the open page
- [ ] The words sit just above the paper, not inside it (Z `0.51`)

## Part 4 · Make the words glow

### 4A · A glowing material

| Material Properties → Principled BSDF | Value |
| --- | --- |
| Base Color | **#1A1208** (dark ink) |
| **Emission** → Color | **#36C8FF** (magic blue) |
| **Emission** → Strength | `0` |

1. Click **Spell**. In Material Properties, click **New** and name it `Glow`.
2. Set **Base Color** to `1A1208`. The words turn dark like ink.
3. Click the **Emission** heading ▸ to open it. Set its **Color** to `36C8FF`. Leave **Strength** at `0` for now, so the words don't glow yet.

### 4B · Keyframe the glow

| Frame | Emission Strength |
| --- | --- |
| 40 | `0` |
| 70 | `8` |

1. Go to frame `40`. Right-click **Strength** and choose **Insert Keyframe** (Shortcut: hover over it and press I). The box turns yellow.
2. Go to frame `70`. Type `8` in **Strength**. The words turn bright blue. Right-click **Strength** and choose **Insert Keyframe** (Shortcut: hover over it and press I) again.

### 4C · See the glow

1. Click the **Rendered** ![Rendered icon](../../assets/blender5.3/icon-shading-rendered.png) shading button ![Rendered icon](../../assets/blender5.3/icon-shading-rendered.png) (the last circle). The words are bright, but with sharp edges.
2. Open the **Compositor** tab ![Compositor tab icon](../../assets/blender5.3/icon-tab-compositor-effects.png), click **Add Effect** and choose **Bloom**, as in the [Bloom lesson](../s05-bloom-vignette-effects/). A soft blue glow spreads around the letters and onto the page.
3. Click **Play** ![Play icon](../../assets/blender5.3/svg/icon-play.svg). The cover opens, then the words slowly light up and glow.
4. Save (**File → Save**).

> If the viewport shows no glow, open the **Viewport Shading** ▾ popover and set **Compositor** to **Always**.

- [ ] Frames 1–40: the cover opens. Frames 40–70: the words fade up to bright blue
- [ ] Bloom is listed in the Compositor tab and the words glow softly
- [ ] **spellbook.blend** is saved (you need it in [Spell Book 2](../s24-spell-book-write-on/))

## Extra · Finished early?

Optional. Open **World Properties** and set **Color** to **#050508**. The room goes almost black and the glowing words stand out much more. Try a different spell word, or a gold glow (**#FFC23B**).

## Troubleshooting

| Problem | Fix |
| --- | --- |
| The cover swings through the table | Rotation Y is `190`, not `-190`. Go to frame 40, type `-190` and insert the keyframe again. |
| The cover spins around its middle, not the spine | Its origin isn't on the spine. In Edit Mode, the Median X should be `1.5` while Object Location X is `0`. |
| The pages are inside the cover | Check the Pages Median Z is `0.3` and the Cover's Object Location Z is `0.55`. |
| The words are under the book | Location Z is `0.51`. Check you typed it in Object Mode. |
| Backspace deleted the whole object | You were in Object Mode. Undo, switch to Edit Mode first, then Backspace. |
| The words glow from frame 1 | The frame 40 key is missing. Go to frame 40, set Strength `0` and insert a keyframe. |
| No glow at all | Use **Rendered** ![Rendered icon](../../assets/blender5.3/icon-shading-rendered.png) shading, check Bloom is in the Compositor tab, and set Viewport Shading ▾ → Compositor → Always. |
