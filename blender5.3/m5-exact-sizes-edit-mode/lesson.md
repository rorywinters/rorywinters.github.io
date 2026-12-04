---
title: Now Easier: Type an Exact Size in Edit Mode
program: Blender 5.3
foldintro: yes
blurb: In 5.2, Edit Mode showed no size for what you selected, so you scaled and guessed. In 5.3 you type the size. Five minutes.
---
A quick before-and-after. You read how it was done in Blender 5.2, then do it the new 5.3 way. These steps are for Blender 5.3.

**Now Easier mini lessons:** [0 Put the Outliner in Your Own Order](../m6-outliner-your-order/) · 1 Type an Exact Size in Edit Mode (this lesson) · [2 Loop Tools Are Built In](../m2-loop-tools-built-in/) · [3 Bloom in One Click](../m1-bloom-one-click/) · [4 Fix a Drawn Line Without Changing Modes](../m4-grease-pencil-select-in-draw/) · [5 Delete a Clip Without Leaving a Gap](../m3-ripple-delete/)

### About this lesson

- **Learning objective:** We are learning a faster way to make part of a model an exact size in Blender 5.3.
- **Prior knowledge:** none needed. The full lesson is [Exact Sizes in Edit Mode and Snapping to Origins](../s03-edit-dimensions-snap-origin/).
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
2 · 5.3 | 4 steps · the cube's top face is exactly 0.5 m wide
Extra · Finished early? (optional)
Full lesson | Exact Sizes in Edit Mode and Snapping to Origins
```

## Part 1 · The old way (read only)

| Blender 5.2 (the old way) | Blender 5.3 (the new way) |
| --- | --- |
| Select the face in Edit Mode | Select the face in Edit Mode |
| **Mesh → Transform → Scale** and guess | Sidebar **Item → Dimensions** |
| Measure with the ruler tool | Type `0.5` in **X** |
| Scale again until it's right | Done |

1. Read the left column. That was the 5.2 workflow: 4 steps.
2. Read the right column. That's 5.3: 4 steps.

- [ ] You can say how many steps each version takes

## Part 2 · The new way

1. **File → New → General**, click the cube, **Edit Mode** ![Edit Mode icon](../../assets/blender5.3/svg/icon-mode-edit.svg), then click only the top face (face select).
2. In the Sidebar **Item** tab, type `0.5` in **Dimensions X** and **Y**. The top shrinks to exactly 0.5 m, making a pyramid-like block.

- [ ] The cube's top face is exactly 0.5 m wide

## Extra · Finished early?

Optional. Do the full lesson: [Exact Sizes in Edit Mode and Snapping to Origins](../s03-edit-dimensions-snap-origin/).

## Troubleshooting

| Problem | Fix |
| --- | --- |
| The new option isn't there | Check **Blender menu → Splash Screen** (the Blender logo at the far left of the top bar) says 5.3. |
| Something else changed | Choose **Edit → Undo** ![Undo icon: a curved arrow pointing back](../../assets/blender5.3/svg/icon-edit-undo.svg) and try the step again. |
