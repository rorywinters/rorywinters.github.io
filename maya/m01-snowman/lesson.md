---
title: Make a Snowman in Maya: Colours, Light and a Render
program: Maya
foldintro: yes
lesson: 1
blurb: Stack three spheres into a snowman with a carrot nose in Autodesk Maya, give it real colours, light it with a sky and a sun, then render a picture with Arnold. The same snowman as the Blender lesson, so you can compare the two programs. About one class period.
---
You build the same **snowman** you made in Blender, this time in **Autodesk Maya**: three balls, a carrot nose and snowy ground. Then you do the part that makes it look good: **colours**, a **sky light**, a **sun light** and a **render** with Arnold, Maya's renderer. Watch for what is the same as Blender and what is different.

**The Maya series:** [Getting Started 0 · Make a Fancy Column in Maya](../m00-fancy-column/) · Getting Started 1 · Make a Snowman in Maya: Colours, Light and a Render (this lesson)

### About this lesson

- **Learning objective:** We are learning to place objects with exact numbers, give them colours, light a scene and render a picture in Maya.
- **Prior knowledge:** [Maya · Make a Fancy Column](../m00-fancy-column/) (the Channel Box, the Move and Scale Tools, looking around with Alt) and [Blender 5.3 · Create a Snowman](../../blender5.3/b01-snowman/) (the same snowman in Blender)
- **File you need:** none. You start a new scene.
- **Time:** about one class period

### Success criteria

- I can add spheres, a cone and a plane, and place them with exact numbers in the Channel Box.
- I can duplicate an object.
- I can give objects their own colours with a Lambert material.
- I can light a scene with a Skydome Light and a Directional Light.
- I can render a picture with Arnold and save my scene with my name.

### Key vocabulary

| Word | Meaning |
| --- | --- |
| **Channel Box** ![Channel Box button icon](../../assets/maya/icon-panel-switch-show-channel-box-layer-editor.png) | The panel on the right that shows the selected object's numbers: Translate (where it is), Rotate and Scale. |
| **Attribute Editor** | The other panel on the right, with tabs along the top. It shows every setting of the selected thing, like a material's colour or a light's brightness. |
| **Duplicate** | Make a copy of the selected object in the same place. **Edit → Duplicate** (Ctrl + D). |
| **Lambert** | A simple, flat-looking material. You give it a colour. |
| **Skydome Light** | An Arnold light shaped like a huge dome around the whole scene. It lights everything softly from all sides, like the sky. |
| **Directional Light** | A light like the sun: its rays all go the same way, so it makes a bright side and a shadow side. Blender calls this a Sun light. |
| **Render** | Make the finished picture of your scene, with the lights, colours and shadows. |

### Colour key

| Colour | Used for | Type in the picker (HSV tab) |
| --- | --- | --- |
| `FFFFFF` white | Snowman balls and the ground | H 0 · S 0 · V 1 |
| `FF6A00` orange | Carrot nose | H 25 · S 1 · V 1 |
| `B3D9FF` pale sky blue | Skydome Light (the sky) | H 210 · S 0.3 · V 1 |
| `000000` black | Eyes and buttons (Extra) | H 0 · S 0 · V 0 |

**Quick notes:** Maya's colour picker has **no hex box**. Use the **HSV** tab and type the three numbers: H is the colour, S is how strong it is (0 = white or grey) and V is how bright (1 = brightest). The hex code is only so you can see the colour here.

### Blender and Maya side by side

| In Blender | In Maya |
| --- | --- |
| Z is up | **Y is up** (green) |
| Add → Mesh → UV Sphere | **Create → Polygon Primitives → Sphere** ![Polygon Sphere icon](../../assets/maya/icon-shelf-01-sphere.png) |
| Sidebar → Location, Rotation, Scale | **Channel Box** ![Channel Box button icon](../../assets/maya/icon-panel-switch-show-channel-box-layer-editor.png) → Translate, Rotate, Scale |
| Object → Duplicate Objects (Shift D) | **Edit → Duplicate** (Ctrl + D) |
| Material Properties → New, Base Color | Hold the right mouse button on the object → **Assign New Material → Lambert**, then **Color** |
| Sun light | **Directional Light** |
| Render → Render Image (F12) | **Arnold → Render** ![Render icon](../../assets/maya/icon-menu-arnold-render.png) |
| Numpad 1 for the front view | Click **FRONT** on the **ViewCube** (top right of the viewport) |

### Where things are

| Thing | Where on the screen |
| --- | --- |
| **Menu set** | The drop-down box at the far left under the menu bar. It should say **Modeling**. |
| **Tool Box** | Down the left edge: Select ![Select Tool icon](../../assets/maya/icon-toolbox-select.png), Move ![Move Tool icon](../../assets/maya/icon-toolbox-move.png), Rotate ![Rotate Tool icon](../../assets/maya/icon-toolbox-rotate.png), Scale ![Scale Tool icon](../../assets/maya/icon-toolbox-scale.png) |
| **Channel Box** ![Channel Box button icon](../../assets/maya/icon-panel-switch-show-channel-box-layer-editor.png) | Right side of the window. If it is gone, click **Windows → General Editors → Channel Box / Layer Editor**. |
| **Attribute Editor** | Right side, sharing the space with the Channel Box: click the **Attribute Editor** tab on the far right edge to swap to it. |
| **Outliner** | Left side, beside the Tool Box: a list of everything in the scene. Click a name to select it. |
| **ViewCube** | The small cube at the top right of the viewport. Click a face or a corner to look from that side. |

### The snowman parts

| Part | Made with | Translate X · Y · Z | Rotate X | Scale X · Y · Z |
| --- | --- | --- | --- | --- |
| Bottom ball | Sphere | 0 · 1.2 · 0 | 0 | 1.2 · 1.2 · 1.2 |
| Middle ball | Duplicate | 0 · 3.05 · 0 | 0 | 0.85 · 0.85 · 0.85 |
| Head | Duplicate | 0 · 4.35 · 0 | 0 | 0.6 · 0.6 · 0.6 |
| Nose | Cone | 0 · 4.35 · 0.75 | 90 | 0.1 · 0.25 · 0.1 |

**Quick notes:** Maya's sphere starts 2 units across, the same as Blender's, so the numbers match the Blender snowman with **Y and Z swapped**: in Maya, Y is up and Z comes toward the front. The nose sticks out toward the front (+Z).

```brief
Part 1 · Start a new scene
1 · New scene | File → New Scene (Ctrl + N) | Menu set: Modeling
Part 2 · The bottom ball
2 · Bottom ball | Create → Polygon Primitives → Sphere | Translate Y 1.2 · Scale 1.2
Part 3 · The middle ball and the head
3A · Middle ball | Edit → Duplicate (Ctrl + D) | Translate Y 3.05 · Scale 0.85
3B · Head | Edit → Duplicate (Ctrl + D) | Translate Y 4.35 · Scale 0.6
Part 4 · Carrot nose
4 · Nose | Create → Polygon Primitives → Cone | Translate Y 4.35 · Z 0.75 · Rotate X 90 · Scale 0.1 · 0.25 · 0.1
Part 5 · Snowy ground
5 · Ground | Create → Polygon Primitives → Plane | polyPlane1 Width 30 · Height 30
Part 6 · Colours
6A · White snow | Select the balls and ground · right mouse → Assign New Material → Lambert | HSV 0 · 0 · 1
6B · Orange nose | Select the nose · Assign New Material → Lambert | HSV 25 · 1 · 1
Part 7 · Light it
7A · Sky | Arnold → Lights → Skydome Light | Color HSV 210 · 0.3 · 1 · Intensity 0.5
7B · Sun | Create → Lights → Directional Light | Rotate X -40 · Rotate Y 35
Part 8 · Aim and render
8 · Render | ViewCube corner · View → Frame All (A) | Arnold → Render
Part 9 · Assignment
9 · Save | File → Save Scene As with your name | Snowman_YourName
```

## Part 1 · Start a new scene

1. Open Maya. Click **File → New Scene** ![New Scene icon](../../assets/maya/icon-status-01-new-scene.png) (Shortcut: Ctrl + N). The viewport shows an empty grid.
2. Check the **menu set** box at the far left under the menu bar. If it doesn't say **Modeling**, click it and choose **Modeling**.
3. Make sure the **Channel Box** ![Channel Box button icon](../../assets/maya/icon-panel-switch-show-channel-box-layer-editor.png) is showing on the right (you see **Channels Edit Object Show** across its top). If the right side shows the **Attribute Editor** instead, click **Windows → General Editors → Channel Box / Layer Editor**.

- [ ] An empty grid, the Modeling menu set and the Channel Box on the right

## Part 2 · The bottom ball

1. Click **Create → Polygon Primitives → Sphere** ![Polygon Sphere icon](../../assets/maya/icon-shelf-01-sphere.png). A grey ball appears in the middle of the grid, half under it. In the Channel Box it is called **pSphere1**.
2. Click in each box in the Channel Box, type the number and press **Enter**. The ball moves up so it sits on the grid, and it grows.

```panel
Channel Box · pSphere1:
Translate Y | 1.2
Scale X | 1.2
Scale Y | 1.2
Scale Z | 1.2
```

   - **Quicker:** click the words **Scale X**, hold **Shift** and click **Scale Z** so all three light up, type **1.2** once and press **Enter**.

- [ ] One big ball sits on top of the grid

## Part 3 · The middle ball and the head

### 3A · The middle ball

1. With the bottom ball still selected, click **Edit → Duplicate** (Shortcut: Ctrl + D). Nothing seems to change, because the copy sits exactly on top of the first ball. Look at the top of the Channel Box: it now says **pSphere2**.
2. Click the **Move Tool** ![Move Tool icon](../../assets/maya/icon-toolbox-move.png) (Shortcut: W) and drag the **green** arrow up. The copy slides up off the bottom ball.
3. Now make it exact. Type these in the Channel Box:

```panel
Channel Box · pSphere2:
Translate Y | 3.05
Scale X | 0.85
Scale Y | 0.85
Scale Z | 0.85
```

- [ ] Two balls are stacked, the top one smaller

### 3B · The head

1. With the middle ball selected, click **Edit → Duplicate** (Shortcut: Ctrl + D) again. The Channel Box now says **pSphere3**.
2. Type these in the Channel Box. The head jumps up onto the middle ball.

```panel
Channel Box · pSphere3:
Translate Y | 4.35
Scale X | 0.6
Scale Y | 0.6
Scale Z | 0.6
```

3. Click **FRONT** on the **ViewCube** (the little cube at the top right of the viewport). You look straight at the snowman from the front. To get back to a 3D view, hold **Alt** and drag with the left mouse button.

- [ ] Three balls are stacked from biggest to smallest

## Part 4 · Carrot nose

1. Click **Create → Polygon Primitives → Cone** ![Polygon Cone icon](../../assets/maya/icon-shelf-04-cone.png). A grey cone appears in the middle of the grid, pointing up. The Channel Box says **pCone1**.
2. Type all of these in the Channel Box. The cone gets long and thin, tips over so its point faces the front, and moves to the front of the head.

```panel
Channel Box · pCone1:
Translate X | 0
Translate Y | 4.35
Translate Z | 0.75
Rotate X | 90
Scale X | 0.1
Scale Y | 0.25
Scale Z | 0.1
```

3. Click **FRONT** on the ViewCube, then a corner of the ViewCube, to check the nose from two sides. It should stick straight out of the middle of the face.

- [ ] A thin carrot nose sticks out of the front of the head

## Part 5 · Snowy ground

The ground gives the snowman something to stand on and catches its shadow.

1. Click **Create → Polygon Primitives → Plane** ![Polygon Plane icon](../../assets/maya/icon-shelf-06-plane.png). A small flat square appears on the grid.
2. In the Channel Box, under **INPUTS**, click **polyPlane1**. Type these. The square grows into a big field of snow.

```panel
Channel Box · INPUTS · polyPlane1:
Width | 30
Height | 30
```

- [ ] A big flat square lies under the snowman

## Part 6 · Colours

Every object starts with the same grey material. You give the snow one **white** material and the nose its own **orange** one.

### 6A · White snow

1. Click the bottom ball. Hold **Shift** and click the middle ball, the head and the ground. All four light up. (Or hold Shift and click their names in the **Outliner**: pSphere1, pSphere2, pSphere3 and pPlane1.)
2. Move your mouse over one of the selected balls, **hold down the right mouse button**, slide to **Assign New Material** near the bottom and let go. A window opens with a list of materials.
3. Click **Maya** on the left of that window, then **Lambert**. The right side switches to the **Attribute Editor** and shows the new material, **lambert2**.
4. Click the grey box beside **Color**. The colour picker opens.
5. Click the **HSV** tab, type these and press **Enter** after each, then click **Done**.

```panel
Colour picker · HSV tab · white (FFFFFF):
H | 0
S | 0
V | 1
```

   ![White in the picker | Maya's colour picker on the HSV tab, set to white: H 0, S 0, V 1](../../assets/maya/shots/color-picker-hsv-white.png)

- [ ] The three balls and the ground are white

### 6B · Orange nose

1. Click the nose only.
2. **Hold down the right mouse button** on the nose → **Assign New Material** → **Maya** → **Lambert**. This makes **lambert3**, just for the nose.
3. Click the box beside **Color**, click the **HSV** tab, type these and click **Done**.

```panel
Colour picker · HSV tab · orange (FF6A00):
H | 25
S | 1
V | 1
```

4. Click the **Channel Box** ![Channel Box button icon](../../assets/maya/icon-panel-switch-show-channel-box-layer-editor.png) tab on the far right edge to get the Channel Box back.

- [ ] The nose is orange and everything else is white

## Part 7 · Light it

A render with no lights comes out black. You add two lights: a **sky** that lights everything softly, and a **sun** that makes a bright side and a shadow side, so the balls look round.

### 7A · The sky

1. Click **Arnold → Lights → Skydome Light**. A big dome appears around the scene. The Outliner now lists **aiSkyDomeLight1**.
2. Click the **Attribute Editor** tab on the far right edge. At the top, under **SkyDomeLight Attributes**, click the box beside **Color**, use the **HSV** tab and click **Done**:

```panel
Colour picker · HSV tab · pale sky blue (B3D9FF):
H | 210
S | 0.3
V | 1
```

3. Click in **Intensity**, type **0.5** and press **Enter**. The sky is now soft and pale blue, and it will show behind the snowman in the render.

```panel
Attribute Editor · aiSkyDomeLightShape1:
Intensity | 0.5
```

   ![Skydome settings | The Skydome Light's settings: Color, Intensity and Exposure at the top](../../assets/maya/shots/skydome-light-attribute-editor.png)

- [ ] aiSkyDomeLight1 is in the Outliner, pale blue, Intensity 0.5

### 7B · The sun

1. Click **Create → Lights → Directional Light** ![Directional Light icon](../../assets/maya/icon-shelf-render-02-directional-light.png). A small light with arrows appears in the middle of the grid. Where it sits doesn't matter; only the way it points does.
2. Click the **Channel Box** ![Channel Box button icon](../../assets/maya/icon-panel-switch-show-channel-box-layer-editor.png) tab on the far right edge and type these. The arrows tip down and to the side, like the sun in the afternoon.

```panel
Channel Box · directionalLight1:
Rotate X | -40
Rotate Y | 35
```

   - To see it better, click the **Move Tool** ![Move Tool icon](../../assets/maya/icon-toolbox-move.png) (Shortcut: W) and drag it up out of the snowman. Moving it doesn't change the light.

- [ ] directionalLight1 points down at the snowman at an angle

## Part 8 · Aim and render

Maya renders what you see in the viewport (the **persp** view), so you aim the picture by moving the view.

1. Click a corner of the **ViewCube** between **FRONT** and **RIGHT**. You look at the snowman from the front, a little to one side.
2. Click **View → Frame All** in the viewport's own menu (Shortcut: A, with the mouse over the viewport). The whole scene fills the view, including the big ground.
3. Hold **Alt** and drag with the **right** mouse button (or roll the wheel) to zoom in until the snowman fills most of the view. Hold **Alt** and drag with the **middle** mouse button to slide it into the middle.
4. Click **Arnold → Render** ![Render icon](../../assets/maya/icon-menu-arnold-render.png). The **Arnold RenderView** window opens and the picture appears. It starts grainy and clears up over a few seconds.
5. Look at the picture: a white snowman with an orange nose, a bright side and a shadow side, a shadow on the snow and a pale blue sky.

   - **Window disappeared?** If you minimize the RenderView, it shrinks to a small bar in the bottom-left corner of Maya. Click the **square** on that bar to open it again.
     ![Minimized window | A minimized Maya window: a small bar in the bottom-left corner](../../assets/maya/shots/minimized-maya-window-bar.png)

- [ ] My render shows a white snowman with an orange nose, a shadow and a blue sky

## Part 9 · Assignment

Finish your snowman, then save it.

1. Click **File → Save Scene As** (Shortcut: Ctrl + Shift + S).
2. In the **File name** box at the bottom, type the file name with your name, for example **Snowman_YourName**. Leave **Files of type** on **Maya Binary**.
   ![Save As window | The Save As window: type the name in the File name box at the bottom](../../assets/maya/shots/save-scene-as-window.png)
3. Click **Save As**.

- [ ] My snowman has three balls, an orange nose, white snow and a blue sky
- [ ] My scene is saved with my name

## Troubleshooting

| Problem | Fix |
| --- | --- |
| The render is all black | There are no lights. Do Part 7. |
| The render is washed out, all white | The sky is too bright. Click aiSkyDomeLight1 and lower **Intensity** to 0.3. |
| No shadows, the balls look flat | Check the Directional Light: its arrows must point down at the snowman (Rotate X -40). |
| Typing a number did nothing | Press **Enter** after typing. A number only sticks when you press Enter. |
| The right side shows a long list of grey bars | That is the Attribute Editor. Click the **Channel Box** ![Channel Box button icon](../../assets/maya/icon-panel-switch-show-channel-box-layer-editor.png) tab on the far right edge. |
| The ball went the wrong way | Maya's up is **Y**, not Z. Put the height in **Translate Y**. |

## Extra · Finished early?

Optional. Give your snowman a face and buttons.

1. **Eyes:** **Create → Polygon Primitives → Sphere** ![Polygon Sphere icon](../../assets/maya/icon-shelf-01-sphere.png), then type these. Make a black Lambert for it (HSV `000000`: H 0, S 0, V 0).

```panel
Channel Box · eye:
Translate X | 0.2
Translate Y | 4.5
Translate Z | 0.53
Scale X | 0.07
Scale Y | 0.07
Scale Z | 0.07
```

2. **The other eye:** **Edit → Duplicate** (Ctrl + D), then change **Translate X** to **-0.2**.
3. **Buttons:** duplicate an eye three times and put the copies down the front of the middle ball with **Translate X 0**:

| Button | Translate Y | Translate Z |
| --- | --- | --- |
| Top | 3.4 | 0.8 |
| Middle | 3.05 | 0.86 |
| Bottom | 2.7 | 0.8 |

4. Render again with **Arnold → Render** ![Render icon](../../assets/maya/icon-menu-arnold-render.png).
