# Site setup — read before changing anything (updated Dec 1, 2026)

Rory's lessons are now split into TWO sites / phone apps. Both are GitHub Pages sites.

| App | Address | Repo | Home page shows |
|---|---|---|---|
| **3D Game Design** (no "Sisler" in titles) (students) | https://rorywinters.github.io | `rorywinters/rorywinters.github.io` (this repo) | ONLY Scratch, Blender (card label "Blender 5.2", folder blender/), Blender 5.3 (folder blender5.3/), Construct 3, Piskel, Unreal Engine, Unity, Godot (Godot and Scratch added Dec 1, 2026 with Rory's OK; home page in three rows: Scratch, Construct 3, Piskel / Blender 5.2 and Blender 5.3 / Unreal Engine, Unity, Godot — no "Grade 9" label) |
| **Winters Innovative Solutions (WIS)** (Rory / company) | https://winters-innovative-solutions.github.io | `winters-innovative-solutions/winters-innovative-solutions.github.io` | Every section, plus a card to the Sisler page |

## Rules

1. **All section folders, lessons, simulators and tools still live in THIS repo** (blender/, construct3/, piskel/, unreal/, unity/, godot/, robotics/, fusion/, nomad/, driving/, flight/, measurement/, math/, math-dav/, pong/ …). Keep pushing lesson and simulator work here, at the same paths. Old links and QR codes Rory has handed out must keep working — never move or rename a published path.
2. **Do NOT add cards to this repo's home page (`/index.html`)** for anything except the eight Sisler programs above. New sections, simulators and tools (Robotics, Fusion, Nomad, Operating Vehicles, Flight, Measurement, Math, and anything new) get their home-page card on the **WIS repo's `index.html`** instead, with an absolute link back here, e.g. `href="https://rorywinters.github.io/measurement/"`.
3. **One-way link:** the WIS page links to the Sisler page; nothing on this site may link to the WIS site.
4. Each app has its own install button and QR code. Sisler: `/site.webmanifest`, icon `assets/icons/icon-3d-*` (red 3D GAME cube), QR `assets/qr-site.png`. WIS: its own repo's manifest, WIS logo, its own QR.
5. `rorywinters.github.io/wis/` only forwards to the WIS site. Don't put content there.
6. The Home button (`assets/nav.js`) goes to `/`, or back to the WIS site when the visitor came from there. Section pages don't need changes for this.
7. Lesson counts on both home pages come from this repo's `lessons.json` (the WIS page fetches it from here), so keep `lessons.json` up to date as before.

## Lesson writing rule (Dec 1, 2026)

8. In every tutorial, give the menu path (or on-screen button) as the main step, then the keys as an optional tip labelled **Shortcut**, e.g. `**Shortcut: R X 90**`. Never use the label "Hot shots".
9. Every lesson ends with **⌂ Home** and **Next Lesson →** buttons (`assets/lesson-end.js`). lesson.md pages get them automatically; a new hand-built HTML lesson must add `<script src="/assets/lesson-end.js?v=20261201d" defer></script>` before `</body>`. Next Lesson follows the program's numbering in `lessons.json`, so keep that list right.
10. **Stock install only, no add-ons or extensions** (Rory, Dec 1, 2026): every lesson must run on the stock program as installed (Blender lessons on stock Blender 5.3 or 5.2). Never ask students to install or switch on an add-on, extension, asset library or theme.
11. **Blender 5.2 stays as it is** (Rory, Dec 3, 2026): don't rename, renumber, regroup, move or remove the Blender 5.2 lessons (folder `blender/`). Students use it until about February or March 2027. To bring a 5.2 lesson into 5.3, make a new copy under `blender5.3/` and rewrite it there (as with the Snowman); leave the 5.2 original untouched.

## Version badge (Dec 4, 2026)

12. Every page shows a small **v###** at the top right (`assets/version.js`, loaded by `assets/nav.js`; pages without nav.js load `/assets/version.js` directly). **On every push, add 1 to `SITE_VERSION` in `assets/version.js` and set `SITE_VERSION_DATE`**, and tell Rory the new number. Any new hand-built page that doesn't load nav.js must add `<script src="/assets/version.js" defer></script>` before `</body>`.

## Lesson first-page format is automatic (Dec 4, 2026)

13. Every `lesson.md` now opens with **Lesson details** and **Lesson Flow Chart** folded closed by default (`assets/md-lesson.js`); no front-matter line is needed. Only `foldintro: no` turns it off, and no lesson uses it: Rory approved the folded format for Blender 5.2 too (Dec 4, 2026), as a format-only change with the same lessons, names and wording. Put each first-page item under its own `###` heading (About this lesson, Success criteria, Key vocabulary, Colour key, Where things are), with the opening paragraph and series list above them.
14. **Before every push, run `python3 tools/check_lessons.py`** from the repo folder. It lists any lesson that breaks the first-page format. Fix everything it lists before pushing.
15. **Icons in every lesson** (Rory, Dec 4, 2026): show a button's icon every time a lesson names it, with no 10-lesson limit. After writing or changing lessons, run `python3 tools/add_icons.py` (Script 2): it copies each icon to every place the same bold name appears without one, learning the pairs from lessons that already show the icon. It skips general names (Timeline, Create, New...) and only adds tool icons for Scale/Move/Rotate when the line says "tool". New icons still have to be placed by hand the first time.
16. **Screenshots start collapsed** (Rory, Dec 4, 2026): every screenshot sits behind a **Show screenshot** button. In lesson.md, both `![alt](src)` and plain `@figure src caption` now render that way automatically (`assets/md-lesson.js`); only `@figure+` ("what you will make" pictures), videos and drawn art in `img/` folders show open. Hand-built HTML lessons wrap each screenshot in `<details class="shot"><summary>Show screenshot</summary>…</details>`; Script 1 flags any that show open.
17. **No more hand-built lesson pages** (Rory, Dec 4, 2026): every lesson is a `lesson.md` with the standard `index.html` shell, so site-wide rules reach it automatically. The 7 old hand-built lessons (Piskel 0, 1, 2, Construct 3 platformer x3, Pong) were converted with `tools/html_to_lesson_md.py` (Script 4). Front-matter extras: `demo`, `demothumb`, `demotext`, `demolink` (Play the finished game button) and `briefkey` (extra sentence for the Lesson Flow Chart key).
18. **Navigate cheat sheets for every program a lesson uses** (Rory, Dec 4, 2026): `assets/cheatsheet.js` (Script 5) holds every sheet and decides where the buttons go; md-lesson.js only loads it. Sheets: Unreal (Not in Game / In Game), Unity (Not in Play Mode / Play Mode), Godot (Not Running / Running), Blender, Scratch, Construct 3, Piskel, Fusion, each with its own button colour. The lesson's program gets its sheets at the top; a part that names another program in its title, e.g. "(Blender)" or "Draw the sprites in Piskel", gets that program's sheets on the part and at the top too. Other parts get a button when their words show the student is about to need it. To add a program, add its sheets to SHEETS and a line to PROGRAMS in that file.
19. **Screenshots sit inside the step they belong to** (Rory, Dec 4, 2026): indent the picture line 3 spaces under its numbered step (`   ![alt](src)`) and it shows as a small **📷 Show screenshot** button inside that step (`assets/md-lesson.js`, `assets/lesson.css`). To move existing pictures under their steps, use `python3 tools/place_screenshots.py LESSON.md "picture-file=>words from the step" ...` (Script 6). Choosing the step is a judgement call: put each picture on the step where the student needs to compare their screen. Buttons that follow each other share one row under the step (md-lesson.js wraps them in `.shotrow`); an opened one takes the full width.
