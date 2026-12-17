---
title: Machine a Lens: 3D Parallel Finish and 2D Contour Cut-out
program: Fusion
foldintro: yes
blurb: Program a small convex acrylic lens for the Nomad 3: a top-centre setup with 1 mm of extra stock, a 3D Parallel finish with a 1/4 in ball end mill and a perpendicular pass, then a 2D Contour with a 1/8 in flat end mill and tabs to cut it free. Simulate, post one file per tool with the Carbide 3D (Grbl) post, and dry run it 1 inch above the part. About one class period.
---
You program a small convex lens (38 mm across, a 2.5 mm dome on a 2 mm disc) to cut from clear cast acrylic on a Nomad 3. A **3D Parallel** toolpath with a ball end mill finishes the dome. A **2D Contour** with a flat end mill then cuts the lens out, leaving small tabs to hold it. These steps are for the current version of Autodesk Fusion on Windows 11.

@figure+ fusion-simulation-contour-cut-out-tabs.png The finished simulation: the dome (grey) finished by Parallel, the side wall (green) cut by the 2D Contour, and small tabs holding the lens to the corner stock.

You need the lens model open. Ask your teacher for the file if you don't have it.

### About this lesson

- **Learning objective:** We are learning to finish a curved surface with a 3D toolpath and cut a part free with a 2D Contour and tabs.
- **Prior knowledge:** Groove Block 2 (a setup, a tool and a toolpath, posting with the Carbide 3D post).
- **Time:** about one class period

### Success criteria

- I can make a setup with 1 mm of extra stock and work zero at the top centre of the stock.
- I can finish a dome with 3D Parallel and a ball end mill, with a perpendicular pass.
- I can cut a part out with a 2D Contour, multiple depths and tabs.
- I can simulate both toolpaths together and post one NC file per tool.
- I can dry run a program 1 inch above the part before cutting.

### Key vocabulary

| Word | Meaning |
| --- | --- |
| **Ball end mill** | A cutter with a round tip. It leaves a smooth finish on curved surfaces. |
| **Flat end mill** | A cutter with a flat tip. It cuts straight walls. |
| **3D Parallel** | A finishing toolpath that runs back and forth in straight lines, following the surface up and down. |
| **Stepover** | How far the tool moves sideways between passes. Smaller is smoother but slower. |
| **2D Contour** | A toolpath that follows an outline, used here to cut the lens out. |
| **Tabs** | Small bridges left uncut so the part doesn't break loose on the last pass. |
| **Stepdown** | How deep the tool cuts on each pass. |
| **Post process** | Turns the toolpaths into an NC file the machine reads. |
| **Dry run** | Running the program in the air, above the part, to check it before cutting. |

### Colour key

| Colour | Meaning |
| --- | --- |
| Green | Safe to change. No real effect on the part. |
| Amber | Changes the finish or the run time. Fine at the values given. |
| Red | Use with caution. A wrong value can ruin the part or the cutter. |

**Amber** in this lesson: the Parallel stepover and the Contour stepdown. **Red**: the Contour's Bottom Height (too high and the lens is not cut free), the contour arrow side, and work zero on the machine.

### Where things are

| Thing | Where on the screen |
| --- | --- |
| **MANUFACTURE** workspace | Workspace switcher (far left of the toolbar) |
| **New Setup** ![New Setup icon: a folder with a green plus](../../assets/fusion/icon-new-setup.png) | MILLING tab → SETUP ▾ |
| **Parallel** ![Parallel icon: a blue box with wavy lines](../../assets/fusion/icon-parallel.png) | MILLING tab → 3D ▾ |
| **2D Contour** ![2D Contour icon: a blue diamond with an outline under it](../../assets/fusion/icon-2d-contour.png) | MILLING tab → 2D ▾ |
| **Simulate** ![Simulate icon: a play button on a part](../../assets/fusion/icon-simulate.png) | MILLING tab → ACTIONS ▾ |
| **Create NC Program** ![Create NC Program icon](../../assets/fusion/icon-create-nc-program.png) | Right-click a toolpath in the Browser |
| **Browser** (Setups) | Left side; each toolpath sits under its setup |
| Toolpath tabs (Tool, Geometry, Heights, Passes, Linking) | Across the top of the toolpath window on the right |

```brief
Part 1 · Setup
1A · Stock and zero | New Setup · Stock: offset Sides 1 mm · Top 1 mm · Bottom 0 | Setup tab: Stock box point · top centre
Part 2 · Parallel finish
2A · Tool | Parallel · 1/4 in ball #2 · 2 flutes | 10000 rpm · 1000 mm/min · plunge 333 · Coolant Disabled
2B · Geometry | Silhouette · Tool outside boundary · Contact Only on
2C · Heights | Bottom Height: Model bottom · Offset 2 mm
2D · Passes | Add Perpendicular Passes ✓ · Stepover 0.4 mm · Both ways | Linking: defaults · OK
Part 3 · Contour cut-out
3A · Tool | 2D Contour · 1/8 in flat #1 · 2 flutes · flute 0.5 in | 10000 rpm · 1000 mm/min · plunge 333 · Coolant Disabled
3B · Geometry | Bottom edge of the lens · arrow outside | Tabs ✓ · defaults
3C · Heights and Passes | Bottom Height: Model bottom | Compensation Left · Multiple Depths 1 mm · Even Stepdowns ✓ · OK
Part 4 · Simulate
4A · Both together | Click Setup1 · Simulate · Accuracy up | Dome smooth · tabs hold the lens
Part 5 · Post
5A · One file per tool | Right-click Parallel → Create NC Program | Carbide 3D (Grbl) · Lens_Parallel · Post
5B · Second file | Right-click 2D Contour → Create NC Program | Lens_Contour · Post
Part 6 · Dry run and cut
6A · Dry run | Z zero 1 in above the stock · run both · hand on stop | Cutter closer than 1 in? STOP
6B · Cut | Re-zero Z on the stock · Lens_Parallel (ball) · Lens_Contour (flat) | Snip and sand the tabs
Extra · Finished early?
X · Try Spiral | Duplicate Parallel · change to Spiral · simulate | Look for the centre divot
```

## Part 1 · Setup

### 1A · Stock and work zero

| Setup | Value |
| --- | --- |
| Workspace | MANUFACTURE |
| Stock mode | Relative size box |
| Stock offset: Sides | 1 mm |
| Stock offset: Top | 1 mm |
| Stock offset: Bottom | 0 mm |
| Work zero (origin) | Stock box point, **top centre** |

1. Open the lens. Switch the workspace to **MANUFACTURE**. The MILLING toolbar appears.
2. **SETUP ▾ → New Setup** ![New Setup icon: a folder with a green plus](../../assets/fusion/icon-new-setup.png). Fusion draws a box of stock round the lens.
3. **Setup** tab: set the origin to **Stock box point** and click the **top centre** point. The triad moves to the middle of the top of the stock.
4. **Stock** tab: **Relative size box**, Sides **1 mm**, Top **1 mm**, Bottom **0**. The stock box grows 1 mm above the dome. **OK**.

> **Pick the right one:** keep the 1 mm on the top. With Top at 0, the top of the stock sits right at the peak of the dome, and the simulation shows a flat uncut patch in the middle.

- [ ] Setup1 is in the Browser
- [ ] The triad sits at the top centre of the stock

## Part 2 · Parallel finish

### 2A · Tool: the 1/4 in ball end mill

| Tool tab | Value |
| --- | --- |
| Tool | #2, 1/4 in ball end mill, 2 flutes |
| Spindle Speed | 10000 rpm |
| Cutting Feedrate | 1000 mm/min |
| Ramp and Plunge Feedrate | 333 mm/min (the default) |
| Coolant | **Disabled** |

1. **3D ▾ → Parallel** ![Parallel icon: a blue box with wavy lines](../../assets/fusion/icon-parallel.png). The Parallel window opens on the right.
2. **Tool** tab → **Select**. In a milling library (not Cutting, which only has laser, plasma and water jet tools), use **Search and filter** to find a **1/4 in ball end mill**. **Select**.
3. Click **Edit** to check the tool. On the **Cutter** tab, set **Number of flutes** to match your real cutter (2 is best for acrylic). On the **Post processor** tab, set its number to **2**, so the Nomad asks for the right tool. **OK**.
   ![1/4 in ball end mill | Edit Tool, Cutter tab: Ball end mill, 2 flutes, 0.25 in diameter, 0.75 in flute length](fusion-edit-tool-cutter-tab-quarter-ball.png)
4. Back on the **Tool** tab, check the speeds against the table. Change **Coolant** from Flood to **Disabled** (the Nomad has no coolant).
   ![Tool tab | Parallel Tool tab: #2 1/4 in ball, 10000 rpm, 1000 mm/min, Coolant still on Flood](fusion-parallel-tool-tab-feeds.png)

> **Test tip:** plastic likes a fast feed. Too slow and the cutter rubs and melts the acrylic instead of cutting chips. 1000 mm/min at 10000 rpm is about 0.05 mm per tooth.

### 2B · Geometry

| Geometry tab | Value |
| --- | --- |
| Machining Boundary | Silhouette |
| Tool Containment | Tool outside boundary |
| Contact Only | On (the default) |

1. **Geometry** tab. Set **Machining Boundary** to **Silhouette**. You don't pick anything: Fusion traces the lens outline for you.
2. Set **Tool Containment** to **Tool outside boundary**, so the ball finishes right over the edge of the dome.
   ![Geometry tab | Parallel Geometry tab: Silhouette, Tool outside boundary, Contact Only ticked](fusion-parallel-geometry-tab.png)

### 2C · Heights

| Heights tab | Value |
| --- | --- |
| Bottom Height: From | Model bottom |
| Bottom Height: Offset | **2 mm** |

1. **Heights** tab. Leave Clearance, Retract and Top as they are.
2. **Bottom Height:** From **Model bottom**, Offset **2 mm**. The ball now stops where the dome meets the flat disc. The 2D Contour cuts the side wall later, straight.
   ![Heights tab | Parallel Heights tab: Bottom Height from Model bottom (set the Offset to 2 mm)](fusion-parallel-heights-tab.png)

### 2D · Passes and Linking

| Passes tab | Value |
| --- | --- |
| Tolerance | 0.010 mm |
| Add Perpendicular Passes | ✓ |
| Stepover | **0.4 mm** |
| Direction | Both ways |
| Stock to Leave | Off |

1. **Passes** tab. Tick **Add Perpendicular Passes**: one toolpath runs along, then across, and blends out the marks.
2. Set **Stepover** to **0.4 mm**. Check the decimal: 0.04 mm makes the job take over an hour.
   ![Passes tab | Parallel Passes tab: Add Perpendicular Passes ticked. This one shows 0.040 mm; type 0.4](fusion-parallel-passes-tab.png)
3. **Linking** tab: leave the defaults. **OK**. Fusion works out the toolpath (blue lines over the dome).
   ![Linking tab | Parallel Linking tab: the defaults](fusion-parallel-linking-tab.png)

> **What changed:** at 0.4 mm the ball leaves ridges only about 0.006 mm high, which polish out. Use 0.2 mm if you want it finer; it takes about twice as long.

- [ ] Parallel1 is under Setup1 with a green tick
- [ ] Blue toolpath lines run both ways over the dome

## Part 3 · Contour cut-out

### 3A · Tool: the 1/8 in flat end mill

| Tool tab | Value |
| --- | --- |
| Tool | #1, 1/8 in flat end mill, 2 flutes, flute length 0.5 in |
| Spindle Speed | 10000 rpm |
| Cutting Feedrate | 1000 mm/min |
| Ramp and Plunge Feedrate | 333 mm/min |
| Coolant | **Disabled** |

1. **2D ▾ → 2D Contour** ![2D Contour icon: a blue diamond with an outline under it](../../assets/fusion/icon-2d-contour.png). (Not 2D Adaptive: that clears big areas; Contour follows one outline.)
2. **Tool** tab → **Select**. In a milling library, **Search and filter**: **Flat end mill**, **1/8 in** (3.175 mm). **Select**.
3. **Edit**, **Cutter** tab: set **Number of flutes** to match your cutter. Check the **Flute length** (0.5 in = 12.7 mm) is longer than the stock is thick (about 5.5 mm). **OK**.
   ![1/8 in flat end mill | Edit Tool, Cutter tab: Flat end mill, 2 flutes, 0.125 in diameter, 0.5 in flute length](fusion-edit-tool-cutter-tab-eighth-flat.png)
4. On the **Tool** tab, set **Coolant** to **Disabled** and check the speeds against the table.
   ![Tool tab | 2D Contour Tool tab: #1 1/8 in flat, 10000 rpm, 1000 mm/min. Change Coolant from Flood to Disabled](fusion-2d-contour-tool-tab-feeds.png)

### 3B · Geometry and tabs

| Geometry tab | Value |
| --- | --- |
| Contour Selection | The **bottom** edge of the lens |
| Red arrow | On the **outside** of the lens |
| Tabs | ✓, the defaults: Rectangular, 3.175 mm wide, 0.794 mm high, By distance, 25.4 mm |

1. **Geometry** tab. Click the **bottom edge** of the lens. It turns blue and **Closed Chain 1** appears in the list.
2. Look at the red arrow: the tool must be on the **outside** of the lens. If not, click the arrow to flip it.
3. Tick **Tabs** (just under Contour Selection). Leave the defaults. Grey tab boxes appear round the bottom of the lens, about 5 of them.
   ![Geometry tab | 2D Contour Geometry tab: Closed Chain 1, Tabs ticked with the defaults](fusion-2d-contour-geometry-tabs.png)
   ![Chain and tabs | The blue chain on the bottom edge, the red arrow outside and the tab boxes round the lens](fusion-2d-contour-bottom-edge-tabs-view.png)

> **Pick the right one:** an arrow on the inside cuts into the lens. The tabs sit at the bottom of the cut, so the lens stays put on the last pass.

### 3C · Heights and Passes

| Heights and Passes | Value |
| --- | --- |
| Bottom Height | **Model bottom**, Offset 0 |
| Sideways Compensation | Left (the default, climb milling) |
| Multiple Depths | ✓, Maximum Roughing Stepdown **1 mm** |
| Use Even Stepdowns | ✓ |
| Finishing Stepdowns | 0 |
| Roughing Passes, Stock to Leave | Off |

1. **Heights** tab. Set **Bottom Height** to **Model bottom**, so the contour cuts all the way through the 2 mm disc, not just to the base of the dome.
2. **Passes** tab. Leave **Sideways Compensation** on **Left**.
   ![Passes tab | 2D Contour Passes tab: Sideways Compensation Left, Multiple Depths 1.00 mm](fusion-2d-contour-passes-tab.png)
3. Tick **Multiple Depths** and set **Maximum Roughing Stepdown** to **1 mm**. Tick **Use Even Stepdowns**, so every pass is the same depth. Leave **Stock to Leave** off. **OK**.
   ![Multiple Depths | Multiple Depths: 1.00 mm stepdown, Rough Final ticked, Stock to Leave off](fusion-2d-contour-passes-multiple-depths.png)

> **What changed:** the usual rule is a stepdown of half the cutter diameter (about 1.5 mm here). 1 mm is a little gentler on the Nomad and still gets through in about 6 passes.

- [ ] 2D Contour1 is under Setup1, after Parallel1
- [ ] The toolpath goes round the outside of the lens and steps down to the bottom

## Part 4 · Simulate

### 4A · Simulate both together

1. In the Browser, click **Setup1** so both toolpaths run.
2. **ACTIONS ▾ → Simulate** ![Simulate icon: a play button on a part](../../assets/fusion/icon-simulate.png). Press play. Set **Colorization** to **Operation**, so each toolpath shows in its own colour.
3. For a smoother picture, drag the **Accuracy** slider (Stock section, right-hand panel) towards high and play again.
4. Orbit round. The dome is smooth all over, the wall is cut, and the tabs hold the lens to the four corner blocks. **Exit Simulation**.
   ![After Parallel | After Parallel: a smooth dome with no dip in the middle. The corner peaks are stock the toolpath never reaches](fusion-simulation-parallel-dome-result.png)
   ![After Contour | After the contour: the side wall cut (green) and the tabs holding the lens](fusion-simulation-contour-cut-out-tabs.png)

- [ ] No red in the simulation (no collisions)
- [ ] The dome has no dip or ring in the centre
- [ ] The tabs hold the lens

## Part 5 · Post

### 5A · Lens_Parallel (the ball end mill)

| NC Program | Value |
| --- | --- |
| Post | Carbide 3D (Grbl) / carbide3d |
| Name and File name | Lens_Parallel |
| Operations tab | Parallel1 only |

1. Right-click **Parallel1** in the Browser → **Create NC Program** ![Create NC Program icon](../../assets/fusion/icon-create-nc-program.png). The NC Program window opens.
   ![Create NC Program | Right-click a toolpath: Create NC Program is near the top](fusion-operation-right-click-menu.png)
2. **Post**: click the folder icon, **Fusion library**, then **Carbide 3D (Grbl)**. **Select** (you don't need Copy selected or Export selected).
   ![Carbide 3D post | Post Library: Carbide 3D (Grbl), the generic milling post for Carbide 3D](fusion-post-library-carbide3d-grbl.png)
3. Name and File name: **Lens_Parallel**. Pick your **Output folder**.
   ![NC Program settings | NC Program settings: Carbide 3D (Grbl), Lens_Parallel](fusion-nc-program-settings.png)
4. Click the **Operations** tab and check only Parallel1 is ticked. **Post**. Fusion saves Lens_Parallel.nc.

### 5B · Lens_Contour (the flat end mill)

1. Right-click **2D Contour1** → **Create NC Program**.
2. Same post. Name and File name: **Lens_Contour**. Check the **Operations** tab shows only the 2D Contour. **Post**.
   ![NC Program, contour | NC Program for the contour. Name it Lens_Contour](fusion-nc-program-contour-settings.png)

> **What changed:** one file per tool keeps it simple on the Nomad: run the ball file, change the cutter, run the flat file. You can also put both in one file by right-clicking **Setup1** instead.

- [ ] Lens_Parallel.nc and Lens_Contour.nc are in your output folder

## Part 6 · Dry run and cut

### 6A · Dry run 1 inch above the part

Sample programs from this lesson (first drafts, being re-checked: post your own from Part 5 and use those).

- [Lens_Parallel.nc](Lens_Parallel.nc): run first, with the 1/4 in ball end mill (T2)
- [Lens_Contour.nc](Lens_Contour.nc): run second, with the 1/8 in flat end mill (T1)

> **Safety warning: dry run first.** Before cutting anything, set **Z zero 1 inch (25.4 mm) above the top of the stock** and run each program in the air. Watch that the cutter moves where you expect: centred on the stock, the right size and the right direction. **Keep your hand on the stop and be ready to kill the program.** If the cutter ever comes **closer than 1 inch** to the part, stop it at once: something is set up wrong. Only after a clean dry run do you set Z zero on the real top of the stock and cut.

1. Clamp the acrylic. Load the 1/4 in ball end mill. In Carbide Motion, zero X and Y at the **centre** of the stock.
2. Set Z zero **1 inch above** the top of the stock. Run **Lens_Parallel** and watch it cut air.
3. At the tool change, load the 1/8 in flat. The Nomad measures the new tool with its tool length sensor. Run **Lens_Contour** in the air too.

- [ ] Both programs ran in the air and never came closer than 1 inch to the stock
- [ ] The paths were centred on the stock

### 6B · Cut the lens

1. Set Z zero on the **real top** of the stock.
2. Run **Lens_Parallel** with the ball end mill, then **Lens_Contour** with the flat end mill. Listen: if it sounds rough, slow it down with Carbide Motion's feed override.
3. When it's done, snip or file the tabs off and sand them flush.

- [ ] The lens is cut free, held only by the tabs
- [ ] The dome is smooth, with no mark in the centre

## Extra · Finished early?

Why Parallel and not Spiral? Spiral sounds perfect for a round dome, but on this lens it leaves a small divot in the centre, where the spiral starts.

1. Right-click **Parallel1** → **Duplicate**. Make a new **3D ▾ Spiral** with the same tool, Silhouette, Tool outside boundary and 0.4 mm stepover instead.
2. Simulate it and look at the centre of the dome. Then simulate Spiral **after** Parallel: the divot comes back, so it's Spiral cutting into the centre, not the model.
   ![Spiral result | Spiral: the ring in the middle of the dome](fusion-spiral-sim-lens-corners.png)
3. Delete or suppress the Spiral before you post.

## Troubleshooting

| Problem | Fix |
| --- | --- |
| A flat uncut patch on top of the dome | Setup → Stock tab: Top offset 1 mm, not 0. |
| A divot or ring in the centre of the dome | You used Spiral. Use Parallel instead. |
| The Parallel takes over an hour | Stepover is 0.04 mm. Make it 0.4 mm. |
| A round groove around the bottom of the lens | Parallel Heights: Bottom Height Offset 2 mm from Model bottom. |
| The lens isn't cut free after the contour | Contour Heights: Bottom Height = Model bottom. |
| The contour cuts into the lens | Geometry tab: flip the red arrow to the outside. |
| No Tabs on the Passes tab | Tabs are on the Geometry tab, under Contour Selection. |
| The tool search only shows laser, plasma and water jet | That's the Cutting library. Open a milling library. |
| The acrylic melts or gums up | Feed faster or lower the rpm. Don't slow the feed below about 750 mm/min. |
| Only one toolpath simulates | Click Setup1 before Simulate. |
| The Nomad asks for the wrong tool number | Edit Tool → Post processor tab: ball #2, flat #1. |
