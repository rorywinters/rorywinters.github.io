// ==========================================================
//  MOTOCROSS - TV / CLEAN SCREEN MODE - V1 (build mx-31, DRAFT)
//  Rory, Dec 3 2026: casting the phone to the TV from the couch.
//  Screen mirroring copies the whole phone screen, so this mode makes the
//  on-screen controls nearly see-through. They light up while a thumb is on
//  the screen and fade out again 2.5 s after you let go, so the TV mostly
//  shows the track. Top bar fades too (still tappable).
//  Also: goes full screen and holds landscape so the picture fills the TV.
//  Turn on with the TV button in the top bar (or the T key). Remembered.
// ==========================================================
(function () {
  const IDLE = 0.12, ACTIVE = 0.55, FADE_MS = 2500;
  const css = document.createElement('style');
  css.textContent = `
  .top button#tvBtn.on { background: #0e7490; }
  body.tvClean #touch > *, body.tvClean #touch button, body.tvClean #pdSlider, body.tvClean #pdTurnBtn,
  body.tvClean #pdZero, body.tvClean #tiltIndMx, body.tvClean .top {
    opacity: var(--tvOp, ${IDLE}); transition: opacity .6s; }
  body.tvClean.tvTouch #touch > *, body.tvClean.tvTouch #touch button, body.tvClean.tvTouch #pdSlider,
  body.tvClean.tvTouch #pdTurnBtn, body.tvClean.tvTouch #pdZero, body.tvClean.tvTouch #tiltIndMx,
  body.tvClean.tvTouch .top { --tvOp: ${ACTIVE}; transition: opacity .1s; }
  body.tvClean .top #tvBtn { opacity: 1; }
  body.tvClean #keyGuide, body.tvClean #pdHint { display: none !important; }
  body.tvClean #hud { opacity: .7; transform: translateX(-50%) scale(.8); transform-origin: bottom center; }
  body.tvClean #goal { opacity: .8; }
  #tvNote { position: fixed; left: 50%; top: 18%; transform: translateX(-50%); z-index: 41; background: rgba(8,51,68,.95);
    border: 2px solid #22d3ee; border-radius: 10px; padding: 8px 14px; font: 700 14px/1.4 system-ui, sans-serif; color: #fff;
    text-align: center; max-width: min(480px, 90vw); pointer-events: none; transition: opacity .5s; }
  `;
  document.head.append(css);

  let on = false, timer = 0;
  try { on = localStorage.getItem('mxTvClean') === '1'; } catch (e) {}

  function note(text) {
    let n = document.getElementById('tvNote');
    if (!n) { n = document.createElement('div'); n.id = 'tvNote'; document.body.append(n); }
    n.textContent = text; n.style.opacity = 1;
    clearTimeout(n._t); n._t = setTimeout(() => { n.style.opacity = 0; }, 4000);
  }

  function wake() {
    if (!on) return;
    document.body.classList.add('tvTouch');
    clearTimeout(timer);
  }
  function sleepSoon() {
    if (!on) return;
    clearTimeout(timer);
    timer = setTimeout(() => document.body.classList.remove('tvTouch'), FADE_MS);
  }

  function fullscreen() {
    const d = document.documentElement;
    if (document.fullscreenElement || !d.requestFullscreen) return;
    d.requestFullscreen({ navigationUI: 'hide' }).then(() => {
      if (screen.orientation && screen.orientation.lock) screen.orientation.lock('landscape').catch(() => {});
    }).catch(() => {});
  }

  function set(v, fromTap) {
    on = v;
    document.body.classList.toggle('tvClean', on);
    document.body.classList.remove('tvTouch');
    const b = document.getElementById('tvBtn');
    if (b) { b.classList.toggle('on', on); b.textContent = on ? 'TV: ON' : 'TV'; }
    try { localStorage.setItem('mxTvClean', on ? '1' : '0'); } catch (e) {}
    if (on && fromTap) {
      fullscreen();
      note('TV mode: controls fade out when you let go, and light up when you touch the screen. Cast or Smart View your phone to the TV.');
    }
    if (on) { wake(); sleepSoon(); }
  }

  function addButton() {
    const top = document.getElementById('top');
    if (!top || document.getElementById('tvBtn')) return;
    const b = document.createElement('button');
    b.id = 'tvBtn'; b.type = 'button';
    b.title = 'TV / clean screen: for casting to a TV. Controls fade out until you touch the screen (T)';
    b.textContent = 'TV';
    b.addEventListener('click', () => set(!on, true));
    const ref = document.getElementById('vocabBtn');
    top.insertBefore(b, ref || null);
  }

  window.addEventListener('pointerdown', wake, true);
  window.addEventListener('touchstart', wake, { capture: true, passive: true });
  window.addEventListener('pointerup', e => { if (e.pointerType !== 'touch') sleepSoon(); }, true);
  window.addEventListener('touchend', e => { if (!e.touches.length) sleepSoon(); }, { capture: true, passive: true });
  window.addEventListener('touchcancel', e => { if (!e.touches.length) sleepSoon(); }, { capture: true, passive: true });
  window.addEventListener('keydown', e => {
    if ((e.key === 't' || e.key === 'T') && !e.repeat && !/INPUT|SELECT|TEXTAREA/.test((e.target.tagName || ''))) set(!on, true);
  });

  function init() { addButton(); set(on, false); }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', init); else init();
  window.MXTV = { set: v => set(!!v, false), get on() { return on; } };
})();
