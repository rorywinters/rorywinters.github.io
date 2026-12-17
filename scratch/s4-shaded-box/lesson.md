---
title: Draw a Shaded 3D Box
program: Scratch
status: approved
foldintro: yes
blurb: Draw a wooden crate that looks 3D from three flat shapes, using light, medium and dark colours the way a light from above shades a real box. The same idea as faces and lighting in Blender. About 30 minutes.
---
A computer screen is flat, so every 3D game is really a trick of the eye. You draw a crate from three flat shapes: a light top, a medium front and a dark side. That shading is enough to make it look solid. Blender and Unreal do the same thing, working out how bright each face is from where the light is. These steps are for Scratch 3 at [scratch.mit.edu](https://scratch.mit.edu).

**The Scratch series:** [0 Meet Scratch](../s1-meet-scratch/) · [1 Smooth moves](../s2-forever-and-if/) · [2 Walk animation](../s3-walk-animation/) · 3 Draw a shaded box (this lesson) · [4 Far away looks small](../s5-far-looks-small/) · [5 Who's in front?](../s6-who-is-in-front/) · [6 The road comes to you](../s7-road-comes-to-you/) · [7 Dodge the barrels](../s8-dodge-the-barrels/) · [8 Score and speed](../s9-score-and-speed/) · [9 Title screen and game over](../s10-title-and-game-over/)

### About this lesson

- **Learning objective:** We are learning to make a flat drawing look 3D with faces and shading.
- **Prior knowledge:** [Walk Animation](../s3-walk-animation/) (costumes)
- **File you need:** none. You start a new project, which you keep using in Lessons 4 and 5.
- **Time:** about 30 minutes

### Success criteria

- I can paint a new sprite in vector mode and name it.
- I can draw the front, top and side faces of a box with the Rectangle and Reshape tools.
- I can shade the faces light, medium and dark so the box looks lit from above.

### Key vocabulary

| Word | Meaning |
| --- | --- |
| **Face** | One flat side of a 3D shape. A cube has 6; you can see at most 3 at once. |
| **Shading** | Making faces lighter or darker depending on where the light comes from. |
| **Vector** | A drawing made of shapes you can still move and reshape later. |
| **Reshape tool** | Lets you drag the corner points of a shape to change it. |
| **Costume centre** | The point a sprite turns and grows around. It should be in the middle of the drawing. |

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
| **Choose a Sprite** ![Choose a Sprite](../../assets/scratch/icon-choose-sprite.png) button | Bottom-right corner of the sprite pane: a round button with a cat face (it turns green when you hover it). Hover it to see more buttons. |
| **Paint** ![Paint](../../assets/scratch/icon-sprite-menu-paint.png) (paintbrush) | One of the buttons that pops up above **Choose a Sprite** ![Choose a Sprite](../../assets/scratch/icon-choose-sprite.png) |
| **Paint editor** | The Costumes tab: tools down the left of the canvas, **Fill** ![Fill](../../assets/scratch/icon-paint-fill-colour.png) and **Outline** ![Outline](../../assets/scratch/icon-paint-outline-colour.png) across the top |
| **Rectangle** ![Rectangle](../../assets/scratch/icon-paint-tool-rectangle.png) tool | Left tool column, the square |
| **Reshape** ![Reshape tool](../../assets/scratch/icon-paint-tool-reshape.png) tool | Left tool column, beside the arrow (Select) |
| **Convert to Bitmap** ![Convert to Bitmap](../../assets/scratch/icon-paint-convert-to-bitmap.png) button | Under the canvas, bottom-left. If it says this, you're in vector mode (good). |

```brief
Part 1 · New project and a blank sprite
1 · Start | Create · Title depth-world | Hover Choose a Sprite → Paint · name Crate
Part 2 · Front face
2 · Front | Rectangle · Fill #C8843C (9, 70, 78) · Outline none | about 100 × 100
Part 3 · Top and side faces
3A · Top | Click empty canvas first · Rectangle above front · Fill #E8B070 (9, 52, 91) | Reshape: top 2 corners right
3B · Side | Rectangle right of front · Fill #8A5A28 (9, 71, 54) | Reshape: right 2 corners up
3C · Centre | Select all · Group · front face over the grey + | Save depth-world.sb3
Extra · Finished early? (optional)
Planks | Line tool (Shift = straight) · #6B4420 · lines across the front · Copy / Paste to repeat
```

## Part 1 · New project and a blank sprite

1. At [scratch.mit.edu](https://scratch.mit.edu), click **Create**. Name the project `depth-world`. Keep the cat; it walks around your crate in Lessons 4 and 5.
2. Hover the mouse over **Choose a Sprite** ![Choose a Sprite](../../assets/scratch/icon-choose-sprite.png) (bottom-right of the sprite pane, **under the stage**). A column of buttons pops up. Click **Paint** ![Paint](../../assets/scratch/icon-sprite-menu-paint.png) (the paintbrush, second button up from the cat). Don't click the round cat button itself: that opens the sprite library instead. If it opened, click **Back** at its top left and try again.
   ![Paint button | The cat button under the stage with its column of buttons open and the mouse on Paint, the paintbrush, second up from the cat](../../assets/scratch/shots/choose-sprite-menu-paint.png)
   @hint ![Right and wrong button | Right: the cat button under the stage, bottom right, makes a new sprite. Wrong: the cat button at the bottom left of the Costumes tab adds an empty costume3 to the cat](../../assets/scratch/shots/two-cat-buttons-right-and-wrong.png)
3. A new sprite called **Sprite2** appears (the cat is already **Sprite1**), and the **Costumes** ![Costumes tab](../../assets/scratch/icon-tab-costumes.png) tab opens with an empty canvas. **Got costume3 under the cat instead?** You used the other cat button, at the bottom left of the Costumes tab. Click the trash can on **costume3**, then do step 2 again with the button under the stage.
   ![New Sprite2 | The sprite pane after clicking Paint: Sprite1 is the cat, and the new empty Sprite2 is beside it](../../assets/scratch/shots/sprite-pane-sprite2-added.png)
4. In the sprite pane, click the **Sprite** ![Sprite name](../../assets/scratch/icon-sprite-name.png) name box, type `Crate` and press **Enter**. The name under the new sprite changes too.
   ![Named Crate | The sprite pane with Crate typed in the Sprite name box, and Crate under the new empty sprite beside the cat](../../assets/scratch/shots/sprite-pane-crate-named.png)
5. Under the canvas, check the button says **Convert to Bitmap** ![Convert to Bitmap](../../assets/scratch/icon-paint-convert-to-bitmap.png). That means you're in vector mode. Leave it.

- [ ] A sprite called **Crate** with an empty canvas
- [ ] The button under the canvas says **Convert to Bitmap** ![Convert to Bitmap](../../assets/scratch/icon-paint-convert-to-bitmap.png)

## Part 2 · The front face

| Rectangle | Value |
| --- | --- |
| **Fill** ![Fill](../../assets/scratch/icon-paint-fill-colour.png) | **#C8843C** (medium wood): **Color** `9`, **Saturation** `70`, **Brightness** `78` |
| **Outline** ![Outline](../../assets/scratch/icon-paint-outline-colour.png) | none (the red line through the swatch) |
| Size | about 100 × 100 on the canvas |

1. Click the **Rectangle** ![Rectangle](../../assets/scratch/icon-paint-tool-rectangle.png) tool.
2. Click **Fill** ![Fill](../../assets/scratch/icon-paint-fill-colour.png). A colour chooser opens with **Color**, **Saturation** and **Brightness** sliders. Set them to: **Color** `9`, **Saturation** `70`, **Brightness** `78` (a medium orange-brown, **#C8843C**). Within 2 or 3 of each number is fine.
   ![Medium wood Fill | The Fill pop-up with Color 9, Saturation 70 and Brightness 78: medium wood](../../assets/scratch/shots/fill-sliders-medium-wood.png)
3. Click **Outline** ![Outline](../../assets/scratch/icon-paint-outline-colour.png) and choose the swatch with the red line through it, at the bottom left of the pop-up (no outline). The small box beside it changes to 0.
   ![No outline | The Outline pop-up with the red-line swatch picked at the bottom left: no outline](../../assets/scratch/shots/outline-none.png)
4. Drag on the canvas to draw a square, a bit left of and below the middle. Hold **Shift** while dragging to keep it square.
   ![Front square | The finished front face: a medium brown square with no outline](../../assets/scratch/shots/shaded-box-front-square.png)

- [ ] A medium-brown square on the canvas

## Part 3 · The top and side faces

### 3A · The top face (lightest)

| Rectangle | Value |
| --- | --- |
| **Fill** ![Fill](../../assets/scratch/icon-paint-fill-colour.png) | **#E8B070** (light wood): **Color** `9`, **Saturation** `52`, **Brightness** `91` |
| Reshape | drag the two **top** corners right, about as far as the top face is tall |

1. Click an empty part of the canvas so the blue box around the front square goes away. (If the front square is still picked, changing **Fill** ![Fill](../../assets/scratch/icon-paint-fill-colour.png) recolours it. If that happens, click **Undo**.)
2. With the Rectangle tool, set **Fill** ![Fill](../../assets/scratch/icon-paint-fill-colour.png) lighter: **Color** `9`, **Saturation** `52`, **Brightness** `91`. Draw a flat rectangle sitting right on top of the front face, the same width and about a third as tall. The front stays medium brown; only the new rectangle is light.
   @hint ![Top rectangle | Right: only the new top rectangle is light. Wrong: the front square was still picked when Fill changed, so it turned light too](../../assets/scratch/shots/shaded-box-top-rectangle-right-and-wrong.png)
   - **Both the same colour?** Click the **Select** ![Select tool](../../assets/scratch/icon-paint-tool-select.png) arrow, click the front square, and set **Fill** ![Fill](../../assets/scratch/icon-paint-fill-colour.png) back to **Color** `9`, **Saturation** `70`, **Brightness** `78`. Then click an empty part of the canvas.
3. Click the **Reshape** ![Reshape tool](../../assets/scratch/icon-paint-tool-reshape.png) tool and click the new rectangle. Small blue circles show on its four corners. If they're hard to grab, click **Zoom in** ![Zoom in](../../assets/scratch/icon-paint-zoom-in.png) at the bottom right. (**Shortcut:** hold **Ctrl** and roll the **center mouse wheel** to zoom in and out.)
4. Drag the **top-left** corner right, about as far as the top face is tall. Then drag the **top-right** corner right the same amount. The rectangle leans into a slanted shape: the top of the crate. **Check:** the top edge is still as long as the bottom edge, and it's level. If it's shorter, drag the **top-right** corner farther right.
   @hint ![Top corners | Moving the two top corners: 1, drag the top-left corner right. 2, drag the top-right corner right the same amount. 3, done when the top edge is level and as long as before](../../assets/scratch/shots/shaded-box-top-corner-moves.png)

### 3B · The side face (darkest)

| Rectangle | Value |
| --- | --- |
| **Fill** ![Fill](../../assets/scratch/icon-paint-fill-colour.png) | **#8A5A28** (dark wood): **Color** `9`, **Saturation** `71`, **Brightness** `54` |
| Reshape | drag the two **right** corners up to meet the top face, one straight under the other |

1. Click an empty part of the canvas first, so no face is picked (otherwise changing **Fill** ![Fill](../../assets/scratch/icon-paint-fill-colour.png) recolours it).
2. With the Rectangle tool, set **Fill** ![Fill](../../assets/scratch/icon-paint-fill-colour.png) darker: **Color** `9`, **Saturation** `71`, **Brightness** `54`. Draw a thin rectangle on the right of the front face, as tall as the front and about a third as wide.
   @hint ![Side rectangle | The dark rectangle drawn on the right of the front, as tall as the front, before you move its corners](../../assets/scratch/shots/shaded-box-stage-3-side-rectangle.png)
   ![Dark wood Fill | The Fill pop-up with Color 9, Saturation 71 and Brightness 54: dark wood](../../assets/scratch/shots/fill-sliders-dark-wood.png)
3. Click **Reshape** ![Reshape tool](../../assets/scratch/icon-paint-tool-reshape.png), then click the dark rectangle. Drag its **top-right** corner until it meets the right corner of the top face. If your rectangle is wide, that means up **and left**.
4. Drag the **bottom-right** corner up and left too, until it's straight under the corner you just moved. **Check:** the right edge is straight up and down, and as tall as the front.
   @hint ![Side corners | Moving the two right corners: 1, drag the top-right corner to the corner of the top face. 2, drag the bottom-right corner up and left. 3, done when the right edge is straight up and down](../../assets/scratch/shots/shaded-box-side-corner-moves.png)
5. The crate looks like a solid box lit from above: light top, medium front, dark side.
   ![Finished crate | The finished crate in the paint editor: light top, medium front, dark side, with the crate also showing on the stage](../../assets/scratch/shots/shaded-box-finished-crate.png)

> Light comes from above, so the top is brightest. The side faces away, so it's darkest. Blender works this out for you; here you choose the colours yourself.

### 3C · Centre it and save

1. Check your three colours before you join them: light top, **medium** front, dark side. If the front is as light as the top, click the **Select** ![Select tool](../../assets/scratch/icon-paint-tool-select.png) tool, click only the front, and set **Fill** ![Fill](../../assets/scratch/icon-paint-fill-colour.png) to **Color** `9`, **Saturation** `70`, **Brightness** `78`. Then click an empty part of the canvas.
   ![Three colours | The crate with the right colours: light top, medium brown front and dark side](../../assets/scratch/shots/shaded-box-three-colours-right.png)
2. Click the **Select** ![Select tool](../../assets/scratch/icon-paint-tool-select.png) tool (the arrow). Drag a box around the whole crate to select all three faces. Click **Group** ![Group](../../assets/scratch/icon-paint-group.png) (top left) so the crate moves as one piece.
   ![Group button | The buttons above the canvas: Group is the first one, at the top left](../../assets/scratch/shots/paint-group-button.png)
3. Drag the crate so the middle of its front face covers the small grey **+** mark (the canvas centre). Ignore the small **blue +** on the picked crate itself: you want the **grey** one that belongs to the canvas. Once the crate is on top you can't see the **+**, so drag slowly and watch for it disappearing under the middle. This makes the crate grow and shrink around its middle in Lesson 4.
4. Click the **Code** ![Code tab](../../assets/scratch/icon-tab-code.png) tab. On the stage, drag the crate a little left of the middle, a bit below the cat. If the crate vanished, click the open eye beside **Show** in the sprite pane.
   ![Crate on the stage | The crate on the stage, a little left of the middle, in front of the cat](../../assets/scratch/shots/shaded-box-stage-and-sprite-pane.png)
5. Save it: click the project title box at the top of Scratch and change the name to `depth-world`. (Click the grey box to copy the name, then click in the title box and press **Ctrl+V**.) Then choose **File → Save to your computer** ![File menu](../../assets/scratch/icon-menu-file.png). Your file **depth-world.sb3** goes to your **Downloads** folder. The grey box only copies the name. It doesn't download anything.

- [ ] The crate has a light top, a medium front and a dark side, and looks solid
- [ ] **depth-world.sb3** is saved with the cat and the crate

## Extra · Finished early?

Optional. Planks: with the **Line** ![Line](../../assets/scratch/icon-paint-tool-line.png) tool, colour **#6B4420** (**Color** `8`, **Saturation** `70`, **Brightness** `42`), draw two lines across the front face to split it into three boards. Hold **Shift** while you drag to keep a line perfectly straight. To repeat a line, click it with **Select** ![Select tool](../../assets/scratch/icon-paint-tool-select.png), then **Copy** ![Copy](../../assets/scratch/icon-paint-copy.png) and **Paste** ![Paste](../../assets/scratch/icon-paint-paste.png), and drag the copy into place. Add a frame on the top and lines along the side's slant too if you like.

![Planks example | Example: a crate with plank lines and frames drawn on the front, top and side](../../assets/scratch/shots/shaded-box-planks-example.png)

## Troubleshooting

| Problem | Fix |
| --- | --- |
| There's an empty **costume3** under the cat, and no new sprite | There are two cat buttons that look the same. The one at the bottom left of the Costumes tab adds a costume. Click the trash can on **costume3**, then use the one under the stage (Part 1, step 2). |
| The shape has a black edge | Select it, click **Outline** ![Outline](../../assets/scratch/icon-paint-outline-colour.png) and choose the swatch with the red line. |
| Reshape shows lots of points, not four | You may be in bitmap mode. Undo, and check the button says **Convert to Bitmap** ![Convert to Bitmap](../../assets/scratch/icon-paint-convert-to-bitmap.png). |
| The faces have gaps between them | Use **Reshape** ![Reshape tool](../../assets/scratch/icon-paint-tool-reshape.png) to drag corners until the shapes touch. Overlapping a little is fine. |
| The box looks flat | Make the three colours more different: top much lighter, side much darker. |
| Changing Fill recoloured a face you'd already drawn | That face was still picked. Click **Undo**, or click that face with **Select** and set its own colour again. Next time, click an empty part of the canvas before you change **Fill** ![Fill](../../assets/scratch/icon-paint-fill-colour.png). |
| The crate disappeared from the stage | Click the open eye beside **Show** in the sprite pane. |
| The crate is huge on the stage | Set **Size** in the sprite pane to `60`. You set it from code in Lesson 4. |
