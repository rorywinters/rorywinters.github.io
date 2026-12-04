---
title: Groove Block Practice: The Nomad Simulator
program: Nomad
foldintro: yes
simulator: ../simulator/
blurb: Practise the whole Groove Block setup on a pretend Nomad in your web browser before touching the real machine. Jog with the keyboard or the jog panel, line a red laser cross up with the pencil cross, jog from home to the block, set zero by pinching paper, then press RUN and watch the groove cut. A clean run earns a certificate to hand in, scored out of 30: hints, accuracy on the cross, and fewest jog taps. About 30 minutes.
---
You practise setting zero and running the Groove Block on a pretend Nomad in your web browser. You can't break a real end mill here, so it's a safe place to make mistakes. It runs on any phone, computer or Chromebook with nothing to download: no Nomad, no Carbide Motion, no Blender.

**The Groove Block series:** [1 Make the object](../../fusion/lesson-00-groove-block/) · [2 Toolpath and post](../../fusion/lesson-01-groove-block-toolpath/) · Practice on the simulator (this lesson) · [3 Set up the Nomad and run the part](../lesson-00-groove-block-run/)

### About this lesson

- **Learning objective:** We are learning the steps for setting work zero and running a CNC program, by practising them on a simulator.
- **Prior knowledge:** Using a mouse and the arrow keys. Doing [Groove Block 2: Toolpath and Post](../../fusion/lesson-01-groove-block-toolpath/) first helps, but you don't need it.
- **What you need:** a phone or a computer with a web browser (Chrome, Edge, Firefox or Safari). Press the big green **Simulator** button at the top of this page.
- **Time:** about 30 minutes

### Success criteria

- I can jog the simulator with the keyboard and the jog panel, and change the step size.
- I can line the cutter up over the pencil cross, use the paper to find the top of the block, and set zero.
- I can lift the cutter clear and run the program, and I can explain what happens if I skip a step.
- I can earn the certificate with a clean run, aim for 30/30 (no hints, right on the cross, few taps), and hand it in.

### Key vocabulary

| Word | Meaning |
| --- | --- |
| **Simulator** | A pretend machine on the computer that behaves like the real one. |
| **Jog** | Move the machine by hand, a little at a time. |
| **Step size** | How far one key press moves the machine: 0.001, 0.01, 0.1 or 1 in. |
| **Work zero** | The point on the block the program measures from. Here: the top centre of the block. |
| **Home** ![Home icon: a small white house](../../assets/fusion/icon-home.png) | Where the machine starts and finishes: the back right corner, with the end mill near the top. It moves a few thousandths every **RESET**, like a block clamped a little differently, so big steps alone never land exactly on the cross. |
| **Paper method** | Lowering the cutter until it pinches a strip of paper so it won't slide, to find the top of the block. In the simulator the paper turns **yellow** when you're 1 or 2 taps (0.001 in) too high and **green** at the right height. |
| **Certificate** | A page with your name, the date, your score and a code. You only get it for a clean run. |
| **Hints** | The yellow **HINTS** button tells you what to do for the step you're on. The hint shows for 5 seconds. Each different hint costs 1 point off your certificate (the button shows **−1**). Seeing the same hint again is free. |
| **Accuracy** | How close your ZERO X and ZERO Y are to the pencil cross. Each thousandth of an inch off (X and Y added up) takes 1 point off. |
| **Taps** | How many times you pressed a jog key or button. Fewer is better: big steps first, then small ones. Changing the step size doesn't count. |
| **Stepover** | How far the end mill moves sideways between laps. 50% of a 1/4 in end mill is 0.125 in. Smaller stepover = more laps and a smoother finish. |
| **Laser cross** | A red cross under the cutter that shows where its centre is. The real Nomad doesn't have one: it's a helper in the simulator. The **LASER** button turns it on and off, so you can practise lining up by eye. |
| **Tool setter** | The small round pad at the front right of the bed. **MEASURE** touches the tool on it so the machine knows how long the tool is (the real Nomad's is called a BitSetter). |
| **Tool change** | Swapping the cutter. A new tool is a different length, so it must be **MEASURED** before you **RUN**. Your zero stays good. |
| **Program** | The cutting job. 1 Facing, 2 Contour (the Groove Block groove), 3 Spring pass (a clean-up pass at full depth), 4 Chamfer. Each one needs its own tool. Facing can be run again if the top is uneven: each run goes another 0.010 in deeper. |

### Colour key

| Colour | Meaning |
| --- | --- |
| Green | Safe to change. No real effect on the cut. |
| Amber | Changes the load on the cutter and spindle. Fine at the values given. |
| Red | Use with caution. A wrong value can break the end mill or wreck the part. |

**Zero X**, **Zero Y** and **Zero Z** (2A and 2B) are red: if they are wrong, the groove is cut in the wrong place, just like on the real machine. Jogging down with step **0.1** or **1** near the block (2B) is red too: in the simulator the end mill shatters.

### Where things are

| Thing | Where on the screen |
| --- | --- |
| **Machine** | The big dark area on the left. Drag to orbit, right-drag to pan, mouse wheel to zoom |
| **Jog panel** | The grey panel on the right. Readout (X, Y, Z) at the top, then the message box, then the buttons |
| **Message box** | Under the X, Y, Z readout. It only tells you what the machine is doing (for example **paper dragging**), not what to do next. The whole panel flashes red on an error, and the message stays until you press the next button |
| **GOAL message** | Across the middle of the machine when the simulator opens (and after **RESET**). It goes away as soon as you press a button or key |
| **HINTS button** | The yellow button between **RESET** and **RUN**. The hint shows in a pale yellow box at the top of the machine for 5 seconds. If you stop for 15 seconds, the box offers a hint: click **HINTS −1** to take it, or **✕** to close it |
| **Tap count** | Right side of the **Jog** label, above the jog buttons: **taps 0** |
| **Setup buttons (phone)** | On a phone, **PAPER** and the **ZERO** buttons sit at the very top of the page, under the Lessons link line |
| **View buttons** | Near the bottom of the jog panel: **Top**, **Front**, **Close**, **3D**. **Close** zooms in on the cutter from the angle you're already looking from: press it once to come in, twice to come in really close |
| **Machine buttons** | Above **RESET**, **HINTS** and **RUN**: **LASER** (red when on), **TOOL**, **MEASURE**, **PROGRAM**. The line under the setup row shows the program and the tool that's loaded |
| **SCORE** and **CERTIFICATE** | Under the view buttons. **SCORE** shows your hints and taps so far, and all three scores after the program runs. **CERTIFICATE** turns gold after a clean run |
| **Key list** | The very bottom of the jog panel |

```brief
Part 1 · Open the simulator
1A · Open it | Open the Nomad Simulator link | Machine on the left · jog panel on the right · JOG P19
1B · Try the controls | Click the machine once · press ← | Spindle moves · red laser line follows it
Part 2 · Touch down
2A · Over the cross | Starts at HOME (back right, top) · step 1 in (key 4) → 0.1 → 0.01 → 0.001 | Red laser cross exactly on the pencil cross (X and Y off 0.000) · ZERO X · ZERO Y
2B · Paper | P: paper slides back and forth · Page Down 3 → 2 → 1 | Drags → yellow (1–2 taps high) → green: right height · ZERO Z
Part 3 · Run the program
3A · Lift | P takes paper out · Page Up to Z +0.200 or more | Step 0.1 (key 3)
3B · Run | Click RUN · watch three laps × two depths (50% stepover) | Goes back to HOME · Esc stops · RESET for a new block
Part 4 · Get your certificate
4A · Certificate | SCORE to see your scores · CERTIFICATE (gold after a clean run) → type your name · Make my certificate | Hints + Accuracy + Taps, each /10 = /30 · Save as PDF / Print · hand it in
Extra · Finished early? (optional)
Break it on purpose | RUN without lifting · Page Down with step 1 | Read the red panel · RESET
Whole job | PROGRAM 1 → RUN → TOOL → MEASURE → RUN · then 2, 3, 4 | Facing · contour · spring pass · chamfer
```

## Part 1 · Open the simulator

### 1A · Open it

| Item | Value |
| --- | --- |
| Link | [Nomad Simulator](../simulator/) |
| Title on the panel | **JOG P19** |

1. Click the [Nomad Simulator](../simulator/) link. A new page opens with the machine on the left and the grey jog panel on the right.
2. Check the top of the jog panel says **JOG P19**, and the message box says **at HOME**. A **GOAL** message sits across the machine. It goes away when you press your first key.
3. Drag on the machine with the left mouse button. The view orbits round. Roll the mouse wheel to zoom in and out.

**Quick notes:** If the page stays black, press **Ctrl+F5** to reload it. On a small screen the jog panel moves under the machine: scroll down to reach it.

### 1B · Try the controls

| Item | Value |
| --- | --- |
| First click | On the machine, once, so the page takes your keys |
| Test key | **←** |

1. Click once on the machine area. Then press **←** (left arrow). The spindle slides to the left from its home spot in the back right corner, and a thin **red laser** line runs from the end mill straight down.
2. Click the green **X+** button on the jog panel. The machine moves right, and the X number at the top of the panel changes.
3. Click **Top**, then **Close**, then **3D**. The view jumps to look down on the block, then right down on the crosses, then back to the angled view.

**Controls:**

| Key | Jog panel button | Does |
| --- | --- | --- |
| **←** / **→** | **X-** / **X+** | Moves the end mill left / right |
| **↑** / **↓** | **Y+** / **Y-** | Moves the end mill toward the back / front of the block (on a Nomad the bed moves) |
| **Page Up** / **Page Down** | **Z+** / **Z-** | Raises / lowers the end mill |
| **1 2 3 4** | **.001 .01 .1 1** | Step size in inches. The lit button is the one in use |
| **P** | **PAPER** | Paper strip in or out |
| | **ZERO X** / **ZERO Y** / **ZERO Z** | Sets work zero for that one axis where the end mill is now |
| | **HINTS** | Shows what to do for the step you're on, for 5 seconds. Each different hint costs 1 point |
| | **RUN** | Runs the Groove Block program, then goes back to HOME |
| **R** | **RESET** | New block and new end mill, paper put away |
| **T** / **F** / **C** / **V** | **Top** / **Front** / **Close** / **3D** | Changes the view. **Close** twice comes in closer |
| **L** | **LASER** | Laser on / off |
| | **TOOL** | Picks a tool. The head goes up and to the front for the change |
| **M** | **MEASURE** | Measures the tool on the tool setter |
| | **PROGRAM** | Picks program 1, 2, 3 or 4 |
| | **SCORE** | Shows your scores |
| | **CERTIFICATE** | Makes your certificate after a clean run |
| **Esc** | | Stops a running program |

- [ ] The machine is on the left and the jog panel says **JOG P19**
- [ ] The arrow keys and the green buttons both move the machine
- [ ] A red laser line follows the end mill (the red cross shows once it's over the block)

## Part 2 · Touch down

### 2A · Line up over the pencil cross and zero X and Y

| Item | Value |
| --- | --- |
| Start | HOME: back right corner, end mill all the way up |
| Getting close | Step 1 in (key **4**), then 0.1 in (key **3**) |
| Lining up | Step 0.01 in (key **2**), then 0.001 in (key **1**) |
| Target | Red laser cross right on top of the black pencil cross |
| Buttons | **ZERO X**, then **ZERO Y** |

1. Look at the top of the block. The thin **black cross** is the pencil cross, corner to corner like on the real block: the centre. The **red lines** around it show where the groove will go.
2. The machine starts at **home**: the end mill is in the back right corner, near the top, and the panel says **at HOME**. X, Y and Z all read **0.000** at home, so every move from here reads negative until you zero. Press **4**, then use **←** and **↓** to bring the end mill over the block. The **red laser cross** appears on the block as soon as the end mill is over it. Keep going until the red cross is near the black pencil cross.
3. Press **3**, then **2**, then **1**, and nudge with the arrow keys until the red cross sits right on the black cross. Click **Top**, then press **C** twice (or click **Close** twice) to zoom right in on the crosses: at this zoom you can see a thousandth. Then **V** to go back to 3D. Home moves a few thousandths every **RESET**, so you always need the small steps to get it exact.
4. Click **ZERO X** on the jog panel. The X number at the top of the panel changes to **+0.000**.
5. Click **ZERO Y**. The Y number changes to **+0.000**.

> **Scoring tip:** every jog tap counts. Use big steps to get close fast, then smaller ones, and don't go back and forth. The tap count is on the right of the **Jog** label.

> **On the real Nomad there is no laser.** You look from the front, then from the side, to line the tip up over the cross (Groove Block 3, step 2A).

### 2B · Find the top of the block with paper and zero Z

| Item | Value |
| --- | --- |
| Paper | **P** key or **PAPER** button |
| Coming down | Step 0.1 (key **3**) until about 1/4 in above, then 0.01 (key **2**), then 0.001 (key **1**) |
| Target | Paper stops dead and turns **green**, screen says **paper pinched (green)** |
| Button | **ZERO Z** |

1. Press **P**. A white paper strip slides in under the end mill and moves back and forth, like your hand sliding it. Like real paper, it covers the pencil cross where it lies. You can pinch it anywhere on the top of the block.
2. Press **3** and **Page Down** until the end mill is about 1/4 in above the block. Watch the laser line get shorter.
3. Press **2** and keep pressing **Page Down**, slowly. When the gap is tiny, press **1**.
4. When the end mill gets close, the paper's slides get shorter and the panel says **paper dragging**. Press **1** now.
5. Keep going one press at a time. The paper **stops and turns yellow** when you're 1 or 2 taps too high (**paper tight (yellow)**). One or two more presses and it turns **green** (**paper pinched (green)**). Stop there.
6. Click **ZERO Z**. Z on the panel reads **+0.004**: the simulator takes off the paper's thickness (0.004 in), so zero is the real top of the block. On the real Nomad you allow for the paper yourself.

> If the paper **tears in half** with bits raining down and the panel says **PAPER TORN!**, you went too low (more than one tap past green). Press **Page Up** a few times, press **P** for new paper, and come down again more slowly.

- [ ] The red laser cross is on the pencil cross, and X and Y read **+0.000**
- [ ] The paper pinched (stopped and turned green) at the top of the block, and Z reads **+0.004** (zero is the top of the block, one paper thickness below the tip)

## Part 3 · Run the program

### 3A · Get ready to run

| Item | Value |
| --- | --- |
| Paper | Out (**P**) |
| Height | At least Z **+0.200** |

1. Press **P**. The paper strip disappears.
2. Press **3** for the 0.1 in step and press **Page Up** three times. Z reads **+0.300**.

### 3B · Run it

| Item | Value |
| --- | --- |
| Button | **RUN** |
| Program | The Groove Block groove: three laps (outside wall, middle, island) 0.125 in apart (50% stepover), at two depths, 0.0625 in deep |

1. Click **RUN**. The panel says **RUNNING PROGRAM**. The end mill moves to the groove, drops into the block and cuts a lap along the outside wall, steps in 0.125 in for a middle lap, then steps in again for a lap along the island. Each lap overlaps the one before by half the end mill, so the floor of the groove comes out smoother.
2. Watch it go round again a little deeper. When it finishes, it lifts straight up and goes back to **HOME** in the back right corner, and the panel says **PROGRAM DONE - clean run: certificate ready** (or why there's no certificate).
3. Orbit and zoom in on the block, or click **Top**. You see a rounded groove all the way round the 2 × 1 in island, between the red lines.
4. To stop part way through, press **Esc**. To start over with a fresh block and end mill, click **RESET**. A new block needs a new zero, so do Part 2 again after a RESET.

- [ ] The groove runs right between the red lines, all the way round
- [ ] The island in the middle is not cut

## Part 4 · Get your certificate

### 4A · Earn it and hand it in

| Item | Value |
| --- | --- |
| Clean run | ZERO X and ZERO Y within 0.020 in of the pencil cross · ZERO Z with the paper **green** · no cuts into the block before **RUN** · program runs to the end (no **Esc**) |
| Hints score | **10 / 10** with no hints. Each different hint takes off 1 point. Tapping **HINTS** again on the same step is free |
| Accuracy score | **10 / 10** when ZERO X and ZERO Y are right on the cross. Each thousandth off (X and Y added up) takes off 1 point |
| Taps score | **10 / 10** within 3 taps of the best possible. Every 4 taps over the best takes off 1 point |
| Total | Out of **30** |
| Teacher check | [Certificate checker](../certificate-check/) |

1. Click **SCORE** to see your three scores and total. Click **Close**.
2. After a clean run, the **CERTIFICATE** button turns gold. Click it, type your first and last name and click **Make my certificate**.
3. The certificate shows your name, the date, your total out of 30, the three scores and a code like **NOMAD-261128-100907-XXXX-XXXX**. The six digits after the date are the three scores: hints **10**, accuracy **09**, taps **07**.
4. Click **Save as PDF / Print**. In the print window, set **Destination** to **Save as PDF** and click **Save** ![Save icon: a grey floppy disk](../../assets/fusion/icon-save.png). (Or take a screenshot.)
5. Hand the PDF or screenshot in where your teacher asks, for example the Google Classroom assignment.

To prove you know the machine, aim for **30 / 30**: no hints, zero right on the cross, and close to the fewest taps. To try again, click **RESET**: it starts the hints and taps again at 0 and moves home a little.

If the run wasn't clean, there's no box. The message box says **PROGRAM DONE - no certificate:** and tells you why. Click **RESET**, do Part 2 again, and run it again.

**Quick notes:** The code only works with the name it was made for, so type your name properly. Teachers paste the name and code into the [Certificate checker](../certificate-check/) to see if it's real and what the score is. Changing the score in the code makes it fail the check.

- [ ] The certificate shows my name, today's date, my total out of 30, the three scores and a code
- [ ] I saved it as a PDF (or a screenshot) and handed it in

## Extra · Finished early?

Optional. Make the mistakes on purpose, so you know what they look like before you're at the real machine.

- **Forget to lift:** click **RESET**, zero again, and click **RUN** while the paper is still in or the end mill is still on the block. Read the red flashing panel. What does it tell you to do?
- **Too fast near the block:** press **4** (1 in steps) and **Page Down** over the block. Watch what happens to the end mill. Click **RESET** for a new one.
- **Bad zero:** set **ZERO X** and **ZERO Y** with the laser cross half an inch off the pencil cross, then run. Where does the groove land?
- **No laser:** press **L** to turn the laser off, and line up on the pencil cross by eye with **Close** view, like on the real Nomad.
- **The whole job:** after zeroing, click **PROGRAM** and pick **1 · Facing**, then **RUN**. The head goes to the front for a tool change. Click **TOOL**, pick the tool the message asks for, click **MEASURE**, then **RUN**. Do the same for **2 Contour**, **3 Spring pass** and **4 Chamfer**. What happens if you **RUN** before you **MEASURE**?

## Troubleshooting

| Problem | Fix |
| --- | --- |
| The page is black or the machine doesn't show | Press **Ctrl+F5** to reload. Try Chrome or Edge if it still doesn't show. |
| The arrow keys scroll the page instead of moving the machine | Click once on the machine area, then press the keys. |
| The panel says **CANNOT RUN: X NOT ZEROED** (or Y or Z) | Do Part 2: zero X and Y on the pencil cross, then Z with the paper. |
| The panel says **CANNOT RUN: PAPER UNDER THE CUTTER** | The paper strip is still in. Tap **PAPER** (or press **P**) to take it out, then click **RUN** again. |
| The panel says **CANNOT RUN: CUTTER TOO LOW** | Press **Page Up** until Z reads at least **+0.200**, then click **RUN**. |
| The end mill disappeared and gold bits are on the block | It shattered: you jogged down into the metal with a big step. Click **RESET**. |
| The panel flashes **IN THE METAL!** and glowing chips appear | You jogged the end mill below the top of the block. Press **Page Up** until it's clear, then **RESET** for a fresh block and to clear the chips. |
| The groove is in the wrong place | X and Y zero weren't on the pencil cross. Click **RESET**, line the red laser cross up again, and zero again. |
| The program finished but the **CERTIFICATE** button stayed grey | Read the message box or click **SCORE**: it says why. Common ones: zero X or Y too far off the cross, ZERO Z clicked without the paper green, or the end mill nicked the block before RUN. **RESET**, zero again, run again. |
| I closed the certificate by mistake | Click **CERTIFICATE** again. It works until you press **RESET**. |
| I can't see the red cross from the top | Click **Top**, then **Close** twice (**C C**): it zooms in on the crosses from that angle. Check **LASER** is red (on). |
| The panel says **TOOL CHANGE: load the ...** | The program you picked needs a different tool. Click **TOOL**, pick that one, click **MEASURE**, then **RUN**. |
| The panel says **CANNOT RUN: TOOL NOT MEASURED** | Click **MEASURE**. The head touches the tool on the setter at the front right, then **RUN**. |
| My certificate is less than 30 / 30 | Read the three scores. Hints: do it without **HINTS**. Accuracy: finish lining up with the 0.001 step (key **1**). Taps: big steps first, then small, no back and forth. **RESET** and try again. |
| A hint box popped up when I wasn't stuck | It comes up after 15 seconds with no taps. Click **✕** to close it. It doesn't cost anything unless you click **HINTS −1**. |
| I'm stuck and don't know the next step | Click **HINTS**. It looks at where you are and tells you what to do next. It costs 1 point, so try first. |
