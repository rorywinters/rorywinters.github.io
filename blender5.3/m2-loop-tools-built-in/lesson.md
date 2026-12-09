---
title: Now Easier: Loop Tools Are Built In
program: Blender 5.3
foldintro: yes
blurb: In 5.2, To Circle and its friends came from an add-on you had to download and switch on. In 5.3 they're part of Blender. Five minutes.
---
A quick before-and-after. You read how it was done in Blender 5.2, then do it the new 5.3 way. These steps are for Blender 5.3.

**Now Easier mini lessons:** [0 Put the Outliner in Your Own Order](../m6-outliner-your-order/) · [1 Type an Exact Size in Edit Mode](../m5-exact-sizes-edit-mode/) · 2 Loop Tools Are Built In (this lesson) · [3 Bloom in One Click](../m1-bloom-one-click/) · [4 Fix a Drawn Line Without Changing Modes](../m4-grease-pencil-select-in-draw/) · [5 Delete a Clip Without Leaving a Gap](../m3-ripple-delete/)

### About this lesson

- **Learning objective:** We are learning a faster way to round off an edge loop in Blender 5.3.
- **Prior knowledge:** none needed. The full lesson is [Round Windows with Built-in Loop Tools](../s04-round-window-looptools/).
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
2 · 5.3 | 4 steps · the plane's outer edge is a circle with no add-on installed
Extra · Finished early? (optional)
Full lesson | Round Windows with Built-in Loop Tools
```

## Part 1 · The old way (read only)

| Blender 5.2 (the old way) | Blender 5.3 (the new way) |
| --- | --- |
| Download and install the Loop Tools add-on | Nothing to install |
| Switch the add-on on | Select the loop in Edit Mode |
| Close the settings | **Edit → Menu Search** → `circle` → **To Circle** |
| Select the loop, right-click → **LoopTools → Circle** | Done: the loop is round |

1. Read the left column only; don't do it. Our lessons never use add-ons. That was the 5.2 workflow: 4 steps.
2. Read the right column. That's 5.3: 4 steps.

- [ ] You can say how many steps each version takes

## Part 2 · The new way

1. Add a **Plane**, switch to **Edit Mode** ![Edit Mode icon](../../assets/blender5.3/svg/icon-mode-edit.svg), choose **Select → All** (Shortcut: A), then **Edge → Subdivide** with **Number of Cuts** `3`.
2. Choose **Select → Select Loops → Select Boundary Loop**, then **Edit → Menu Search**, type `circle` and click **To Circle**. The square edge becomes a circle.

- [ ] The plane's outer edge is a circle with no add-on installed

## Extra · Finished early?

Optional. Do the full lesson: [Round Windows with Built-in Loop Tools](../s04-round-window-looptools/).

## Troubleshooting

| Problem | Fix |
| --- | --- |
| The new option isn't there | Check **Blender menu → Splash Screen** (the Blender logo at the far left of the top bar) says 5.3. |
| Something else changed | Choose **Edit → Undo** ![Undo icon: a curved arrow pointing back](../../assets/blender5.3/svg/icon-edit-undo.svg) and try the step again. |
