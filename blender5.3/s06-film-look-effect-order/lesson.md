---
title: A Film Look: Grain, Chromatic Aberration and Effect Order
program: Blender 5.3
blurb: Build a four-effect stack in Blender 5.3's Compositor tab, then reorder and switch effects off to see why order matters. About 12 minutes.
---
Scene Effects work like a modifier stack: the picture goes through the effects from top to bottom. You add **Film Grain** and **Chromatic Aberration** to your glowing balls, then move effects up and down and switch them off to see what each one does. These steps are for Blender 5.3.

- **Learning objective:** We are learning to build and order a stack of effects to get a look we choose.
- **Prior knowledge:** [Glow with Scene Effects](../s05-bloom-vignette-effects/) (the glowing-balls file, Bloom, Vignette, the Compositor tab)
- **File you need:** your saved file from Lesson 4 (or make the three glowing balls again)
- **Time:** about 12 minutes

### Success criteria

- I can add Film Grain and Chromatic Aberration to the stack.
- I can switch an effect off and on to compare.
- I can move effects in the stack and explain why the result changed.

### Key vocabulary

| Word | Meaning |
| --- | --- |
| **Film Grain** | Tiny speckles like old film, so a clean render looks less computer-made. |
| **Chromatic Aberration** | Red and blue colour fringes near the edges, like a cheap camera lens. |
| **Stack order** | The order effects run in. The top one runs first and the next one works on its result. |

**The Blender 5.3 series:** [0 Sidebar search and Outliner sorting](../s01-sidebar-search-outliner/) · [1 Quad Sphere](../s02-quad-sphere/) · [2 Edit Mode sizes and snapping](../s03-edit-dimensions-snap-origin/) · [3 Loop Tools round window](../s04-round-window-looptools/) · [4 Bloom and Vignette](../s05-bloom-vignette-effects/) · 5 Film look and effect order (this lesson) · [6 Ripple editing](../s07-ripple-editing/) · [7 Fisheye and 360°](../s08-eevee-fisheye-360/) · [8 Glass dispersion rainbow](../s09-glass-dispersion-rainbow/) · [9 Toon shading with light nodes](../s10-toon-shading-light-nodes/)

| Colour | Meaning |
| --- | --- |
| Green | Safe to change. No real effect on speed. |
| Amber | Raises the load a little. Fine at the values given. |
| Red | Use with caution. Big effect on speed or memory. |

This lesson has no amber or red settings.

### Where things are

Same places as in [Lesson 4](../s05-bloom-vignette-effects/). Each effect in the list has an eye (on/off) and can be dragged or moved with the up/down arrows beside the list.

```brief
Part 1 · Add two more effects
1 · Add | Compositor tab → Add Effect → Film Grain · Add Effect → Chromatic Aberration | 4 effects listed
Part 2 · Compare on and off
2 · Eyes | Click each effect's eye off and on | note what each one does
Part 3 · Change the order
3A · Move | Drag Vignette to the top | corners change?
3B · Test | Move Film Grain above Bloom | grain glows? · put it back last
3C · Save | F12 · Image → Save As film_look.png
Extra · Finished early? (optional)
Your own look | Stack of 3 of your choice · save my_look.png
```

## Part 1 · Add two more effects

1. Open your Lesson 4 file. Check **Rendered** shading is on.
2. In the **Compositor** tab, click **Add Effect → Film Grain**. Fine speckles appear over the picture.
3. Click **Add Effect → Chromatic Aberration**. Coloured fringes appear near the edges of the balls.
4. The list now has four effects: **Bloom**, **Vignette**, **Film Grain**, **Chromatic Aberration**.

- [ ] Four effects are in the Compositor tab list

## Part 2 · Compare on and off

| Effect | What to look for when you switch it off |
| --- | --- |
| Bloom | The soft glow vanishes |
| Vignette | The corners get brighter |
| Film Grain | The speckles disappear |
| Chromatic Aberration | The colour fringes disappear |

1. Click the eye beside **Bloom** to switch it off. Watch the viewport, then switch it back on.
2. Do the same for each effect, one at a time.

- [ ] You switched each effect off and back on and saw what it does

## Part 3 · Change the order

### 3A · Move the Vignette

1. Drag **Vignette** to the top of the list (or use the up arrow). Look at the corners: Bloom now runs after the darkening, so the glow can spread into the dark corners again.

### 3B · Order really matters

1. Move **Film Grain** above **Bloom**. The grain speckles on the bright balls now get bloomed too, so the glow looks blotchy.
2. Move **Film Grain** back to the bottom, and **Vignette** back to second. Grain is usually last, so it sits on top of everything like real film.

### 3C · Save the look

1. Choose **Render → Render Image**, then **Image → Save As** and name it `film_look.png`.

- [ ] Moving effects changed the picture
- [ ] **film_look.png** is saved with grain on top of everything

## Extra · Finished early?

Optional. Make your own look from any three effects in any order. Save it as `my_look.png` and tell a classmate which order you chose and why.

## Troubleshooting

| Problem | Fix |
| --- | --- |
| No speckles show | Zoom the viewport in; grain is fine. Or check its eye is on. |
| Can't drag effects | Use the up/down arrows beside the list. |
| The picture looks the same after reordering | Some pairs don't affect each other. Try Film Grain and Bloom. |
| Effects missing after reopening | Save the file (**File → Save**) after building the stack. |
