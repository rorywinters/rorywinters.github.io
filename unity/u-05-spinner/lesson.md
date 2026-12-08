---
title: Unity C# 1: A Spinner Script
program: Unity
foldintro: yes
blurb: Write a short C# script in Visual Studio that spins any object, with a public speed variable you can change in the Inspector, and use Time.deltaTime so it spins at the same speed on every computer. About 25 minutes.
---
You write a **Spinner** script in Visual Studio, put it on the metal ball and a new cube, and give each its own speed in the **Inspector** ![Inspector tab: an i and the word Inspector](../../assets/unity/icon-tab-inspector.png). These steps are for Unity 6 (6000.0.30f1) with Visual Studio.

**C# series:** [Move a cube](../lesson-00-move-cube/) · 1 A spinner script (this lesson) · [2 Move with the keys](../u-06-keyboard/) · [3 A player that jumps](../u-07-player-jump/) · [4 Follow camera](../u-08-follow-camera/) · [5 Collect the coins](../u-09-coins/) · [6 Score on screen](../u-10-score-ui/)

### About this lesson

- **Learning objective:** We are learning to write a script with a public variable and make something move smoothly every frame.
- **Prior knowledge:** [Move a Cube 5 m Left with C#](../lesson-00-move-cube/) (making a MonoBehaviour script, opening it in Visual Studio, `Start` and `Update`)
- **File you need:** your MyFirstUnity project from Unity Basics 1–4
- **Time:** about 25 minutes

### Success criteria

- I can make a C# script and open it in Visual Studio.
- I can write Update code that rotates an object a little every frame.
- I can use a public variable and change it in the Inspector for each object.

### Key vocabulary

| Word | Meaning |
| --- | --- |
| **public** | Makes a variable show in the Inspector, so you can change it without editing code. |
| **float** | A number that can have decimals, like `90f`. The **f** marks it as a float. |
| **Update()** | Unity runs this every frame. |
| **Time.deltaTime** | The seconds since the last frame. Multiplying by it turns "per frame" into "per second". |
| **transform.Rotate** | Turns the GameObject by an angle, in degrees. |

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
| **Create → Scripting → MonoBehaviour Script** | Right-click in the **Project** ![Project tab: a folder and the word Project](../../assets/unity/icon-tab-project.png) window |
| **Visual Studio** | Opens in its own window when you double-click a script |
| Script settings (public variables) | **Inspector** ![Inspector tab: an i and the word Inspector](../../assets/unity/icon-tab-inspector.png), in the script's own section |
| **Console** ![Console tab](../../assets/unity/icon-tab-console.png) (errors) | Bottom tab beside Project |

```brief
Part 1 · Make the script
1 · Script | Assets → Create → Folder Scripts | Create → Scripting → MonoBehaviour Script · Spinner
Part 2 · Write it
2 · Code | public float speed = 90f | Update: transform.Rotate(0, speed * Time.deltaTime, 0, Space.World)
Part 3 · Put it on things
3 · Use it | Drag Spinner onto the ball and a new cube | Speed 90 · 360 · −45 · Play
Extra · Finished early? (optional)
Tumble | public float tumble | Rotate(tumble * Time.deltaTime, 0, 0)
```

## Part 1 · Make the script

1. Open **MyFirstUnity**. In the Project window, right-click **Assets** → **Create → Folder** and name it `Scripts`. Double-click it.
2. Right-click inside it and choose **Create → Scripting → MonoBehaviour Script**. Type `Spinner` and press **Enter** straight away. The file name must match the class name inside it.
3. Double-click **Spinner**. **Visual Studio** opens **Spinner.cs**. (If it doesn't, set **Edit → Preferences → External Tools → External Script Editor** to **Visual Studio**, as in [Move a Cube](../lesson-00-move-cube/).)

- [ ] **Spinner.cs** is open in Visual Studio

## Part 2 · Write it

Make the file match this box. Visual Studio shows line numbers down the left.

```csharp
using UnityEngine;

public class Spinner : MonoBehaviour
{
    public float speed = 90f;   // degrees per second

    void Update()
    {
        transform.Rotate(0, speed * Time.deltaTime, 0, Space.World);
    }
}
```

| Line | What it does |
| --- | --- |
| `public float speed = 90f;` | A speed you can change in the Inspector. 90 degrees per second is a quarter turn each second. |
| `void Update()` | Runs every frame. |
| `speed * Time.deltaTime` | How far to turn this frame, so it turns 90° each second however fast the computer is. |
| `Space.World` | Turns it around the world's up axis, even if the object is tilted. |

1. Delete the `Start` method Unity put in; this script doesn't need it.
2. Type the `speed` line and the line inside `Update`. Capitals matter: `Time.deltaTime`, `Space.World`.
3. Save in Visual Studio (**Ctrl+S**). Click back into Unity. It compiles the script for a moment. The **Console** ![Console tab](../../assets/unity/icon-tab-console.png) should show no red errors.

- [ ] The script matches the box
- [ ] Unity's Console shows no red errors

## Part 3 · Put it on things

| GameObject | Spinner → Speed |
| --- | --- |
| The metal **Sphere** on the table | `90` |
| A new **Cube** at Position `3`, `0.5`, `0` | `360` |
| A copy of the cube at Position `-3`, `0.5`, `0` | `-45` |

1. Drag **Spinner** from the Project window onto the metal **Sphere** in the Hierarchy. A **Spinner (Script)** section appears in its Inspector, with **Speed 90**.
2. Add a **Cube**, set its Position from the table, and drag **Spinner** onto it. Set **Speed** to `360`.
3. Duplicate the cube (**Ctrl+D**), move it to x `-3`, and set **Speed** to `-45`.
4. Press **Play** ![Play button: a white triangle](../../assets/unity/icon-play.png). Three things spin at three speeds; the last turns the other way. Stop and save.

- [ ] Each object has its own **Spinner (Script)** section with its own Speed
- [ ] In Play mode, they spin at different speeds

## Extra · Finished early?

Optional. Add `public float tumble = 0f;` under `speed`, and a second line in `Update`: `transform.Rotate(tumble * Time.deltaTime, 0, 0);`. Give the cube a Tumble of `60`.

## Troubleshooting

| Problem | Fix |
| --- | --- |
| "Can't add script component… the class cannot be found" | The file name and `public class Spinner` must match exactly. Fix the error in the Console first. |
| Red error "; expected" | A line is missing its semicolon at the end. The Console gives the line number. |
| Speed doesn't show in the Inspector | The variable must be **public**, and the script saved with no errors. |
| It spins far too fast | You left out `* Time.deltaTime`. |
| Double-clicking opens Notepad | **Edit → Preferences → External Tools → External Script Editor → Visual Studio**. |
