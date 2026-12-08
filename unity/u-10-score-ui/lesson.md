---
title: Unity C# 6: Score on Screen
program: Unity
foldintro: yes
blurb: Add a TextMeshPro score text on a Canvas, write a ScoreKeeper with an AddPoint method, have each coin call it, and show "You win!" when all five are collected. About 30 minutes.
---
You put a **Coins: 0** counter on the screen. Each coin adds 1, and when all five are collected it says **You win!** These steps are for Unity 6 (6000.0.30f1) with Visual Studio.

**C# series:** [Move a cube](../lesson-00-move-cube/) · [1 A spinner script](../u-05-spinner/) · [2 Move with the keys](../u-06-keyboard/) · [3 A player that jumps](../u-07-player-jump/) · [4 Follow camera](../u-08-follow-camera/) · [5 Collect the coins](../u-09-coins/) · 6 Score on screen (this lesson)

### About this lesson

- **Learning objective:** We are learning to show a score on screen and have one script call a method on another.
- **Prior knowledge:** [Unity C# 5: Collect the Coins](../u-09-coins/) (Coin prefab, OnTriggerEnter)
- **File you need:** your MyFirstUnity project
- **Time:** about 30 minutes

### Success criteria

- I can add a TextMeshPro text to the screen and place it at the top-left.
- I can write a ScoreKeeper with a public AddPoint method that updates the text.
- I can make each coin call AddPoint, and see You win! after the last one.

### Key vocabulary

| Word | Meaning |
| --- | --- |
| **Canvas** | The flat layer on top of the game that holds on-screen text and buttons (the UI). |
| **TextMeshPro** | Unity's sharp, clear on-screen text. |
| **Anchor** | Which corner or edge of the screen a UI item sticks to. |
| **Method** | A function that belongs to a script, like `AddPoint()`. |
| **FindFirstObjectByType** | Finds the first script of a type in the scene, so another script can call it. |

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
| **GameObject → UI → Text - TextMeshPro** | Menu bar |
| **Rect Transform** and its **anchor** square | Top of the Inspector for UI items |
| **2D** button (to see the Canvas flat) | Scene view toolbar, top |
| Project window, Visual Studio, Console, Play | Same places as in [C# 1](../u-05-spinner/) |

```brief
Part 1 · The score text
1 · Text | GameObject → UI → Text - TextMeshPro · Import TMP Essentials | Rename ScoreText · Coins: 0 · Font Size 48 · anchor top-left · Pos X 200 · Pos Y −50
Part 2 · ScoreKeeper
2 · Script | public TMP_Text scoreText · int score | AddPoint(): score++ · text · if score == 5 → You win!
Part 3 · Coins call it
3 · Coin.cs | FindFirstObjectByType<ScoreKeeper>().AddPoint() | Play · Coins: 1 … You win!
Extra · Finished early? (optional)
Win colour | scoreText.color = Color.yellow | And a bigger font
```

## Part 1 · The score text

| ScoreText | Setting | Value |
| --- | --- | --- |
| **Rect Transform** | Anchor preset | **top-left** |
|  | Pos X / Pos Y | `200` / `-50` |
|  | Width / Height | `400` / `80` |
| **TextMeshPro - Text (UI)** | Text Input | `Coins: 0` |
|  | Font Size | `48` |

1. Choose **GameObject → UI → Text - TextMeshPro**. The first time, a **TMP Importer** window opens: click **Import TMP Essentials**, then close it. A **Canvas** with **Text (TMP)** under it appears in the Hierarchy, plus an **EventSystem**.
2. Rename **Text (TMP)** to `ScoreText`.
3. In its Inspector, click the **anchor** square at the top-left of the Rect Transform and pick the **top-left** one. Set the Pos X, Pos Y, Width and Height from the table.
4. In **Text Input**, type `Coins: 0`. Set **Font Size** to `48`.
5. Press **Play** ![Play button: a white triangle](../../assets/unity/icon-play.png). **Coins: 0** shows at the top-left of the Game view. Stop.

> **Pick the right one:** **Text - TextMeshPro**, not **Legacy → Text**.

- [ ] In Play mode, **Coins: 0** shows at the top-left of the screen

## Part 2 · ScoreKeeper

1. Make a **MonoBehaviour Script** called `ScoreKeeper` and make it match this box:

```csharp
using UnityEngine;
using TMPro;

public class ScoreKeeper : MonoBehaviour
{
    public TMP_Text scoreText;
    int score = 0;

    public void AddPoint()
    {
        score++;
        scoreText.text = "Coins: " + score;

        if (score == 5)
        {
            scoreText.text = "You win!";
        }
    }
}
```

2. Save. Drag **ScoreKeeper** onto the **Canvas**. In its Inspector, drag **ScoreText** from the Hierarchy into the **Score Text** slot.

| Line | What it does |
| --- | --- |
| `using TMPro;` | Lets the script use TextMeshPro text. |
| `public TMP_Text scoreText;` | A slot for the on-screen text. |
| `public void AddPoint()` | A method other scripts can call. It's public so coins can use it. |
| `score++;` | Adds 1. |
| `if (score == 5)` | When all five coins are collected, show You win!. |

- [ ] The Canvas has **Score Keeper (Script)** with **Score Text** filled in

## Part 3 · Coins call it

1. Open **Coin.cs** and add one line before `Destroy`, so it matches this box. Save.

```csharp
using UnityEngine;

public class Coin : MonoBehaviour
{
    void OnTriggerEnter(Collider other)
    {
        if (other.CompareTag("Player"))
        {
            FindFirstObjectByType<ScoreKeeper>().AddPoint();
            Destroy(gameObject);
        }
    }
}
```

2. Press **Play** ![Play button: a white triangle](../../assets/unity/icon-play.png) and collect the coins. The counter goes **Coins: 1**, **2**, **3**, **4**, then **You win!** Stop and save.

- [ ] The counter goes up by 1 for each coin
- [ ] After the fifth coin, the screen says **You win!**

## Extra · Finished early?

Optional. Under the You win! line, add `scoreText.color = Color.yellow;` and `scoreText.fontSize = 72;`.

## Troubleshooting

| Problem | Fix |
| --- | --- |
| Red "The type or namespace TMP_Text could not be found" | Add `using TMPro;` at the top. |
| Red "UnassignedReferenceException: scoreText" | Drag **ScoreText** into the Score Keeper's **Score Text** slot. |
| Red "NullReferenceException" in Coin.cs | ScoreKeeper isn't in the scene. Put it on the Canvas. |
| The text is off the screen | Use the **top-left** anchor, Pos X `200`, Pos Y `-50` (negative is down from the top). |
| Never says You win! | The number in `if (score == 5)` must match how many coins you placed. |
