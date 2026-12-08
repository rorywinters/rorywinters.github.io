---
title: Unity C# 2: Move with the Keys
program: Unity
foldintro: yes
blurb: Read the arrow keys with Unity 6's Input System (Keyboard.current) and slide a cube around the floor with transform.Translate, using if statements and a public speed. About 25 minutes.
---
You write a script that slides a cube around the floor with the **arrow keys**. These steps are for Unity 6 (6000.0.30f1) with Visual Studio.

**C# series:** [Move a cube](../lesson-00-move-cube/) · [1 A spinner script](../u-05-spinner/) · 2 Move with the keys (this lesson) · [3 A player that jumps](../u-07-player-jump/) · [4 Follow camera](../u-08-follow-camera/) · [5 Collect the coins](../u-09-coins/) · [6 Score on screen](../u-10-score-ui/)

### About this lesson

- **Learning objective:** We are learning to read the keyboard in C# and use if statements to move an object.
- **Prior knowledge:** [Unity C# 1: A Spinner Script](../u-05-spinner/) (making a script, public variables, `Update`, `Time.deltaTime`)
- **File you need:** your MyFirstUnity project
- **Time:** about 25 minutes

### Success criteria

- I can use the Input System's Keyboard.current to check a key.
- I can use if statements to choose a direction.
- I can move a cube smoothly with the four arrow keys.

### Key vocabulary

| Word | Meaning |
| --- | --- |
| **Input System** | Unity 6's way of reading keyboards, mice and controllers. |
| **Keyboard.current** | The keyboard plugged into the computer. |
| **isPressed** | True while a key is held down. |
| **if** | Runs the code in its `{ }` only when the test in brackets is true. |
| **Vector3** | Three numbers together: x, y and z. Used for positions and directions. |
| **transform.Translate** | Moves the GameObject by an amount. |

### Colour key

| Colour | Meaning |
| --- | --- |
| Green | Safe to change. No real effect on speed. |
| Amber | Raises the load a little. Fine at the values given. |
| Red | Use with caution. Big effect on speed or memory. |

This lesson has no amber or red settings.

### Where things are

Same places as in [C# 1](../u-05-spinner/): **Project** ![Project tab: a folder and the word Project](../../assets/unity/icon-tab-project.png) window (Create → Scripting), **Visual Studio**, **Inspector** ![Inspector tab: an i and the word Inspector](../../assets/unity/icon-tab-inspector.png), **Console** ![Console tab](../../assets/unity/icon-tab-console.png), **Play** ![Play button: a white triangle](../../assets/unity/icon-play.png).

```brief
Part 1 · The cube to move
1 · Mover | Cube Mover · Position 0 · 0.5 · 3 | Material of your choice
Part 2 · The script
2 · KeyMover | using UnityEngine.InputSystem | Keyboard.current.leftArrowKey.isPressed → move.x = −1 · Translate(move * speed * Time.deltaTime)
Part 3 · Play
3 · Play | Click in Game view · arrow keys | Speed 5 · then 10
Extra · Finished early? (optional)
WASD too | || Keyboard.current.aKey.isPressed | Both sets of keys work
```

## Part 1 · The cube to move

| Mover → Transform | X | Y | Z |
| --- | --- | --- | --- |
| **Position** | 0 | `0.5` | `3` |

1. Add a **Cube**, rename it `Mover`, and set the Position. Drag one of your materials onto it so it's easy to see.

- [ ] A coloured **Mover** cube sits on the floor in front of the table

## Part 2 · The script

1. In **Assets → Scripts**, make a **MonoBehaviour Script** called `KeyMover` and open it in Visual Studio.
2. Make it match this box, then save:

```csharp
using UnityEngine;
using UnityEngine.InputSystem;

public class KeyMover : MonoBehaviour
{
    public float speed = 5f;   // metres per second

    void Update()
    {
        Vector3 move = Vector3.zero;

        if (Keyboard.current.leftArrowKey.isPressed)  move.x = -1;
        if (Keyboard.current.rightArrowKey.isPressed) move.x = 1;
        if (Keyboard.current.upArrowKey.isPressed)    move.z = 1;
        if (Keyboard.current.downArrowKey.isPressed)  move.z = -1;

        transform.Translate(move * speed * Time.deltaTime);
    }
}
```

| Line | What it does |
| --- | --- |
| `using UnityEngine.InputSystem;` | Lets the script use the Input System (Keyboard). |
| `Vector3 move = Vector3.zero;` | Starts each frame with "no movement" (0, 0, 0). |
| `if (…leftArrowKey.isPressed) move.x = -1;` | Left arrow held: move toward −x. The other lines do right, forward (+z) and back (−z). |
| `transform.Translate(move * speed * Time.deltaTime);` | Moves the cube a little this frame, at `speed` metres per second. |

> **Pick the right one:** use `Keyboard.current`, not `Input.GetKey` or `Input.GetAxis`. Unity 6 projects use the new Input System, and the old `Input` lines cause a red **InvalidOperationException** error in Play mode.

- [ ] KeyMover matches the box, and the Console shows no red errors

## Part 3 · Play

1. Drag **KeyMover** onto **Mover**. Its Inspector shows **Speed 5**.
2. Press **Play** ![Play button: a white triangle](../../assets/unity/icon-play.png) and click once inside the **Game** ![Game tab: a game controller and the word Game](../../assets/unity/icon-tab-game.png) view so it gets the keys. Hold the arrow keys: the cube slides around. Two keys at once go diagonally.
3. Stop, change **Speed** to `10` in the Inspector, and play again. Twice as fast. Stop and save.

- [ ] In Play mode, the arrow keys slide the cube around the floor
- [ ] Changing Speed changes how fast it moves

## Extra · Finished early?

Optional. Let **W A S D** work too. Change the first test to:

```csharp
        if (Keyboard.current.leftArrowKey.isPressed || Keyboard.current.aKey.isPressed) move.x = -1;
```

`||` means "or". Do the same for the other three keys.

## Troubleshooting

| Problem | Fix |
| --- | --- |
| Red error "The type or namespace InputSystem could not be found" | Check the line `using UnityEngine.InputSystem;` at the top. |
| Red "InvalidOperationException… UnityEngine.Input class" | Old `Input.` code. Use `Keyboard.current` as in the box. |
| Keys do nothing | Click inside the Game view after pressing Play. |
| The cube drives through the table | That's expected: Translate ignores collisions. The next lesson uses physics instead. |
| Up arrow goes the wrong way | The camera looks along +z. Forward is `move.z = 1`. |
