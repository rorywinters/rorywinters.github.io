---
title: Unity C# 4: A Follow Camera
program: Unity
foldintro: yes
blurb: Write a FollowCamera script that keeps the Main Camera behind and above the player in LateUpdate, using a public Transform target you fill by dragging in the Inspector. About 20 minutes.
---
You make the camera follow your player around, so you never walk off the screen. These steps are for Unity 6 (6000.0.30f1) with Visual Studio.

**C# series:** [Move a cube](../lesson-00-move-cube/) · [1 A spinner script](../u-05-spinner/) · [2 Move with the keys](../u-06-keyboard/) · [3 A player that jumps](../u-07-player-jump/) · 4 Follow camera (this lesson) · [5 Collect the coins](../u-09-coins/) · [6 Score on screen](../u-10-score-ui/)

### About this lesson

- **Learning objective:** We are learning to link two GameObjects with a public variable and move one to follow the other.
- **Prior knowledge:** [Unity C# 3: A Player That Jumps](../u-07-player-jump/) (the Player with its script)
- **File you need:** your MyFirstUnity project
- **Time:** about 20 minutes

### Success criteria

- I can write a script with a public Transform that I fill by dragging in the Inspector.
- I can keep the camera at an offset from the player in LateUpdate.
- I can walk anywhere and the camera follows and looks at the player.

### Key vocabulary

| Word | Meaning |
| --- | --- |
| **Transform (as a variable)** | A link to another GameObject's position, rotation and scale. |
| **Offset** | How far the camera stays from the player: here 4 m up and 7 m back. |
| **LateUpdate()** | Runs every frame after all the Update methods, so the player has already moved. |
| **LookAt** | Turns a GameObject to face another one. |

### Colour key

| Colour | Meaning |
| --- | --- |
| Green | Safe to change. No real effect on speed. |
| Amber | Raises the load a little. Fine at the values given. |
| Red | Use with caution. Big effect on speed or memory. |

This lesson has no amber or red settings.

### Where things are

Same places as in [C# 1](../u-05-spinner/): **Project** ![Project tab: a folder and the word Project](../../assets/unity/icon-tab-project.png) window, **Visual Studio**, **Inspector** ![Inspector tab: an i and the word Inspector](../../assets/unity/icon-tab-inspector.png), **Console** ![Console tab](../../assets/unity/icon-tab-console.png), **Play** ![Play button: a white triangle](../../assets/unity/icon-play.png).

```brief
Part 1 · The script
1 · FollowCamera | public Transform target · public Vector3 offset (0, 4, −7) | LateUpdate: position = target.position + offset · LookAt(target)
Part 2 · Hook it up
2 · Target | Drag script onto Main Camera | Drag Player into Target · Play
Extra · Finished early? (optional)
Smooth | Vector3.Lerp(…, 5 * Time.deltaTime) | Camera eases behind
```

## Part 1 · The script

1. Make a **MonoBehaviour Script** called `FollowCamera` and open it in Visual Studio.
2. Make it match this box and save:

```csharp
using UnityEngine;

public class FollowCamera : MonoBehaviour
{
    public Transform target;
    public Vector3 offset = new Vector3(0, 4, -7);

    void LateUpdate()
    {
        transform.position = target.position + offset;
        transform.LookAt(target);
    }
}
```

| Line | What it does |
| --- | --- |
| `public Transform target;` | An empty slot in the Inspector for the thing to follow. |
| `public Vector3 offset = new Vector3(0, 4, -7);` | 4 m above and 7 m behind the target. |
| `transform.position = target.position + offset;` | Puts the camera at the player's position plus the offset. |
| `transform.LookAt(target);` | Points the camera at the player. |

- [ ] FollowCamera matches the box with no red errors in the Console

## Part 2 · Hook it up

| Main Camera → Follow Camera (Script) | Value |
| --- | --- |
| **Target** | Player (dragged from the Hierarchy) |
| **Offset** | 0, 4, −7 (filled in) |

1. Drag **FollowCamera** onto **Main Camera** in the Hierarchy. Its Inspector shows **Target: None (Transform)** and **Offset**.
2. Drag **Player** from the Hierarchy into the **Target** slot. It now reads **Player (Transform)**.
3. Press **Play** ![Play button: a white triangle](../../assets/unity/icon-play.png) and walk around with **W A S D**. The camera stays behind and above, looking down at the player. Stop and save.

- [ ] **Target** reads **Player (Transform)**
- [ ] In Play mode, the camera follows the player everywhere

## Extra · Finished early?

Optional. A smoother camera. Change the first line in `LateUpdate` to:

```csharp
        transform.position = Vector3.Lerp(transform.position, target.position + offset, 5 * Time.deltaTime);
```

The camera now glides after the player instead of being locked to it.

## Troubleshooting

| Problem | Fix |
| --- | --- |
| Red "UnassignedReferenceException: target" | Drag **Player** into the **Target** slot. |
| The camera is underground or too close | Check Offset is 0, 4, −7. Change it in the Inspector to taste. |
| The camera doesn't move | The script must be on **Main Camera**, not on the Player. |
| The view shakes a little | Use the smooth version in the Extra. |
