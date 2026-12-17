---
title: Run Around a Blender City in Unreal (Complex)
program: Unreal Engine
foldintro: yes
blurb: Take a city built in Blender by a Sisler student, clean it up, export it as an FBX, bring it into a Third Person game, make the walls solid, and run through the streets.
---
You take a whole city made in Blender, bring it into Unreal Engine and run around it with the Third Person character. The city was built by a Sisler student, **J.B.**, who kindly let the class use it. The same steps work for any model you make yourself. These steps are for Blender 5.3 and Unreal Engine 5.

This is the **Complex** version: every setting explained, the rough collision tried first, a safety floor and direction beacons. Short on time? Do the [**Simple version**](../city-from-blender-simple/) instead.

**The Unreal Engine series:** [0 Third Person Game Setup and Basic Editor Controls](../third-person-basics/) · [1 Record Gameplay and Export to MP4](../lesson-05-record-gameplay/) · [2 Run Around a Blender City in Unreal (Simple)](../city-from-blender-simple/) · 3 Run Around a Blender City in Unreal (Complex) (this lesson)

### About this lesson

- **Learning objective:** We are learning to move a model from Blender into Unreal and make it solid, so a game character can walk on it and bump into it.
- **Prior knowledge:** [Third Person Game Setup and Basic Editor Controls](../third-person-basics/) (making a Third Person project, moving the view, Play)
- **File you need:** [**city_jb.blend**](city_jb.blend) (click to download, about 7 MB). City model by a Sisler student, J.B., shared with permission.
- **Time:** about one class period

### Success criteria

- I can check a model's size in Blender, find pieces that aren't joined to it, and rename it.
- I can export a model from Blender as an FBX file.
- I can import an FBX into an Unreal project.
- I can place the model in a level and find the invisible wall the rough import collision makes.
- I can make a model solid with complex collision, run around it, and explain why the loose pieces move with the city.

### Key vocabulary

| Word | Meaning |
| --- | --- |
| **FBX** | A file type most 3D programs can read. It carries the model, its materials and its textures from one program to another. |
| **Import** ![Import button: an arrow going into a tray](../../assets/unreal/icon-cd-import.png) | Bringing a file from outside into your Unreal project, so it shows up in the Content Drawer. |
| **Graph** | The big dark grid background in the middle of the Material Editor (or Blueprint Editor), where you add nodes and join them. |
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

This lesson's amber setting: **Use Complex Collision As Simple** (Part 5). It's fine for one city, but a level full of detailed models with complex collision can slow the game down. There are no red settings.

### Where things are

| Where things are | Location on screen |
| --- | --- |
| Blender **Sidebar → Item** tab ![Sidebar Item tab](../../assets/blender5.3/icon-sidebar-item-tab-flat.png) | Right edge of the 3D Viewport. **View → Sidebar** (Shortcut: N) |
| Blender **Mode** menu ![Object Mode icon](../../assets/blender5.3/svg/icon-object-mode.svg) ![Edit Mode icon](../../assets/blender5.3/svg/icon-mode-edit.svg) | Top-left of the 3D Viewport |
| Unreal **Content Drawer** ![Content Drawer button: a folder with a magnifying glass and the words Content Drawer](../../assets/unreal/icon-content-drawer.png) | Bottom-left corner button |
| Unreal **Outliner** ![Outliner icon: three lines like a list](../../assets/unreal/icon-outliner-tab.png) | Top-right panel (list of everything in the level) |
| Unreal **Details** ![Details tab icon: a pencil on a page](../../assets/unreal/icon-details-tab.png) panel | Right side, under the Outliner. If it's missing: **Window → Details**. |
| Unreal **Play** ![Play button: a green triangle](../../assets/unreal/icon-pie-play.png) and **Stop** ![Stop button: a grey square](../../assets/unreal/icon-pie-stop.png) | Main toolbar, top middle |

```brief
Part 1 · Check and clean the city (Blender)
1A · Size | Open city_jb.blend (opens in Edit Mode) · Mode → Object Mode · click a building | Sidebar → Item → Dimensions about 141 × 435 × 78 m (includes the loose pieces)
1B · Loose pieces | Rocks · meteors · satellite · don't delete | Outliner: rename Cube → City · Save As
Part 2 · Export the FBX (Blender)
2 · FBX | Select → All · File → Export → FBX (.fbx) | Object Types: Mesh · Path Mode: Copy + Embed · Apply Scalings: FBX Units Scale | cityJB.fbx
Part 3 · Import into Unreal
3A · Project | Home → New Project · Games → Third Person · Blueprint | Name CityRunJB · Create · Play to test
3B · Import | Content Drawer → + Add → New Folder CityJB | Import → cityJB.fbx · Preset Assets · Import
Part 4 · Place it and try it
4A · Place | Drag city into level | Location 0 · 0 · 0 · lands beside the arena
4B · Way out | Click the arena wall facing the city · Delete
4C · Try it | Play · click in the game view | Run to the city: invisible wall · Esc
Part 5 · Make it solid and run again
5A · Collision | Double-click the city mesh | Collision Complexity: Use Complex Collision As Simple · Save
5B · Run again | Play · W A S D · Space | streets and walls work now
5C · Bigger city | Esc · click the city · Details → Scale 3 · 3 · 3 | Move it clear of the arena · Play: roomier streets
5D · Scale 10 + safety floor | City: Scale 10 · 10 · 10 · Location 2010 · −530 · 160 | Quick Add → Shapes → Cube · SafetyFloor · Location 2010 · −530 · −500 · Scale 1000 · 1000 · 1 · Ramp: Cube · Location 650 · −5650 · −230 · Pitch 14 · Scale 30 · 8 · 0.5 · Front view check: low end on the floor, high end at the street · M_SafetyOrange floor (Hex sRGB FF6A00) · M_RampYellow ramp (Hex sRGB FFD400)
5E · Loose pieces | Run to one · bump and jump | Esc · click a rock: whole city selected · meteors hang still
Part 6 · Find your way
6A · Glow material | CityJB folder → + Add → Material M_Beacon | Vector Parameter Colour × 5 → Emissive Color · Save
6B · Five colours | Right-click M_Beacon → Create Material Instance ×5 | Hex sRGB: MI_North red E02020 · MI_South blue 2060FF · MI_East green 20C040 · MI_West yellow FFD400 · MI_Goal purple 9030E0
6C · Four beacons | Viewport → Top · Quick Add → Shapes → Cylinder | Scale 15 · 15 · 1300 · one past each side of the city · drag on its colour
6D · Goal beacon | One purple cylinder deep in the streets | Scale 10 · 10 · 500 · hide it well
6E · Camera back | ThirdPerson → Blueprints → BP_ThirdPersonCharacter → CameraBoom | Target Arm Length 1000 · Socket Offset Z 300 · Compile · Save
6F · Find it | Play · use the four beacons to steer | reach the purple beacon
Extra · Finished early?
E1 · Clean city | Delete lumps in Blender · keep meteor | Export again · Reimport
```

## Part 1 · Check and clean the city (Blender)

### 1A · Check the size

| Item tab | X | Y | Z |
| --- | --- | --- | --- |
| **Dimensions** | about 141 m | about 435 m | about 78 m |

Unreal's running character is about 1.8 m tall, so the model needs to be a real-world size. A city 1000 times too big or too small will feel wrong.

1. Click [**city_jb.blend**](city_jb.blend) to download it, then open it in **Blender 5.3** (**File → Open**). The city opens in **Edit Mode** ![Edit Mode icon](../../assets/blender5.3/svg/icon-mode-edit.svg) with nothing selected: you see its lines and dots, and nothing is orange.
2. Switch to **Object Mode** ![Object Mode icon](../../assets/blender5.3/svg/icon-object-mode.svg) using the **Mode** menu at the top-left of the viewport (Shortcut: Tab). The city turns solid grey.
3. Click a building. The whole city gets an orange outline, and so do the rocks, the meteors and the satellite floating around it. They're all one object.
4. Look in the **Outliner** ![Outliner icon](../../assets/blender5.3/icon-editor-outliner.png) (top-right). The highlighted object is called **Cube**: J.B. started from the default cube and built the whole city out of it.
5. Open the **Sidebar** with **View → Sidebar** (Shortcut: N) and click the **Item** tab ![Sidebar Item tab](../../assets/blender5.3/icon-sidebar-item-tab-flat.png). Look at **Dimensions**.

**Why the numbers look big:** Dimensions measures a box around everything in the object, not just the buildings. The far-off rocks and the satellite stretch that box, so the city itself is smaller than the numbers say. The buildings are still a good real-world size for a 1.8 m character.

- [ ] In Object Mode, the Item tab shows the Dimensions, and I know the loose pieces make them bigger

### 1B · Find the loose pieces and rename the city

Around the city there are lots of shapes that aren't touching it: rocks floating in the sky, a meteor shower streaking toward the city, a satellite far off to one side, and a few small pieces on and under the ground. J.B. made the meteors on purpose. **Don't delete anything.** You'll take them all into Unreal and see what it does with them.

1. In **Object Mode** ![Object Mode icon](../../assets/blender5.3/svg/icon-object-mode.svg), zoom out (roll the mouse wheel) until you can see the rocks, the meteors and the satellite.
2. Click one of the rocks. The whole city lights up orange with it, because the rock is part of the **Cube** object, just not touching the buildings.
3. In the **Outliner** ![Outliner icon](../../assets/blender5.3/icon-editor-outliner.png) (top-right), double-click the name **Cube** beside the orange triangle ![Object icon: an orange triangle](../../assets/blender5.3/icon-object-mesh.png) (the object), not the green one ![Mesh data icon: a green triangle outline](../../assets/blender5.3/icon-data-mesh.png) under it (the mesh data). Type `City` and press **Enter**. The orange row now reads **City**; the green mesh data under it can stay called Cube. Unreal will use this name for the mesh.
   ![Cube row | The Cube row in the Outliner: a blue highlight, an orange triangle icon and the name Cube](../../assets/blender5.3/shots/outliner-object-row-cube.png)
   ![Renamed to City | After renaming: the orange object row reads City, with the green Cube mesh data under it](../../assets/blender5.3/shots/outliner-object-row-city.png)
4. **File → Save As** and name it `CityJB.blend`, so it keeps J.B.'s initials. It is still his city.

- [ ] The Outliner shows the object named City, and I've found the rocks, meteors and satellite

## Part 2 · Export the FBX (Blender)

| FBX export (right side) | Setting | Value |
| --- | --- | --- |
|  | Path Mode | **Copy**, then click the box icon beside it so it turns blue ![Embed Textures button: a blue box icon](../../assets/blender5.3/icon-fbx-embed-textures.png) (**Embed Textures**) |
|  | Batch Mode | Off |
| **Include** | Limit to | all three unticked |
|  | Object Types | **Mesh** only highlighted |
| **Transform** | Scale | 1.00 |
|  | Apply Scalings | **FBX Units Scale** |
|  | Forward / Up | -Z Forward / Y Up |
|  | Apply Unit | ticked |

Everything else stays at its default. The bold values are the ones you change.

1. In **Object Mode** ![Object Mode icon](../../assets/blender5.3/svg/icon-object-mode.svg), click **Select → All** (Shortcut: A). Everything gets an orange outline.
2. Click **Object → Apply → All Transforms** (Shortcut: Ctrl+A).
   **What changed:** on J.B.'s city, nothing. His city already reads **Rotation** 0° and **Scale** 1.000 in the **Item** tab. Do it anyway: it's a good habit before every export. If you had rotated or scaled a model and not applied it, this step is what makes Unreal get the real size and direction. Check the **Item** tab after: Rotation 0° and Scale 1.000 means it's ready.
3. Click **File → Export → FBX (.fbx)**. The export window opens.
   ![Export window | The FBX export window in Blender 5.3 before any changes: Path Mode Auto, all six Object Types highlighted, Apply Scalings All Local. Change the three bold settings from the table.](../../assets/blender5.3/shots/fbx-export-panel.png)
4. On the right, set the options from the table, top to bottom:
   - **Path Mode:** choose **Copy**. The small box icon beside it wakes up. Click it so it turns blue ![Embed Textures button: a blue box icon](../../assets/blender5.3/icon-fbx-embed-textures.png). That's **Embed Textures**: it packs the textures inside the FBX. (The blue icon beside **Batch Mode** is a different setting. Leave it as it is.)
   - **Object Types:** all six start highlighted in blue. Click **Mesh** once. Now only Mesh is blue, so the camera and lights stay behind.
   - **Apply Scalings:** choose **FBX Units Scale**. This is the setting Unreal expects for metres.
   ![Path Mode | Path Mode Copy with the Embed Textures box turned blue](../../assets/blender5.3/shots/fbx-path-mode-copy-embed-on.png)
   ![Mesh only | Object Types after one click on Mesh: only Mesh is blue, so the camera and lights are left out.](../../assets/blender5.3/shots/fbx-object-types-mesh-only.png)
5. In the name box at the bottom, type `cityJB.fbx`, save it somewhere you can find it (your Documents folder is fine), and click **Export FBX**.
   ![Finished export settings | The finished FBX export settings: Path Mode Copy with Embed Textures blue, only Mesh highlighted, Apply Scalings FBX Units Scale, and cityJB.fbx in the name box](../../assets/blender5.3/shots/fbx-export-settings-final.png)

- [ ] There's a cityJB.fbx file in your folder

## Part 3 · Import into Unreal

### 3A · Make a new Third Person project

| New Project | Value |
| --- | --- |
| Category (left) | **Games** |
| Template (middle) | **Third Person** |
| **Project Defaults** (right) | **BLUEPRINT** (not C++) |
| Target Platform | Desktop |
| Quality Preset | Maximum |
| Variant | **None** |
| Project Name (bottom right) | `CityRunJB` |

Leave Project Location as it is unless your teacher gives you a different folder.

The **Third Person** template comes with a character that already runs with **W A S D**, jumps with **Space** and turns the camera with the mouse, so you don't have to build one. It's the same template as [Lesson 0](../third-person-basics/).

1. Double-click the **Epic Games Launcher** icon on the desktop and click **Launch** on your Unreal Engine version. The Unreal start window opens on **Home**.
2. Click the blue **New Project** button ![New Project button: blue, with a plus in a circle](../../assets/unreal/icon-pb-new-project.png) near the top-left. (Not **My Projects** ![My Projects button: grey, with a folder](../../assets/unreal/icon-pb-my-projects.png), which opens projects you already have.) The list of templates appears.
   ![Unreal start window | The Unreal start window on Home: the blue New Project button at the top, My Projects under it](../../assets/unreal/shots/project-browser-home.png)
3. Click **Games**, then **Third Person**. A short description appears on the right.
4. On the right, under **Project Defaults**, check **BLUEPRINT** is highlighted and **Variant** says **None**. Type `CityRunJB` as the **Project Name** at the bottom right, and click **Create**. The first time takes a few minutes.
   ![Third Person project | The New Project window: Games, Third Person highlighted, BLUEPRINT, Variant None, and CityRunJB as the Project Name](../../assets/unreal/shots/new-project-third-person.png)
5. When the editor opens, click **Play** ![Play button: a green triangle](../../assets/unreal/icon-pie-play.png) (green ▶, Shortcut: Alt+P). Then **click once inside the game view** so it listens to your keys and mouse. The mouse pointer disappears. Run around for a moment with **W A S D**, so you know the character works. Press **Esc** to stop (or click **Stop** ![Stop button: a grey square](../../assets/unreal/icon-pie-stop.png)).

> **Pick the right one:** **First Person** sits right beside **Third Person**, and it's easy to click by mistake. First Person puts the camera inside the character's head, so you never see the character, just the level. Third Person's picture shows a grey mannequin from behind on a green floor, and its name turns blue when it's picked. If you made a First Person project by mistake, close Unreal and make a new one.

- [ ] The CityRunJB project is open on the grey Third Person level, and the character runs

### 3B · Import the FBX

| Import Content window | Value |
| --- | --- |
| Pipeline Stack Preset | **Assets** (as it opens) |
| Static Meshes → Combine Static Meshes | Do Not Combine Static Meshes (as it opens) |
| Static Meshes → Build → Build Nanite | ticked (as it opens). Nanite lets Unreal draw detailed models quickly. |
| Everything else | leave as it opens. If anything looks different from the table, click **Use Pipeline Defaults** (top right) to put it all back. |

Unreal's **Import Content** window has lots of settings on tabs (General, Meshes, Static Meshes, Materials, Textures, and **All** ![All tab: highlighted blue](../../assets/unreal/icon-import-tab-all.png), which is picked when it opens and shows every setting). For this city the settings it opens with are right, so you only check the top and click the blue **Import** ![Blue Import button](../../assets/unreal/icon-import-content-import.png). Part 5 makes the city solid.

1. Click **Content Drawer** ![Content Drawer button: a folder with a magnifying glass and the words Content Drawer](../../assets/unreal/icon-content-drawer.png) at the bottom-left.
2. Click **+ Add** ![+ Add button: a green plus sign](../../assets/unreal/icon-cd-add.png) **→ New Folder** ![New Folder icon: a folder with a plus](../../assets/unreal/icon-add-new-folder.png) and name it `CityJB`. It appears beside Characters, Input, LevelPrototyping and ThirdPerson.
   ![New CityJB folder | The Content Drawer with the new CityJB folder beside Characters, Input, LevelPrototyping and ThirdPerson](../../assets/unreal/shots/content-drawer-cityjb-folder.png)
3. Double-click the **CityJB** folder to open it. It says **0 items** at the bottom.
   ![Empty CityJB folder | The CityJB folder open and empty: 0 items](../../assets/unreal/shots/content-drawer-cityjb-empty.png)
4. Click **Import** ![Import button: an arrow going into a tray](../../assets/unreal/icon-cd-import.png), choose `cityJB.fbx`, and click **Open**. The **Import Content** window opens.
5. Check **Import Source** shows your `cityJB.fbx` and **Pipeline Stack Preset** says **Assets**. To find any one setting, type its name in the **Search** box: for example `combine` shows **Combine Static Meshes**, which should read **Do Not Combine Static Meshes**. That keeps separate Blender objects as separate meshes. J.B.'s city is one object, so it comes in as one mesh either way. Click the blue **Import** button ![Blue Import button](../../assets/unreal/icon-import-content-import.png) at the bottom right (not **Preview...** beside it).
   ![Import Content window | The Import Content window: Import Source cityJB.fbx, Pipeline Stack Preset Assets, and the blue Import button at the bottom right](../../assets/unreal/shots/import-content-window.png)
   ![Search combine | Searching combine in the Import Content window: Static Meshes, Combine Static Meshes, Do Not Combine Static Meshes](../../assets/unreal/shots/import-search-combine.png)
   ![Static Meshes tab | The Static Meshes tab of the Import Content window: Import Static Meshes ticked, Combine Static Meshes set to Do Not Combine, LOD Group None, and closed Collision and Build sections](../../assets/unreal/shots/import-static-meshes-tab.png)
6. Wait for the progress bar at the bottom-right to finish. The CityJB folder fills with the city mesh.
7. Click **Save All** ![Save All icon: a stack of floppy disks](../../assets/unreal/icon-cd-save-all.png) at the top of the Content Drawer (**File → Save All** ![Save All icon: a stack of floppy disks](../../assets/unreal/icon-file-save-all.png), Shortcut: Ctrl+Shift+S).

- [ ] The CityJB folder shows the city mesh

## Part 4 · Place it and try it

### 4A · Place the city

| Transform | X | Y | Z |
| --- | --- | --- | --- |
| **Location** | 0.0 | 0.0 | 0.0 |
| **Rotation** | 0.0° (Roll) | 0.0° (Pitch) | 0.0° (Yaw) |
| **Scale** | 1.0 | 1.0 | 1.0 |

1. Drag the city mesh from the Content Drawer into the viewport. The city appears in the level.
2. In the **Details** ![Details tab icon: a pencil on a page](../../assets/unreal/icon-details-tab.png) panel, type the **Transform** values from the table, so the city is centred on the level.
3. Look at where it landed: the city sits right beside the grey Third Person arena, with the rocks, meteor and satellite floating around it. Leave the arena where it is. Your character starts inside it.

- [ ] The city sits beside the grey Third Person arena

### 4B · Open a way out of the arena

The arena has walls all the way round, so the character can't get out to the city yet.

1. Click the arena wall on the side facing the city. It gets an orange outline and the Move arrows.
   ![City beside the arena | The city beside the Third Person arena, with the wall facing the city selected (orange outline)](../../assets/unreal/shots/city-beside-arena-wall-selected.png)
2. Press **Delete** (or **Edit → Delete**). The wall disappears, leaving an open side toward the city.

- [ ] The arena has an open side facing the city

### 4C · Try it before it's solid

Right now the city only has the rough collision Unreal made when it imported: one simple shape wrapped around the whole mesh, rocks and satellite included (the **Fallback Collision Type**, **18DOP Simplified**). Play and see what that does.

1. Click **Play** ![Play button: a green triangle](../../assets/unreal/icon-pie-play.png) (green ▶, Shortcut: Alt+P), then **click once inside the game view** so it listens to your keys.
2. Run out of the arena toward the city with **W A S D**. Before you reach the buildings, you hit an **invisible wall**. That's the rough shrink-wrap shape around the whole city: the character can't get inside it, so it can't reach the streets. Try jumping with **Space** along it.
3. Press **Esc** to stop (or click **Stop** ![Stop button: a grey square](../../assets/unreal/icon-pie-stop.png)).

![Collision settings | The Collision settings in the Import Content window: Import Collisions ticked, Fallback Collision Type 18DOP Simplified](../../assets/unreal/shots/import-collision-settings.png)

- [ ] I ran into the invisible wall around the city

## Part 5 · Make it solid and run again

### 5A · Make it solid

| Details: Collision | Value |
| --- | --- |
| Collision Complexity | **Use Complex Collision As Simple** (amber) |

**What this fixes:** the rough shape you played on in 4C is like shrink-wrap around the whole city. **Use Complex Collision As Simple** throws it away and uses the city's real walls and streets instead.

1. In the **CityJB** folder, double-click the city mesh (**cityJB**, the one marked Static Mesh, not Material). The Static Mesh Editor opens in its own window. The city may look tiny or out of view because the meteors and satellite stretch it; that's fine.
   ![City mesh | The CityJB folder in the Content Drawer: cityJB (Static Mesh, blue line) and Material](../../assets/unreal/shots/content-drawer-cityjb-mesh.png)
2. In its **Details** ![Details tab icon: a pencil on a page](../../assets/unreal/icon-details-tab.png) panel (right side), find **Collision** and set **Collision Complexity** to **Use Complex Collision As Simple**. Tip: type `complexity` in the Details search box. If a **Convex Decomposition** panel is open, close it and don't press Apply: it only makes more rough blobs.
   ![Collision Complexity | The Details search box with complexity typed in: Collision Complexity set to Use Complex Collision As Simple](../../assets/unreal/shots/collision-complexity-complex-as-simple.png)
3. Click **Save** at the top-left of the window, then close the window.

> **\* Tip for other models (not needed for this city):** this city comes into Unreal as one mesh, so skip this. A different model made of several separate objects can import as many meshes, one per object. Then select them all in the Content Drawer, right-click, and choose **Asset Actions → Edit Selection in Property Matrix**. Set **Collision Complexity** there once for all of them, then **Save All**.

- [ ] Collision Complexity reads Use Complex Collision As Simple

### 5B · Run again

1. Click **Play** ![Play button: a green triangle](../../assets/unreal/icon-pie-play.png) (green ▶, Shortcut: Alt+P), then **click once inside the game view** so it listens to your keys. Run with **W A S D**, jump with **Space**, and turn with the mouse.
2. Compare it with 4C: the invisible wall is gone. The character runs into the streets and stops at the real walls.
   ![In the streets | The character standing in a narrow street between the city's buildings](../../assets/unreal/shots/city-run-streets.png)
3. Press **Esc** to stop (or click **Stop** ![Stop button: a grey square](../../assets/unreal/icon-pie-stop.png)).
4. Click **Save All** ![Save All icon: a stack of floppy disks](../../assets/unreal/icon-file-save-all.png).

The streets are narrow in places. If you get stuck, jump onto a low rooftop and run across the roofs. You'll make the city bigger next.

- [ ] The character runs on the streets and stops at the walls

### 5C · Make the city bigger

| Transform | X | Y | Z |
| --- | --- | --- | --- |
| **Scale** | 3.0 | 3.0 | 3.0 |

**Why:** at its real size the streets are tight for the Third Person character. Three times bigger gives it more room to run.

1. Press **Esc** to stop playing, then click the city in the level. The whole city gets the outline.
2. In the **Details** ![Details tab icon: a pencil on a page](../../assets/unreal/icon-details-tab.png) panel, set **Scale** to **3.0, 3.0, 3.0** from the table. The city grows to three times its size, and its collision grows with it.
3. If the bigger city now overlaps the arena, drag it away with the **Move** ![Move tool: four blue arrows](../../assets/unreal/icon-vp-move.png) tool until there's a gap between them.
4. Click **Play** ![Play button: a green triangle](../../assets/unreal/icon-pie-play.png) (green ▶, Shortcut: Alt+P), click once inside the game view, and run into the city. The streets are roomier, and the walls are still solid.
5. Press **Esc** to stop.

- [ ] Scale reads 3.0, 3.0, 3.0 and the character runs through roomier streets

### 5D · Go to ten times and add a safety floor

| City | Location X | Y | Z | Scale X | Y | Z |
| --- | --- | --- | --- | --- | --- | --- |
| **cityJB** | 2010.0 | −530.0 | 160.0 | 10.0 | 10.0 | 10.0 |

| Cube | Location X | Y | Z | Rotation (Pitch) | Scale X | Y | Z |
| --- | --- | --- | --- | --- | --- | --- | --- |
| **SafetyFloor** | 2010.0 | −530.0 | −500.0 | 0° | 1000.0 | 1000.0 | 1.0 |
| **Ramp** | 650.0 | −5650.0 | −230.0 | 14° | 30.0 | 8.0 | 0.5 |

**Why:** at three times, the streets are still tight. Ten times gives plenty of room, but the city's ground has small cracks, and they grow too. Fall through one and the character drops forever. A big flat floor 5 m under the city catches you, and a ramp at the edge lets you walk back up.

1. Click the city and, in **Details** ![Details tab icon: a pencil on a page](../../assets/unreal/icon-details-tab.png), set its **Location** and **Scale** from the first table. The city grows to ten times its real size, clear of the arena.
2. Click **Quick Add** ![Quick Add button: a grey cube with a green plus](../../assets/unreal/icon-quick-add.png) (main toolbar, the first button, left of the Blueprint, Cinematics and ▶ Play buttons) and choose **Shapes** ![Shapes icon](../../assets/unreal/icon-place-cat-shapes.png) **→ Cube**.
   ![Quick Add button | The main toolbar: Quick Add (grey cube with a green +) first, then the Blueprint and Cinematics buttons, then Play](../../assets/unreal/shots/main-toolbar-quick-add.png)
   ![Shapes, Cube | The Quick Add menu: Shapes highlighted, with Cube in the list beside it](../../assets/unreal/shots/quick-add-shapes-cube.png)
3. In the **Outliner** ![Outliner icon: three lines like a list](../../assets/unreal/icon-outliner-tab.png), right-click the new cube, choose **Rename** (**Shortcut: F2**, the same as Blender) and call it `SafetyFloor`.
4. In **Details** ![Details tab icon: a pencil on a page](../../assets/unreal/icon-details-tab.png), type its **Location** and **Scale** from the second table. It becomes a 1 km square sheet, 1 m thick, centred under the city.
5. **Make the ramp.** Add one more cube (**Quick Add → Shapes → Cube**), rename it `Ramp` (right-click it in the **Outliner** ![Outliner icon: three lines like a list](../../assets/unreal/icon-outliner-tab.png) → **Rename**, **Shortcut: F2**), and in **Details** ![Details tab icon: a pencil on a page](../../assets/unreal/icon-details-tab.png) type its **Location**, **Rotation** and **Scale** from the table. It becomes a slab 30 m long and 8 m wide, tilted 14° so its low end rests on the orange floor and its high end reaches the street: the way back up from the safety floor.
   ![Ramp numbers | The ramp's Details: Location 650.0, −5650.0, −230.0; Rotation 0.0°, 14.0°, 0.0°; Scale 30.0, 8.0, 0.5](../../assets/unreal/shots/ramp-details-transform.png)
   **Check it from the side.** Click **Perspective** ![Perspective drop-down: a movie camera](../../assets/unreal/icon-vp-perspective.png) and choose **Front** (or **Right**). The low end should sit on the orange floor and the high end level with the street or a little above it, so you step off onto the street. Switch back with **Front → Perspective**.
6. **Colour the floor orange.** Students should know at once they've fallen under the city. In the **Content Drawer** ![Content Drawer button](../../assets/unreal/icon-content-drawer.png), open the **CityJB** folder, click **+ Add** ![+ Add button: a green plus sign](../../assets/unreal/icon-cd-add.png) and choose **Material** ![Material icon](../../assets/unreal/icon-add-material.png). Name it `M_SafetyOrange` and double-click it. Right-click an empty spot in the **graph** (the big dark grid background in the middle of the Material Editor, where the nodes sit), type `constant3vector` and click **Constant3Vector** (**Shortcut:** hold **3** and left-click the graph). Double-click its black colour box. Click in the **Hex sRGB** box, select what's there, type `FF6A00` (bright orange; click the code to copy it) and press **Enter**, then click **OK**. Drag its output pin to **Base Color**. Click **Save**, close the Material Editor, and drag **M_SafetyOrange** onto the SafetyFloor.
   ![Material Editor | The Material Editor for M_SafetyOrange: the preview ball on the left, the empty grey graph, and the M_SafetyOrange node on the right with Base Color at the top](../../assets/unreal/shots/material-editor-new-m-safetyorange.png)
   **Don't change the green BasicShapeMaterial.** It's the material every Quick Add shape shares, and it belongs to Unreal itself. If you open it by mistake, click **Cancel**, close it and choose **Don't Save**.
7. **Colour the ramp yellow,** so it stands out as the way back up. In the CityJB folder, right-click **M_SafetyOrange** and choose **Duplicate** (Shortcut: Ctrl+D). Name the copy `M_RampYellow` and double-click it. Double-click the colour box. In the **Hex sRGB** box type `FFD400` (bright yellow; click the code to copy it) and press **Enter**, then click **OK**, **Save** and close it. Drag **M_RampYellow** onto the Ramp.
8. Click **Play** ![Play button: a green triangle](../../assets/unreal/icon-pie-play.png), run through the wide streets, find a crack (or jump off the edge onto the safety floor), then run out from under the city and up the ramp.
9. Press **Esc**, then click **Save All** ![Save All icon: a stack of floppy disks](../../assets/unreal/icon-file-save-all.png).

- [ ] The city's Scale reads 10.0, 10.0, 10.0
- [ ] The safety floor is orange and the ramp is yellow
- [ ] Falling through lands on the orange safety floor, and the ramp leads back up

![Floor and ramp | What you should see: the orange safety floor under the city, the yellow ramp leaning against the city's edge, and the arena beside it](../../assets/unreal/shots/safety-floor-and-ramp.png)

### 5E · Visit the loose pieces

1. While playing, run to one of the loose pieces near the ground. Bump into it and try jumping on it. With complex collision it's solid, even though it isn't touching the city.
2. Press **Esc** to stop playing, then click a floating rock in the viewport. The whole city gets the yellow outline, because the rock came in as part of the **City** mesh, the same as in Blender. You can't move one rock on its own in Unreal.
3. Find the meteors and the satellite. They hang still in the sky, because a model from Blender doesn't move in Unreal until you animate it or give it a Blueprint. The pieces below the ground are under the city floor, where the player can't reach them.

- [ ] I bumped into a loose piece, and clicking a rock selects the whole city

## Part 6 · Find your way

At ten times the size, the streets all look the same and it's easy to get lost. You'll add **five beacons**: four tall glowing towers just outside the city, one on each side, so you can always look up and tell which way you're facing, and one purple **goal beacon** hidden in the streets to find. Then you'll pull the camera back so you can see over the rooftops.

In Unreal there's no real north, so this lesson calls the direction of the red **X** arrow (bottom-left of the viewport) **North**.

| Beacon | Colour | Hex sRGB | Where |
| --- | --- | --- | --- |
| North | Red | `E02020` | Past the city in the direction of the red X arrow |
| South | Blue | `2060FF` | Past the opposite side |
| East | Green | `20C040` | Past the side the green Y arrow points to |
| West | Yellow | `FFD400` | Past the opposite side |
| Goal | Purple | `9030E0` | Somewhere deep in the streets |

### 6A · Make one glowing material

| Material node | Setting |
| --- | --- |
| Vector Parameter | Name **Colour** · Default Value Hex sRGB `FFFFFF` (white) |
| Multiply | B box on the node = **5** |
| Connections | Colour → Base Color · Colour → Multiply A · Multiply → Emissive Color |

1. In the **Content Drawer** ![Content Drawer button](../../assets/unreal/icon-content-drawer.png), open the **CityJB** folder, click **+ Add** ![+ Add button: a green plus sign](../../assets/unreal/icon-cd-add.png) and choose **Material** ![Material icon](../../assets/unreal/icon-add-material.png). Name it `M_Beacon` and double-click it. The Material Editor opens.
2. Right-click an empty spot in the **graph** (the dark grid background), type `vector parameter` and click **VectorParameter**. Name it `Colour`, and in its **Details** ![Details tab icon: a pencil on a page](../../assets/unreal/icon-details-tab.png) click the **Default Value** colour box, then in the **Hex sRGB** box type `FFFFFF` (white; click the code to copy it) and press **Enter**, then **OK**.
   ![Colour node | The Colour Vector Parameter node with a white Default Value and pins RGB, R, G, B, A, RGBA, to the left of the M_Beacon node](../../assets/unreal/shots/m-beacon-colour-param-white.png)
3. Right-click an empty spot in the graph again, type `multiply` in the search box at the top of the menu and click **Multiply** (under **Math**) (**Shortcut:** hold **M** and left-click the graph). If the search finds nothing, untick **Context Sensitive** (top right of the menu) and try again. On the node, click in the **B** box (it reads **1.0**), type `5` and press **Enter**. Leave **A** at 0.0: the Colour wire plugs into A. This makes the colour glow. (Higher, like 20, glows brighter but washes the colour out to a pale peach.)
   ![Multiply node | The new Multiply node: A box reading 0.0, B box reading 1.0, and its output pin on the right](../../assets/unreal/shots/multiply-node-a-b.png)
4. Drag from the **Colour** node's white output pin to **Base Color** on the big M_Beacon node. Drag from the same pin to **A** on the Multiply node, then drag from the Multiply output to **Emissive Color**.
   ![Finished wiring | M_Beacon wired: Colour RGB to Base Color and to Multiply A, Multiply B (20.0 here; use 5), Multiply output to Emissive Color](../../assets/unreal/shots/m-beacon-wired.png)
5. Click **Save** (top-left) and close the Material Editor.

- [ ] M_Beacon is in the CityJB folder and its preview ball glows white

### 6B · Make five colours

**Why instances?** M_Beacon is the **parent**; each MI_ is an **instance** of it and uses its nodes. Change the Multiply's B in M_Beacon once and every beacon's glow changes with it. Each instance ticks **Colour**, which replaces M_Beacon's white with its own colour, so changing M_Beacon's colour doesn't touch them.

1. In the CityJB folder, right-click **M_Beacon** and choose **Create Material Instance** ![Material Instance icon](../../assets/unreal/icon-add-material-instance.png). Name it `MI_North`.
2. Double-click **MI_North**. In its **Details** ![Details tab icon: a pencil on a page](../../assets/unreal/icon-details-tab.png), tick **Colour** under **Parameter Groups → Global Vector Parameter Values**, click the colour box, then in the **Hex sRGB** box type `E02020` (red; click the code to copy it) and press **Enter**, then **OK**. Click **Save** and close it. Unreal adds **FF** to the end (it shows E02020FF): that's normal, it means fully solid.
   ![Color Picker | The Color Picker: Hex sRGB box reading E02020FF, the new red shown top right, OK and Cancel at the bottom](../../assets/unreal/shots/color-picker-hex-srgb-e02020.png)
   ![Details panel | MI_North's Details: Colour ticked under Global Vector Parameter Values with a red swatch, and Parent M_Beacon. Save Sibling and Save Child aren't needed](../../assets/unreal/shots/mi-north-details-colour.png)
3. Do steps 1 and 2 four more times: each time right-click **M_Beacon** (not MI_North) → **Create Material Instance** ![Material Instance icon](../../assets/unreal/icon-add-material-instance.png), name it, open it, tick **Colour** and type its code in the **Hex sRGB** box: `MI_South` blue `2060FF`, `MI_East` green `20C040`, `MI_West` yellow `FFD400` and `MI_Goal` purple `9030E0` (click a code to copy it). The table at the top of Part 6 has them too.
   > **Note:** you could also right-click **MI_North** → **Duplicate** (**Shortcut: Ctrl+D**), rename the copy and change only its colour. Either way works: the copy is still an instance of M_Beacon, and **Colour** is already ticked.

- [ ] Five material instances: red, blue, green, yellow and purple

![Five beacons | What you should see in the CityJB folder: cityJB, M_Beacon, M_RampYellow, M_SafetyOrange and the five glowing instances MI_East, MI_Goal, MI_North, MI_South, MI_West. A white * on a thumbnail means it isn't saved yet: click Save All](../../assets/unreal/shots/cityjb-folder-five-beacons.png)


### 6C · Put up the four direction beacons

| Beacon | Location X | Y | Z | Scale X | Y | Z | Material | Quick notes |
| --- | --- | --- | --- | --- | --- | --- | --- | --- |
| **North** | (drag) | (drag) | 64550.0 | 15.0 | 15.0 | 1300.0 | MI_North `E02020` | Past the city edge, red X arrow side · drag with red + green arrows only |
| **South** | (drag) | (drag) | 64550.0 | 15.0 | 15.0 | 1300.0 | MI_South `2060FF` | Opposite North |
| **East** | (drag) | (drag) | 64550.0 | 15.0 | 15.0 | 1300.0 | MI_East `20C040` | Past the city edge, green Y arrow side |
| **West** | (drag) | (drag) | 64550.0 | 15.0 | 15.0 | 1300.0 | MI_West `FFD400` | Opposite East |

**Quick notes:** Quick Add → Shapes → Cylinder · type Z and Scale · drag MI_ onto it · move only with the **red** and **green** arrows so Z stays 64550.

The cylinder starts 1 m wide and 1 m tall, so this makes a tower 15 m wide and 1300 m tall: taller than the city's buildings. Its **pivot is in its middle**, so Location Z 64550 lifts it until its bottom sits on the orange floor (the floor's top is at −450, plus half the tower, 65000). Without it, half the tower pokes down through the floor.

1. Switch the viewport to look straight down: click **Perspective** ![Perspective view icon](../../assets/unreal/icon-vp-perspective.png) at the top-left of the viewport and choose **Top**. You see the whole city from above.
2. Click **Quick Add** ![Quick Add button: a grey cube with a green plus](../../assets/unreal/icon-quick-add.png) (main toolbar, the first button, left of the Blueprint, Cinematics and ▶ Play buttons) and choose **Shapes** ![Shapes icon](../../assets/unreal/icon-place-cat-shapes.png) **→ Cylinder**. A cylinder appears.
3. In **Details** ![Details tab icon: a pencil on a page](../../assets/unreal/icon-details-tab.png), type its **Location Z** and **Scale** from the table.
4. Drag the cylinder with the **red** and **green** Move arrows only (not the blue one, so Z stays 64550) until it sits just past the edge of the city on the **North** side, in the direction of the red X arrow. Keep it outside the buildings.
5. Drag **MI_North** from the Content Drawer onto the cylinder. It turns red (`E02020`).
6. Repeat steps 2 to 5 for South (**MI_South**, blue `2060FF`), East (**MI_East**, green `20C040`) and West (**MI_West**, yellow `FFD400`).
7. Switch the viewport back with **Top → Perspective**.

- [ ] Four tall coloured towers stand outside the city, one on each side

### 6D · Hide the goal beacon

| Beacon | Location X | Y | Z | Scale X | Y | Z | Material | Quick notes |
| --- | --- | --- | --- | --- | --- | --- | --- | --- |
| **Goal** | (drag) | (drag) | 30000.0, then **Snap to Floor** | 10.0 | 10.0 | 500.0 | MI_Goal `9030E0` | Deep in a street far from the arena · End drops it onto the street |

1. Add one more cylinder (**Quick Add** ![Quick Add button: a grey cube with a green plus](../../assets/unreal/icon-quick-add.png) **→ Shapes → Cylinder**), type its **Location Z** and **Scale** from the table and drag **MI_Goal** onto it. It turns purple.
2. In the **Top** view, drag it (red and green arrows) deep into the city, over a street far from the arena. Then right-click it and choose **Transform → Snap to Floor** (**Shortcut: End**): it drops until its bottom sits on the street. It's shorter than the four direction beacons, so it's harder to spot over the rooftops.

**Swap with a partner (optional):** have your partner hide your purple beacon while you look away, then find theirs.

- [ ] A purple goal beacon stands somewhere inside the city

### 6E · Pull the camera back

| CameraBoom | Setting |
| --- | --- |
| Target Arm Length | **1000** (was 400) |
| Socket Offset | Z **300** |

1. In the **Content Drawer** ![Content Drawer button](../../assets/unreal/icon-content-drawer.png), open **ThirdPerson → Blueprints** and double-click **BP_ThirdPersonCharacter**.
2. In the **Components** ![Components panel tab: a C shape](../../assets/unreal/icon-bp-components-tab.png) panel (top-left), click **CameraBoom**.
3. In **Details** ![Details tab icon: a pencil on a page](../../assets/unreal/icon-details-tab.png), under **Camera**, set **Target Arm Length** and **Socket Offset Z** from the table. The camera moves further back and higher, so you can see over the walls.
4. Click **Compile** ![Compile button: a small grid with a coloured circle (yellow ? = needs compiling, green tick = done)](../../assets/unreal/icon-bp-compile.png) (top-left), then **Save**, and close the Blueprint window.

- [ ] Target Arm Length reads 1000 and Socket Offset Z reads 300

### 6F · Find the goal

1. Click **Play** ![Play button: a green triangle](../../assets/unreal/icon-pie-play.png), click once inside the game view, and run into the city.
2. Look up: the coloured towers tell you which way you're facing. Use them and the higher camera to steer to the purple goal beacon.
3. Press **Esc** when you reach it, then click **Save All** ![Save All icon: a stack of floppy disks](../../assets/unreal/icon-file-save-all.png).

- [ ] I found the purple goal beacon using the coloured towers

## Extra · Finished early?

Optional:

- **A clean city:** in Blender, switch to **Edit Mode**, click a loose piece, choose **Select → Select Linked → Linked** (Shortcut: Ctrl+L) and then **Mesh → Delete → Vertices** (Shortcut: X). Delete the rocks and lumps but keep the meteors, export `cityJB.fbx` again, and in Unreal right-click the city mesh and choose **Reimport**. Play and check the lumps are gone.

## Troubleshooting

| Problem | Fix |
| --- | --- |
| The city is huge or tiny in Unreal | In Blender, check Dimensions (1A) and Apply All Transforms (Part 2), then export again and import it into the CityJB folder again, replacing the old mesh. |
| The city is lying on its side | Click it in the level and set **Rotation X (Roll)** to 90 or −90. |
| An invisible wall stops the character before the city | That's the rough import collision from 4C. Do 5A and click **Save**. |
| The character falls forever through a crack | Add the safety floor (5D). |
| The character falls through the street | 5A wasn't saved. Open the mesh again, set Collision Complexity, and click **Save**. |
| The character walks through every building | Same fix as above. |
| The character walks through **some** buildings but not most | Those buildings' faces probably point inward. **Check in Unreal:** in the viewport click **Show → Collision** (**Shortcut: Alt+C**); if the building has a collision outline, the collision is there and the faces are the problem. **Check in Blender:** open the .blend, click the **Overlays** ▾ (top right of the 3D Viewport) and tick **Face Orientation**: blue faces point out, **red** faces point in. **Fix:** in **Edit Mode** choose **Select → All** (**Shortcut: A**), then **Mesh → Normals → Recalculate Outside** (**Shortcut: Shift+N**); the red turns blue. Export the FBX again, then in Unreal right-click the mesh in the **Content Drawer** ![Content Drawer button: a folder with a magnifying glass and the words Content Drawer](../../assets/unreal/icon-content-drawer.png) and choose **Reimport**. Click **Save** and Play. |
| W A S D does nothing | Click once inside the game view after pressing Play. Until you do, your keys go to the editor, not the game. |
| No character when you press Play | The project was made from **First Person**, not **Third Person**. Make a new project (3A) and pick **Third Person**. |
| The character can't get out of the arena | Delete the arena wall facing the city (4B). |
| The character starts somewhere strange | Someone moved **PlayerStart** ![PlayerStart icon](../../assets/unreal/icon-outliner-player-start.png). Double-click it in the Outliner and move it back into the arena. |
| The city is all grey | That's how this city was made. Models with plain colours or image textures in Blender bring them along. |
| Lost in the viewport after zooming or moving | In the **Outliner** ![Outliner icon: three lines like a list](../../assets/unreal/icon-outliner-tab.png), double-click **cityJB**: the camera flies back to the city (Shortcut: click it, then **F** over the viewport). In a flat map view? Click **Top** and choose **Perspective** ![Perspective drop-down: a movie camera](../../assets/unreal/icon-vp-perspective.png). Zooming too far each time? Set the **camera speed** (camera icon, top-right of the viewport) to about **10**. |
| The beacons don't glow | In M_Beacon, check the Multiply goes into **Emissive Color** and its B box reads 5, then **Save**. |
| The beacons look pale, not their colour | The Multiply's B is too high. Set it to `5` in M_Beacon and **Save**. |
| The camera jumps in close in narrow streets | That's normal: it moves in so a wall doesn't block your view. |
| Play is slow or jerky | Close other programs. The amber collision setting is fine for one city, but don't add many copies. |
