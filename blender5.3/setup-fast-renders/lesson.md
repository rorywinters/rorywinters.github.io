---
title: Set Up Blender for Fast Renders
program: Blender 5.3
foldintro: yes
blurb: Make Cycles render on the laptop's NVIDIA RTX graphics card instead of the slow processor. Do this once on your laptop before your first render. About 10 minutes.
---
Your Room 56 laptop has two graphics chips: a small Intel one for everyday work, and a powerful **NVIDIA GeForce RTX** card for games and 3D. Out of the box, Blender's **Cycles** renderer uses the laptop's processor (CPU), which is slow. These settings make it use the RTX card instead, so renders that took minutes take seconds. These steps are for Blender 5.3 on the Room 56 computers.

| Computer | Graphics card | Processor (CPU) |
| --- | --- | --- |
| MSI laptops | **NVIDIA GeForce RTX 5070 Ti** | Intel Core Ultra (HX) |
| The 3 desktops | **NVIDIA GeForce RTX 5060 Ti** | Intel Core Ultra 7 265 |

**Laptops:** keep yours plugged into its big power adapter. On battery the graphics card slows right down.

**Your own account:** these settings are saved for whoever is logged in. Do this lesson while logged in as you.

### About this lesson

- **Learning objective:** We are learning to set Blender up so Cycles renders on the graphics card.
- **Prior knowledge:** none. Do this before your first Cycles render.
- **File you need:** none. You start a new General file.
- **Time:** about 10 minutes

### Success criteria

- I can tell Windows to run Blender on the NVIDIA card.
- I can switch Cycles to the RTX card with OptiX in Preferences.
- I can set a file to render with GPU Compute and denoise on the RTX card.

### Key vocabulary

| Word | Meaning |
| --- | --- |
| **CPU** | The laptop's main processor. It can render, but slowly. |
| **GPU** | The graphics card. It renders much faster. |
| **Cycles** | Blender's realistic renderer. It traces light rays, so it is slow without a GPU. |
| **OptiX** | NVIDIA's way of letting Blender use an RTX card. It uses the card's ray tracing hardware, so it is the fastest choice. |
| **Denoise** | Cleans the grainy speckles out of a render, so you need fewer samples. |
| **Startup file** | The file Blender opens every time you choose General. Settings saved in it are there in every new file. |

### Where things are

| Thing | Where on the screen |
| --- | --- |
| **Preferences** ![Preferences icon](../../assets/blender5.3/icon-preferences.png) | Top bar: **Edit → Preferences** |
| **Properties** editor | Bottom-right of the window. Its tabs run down its left edge. |
| **Render** tab ![Render tab: the back of a camera](../../assets/blender5.3/icon-tab-render.png) | Properties editor, near the top of the tabs |
| **Windows Settings** | Windows **Start** button ![Windows Start button](../../assets/windows/icon-start.png) → **Settings** ![Windows Settings gear](../../assets/windows/icon-settings.png) |

### The settings

| Where | Setting | Value |
| --- | --- | --- |
| Windows → Graphics | blender.exe | **High performance** (NVIDIA) |
| Preferences → System | Cycles Render Devices | **OptiX**, RTX card ticked, everything else unticked |
| Render tab | Render Engine | **Cycles** |
| Render tab | Device | **GPU Compute** |
| Render tab → Sampling → Render | Denoise · Denoiser · Use GPU | ticked · **OpenImageDenoise** · ticked |
| Render tab → Sampling → Viewport | Denoise · Denoiser | ticked · **DLSS** |

**Quick notes:** Parts 1 and 2 are done once per laptop. Part 3 is saved in the file, so Part 4 saves it into the startup file to make every new file start that way.

```brief
Part 1 · Windows: run Blender on the RTX card
1 · Graphics | Start → Settings → System → Display → Graphics · Add desktop app → blender.exe · GPU preference → High performance
Part 2 · Blender Preferences
2A · Open | Edit → Preferences → System
2B · OptiX | Cycles Render Devices → OptiX · tick RTX · untick the rest
Part 3 · This file's render settings
3A · Engine | Render tab → Render Engine Cycles · Device GPU Compute
3B · Render denoise | Sampling → Render → Denoise ticked · OpenImageDenoise · Use GPU
3C · Viewport denoise | Sampling → Viewport → Denoise ticked · DLSS
Good to know · Which denoiser
Info | DLSS while you work · OpenImageDenoise for the final render
Part 4 · Keep it for every new file
4 · Startup | File → Defaults → Save Startup File
Part 5 · Test it
5 · Render | Render → Render Image · Task Manager → GPU busy
Part 6 · Laptops only (optional)
6 · Discrete | MSI Center → Features → GPU Switch → Discrete Graphics Mode · restart
```

## Part 1 · Tell Windows to run Blender on the RTX card

Close Blender first if it is open.

1. Click the Windows **Start** button ![Windows Start button: four blue squares](../../assets/windows/icon-start.png) and choose **Settings** ![Windows Settings: a grey gear](../../assets/windows/icon-settings.png). The Settings window opens.
2. Click **System** ![Windows System icon: a blue screen](../../assets/windows/icon-system.png), then **Display** ![Windows Display icon: a laptop outline](../../assets/windows/icon-display.png), then scroll down and click **Graphics** ![Windows Graphics icon: a graphics card](../../assets/windows/icon-graphics.png). A list of apps appears.
3. Under **Custom settings for applications**, type `blender` in **Search this list**. If **Blender** shows up, skip to step 7.

![The Windows Graphics page: Search this list, and the Add desktop app button](../../assets/windows/shots/graphics-page-add-app.png)

4. If it isn't there, click **Add desktop app** ![Add desktop app button](../../assets/windows/icon-add-desktop-app.png). A file window opens. Go to **This PC → Windows (C:) → Program Files → Blender Foundation**. Three folders show.

![Inside Blender Foundation: folders for Blender 5.1, 5.2 and 5.3. Open Blender 5.3](../../assets/windows/shots/add-app-blender-versions.png)

5. Open **Blender 5.3**. (The laptops also have 5.1 and 5.2, and each has its own blender. If you still use 5.2 for other lessons, add it the same way later.)
6. Click **blender**, the big Application (about 124 MB), not **blender-launcher**. Click **Add**. Blender appears in the list.

![Inside the Blender 5.3 folder: blender (Application, about 124 MB) selected, not blender-launcher](../../assets/windows/shots/add-app-blender-exe.png)

![Blender added to the Graphics list, with its path to Blender 5.3 blender.exe](../../assets/windows/shots/graphics-blender-added.png)

7. Click **Blender** in the list (or the **⌄** arrow at its right end). Its settings open under it, and **GPU preference** says **Let Windows decide**.

![Blender's settings opened: GPU preference says Let Windows decide](../../assets/windows/shots/graphics-blender-gpu-preference.png)

8. Click the **GPU preference** box and choose **High Performance (NVIDIA GeForce RTX …)**. Don't pick **Power Saving (Intel Graphics)**: that's the small, slow chip. The NVIDIA card's name now shows in the box. Leave the other settings as they are.

![The GPU preference choices: Let Windows decide, Power Saving (Intel Graphics), and High Performance (NVIDIA GeForce RTX)](../../assets/windows/shots/graphics-gpu-preference-choices.png)

9. Windows says you'll need to restart the app to see your changes. Blender is already closed, so this is done.

- [ ] Blender is in the Graphics list
- [ ] It says High performance, with the NVIDIA card's name

## Part 2 · Switch Cycles to the RTX card

### 2A · Open Preferences

1. Double-click the **Blender 5.3** shortcut ![Blender 5.3 desktop shortcut](../../assets/blender5.3/icon-desktop-shortcut.png). On the splash screen, under **New File**, click **General**.
2. Choose **Edit → Preferences** ![Preferences icon](../../assets/blender5.3/icon-preferences.png). The Preferences window opens.
3. Click **System** in the list on the left. The system settings show on the right.

### 2B · Pick OptiX

Your laptop may already be set up this way. If OptiX is already highlighted and only the RTX card is ticked, just check it and move on to step 4.

1. Near the top, under **Cycles Render Devices**, click **OptiX**. A list of devices appears under it.
2. Tick the **NVIDIA GeForce RTX** card (**5070 Ti** on a laptop, **5060 Ti** on a desktop).
3. If anything else is ticked (the CPU, such as **Intel Core Ultra 7**, or Intel graphics), untick it. Only the RTX card is ticked now.

![Preferences → System: Cycles Render Devices set to OptiX, NVIDIA GeForce RTX 5060 Ti ticked, Intel Core Ultra 7 265 unticked](../../assets/blender5.3/shots/preferences-system-cycles-optix.png)

4. Blender saves Preferences by itself. To be sure, click the small **☰** button ![The three-line button](../../assets/blender5.3/icon-preferences-save-load.png) in the very bottom left corner of the Preferences window, under the list. (Not the **Save & Load** item in the list: that's a different page.) A short menu opens: if **Auto-Save Preferences** has a tick, you're done; if not, choose **Save Preferences**.

![The Preferences window: the small three-line button is in the very bottom left corner, under the list](../../assets/blender5.3/shots/preferences-save-load-page.png)

![The menu that opens: Auto-Save Preferences ticked, then Save Preferences, Revert to Saved Preferences and Load Factory Preferences](../../assets/blender5.3/shots/preferences-menu-auto-save.png)
5. Close the Preferences window.

- [ ] OptiX is highlighted under Cycles Render Devices
- [ ] Only the NVIDIA GeForce RTX card is ticked

## Part 3 · Set this file to render on the GPU

### 3A · Render engine and device

1. In the **Properties** editor, click the **Render** tab ![Render tab: the back of a camera](../../assets/blender5.3/icon-tab-render.png). The render settings show.
2. Set **Render Engine** to **Cycles**. New settings appear under it, including **Device**.
3. **Device** probably says **CPU**. Change it to **GPU Compute**.

![The Render tab with Render Engine Cycles and Device still on CPU. Change Device to GPU Compute](../../assets/blender5.3/shots/render-tab-cycles-cpu.png)

![The Device list open: CPU and GPU Compute. Pick GPU Compute](../../assets/blender5.3/shots/render-device-choices.png)

![Done: Render Engine Cycles, Device GPU Compute](../../assets/blender5.3/shots/render-cycles-gpu-compute.png)

### 3B · Denoise the final render

1. Under **Sampling → Render**, find **Denoise**. Its box is usually ticked already. If not, tick it.

![Sampling → Render: Noise Threshold, Max Samples, Min Samples, Time Limit, then Denoise (ticked, closed)](../../assets/blender5.3/shots/render-sampling-render-denoise-closed.png)

2. Click the **>** arrow beside **Denoise** (the one under **Render**, not the one under Viewport) to open it. Its settings show.
3. Set **Denoiser** to **OpenImageDenoise**. It gives the cleanest final picture.
4. **Use GPU** starts **unticked**. Tick it, so the denoiser runs on the RTX card and stays fast. Leave **Passes**, **Prefilter** and **Quality** as they are.

![Render Denoise: OpenImageDenoise, Passes Albedo and Normal, Prefilter Accurate, Quality High, and Use GPU still unticked. Tick Use GPU](../../assets/blender5.3/shots/render-denoise-oidn-use-gpu-off.png)

![Done: OpenImageDenoise with Use GPU ticked](../../assets/blender5.3/shots/render-denoise-oidn-use-gpu-on.png)

### 3C · Denoise the viewport

There's a second **Denoise** higher up, under **Sampling → Viewport**. It cleans the picture in Rendered view while you work. It has a **Start Sample** setting, which is how you can tell it apart.

1. Tick **Denoise** under **Viewport**, then click its **>** arrow. Its settings show.
2. Set **Denoiser** to **DLSS**. NVIDIA's DLSS cleans the moving view almost instantly on the RTX card. ([Real-Time Cycles with the DLSS Denoiser](../s14-realtime-cycles-dlss/) shows it in a race.)

![The Viewport Denoiser list: Automatic, OptiX, OpenImageDenoise and DLSS. Pick DLSS here](../../assets/blender5.3/shots/viewport-denoiser-choices.png)

3. An **Upscale Mode** setting appears under it. Leave it on **Balanced**. (DLSS draws the view a bit smaller and sharpens it back up. If the view looks soft, try **Quality**.)

![Viewport Denoise set: Denoiser DLSS, Upscale Mode Balanced](../../assets/blender5.3/shots/viewport-denoise-dlss.png)

- [ ] Render Engine says Cycles and Device says GPU Compute
- [ ] Render Denoise: OpenImageDenoise, with Use GPU ticked
- [ ] Viewport Denoise: ticked, DLSS

## Good to know · Which denoiser, and when?

Short version: **DLSS while you work, OpenImageDenoise for the final picture.**

| Denoiser | Speed on the RTX card | Picture quality | Best for |
| --- | --- | --- | --- |
| **DLSS** | Fastest by far. It also draws the view smaller and upscales it. | Good while moving. Fine detail can look a bit soft or smeary. | **Viewport only:** orbiting and moving around in Rendered view |
| **OptiX** | Very fast | Good, but can look blotchy or waxy at low samples | Viewport when you're holding still, and quick test renders |
| **OpenImageDenoise** (Use GPU ticked) | Fast. A second or two slower than OptiX on a final frame. | Best. Keeps textures and edges cleanest. | **Final renders** you hand in |
| **Automatic** | Depends | Depends | Lets Blender choose, usually OpenImageDenoise. Fine, but you won't know which one you got. |

| Situation | Use |
| --- | --- |
| Building a scene in Rendered view, orbiting a lot | **DLSS** (Viewport Denoise). The view stays smooth. |
| Checking materials and lighting up close, holding still | **OptiX** or **OpenImageDenoise** in the viewport. Both are sharper than DLSS. |
| Final still image | **OpenImageDenoise**, Use GPU ticked (Render Denoise) |
| Animation | **OpenImageDenoise**, with more samples (128 to 256, not very low). Low-sample animations can flicker between frames with any denoiser. More samples fixes it better than switching denoisers. |

**Quick notes:** DLSS only shows in the Viewport list. On these cards OptiX and OpenImageDenoise are close in speed for a final render, so sharpness wins: that's why this lesson uses OpenImageDenoise there.

## Part 4 · Keep it for every new file

**Do this in a fresh General file, not in a project.** Save Startup File saves everything that's open (objects, scene and layout) as the start of every new file. If your project is open, every new file will start with your project in it.

1. Choose **File → Defaults → Save Startup File**. A box asks **Overwrite Startup File**. Click **Overwrite**. A note at the bottom of the window says the startup file is saved.

![The File menu open at Defaults, with Save Startup File: Make the current file the default startup file](../../assets/blender5.3/shots/file-defaults-save-startup.png)

![The Overwrite Startup File box: Blender will start next time as it is now. Click Overwrite](../../assets/blender5.3/shots/overwrite-startup-file.png)

2. Check it: choose **File → New → General**, then click **Don't Save**. Open the **Render** tab ![Render tab](../../assets/blender5.3/icon-tab-render.png). It already says Cycles and GPU Compute.

- [ ] A new General file already says Cycles and GPU Compute

## Part 5 · Test it

1. Choose **Render → Render Image** (Shortcut: F12). A render window opens and the picture fills in.
2. While it renders, right-click the Windows taskbar and choose **Task Manager**. Click **Performance**. The **NVIDIA GeForce RTX** GPU graph jumps up while the render runs.
3. Close Task Manager and the render window.

- [ ] The default cube rendered in a few seconds
- [ ] Task Manager showed the NVIDIA GPU working

## Part 6 · Laptops only: Discrete Graphics Mode (optional)

Skip this on the desktops: they have no Intel graphics on the screen to switch away from.

In normal (hybrid) mode, the RTX card draws each frame and passes it to the Intel chip to show on the screen. **Discrete Graphics Mode** lets the RTX card drive the screen itself. Cycles renders at the same speed either way, but orbiting the view, Rendered view, EEVEE and Unreal run about 5 to 15% smoother. The laptop must restart, so save your work first.

1. Click the Windows **Start** button ![Windows Start button](../../assets/windows/icon-start.png), type `MSI Center` and open it. The MSI Center window opens.
2. Click **Features**, then **GPU Switch**. The graphics mode choices show.
3. Choose **Discrete Graphics Mode**. MSI Center asks to restart.
4. Click to restart. When the laptop comes back, the screen is run by the RTX card.

To go back, do the same steps and choose the hybrid mode (**MSHybrid** or **Optimus**).

- [ ] MSI Center shows Discrete Graphics Mode selected
- [ ] After the restart, Blender still opens and renders

## Troubleshooting

| Problem | Fix |
| --- | --- |
| No OptiX button, or no RTX card in the list | The NVIDIA driver may be missing or out of date. Tell your teacher. Use **CUDA** for now if it lists the card. |
| Device has no GPU Compute choice | Part 2 isn't done on this laptop. Go back to Part 2. |
| Render looks blotchy | Fine for tests. For a final render, raise **Sampling → Render → Max Samples**. |
| Each new file is back to EEVEE | Part 4 wasn't saved. Do Part 4 again. |
| Every new file opens with an old project in it | The startup file was saved with that project open. Close Blender. In File Explorer, type `%APPDATA%\\Blender Foundation\\Blender\\5.3\\config` in the address bar and delete **startup.blend** (not userpref.blend). Open Blender, then do Part 3 and Part 4 again in a fresh General file. |
