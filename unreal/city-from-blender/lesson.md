---
title: Run Around a Blender City in Unreal
program: Unreal Engine
foldintro: yes
blurb: Take a city built in Blender by a Sisler student, clean it up, export it as an FBX, bring it into a Third Person game, make the walls solid, and run through the streets.
---
You take a whole city made in Blender, bring it into Unreal Engine and run around it with the Third Person character. The city was built by a Sisler student, **J.B.**, who kindly let the class use it. The same steps work for any model you make yourself. These steps are for Blender 5.3 and Unreal Engine 5.

**The Unreal Engine series:** [0 Third Person Game Setup and Basic Editor Controls](../third-person-basics/) · [1 Record Gameplay and Export to MP4](../lesson-05-record-gameplay/) · 2 Run Around a Blender City in Unreal (this lesson)

### About this lesson

- **Learning objective:** We are learning to move a model from Blender into Unreal and make it solid, so a game character can walk on it and bump into it.
- **Prior knowledge:** [Third Person Game Setup and Basic Editor Controls](../third-person-basics/) (making a Third Person project, moving the view, Play)
- **File you need:** [**city_jb.blend**](city_jb.blend) (click to download, about 7 MB). City model by a Sisler student, J.B., shared with permission.
- **Time:** about one class period

### Success criteria

- I can check a model's size in Blender and delete stray pieces.
- I can export a model from Blender as an FBX file.
- I can import an FBX into an Unreal project.
- I can make a model solid with complex collision.
- I can place the model in a level and run around it with the Third Person character.

### Key vocabulary

| Word | Meaning |
| --- | --- |
| **FBX** | A file type most 3D programs can read. It carries the model, its materials and its textures from one program to another. |
| **Import** ![Import button: an arrow going into a tray](../../assets/unreal/icon-cd-import.png) | Bringing a file from outside into your Unreal project, so it shows up in the Content Drawer. |
| **Static Mesh** | Unreal's name for a model that doesn't bend or animate, like a building or a rock. |
| **Collision** | The invisible shape Unreal uses to decide what is solid. No collision means you walk straight through. |
| **Complex collision** | Collision that uses the model's exact shape, so every wall and step is solid. |
| **PlayerStart** ![PlayerStart icon](../../assets/unreal/icon-outliner-player-start.png) | The spot in the level where your character appears when you press Play. |

### Colour key

| Colour | Meaning |
| --- | --- |
| Green | Safe to change. No real effect on speed. |
| Amber | Raises the load a little. Fine at the values given. |
| Red | Use with caution. Big effect on speed or memory. |

This lesson's amber setting: **Use Complex Collision As Simple** (Part 4). It's fine for one city, but a level full of detailed models with complex collision can slow the game down. There are no red settings.

### Where things are

| Where things are | Location on screen |
| --- | --- |
| Blender **Sidebar → Item** tab ![Sidebar Item tab](../../assets/blender5.3/icon-sidebar-item-tab-flat.png) | Right edge of the 3D Viewport. **View → Sidebar** (Shortcut: N) |
| Blender **Mode** menu ![Object Mode icon](../../assets/blender5.3/svg/icon-object-mode.svg) ![Edit Mode icon](../../assets/blender5.3/svg/icon-mode-edit.svg) | Top-left of the 3D Viewport |
| Unreal **Content Drawer** ![Content Drawer button: a folder with a magnifying glass and the words Content Drawer](../../assets/unreal/icon-content-drawer.png) | Bottom-left corner button |
| Unreal **Outliner** ![Outliner icon: three lines like a list](../../assets/unreal/icon-outliner-tab.png) | Top-right panel (list of everything in the level) |
| Unreal **Details** ![Details tab icon: a pencil on a page](../../assets/unreal/icon-details-tab.png) panel | Right side, under the Outliner. If it's missing: **Window → Details**. |
| Unreal **Play** (green ▶) | Main toolbar, top middle |

```brief
Part 1 · Check and clean the city (Blender)
1A · Size | Open city_jb.blend (opens in Edit Mode) · Mode → Object Mode · click city | Sidebar → Item → Dimensions | about 141 × 435 × 78 m
1B · Stray pieces | Keep the meteor · Edit Mode · click a face · Select → Select Linked → Linked | Mesh → Delete → Vertices · back to Object Mode
Part 2 · Export the FBX (Blender)
2 · FBX | Select → All · File → Export → FBX (.fbx) | Object Types: Mesh · Path Mode: Copy + Embed · Apply Scalings: FBX All | city.fbx
Part 3 · Import into Unreal
3A · Project | Third Person project from Lesson 0 | or Games → Third Person · Blueprint
3B · Import | Content Drawer → + Add → New Folder City | Import → city.fbx · Import All
Part 4 · Make it solid
4 · Collision | Double-click the city mesh | Collision Complexity: Use Complex Collision As Simple · Save
Part 5 · Place it and run
5A · Place | Drag city into level | Location 0 · 0 · 0 · move the grey blocks away
5B · Start | PlayerStart over a street · Z 200 | Play · W A S D · Space
Extra · Finished early?
Extra · Bigger city | Scale 2 · 2 · 2 | wider streets
```

## Part 1 · Check and clean the city (Blender)

### 1A · Check the size

| Item tab | X | Y | Z |
| --- | --- | --- | --- |
| **Dimensions** | about 141 m | about 435 m | about 78 m |

Unreal's running character is about 1.8 m tall, so the model needs to be a real-world size. A city 1000 times too big or too small will feel wrong.

1. Click [**city_jb.blend**](city_jb.blend) to download it, then open it in **Blender 5.3** (**File → Open**). The city opens in **Edit Mode** ![Edit Mode icon](../../assets/blender5.3/svg/icon-mode-edit.svg) with nothing selected: you see its lines and dots, and nothing is orange.
2. Switch to **Object Mode** ![Object Mode icon](../../assets/blender5.3/svg/icon-object-mode.svg) using the **Mode** menu at the top-left of the viewport (Shortcut: Tab). The city turns solid grey.
3. Click the city. It gets an orange outline.
4. Open the **Sidebar** with **View → Sidebar** (Shortcut: N) and click the **Item** tab ![Sidebar Item tab](../../assets/blender5.3/icon-sidebar-item-tab-flat.png). Look at **Dimensions**. It should be about the sizes in the table. The tallest towers are about 78 m, roughly a 25-storey building.

- [ ] In Object Mode, the Item tab shows the city's Dimensions in metres

### 1B · Delete the stray pieces

Around the edges of the city there are a few loose shapes that aren't buildings: crumpled pieces, a spiky ball, a small box and some tiny dots. Unreal would import them as solid lumps, so take them out now.

**Keep the meteor.** The long shape up in the sky, streaking toward the city, is a meteor J.B. made on purpose. Leave it in. Only delete the lumps on the ground around the city's edges.

1. With the city selected, switch to **Edit Mode** ![Edit Mode icon](../../assets/blender5.3/svg/icon-mode-edit.svg) using the **Mode** menu at the top-left of the viewport (Shortcut: Tab). The city turns into lines and dots.
2. Click **Select → None** (Shortcut: Alt+A) so nothing is orange.
3. Click once on a stray piece. A dot, line or face on it turns orange.
4. Click **Select → Select Linked → Linked** (Shortcut: Ctrl+L). The whole stray piece turns orange, but the city doesn't.
5. Click **Mesh → Delete → Vertices** (Shortcut: X). The piece disappears.
6. Repeat steps 3 to 5 for each stray piece. Use **Edit → Undo** ![Undo icon: a curved arrow pointing back](../../assets/blender5.3/svg/icon-edit-undo.svg) (Shortcut: Ctrl+Z) if a building disappears by mistake.
7. Switch back to **Object Mode** ![Object Mode icon](../../assets/blender5.3/svg/icon-object-mode.svg) with the **Mode** menu.
8. **File → Save As** and name it `city_clean.blend`.

> **Pick the right one:** if step 4 turns the whole city orange, the stray piece is joined to the city. Undo, and leave that piece in. It won't stop the lesson working.

If a stray piece is its own object (clicking it in Object Mode outlines only that piece), just click it and use **Object → Delete** instead.

- [ ] Only the city and the meteor are left, and it's saved as city_clean.blend

## Part 2 · Export the FBX (Blender)

| FBX export | Setting | Value |
| --- | --- | --- |
| **Include** | Limit to | all unticked |
|  | Object Types | **Mesh** only |
| **Transform** | Apply Scalings | **FBX All** |
| **Path Mode** | Path Mode | **Copy**, with the **Embed Textures** box (beside it) on |

Everything else stays at its default.

1. In **Object Mode**, click **Select → All** (Shortcut: A). Everything gets an orange outline.
2. Click **Object → Apply → All Transforms** (Shortcut: Ctrl+A).
   **What changed:** in the **Item** tab, **Rotation** reads 0° and **Scale** reads 1.000. That way Unreal gets the real size and direction.
3. Click **File → Export → FBX (.fbx)**. The export window opens.
4. On the right, set the options from the table. For **Object Types**, click so only **Mesh** is highlighted (not Camera, Lamp, Empty or Other).
5. Name the file `city.fbx`, save it somewhere you can find it (your Documents folder is fine), and click **Export FBX**.

- [ ] There's a city.fbx file in your folder

## Part 3 · Import into Unreal

### 3A · Open a Third Person project

Use the **Third Person** project you made in [Lesson 0](../third-person-basics/). The Third Person template already has a character that runs with **W A S D**, jumps with **Space** and turns the camera with the mouse.

1. Open the **Epic Games Launcher** and launch Unreal.
2. Open your Third Person project from Lesson 0. If you can't find it, make a new one: **Games → Third Person**, **Blueprint**, then **Create**.

- [ ] The editor is open on the grey Third Person level

### 3B · Import the FBX

| Import options | Value |
| --- | --- |
| Combine (Static) Meshes | **off** |
| Generate Missing Collision | **on** |
| Import Materials | **on** |
| Import Textures | **on** |

1. Click **Content Drawer** ![Content Drawer button: a folder with a magnifying glass and the words Content Drawer](../../assets/unreal/icon-content-drawer.png) at the bottom-left.
2. Click **+ Add** ![+ Add button: a green plus sign](../../assets/unreal/icon-cd-add.png) **→ New Folder** ![New Folder icon: a folder with a plus](../../assets/unreal/icon-add-new-folder.png), name it `City`, and double-click to open it.
3. Click **Import** ![Import button: an arrow going into a tray](../../assets/unreal/icon-cd-import.png), choose `city.fbx`, and click **Open**. The import options window opens.
4. Set the options from the table, then click **Import All** (or **Import** ![Import button: an arrow going into a tray](../../assets/unreal/icon-cd-import.png)).
5. Wait for the progress bar at the bottom-right to finish. The City folder fills with the city mesh, plus its materials and textures if it has any.
6. Click **Save All** ![Save All icon: a stack of floppy disks](../../assets/unreal/icon-file-save-all.png) (**File → Save All** ![Save All icon: a stack of floppy disks](../../assets/unreal/icon-file-save-all.png), Shortcut: Ctrl+Shift+S).

- [ ] The City folder shows the city mesh

## Part 4 · Make it solid

| Details: Collision | Value |
| --- | --- |
| Collision Complexity | **Use Complex Collision As Simple** (amber) |

Without this, the character would walk right through the buildings, or fall through the streets.

1. In the **City** folder, double-click the city mesh. The Static Mesh Editor opens in its own window, showing the city.
2. In its **Details** ![Details tab icon: a pencil on a page](../../assets/unreal/icon-details-tab.png) panel (right side), find **Collision** and set **Collision Complexity** to **Use Complex Collision As Simple**. Tip: type `complexity` in the Details search box.
3. Click **Save** at the top-left of the window, then close the window.

If the import made several meshes (one per building), select them all in the Content Drawer, right-click, and choose **Asset Actions → Edit Selection in Property Matrix**. Set **Collision Complexity** there once for all of them, then **Save All**.

- [ ] Collision Complexity reads Use Complex Collision As Simple

## Part 5 · Place it and run

### 5A · Place the city

| Transform | X | Y | Z |
| --- | --- | --- | --- |
| **Location** | 0.0 | 0.0 | 0.0 |
| **Rotation** | 0.0° (Roll) | 0.0° (Pitch) | 0.0° (Yaw) |
| **Scale** | 1.0 | 1.0 | 1.0 |

1. Drag the city mesh from the Content Drawer into the viewport. The city appears in the level.
2. In the **Details** ![Details tab icon: a pencil on a page](../../assets/unreal/icon-details-tab.png) panel, type the **Transform** values from the table, so the city is centred on the level.
3. The grey Third Person blocks and floor are now in the way. Click each one and press **Delete**, or move it off to the side.

- [ ] The city sits in the middle of the level

### 5B · Put the player on a street

| PlayerStart Transform | X | Y | Z |
| --- | --- | --- | --- |
| **Location** | (over a street) | (over a street) | **200.0** |

Unreal measures in centimetres, so 200 means 2 m above the ground.

1. In the **Outliner** ![Outliner icon: three lines like a list](../../assets/unreal/icon-outliner-tab.png), click **PlayerStart** ![PlayerStart icon](../../assets/unreal/icon-outliner-player-start.png). It's selected in the viewport too.
2. Use the **Move** ![Move tool: four blue arrows](../../assets/unreal/icon-vp-move.png) tool to drag it over an open street, then set **Location Z** to `200` in the **Details** ![Details tab icon: a pencil on a page](../../assets/unreal/icon-details-tab.png) panel.
3. Click **Play** (green ▶, Shortcut: Alt+P). Run with **W A S D**, jump with **Space**, and turn with the mouse. Press **Esc** to stop.
4. Click **Save All** ![Save All icon: a stack of floppy disks](../../assets/unreal/icon-file-save-all.png).

The streets are narrow in places. If you get stuck, jump onto a low rooftop and run across the roofs.

- [ ] The character runs on the streets and stops at the walls

## Extra · Finished early?

Optional: make the streets wider. Click the city in the level and set **Scale** to **2.0, 2.0, 2.0** in the **Details** ![Details tab icon: a pencil on a page](../../assets/unreal/icon-details-tab.png) panel. The whole city doubles in size, so the alleys are twice as wide. Move **PlayerStart** ![PlayerStart icon](../../assets/unreal/icon-outliner-player-start.png) back over a street and play again.

## Troubleshooting

| Problem | Fix |
| --- | --- |
| The city is huge or tiny in Unreal | In Blender, check Dimensions (1A) and Apply All Transforms (Part 2), then export again. Re-import and choose **Yes** to replace the old mesh. |
| The city is lying on its side | Click it in the level and set **Rotation X (Roll)** to 90 or −90. |
| The character falls through the street | Part 4 wasn't saved. Open the mesh again, set Collision Complexity, and click **Save**. |
| The character walks through buildings | Same fix as above. |
| The character starts inside a building | Move **PlayerStart** ![PlayerStart icon](../../assets/unreal/icon-outliner-player-start.png) over an open street and keep **Z** at 200. |
| The city is all grey | That's how this city was made. Models with plain colours or image textures in Blender bring them along. |
| Play is slow or jerky | Close other programs. The amber collision setting is fine for one city, but don't add many copies. |
