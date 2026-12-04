// Script 5 - Navigate cheat sheets for Unreal lessons (Rory, Dec 4, 2026).
// Two pop-up sheets: "In Game" (after pressing Play) and "Not in Game" (moving around the editor).
// md-lesson.js puts <div class="cheatrow" data-kinds="..."></div> at the top of every Unreal lesson
// and at the start of each part that needs them; this file turns those into buttons and opens the sheets.
(function () {
  var I = '/assets/unreal/';
  function ic(f, alt) { return '<img class="icon" src="' + I + f + '" alt="' + alt + '">'; }
  var SHEETS = {
    editor: {
      label: '🧭 Navigate: Not in Game',
      title: 'Moving around the level (not in game)',
      intro: 'Use these in the editor, when you are building the level and not playing. Move the mouse over the viewport (the big middle area) first.',
      rows: [
        ['Look around', 'Hold the <b>right</b> mouse button and move the mouse'],
        ['Fly through the level', 'Hold the <b>right</b> mouse button, then press <b>W A S D</b> (forward, left, back, right). <b>E</b> goes up, <b>Q</b> goes down.'],
        ['Fly faster or slower', 'While holding the right mouse button, roll the mouse wheel. Or use the <b>Camera Speed</b> button ' + ic('icon-camera-speed.png', 'Camera Speed button') + ' at the top right of the viewport.'],
        ['Zoom in and out', 'Roll the mouse wheel'],
        ['Move forward and back, and turn', 'Hold the <b>left</b> mouse button and drag'],
        ['Slide up, down or sideways', 'Hold <b>both</b> mouse buttons and drag, or hold the mouse wheel down and drag'],
        ['Circle around an object', 'Click the object, then hold <b>Alt</b> and drag with the left mouse button'],
        ['Find an object', 'Double-click it in the <b>Outliner</b> ' + ic('icon-outliner-tab.png', 'Outliner icon') + ' (top right). Or click it and press <b>F</b>.'],
        ['Lost? Get back to the start', 'Double-click <b>PlayerStart</b> ' + ic('icon-outliner-player-start.png', 'PlayerStart icon') + ' in the Outliner'],
        ['Select, Move, Rotate, Scale', '<b>Q</b> ' + ic('icon-vp-select.png', 'Select tool') + ' · <b>W</b> ' + ic('icon-vp-move.png', 'Move tool') + ' · <b>E</b> ' + ic('icon-vp-rotate.png', 'Rotate tool') + ' · <b>R</b> ' + ic('icon-vp-scale.png', 'Scale tool') + ' (the buttons at the top left of the viewport)'],
        ['Drop an object onto the floor', 'Click it and press <b>End</b>'],
        ['Icons and grid disappeared', 'You are in Game View. Press <b>G</b> to switch it back.'],
        ['Undo a mistake', '<b>Edit → Undo</b> (Shortcut: Ctrl+Z)']
      ]
    },
    game: {
      label: '🎮 Navigate: In Game',
      title: 'Playing the level (in game)',
      intro: 'Use these after you press Play. Run and Jump are for the Third Person character; a lesson with a cube, car or robot gives its own keys.',
      rows: [
        ['Start playing', 'Click <b>Play</b> ' + ic('icon-pie-play.png', 'Play button: a green triangle') + ' (Shortcut: Alt+P)'],
        ['Make the game listen to you', '<b>Click once inside the game view.</b> The mouse pointer disappears. Until you do, your keys go to the editor.'],
        ['Run', '<b>W A S D</b>'],
        ['Turn and look around', 'Move the mouse'],
        ['Jump', '<b>Space</b>'],
        ['Get the mouse pointer back (keep playing)', '<b>Shift+F1</b>. Click in the game view again to carry on.'],
        ['Stop playing', '<b>Esc</b>, or click <b>Stop</b> ' + ic('icon-pie-stop.png', 'Stop button: a grey square')],
        ['Leave the character and look around', '<b>Eject</b> ' + ic('icon-pie-eject.png', 'Eject button') + ' (Shortcut: F8). The game keeps running and you fly the editor camera. Press <b>F8</b> again to go back into the character.'],
        ['After you stop', 'The view goes back to where it was before you pressed Play. If you stopped from Eject, double-click <b>PlayerStart</b> in the Outliner to find your way back.']
      ]
    }
  };

  var css = document.createElement('style');
  css.textContent =
    '.cheatrow{display:flex;flex-wrap:wrap;gap:8px;margin:8px 0 12px}' +
    '.cheatrow button{cursor:pointer;border:1px solid #23446e;background:#e9f0fa;color:#23446e;border-radius:8px;padding:6px 12px;font:inherit;font-size:14px;font-weight:600}' +
    '.cheatrow button:hover{background:#23446e;color:#fff}' +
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

  function fill() {
    Array.prototype.forEach.call(document.querySelectorAll('.cheatrow:not([data-done])'), function (row) {
      row.setAttribute('data-done', '1');
      (row.getAttribute('data-kinds') || '').split(',').forEach(function (k) {
        k = k.trim(); if (!SHEETS[k]) return;
        var b = document.createElement('button'); b.type = 'button'; b.textContent = SHEETS[k].label;
        b.addEventListener('click', function () { open(k); });
        row.appendChild(b);
      });
    });
  }
  fill();
})();
