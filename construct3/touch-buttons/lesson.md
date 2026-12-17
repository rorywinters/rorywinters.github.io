---
title: Touch Buttons: Play It on Your Phone
program: Construct 3
foldintro: yes
demolink: ../demos/platformer/
blurb: Put left, right and jump buttons on the HUD layer, make them drive the player with Simulate control, and play your platformer on a phone. About one class period.
---
A phone has no arrow keys. In this lesson you put three buttons on the screen: ◀ and ▶ along the bottom left and ▲ on the bottom right. Holding a button makes the player run, and tapping ▲ makes it jump, using the Platform behaviour's **Simulate control** action. Then you play the game on your phone. These steps are for Construct 3 in the browser ([editor.construct.net](https://editor.construct.net/)).

@figure ../../piskel/lesson-06-touch-buttons/img/button-jump-big.png The jump button. The left and right buttons are the same picture flipped.

**Platformer series:** [0 Jump and Fall](../platformer/) · [1 Outside Assets](../platformer-outside-assets/) · [2 Face the Way You Run](../face-the-way-you-run/) · [3 Jump-thru](../jump-thru-moving-platforms/) · [5 Coins](../collect-coins/) · [6 Slime](../slime-enemy/) · [7 Lives](../three-lives/) · [8 Scrolling](../scrolling-level/) · [9 You Win](../flag-you-win/) · [10 Title and Game Over](../title-game-over/) · 11 Touch Buttons (this lesson) · [12 Sound](../sound-effects/) · [13 Best Score](../best-score/)

### About this lesson

- **Learning objective:** We are learning to control a player with on-screen buttons so the game can be played on a phone.
- **Prior knowledge:** [Construct 3 Lesson 10: Title Screen and Game Over](../title-game-over/) (Touch with Use mouse input, On tap object). From [Lesson 8](../scrolling-level/#part4): the **HUD** layer. From [Lesson 10.5: Play Your Game on a Phone](../play-on-phone/): the **device toolbar** and the **Web (HTML5)** export.
- **File you need:** your menus platformer from Lesson 10, and **button-left.png**, **button-right.png** and **button-jump.png** from [Piskel Lesson 6: Touch Buttons](../../piskel/lesson-06-touch-buttons/) (32 × 32 each).
- **Also:** a phone is helpful for Part 5, but not required.
- **Time:** about one class period.

### Success criteria

- I can open my saved menus platformer.
- I can put three button sprites on the HUD layer.
- I can make the left and right buttons run the player while held.
- I can make the jump button jump once per tap.
- I can test my game in a phone-shaped window, and play it on a phone from the class link.
- I can save my game as a new file and hand it in.

### Key vocabulary

| Word | Meaning |
| --- | --- |
| **Simulate control** | A Platform action that acts as if a key were pressed: Left, Right or Jump. |
| **Is touching object** | A Touch condition that is true the whole time a finger (or held mouse button) is on a sprite. |
| **On touched object** | A Touch trigger that runs once, at the moment a finger lands on a sprite. |
| **Multi-touch** | A phone screen feels several fingers at once, so you can hold ▶ and tap ▲ together. |

### Asset library

| Picture | File | What it is | From |
| --- | --- | --- | --- |
| ![Left button](../../piskel/lesson-06-touch-buttons/img/button-left.png) | [button-left.png](../../piskel/lesson-06-touch-buttons/img/button-left.png) | Left button, 32 × 32 | [Piskel Lesson 6: Touch Buttons](../../piskel/lesson-06-touch-buttons/) |
| ![Right button](../../piskel/lesson-06-touch-buttons/img/button-right.png) | [button-right.png](../../piskel/lesson-06-touch-buttons/img/button-right.png) | Right button, 32 × 32 | [Piskel Lesson 6: Touch Buttons](../../piskel/lesson-06-touch-buttons/) |
| ![Jump button](../../piskel/lesson-06-touch-buttons/img/button-jump.png) | [button-jump.png](../../piskel/lesson-06-touch-buttons/img/button-jump.png) | Jump button, 32 × 32 | [Piskel Lesson 6: Touch Buttons](../../piskel/lesson-06-touch-buttons/) |

### Colour key

| Colour | Meaning |
| --- | --- |
| Green | Safe to change. Only changes how it looks. |
| Amber | Changes how the game plays. Use the value given first, then try your own. |
| Red | Uses up a free-edition limit, or breaks the game if it's wrong. |

The **button positions** (Part 2) are amber. The buttons going on the **HUD** layer is red: there's no third layer in the free edition, and on Layer 0 they would scroll away. This lesson adds **3 events** (14 in all).

### Where things are

Same places as in [Lesson 10](../title-game-over/): **Layout** and **Event sheet** tabs along the top of the middle area, **Properties Bar** on the left, **Project Bar** top-right, **Layers Bar** bottom-right, **Preview** ![Preview button](../../assets/construct3/icon-preview.png) on the main toolbar. The **device toolbar** (F12, then Ctrl + Shift + M in the preview window) as in [Lesson 10.5](../play-on-phone/#part2).

![Where the panels are | Where the panels are in Construct 3: Properties Bar on the left, main toolbar and the Layout 1 and Event sheet 1 tabs along the top, the Layout in the middle, the Asset Browser along the bottom, the Project Bar top right and the Layers Bar bottom right](../../assets/construct3/shots/panel-locations.png)

```brief
Part 1 · Open your platformer
1 · Open | Menu → Project → Open | Your Lesson 10 menus game
Part 2 · Three buttons on the HUD
2 · Buttons | Layers Bar: click HUD · 3 Sprites, Load an image from a file | LeftButton 100, 620 · RightButton 260, 620 · JumpButton 1180, 620 | All 128 × 128 · Opacity 60
Part 3 · Run left and right
3 · Two events | Touch Is touching object LeftButton → Player Simulate control Left · Set mirrored Mirrored | Touch Is touching object RightButton → Simulate control Right · Not mirrored
Part 4 · Jump
4 · One event | Touch On touched object JumpButton | Player Simulate control Jump
Part 5 · Play it on a phone
5 · Phone | Title tab → Preview · F12 · Ctrl + Shift + M · sideways | Export Web (HTML5) zip → Classroom · teacher's link on the phone
Part 6 · Save as a new game
6 · Save as | Menu → Project → Save as | Download a copy → Google Classroom
Extra · Finished early? (optional)
Bigger jump | JumpButton Size 160 × 160 · Position 1160, 600
```

## Part 1 · Open your platformer

1. Go to [editor.construct.net](https://editor.construct.net/) (log in first if you used a cloud save).
2. **Menu** ![Menu button](../../assets/construct3/icon-menu-button.png) **→ Project → Open**, pick your menus game from Lesson 10.
3. Click the **Title** tab and **Preview** ![Preview button](../../assets/construct3/icon-preview.png): Play starts the level. Close the preview tab.

- [ ] Your menus platformer is open
- [ ] Preview from the Title tab works

## Part 2 · Three buttons on the HUD

| Object | Picture | Position X, Y | Size W × H | Opacity | Layer |
| --- | --- | --- | --- | --- | --- |
| LeftButton | button-left.png | 100, 620 | 128, 128 | 60 | HUD |
| RightButton | button-right.png | 260, 620 | 128, 128 | 60 | HUD |
| JumpButton | button-jump.png | 1180, 620 | 128, 128 | 60 | HUD |

Quick notes: the HUD has Parallax 0, so these numbers are spots on the screen: bottom-left for ◀ ▶ (thumb on the left), bottom-right for ▲ (thumb on the right).

1. Click the **Layout 1** ![Layout icon: a green window](../../assets/construct3/icon-layout.png) tab. In the **Layers Bar** (bottom-right panel), click **HUD**. It's highlighted, so new objects land on it.
2. Double-click the layout → **Sprite** ![Sprite object: a blue space invader](../../assets/construct3/icon-sprite.png) → Name **LeftButton** → **Insert** → click the layout. In the Animations Editor, click **Load an image from a file** (folder icon) and choose **button-left.png**. Close the editor. Type **Position 100, 620** and **Size 128, 128**. A ◀ button sits at the bottom left.
3. Double-click the layout → **Sprite** ![Sprite object: a blue space invader](../../assets/construct3/icon-sprite.png) → Name **RightButton** → **Insert** → click the layout → folder icon → **button-right.png**. Close the editor. Type **Position 260, 620** and **Size 128, 128**. A ▶ button sits beside it.
4. Double-click the layout → **Sprite** ![Sprite object: a blue space invader](../../assets/construct3/icon-sprite.png) → Name **JumpButton** → **Insert** → click the layout → folder icon → **button-jump.png**. Close the editor. Type **Position 1180, 620** and **Size 128, 128**. A ▲ button sits at the bottom right.
5. Click each button and check that **Layer** in the Properties Bar reads **HUD**. While it's selected, find **Opacity** and type **60**. The button turns partly see-through.
6. **Preview** ![Preview button](../../assets/construct3/icon-preview.png) from the Title tab and play. The three buttons stay at the bottom of the screen while the level scrolls. They cover part of the first ground, which is expected on a phone game; being see-through, they don't hide it. They don't do anything yet.

> **Pick the right one:** make **new** sprites named LeftButton, RightButton and JumpButton. Don't drag **PlayButton** from Object types for ▶: the Play button's tap event is on other sheets, and the game needs to tell the three buttons apart.

- [ ] Object types lists LeftButton, RightButton and JumpButton
- [ ] All three are on the **HUD** layer
- [ ] In Preview the buttons stay at the bottom while the level scrolls

## Part 3 · Run left and right

The keyboard events from [Lesson 2](../face-the-way-you-run/) turn the player when an arrow key is down. These two do the same for the buttons, and also make the player run.

| Event sheet 1 | Condition | Actions |
| --- | --- | --- |
| New | Touch → **Is touching object** → LeftButton | Player → **Simulate control** → Left |
| | | Player → **Set mirrored** → Mirrored |
| New | Touch → **Is touching object** → RightButton | Player → **Simulate control** → Right |
| | | Player → **Set mirrored** → Not mirrored |

1. Click the **Event sheet 1** ![Event sheet icon](../../assets/construct3/icon-event-sheet.png) tab. **Add event** → **Touch** ![Touch object: a pointing finger](../../assets/construct3/icon-touch.png) → **Is touching object** → pick **LeftButton** → **Done**.
2. **Add action** → **Player** → **Simulate control** (in the **Platform** ![Platform behaviour icon: an orange running figure](../../assets/construct3/icon-platform-behavior.png) group). Pick **Left** in **Control** and click **Done**.
3. **Add action** → **Player** → **Set mirrored** (Appearance group) → State **Mirrored** → **Done**.
4. **Add event** → **Touch** ![Touch object: a pointing finger](../../assets/construct3/icon-touch.png) → **Is touching object** → pick **RightButton** → **Done**.
5. **Add action** → **Player** → **Simulate control** → **Right** → **Done**.
6. **Add action** → **Player** → **Set mirrored** → State **Not mirrored** → **Done**.
7. Click the **Title** tab and **Preview** ![Preview button](../../assets/construct3/icon-preview.png). Click Play, then **hold** the mouse button down on ▶. The player runs right and faces right. Let go: it slows to a stop. Hold ◀: it runs left and faces left.

- [ ] Event sheet 1 has the two **Is touching object** events
- [ ] In Preview, holding ◀ or ▶ runs the player that way and turns it

## Part 4 · Jump

A jump should happen once per tap, so this event uses the trigger **On touched object**.

| Event sheet 1 | Condition | Action |
| --- | --- | --- |
| New | Touch → **On touched object** → JumpButton ![Trigger: green arrow](../../assets/construct3/icon-trigger.png) | Player → **Simulate control** → Jump |

1. **Add event** → **Touch** ![Touch object: a pointing finger](../../assets/construct3/icon-touch.png) → **On touched object** (green trigger arrow) → pick **JumpButton** → **Done**.
2. **Add action** → **Player** → **Simulate control** → **Jump** → **Done**.
3. **Preview** ![Preview button](../../assets/construct3/icon-preview.png) from the Title tab. Click ▲: the player jumps once. With the mouse you can only press one button at a time; on a phone you can hold ▶ and tap ▲ together.

> **Pick the right one:** use **On touched object** for ▲, not Is touching object. Is touching would keep jumping every time the player lands while you hold the button.

- [ ] Event sheet 1 has **On touched JumpButton → Simulate control Jump**
- [ ] In Preview, clicking ▲ jumps once

## Part 5 · Play it on a phone

First a quick test on the laptop, then the real phone, both the free way from [Lesson 10.5: Play Your Game on a Phone](../play-on-phone/).

1. Click the **Title** tab and **Preview** ![Preview button](../../assets/construct3/icon-preview.png). In the preview window, click the game, press **F12**, then **Ctrl + Shift + M**. Pick a phone in **Dimensions**, click **Rotate** so it's sideways, and press **F5**, as in [Lesson 10.5, Part 2](../play-on-phone/#part2).
2. Click **Play** with the grey circle, then hold ▶: the player runs right. Click ▲: it jumps. The grey circle is one finger, so try one button at a time. Close the preview window.
3. For the real phone, export the game as in [Lesson 10.5, Part 3](../play-on-phone/#part3): **Menu** ![Menu button](../../assets/construct3/icon-menu-button.png) **→ Project → Export → Web (HTML5) → Next → Next → Download**. Upload the zip, unopened, to the **Phone test** assignment in [Google Classroom](https://classroom.google.com/).
4. When your teacher posts the class link, open it on your phone ([Lesson 10.5, Part 4](../play-on-phone/#part4)). Turn the phone sideways, tap **Play**, then hold ▶ with your left thumb and tap ▲ with your right thumb to run and jump.

> **No phone?** The device toolbar test (steps 1 and 2) shows every event works. Only two-thumb play needs a real touch screen.

- [ ] In the phone-shaped preview, holding ▶ runs and clicking ▲ jumps
- [ ] The Web (HTML5) zip is uploaded to the Phone test assignment
- [ ] (When the class link is up) On a phone, you can run, jump, collect coins and reach the flag with your thumbs

## Part 6 · Save as a new game

1. **Menu** ![Menu button](../../assets/construct3/icon-menu-button.png) **→ Project → Save as**, new name (for example `Platformer touch yourname`): **Cloud save** if logged in, **Download a copy** as a guest.
2. **To hand in:** **Menu** ![Menu button](../../assets/construct3/icon-menu-button.png) **→ Project → Save as → Download a copy**, upload the .c3p to [Google Classroom](https://classroom.google.com/).

- [ ] The game is saved with a new name
- [ ] The .c3p file is uploaded to Google Classroom

## Extra · Finished early?

Optional. A bigger jump button for your right thumb.

1. Click **JumpButton** on the layout. Type **Size 160, 160** and **Position 1160, 600**.
2. Preview with the device toolbar again ([Lesson 10.5, Part 2](../play-on-phone/#part2)). The ▲ button is bigger and easier to hit.

## Troubleshooting

| Problem | Fix |
| --- | --- |
| The buttons scroll away | They're on Layer 0. Right-click each → **Move to layer → HUD** (Part 2). |
| Holding a button does nothing | The condition is **On touched object** instead of Is touching object, or Touch's **Use mouse input** is off (Lesson 10, 3A). |
| The player only steps once | Same: use **Is touching object** for ◀ and ▶ (Part 3). |
| The player keeps jumping while ▲ is held | ▲ uses Is touching object. Use **On touched object** (Part 4). |
| The player runs but doesn't turn | Set mirrored is missing from that event (Part 3). |
| The pointer isn't a grey circle | Pick a phone in **Dimensions** and press **F5** ([Lesson 10.5, step 2B](../play-on-phone/#part2)). |
| The class link shows an old version of the game | Export again and hand in the new zip; your teacher replaces the old one. |
