---
title: Now Easier: Delete a Clip Without Leaving a Gap
program: Blender 5.3
foldintro: yes
blurb: In 5.2, deleting a clip from the middle left a gap you closed by hand. In 5.3, Ripple Delete closes it for you. Five minutes.
---
A quick before-and-after. You read how it was done in Blender 5.2, then do it the new 5.3 way. These steps are for Blender 5.3.

**Now Easier mini lessons:** [0 Put the Outliner in Your Own Order](../m6-outliner-your-order/) · [1 Type an Exact Size in Edit Mode](../m5-exact-sizes-edit-mode/) · [2 Loop Tools Are Built In](../m2-loop-tools-built-in/) · [3 Bloom in One Click](../m1-bloom-one-click/) · [4 Fix a Drawn Line Without Changing Modes](../m4-grease-pencil-select-in-draw/) · 5 Delete a Clip Without Leaving a Gap (this lesson)

### About this lesson

- **Learning objective:** We are learning a faster way to cut a clip out of a timeline in Blender 5.3.
- **Prior knowledge:** none needed. The full lesson is [Ripple Editing in the Video Sequencer](../s07-ripple-editing/).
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
2 · 5.3 | 3 steps · two strips sit end to end with no black gap
Extra · Finished early? (optional)
Full lesson | Ripple Editing in the Video Sequencer
```

## Part 1 · The old way (read only)

| Blender 5.2 (the old way) | Blender 5.3 (the new way) |
| --- | --- |
| Click the middle strip and **Strip → Delete** | Click the middle strip |
| Box-select every strip to its right | **Strip → Ripple Delete** (Shortcut: Shift+X) |
| **Strip → Transform → Move** them left | Done: no gap |
| Snap them to the end of the first strip |  |

1. Read the left column. That was the 5.2 workflow: 4 steps.
2. Read the right column. That's 5.3: 3 steps.

- [ ] You can say how many steps each version takes

## Part 2 · The new way

1. **File → New → Video Editing**. Add three **Color** strips end to end (**Add → Color**).
2. Click the middle strip and choose **Strip → Ripple Delete**. The third strip slides left; no gap is left.

- [ ] Two strips sit end to end with no black gap

## Extra · Finished early?

Optional. Do the full lesson: [Ripple Editing in the Video Sequencer](../s07-ripple-editing/).

## Troubleshooting

| Problem | Fix |
| --- | --- |
| The new option isn't there | Check **Blender menu → Splash Screen** (the Blender logo at the far left of the top bar) says 5.3. |
| Something else changed | Choose **Edit → Undo** ![Undo icon: a curved arrow pointing back](../../assets/blender5.3/svg/icon-edit-undo.svg) and try the step again. |
