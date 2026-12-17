---
title: Godot 2D 1: Your First Scene
program: Godot
foldintro: yes
status: approved
blurb: Your first time in Godot. Make a project, find your way around the editor, put a picture in a 2D scene, move, turn and scale it, then run it. About 30 minutes.
---
You make your first Godot project and a 2D scene with the Godot logo in it, then run it as a game window. These steps are for Godot 4.6. The standard and .NET versions both work.

**Godot 2D series:** 1 Your first scene (this lesson) · [2 Move with the arrow keys](../g2d-2-arrow-keys/) · [3 Run and jump](../g2d-3-run-and-jump/) · [4 Collect the coins](../g2d-4-coins/) · [5 Keep score](../g2d-5-score/)

### About this lesson

- **Learning objective:** We are learning to find our way around the Godot editor and build a simple 2D scene.
- **Prior knowledge:** none. This is the first Godot lesson.
- **File you need:** none. Godot makes everything.
- **Time:** about 30 minutes

### Success criteria

- I can make a new Godot project.
- I can make a 2D scene and add a Sprite2D node with a picture.
- I can move, turn and scale the picture with the tools and the Inspector.
- I can save the scene and run it in a game window.

### Key vocabulary

| Word | Meaning |
| --- | --- |
| **Project** | One game. It's a folder holding every file the game uses. |
| **Scene** | One piece of a game, like a level or a player, saved as a `.tscn` file. |
| **Node** | One building block in a scene, like a picture, a sound or a camera. |
| **Scene tree** | The list of nodes in a scene. Nodes can sit inside (under) other nodes. |
| **Sprite2D** ![Sprite2D icon: a blue smiling face](../../assets/godot/icon-node-sprite-2d.png) | A node that shows a 2D picture. |
| **Inspector** | The panel that shows the settings of the selected node. |
| **Texture** | The picture a Sprite2D shows. |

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
| **Project Manager** | The first window when Godot opens. It lists your projects. |
| **Main screen buttons**: **2D** ![2D button](../../assets/godot/icon-main-2d.png), **3D**, **Script** ![Script button: a scroll and the word Script](../../assets/godot/icon-main-script.png), **Game** ![Game button: a joystick and the word Game](../../assets/godot/icon-main-game.png), **AssetLib** ![AssetLib button: a download arrow and the word AssetLib](../../assets/godot/icon-main-assetlib.png) | Top middle of the editor |
| **Viewport** | The big middle area where you see and arrange the scene |
| **Scene** dock | Top-left. It shows the scene tree. |
| **FileSystem** dock | Bottom-left. It shows the project's files. |
| **Inspector** | Right side |
| **Run** buttons (▶ Run Project, ▶ Run Current Scene, ■ Stop) | Top-right corner |
| **Output** | Bottom panel. Click **Output** along the bottom edge to open it. |

If a dock goes missing: **Editor → Editor Layout → Default**.

```brief
Part 1 · Make the project
1 · Project | Project Manager → + Create | Name MyFirst2D · Forward+ · Create
Part 2 · Look around
2 · Tour | 2D button · Scene · FileSystem · Inspector | Scroll = zoom · middle-drag = pan
Part 3 · Build the scene
3A · Root | Scene dock → 2D Scene | Click the name · rename Main
3B · Sprite | + Add Child Node → Sprite2D | Texture: drag icon.svg
3C · Place it | Position 576 · 324 | Move · Rotate · Scale tools
Part 4 · Save and run
4 · Run | Scene → Save Scene → main.tscn | Run Project (F5) → Select Current · close window
Extra · Finished early? (optional)
More logos | Ctrl+D duplicate × 3 | Modulate colours · Rotation 45°
```

## Part 1 · Make the project

| Create New Project | Value |
| --- | --- |
| **Project Name** | `MyFirst2D` |
| **Project Path** | your **OneDrive - Winnipeg School Division → Documents** folder (Godot fills it in) |
| **Renderer** | **Forward+** |
| **Version Control Metadata** | leave it |

1. Open **Godot**. The **Project Manager** window opens with a list of projects. The first time, it says **You don't have any projects yet**.

@figure ../../assets/godot/project-manager-empty.png No projects yet | The Project Manager the first time: no projects yet. Create New Project in the middle does the same as + Create at the top left.

2. Click **+ Create** ![Create button: a plus sign and the word Create](../../assets/godot/icon-pm-create.png) (top-left). The **Create New Project** window opens.
3. In **Project Name**, type `MyFirst2D`. Check that **Create Folder** is ticked, so Godot makes a folder for it.
4. Under **Renderer**, choose **Forward+**. The school laptops have strong graphics cards, so they can use the best renderer.
5. Click **Create** (or **Create & Edit**). The editor opens. It may take a few seconds the first time.

> **Yellow warning: "The selected path is not empty"?** You already made MyFirst2D, maybe on another laptop. Your projects save to OneDrive, so they follow you to any school computer you sign in to. Don't click Create. Click **Cancel**, then click **Import** ![Import button: a folder and the word Import](../../assets/godot/icon-pm-import.png) in the Project Manager, open **OneDrive - Winnipeg School Division → Documents →** your MyFirst2D folder, and choose **project.godot**. If a box says **This folder is not empty**, click **Cancel**, never OK: OK pulls everything in that folder into your project.

@figure ../../assets/godot/create-project-not-empty.png Folder warning | The yellow warning under Project Path means a folder with this name is already there. Cancel and use Import instead.

@figure ../../assets/godot/warning-folder-not-empty.png Folder warning | If this box comes up, click Cancel.
6. Next time, your project is listed in the Project Manager with its folder and the Godot version, **4.6**. Double-click it to open it.

@figure project-list.png Project in the list | A project in the Project Manager list: its name, its folder in OneDrive Documents, and the Godot version (4.6) it was made with.

@figure ../../assets/godot/editor-new-project-3d.png New project | A new project opens in the 3D view, with an empty scene. That's normal: you switch to 2D in Part 2.

- [ ] The Godot editor is open, with **MyFirst2D** in the title bar

## Part 2 · Look around

| To do this in the viewport | Do this |
| --- | --- |
| Zoom in and out | Scroll the mouse wheel |
| Move the view (pan) | Hold the **middle mouse button** and drag (or hold **Space** and drag) |

1. Click **2D** ![2D button](../../assets/godot/icon-main-2d.png) in the main screen buttons (top middle). The viewport shows a flat grid.
2. Find the **Scene** dock (top-left), the **FileSystem** dock (bottom-left) and the **Inspector** (right side).
3. In the FileSystem dock, find **icon.svg** ![icon.svg in the FileSystem dock, under res://](../../assets/godot/icon-file-icon-svg.png). It's the Godot logo, and every new project has it.

@figure ../../assets/godot/filesystem-icon-svg.png FileSystem dock | The FileSystem dock (bottom-left): res:// is your project folder, and icon.svg is inside it.

4. Scroll in the viewport to zoom, and middle-drag to move around. A faint **purple-blue rectangle** shows the edges of the game window. Your scene should fit inside it.

- [ ] You can find the Scene, FileSystem and Inspector docks
- [ ] You can see the purple-blue game window rectangle in the 2D viewport

## Part 3 · Build the scene

### 3A · The root node

1. In the **Scene** dock, click **2D Scene** ![2D Scene button: a blue circle and the words 2D Scene](../../assets/godot/icon-root-2d-scene.png). A node called **Node2D** ![Node2D icon: a blue circle](../../assets/godot/icon-node-2d.png) appears. It is the **root**, the top of the scene tree.

@figure ../../assets/godot/editor-2d-node2d-root.png Node2D root | After clicking 2D Scene: Node2D is the root in the Scene dock, and the purple-blue rectangle in the viewport is the edge of the game window.

2. Click the name **Node2D** (the words, not the blue circle icon beside them). When it turns into a box you can type in, type `Main` and press **Enter**. If it doesn't, right-click **Node2D** and choose **Rename** ![Rename in the right-click menu](../../assets/godot/menu-item-rename.png). **Shortcut: F2**

@figure ../../assets/godot/scene-dock-node2d.png Scene dock | The Scene dock: click the word Node2D to rename it, not the blue circle beside it.

> Don't double-click the node: that only centres the view on it.

### 3B · Add a picture

| Sprite2D (Inspector) | Value |
| --- | --- |
| **Texture** | icon.svg |

1. With **Main** selected, click the **+** ![Add Child Node button: a plus sign](../../assets/godot/icon-add-child-node.png) button at the top of the Scene dock (**Add Child Node**, Shortcut: Ctrl+A). The **Create New Node** window opens.

@figure ../../assets/godot/create-new-node-window.png Create New Node | The Create New Node window. Type in the Search box at the top to find a node instead of scrolling the long list.

2. Type `sprite2d`, click **Sprite2D** ![Sprite2D icon: a blue smiling face](../../assets/godot/icon-node-sprite-2d.png) and click **Create**. **Sprite2D** ![Sprite2D icon: a blue smiling face](../../assets/godot/icon-node-sprite-2d.png) appears, indented under Main.

@figure ../../assets/godot/search-sprite2d.png Pick Sprite2D | Searching sprite2d: pick Sprite2D (highlighted), not AnimatedSprite2D just above it.

> **Pick the right one:** **Sprite2D** ![Sprite2D icon: a blue smiling face](../../assets/godot/icon-node-sprite-2d.png), not **Sprite3D** or **AnimatedSprite2D** ![AnimatedSprite2D icon: stacked blue faces](../../assets/godot/icon-node-animated-sprite-2d.png). Sprite2D is the plain 2D picture node.

3. Drag **icon.svg** ![icon.svg in the FileSystem dock, under res://](../../assets/godot/icon-file-icon-svg.png) from the **FileSystem** dock onto the empty **Texture** box ![Texture box in the Inspector, showing <empty>](../../assets/godot/inspector-texture-empty.png) in the **Inspector**. The Godot logo appears in the viewport.

@figure ../../assets/godot/inspector-texture-filled.png Texture filled | The Texture box now shows the Godot logo. The curved arrow beside it means the setting was changed; clicking it would empty the box again.

### 3C · Place it, turn it, scale it

| Sprite2D → Transform (Inspector) | x | y |
| --- | --- | --- |
| **Position** | `576` | `324` |
| **Rotation** | `0` ° | |
| **Scale** | `1` | `1` |

@figure ../../assets/godot/inspector-node2d-transform.png Transform row | The Inspector: Transform is the first row under the Node2D heading. Click the › arrow or the word to open it. (Sprite2D shows the same Node2D section, below its own Sprite2D settings.)

1. In the **Inspector**, find **Transform** under **Node2D** ![Node2D icon: a blue circle](../../assets/godot/icon-node-2d.png) and click it to open it. Type **Position x** `576` and **y** `324`. The logo jumps to the middle of the game window. 576 × 324 is half of the window's 1152 × 648 pixels.

@figure ../../assets/godot/inspector-transform-open.png Transform open | Transform open: Position x and y, Rotation, Scale and Skew. Click a number, type the new value and press Enter.

@figure ../../assets/godot/toolbar-2d.png The 2D toolbar above the viewport. The first four buttons are Select, Move, Rotate and Scale. The one you're using is highlighted (here, Scale).

2. Click the **Move** tool ![Move tool: four arrows](../../assets/godot/icon-tool-move.png) in the toolbar above the viewport, and drag the logo around. Watch the Position numbers change in the Inspector. Undo with **Edit → Undo**. **Shortcut: W** for Move, **Ctrl+Z** to undo
3. Click the **Rotate** tool ![Rotate tool: a curved arrow](../../assets/godot/icon-tool-rotate.png) and drag to turn it. Click the **Scale** tool ![Scale tool: two diagonal arrows](../../assets/godot/icon-tool-scale.png) and drag to make it bigger or smaller. **Shortcut: E** for Rotate, **R** for Scale
4. Type the values from the table again to put it back in the middle, straight and normal size.

> In 2D, Godot measures in **pixels**, and **y goes down**: a bigger y is lower on the screen.

- [ ] **Main** is the root, with **Sprite2D** ![Sprite2D icon: a blue smiling face](../../assets/godot/icon-node-sprite-2d.png) indented under it
- [ ] The Godot logo is in the middle of the purple-blue rectangle

## Part 4 · Save and run

@figure ../../assets/godot/menu-scene-save.png Scene menu | The Scene menu (top-left). Save Scene is at the bottom of this part of the menu.

1. Choose **Scene → Save Scene** (Shortcut: Ctrl+S). Keep the name `main.tscn` and click **Save**.

@figure ../../assets/godot/save-scene-as.png Save Scene As | The Save Scene As window. Godot fills in main.tscn from the root node's name, saved in res://, your project folder. Click Save.
 It appears in the FileSystem dock.
@figure ../../assets/godot/run-buttons.png The run buttons, top-right: Run Project (▶), Pause, Stop (■), then Run Current Scene (the clapper board with ▶).

2. Click **Run Project** ![Run Project button: a play triangle](../../assets/godot/icon-run-project.png) (top-right). **Shortcut: F5** Godot asks which scene to start with. Click **Select Current**.

@figure ../../assets/godot/confirm-main-scene.png Pick the main scene | The first time you run a project, Godot asks for a main scene. Click Select Current to use the scene you have open (main.tscn).

3. A game window opens with the logo in the middle. Close it, or click **Stop** ![Stop button: a square](../../assets/godot/icon-stop.png). **Shortcut: F8**

@figure+ game-window.png Your game running: the MyFirst2D (DEBUG) window with the Godot logo in the middle. The toolbar along the top is Godot's game tools; you don't need it yet. Close the window with the X at the top right.

- [ ] **main.tscn** is in the FileSystem dock
- [ ] Run Project opens a window with the logo in the middle

## Extra · Finished early?

Optional. A row of coloured logos.

| Each copy → Visibility | Value |
| --- | --- |
| **Modulate** | a different colour on each |
| **Rotation** (Transform) | `45` ° on one of them |

1. Right-click **Sprite2D** ![Sprite2D icon: a blue smiling face](../../assets/godot/icon-node-sprite-2d.png) and choose **Duplicate** ![Duplicate in the right-click menu](../../assets/godot/menu-item-duplicate.png). **Shortcut: Ctrl+D** Do it three times. Three copies appear in the Scene dock.
2. Move each one, open **Visibility → Modulate** in the Inspector, and pick a colour. Run it with **Run Project** ![Run Project button: a play triangle](../../assets/godot/icon-run-project.png) (▶, top-right).

## Troubleshooting

| Problem | Fix |
| --- | --- |
| The viewport shows 3D, not a flat grid | Click **2D** ![2D button](../../assets/godot/icon-main-2d.png) in the main screen buttons. |
| Texture box won't take the picture | Drag **icon.svg** ![icon.svg in the FileSystem dock, under res://](../../assets/godot/icon-file-icon-svg.png) right onto the box that says **<empty>**. |
| The logo isn't in the game window | Check **Position** is 576, 324. Anything outside the purple-blue rectangle is off screen. |
| "The selected path is not empty" when creating MyFirst2D | You already have it (it syncs through OneDrive). Cancel, then **Import** ![Import button: a folder and the word Import](../../assets/godot/icon-pm-import.png) it from Documents. |
| Run asks for a main scene every time | Click **Select Current**. Godot remembers it after that. |
| Docks are in odd places | **Editor → Editor Layout → Default**. |
