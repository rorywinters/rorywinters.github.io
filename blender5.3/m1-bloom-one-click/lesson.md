---
title: Now Easier: Bloom in One Click
program: Blender 5.3
foldintro: yes
blurb: In 5.2, glow needed the Compositing workspace and a Glare node. In 5.3 it's one click in the Compositor tab. Five minutes.
---
A quick before-and-after. You read how it was done in Blender 5.2, then do it the new 5.3 way. These steps are for Blender 5.3.

**Now Easier mini lessons:** [0 Put the Outliner in Your Own Order](../m6-outliner-your-order/) · [1 Type an Exact Size in Edit Mode](../m5-exact-sizes-edit-mode/) · [2 Loop Tools Are Built In](../m2-loop-tools-built-in/) · 3 Bloom in One Click (this lesson) · [4 Fix a Drawn Line Without Changing Modes](../m4-grease-pencil-select-in-draw/) · [5 Delete a Clip Without Leaving a Gap](../m3-ripple-delete/)

### About this lesson

- **Learning objective:** We are learning a faster way to make a glow in Blender 5.3.
- **Prior knowledge:** none needed. The full lesson is [Glow with Scene Effects: Bloom and Vignette](../s05-bloom-vignette-effects/).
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
1 · 5.2 | 6 steps · see the table
Part 2 · The new way
2 · 5.3 | 4 steps · a soft glow shows around the bright object after one click
Extra · Finished early? (optional)
Full lesson | Glow with Scene Effects: Bloom and Vignette
```

## Part 1 · The old way (read only)

| Blender 5.2 (the old way) | Blender 5.3 (the new way) |
| --- | --- |
| Open the **Compositing** workspace | Open the **Compositor** tab in the Properties editor |
| Turn on **Use Nodes** | Click **Add Effect** |
| **Add → Filter → Glare** | Choose **Bloom** |
| Set the Glare type to **Bloom** | Done: the glow shows |
| Connect Render Layers → Glare → Composite |  |
| Render to see it |  |

1. Read the left column. That was the 5.2 workflow: 6 steps.
2. Read the right column. That's 5.3: 4 steps.

- [ ] You can say how many steps each version takes

## Part 2 · The new way

1. Make any object glow: Material → Surface **Emission**, Strength `10`, EEVEE, **Rendered** ![Rendered icon](../../assets/blender5.3/icon-shading-rendered.png) view.
2. Open the **Compositor** tab and click **Add Effect → Bloom**. The glow appears around the bright object.

- [ ] A soft glow shows around the bright object after one click

## Extra · Finished early?

Optional. Do the full lesson: [Glow with Scene Effects: Bloom and Vignette](../s05-bloom-vignette-effects/).

## Troubleshooting

| Problem | Fix |
| --- | --- |
| The new option isn't there | Check **Blender menu → Splash Screen** (the Blender logo at the far left of the top bar) says 5.3. |
| Something else changed | Choose **Edit → Undo** ![Undo icon: a curved arrow pointing back](../../assets/blender5.3/svg/icon-edit-undo.svg) and try the step again. |
