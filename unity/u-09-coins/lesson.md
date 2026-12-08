---
title: Unity C# 5: Collect the Coins
program: Unity
foldintro: yes
blurb: Make a spinning gold coin with a trigger collider, write a Coin script whose OnTriggerEnter checks for the Player tag and destroys the coin, then make it a prefab and place several. About 30 minutes.
---
You make gold coins that spin, and disappear when the player walks through them. These steps are for Unity 6 (6000.0.30f1) with Visual Studio.

**C# series:** [Move a cube](../lesson-00-move-cube/) · [1 A spinner script](../u-05-spinner/) · [2 Move with the keys](../u-06-keyboard/) · [3 A player that jumps](../u-07-player-jump/) · [4 Follow camera](../u-08-follow-camera/) · 5 Collect the coins (this lesson) · [6 Score on screen](../u-10-score-ui/)

### About this lesson

- **Learning objective:** We are learning to use triggers and tags so code runs when the player touches something.
- **Prior knowledge:** [Unity C# 4: A Follow Camera](../u-08-follow-camera/) (the Player with its Player tag). You also reuse the [Spinner](../u-05-spinner/) script and [prefabs](../u-04-physics-prefabs/).
- **File you need:** your MyFirstUnity project
- **Time:** about 30 minutes

### Success criteria

- I can make a coin with a collider set to Is Trigger.
- I can write OnTriggerEnter that checks the Player tag and destroys the coin.
- I can make a coin prefab and collect several coins in Play mode.

### Key vocabulary

| Word | Meaning |
| --- | --- |
| **Trigger** | A collider with **Is Trigger** ticked. Things pass through it, but Unity tells your script when they do. |
| **OnTriggerEnter** | Unity runs this when something enters a trigger. |
| **CompareTag** | Checks a GameObject's Tag, like **Player**. |
| **Destroy(gameObject)** | Removes this GameObject from the game. |
| **Debug.Log** | Writes a message in the Console. |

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
| **Is Trigger** | In the collider's section of the Inspector (here, **Capsule Collider**) |
| Project window, Visual Studio, Inspector, Console, Play | Same places as in [C# 1](../u-05-spinner/) |

```brief
Part 1 · The coin
1 · Coin | Cylinder Coin · Position 2 · 1 · 6 · Rotation 90 · 0 · 0 · Scale 0.8 · 0.05 · 0.8 | Material Gold #FFC400 · Metallic 1 · Capsule Collider: Is Trigger ✓
Part 2 · The Coin script
2 · Coin.cs | OnTriggerEnter: CompareTag("Player") | Debug.Log · Destroy(gameObject) · + Spinner speed 180
Part 3 · Prefab and play
3 · Coins | Drag Coin into Assets · 5 copies | Play · walk through each
Extra · Finished early? (optional)
Coin trail | 10 coins in an arc | One on the table
```

## Part 1 · The coin

| Coin → Transform | X | Y | Z |
| --- | --- | --- | --- |
| **Position** | `2` | `1` | `6` |
| **Rotation** | `90` | 0 | 0 |
| **Scale** | `0.8` | `0.05` | `0.8` |

| Gold material | Value |
| --- | --- |
| **Base Map** | **#FFC400** |
| **Metallic** / **Smoothness** | `1` / `0.7` |

1. Add a **GameObject → 3D Object → Cylinder** and rename it `Coin`. Type the Transform values. A thin disc stands on its edge.
2. Make a material called `Gold` with the values above and drag it onto the coin.
3. In its Inspector, find **Capsule Collider** and tick **Is Trigger**.

> **What changed:** **Is Trigger** looks the same in the Scene view. You'll see it in Part 3, when the player walks through the coin instead of bumping into it.

- [ ] A shiny gold coin standing on its edge, with **Is Trigger** ticked

## Part 2 · The Coin script

1. Make a **MonoBehaviour Script** called `Coin`, open it in Visual Studio, and make it match this box:

```csharp
using UnityEngine;

public class Coin : MonoBehaviour
{
    void OnTriggerEnter(Collider other)
    {
        if (other.CompareTag("Player"))
        {
            Debug.Log("Coin collected!");
            Destroy(gameObject);
        }
    }
}
```

2. Save. Drag **Coin** (the script) onto the **Coin** GameObject.
3. Drag **Spinner** onto it too, and set its **Speed** to `180`. Because Spinner uses `Space.World`, the coin spins like a game coin.

| Line | What it does |
| --- | --- |
| `void OnTriggerEnter(Collider other)` | Runs when something enters the coin's trigger. `other` is the thing that entered. |
| `if (other.CompareTag("Player"))` | Only the Player collects it. |
| `Destroy(gameObject);` | Removes this coin. |

- [ ] The coin has **Coin (Script)** and **Spinner (Script)**, Speed 180

## Part 3 · Prefab and play

1. Drag **Coin** from the Hierarchy into **Assets** to make a prefab.
2. Drag four more coins in from the prefab, spread around the floor at **Position Y** `1`.
3. Press **Play** ![Play button: a white triangle](../../assets/unity/icon-play.png). Walk through each coin. It vanishes and **Coin collected!** shows in the **Console** ![Console tab](../../assets/unity/icon-tab-console.png). Stop and save.

- [ ] Five spinning coins in the scene
- [ ] Walking through a coin removes it and prints **Coin collected!**

## Extra · Finished early?

Optional. Put 10 coins in an arc the player has to jump along, and one on top of the table.

## Troubleshooting

| Problem | Fix |
| --- | --- |
| The player bumps into the coin | Tick **Is Trigger** on the coin's Capsule Collider. |
| Walking through does nothing | The Player GameObject's Tag must be **Player**, and it needs its Rigidbody. |
| The coin spins like a wheel | Spinner must use `Space.World`, as in [C# 1](../u-05-spinner/). |
| Nothing shows in the Console | Click the **Console** ![Console tab](../../assets/unity/icon-tab-console.png) tab, and check **Collapse**/filters aren't hiding messages. |
| A coin vanishes the moment Play starts | Only the Player collects coins; check the `CompareTag("Player")` line. |
