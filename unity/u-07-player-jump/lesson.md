---
title: Unity C# 3: A Player That Jumps
program: Unity
foldintro: yes
blurb: Build a capsule player with a Rigidbody, move it with W A S D by setting its linearVelocity, and jump with Space using AddForce, only when it's touching the ground. About 30 minutes.
---
You build a **Player** that walks with **W A S D**, jumps with **Space**, and bumps into the table instead of driving through it, because it uses physics. These steps are for Unity 6 (6000.0.30f1) with Visual Studio.

**C# series:** [Move a cube](../lesson-00-move-cube/) · [1 A spinner script](../u-05-spinner/) · [2 Move with the keys](../u-06-keyboard/) · 3 A player that jumps (this lesson) · [4 Follow camera](../u-08-follow-camera/) · [5 Collect the coins](../u-09-coins/) · [6 Score on screen](../u-10-score-ui/)

### About this lesson

- **Learning objective:** We are learning to move a physics object with code and to make it jump only when it's on the ground.
- **Prior knowledge:** [Unity C# 2: Move with the Keys](../u-06-keyboard/) (Keyboard.current, if statements, Vector3)
- **File you need:** your MyFirstUnity project
- **Time:** about 30 minutes

### Success criteria

- I can build a player from a Capsule with a Rigidbody that can't tip over.
- I can move it by setting its velocity from the W A S D keys.
- I can make it jump with AddForce, only when it's on the ground.

### Key vocabulary

| Word | Meaning |
| --- | --- |
| **GetComponent** | Finds another component on the same GameObject, like its Rigidbody. |
| **linearVelocity** | A Rigidbody's speed and direction, in metres per second. |
| **AddForce** | Gives a Rigidbody a push. **ForceMode.Impulse** means one sudden push, like a jump. |
| **FixedUpdate()** | Like Update, but runs in step with physics. Physics movement goes here. |
| **bool** | A true-or-false variable, like `onGround`. |
| **OnCollisionEnter** | Unity runs this when the object bumps into something. |
| **Freeze Rotation** | Stops the physics engine from tipping the object over. |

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
| **Tag** drop-down | Top of the Inspector, under the GameObject's name |
| **Rigidbody → Constraints** | Inside the Rigidbody section of the Inspector; click **Constraints** to open it |
| Project window, Visual Studio, Console, Play | Same places as in [C# 1](../u-05-spinner/) |

```brief
Part 1 · The player
1 · Player | Capsule Player · Position 0 · 1 · 5 · Tag Player | Rigidbody · Freeze Rotation X Y Z ✓
Part 2 · The script
2 · Player.cs | FixedUpdate: linearVelocity from W A S D · speed 5 | Update: Space + onGround → AddForce(up * 5, Impulse)
Part 3 · Play
3 · Play | Turn off KeyMover on Mover | W A S D walk · Space jump · bump the table
Extra · Finished early? (optional)
Moon jump | jumpForce 8 · Rigidbody Mass 0.5 | Higher, floatier
```

## Part 1 · The player

| Player | Setting | Value |
| --- | --- | --- |
| **Transform** | Position | `0`, `1`, `5` |
| **Tag** | | **Player** |
| **Rigidbody** | Mass | 1 (leave it) |
|  | Constraints → Freeze Rotation | X ✓, Y ✓, Z ✓ |

1. Add a **GameObject → 3D Object → Capsule**, rename it `Player`, and set its Position. A 2 m pill stands on the floor. Give it a material.
2. At the top of the Inspector, open the **Tag** drop-down (it says **Untagged**) and choose **Player**.
3. Click **Add Component → Rigidbody**. Open **Constraints** and tick **Freeze Rotation X**, **Y** and **Z**, so it can't fall over.

> **What changed:** the Tag and the frozen rotation don't change anything you can see yet. Freeze Rotation shows in Part 3 (the capsule stays upright when it bumps the table). The Tag is used in Lesson 5 for the coins.

- [ ] **Player** is a capsule with a Rigidbody, Tag **Player**, and all three Freeze Rotation boxes ticked

## Part 2 · The script

1. Make a **MonoBehaviour Script** called `Player` in Assets → Scripts and open it in Visual Studio.
2. Make it match this box and save:

```csharp
using UnityEngine;
using UnityEngine.InputSystem;

public class Player : MonoBehaviour
{
    public float speed = 5f;
    public float jumpForce = 5f;

    Rigidbody rb;
    bool onGround;

    void Start()
    {
        rb = GetComponent<Rigidbody>();
    }

    void Update()
    {
        if (Keyboard.current.spaceKey.wasPressedThisFrame && onGround)
        {
            rb.AddForce(Vector3.up * jumpForce, ForceMode.Impulse);
            onGround = false;
        }
    }

    void FixedUpdate()
    {
        float x = 0;
        float z = 0;
        if (Keyboard.current.aKey.isPressed) x = -1;
        if (Keyboard.current.dKey.isPressed) x = 1;
        if (Keyboard.current.wKey.isPressed) z = 1;
        if (Keyboard.current.sKey.isPressed) z = -1;

        rb.linearVelocity = new Vector3(x * speed, rb.linearVelocity.y, z * speed);
    }

    void OnCollisionEnter(Collision collision)
    {
        onGround = true;
    }
}
```

| Part | What it does |
| --- | --- |
| `rb = GetComponent<Rigidbody>();` | Finds the player's Rigidbody once, at the start. |
| `wasPressedThisFrame && onGround` | Jumps once per Space press, and only when standing on something. `&&` means "and". |
| `AddForce(Vector3.up * jumpForce, ForceMode.Impulse)` | One upward push. |
| `rb.linearVelocity = new Vector3(x * speed, rb.linearVelocity.y, z * speed);` | Sets the walking speed, but keeps the up-down speed so gravity and jumps still work. |
| `OnCollisionEnter` | Landing on anything sets `onGround` back to true. |

> **Pick the right one:** `rb.linearVelocity`, not `rb.velocity`. Unity 6 renamed it; `velocity` gives a yellow "obsolete" warning.

- [ ] Player.cs matches the box and the Console shows no red errors

## Part 3 · Play

1. Click **Mover** and untick the box beside **Key Mover (Script)** in its Inspector, so the arrow keys don't move it too.
2. Drag **Player** (the script) onto the **Player** GameObject.
3. Press **Play** ![Play button: a white triangle](../../assets/unity/icon-play.png), click in the Game view, and walk with **W A S D**. Press **Space** to jump. Walk into the table: you bump it and stay upright. Stop and save.

- [ ] In Play mode, W A S D walk the capsule around and Space makes it jump
- [ ] It can't jump again in mid-air, and it stays upright when it bumps things

## Extra · Finished early?

Optional. A moon jump: set **Jump Force** to `8` and the Rigidbody's **Mass** to `0.5`.

## Troubleshooting

| Problem | Fix |
| --- | --- |
| The capsule tips over | Tick all three **Freeze Rotation** boxes under Rigidbody → Constraints. |
| Red "NullReferenceException" on `rb` | The GameObject has no Rigidbody. Add one. |
| Space does nothing | Click in the Game view; check `onGround` becomes true when you land (it needs a collision). |
| It falls through the floor | The Floor needs its Mesh Collider, and the Capsule needs its Capsule Collider. |
| Yellow warning about `velocity` | Use `linearVelocity` as in the box. |
