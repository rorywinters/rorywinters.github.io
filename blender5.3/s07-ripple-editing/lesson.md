---
title: Ripple Editing in the Video Sequencer
program: Blender 5.3
foldintro: yes
blurb: Blender 5.3's Video Sequencer closes gaps for you. Use colour strips as stand-in clips, ripple delete one, then cut a section out with the rewritten Blade tool. About 12 minutes.
---
When you delete a clip from the middle of a video, you usually want everything after it to slide back so there's no gap. That's **ripple editing**, and it's new in Blender 5.3's Video Sequencer. You practise on coloured strips, so you need no video files. These steps are for Blender 5.3.

**The Blender 5.3 series:** [Interface 0 · Make an H Two Different Ways](../s01-sidebar-search-outliner/) · [Interface 1 · Create a Snowman: the Move, Scale and Transform Tools](../b01-snowman/) · [Rigging 0 · A Swaying Candle Flame](../r00-candle-flame/) · [Rigging 1 · An Inflatable Tube Man](../r01-tube-man/) · [Rigging 2 · A Swimming Piranha](../r02-piranha-swim/) · [Rigging 3 · A Walking Spider](../r03-spider-walk/) · [Rigging 4 · Spider Control Circles](../r04-spider-control-circles/) · [Rigging 5 · Linked Legs: the Spider Walks in a Straight Line](../r05-spider-linked-legs-walk/) · [Interface and Modelling 0 · The New Quad Sphere](../s02-quad-sphere/) · [Interface and Modelling 1 · Exact Sizes in Edit Mode and Snapping to Origins](../s03-edit-dimensions-snap-origin/) · [Interface and Modelling 2 · Round Windows with Built-in Loop Tools](../s04-round-window-looptools/) · [Interface and Modelling 3 · Sticky Notes for Your Nodes: the Comment Node](../s11-comment-node-notes/) · [Effects and Editing 0 · Glow with Scene Effects: Bloom and Vignette](../s05-bloom-vignette-effects/) · [Effects and Editing 1 · A Film Look: Grain, Chromatic Aberration and Effect Order](../s06-film-look-effect-order/) · [Effects and Editing 2 · Make Your Own Scene Effect](../s20-make-your-own-scene-effect/) · Effects and Editing 3 · Ripple Editing in the Video Sequencer (this lesson) · [Grease Pencil Drawing 0 · Grease Pencil: Fix Lines Without Leaving Draw Mode](../s15-grease-pencil-edit-while-drawing/) · [Grease Pencil Drawing 1 · Grease Pencil: The Carver Cookie Cutter](../s16-grease-pencil-carver/) · [Grease Pencil Drawing 2 · Grease Pencil: Fill Many Spaces and Gradient Colours](../s17-grease-pencil-multi-fill-gradient/) · [Cameras, Light and Shading 0 · Clay Renders with Ray-Traced Shadows in Solid Mode](../s12-clay-shadows-solid-mode/) · [Cameras, Light and Shading 1 · A Sunset with the Sky Texture Sun](../s13-sunset-sky-sun-disc/) · [Cameras, Light and Shading 2 · Real-Time Cycles with the DLSS Denoiser](../s14-realtime-cycles-dlss/) · [Cameras, Light and Shading 3 · Fisheye and 360° Shots in EEVEE](../s08-eevee-fisheye-360/) · [Cameras, Light and Shading 4 · A Rainbow Prism with Glass Dispersion](../s09-glass-dispersion-rainbow/) · [Cameras, Light and Shading 5 · Frosted, Streaky Glass with Anisotropy](../s18-frosted-streaky-glass/) · [Cameras, Light and Shading 6 · Cartoon Shading with Material Lighting Nodes](../s10-toon-shading-light-nodes/) · [Animation 0 · Copy Animation from One Object to Another](../s19-copy-world-space-animation/) · [Animation 1 · Fix a Flipping Spin by Converting Rotation Modes](../s21-convert-rotation-modes/) · [Animation 2 · Spell Book 1 (Simple): Open the Cover and Light the Words](../s23-spell-book-open-glow/) · [Animation 3 · Spell Book 2 (Intermediate): Writing That Lights Up Letter by Letter](../s24-spell-book-write-on/) · [Animation 4 · Spell Book 3 (Expert): One Magic Dial, Drivers and a Rising Rune Circle](../s25-spell-book-magic-drivers/) · [Simulation and Geometry Nodes 0 · Waving Canadian Flag](../b02-waving-canadian-flag/)

### About this lesson

- **Learning objective:** We are learning to remove clips and sections from a timeline without leaving gaps.
- **Prior knowledge:** [A Film Look](../s06-film-look-effect-order/) (Blender 5.3), and [Video Editing Basics](../../blender/lesson-04-video-editing-basics/) helps (strips, the Sequencer)
- **File you need:** none. Start a new Video Editing file.
- **Time:** about 12 minutes

### Success criteria

- I can add three colour strips in a row as stand-in clips.
- I can ripple delete the middle strip so the gap closes.
- I can cut a section out with the Blade tool and close the gap.

### Key vocabulary

| Word | Meaning |
| --- | --- |
| **Strip** | One clip on the Sequencer timeline: a video, a sound, an image or a colour. |
| **Channel** | One row of the timeline. Strips on higher channels show on top. |
| **Ripple delete** | Deleting strips and sliding everything after them back to close the gap. |
| **Blade** | The tool that cuts a strip into pieces. |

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
| **Sequencer** timeline | The long strip area in the Video Editing workspace |
| **Add** and **Strip** menus | Sequencer header, top-left |
| **Toolbar** | Left edge of the Sequencer. **View → Tool Settings** if it's hidden. |
| **Overlap Mode** | Sequencer header, the choice for what happens when strips overlap |

```brief
Part 1 · Three stand-in clips
1 · Strips | File → New → Video Editing · Add → Color ×3 | Red 1–48 · Green 49–96 · Blue 97–144
Part 2 · Ripple delete
2 · Delete | Click Green · Strip → Ripple Delete (Shift+X) | Blue slides to 49
Part 3 · Blade out a section
3A · Undo | Edit → Undo · all three back
3B · Cut | Blade tool · box over frames 60–80 · Remove Gaps on | the strips close up
Extra · Finished early? (optional)
Overlap mode | Header Overlap Mode → Shuffle · then Overwrite · drag a strip onto another
```

## Part 1 · Three stand-in clips

| Colour strip | Start | End | Colour |
| --- | --- | --- | --- |
| 1 | `1` | `48` | **#E03A3A** |
| 2 | `49` | `96` | **#3AB54A** |
| 3 | `97` | `144` | **#3A6FE0** |

1. Choose **File → New → Video Editing**. The Video Editing workspace opens.
2. Choose **Add → Color**. A colour strip appears at the playhead. In the strip's **Strip** sidebar (right side), set its start and length so it runs from frame 1 to 48, and set its colour.
3. Add two more colour strips and set them from the table, so the three sit end to end on channel 1.
4. Play with the **Play** ![Play icon](../../assets/blender5.3/svg/icon-play.svg) button. The preview shows red, then green, then blue, each for 2 seconds.

- [ ] Red, green and blue strips sit end to end, frames 1–144

## Part 2 · Ripple delete

1. Click the green strip.
2. Choose **Strip → Ripple Delete**. (Shortcut: Shift+X) The green strip disappears and the blue strip slides left to start at frame 49. No gap is left.
3. Play: red then straight into blue.

Plain **Delete** would leave a 2-second black gap where the green was. Ripple Delete closes it.

- [ ] The blue strip now starts right where the red one ends

## Part 3 · Blade out a section

### 3A · Get all three back

1. Choose **Edit → Undo** ![Undo icon: a curved arrow pointing back](../../assets/blender5.3/svg/icon-edit-undo.svg) until the green strip is back where it was.

### 3B · Cut out frames 60–80

1. Click the **Blade** tool in the toolbar (left edge).
2. In its tool settings, turn on **Remove Gaps**.
3. Drag a box across the green strip from frame 60 to frame 80. That piece is cut out, and everything after it slides left to close the gap.
4. Play: the green part is now shorter, with no black gap.

- [ ] The green strip is shorter and nothing has a gap after it

## Extra · Finished early?

Optional. Find **Overlap Mode** in the Sequencer header. Try **Shuffle**, then **Overwrite**, dragging the blue strip onto the red one each time. Notice which mode moves strips out of the way and which one cuts into them.

## Troubleshooting

| Problem | Fix |
| --- | --- |
| No Ripple Delete in the Strip menu | Check Blender 5.3. Right-click the strip to see the context menu too. |
| A black gap was left | You used plain Delete. Undo and use Ripple Delete. |
| The Blade cut but left a gap | Turn on **Remove Gaps** in the Blade tool settings. |
| Colour strips are all grey | Set **Color** in the strip's sidebar. |
