---
title: Run Around a Blender City in Unreal (Simple)
program: Unreal Engine
blurb: The quick version. Export a student-built Blender city as an FBX with the default settings, import it into a Third Person game, make it solid, and run through the streets.
---
You take a whole city made in Blender, bring it into Unreal Engine and run around it with the Third Person character. This is the **Simple** version: the default export and import settings, one placement step, and you're running. The city was built by a Sisler student, **J.B.**, who kindly let the class use it. These steps are for Blender 5.3 and Unreal Engine 5.

Want to know what each setting does, see the rough collision first, and add a safety floor and direction beacons? Do the [**Complex version**](../city-from-blender/) instead.

**The Unreal Engine series:** [0 Third Person Game Setup and Basic Editor Controls](../third-person-basics/) · [1 Record Gameplay and Export to MP4](../lesson-05-record-gameplay/) · 2 Run Around a Blender City in Unreal (Simple) (this lesson) · [3 Run Around a Blender City in Unreal (Complex)](../city-from-blender/)

### About this lesson

- **Learning objective:** We are learning to move a model from Blender into Unreal and make it solid, so a game character can run on it.
- **Prior knowledge:** [Third Person Game Setup and Basic Editor Controls](../third-person-basics/) (making a Third Person project, moving the view, Play)
- **File you need:** [**city_jb.blend**](../city-from-blender/city_jb.blend) (click to download, about 7 MB). City model by a Sisler student, J.B., shared with permission.
- **Time:** about half a class period

### Success criteria

- I can export a model from Blender as an FBX file.
- I can import an FBX into an Unreal project and place it in the level.
- I can make a model solid with complex collision and run around it.

### Key vocabulary

| Word | Meaning |
| --- | --- |
| **FBX** | A file type most 3D programs can read. It carries the model from one program to another. |
| **Import** ![Import button: an arrow going into a tray](../../assets/unreal/icon-cd-import.png) | Bringing a file from outside into your Unreal project, so it shows up in the Content Drawer. |
| **Static Mesh** | Unreal's name for a model that doesn't bend or animate, like a building or a rock. |
| **Collision** | The invisible shape Unreal uses to decide what is solid. No collision means you walk straight through. |
| **Complex collision** | Collision that uses the model's exact shape, so every wall and step is solid. |

### Colour key

| Colour | Meaning |
| --- | --- |
| Green | Safe to change. No real effect on speed. |
| Amber | Raises the load a little. Fine at the values given. |
| Red | Use with caution. Big effect on speed or memory. |

This lesson's amber setting: **Use Complex Collision As Simple** (Part 5). It's fine for one city, but a level full of detailed models with complex collision can slow the game down. There are no red settings.

### Where things are

| Where things are | Location on screen |
| --- | --- |
| Unreal **Content Drawer** ![Content Drawer button: a folder with a magnifying glass and the words Content Drawer](../../assets/unreal/icon-content-drawer.png) | Bottom-left corner button |
| Unreal **Outliner** ![Outliner icon: three lines like a list](../../assets/unreal/icon-outliner-tab.png) | Top-right panel (list of everything in the level) |
| Unreal **Details** ![Details tab icon: a pencil on a page](../../assets/unreal/icon-details-tab.png) panel | Right side, under the Outliner. If it's missing: **Window → Details**. |
| Unreal **Play** ![Play button: a green triangle](../../assets/unreal/icon-pie-play.png) and **Stop** ![Stop button: a grey square](../../assets/unreal/icon-pie-stop.png) | Main toolbar, top middle |

```brief
Part 1 · Export the FBX (Blender)
1 · FBX | Open city_jb.blend · File → Export → FBX (.fbx) | Default settings · name cityJB.fbx · Export FBX
Part 2 · New Third Person project
2 · Project | New Project · Games → Third Person · Blueprint | Name CityRunJB · Create
Part 3 · Import into Unreal
3 · Import | Content Drawer → + Add → New Folder CityJB | Import → cityJB.fbx · default settings · Import
Part 4 · Place it and open the arena
4A · Place | Drag city into level | Location 2010 · −530 · 160 · Scale 10 · 10 · 10
4B · Way out | Click an arena wall facing the city · Delete | One or two walls
Part 5 · Make it solid and run
5A · Collision | Double-click the city mesh | Collision Complexity: Use Complex Collision As Simple · Save
5B · Run | Play · W A S D · Space | Out of the arena and into the streets · Save All
```

## Part 1 · Export the FBX (Blender)

1. Click [**city_jb.blend**](../city-from-blender/city_jb.blend) to download it, then open it in **Blender 5.3** (**File → Open**).
2. Click **File → Export → FBX (.fbx)**. The export window opens.
3. Leave every setting on the right as it opens.
4. In the name box at the bottom, type `cityJB.fbx`, save it somewhere you can find it (your Documents folder is fine), and click **Export FBX**.

- [ ] There's a cityJB.fbx file in your folder

## Part 2 · New Third Person project

| New Project | Value |
| --- | --- |
| Category (left) | **Games** |
| Template (middle) | **Third Person** |
| **Project Defaults** (right) | **BLUEPRINT** (not C++) |
| Project Name (bottom right) | `CityRunJB` |

1. Double-click the **Epic Games Launcher** icon on the desktop and click **Launch** on your Unreal Engine version.
2. Click the blue **New Project** button ![New Project button: blue, with a plus in a circle](../../assets/unreal/icon-pb-new-project.png) near the top-left.
3. Click **Games**, then **Third Person** (not First Person, right beside it).
4. Check **BLUEPRINT** is highlighted, type `CityRunJB` as the **Project Name** at the bottom right, and click **Create**. The first time takes a few minutes.

- [ ] The CityRunJB project is open on the grey Third Person level

## Part 3 · Import into Unreal

1. Click **Content Drawer** ![Content Drawer button: a folder with a magnifying glass and the words Content Drawer](../../assets/unreal/icon-content-drawer.png) at the bottom-left.
2. Click **+ Add** ![+ Add button: a green plus sign](../../assets/unreal/icon-cd-add.png) **→ New Folder** ![New Folder icon: a folder with a plus](../../assets/unreal/icon-add-new-folder.png) and name it `CityJB`. Double-click it to open it.
   ![New CityJB folder | The Content Drawer with the new CityJB folder beside Characters, Input, LevelPrototyping and ThirdPerson](../../assets/unreal/shots/content-drawer-cityjb-folder.png)
3. Click **Import** ![Import button: an arrow going into a tray](../../assets/unreal/icon-cd-import.png), choose `cityJB.fbx`, and click **Open**. The **Import Content** window opens.
4. Leave every setting as it opens and click the blue **Import** button at the bottom right.
   ![Import Content window | The Import Content window: Import Source cityJB.fbx, Pipeline Stack Preset Assets, and the blue Import button at the bottom right](../../assets/unreal/shots/import-content-window.png)
5. Wait for the progress bar at the bottom-right to finish. The CityJB folder fills with the city mesh.

- [ ] The CityJB folder shows the city mesh

## Part 4 · Place it and open the arena

### 4A · Place the city

| Transform | X | Y | Z |
| --- | --- | --- | --- |
| **Location** | 2010.0 | −530.0 | 160.0 |
| **Rotation** | 0.0° (Roll) | 0.0° (Pitch) | 0.0° (Yaw) |
| **Scale** | 10.0 | 10.0 | 10.0 |

**Why ten times:** at its real size the streets are too tight for the Third Person character. Ten times bigger gives it room to run, and this Location puts the city just outside the grey arena where your character starts.

1. Drag the city mesh from the **CityJB** folder into the viewport. The city appears in the level.
2. In the **Details** ![Details tab icon: a pencil on a page](../../assets/unreal/icon-details-tab.png) panel, type the **Location** and **Scale** values from the table. The city grows to ten times its size, beside the arena.
   ![Location and Scale | The Details panel for cityJB: Location 2010, −530, 160, Rotation 0, 0, 0, Scale 10, 10, 10](../../assets/unreal/shots/cityjb-details-location-scale-10.png)

- [ ] The city's Scale reads 10.0, 10.0, 10.0 and it sits beside the arena

### 4B · Open a way out of the arena

The arena has walls all the way round, so the character can't get out to the city yet.

1. Click the arena wall on the side facing the city. It gets an orange outline and the Move arrows.
2. Press **Edit → Delete** (**Shortcut: Delete**). The wall disappears.
3. If the gap is narrow, delete a second wall beside it.

- [ ] The arena has an open side facing the city

## Part 5 · Make it solid and run

### 5A · Make it solid

| Details: Collision | Value |
| --- | --- |
| Collision Complexity | **Use Complex Collision As Simple** (amber) |

**What this fixes:** Unreal wraps an imported model in one rough shape, like shrink-wrap, so the character would hit an invisible wall around the whole city. **Use Complex Collision As Simple** uses the city's real walls and streets instead.

1. In the **CityJB** folder, double-click the city mesh (**cityJB**, the one marked Static Mesh). The Static Mesh Editor opens in its own window.
2. In its **Details** ![Details tab icon: a pencil on a page](../../assets/unreal/icon-details-tab.png) panel (right side), find **Collision** and set **Collision Complexity** to **Use Complex Collision As Simple**. Tip: type `complexity` in the Details search box to find it fast.
3. Click **Save** at the top-left of the window, then close the window.

- [ ] Collision Complexity reads Use Complex Collision As Simple

### 5B · Run

1. Click **Play** ![Play button: a green triangle](../../assets/unreal/icon-pie-play.png) (green ▶, Shortcut: Alt+P), then **click once inside the game view** so it listens to your keys.
2. Run out of the arena and into the city with **W A S D**, jump with **Space**, and turn with the mouse.
3. Press **Esc** to stop (or click **Stop** ![Stop button: a grey square](../../assets/unreal/icon-pie-stop.png)).
4. Click **Save All** ![Save All icon: a stack of floppy disks](../../assets/unreal/icon-file-save-all.png).

- [ ] The character runs through the streets and stops at the walls

## Extra · Finished early?

Do Parts 5D and 6 of the [**Complex version**](../city-from-blender/) in this same project: an orange safety floor under the city, and glowing beacons so you can find your way.

## Troubleshooting

| Problem | Fix |
| --- | --- |
| The character can't get out of the arena | Delete the arena wall facing the city (4B). |
| An invisible wall stops the character before the city | The collision isn't set yet. Do 5A, and remember to click **Save**. |
| The character falls forever through a crack | Press **Esc** and **Play** ![Play button: a green triangle](../../assets/unreal/icon-pie-play.png) again. To stop it for good, add the safety floor from 5D of the [Complex version](../city-from-blender/). |
| The city is huge and floating, or buried | Check the Details numbers match the 4A table. |
