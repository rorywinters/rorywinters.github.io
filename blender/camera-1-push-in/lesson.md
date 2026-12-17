---
title: Camera Moves 1: Your First Camera Push-In
program: Blender
foldintro: yes
blurb: The first of five camera lessons. Aim a camera at a scene, keyframe a slow push-in toward it, and render a 5-second MP4 with EEVEE. About 10 minutes.
---
You set up a camera, then animate it gliding slowly toward the scene. This is a **push-in**, the most common camera move in film, and it's the first step toward a walk-through video of your own room or scene. These steps are for Blender 5.2.

@figure finished-pushin.mp4 What you'll make: the finished 5-second push-in. Press play.

**The camera series:** 1 Push-in (this lesson) · [2 Smooth moves and orbits](../camera-2-smooth-orbit/) · [3 Fly-through on a path](../camera-3-fly-through/) · [4 Lighting for a moving camera](../camera-4-lighting/) · [5 Cinematic polish](../camera-5-cinematic/)

### About this lesson

- **Learning objective:** We are learning to animate a camera so it moves smoothly toward a scene.
- **Prior knowledge:** [Animating a Cube](../lesson-00-animating-a-cube/) (keyframes with the **I** key, the Timeline, rendering an MP4)
- **File you need:** the example room, [camera_practice_scene.blend](camera_practice_scene.blend) (click to download). You use it in all five camera lessons.
- **Time:** about 10 minutes

### Success criteria

- I can look through the active camera and frame my scene.
- I can set a camera's position and focal length by typing values.
- I can keyframe the camera so it glides toward the scene.
- I can render a 5-second MP4 of my camera move with EEVEE.

### Key vocabulary

| Word | Meaning |
| --- | --- |
| **Active camera** | The camera Blender films through when it renders. A scene can have many cameras, but only one is active at a time. |
| **Camera view** | Looking through the active camera. The dark border shows what will be in the video. |
| **Push-in** | A camera move that glides toward the subject, like walking into a room. |
| **Focal length** | How zoomed the lens is, in mm. Low numbers (24 mm) are wide; high numbers (50 mm and up) zoom in. |
| **Ease in / ease out** | Starting slowly and slowing down at the end, instead of starting and stopping with a jerk. |
| **Render engine** | The part of Blender that turns the scene into pictures. EEVEE is fast; Cycles is slower and more realistic. |

### Colour key

| Colour | Meaning |
| --- | --- |
| Green | Safe to change. No real effect on playback or render time. |
| Amber | Raises the load a little. Fine at the values given. |
| Red | Use with caution. Big effect on speed or memory. |

**Resolution %** and **Output Quality** (Part 4) are amber. This lesson has no red settings.

### Where things are

| Thing | Where on the screen |
| --- | --- |
| **3D Viewport** ![3D Viewport icon: a grey sphere with axis lines](../../assets/blender5.3/svg/icon-editor-3d-viewport.svg) | The big middle panel, where you see the room. |
| **Outliner** ![Outliner icon](../../assets/blender5.3/icon-editor-outliner.png) | Top-right of the window. Click an object's name to select it. |
| **Sidebar** (N panel), **Item** tab | Right edge of the 3D Viewport. **View → Sidebar** (Shortcut: N) |
| **Properties editor** | Bottom-right, under the Outliner. A column of icons down its left side. |
| **Object Data Properties** ![Object Data Properties icon for a camera: a green movie camera](../../assets/blender/icon-camera-data.png) (for a camera) | Properties editor, the green movie-camera icon |
| **Render Properties** ![Render Properties icon: a camera back](../../assets/blender/icon-render-properties.png) | Properties editor, the camera-back icon near the top |
| **Output Properties** ![Output Properties icon: a printer](../../assets/blender/icon-output-properties.png) | Properties editor, the printer icon, just under Render Properties |
| **Scene Properties** ![Scene Properties icon: a cone and sphere](../../assets/blender/icon-scene-properties.png) | Properties editor, the cone-and-sphere icon, a few below Output Properties |
| **Timeline** | Bottom of the window, with Play buttons, the blue playhead and **Start** / **End** boxes |

If a panel is missing, open it from the **View** menu at the top of the 3D Viewport. If the Timeline is only a thin strip, drag its top edge up.

```brief
Part 1 · Open the scene and the camera view
1A · Open | [camera_practice_scene.blend](camera_practice_scene.blend) | Save As camera1_yourname
1B · Camera view | Outliner · fold Furniture ▾ · click Camera | View → Cameras → Active Camera (Numpad 0)
Part 2 · Set the start shot
2A · Position | Location 0 · −14 · 2 | Rotation 85° · 0 · 0
2B · Lens | Object Data (green camera) → Lens | Focal Length 35 mm
Part 3 · Keyframe the push-in
3A · Length | Timeline Start 1 · End 120 | 24 fps = 5 s
3B · Start key | Frame 1 · hover Location · I | Fields turn yellow
3C · End key | Frame 120 · Location Y −7 · I | Play: camera glides in
Part 4 · Render the MP4
4A · EEVEE | Render Properties → Render Engine EEVEE
4B · Output | 1920 × 1080 · 50% (amber) | Media Type Video · MPEG-4 · H.264
4C · Render | Path //camera1_pushin_v1_ (or folder icon + name) | Render → Render Animation (Ctrl+F12)
Extra · Finished early? (optional)
Rise up | Frame 1 · key Rotation | Frame 120 · Z 4 · Rot X 75° · key both
Lens change | Frame 1 · key Focal Length 35 | Frame 120 · 50 mm · key
```

## Part 1 · Open the scene and the camera view

### 1A · Open and save your copy

@figure+ practice-room.png The practice room: a bed, a desk with a lamp and chair, a bookshelf, a plant, and a globe on a round table in the middle.

1. Download [camera_practice_scene.blend](camera_practice_scene.blend) and open it with **File → Open**. You see the room in the picture above, made from simple shapes.
2. Choose **File → Save As** and name it `camera1_yourname.blend`. The new name appears at the top of the window.

Saving your own copy keeps the example file clean for the next lesson.

### 1B · Look through the camera

1. Look at the **Outliner** ![Outliner icon](../../assets/blender5.3/icon-editor-outliner.png) (top-right). It lists every object in folders called collections: **Room**, **Furniture**, **Lights** and **Camera**. The Camera collection is at the bottom, so click the **▾** arrow beside **Furniture** to fold that long list up.

@figure ../../assets/blender/outliner-furniture-folded.png Furniture folded | The Outliner after folding Furniture (the 23 means 23 objects are tucked inside). Now Lights and Camera show at the bottom. The camera's row has an orange camera icon (the object) and a green camera icon (its camera settings, the same icon as Object Data Properties).

2. Click the word **Camera** in the Camera collection. Its row highlights in the Outliner.
3. The camera may be off the edge of the **3D Viewport** ![3D Viewport icon: a grey sphere with axis lines](../../assets/blender5.3/svg/icon-editor-3d-viewport.svg) (the big middle panel). Put the mouse over the viewport and scroll the mouse wheel to zoom out until you see the camera on the right side, outlined in orange.
4. Choose **View → Cameras → Active Camera** ![Camera view button: a small movie camera](../../assets/blender5.3/icon-nav-camera-view.png). (Shortcut: Numpad 0, with the mouse over the viewport)

The viewport now shows what the camera sees, inside a frame with a darker border. Everything outside the border won't be in the video.

> **Pick the right one:** Blender films through the camera named in **Scene Properties** ![Scene Properties icon: a cone and sphere](../../assets/blender/icon-scene-properties.png) → **Scene** → **Camera**. If camera view shows the wrong thing, open Scene Properties and check the **Camera** box says **Camera**. Click the box to pick a different one.

@figure ../../assets/blender/scene-properties-camera.png Camera box | Scene Properties: the Camera box shows which camera Blender films through.

To get out of camera view, move around with the middle mouse button as usual. **View → Cameras → Active Camera** ![Camera view button: a small movie camera](../../assets/blender5.3/icon-nav-camera-view.png) brings you back.

- [ ] You see the scene inside the camera frame, with a dark border around it

## Part 2 · Set the start shot

### 2A · Position the camera

| Setting | Axis | Value |
| --- | --- | --- |
| **Location** | X | 0 m |
|  | Y | −14 m |
|  | Z | 2 m |
| **Rotation** | X | 85° |
|  | Y | 0° |
|  | Z | 0° |

Other fields stay at their defaults.

1. Check **Camera** is still selected in the Outliner.
2. Choose **View → Sidebar** and click the **Item** tab (the tabs run down the right edge of the Sidebar). (Shortcut: N)

@figure ../../assets/blender/n-panel-camera-start.png Camera start numbers | The Item tab's Transform panel with the camera's start numbers typed in.

3. Type the values from the table into the **Location** and **Rotation** boxes, pressing **Enter** after each one. The camera jumps to its new spot.

@figure+ start-shot-50mm.png Camera view after 2A. The lens is still 50 mm (the file starts there), so the room fills the frame from edge to edge. In 2B you widen it.

The camera sits 14 m in front of the scene, at about eye height (2 m), looking straight ahead and tipped slightly down. **Rotation X 90°** would look perfectly level; **85°** tips it 5° toward the floor.

> **Looks small?** These numbers fit the example scene. If your scene is bigger or sits somewhere else, change **Location Y** until the whole scene fits in the frame with a little space around it.

### 2B · The lens

| Object Data Properties → Lens | Value |
| --- | --- |
| Type | Perspective |
| Focal Length | 35 mm |

1. With the camera selected, open **Object Data Properties** ![Object Data Properties icon for a camera: a green movie camera](../../assets/blender/icon-camera-data.png) (the green movie-camera icon in the Properties editor). It only shows while a camera is selected.
2. In the **Lens** panel, type **24** in **Focal Length** and press **Enter**. The view gets wider and you see more of the scene.

@figure ../../assets/blender/camera-lens-panel.png Lens panel | The Lens panel with Focal Length at 24 mm.

3. Type **50**. The view zooms back in, like a telephoto lens.
4. Type **35** and press **Enter**. This is the value for this lesson: close to what your eyes see.

Moving the camera closer and changing the focal length both make the scene look bigger, but they look different. A push-in **moves** the camera, so things in front grow faster than things at the back. That's what makes it feel like you're walking in.

- [ ] Looking through the camera, the whole scene fits in the frame
- [ ] Focal Length reads 35 mm

## Part 3 · Keyframe the push-in

| Frame | Location X | Location Y | Location Z |
| --- | --- | --- | --- |
| 1 | 0 m | −14 m | 2 m |
| 120 | 0 m | −7 m | 2 m |

Rotation stays 85°, 0°, 0° the whole time. Only **Location Y** changes.

### 3A · Length of the shot

| Panel | Field | Value |
| --- | --- | --- |
| **Timeline** | Start | 1 |
|  | End | 120 |
| **Output → Format** | Frame Rate | 24 fps |

1. In the **Timeline** (bottom of the window), find the three number boxes on the right: the **current frame** box, then **Start** and **End**. It opens showing **End 250**.

@figure ../../assets/blender/timeline-frame-boxes.png Start and End | The right end of the Timeline: the current frame box, the stopwatch, then Start and End.

2. Click in **End**, type **120** and press **Enter**. The ruler now ends at 120.

@figure ../../assets/blender/timeline-end-120.png End 120 | After: End reads 120.

3. Open **Output Properties** ![Output Properties icon: a printer](../../assets/blender/icon-output-properties.png). Under **Format**, check **Frame Rate** is **24 fps**.

@figure ../../assets/blender/output-format-frame-range.png Frame Range | Output Properties: Frame Rate 24 fps under Format. Frame Range End already reads 120, because it matches the Timeline.


120 frames at 24 frames per second is 5 seconds.

### 3B · Keyframe the start

1. Click **Camera** in the Outliner. The Outliner must show **Camera** highlighted, not another object.
2. Check the blue playhead is on frame **1**. It's the blue tab and line at the left end of the Timeline.

@figure ../../assets/blender/timeline-playhead-frame1.png Playhead on 1 | The blue playhead on frame 1.

3. Hover the mouse over the camera's **Location** fields in the N panel and press **I**. The three fields turn **yellow** and a diamond appears in the Timeline. (Or right-click a field → **Insert Keyframes**.)

@figure ../../assets/blender/n-panel-location-keyed.png Keyed on 1 | After pressing I on frame 1: the three Location fields are yellow. Rotation stays grey because it isn't keyed.

@figure ../../assets/blender/timeline-key-frame1.png Key on frame 1 | The keyframe diamond in the Timeline at frame 1. It's small and sits right on the playhead line, so look closely.


### 3C · Keyframe the end

1. Drag the playhead to frame **120**, or type **120** in the **current frame** box (the first box on the right of the Timeline, left of the stopwatch). ![Timeline frame boxes: current frame 1, Start 1, End 250](../../assets/blender/timeline-frame-boxes.png)

@figure ../../assets/blender/timeline-playhead-frame120.png Playhead on 120 | The playhead on frame 120. The Play buttons are just above it.

2. Type **−7** in **Location Y** and press **Enter**. The field turns **orange**: changed, but not keyed yet. **X** and **Z** are **green**: they're animated, but this frame has no keyframe yet. The camera view jumps closer.

@figure ../../assets/blender/n-panel-location-changed.png Location changed | On frame 120 before pressing I: Y is orange (changed), X and Z are green (animated, no key on this frame). After I, all three turn yellow.

3. Hover over the Location fields and press **I**. They turn yellow and a second diamond appears.

@figure ../../assets/blender/n-panel-location-keyed-120.png Keyed on 120 | After pressing I on frame 120: all three Location fields are yellow.

@figure ../../assets/blender/timeline-key-frame120.png Key on frame 120 | The second keyframe diamond, on frame 120.

4. Stay in camera view and click **Play** ![Play icon](../../assets/blender5.3/svg/icon-play.svg). (Shortcut: Spacebar) Blender jumps back to frame 1 and the camera glides toward the scene, over and over. Click **Pause**.

Watch the start and end: the camera eases in slowly and eases out slowly instead of starting and stopping with a jerk. Blender does that on its own. In Lesson 2 you'll learn to control it.

> **Pick the right one:** If pressing **I** opens a menu instead of turning the fields yellow, your mouse is over the viewport or the Timeline. Press **Esc**, move the mouse onto the **Location** fields and press I again.

- [ ] Diamonds at frames 1 and 120 in the Timeline
- [ ] On Play, the camera view glides closer to the scene and stops

## Part 4 · Render the MP4

### 4A · Use EEVEE

| Render Properties | Value |
| --- | --- |
| Render Engine | EEVEE |

1. Open **Render Properties** ![Render Properties icon: a camera back](../../assets/blender/icon-render-properties.png) (near the top of the Properties editor).
2. Check **Render Engine** says **EEVEE**, at the top of Render Properties. If it says something else, click it and choose **EEVEE**.

@figure ../../assets/blender/render-engine-eevee.png EEVEE | Render Properties with Render Engine set to EEVEE.


EEVEE renders each frame in about a second on the lab laptops, so a 5-second clip is ready in a couple of minutes. Cycles looks more realistic but is much slower, so this series uses EEVEE.

### 4B · Size and video settings

| Output Properties | Field | Value |
| --- | --- | --- |
| **Format** | Resolution X | 1920 px |
|  | Resolution Y | 1080 px |
|  | % (amber) | 50% for tests, 100% for the final |
|  | Frame Rate | 24 fps |
| **Frame Range** | Frame Start | 1 |
|  | End | 120 |
| **Output** | Media Type | **Video** |
| **Encoding** | Container | MPEG-4 |
| **Encoding → Video** | Video Codec | H.264 |
|  | Output Quality (amber) | Medium Quality |

1. Open **Output Properties** ![Output Properties icon: a printer](../../assets/blender/icon-output-properties.png).
2. Check **Resolution X** and **Y** read **1920** and **1080**, and set **%** to **50** for this test. The dark camera border keeps the same shape.

@figure ../../assets/blender/output-properties-tab.png Output tab | Output Properties: the printer tab is highlighted in the icon column on the left. This picture shows % at 100 (the final setting); type 50 for your test render.

3. In the **Output** section, change **Media Type** to **Video**. An **Encoding** section appears underneath.
4. Set **Container** to **MPEG-4** and check the rest matches the table.

@figure ../../assets/blender/output-video-encoding.png Video settings | The Output and Encoding settings: Media Type Video, Container MPEG-4, Video Codec H.264, Output Quality Medium Quality. The path at the top still says /tmp\ — you change it in 4C.


> **Pick the right one:** older Blender versions have no Media Type. There, set **File Format** to **FFmpeg Video**.

### 4C · Name it and render

| Output Properties | Field | Value |
| --- | --- | --- |
| **Output** | Path | `//camera1_pushin_v1_` or your class folder + `camera1_pushin_v1_` |

1. In the **Output** section, find the path box. It starts as `/tmp\`, a hidden system folder you'd never find again.

@figure ../../assets/blender/output-path-default.png Output path before | The Output section before you change it: the path says /tmp\ and the folder icon is on the right.

2. Set where the video goes. Use whichever way you like:
   - **Quick way:** double-click in the path box, select everything (Ctrl+A), type `//camera1_pushin_v1_` and press **Enter**. The two slashes mean "the same folder as my .blend file".
   - **Folder way:** click the folder icon on the right, go to your class folder and click **Accept**. Then click at the end of the path, type `camera1_pushin_v1_` and press **Enter**.
3. Click in the path box once to check the whole path, then press **Esc**. The box only shows the end of a long path, so this is the only way to see the folder part.
4. Choose **Render → Render Animation**. (Shortcut: Ctrl+F12) A render window opens and the frame counter at the top counts up to 120.
5. When it reaches 120, close the render window, open the folder from step 2 and play `camera1_pushin_v1_0001-0120.mp4`. Blender adds the frame numbers (0001-0120) to the end of the name by itself; the `_` at the end of your path keeps them separate.

> **Pick the right one:** use **Render Animation**, not **Render Image**. Render Image (F12) makes one still picture of the current frame only.

- [ ] The render window counted all the way to frame 120
- [ ] Your MP4 plays a 5-second push-in toward the scene

## Extra · Finished early?

Optional. Try one of these, then render it as `camera1_pushin_v2`.

1. **Rise up:** go to frame **1**, hover over the **Rotation** fields and press **I** (they turn yellow at 85°). Go to frame **120**, set **Location Z** to **4 m** and **Rotation X** to **75°**, then press **I** over Location and again over Rotation. The camera lifts and looks down as it moves in.
2. **Lens change:** go to frame **1**, hover over **Focal Length** (35 mm) and press **I**. It turns yellow. Go to frame **120**, set **Focal Length** to **50 mm** and press **I** again. The camera zooms as it moves.

Play each one and compare it with your v1 video.

## Troubleshooting

| Problem | Fix |
| --- | --- |
| The render shows a different view than you set up | Blender is filming through another camera. In **Scene Properties → Scene**, set **Camera** to **Camera** (1B). |
| You moved the view and the camera didn't follow | That's normal. Moving around the viewport doesn't move the camera. Type values in the N panel instead. |
| The camera moved, but another object moved too | You keyframed the wrong object. **Edit → Undo** ![Undo icon: a curved arrow pointing back](../../assets/blender5.3/svg/icon-edit-undo.svg), click **Camera** in the Outliner, and key again. |
| A field stays orange after pressing I | Your mouse wasn't over the fields. Hover on the Location fields and press I again. |
| The camera jumps instead of gliding | One of the keyframes is missing. Check for two diamonds, at 1 and 120. |
| The video is black | The camera is inside an object or facing away. Go to frame 1 and check the camera view. |
| The MP4 isn't in your folder | Click in the path box to see the whole path. With no folder in front of the name, Blender saves it somewhere hard to find. Use `//` (same folder as your saved .blend) or the folder icon, and press **Enter**. |
