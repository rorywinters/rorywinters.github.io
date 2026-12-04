// Script 5 - Navigate cheat sheets (Rory, Dec 4, 2026).
// One script for every program: each program lists its sheets, which sheets go at the top of its lessons,
// and which words in a part mean the student is about to need a sheet. A part whose title says "(Blender)"
// uses the Blender sheet even inside another program's lesson (Blender parts in Unreal lessons).
// To add a program (Unity, Godot...), add its sheets to SHEETS and a line to PROGRAMS. Every lesson updates.
(function () {
  var U = '/assets/unreal/', B = '/assets/blender5.3/';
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
    }
  };

  // Which sheets each program uses: at the top of every lesson, and per part when the part's words match.
  var PROGRAMS = [
    { match: /^unreal/i, top: ['unreal-editor', 'unreal-game'], parts: [
      ['unreal-editor', /viewport|outliner|playerstart|into the level|move tool|rotate tool|scale tool|look around|landscape mode/i],
      ['unreal-game', /\bplay\b|alt\+p|game view|w a s d|wasd/i]] },
    { match: /^blender/i, top: ['blender'], parts: [
      ['blender', /viewport|orbit|zoom|look around|frame selected|camera view|active camera|numpad|sidebar|edit mode|object mode|move tool|rotate tool|scale tool|\bselect\b/i]] }
  ];
  var BLENDER_PART = [['blender', /./]];   // a "(Blender)" part inside another program's lesson always gets the Blender sheet

  var css = document.createElement('style');
  css.textContent =
    '.cheatrow{display:flex;flex-wrap:wrap;gap:8px;margin:8px 0 12px}' +
    '.cheatrow button{cursor:pointer;border:1px solid #23446e;background:#e9f0fa;color:#23446e;border-radius:8px;padding:6px 12px;font:inherit;font-size:14px;font-weight:600}' +
    '.cheatrow button.bl{border-color:#b85a00;background:#fff1e3;color:#8a4300}' +
    '.cheatrow button:hover{background:#23446e;color:#fff}.cheatrow button.bl:hover{background:#b85a00;color:#fff}' +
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
      if (/^blender/.test(k)) b.className = 'bl';
      b.addEventListener('click', function () { open(k); }); r.appendChild(b);
    });
    return r;
  }
  function uniq(a) { return a.filter(function (x, i) { return a.indexOf(x) === i; }); }

  var prog = document.body.getAttribute('data-program') || '';
  var cfg = PROGRAMS.filter(function (p) { return p.match.test(prog); })[0];
  var anyBlenderPart = false;
  Array.prototype.forEach.call(document.querySelectorAll('details.part'), function (d) {
    var h = d.querySelector('summary h2'), title = h ? h.textContent : '';
    if (!/^(Part|Bonus|Extra)\b/i.test(title)) return;   // not Troubleshooting
    var isB = /\(Blender\)/i.test(title); if (isB) anyBlenderPart = true;
    var rules = isB ? BLENDER_PART : (cfg ? cfg.parts : []);
    var body = d.querySelector('.body'); if (!body) return;
    var text = body.textContent;
    var kinds = uniq(rules.filter(function (r) { return r[1].test(text); }).map(function (r) { return r[0]; }));
    if (kinds.length) body.insertBefore(row(kinds), body.firstChild);
  });
  // Top of the lesson: the program's own sheets, plus Blender's if the lesson has Blender parts.
  var top = cfg ? cfg.top.slice() : []; if (anyBlenderPart && top.indexOf('blender') < 0) top.unshift('blender');
  var header = document.querySelector('#lesson header, .wrap header');
  if (top.length && header) header.parentNode.insertBefore(row(top), header.nextSibling);
})();
