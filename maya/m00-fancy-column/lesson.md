---
title: Make a Fancy Column in Maya
program: Maya
foldintro: yes
lesson: 0
blurb: Turn a cube into a tall column in Autodesk Maya, then shape it with edge loops, scaling, moving and extruding. The same column as the Blender lesson, so you can compare the two programs. About one class period.
---
You make the same **fancy column** you made in Blender, this time in **Autodesk Maya**, a program many game and film studios use. You stretch a cube into a tall column, add **edge loops** (rings around the column) and shape them into bands, grooves and a decorated top. Watch for what is the same as Blender and what is different.

**The Maya series:** Getting Started 0 · Make a Fancy Column in Maya (this lesson) · [Getting Started 1 · Make a Snowman in Maya: Colours, Light and a Render](../m01-snowman/)

### About this lesson

- **Learning objective:** We are learning to find our way around Maya and shape a model with edge loops, scaling, moving and extruding.
- **Prior knowledge:** [Blender · Make a Fancy Column](../../blender/fancy-column/) (loop cuts, selecting loops, scaling, moving and extruding: the same ideas, with Maya's menus and names)
- **File you need:** none. You start a new scene.
- **Time:** about one class period

### Success criteria

- I can make a cube and type its exact width, height and depth in the Channel Box.
- I can add and remove edge loops.
- I can look around my model from any side.
- I can select a whole edge loop and scale or move it.
- I can extrude a face and save my scene with my name.

### Key vocabulary

| Word | Meaning |
| --- | --- |
| **Channel Box** ![Channel Box button icon](../../assets/maya/icon-panel-switch-show-channel-box-layer-editor.png) | The panel on the right side of Maya that shows the numbers for the selected object: where it is, its size and how it was made. |
| **INPUTS** | The part of the Channel Box under the object's numbers. **polyCube1** in it holds the cube's Width, Height and Depth. |
| **Marking menu** | A ring of choices that pops up around your mouse when you hold down the right mouse button on an object. |
| **Component mode** | Working on the pieces of an object (vertices, edges or faces) instead of the whole object. Like Edit Mode in Blender. |
| **Edge loop** | A ring of edges that goes all the way around the model. Blender calls adding one a loop cut. |
| **Tool Box** | The column of tool buttons down the left side of Maya: Select, Move, Rotate and Scale. |

### Blender and Maya side by side

| In Blender | In Maya |
| --- | --- |
| Z is up | **Y is up** (green) |
| Sidebar → Dimensions | **Channel Box → INPUTS → polyCube1** ![Channel Box button icon](../../assets/maya/icon-panel-switch-show-channel-box-layer-editor.png) |
| Tab for Edit Mode | Hold the **right mouse button** on the object → **Edge** ![Edge mode icon](../../assets/maya/icon-modeling-toolkit-edge-mode.png), **Face** ![Face mode icon](../../assets/maya/icon-modeling-toolkit-face-mode.png) or **Object Mode** ![Object Mode icon](../../assets/maya/icon-modeling-toolkit-object-mode.png) |
| Loop Cut tool | **Mesh Tools → Insert Edge Loop** ![Insert Edge Loop icon](../../assets/maya/icon-menu-mesh-tools-insert-edge-loop.png) |
| Select → Select Loops → Edge Loops | **Double-click** an edge |
| Dissolve Edges | **Edit Mesh → Delete Edge/Vertex** ![Delete Edge/Vertex icon](../../assets/maya/icon-menu-edit-mesh-delete-edge-vertex.png) |
| Middle mouse drag to spin the view | **Alt + left mouse** drag |

### Where things are

| Thing | Where on the screen |
| --- | --- |
| **Menu bar** | Across the top of the window: File, Edit, Create, Select, Modify, Display, Windows, then the menus for the menu set (Mesh, Edit Mesh, Mesh Tools …) |
| **Menu set** | The drop-down box at the far left of the line under the menu bar. It should say **Modeling**. |
| **Tool Box** | Down the left edge of the window: Select, Lasso, Paint Select, Move, Rotate, Scale |
| **Channel Box** ![Channel Box button icon](../../assets/maya/icon-panel-switch-show-channel-box-layer-editor.png) | Right side of the window. If it is gone, click **Windows → General Editors → Channel Box / Layer Editor** ![Channel Box button icon](../../assets/maya/icon-panel-switch-show-channel-box-layer-editor.png). |
| **Viewport** | The big grey area in the middle with the grid. |

```brief
Part 1 · Set up the cube
1 · Set up the cube | File → New Scene · Create → Polygon Primitives → Cube | INPUTS polyCube1: Width 1.5, Height 6, Depth 1.5 · Translate Y 3
Part 2 · Add edge loops
2 · Add edge loops | Mesh Tools → Insert Edge Loop | About five rings near the top and five near the bottom
Part 3 · Remove an edge loop
3 · Remove a loop | Right mouse → Edge · double-click an edge | Edit Mesh → Delete Edge/Vertex
Part 4 · Look around
4 · Look around | Alt + left mouse: spin · Alt + middle: slide · Alt + right: zoom | F frames the column
Part 5 · Squeeze a ring
5 · Squeeze a ring | Double-click a ring · Scale tool | Drag the yellow centre box
Part 6 · Move a ring
6 · Move a ring | Insert an edge loop · double-click it | Move tool, green arrow, drag up or down
Part 7 · Shape two rings at once
7 · Shape two rings | Double-click one ring · Shift + double-click another | Scale
Part 8 · Make it fancy
8 · Make it fancy | Close edge loops · scale or move | Right mouse → Face · Edit Mesh → Extrude the top face
Part 9 · Assignment
9 · Fancy column | Edge loops, select loops, scale, move, extrude | File → Save Scene As with your name
```

## Part 1 · Set up the cube

| Channel Box | Value |
| --- | --- |
| polyCube1 → Width | 1.5 |
| polyCube1 → Height | 6 |
| polyCube1 → Depth | 1.5 |
| pCube1 → Translate Y | 3 |

**Quick notes:** Maya's cube starts 1 unit on each side. Height 6 makes it tall. It grows up and down from the middle, so Translate Y 3 lifts it to stand on the grid.

1. Open Maya. Click **File → New Scene** ![New Scene icon](../../assets/maya/icon-status-01-new-scene.png) (Shortcut: Ctrl + N). The viewport shows an empty grid.
2. Check the **menu set** box at the far left, under the menu bar. If it doesn't say **Modeling**, click it and choose **Modeling**.
3. Click **Create → Polygon Primitives → Cube** ![Polygon Cube icon](../../assets/maya/icon-shelf-02-cube.png). A small grey cube appears in the middle of the grid.
   ![New cube | Maya window right after making the cube: the cube sits in the middle of the grid, and here the right side shows the Attribute Editor](../../assets/maya/shots/full-window-new-cube-attribute-editor.png)
4. Look at the **Channel Box** ![Channel Box button icon](../../assets/maya/icon-panel-switch-show-channel-box-layer-editor.png) on the right. If the right side shows the **Attribute Editor** instead (tabs along the top: pCube1, pCubeShape1, polyCube1, and a long list of grey bars), click **Windows → General Editors → Channel Box / Layer Editor** to switch to the Channel Box. At the top it says **pCube1**. Under it, in **INPUTS**, click **polyCube1**. A list opens with **Width**, **Height** and **Depth**.
   ![Channel Box | Maya window with the Channel Box on the right: pCube1 at the top, and polyCube1 under INPUTS](../../assets/maya/shots/full-window-new-cube-channel-box.png)
5. Click in **Height**, type **6**, press **Enter**. The cube stretches up and down.
6. Click in **Width**, type **1.5**, press **Enter**. Do the same for **Depth**.
7. Click in **Translate Y** (near the top of the Channel Box), type **3**, press **Enter**. The column jumps up so its bottom sits on the grid.

- [ ] A tall, thin block stands on the grid
- [ ] polyCube1 shows Width 1.5, Height 6, Depth 1.5, and Translate Y is 3

## Part 2 · Add edge loops

Edge loops are rings that go around the column, like loop cuts in Blender. They let you shape one section without changing the rest.

1. Click **Mesh Tools → Insert Edge Loop** ![Insert Edge Loop icon](../../assets/maya/icon-menu-mesh-tools-insert-edge-loop.png).
2. Move your mouse onto one of the column's **upright** (up and down) edges until it lights up. Hold the **left** mouse button down on it and drag up or down: a ring slides along the column, and it stays where you let go. Clicking a face does nothing; it has to be an edge.
3. Keep adding rings the same way: about **five** near the top and **five** near the bottom (about ten in all). They don't need to be evenly spaced. The tool stays on, so every click adds another ring. An extra one by mistake? **Edit → Undo** (Shortcut: Ctrl + Z).
   - To move a ring you already made, click **Mesh Tools → Slide Edge** ![Slide Edge icon](../../assets/maya/icon-menu-mesh-tools-slide-edge.png), double-click the ring, then hold the **middle** mouse button (the wheel) and drag. Click the **Select Tool** ![Select Tool icon](../../assets/maya/icon-toolbox-select.png) when you are done.
4. When you are done, click the **Select Tool** ![Select Tool icon](../../assets/maya/icon-toolbox-select.png) (Shortcut: Q) (the arrow at the top of the Tool Box). The Insert Edge Loop tool stops.

- [ ] About ten rings go around the column, grouped near the top and bottom

## Part 3 · Remove an edge loop

Everyone adds a ring in the wrong place sometimes. Here is how to fix it.

1. Add one extra ring on purpose in the middle with **Mesh Tools → Insert Edge Loop** ![Insert Edge Loop icon](../../assets/maya/icon-menu-mesh-tools-insert-edge-loop.png), then click the **Select Tool** ![Select Tool icon](../../assets/maya/icon-toolbox-select.png).
2. Move your mouse over the column, **hold down the right mouse button**, and a marking menu pops up. Slide to **Edge** ![Edge mode icon](../../assets/maya/icon-modeling-toolkit-edge-mode.png) (Shortcut: F10) and let go. The column shows its edges, ready to pick.
3. **Double-click** one edge of the extra ring. The whole ring lights up, all the way around.
4. Click **Edit Mesh → Delete Edge/Vertex** ![Delete Edge/Vertex icon](../../assets/maya/icon-menu-edit-mesh-delete-edge-vertex.png) (Shortcut: Ctrl + Delete). The ring disappears. Don't use the plain **Delete** key: it removes the edges but leaves stray points on the corners. Delete Edge/Vertex takes the points too.
5. If you want it back, use **Mesh Tools → Insert Edge Loop** ![Insert Edge Loop icon](../../assets/maya/icon-menu-mesh-tools-insert-edge-loop.png) again.

- [ ] The extra ring in the middle is gone
- [ ] The column still has its rings at the top and bottom

## Part 4 · Look around

In Maya you hold **Alt** while you use the mouse to move the view. This is different from Blender, so practise it now.

1. Hold **Alt** and drag with the **left** mouse button. The view spins around the column.
2. Hold **Alt** and drag with the **middle** mouse button (press the wheel). The view slides left, right, up and down.
3. Hold **Alt** and drag with the **right** mouse button, or roll the wheel. The view zooms in and out.
4. If you lose the column, click **View → Frame Selection** (Shortcut: F, with the mouse over the viewport) in the viewport's own menu. The view jumps to fit the selected thing.

- [ ] I can spin, slide and zoom the view, and press F to find the column again

## Part 5 · Squeeze a ring

1. Make sure you are still picking edges (right mouse button on the column → **Edge** ![Edge mode icon](../../assets/maya/icon-modeling-toolkit-edge-mode.png)).
2. **Double-click** an edge of a ring. The whole ring lights up.
3. Click the **Scale Tool** ![Scale Tool icon](../../assets/maya/icon-toolbox-scale.png) (Shortcut: R) in the Tool Box. Coloured handles with small boxes on the ends appear on the ring.
4. Drag the **green square** (between the red and blue handles) toward the middle. The ring pulls in on all four sides but keeps its height, and the column gets thinner there. The **yellow box in the middle** works too, but it squashes the ring up and down as well.

- [ ] One section of the column is skinnier than the rest

## Part 6 · Move a ring

1. Use **Mesh Tools → Insert Edge Loop** ![Insert Edge Loop icon](../../assets/maya/icon-menu-mesh-tools-insert-edge-loop.png) to add a new ring near the bottom, then click the **Select Tool** ![Select Tool icon](../../assets/maya/icon-toolbox-select.png).
2. **Double-click** an edge of the new ring so the whole ring is selected.
3. Click the **Move Tool** ![Move Tool icon](../../assets/maya/icon-toolbox-move.png) (Shortcut: W) in the Tool Box. Red, green and blue arrows appear.
4. Drag the **green** arrow. In Maya, green (Y) is up and down, so the ring slides only up or down.

- [ ] A ring has moved up or down, and the shape of the column changed

## Part 7 · Shape two rings at once

1. **Double-click** an edge of one ring. The whole ring lights up.
2. Hold **Shift** and **double-click** an edge of a second ring. Now both rings are selected.
3. To check, hold **Alt** and drag with the left mouse button to spin your view. Both rings should be lit up on every side.
4. Click the **Scale Tool** ![Scale Tool icon](../../assets/maya/icon-toolbox-scale.png) and drag the **yellow centre box** to the left. Both rings squeeze together.

- [ ] Two rings are selected all the way around
- [ ] Scaling changed both rings at the same time

## Part 8 · Make it fancy

1. Add a few edge loops very close together, then scale or move them to make bands and grooves.
2. To raise the top, hold the **right mouse button** on the column and choose **Face** ![Face mode icon](../../assets/maya/icon-modeling-toolkit-face-mode.png) (Shortcut: F11).
3. Click the top face of the column. It lights up.
4. Click **Edit Mesh → Extrude** ![Extrude icon](../../assets/maya/icon-menu-edit-mesh-extrude.png) (Shortcut: Ctrl + E). A handle appears on the top face.
5. Drag the **blue** arrow of that handle up. A new piece grows from the top. (After an extrude, the blue arrow points straight out of the face, which here is up.)
   - **Want each face to go its own way?** Right after the extrude, a small **polyExtrudeFace1** box pops up in the viewport. Click **Keep Faces Together: On** to switch it to **Off**. Each selected face then pulls out on its own, like Blender's Extrude Individual Faces. (It is also in the Channel Box under INPUTS → polyExtrudeFace1; type 0 for off.)
     ![Keep Faces Together | The polyExtrudeFace1 box that pops up after an extrude, with Keep Faces Together at the bottom](../../assets/maya/shots/extrude-in-view-editor-keep-faces-together.png)
6. Hold the **right mouse button** on the column and choose **Object Mode** ![Object Mode icon](../../assets/maya/icon-modeling-toolkit-object-mode.png) (Shortcut: F8) when you are done.

- [ ] Your column has at least three different shaped sections
- [ ] The top has been extruded or shaped

## Part 9 · Assignment

Make a **fancy column** using the skills from this lesson: edge loops, selecting loops, scaling, moving and extruding. Try different ideas, like a wide base, a thin middle and a decorated top.

1. Click **File → Save Scene As** (Shortcut: Ctrl + Shift + S).
2. In the **File name** box at the bottom, type the file name with your name, for example **FancyColumn_YourName**. Leave **Files of type** on **Maya Binary**. Maya saves it in the **scenes** folder of your project.
   ![Save As window | The Save As window: type the name in the File name box at the bottom; Files of type says Maya Binary](../../assets/maya/shots/save-scene-as-window.png)
3. Click **Save As**.

- [ ] My column uses edge loops, scaling, moving and extruding
- [ ] My scene is saved with my name

## Extra · Finished early?

Optional. Put your Maya column beside your Blender column in your head (or on screen) and write down **two things that were easier in Maya** and **two that were easier in Blender**. Then try one more trick: select a ring, use the **Scale Tool** ![Scale Tool icon](../../assets/maya/icon-toolbox-scale.png), and drag only the **red** box. The ring squashes in one direction only, like a flat side on the column.
