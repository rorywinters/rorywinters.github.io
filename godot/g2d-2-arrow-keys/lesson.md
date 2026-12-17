---
title: Godot 2D 2: Move with the Arrow Keys
program: Godot
foldintro: yes
status: approved
blurb: Your first GDScript. Attach a script to the logo and make it move around the screen with the arrow keys, using _process, Input.get_vector and a speed variable. About 25 minutes.
---
You write your first **GDScript**, Godot's own coding language. Your logo from Lesson 1 slides around the screen with the arrow keys. These steps are for Godot 4.6.

**Godot 2D series:** [1 Your first scene](../g2d-1-first-scene/) · 2 Move with the arrow keys (this lesson) · [3 Run and jump](../g2d-3-run-and-jump/) · [4 Collect the coins](../g2d-4-coins/) · [5 Keep score](../g2d-5-score/)

### About this lesson

- **Learning objective:** We are learning to write a script that reads the keyboard and moves a node every frame.
- **Prior knowledge:** [Godot 2D 1: Your First Scene](../g2d-1-first-scene/) (the MyFirst2D project, main.tscn with a Sprite2D, Position, running the project)
- **File you need:** your MyFirst2D project
- **Time:** about 25 minutes

### Success criteria

- I can attach a new script to a node.
- I can type a script that moves the node with the arrow keys.
- I can change the speed variable and see the difference when I run the game.

### Key vocabulary

| Word | Meaning |
| --- | --- |
| **Script** | A file of code that gives a node its behaviour. Godot scripts end in `.gd`. |
| **GDScript** | Godot's own coding language. It looks a lot like Python. |
| **Function** | A named block of code, starting with `func`. |
| **_process(delta)** | A function Godot runs every frame. **delta** is the time since the last frame, in seconds. |
| **Variable** | A named value, like `speed`, made with `var`. |
| **Indent** | The space at the start of a line (one **Tab**). It shows which lines belong inside a function. |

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
| **Attach Script** button (a scroll with a green +) | Top of the **Scene** dock, top-left |
| **Script** ![Script button: a scroll and the word Script](../../assets/godot/icon-main-script.png) main screen (the script editor) | **Script** ![Script button: a scroll and the word Script](../../assets/godot/icon-main-script.png) button, top middle |
| **Errors** | Bottom of the script editor, in red, with the line number |
| **Scene**, **FileSystem**, **Inspector**, **Run** buttons | Same places as in [Lesson 1](../g2d-1-first-scene/) |

```brief
Part 1 · Attach a script
1 · Script | Click Sprite2D · Attach Script | GDScript · Template Object: Empty · Create
Part 2 · Type the code
2 · Code | var speed = 300 · func _process(delta) | Input.get_vector ui_left · ui_right · ui_up · ui_down
Part 3 · Run and change it
3 · Run | F5 · arrow keys | speed 600 · then 150
Extra · Finished early? (optional)
Spin | rotation += 2 * delta | Turns while it moves
```

## Part 1 · Attach a script

| Attach Node Script | Value |
| --- | --- |
| **Language** | GDScript |
| **Inherits** | Sprite2D (filled in for you) |
| **Template** | **Object: Empty** |
| **Path** | res://sprite_2d.gd (filled in for you) |

1. Open your **MyFirst2D** project. In the **Scene** dock, click **Sprite2D** ![Sprite2D icon: a blue smiling face](../../assets/godot/icon-node-sprite-2d.png).
2. Right-click **Sprite2D** ![Sprite2D icon: a blue smiling face](../../assets/godot/icon-node-sprite-2d.png) and choose **Attach Script** ![Attach Script... in the right-click menu](../../assets/godot/menu-item-attach-script.png). Or click the **Attach Script** button ![Attach Script button: a scroll with a green plus](../../assets/godot/icon-attach-script.png) at the top of the Scene dock. The **Attach Node Script** window opens.

@figure ../../assets/godot/node-right-click-menu.png Right-click menu | Right-clicking a node in the Scene dock opens this menu. Attach Script is in the middle; Rename and Duplicate are here too.
@figure ../../assets/godot/attach-node-script.png The Attach Node Script window. Template starts as Node: Default. Click it and choose Object: Empty, so the script starts with only one line. Leave Built-in Script unticked.

3. Set **Template** to **Object: Empty** ![Template set to Object: Empty](../../assets/godot/template-object-empty.png), and leave the rest. Click **Create**.
4. The **Script** ![Script button: a scroll and the word Script](../../assets/godot/icon-main-script.png) screen opens with one line: `extends Sprite2D`. A scroll icon now shows beside Sprite2D in the Scene dock.

- [ ] Sprite2D has a scroll icon beside it in the Scene dock
@figure ../../assets/godot/script-editor-extends.png Script editor | The script editor after Create: Sprite2D has a scroll icon in the Scene dock, and the script shows one line, extends Sprite2D.

- [ ] The script editor shows `extends Sprite2D`

## Part 2 · Type the code

Type this under the first line, or click **Copy** at the top right of the box and paste it over everything in the script (Ctrl+V). The Copy button keeps Godot's Tab indents, so the code works when pasted.

```gdscript
extends Sprite2D

var speed = 300

func _process(delta):
	var direction = Input.get_vector("ui_left", "ui_right", "ui_up", "ui_down")
	position += direction * speed * delta
```

| Line | What it does |
| --- | --- |
| `var speed = 300` | Makes a variable called **speed**: 300 pixels per second. |
| `func _process(delta):` | Godot runs the lines under it every frame. |
| `var direction = Input.get_vector(...)` | Reads the four arrow keys and gives a direction, like "right and up". |
| `position += direction * speed * delta` | Moves the logo a little bit in that direction, every frame. |

1. Click at the end of line 1, press **Enter** twice, and type `var speed = 300`.
2. Press **Enter** twice and type `func _process(delta):`. Press **Enter**. Godot indents the next line with one **Tab** for you.
3. Type the two indented lines. Spelling and capitals matter: `Input.get_vector` has a capital **I**.
4. Look at the bottom of the script editor. No red error line means the code makes sense to Godot.
5. Save the script: **File → Save** in the script editor's menu bar (Shortcut: Ctrl+S).

> `ui_left`, `ui_right`, `ui_up` and `ui_down` are actions Godot already has. They're the arrow keys, so you don't have to set any keys up.

@figure script-pasted.png Pasted script | The script after pasting. The small marks at the start of lines 6 and 7 are Tabs, so the indents are right. (*) beside the name means it isn't saved yet; it goes away when you save.

- [ ] The script matches the box, with the last two lines indented
- [ ] No red error shows at the bottom of the script editor

## Part 3 · Run and change it

| Variable | Try |
| --- | --- |
| `speed` | `300`, then `600`, then `150` |

1. Click **Run Project** ![Run Project button: a play triangle](../../assets/godot/icon-run-project.png) (▶, top-right; Shortcut: F5). Click inside the game window and hold the arrow keys. The logo slides around. Try two keys at once to go on a diagonal.
2. Close the game window. Change `300` to `600`, save (**File → Save**) and run again. It moves twice as fast.
3. Try `150`. It moves at half the speed.

@figure+ game-arrow-keys.png Your game: the arrow keys slide the logo up, down, left and right. Press two keys at once to go on a diagonal.

- [ ] The arrow keys move the logo in the game window
- [ ] Changing `speed` changes how fast it moves

## Extra · Finished early?

Optional. Make it spin while it moves. Add this as a third line inside `_process`, indented the same as the others:

```gdscript
	rotation += 2 * delta
```

The logo turns about 2 radians (about 115°) every second.

## Troubleshooting

| Problem | Fix |
| --- | --- |
| Red error "Mixed use of tabs and spaces" | Copied code used spaces. In the script editor choose **Edit → Indentation → Convert Indent to Tabs**, then save. |
| Red error "Expected indented block" | The lines under `func _process(delta):` must start with one Tab. |
| "Identifier not declared" | Check the spelling and capitals: `Input`, `position`, `speed`. |
| Nothing moves | Click inside the game window first. Also check the script is on Sprite2D (scroll icon beside it). |
| The logo moves off the screen | That's normal; nothing stops it yet. Lesson 3 adds a floor. |
