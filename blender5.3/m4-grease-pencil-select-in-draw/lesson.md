---
title: Now Easier: Fix a Drawn Line Without Changing Modes
program: Blender 5.3
foldintro: yes
blurb: In 5.2, moving one Grease Pencil line meant switching to Edit Mode and back. In 5.3 you select it right in Draw Mode. Five minutes.
---
A quick before-and-after. You read how it was done in Blender 5.2, then do it the new 5.3 way. These steps are for Blender 5.3.

**Now Easier mini lessons:** [0 Put the Outliner in Your Own Order](../m6-outliner-your-order/) · [1 Type an Exact Size in Edit Mode](../m5-exact-sizes-edit-mode/) · [2 Loop Tools Are Built In](../m2-loop-tools-built-in/) · [3 Bloom in One Click](../m1-bloom-one-click/) · 4 Fix a Drawn Line Without Changing Modes (this lesson) · [5 Delete a Clip Without Leaving a Gap](../m3-ripple-delete/)

### About this lesson

- **Learning objective:** We are learning a faster way to move a line you drew in Blender 5.3.
- **Prior knowledge:** none needed. The full lesson is [Grease Pencil: Fix Lines Without Leaving Draw Mode](../s15-grease-pencil-edit-while-drawing/).
- **File you need:** none
- **Time:** about 5 minutes

### Success criteria

- I can explain how the old 5.2 way worked.
- I can do it the new 5.3 way.

### Key vocabulary

| Word | Meaning |
| --- | --- |
| **Workflow** | The steps you follow to get something done. Fewer steps means a faster workflow. |

### Colour key

| Colour | Meaning |
| --- | --- |
| Green | Safe to change. No real effect on speed. |
| Amber | Raises the load a little. Fine at the values given. |
| Red | Use with caution. Big effect on speed or memory. |

This lesson has no amber or red settings.

```brief
Part 1 · The old way (read only)
1 · 5.2 | 4 steps · see the table
Part 2 · The new way
2 · 5.3 | 4 steps · you moved a ray and drew another without changing modes
Extra · Finished early? (optional)
Full lesson | Grease Pencil: Fix Lines Without Leaving Draw Mode
```

## Part 1 · The old way (read only)

| Blender 5.2 (the old way) | Blender 5.3 (the new way) |
| --- | --- |
| **Mode → Edit Mode** | Click the **Box** select tool (Draw Mode) |
| Select the line's points | Drag a box over the line |
| Move it | **Stroke → Transform → Move** |
| **Mode → Draw Mode** to keep drawing | Click **Draw** and keep going |

1. Read the left column. That was the 5.2 workflow: 4 steps.
2. Read the right column. That's 5.3: 4 steps.

- [ ] You can say how many steps each version takes

## Part 2 · The new way

1. **File → New → 2D Animation**. With the **Draw** tool, draw a sun and three rays.
2. Click **Box** select, drag over one ray, choose **Stroke → Transform → Move** and move it. Click **Draw** and add a fourth ray, all in Draw Mode.

- [ ] You moved a ray and drew another without changing modes

## Extra · Finished early?

Optional. Do the full lesson: [Grease Pencil: Fix Lines Without Leaving Draw Mode](../s15-grease-pencil-edit-while-drawing/).

## Troubleshooting

| Problem | Fix |
| --- | --- |
| The new option isn't there | Check **Blender menu → Splash Screen** (the Blender logo at the far left of the top bar) says 5.3. |
| Something else changed | Choose **Edit → Undo** ![Undo icon: a curved arrow pointing back](../../assets/blender5.3/svg/icon-edit-undo.svg) and try the step again. |
