---
title: Tap to Move
program: Construct 3
foldintro: yes
demolink: ../demos/maze/
blurb: Make the maze playable on a phone. Swap the rover's arrow-key movement for Pathfinding, so you tap a spot and it drives there by itself, then play it on a phone. About one class period.
---
Arrow keys don't work on a phone, and on-screen buttons fill a small screen. In a maze, there's a neater way: **tap where you want to go** and the rover finds its own route, the same way the ghost does. You take the 8 Direction behaviour off the rover, give it **Pathfinding** ![Pathfinding behaviour: a winding path to an X](../../assets/construct3/icon-pathfinding.png), and add one event for the tap. These steps are for Construct 3 in the browser ([editor.construct.net](https://editor.construct.net/)).

**Maze series:** [14 Tile Maze](../tilemap-maze/) · [15 Ghost](../pathfinding-ghost/) · 16 Tap to Move (this lesson)

### About this lesson

- **Learning objective:** We are learning to control a character by tapping where it should go.
- **Prior knowledge:** [Construct 3 Lesson 15: A Ghost That Finds You](../pathfinding-ghost/) (Pathfinding: Find path, On path found, Move along path). From [Lesson 10](../title-game-over/#part3): **Touch** ![Touch object: a pointing finger](../../assets/construct3/icon-touch.png) with **Use mouse input**. From [Lesson 10.5](../play-on-phone/): the **device toolbar** and the **Web (HTML5)** export.
- **File you need:** your ghost maze from Lesson 15. No new pictures.
- **Time:** about one class period.

### Success criteria

- I can open my saved ghost maze.
- I can remove 8 Direction from the rover and give it Pathfinding.
- I can add Touch and make a tap send the rover to that spot.
- I can test the maze in a phone-shaped window, and play it on a phone from the class link.
- I can save my game as a new file and hand it in.

### Key vocabulary

| Word | Meaning |
| --- | --- |
| **On any touch start** ![Trigger: green arrow](../../assets/construct3/icon-trigger.png) | A Touch trigger that runs the moment a finger touches anywhere on the screen. |
| **Touch.X / Touch.Y** | Where on the layout the finger touched. |
| **Tap to move** | A way to play where you touch a spot and the character goes there by itself. |

### Colour key

| Colour | Meaning |
| --- | --- |
| Green | Safe to change. Only changes how it looks. |
| Amber | Changes how the game plays. Use the value given first, then try your own. |
| Red | Uses part of the free-edition event limit, or breaks the game if it's wrong. |

The rover's **Max speed** (Part 2) is amber. **Removing 8 Direction** (Part 2) is red: two movement behaviours on one object fight each other. This lesson adds **2 events** (6 in all).

### Where things are

Same places as in [Lesson 15](../pathfinding-ghost/): **Layout 1** ![Layout icon: a green window](../../assets/construct3/icon-layout.png) and **Event sheet 1** ![Event sheet icon](../../assets/construct3/icon-event-sheet.png) tabs along the top of the middle area, **Properties Bar** on the left, **Project Bar** top-right, **Behaviors** link in the Properties Bar, **Preview** ![Preview button](../../assets/construct3/icon-preview.png) on the main toolbar, the **device toolbar** (F12, then Ctrl + Shift + M in the preview window) as in [Lesson 10.5](../play-on-phone/#part2).

![Where the panels are | Where the panels are in Construct 3: Properties Bar on the left, main toolbar and the Layout 1 and Event sheet 1 tabs along the top, the Layout in the middle, the Asset Browser along the bottom, the Project Bar top right and the Layers Bar bottom right](../../assets/construct3/shots/panel-locations.png)

```brief
Part 1 · Open your maze
1 · Open | Menu → Project → Open | Your Lesson 15 ghost maze
Part 2 · Swap the rover's movement
2A · Remove | Rover behaviors: right-click 8 Direction → Delete
2B · Add | Rover → Add Pathfinding | Max speed 100 · Cell size 16 · Rotate object Yes · Obstacles Solids
Part 3 · Tap to move
3A · Touch | Insert Touch | Use mouse input: On
3B · Two events | Touch On any touch start → Rover Find path to Touch.X, Touch.Y | Rover On path found → Rover Move along path
Part 4 · Play it on a phone
4 · Phone | Preview · F12 · Ctrl + Shift + M · sideways · tap to drive | Export Web (HTML5) zip → Classroom · teacher's link on the phone
Part 5 · Save as a new game
5 · Save as | Menu → Project → Save as | Download a copy → Google Classroom
Extra · Finished early? (optional)
Turn faster | Rover Pathfinding Rotate speed 720
```

## Part 1 · Open your maze

1. Go to [editor.construct.net](https://editor.construct.net/) (log in first if you used a cloud save).
2. **Menu** ![Menu button](../../assets/construct3/icon-menu-button.png) **→ Project → Open**, pick your ghost maze from Lesson 15.
3. **Preview** ![Preview button](../../assets/construct3/icon-preview.png): the ghost chases the rover. Close the preview tab.

- [ ] Your ghost maze is open
- [ ] Preview works

## Part 2 · Swap the rover's movement

### 2A · Remove 8 Direction

1. Click the **rover**. Click the blue **Behaviors** link. The window reads **Rover behaviors** and lists **8 Direction** ![8 Direction icon](../../assets/construct3/icon-8-direction.png).
2. Right-click **8 Direction** ![8 Direction icon](../../assets/construct3/icon-8-direction.png) and choose **Delete**, the same way you removed Solid from the log in [Lesson 3, step 2A](../jump-thru-moving-platforms/#part2). The list is empty.

### 2B · Add Pathfinding

| Rover → Pathfinding | Value |
| --- | --- |
| Max speed | 100 |
| Cell size | 16 |
| Rotate object | Yes |
| Obstacles | Solids |

Quick notes: the same settings as the ghost, except the rover is faster and **does** turn, so its headlight leads.

1. Still in **Rover behaviors**, click **Add new behavior** → **Pathfinding** ![Pathfinding behaviour: a winding path to an X](../../assets/construct3/icon-pathfinding.png) → **Add**. Close the window.
2. Under **Pathfinding** ![Pathfinding behaviour: a winding path to an X](../../assets/construct3/icon-pathfinding.png) in the Properties Bar, type **100** in **Max speed** and **16** in **Cell size**, set **Rotate object** to **Yes**, and check **Obstacles** reads **Solids**.
3. **Preview** ![Preview button](../../assets/construct3/icon-preview.png). The arrow keys no longer move the rover. That's expected: Part 3 adds the tap.

- [ ] Rover behaviors lists **Pathfinding** ![Pathfinding behaviour: a winding path to an X](../../assets/construct3/icon-pathfinding.png) and not 8 Direction
- [ ] The arrow keys don't move the rover any more

## Part 3 · Tap to move

### 3A · The Touch object

1. Double-click an empty floor spot → **Touch** ![Touch object: a pointing finger](../../assets/construct3/icon-touch.png) → **Insert**. **Touch** ![Touch object: a pointing finger](../../assets/construct3/icon-touch.png) shows under Object types.
2. Click **Touch** ![Touch object: a pointing finger](../../assets/construct3/icon-touch.png) under Object types and turn **Use mouse input** on, as in [Lesson 10, step 3A](../title-game-over/#part3).

### 3B · The two events

| Condition | Action |
| --- | --- |
| Touch → **On any touch start** ![Trigger: green arrow](../../assets/construct3/icon-trigger.png) | Rover → **Find path** → X `Touch.X`, Y `Touch.Y` |
| Rover → **On path found** ![Trigger: green arrow](../../assets/construct3/icon-trigger.png) | Rover → **Move along path** |

1. Click the **Event sheet 1** ![Event sheet icon](../../assets/construct3/icon-event-sheet.png) tab. **Add event** → **Touch** ![Touch object: a pointing finger](../../assets/construct3/icon-touch.png) → **On any touch start** ![Trigger: green arrow](../../assets/construct3/icon-trigger.png).
2. **Add action** → **Rover** → **Find path**. X: `Touch.X`. Y: `Touch.Y`. **Done**.
3. **Add event** → **Rover** → **On path found** ![Trigger: green arrow](../../assets/construct3/icon-trigger.png). **Add action** → **Rover** → **Move along path**.
4. **Preview** ![Preview button](../../assets/construct3/icon-preview.png). Click a spot on the floor. The rover turns and drives there, going round the walls. Click near the coin to win; keep clicking to stay away from the ghost.

> **Pick the right one:** use **Rover → On path found** for this event, not the ghost's. Each object has its own On path found.

- [ ] Touch is under Object types with **Use mouse input** on
- [ ] Event sheet 1 has **On any touch start → Rover Find path** and **Rover On path found → Move along path**
- [ ] In Preview, clicking the floor makes the rover drive there round the walls

## Part 4 · Play it on a phone

The free way from [Lesson 10.5: Play Your Game on a Phone](../play-on-phone/): a quick test on the laptop, then the real phone.

1. **Preview** ![Preview button](../../assets/construct3/icon-preview.png). In the preview window, click the game, press **F12**, then **Ctrl + Shift + M**. Pick a phone in **Dimensions**, click **Rotate** so it's sideways, and press **F5**, as in [Lesson 10.5, Part 2](../play-on-phone/#part2). The maze fills the phone-shaped box.
2. Click a floor spot with the grey circle: the rover drives there. Reach the coin before the ghost catches you. Close the preview window.
3. For the real phone, export as in [Lesson 10.5, Part 3](../play-on-phone/#part3): **Menu** ![Menu button](../../assets/construct3/icon-menu-button.png) **→ Project → Export → Web (HTML5) → Next → Next → Download**. Upload the zip, unopened, to the **Phone test** assignment in [Google Classroom](https://classroom.google.com/).
4. When your teacher posts the class link, open it on your phone, turn it sideways and tap to drive ([Lesson 10.5, Part 4](../play-on-phone/#part4)).

- [ ] In the phone-shaped preview, clicking the floor drives the rover
- [ ] The Web (HTML5) zip is uploaded to the Phone test assignment
- [ ] (When the class link is up) On a phone, tapping drives the rover

## Part 5 · Save as a new game

1. **Menu** ![Menu button](../../assets/construct3/icon-menu-button.png) **→ Project → Save as**, new name (for example `Maze tap yourname`): **Cloud save** if logged in, **Download a copy** as a guest.
2. **To hand in:** **Menu** ![Menu button](../../assets/construct3/icon-menu-button.png) **→ Project → Save as → Download a copy**, upload the .c3p to [Google Classroom](https://classroom.google.com/).

- [ ] The game is saved with a new name
- [ ] The .c3p file is uploaded to Google Classroom

## Extra · Finished early?

Optional. Make the rover turn faster at corners.

1. Click the rover. Under **Pathfinding** ![Pathfinding behaviour: a winding path to an X](../../assets/construct3/icon-pathfinding.png), look at **Rotate speed** (degrees per second), then type **720**.
2. Preview. The rover swings round corners faster.

## Troubleshooting

| Problem | Fix |
| --- | --- |
| Clicking does nothing | **Use mouse input** is off (3A), or the On path found event belongs to the ghost (3B). |
| The rover jitters or slides | 8 Direction is still on the rover. Delete it (2A). |
| Tapping a wall does nothing | There's no path into a wall. Tap the floor. |
| The rover drives backwards | Rotate object is Yes, so check rover.png's headlight is on the right (Lesson 14). |
| The rover won't fit down a corridor | Rover's **Cell size** isn't 16 (2B). |
| The phone shows the game tiny | Turn the phone sideways; the game scales to fill the screen. |
| The pointer isn't a grey circle | Pick a phone in **Dimensions** and press **F5** ([Lesson 10.5, step 2B](../play-on-phone/#part2)). |
