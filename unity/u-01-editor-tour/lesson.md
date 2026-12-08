---
title: Unity Basics 1: The Editor Tour
program: Unity
foldintro: yes
blurb: Your first time in Unity. Make a Universal 3D project in Unity Hub, learn the Scene, Game, Hierarchy, Inspector, Project and Console windows, fly around the Scene view and press Play. About 30 minutes.
---
You make your first Unity project and learn where everything is, then fly around the sample scene and press **Play** ![Play button: a white triangle](../../assets/unity/icon-play.png). These steps are for Unity 6 (6000.0.30f1), the version on the school laptops.

**Unity Basics:** 1 The editor tour (this lesson) · [2 GameObjects and Transform](../u-02-gameobjects/) · [3 Materials and colour](../u-03-materials/) · [4 Physics and prefabs](../u-04-physics-prefabs/)

### About this lesson

- **Learning objective:** We are learning to find our way around the Unity editor and move around a 3D scene.
- **Prior knowledge:** none. This is the first Unity lesson.
- **File you need:** none. Unity Hub makes the project.
- **Time:** about 30 minutes

### Success criteria

- I can make a new Universal 3D project in Unity Hub.
- I can name the six main windows of the editor and say what each one is for.
- I can fly and orbit around the Scene view and frame an object.
- I can press Play to test the game and press it again to stop.

### Key vocabulary

| Word | Meaning |
| --- | --- |
| **Unity Hub** | The app that makes, opens and lists your Unity projects. |
| **Project** | One game. A folder holding every file it uses. |
| **Scene** | One level or screen of the game. |
| **GameObject** | Anything in a scene: a cube, a light, a camera, a player. |
| **Hierarchy** ![Hierarchy tab: a list and the word Hierarchy](../../assets/unity/icon-tab-hierarchy.png) | The list of GameObjects in the open scene. |
| **Inspector** ![Inspector tab: an i and the word Inspector](../../assets/unity/icon-tab-inspector.png) | Shows the settings (components) of the selected GameObject. |
| **Play mode** | Running the game inside the editor to test it. |

### Colour key

| Colour | Meaning |
| --- | --- |
| Green | Safe to change. No real effect on speed. |
| Amber | Raises the load a little. Fine at the values given. |
| Red | Use with caution. Big effect on speed or memory. |

This lesson has no amber or red settings.

### Where things are (default layout)

| Window | Where on the screen | What it's for |
| --- | --- | --- |
| **Hierarchy** ![Hierarchy tab: a list and the word Hierarchy](../../assets/unity/icon-tab-hierarchy.png) | Left side | The GameObjects in the scene |
| **Scene** ![Scene tab: a # grid and the word Scene](../../assets/unity/icon-tab-scene.png) view | Middle, **Scene** ![Scene tab: a # grid and the word Scene](../../assets/unity/icon-tab-scene.png) tab | Where you build the level |
| **Game** ![Game tab: a game controller and the word Game](../../assets/unity/icon-tab-game.png) view | Middle, **Game** ![Game tab: a game controller and the word Game](../../assets/unity/icon-tab-game.png) tab beside Scene | What the player sees, through the camera |
| **Inspector** ![Inspector tab: an i and the word Inspector](../../assets/unity/icon-tab-inspector.png) | Right side | Settings of the selected GameObject |
| **Project** ![Project tab: a folder and the word Project](../../assets/unity/icon-tab-project.png) window | Bottom, **Project** ![Project tab: a folder and the word Project](../../assets/unity/icon-tab-project.png) tab | Every file (asset) in the project |
| **Console** ![Console tab](../../assets/unity/icon-tab-console.png) | Bottom, **Console** ![Console tab](../../assets/unity/icon-tab-console.png) tab beside Project | Messages and errors |
| **Play** ![Play button: a white triangle](../../assets/unity/icon-play.png) ▶ / **Pause** ![Pause button: two bars](../../assets/unity/icon-pause.png) / **Step** ![Step button: a triangle and a bar](../../assets/unity/icon-step.png) | Top middle toolbar | Start and stop Play mode |

If a window goes missing: **Window → Layouts → Default**.

```brief
Part 1 · Make the project
1 · Project | Unity Hub → Projects → New project | 6000.0.30f1 · Universal 3D · MyFirstUnity · Create project
Part 2 · The six windows
2 · Windows | Hierarchy · Scene · Game · Inspector · Project · Console | Window → Layouts → Default
Part 3 · Move around the scene
3 · Navigate | Right-drag + WASD fly · Alt + left-drag orbit · scroll zoom | Double-click in Hierarchy (or F) = frame
Part 4 · Play mode
4 · Play | ▶ Play · Game tab | ▶ again to stop · changes in Play mode don't stay
Extra · Finished early? (optional)
Layouts | Window → Layouts → 2 by 3 | Back to Default
```

## Part 1 · Make the project

| New project (Unity Hub) | Value |
| --- | --- |
| **Editor Version** (top) | **6000.0.30f1** |
| **Template** | **Universal 3D** |
| **Project name** | `MyFirstUnity` |
| **Location** | your OneDrive Documents folder (Hub fills it in) |

1. Open **Unity Hub**. Click **Projects** ![Projects in Unity Hub](../../assets/unity/icon-hub-projects.png) on the left, then **New project** (top-right).
2. At the top, check that **Editor Version** reads **6000.0.30f1**.
3. Click the **Universal 3D** template. (Download it first if it shows a download arrow.)
4. Type `MyFirstUnity` in **Project name** and click **Create project** ![Create project button: blue with a plus](../../assets/unity/icon-hub-create-project.png). The first time takes a few minutes while Unity sets things up.

> **Pick the right one:** **Universal 3D**, not **3D (Built-In Render Pipeline)** or **High Definition 3D**. Universal is the one these lessons use.

- [ ] The Unity editor is open with **MyFirstUnity** in the title bar

## Part 2 · The six windows

1. Find each window from the **Where things are** table. If yours look different, choose **Window → Layouts → Default**.
2. In the **Hierarchy** ![Hierarchy tab: a list and the word Hierarchy](../../assets/unity/icon-tab-hierarchy.png) (left), click **Main Camera**. The **Inspector** ![Inspector tab: an i and the word Inspector](../../assets/unity/icon-tab-inspector.png) (right) shows its settings.
3. Click **Directional Light**. The Inspector changes to the light's settings. The Inspector always shows whatever is selected.
4. In the **Project** ![Project tab: a folder and the word Project](../../assets/unity/icon-tab-project.png) window (bottom), open the **Assets** folder, then **Scenes**. **SampleScene** is the scene you're looking at.
5. Click the **Console** ![Console tab](../../assets/unity/icon-tab-console.png) tab beside Project. It's empty for now. Click **Project** again.

- [ ] You can point to all six windows
- [ ] Clicking a GameObject in the Hierarchy changes what the Inspector shows

## Part 3 · Move around the scene

| To do this in the Scene view | Do this |
| --- | --- |
| Fly | Hold the **right mouse button**, move the mouse, and press **W A S D** (Q down, E up) |
| Orbit | Hold **Alt** and drag with the **left mouse button** |
| Pan | Hold the **middle mouse button** and drag |
| Zoom | Scroll the mouse wheel |
| Frame an object | Double-click it in the Hierarchy, or select it and press **F** |

1. Click in the **Scene** ![Scene tab: a # grid and the word Scene](../../assets/unity/icon-tab-scene.png) view. Hold the right mouse button and fly around with **W A S D**.
2. Double-click **Main Camera** in the Hierarchy. The Scene view zooms to the camera.
3. Hold **Alt** and left-drag to orbit around it. Scroll to zoom out.

- [ ] You can fly, orbit and zoom in the Scene view
- [ ] Double-clicking a GameObject frames it

## Part 4 · Play mode

1. Click **Play** ![Play button: a white triangle](../../assets/unity/icon-play.png) (▶, top middle). The **Game** ![Game tab: a game controller and the word Game](../../assets/unity/icon-tab-game.png) tab opens and the Play button turns blue. You see the scene through **Main Camera**. Nothing moves yet, because there's no code.
2. Click **Play** ![Play button: a white triangle](../../assets/unity/icon-play.png) again to stop.

> Changes made while Play mode is on are **thrown away** when you stop. Always stop before you build.

3. Save the scene: **File → Save** (Shortcut: Ctrl+S).

- [ ] Play shows the Game view and the blue Play button; pressing it again stops

## Extra · Finished early?

Optional. Try **Window → Layouts → 2 by 3**, which shows Scene and Game at the same time. Go back with **Window → Layouts → Default**.

## Troubleshooting

| Problem | Fix |
| --- | --- |
| Editor Version isn't 6000.0.30f1 | Pick it from the drop-down at the top of the New project window. |
| A window is missing | **Window → Layouts → Default**. |
| WASD doesn't fly | Hold the **right** mouse button while you press the keys, with the mouse over the Scene view. |
| The editor is tinted while I build | You're still in Play mode. Click Play again to stop. |
| Unity Hub asks to sign in | Use your school login, or ask your teacher. |
