// Script 5 - Navigate cheat sheets (Rory, Dec 4, 2026).
// One script for every program: each program lists its sheets, which sheets go at the top of its lessons,
// and which words in a part mean the student is about to need a sheet. A part whose title says "(Blender)"
// uses the Blender sheet even inside another program's lesson (Blender parts in Unreal lessons).
// To add a program (Unity, Godot...), add its sheets to SHEETS and a line to PROGRAMS. Every lesson updates.
(function () {
  var U = '/assets/unreal/', B = '/assets/blender5.3/', G = '/assets/godot/', F = '/assets/fusion/', C = '/assets/construct3/', P = '/assets/piskel/';
  function ic(dir, f, alt) { return '<img class="icon" src="' + dir + f + '" alt="' + alt + '">'; }

  var SHEETS = {
    'unreal-editor': {
      label: '🧭 Unreal: Not in Game',
      title: 'Moving around the level in Unreal (not in game)',
      intro: 'Use these in the editor, when you are building the level and not playing. Move the mouse over the viewport (the big middle area) first.',
      rows: [
        ['Look around', 'Hold the <b>right</b> mouse button and move the mouse'],
        ['Fly through the level', 'Hold the <b>right</b> mouse button, then press <b>W A S D</b> (forward, left, back, right). <b>E</b> goes up, <b>Q</b> goes down.'],
        ['Fly faster or slower', 'While holding the right mouse button, roll the mouse wheel. Or use the <b>Camera Speed</b> button ' + ic(U, 'icon-camera-speed.png', 'Camera Speed button') + ' at the top right of the viewport.'],
        ['Zoom in and out', 'Roll the mouse wheel'],
        ['Move forward and back, and turn', 'Hold the <b>left</b> mouse button and drag'],
        ['Slide up, down or sideways', 'Hold <b>both</b> mouse buttons and drag, or hold the mouse wheel down and drag'],
        ['Circle around an object', 'Click the object, then hold <b>Alt</b> and drag with the left mouse button'],
        ['Find an object', 'Double-click it in the <b>Outliner</b> ' + ic(U, 'icon-outliner-tab.png', 'Outliner icon') + ' (top right). Or click it and press <b>F</b>.'],
        ['Lost? Get back to the start', 'Double-click <b>PlayerStart</b> ' + ic(U, 'icon-outliner-player-start.png', 'PlayerStart icon') + ' in the Outliner'],
        ['Select, Move, Rotate, Scale', '<b>Q</b> ' + ic(U, 'icon-vp-select.png', 'Select tool') + ' · <b>W</b> ' + ic(U, 'icon-vp-move.png', 'Move tool') + ' · <b>E</b> ' + ic(U, 'icon-vp-rotate.png', 'Rotate tool') + ' · <b>R</b> ' + ic(U, 'icon-vp-scale.png', 'Scale tool') + ' (the buttons at the top left of the viewport)'],
        ['Drop an object onto the floor', 'Click it and press <b>End</b>'],
        ['Icons and grid disappeared', 'You are in Game View. Press <b>G</b> to switch it back.'],
        ['Undo a mistake', '<b>Edit → Undo</b> (Shortcut: Ctrl+Z)']
      ]
    },
    'unreal-game': {
      label: '🎮 Unreal: In Game',
      title: 'Playing the level in Unreal (in game)',
      intro: 'Use these after you press Play. Run and Jump are for the Third Person character; a lesson with a cube, car or robot gives its own keys.',
      rows: [
        ['Start playing', 'Click <b>Play</b> ' + ic(U, 'icon-pie-play.png', 'Play button: a green triangle') + ' (Shortcut: Alt+P)'],
        ['Make the game listen to you', '<b>Click once inside the game view.</b> The mouse pointer disappears. Until you do, your keys go to the editor.'],
        ['Run', '<b>W A S D</b>'],
        ['Turn and look around', 'Move the mouse'],
        ['Jump', '<b>Space</b>'],
        ['Get the mouse pointer back (keep playing)', '<b>Shift+F1</b>. Click in the game view again to carry on.'],
        ['Stop playing', '<b>Esc</b>, or click <b>Stop</b> ' + ic(U, 'icon-pie-stop.png', 'Stop button: a grey square')],
        ['Leave the character and look around', '<b>Eject</b> ' + ic(U, 'icon-pie-eject.png', 'Eject button') + ' (Shortcut: F8). The game keeps running and you fly the editor camera. Press <b>F8</b> again to go back into the character.'],
        ['After you stop', 'The view goes back to where it was before you pressed Play. If you stopped from Eject, double-click <b>PlayerStart</b> in the Outliner to find your way back.']
      ]
    },
    'blender': {
      label: '🧭 Blender: Navigate',
      title: 'Moving around in Blender',
      intro: 'Blender moves the view with the <b>middle</b> mouse button (press the wheel down), not the right button like Unreal. Move the mouse over the 3D Viewport first. The buttons on the right edge of the viewport do the same jobs with the left mouse button.',
      rows: [
        ['Turn the view around (orbit)', 'Hold the <b>middle</b> mouse button and drag. Or drag the <b>navigation gizmo</b> ' + ic(B, 'icon-nav-gizmo.png', 'Navigation gizmo: coloured X, Y and Z balls') + ' (top right).'],
        ['Slide the view (pan)', 'Hold <b>Shift</b> and the middle mouse button, then drag. Or drag the <b>hand</b> ' + ic(B, 'icon-nav-pan.png', 'Pan button: a hand') + '.'],
        ['Zoom in and out', 'Roll the mouse wheel. Or drag the <b>magnifier</b> ' + ic(B, 'icon-nav-zoom.png', 'Zoom button: a magnifying glass') + '.'],
        ['Look straight from the top, front or side', 'Click a coloured ball on the gizmo (Z = top). Or <b>View → Viewpoint → Top / Front / Right</b> (Shortcut: Numpad 7, 1, 3).'],
        ['Look through the camera', '<b>View → Cameras → Active Camera</b> ' + ic(B, 'icon-nav-camera-view.png', 'Camera view button: a small movie camera') + ' (Shortcut: Numpad 0)'],
        ['Perspective or flat (orthographic)', 'Click the <b>grid</b> button ' + ic(B, 'icon-nav-perspective-ortho.png', 'Perspective/Orthographic button: a grid') + '. (Shortcut: Numpad 5)'],
        ['Zoom to the selected object', '<b>View → Frame Selected</b> (Shortcut: Numpad .)'],
        ['Lost? See everything', '<b>View → Frame All</b> (Shortcut: Home)'],
        ['Select', 'Click an object. <b>Select → All</b> (Shortcut: A), <b>Select → None</b> (Shortcut: Alt+A).'],
        ['Move, Rotate, Scale', 'Toolbar on the left: <b>Move</b> ' + ic(B, 'icon-tool-move.png', 'Move tool') + ' · <b>Rotate</b> ' + ic(B, 'icon-tool-rotate.png', 'Rotate tool') + ' · <b>Scale</b> ' + ic(B, 'icon-tool-scale.png', 'Scale tool') + ' (Shortcut: G, R, S)'],
        ['Object Mode and Edit Mode', 'The <b>Mode</b> menu at the top left of the viewport: Object Mode ' + ic(B, 'icon-object-mode.png', 'Object Mode icon') + ', Edit Mode ' + ic(B, 'icon-mode-edit.png', 'Edit Mode icon') + ' (Shortcut: Tab)'],
        ['Type exact sizes and positions', '<b>View → Sidebar</b>, then the <b>Item</b> tab ' + ic(B, 'icon-sidebar-item-tab-flat.png', 'Sidebar Item tab') + ' (Shortcut: N)'],
        ['Play the animation', 'The <b>Play</b> button in the Timeline at the bottom (Shortcut: Spacebar)'],
        ['Undo a mistake', '<b>Edit → Undo</b> (Shortcut: Ctrl+Z)']
      ]
    },
    'unity-editor': {
      label: '🧭 Unity: Not in Play Mode',
      title: 'Moving around the Scene view in Unity',
      intro: 'Use these in the <b>Scene</b> view, when you are building and not playing. Move the mouse over the Scene view first.',
      rows: [
        ['Look around', 'Hold the <b>right</b> mouse button and move the mouse'],
        ['Fly through the scene', 'Hold the <b>right</b> mouse button, then press <b>W A S D</b>. <b>E</b> goes up, <b>Q</b> goes down. Hold <b>Shift</b> to go faster.'],
        ['Circle around (orbit)', 'Hold <b>Alt</b> and drag with the left mouse button'],
        ['Slide the view (pan)', 'Hold the mouse wheel down and drag'],
        ['Zoom in and out', 'Roll the mouse wheel'],
        ['Find an object', 'Double-click it in the <b>Hierarchy</b> (left). Or click it and press <b>F</b> with the mouse over the Scene view.'],
        ['Look from the top, front or side', 'Click an arrow on the <b>Scene gizmo</b> (top right of the Scene view). Click its centre cube to switch perspective and flat.'],
        ['Hand, Move, Rotate, Scale', 'The tool buttons (Shortcut: <b>Q W E R</b>)'],
        ['Undo a mistake', '<b>Edit → Undo</b> (Shortcut: Ctrl+Z)']
      ]
    },
    'unity-game': {
      label: '🎮 Unity: Play Mode',
      title: 'Playing your scene in Unity',
      intro: 'Use these after you press Play.',
      rows: [
        ['Start and stop playing', 'The <b>Play</b> button at the top middle (Shortcut: Ctrl+P). Click it again to stop.'],
        ['Pause', 'The <b>Pause</b> button beside Play (Shortcut: Ctrl+Shift+P)'],
        ['Make the game listen to you', 'Click once inside the <b>Game</b> view'],
        ['Controls', 'Use the keys your lesson gives (often <b>W A S D</b> or the arrow keys)'],
        ['Careful: changes in Play Mode', 'Anything you change while playing is <b>undone when you stop</b>. Stop first, then make changes.']
      ]
    },
    'godot-editor': {
      label: '🧭 Godot: Not Running',
      title: 'Moving around the editor in Godot',
      intro: 'Use these in the 2D or 3D view at the top middle, when you are building and not running the game.',
      rows: [
        ['Switch between 2D and 3D', 'The <b>2D</b> ' + ic(G, 'icon-main-2d.png', '2D button') + ' and <b>3D</b> ' + ic(G, 'icon-main-3d.png', '3D button') + ' buttons at the top middle'],
        ['3D: look and fly', 'Hold the <b>right</b> mouse button and move the mouse, then press <b>W A S D</b> to fly. <b>E</b> up, <b>Q</b> down.'],
        ['3D: circle around (orbit)', 'Hold the mouse wheel down and drag'],
        ['Slide the view (pan)', '3D: hold <b>Shift</b> and the mouse wheel, then drag. 2D: hold the mouse wheel down and drag.'],
        ['Zoom in and out', 'Roll the mouse wheel'],
        ['Find a node', 'Click it in the <b>Scene</b> dock (top left), move the mouse over the view and press <b>F</b>'],
        ['Select, Move, Rotate, Scale', 'Select ' + ic(G, 'icon-tool-select.png', 'Select tool') + ' · Move ' + ic(G, 'icon-tool-move.png', 'Move tool') + ' · Rotate ' + ic(G, 'icon-tool-rotate.png', 'Rotate tool') + ' · Scale ' + ic(G, 'icon-tool-scale.png', 'Scale tool') + ' (Shortcut: Q W E R)'],
        ['Undo a mistake', '<b>Edit → Undo</b> (Shortcut: Ctrl+Z)']
      ]
    },
    'godot-game': {
      label: '🎮 Godot: Running the Game',
      title: 'Running your game in Godot',
      intro: 'Use these after you run the game.',
      rows: [
        ['Run the whole game', '<b>Run Project</b> ' + ic(G, 'icon-run-project.png', 'Run Project button') + ' at the top right (Shortcut: F5)'],
        ['Run just this scene', '<b>Run Current Scene</b> ' + ic(G, 'icon-run-current-scene.png', 'Run Current Scene button') + ' (Shortcut: F6)'],
        ['Make the game listen to you', 'Click once inside the game window'],
        ['Controls', 'Use the keys your lesson gives (often the arrow keys or <b>W A S D</b>)'],
        ['Stop', '<b>Stop</b> ' + ic(G, 'icon-stop.png', 'Stop button') + ' (Shortcut: F8), or close the game window']
      ]
    },
    'scratch': {
      label: '🧭 Scratch: Navigate',
      title: 'Getting around Scratch',
      intro: 'Scratch has three areas: the blocks on the left, the code area in the middle, and the Stage (where the game plays) on the right.',
      rows: [
        ['Start the game', 'Click the <b>green flag</b> above the Stage'],
        ['Stop the game', 'Click the <b>red stop sign</b> beside the green flag'],
        ['Work on a sprite', 'Click it in the <b>Sprite pane</b> under the Stage. Its code shows in the middle.'],
        ['Add a block', 'Drag it from the left into the code area and snap it under another block'],
        ['Delete a block', 'Drag it back to the block list on the left. Or right-click it and choose <b>Delete Block</b>.'],
        ['Copy blocks', 'Right-click the top block and choose <b>Duplicate</b>'],
        ['Tidy the code area', 'Right-click an empty spot in the code area and choose <b>Clean up Blocks</b>'],
        ['Zoom the code', 'The <b>+</b>, <b>=</b> and <b>−</b> buttons at the bottom right of the code area (Shortcut: hold <b>Ctrl</b> and roll the center mouse wheel)'],
        ['Zoom your drawing', 'In the <b>Costumes</b> or <b>Backdrops</b> tab: the <b>+</b>, <b>=</b> and <b>−</b> buttons at the bottom right (Shortcut: hold <b>Ctrl</b> and roll the center mouse wheel)'],
        ['Bigger Stage', 'The <b>full screen</b> button at the top right of the Stage. Press <b>Esc</b> to come back.'],
        ['Undo', 'Right-click an empty spot in the code area and choose <b>Undo</b>']
      ]
    },
    'construct3': {
      label: '🧭 Construct 3: Navigate',
      title: 'Getting around Construct 3',
      intro: 'Construct 3 runs in the browser. The Layout tab is where you place things; the Event Sheet tab is where the game rules go.',
      rows: [
        ['Layout or Event Sheet', 'The tabs above the middle area: <b>Layout 1</b> ' + ic(C, 'icon-layout.png', 'Layout icon') + ' and <b>Event Sheet 1</b> ' + ic(C, 'icon-event-sheet.png', 'Event Sheet icon')],
        ['Zoom the layout', 'Hold <b>Ctrl</b> and roll the mouse wheel'],
        ['Scroll the layout', 'Roll the mouse wheel to go up and down. Hold the mouse wheel down and drag to move any way.'],
        ['Find an object', 'Click it in the <b>Project Bar</b> (top right) to see its properties in the <b>Properties Bar</b> (left)'],
        ['Play the game', '<b>Preview</b> ' + ic(C, 'icon-preview.png', 'Preview button') + ' at the top (Shortcut: F5). The game opens in a new window.'],
        ['Make the game listen to you', 'Click once inside the preview window'],
        ['Stop the game', 'Close the preview window'],
        ['Save', '<b>Save</b> ' + ic(C, 'icon-save.png', 'Save button') + ' (Shortcut: Ctrl+S)'],
        ['Undo a mistake', 'Ctrl+Z']
      ]
    },
    'piskel': {
      label: '🧭 Piskel: Navigate',
      title: 'Getting around Piskel',
      intro: 'Tools on the far left, frames beside them, the canvas in the middle, and the Preview with its tools on the right.',
      rows: [
        ['Draw one pixel', '<b>Pen</b> ' + ic(P, 'icon-pen.png', 'Pen tool') + ', then click. Right-click with the Pen erases.'],
        ['Fill an area', '<b>Paint bucket</b> ' + ic(P, 'icon-bucket.png', 'Paint bucket tool')],
        ['Zoom the canvas', 'Roll the mouse wheel over the canvas'],
        ['Find a pixel', 'The yellow numbers at the bottom right show the <b>column:row</b> under the mouse, counting from 0'],
        ['Add or copy a frame', '<b>Add new frame</b> under the frames, or <b>Duplicate</b> ' + ic(P, 'icon-duplicate.png', 'Duplicate icon') + ' on a frame'],
        ['Watch the animation', 'The <b>Preview</b> window at the top right. Its slider sets the speed (FPS).'],
        ['Grid on and off', 'Move the mouse to the top of the Preview, then click the <b>#</b> button'],
        ['Save and export', '<b>Save</b> ' + ic(P, 'icon-save.png', 'Save icon') + ' and <b>Export</b> ' + ic(P, 'icon-export.png', 'Export icon') + ' on the far right edge'],
        ['Undo a mistake', 'Ctrl+Z']
      ]
    },
    'maya': {
      label: '🧭 Maya: Navigate',
      title: 'Moving around in Maya',
      intro: 'Maya moves the view by holding <b>Alt</b> and a mouse button. Let go of Alt and the mouse selects things again. Move the mouse over the viewport (the big middle area) first. Y is up in Maya, not Z like Blender.',
      rows: [
        ['Turn the view around (tumble)', 'Hold <b>Alt</b> and the <b>left</b> mouse button, then drag. Or drag the <b>ViewCube</b> at the top right.'],
        ['Slide the view (track)', 'Hold <b>Alt</b> and the <b>middle</b> mouse button (press the wheel down), then drag'],
        ['Zoom in and out (dolly)', 'Roll the mouse wheel. Or hold <b>Alt</b> and the <b>right</b> mouse button, then drag.'],
        ['Look straight from the top, front or side', 'Click a face of the <b>ViewCube</b> (top right). Or in the viewport\'s own menus: <b>Panels → Orthographic → top / front / side</b>.'],
        ['Back to the 3D view', '<b>Panels → Perspective → persp</b>. Or click a corner of the ViewCube.'],
        ['One view or four views', 'Tap the <b>Spacebar</b> with the mouse over a view'],
        ['Zoom to the selected object', '<b>View → Frame Selection</b> (Shortcut: F)'],
        ['Lost? See everything', '<b>View → Frame All</b> (Shortcut: A). Or click the little house <b>Home</b> by the ViewCube.'],
        ['Select', 'Click an object. Drag a box around several. Hold <b>Shift</b> and click to add more.'],
        ['Select, Move, Rotate, Scale', 'Toolbox on the left: <b>Select</b> · <b>Move</b> · <b>Rotate</b> · <b>Scale</b> (Shortcut: Q, W, E, R, the same keys as Unreal)'],
        ['Pick vertices, edges or faces', 'Hold the <b>right</b> mouse button on the object and choose <b>Vertex</b>, <b>Edge</b>, <b>Face</b> or <b>Object Mode</b>. This is like Edit Mode in Blender.'],
        ['Type exact sizes and positions', 'The <b>Channel Box</b> on the right. If it is gone: <b>Windows → General Editors → Channel Box / Layer Editor</b>.'],
        ['Solid, wireframe or textured', '<b>Shading</b> menu at the top of the viewport (Shortcut: 4 wireframe, 5 solid, 6 textured)'],
        ['Model looks round and blobby', 'You pressed <b>3</b> (smooth preview). Click the model and press <b>1</b> to go back.'],
        ['Play the animation', 'The <b>Play</b> button at the bottom right, by the Time Slider (Shortcut: Alt+V)'],
        ['Undo a mistake', '<b>Edit → Undo</b> (Shortcut: Ctrl+Z)']
      ]
    },
    'fusion': {
      label: '🧭 Fusion: Navigate',
      title: 'Moving around in Fusion',
      intro: 'The navigation bar at the bottom middle of the canvas has a button for each move. Move the mouse over the canvas first.',
      rows: [
        ['Turn the model around (orbit)', 'Hold <b>Shift</b> and the mouse wheel, then drag. Or click <b>Orbit</b> ' + ic(F, 'icon-orbit.png', 'Orbit button') + ' and drag.'],
        ['Slide the view (pan)', 'Hold the mouse wheel down and drag. Or <b>Pan</b> ' + ic(F, 'icon-pan.png', 'Pan button') + '.'],
        ['Zoom in and out', 'Roll the mouse wheel. Or <b>Zoom</b> ' + ic(F, 'icon-zoom.png', 'Zoom button') + '.'],
        ['See the whole model', '<b>Fit</b> ' + ic(F, 'icon-fit.png', 'Fit button') + ' (Shortcut: F6)'],
        ['Look straight at a face or sketch', '<b>Look At</b> ' + ic(F, 'icon-look-at.png', 'Look At button') + ', then click the face'],
        ['Top, front or side view', 'Click a face of the <b>ViewCube</b> (top right)'],
        ['Lost? Back to the start', 'The little house <b>Home</b> ' + ic(F, 'icon-home.png', 'Home icon') + ' by the ViewCube (it shows when the mouse is near)'],
        ['Undo a mistake', 'Ctrl+Z, or step back in the Timeline at the bottom']
      ]
    }
  };

  // Each program: how to spot it (lesson program, or its name in a part title), its sheets at the top,
  // and which words in a part mean the student is about to need each sheet. Every lesson gets a sheet
  // for every program it uses (Rory, Dec 4, 2026).
  var ANY = /./;
  var PROGRAMS = [
    { name: /unreal/i, top: ['unreal-editor', 'unreal-game'], parts: [
      ['unreal-editor', /viewport|outliner|playerstart|into the level|move tool|rotate tool|scale tool|look around|landscape mode/i],
      ['unreal-game', /\bplay\b|alt\+p|game view|w a s d|wasd/i]] },
    { name: /blender/i, top: ['blender'], parts: [
      ['blender', /viewport|orbit|zoom|look around|frame selected|camera view|active camera|numpad|sidebar|edit mode|object mode|move tool|rotate tool|scale tool|\bselect\b/i]] },
    { name: /unity/i, top: ['unity-editor', 'unity-game'], parts: [
      ['unity-editor', /scene view|hierarchy|inspector|move tool|rotate tool|scale tool|look around/i],
      ['unity-game', /\bplay\b|ctrl\+p|game view/i]] },
    { name: /godot/i, top: ['godot-editor', 'godot-game'], parts: [
      ['godot-editor', /viewport|scene dock|\b2d\b|\b3d\b|move tool|rotate tool|scale tool|look around|inspector/i],
      ['godot-game', /run project|run current scene|\bf5\b|\bf6\b|\bplay\b/i]] },
    { name: /scratch/i, top: ['scratch'], parts: [['scratch', ANY]] },
    { name: /construct/i, top: ['construct3'], parts: [['construct3', /layout|event sheet|preview|project bar|properties bar/i]] },
    { name: /piskel/i, top: ['piskel'], parts: [['piskel', ANY]] },
    { name: /\bmaya\b/i, top: ['maya'], parts: [
      ['maya', /viewport|tumble|orbit|zoom|look around|viewcube|frame|channel box|edge loop|vertex|\bedge\b|\bface\b|move tool|rotate tool|scale tool|\bselect\b/i]] },
    { name: /fusion/i, top: ['fusion'], parts: [['fusion', /sketch|extrude|orbit|viewcube|canvas|look at|model|setup|toolpath/i]] }
  ];
  function progFor(text) { return PROGRAMS.filter(function (p) { return p.name.test(text); })[0]; }

  var css = document.createElement('style');
  css.textContent =
    '.cheatrow{display:flex;flex-wrap:wrap;gap:8px;margin:8px 0 12px}' +
    '.cheatrow button{cursor:pointer;border:1px solid #23446e;background:#e9f0fa;color:#23446e;border-radius:8px;padding:6px 12px;font:inherit;font-size:14px;font-weight:600}' +
    '.cheatrow button:hover{filter:brightness(.92)}' +
    '.cs-blender{border-color:#b85a00!important;background:#fff1e3!important;color:#8a4300!important}' +
    '.cs-unity{border-color:#333!important;background:#eee!important;color:#222!important}' +
    '.cs-godot{border-color:#3d78a8!important;background:#e6f1fa!important;color:#245078!important}' +
    '.cs-scratch{border-color:#d9861a!important;background:#fff4dc!important;color:#8a5200!important}' +
    '.cs-construct3{border-color:#2f8a3b!important;background:#e8f6ea!important;color:#1f5e28!important}' +
    '.cs-piskel{border-color:#7a4fd6!important;background:#f1ebfc!important;color:#4d2c96!important}' +
    '.cs-maya{border-color:#1fa3a3!important;background:#e3f6f6!important;color:#136b6b!important}' +
    '.cs-fusion{border-color:#c25b12!important;background:#fdeee3!important;color:#87400c!important}' +
    '.cheatbg{position:fixed;inset:0;background:rgba(10,20,40,.55);z-index:9999;display:flex;align-items:flex-start;justify-content:center;padding:4vh 12px;overflow:auto}' +
    '.cheatbox{background:#fff;color:#1d2433;border-radius:12px;max-width:760px;width:100%;padding:18px 20px 20px;box-shadow:0 10px 40px rgba(0,0,0,.35)}' +
    '.cheatbox h2{margin:0 0 6px;font-size:22px}.cheatbox p{margin:0 0 12px;color:#4a5468}' +
    '.cheatbox table{width:100%;border-collapse:collapse}.cheatbox td{border-top:1px solid #dfe4ec;padding:8px 6px;vertical-align:top}' +
    '.cheatbox td:first-child{font-weight:600;width:34%}' +
    '.cheatbox .cx{float:right;border:0;background:#e9f0fa;border-radius:8px;padding:4px 10px;font-size:18px;cursor:pointer}' +
    '.cheatbox img.icon{height:1.6em;width:auto;vertical-align:middle;margin:0 .2em}';
  document.head.appendChild(css);

  function open(kind) {
    var s = SHEETS[kind]; if (!s) return;
    var bg = document.createElement('div'); bg.className = 'cheatbg';
    bg.innerHTML = '<div class="cheatbox" role="dialog" aria-label="' + s.title + '"><button class="cx" type="button" aria-label="Close">✕</button><h2>' + s.label.replace(/^\S+\s/, '') + '</h2><p><b>' + s.title + '.</b> ' + s.intro + '</p><table>' +
      s.rows.map(function (r) { return '<tr><td>' + r[0] + '</td><td>' + r[1] + '</td></tr>'; }).join('') + '</table></div>';
    function close() { bg.remove(); document.removeEventListener('keydown', esc); }
    function esc(e) { if (e.key === 'Escape') close(); }
    bg.addEventListener('click', function (e) { if (e.target === bg || e.target.classList.contains('cx')) close(); });
    document.addEventListener('keydown', esc);
    document.body.appendChild(bg);
  }
  window.openCheatSheet = open;

  function row(kinds) {
    var r = document.createElement('div'); r.className = 'cheatrow';
    kinds.forEach(function (k) {
      var b = document.createElement('button'); b.type = 'button'; b.textContent = SHEETS[k].label;
      b.className = 'cs-' + k.split('-')[0];
      b.addEventListener('click', function () { open(k); }); r.appendChild(b);
    });
    return r;
  }
  function uniq(a) { return a.filter(function (x, i) { return a.indexOf(x) === i; }); }

  var lessonProg = progFor(document.body.getAttribute('data-program') || '');
  var used = lessonProg ? [lessonProg] : [];
  Array.prototype.forEach.call(document.querySelectorAll('details.part'), function (d) {
    var h = d.querySelector('summary h2'), title = h ? h.textContent : '';
    if (!/^(Part|Bonus|Extra)\b/i.test(title)) return;   // not Troubleshooting
    // A part that names another program in its title, e.g. "(Blender)" or "Draw the sprites in Piskel", uses that program's sheets.
    var p = progFor(title.replace(/^(Part|Bonus|Extra)[^·]*·/i, '')) || lessonProg; if (!p) return;
    if (used.indexOf(p) < 0) used.push(p);
    var body = d.querySelector('.body'); if (!body) return;
    var text = body.textContent;
    // a part in a different program from the lesson always gets that program's sheets, since switching is the hard bit
    var kinds = p !== lessonProg ? p.top.slice() : uniq(p.parts.filter(function (r) { return r[1].test(text); }).map(function (r) { return r[0]; }));
    if (kinds.length) body.insertBefore(row(kinds), body.firstChild);
  });
  // Top of the lesson: a sheet for every program the lesson uses.
  var top = []; used.forEach(function (p) { top = top.concat(p.top); }); top = uniq(top);
  var header = document.querySelector('#lesson header, .wrap header');
  if (top.length && header) header.parentNode.insertBefore(row(top), header.nextSibling);
})();
