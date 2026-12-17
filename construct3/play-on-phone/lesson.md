---
title: Play Your Game on a Phone (Free)
program: Construct 3
foldintro: yes
demolink: ../demos/platformer/
blurb: Two free ways to try a game on a phone. Every day, test it in a phone-shaped window on the laptop with Chrome's device toolbar. For a real phone, export the game for the web, hand the zip to your teacher, and open the class link on your phone. About half a class.
---
The free edition of Construct 3 has no Remote preview, but it can **export a game for the web**, and a web game plays on any phone. In this lesson you test your Lesson 10 platformer two ways: first in a **phone-shaped window on the laptop** (Chrome's device toolbar), then on a **real phone** from a link your teacher posts. Everything here is free and needs no new account. These steps are for Construct 3 in the browser ([editor.construct.net](https://editor.construct.net/)) and [Google Chrome](https://www.google.com/chrome/) on the laptop.

### About this lesson

- **Learning objective:** We are learning to test a game the way a phone player will see it, using only free tools.
- **Prior knowledge:** [Construct 3 Lesson 10: Title Screen and Game Over](../title-game-over/) (the Title layout, Touch with **Use mouse input**, the Play button).
- **File you need:** your menus platformer from Lesson 10. No new pictures.
- **Also:** a phone is helpful for Part 4 but not required. No phone? Parts 1 to 3 still count.
- **Time:** about half a class.

**You'll use this lesson again** in [11 Touch Buttons](../touch-buttons/), [16 Tap to Move](../tap-to-move/), the [Space Shooter](../space-ship-fires/), [Tap to Fly](../tap-to-fly/), [Knock Down the Tower](../physics-tower/) and [Star Catcher](../star-catcher-1/) lessons.

### Success criteria

- I can preview my game in a phone-shaped window on the laptop, turned sideways.
- I can tell the touch cursor (a grey circle) from the normal mouse pointer.
- I can export my game as a Web (HTML5) zip file.
- I can hand the zip in so my teacher can put it on the class page.
- I can open my game on a phone from my teacher's link.

### Key vocabulary

| Word | Meaning |
| --- | --- |
| **Device toolbar** | A Chrome tool that shows a web page at a phone's size and turns mouse clicks into finger touches. Also called device mode. |
| **DevTools** | Chrome's built-in developer tools. **F12** opens and closes them. |
| **Export** ![Export icon](../../assets/piskel/icon-export.png) | Turning your project into finished game files that run without Construct. |
| **Web (HTML5)** | The free export type. It makes a zip of files that play in any web browser, on a laptop or a phone. |
| **Zip file** | One file that holds many files packed together. |
| **Host** | A website that stores the game files and gives them a link, so a phone can open them. |

### Colour key

| Colour | Meaning |
| --- | --- |
| Green | Safe to change. Only changes how it looks. |
| Amber | Changes how the game plays. Use the value given first, then try your own. |
| Red | Uses part of the free-edition event limit, or breaks the game if it's wrong. |

The phone picked in **Dimensions** (Part 2) is green: any phone works. **Don't unzip** the exported file (Part 3) is red: the teacher's page needs the zip as it downloaded. This lesson adds **no events**.

### Where things are

| Thing | Where on the screen |
| --- | --- |
| **Layout** and **Event sheet** tabs | Along the top of the middle area, as in [Lesson 10](../title-game-over/) |
| **Preview** ![Preview button](../../assets/construct3/icon-preview.png) | Main toolbar. It previews the layout whose tab is open. |
| **Menu** ![Menu button](../../assets/construct3/icon-menu-button.png) | Top-left of Construct 3, the button with three lines. **Project** is inside it. |
| **DevTools** | Opens with **F12**, along the right side (or bottom) of the preview window |
| **Toggle device toolbar** | Top-left corner of DevTools: a small phone-and-tablet icon. Shortcut **Ctrl + Shift + M**. |
| **Device toolbar** | A bar across the top of the game: **Dimensions** list on the left, then width × height, then the **Rotate** button |

![Where the panels are | Where the panels are in Construct 3: Properties Bar on the left, main toolbar and the Layout 1 and Event sheet 1 tabs along the top, the Layout in the middle, the Asset Browser along the bottom, the Project Bar top right and the Layers Bar bottom right](../../assets/construct3/shots/panel-locations.png)

```brief
Part 1 · Open your game
1 · Open | Menu → Project → Open | Your Lesson 10 menus game · Title tab
Part 2 · A phone on the laptop (every day)
2A · Device toolbar | Title tab → Preview · click the game · F12 · Ctrl + Shift + M
2B · Pick a phone | Dimensions → Pixel 7 · Rotate (sideways) · F5 to restart | Grey circle = finger · tap Play
Part 3 · Export for the web
3 · Export | Menu → Project → Export → Web (HTML5) → Next | Leave the options · Next → Download | Don't unzip · hand in to Google Classroom
Part 4 · Play on a real phone
4 · Phone | Classroom: teacher's link or QR | Phone camera → open · sideways · tap Play
Extra · Finished early? (optional)
Upright test | Dimensions → iPhone SE · Rotate back · see what fits
```

## Part 1 · Open your game

1. Go to [editor.construct.net](https://editor.construct.net/) (log in first if you used a cloud save).
2. **Menu** ![Menu button](../../assets/construct3/icon-menu-button.png) **→ Project → Open**, pick your menus game from [Lesson 10](../title-game-over/).
3. Click the **Title** tab, so the game starts on the title screen.

- [ ] Your menus platformer is open
- [ ] The **Title** tab is the one showing

## Part 2 · A phone on the laptop (every day)

This is the quick test for every lesson. No phone, no export, no account. It uses Chrome's **device toolbar** ([Chrome's own help page](https://developer.chrome.com/docs/devtools/device-mode)).

### 2A · Open the device toolbar

1. With the **Title** tab showing, click **Preview** ![Preview button](../../assets/construct3/icon-preview.png). The game opens in a preview window on the title screen.
2. Click once on the game, so the preview window is the one listening to the keyboard.
3. Press **F12**. **DevTools** opens along the side (or bottom) of the preview window: a panel full of tabs and code. You don't need to read it.
4. Press **Ctrl + Shift + M** (or click **Toggle device toolbar**, the small phone-and-tablet icon at the top-left of DevTools). A bar appears across the top of the game, and the game shrinks into a box.

> **Pick the right one:** press F12 in the **preview window**, not in the Construct 3 editor. In the editor, the device toolbar squeezes Construct itself into a phone shape.

- [ ] DevTools is open beside the game
- [ ] A bar with a **Dimensions** list sits across the top of the game

### 2B · Pick a phone and turn it sideways

| Device toolbar | Value |
| --- | --- |
| Dimensions | Pixel 7 |
| Rotate | Once (sideways) |

Quick notes: any phone in the list works. Your game is 1280 × 720, which is sideways, so the phone has to be sideways too.

1. Click **Dimensions** (left end of the bar; it may read **Responsive**) and choose **Pixel 7**. The box becomes a tall, thin phone screen and the game shrinks to fit across it.
2. Click **Rotate** (the turning-arrow icon to the right of the numbers). The phone screen turns sideways and the game fills it.
3. Press **F5**. The game starts again from the title screen in the new shape.
4. Move the mouse over the game. The pointer is a **grey circle**: that's a finger. Click **Play**: the level starts, the same as a tap on a phone.
5. When you're done, close the preview window. Next time you press F12 and Ctrl + Shift + M in a preview, Chrome remembers the phone you picked.

> **What it can't do:** the grey circle is **one** finger. Holding ▶ and tapping ▲ at the same time (Lesson 11) needs a real phone (Part 4).

- [ ] The game shows sideways in a phone-shaped box
- [ ] The pointer over the game is a grey circle
- [ ] Clicking **Play** with the grey circle starts the level

## Part 3 · Export for the web

Exporting makes the finished game as a zip file. The free edition can do this ([Construct's export manual page](https://www.construct.net/en/make-games/manuals/construct-3/overview/publishing-projects)).

1. Back in the Construct 3 editor, click **Menu** ![Menu button](../../assets/construct3/icon-menu-button.png) **→ Project → Export**. A window lists the places a game can go. Several have a lock or say they need a paid plan; that's expected.
2. Click **Web (HTML5)**, then **Next**. A window of export options opens.
3. Leave every option as it is and click **Next** (or **Export** ![Export icon](../../assets/piskel/icon-export.png)). A progress bar fills while Construct builds the game.
4. When it finishes, a window shows an **export report**. Click **Download**. A zip file lands in your **Downloads** folder, named after your project.
5. **Don't unzip it.** Upload the zip, as it is, to the **Phone test** assignment in [Google Classroom](https://classroom.google.com/). Your teacher puts it on the class page and posts the link.

> **Why not just double-click it?** A web game opened from your own Downloads folder doesn't start: browsers block it. It has to come from a website, which is why your teacher hosts it.

- [ ] A zip file named after your project is in **Downloads**
- [ ] The zip is uploaded to the **Phone test** assignment in Google Classroom

## Part 4 · Play on a real phone

Your teacher puts the class's games on one page and posts its link (and a QR code) in Google Classroom. That can take a day.

1. On your phone, open the link from Google Classroom, or scan the QR code with the phone's camera and tap the link that pops up. The page opens in the phone's browser.
2. Tap your game's name. If it shows a **Run game** or play button first, tap it.
3. Turn the phone sideways. The game fills the screen on the title screen.
4. Tap **Play**. The level starts.

> **No phone?** Open the same link on the laptop, or keep using Part 2. Every lesson's checkpoints can be done with the device toolbar, except two-thumb play.

- [ ] Your game opens on a phone from the class link
- [ ] Tapping **Play** on the phone starts the level

## Extra · Finished early?

Optional. See your game on an upright phone.

1. **Preview** ![Preview button](../../assets/construct3/icon-preview.png) from the Title tab, then **F12** and **Ctrl + Shift + M**.
2. **Dimensions → iPhone SE**, and click **Rotate** until the phone stands upright. Press **F5**.
3. The sideways game shrinks to a strip with empty space above and below. That's why the Star Catcher game (Lesson 23) is built upright from the start.

## Troubleshooting

| Problem | Fix |
| --- | --- |
| F12 does nothing | Click inside the preview window first (2A). On some laptops F12 needs **Fn + F12**. If DevTools is turned off on school computers, tell your teacher and use Part 4. |
| The whole Construct editor turned phone-shaped | You pressed Ctrl + Shift + M in the editor. Press it again there to undo, then do 2A in the **preview** window. |
| The pointer is an arrow, not a grey circle | Pick a phone in **Dimensions** (not Responsive with Desktop), then press **F5** (2B). |
| The game is tiny with black bars | The phone is upright. Click **Rotate** (2B). |
| Clicking Play does nothing | Touch's **Use mouse input** is off ([Lesson 10, step 3A](../title-game-over/#part3)). |
| Web (HTML5) is greyed out | Log in to Construct, or ask your teacher. Write down what the window says. |
| Double-clicking index.html shows a blank page | Expected. Hand in the zip instead (Part 3). |
| Using Edge instead of Chrome | The same keys work: F12, then Ctrl + Shift + M. |

## Teacher notes

**Why this way:** the free edition doesn't include Remote preview, but it does include Web (HTML5) export and Construct Arcade publishing ([Construct's plans page](https://www.construct.net/en/make-games/buy-construct-3/personal-plans)). A Web export hosted by the teacher means students under 18 need no public account of their own.

**Hosting the class page (free):** collect the zips from the Phone test assignment, then put them on one free host and post a single link and QR code in Google Classroom. Two free choices:

- **The lesson site on GitHub Pages:** unzip each game into its own folder (for example `play/maze-ab/`), with `index.html` at the top of that folder, and link each folder from one page. Free and quick, but anyone with the link can play, so use game names, not full student names.
- **[itch.io](https://itch.io/docs/creators/html5):** one teacher account, one page per game: Kind of project **HTML**, upload the zip, tick that it plays in the browser, and tick **Mobile friendly** in Embed options. Keep the page in **Draft** or **Restricted** so only people with the link see it.

**Construct Arcade (optional, with permission only):** **Menu** ![Menu button](../../assets/construct3/icon-menu-button.png) **→ Project → Export → Construct Arcade** makes a zip that is uploaded on the Construct Arcade page with **Upload a Game** ([Construct's Arcade tutorial](https://www.construct.net/en/tutorials/publishing-construct-arcade-2849)). It needs a construct.net account, and Construct's [privacy policy](https://www.construct.net/privacy-policy) says students under 16 need a parent's or guardian's consent for an account. Uploaded games stay unpublished until **Publish** is clicked; a game's settings can make it non-public. Use only with school and parent permission.
