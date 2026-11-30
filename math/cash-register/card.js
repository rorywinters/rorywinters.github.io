// ==========================================================
//  MATH LAB - CASH REGISTER - CARD PAYMENTS - V1
//  A pretend counter payment terminal. The student is the cashier;
//  the customer is simulated. No real brands: the cards are
//  "MapleCard credit" and "Prairie Debit", the terminal is a "TillPad".
//  The card face only ever says PLAY CARD **** 0000. PINs show as dots.
//
//  API (called by register.js):
//   startCardPayment({ host, amountCents, level, mode, onDone })
//     host        element to draw in (emptied when finished)
//     amountCents exact total (card payments are NOT rounded to 5¢)
//     level       1–6     mode 'test' | 'teach'
//     onDone({ paid, method, amountCents, cashbackCents, mixed:false, steps, refund, entry })
//       cashbackCents > 0: the register must have the student hand that cash over.
//   Optional extras (the register does not need them; the demo page uses them):
//     items:[{name,cents}] for the receipt, scenario:'approve'|'declined'|'taplimit'|
//     'wrongpin'|'removed'|'cashback'|'refund'|'swipe', method:'credit'|'debit',
//     entry:'tap'|'insert'|'swipe', cashback:2000|4000|6000, delayMs (customer speed),
//     allowRefund (let level 6 pick a refund at random; off by default, because a
//     refund gives money back instead of taking it).
//   cardScore(steps) -> { points, of, notes:[] }
//
//  Levels: 1–3 tap only, simple approve (2+ also read the screen)
//          4 insert + PIN, debit vs credit (an occasional wrong PIN)
//          5 cash back on debit
//          6 purchase/refund choice, key the amount, declines, tap limit,
//            wrong PIN, card removed too early
//  Each cashier decision is one step: ok = right on the first try.
// ==========================================================

const TAP_LIMIT = 20000;          // $200 tap limit (Rory, Nov 30 2026)
const CREDIT = 'MapleCard credit', DEBIT = 'Prairie Debit';
const money = c => '$' + (Math.abs(c) / 100).toFixed(2).replace(/\B(?=(\d{3})+(?!\d))/g, ',');
const pick = a => a[Math.floor(Math.random() * a.length)];
const shuffle = a => { for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; };
const esc = s => String(s).replace(/[&<>"]/g, ch => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[ch]));

// what each step is, for the score notes
const STEP_NOTES = {
  'choose type': 'Pick Purchase for a sale and Refund only when giving money back.',
  'key amount': 'Key the exact register total and check it before pressing OK.',
  'say amount': 'Say the exact card total out loud. Card totals are not rounded to 5¢.',
  'hand terminal': 'Turn the terminal to the customer. They hold their own card.',
  'read screen': 'Read the terminal screen before you act.',
  'tap limit': 'Over the tap limit, ask the customer to insert the card.',
  'wrong pin': 'Wrong PIN: ask the customer to try again. Never ask for the PIN.',
  'card removed': 'Card pulled out too soon: ask them to insert it again and leave it in.',
  'declined': 'Declined: stay polite and ask for another way to pay.',
  'read method': 'Check whether it went through as credit or debit.',
  'cash back': 'Hand over exactly the cash back amount shown on the screen.',
  'receipt': 'Ask "Do you want your receipt?"',
};

export function cardScore(steps) {
  const list = (steps || []).filter(s => !s.teach);
  const points = list.filter(s => s.ok).length, notes = [];
  list.forEach(s => { if (!s.ok) notes.push((STEP_NOTES[s.step] || s.step) + (s.note ? ' (' + s.note + ')' : '')); });
  return { points, of: list.length, notes };
}

// ---------- Teach mode explanations ----------
const TEACH = {
  start: a => `<b>Card totals are not rounded.</b> Canada stopped making pennies in 2013, so <i>cash</i> totals are rounded to the nearest 5¢. A card moves the money electronically, so the card total is the exact amount: <b>${money(a)}</b>, to the cent.`,
  type: 'On the hardest level you pick <b>Purchase</b> or <b>Refund</b> on the terminal first. Picking the wrong one would take money when you meant to give it back (or the other way round).',
  key: 'Key the total the way a real terminal does: the digits fill in from the right, so 1 2 3 7 shows $12.37. Check it against the register <b>before</b> you press OK.',
  say: 'Say the exact amount: card totals are not rounded to 5¢. Saying the amount out loud lets the customer check it before they pay. It catches keying mistakes before any money moves.',
  hand: 'Turn the terminal to the customer. <b>They</b> hold the card. You never take their card to tap it yourself.',
  choose: '<b>Debit</b> takes money straight from the customer\'s bank account. <b>Credit</b> is borrowed money that the customer pays back to the card company later.',
  cashback: '<b>Cash back</b> (debit only): the terminal charges the purchase <b>plus</b> the cash back to the customer\'s bank account, and you hand that cash out of the drawer. The drawer ends with less cash, but the store gets that money back from the bank.',
  present: 'The customer can <b>tap</b> (quick, small amounts), <b>insert</b> the chip and type a PIN, or (rarely) <b>swipe</b>.',
  pin: '<b>The PIN is the customer\'s secret.</b> Look away while they type it. Never ask for it, never type it for them.',
  taplimit: a => `Tap has a limit (here <b>${money(TAP_LIMIT)}</b>). ${money(a)} is over it, so the screen says <b>Please insert card</b> and the customer must use the chip and PIN.`,
  wrongpin: 'A wrong PIN is the customer\'s to fix. Ask them to try again. Never ask what their PIN is.',
  removed: 'A chip card must stay in until the screen says <b>Remove card</b>. If it comes out early, the payment is cancelled and has to start again.',
  processing: 'The terminal is asking the card company or bank to approve the payment.',
  declined: 'Declined can happen for many reasons. Stay calm and private: don\'t guess why out loud. Ask for another card or another way to pay (the register can take cash instead).',
  approved: 'APPROVED means the money is paid. For a chip card, wait for <b>Remove card</b>.',
  method: 'The screen and receipt say how they paid. This matters for refunds: a refund goes back to the same card.',
  givecash: 'Now the register will ask you to hand the cash back amount to the customer from the drawer.',
  receipt: 'Ask, don\'t assume. The receipt only shows the last four digits of the card, never the whole number.',
  done: 'Done. Hand back the receipt (if they want it) and thank the customer.',
  refund: 'A <b>refund</b> puts money back on the same card the customer paid with. Pick <b>Refund</b>, not Purchase.',
};
const SAFETY = '<b>Card safety:</b> the cashier never asks for, watches or types a PIN, and never writes down card numbers.';

// ---------- styles (scoped to .ccp; uses math.css colours where present) ----------
const CSS = `
.ccp{--ink:#14232f;--muted:#5a6b78;--line:#d3dde5;--accent:#0f6aa6;--good:#13784a;--bad:#a2421a;
  display:grid;grid-template-columns:minmax(250px,320px) minmax(0,1fr);gap:12px;align-items:start;color:var(--ink);
  font-family:system-ui,-apple-system,"Segoe UI",Roboto,sans-serif;width:100%}
.ccp *{box-sizing:border-box}
.ccp-side{display:flex;flex-direction:column;align-items:center;gap:6px;min-width:0}
.ccp-face{font-size:.8rem;font-weight:600;padding:3px 10px;border-radius:999px;background:#e6eef5;color:#2b4456;white-space:nowrap}
.ccp-face.cust{background:#fef3c7;color:#7c2d12}
.ccp-cust{min-height:2.6em;max-width:100%;font-size:.9rem;padding:5px 10px;border-radius:12px;background:#fff;border:1px solid var(--line);position:relative;text-align:center}
.ccp-cust:empty{visibility:hidden}
.ccp-cust b{color:#7c2d12}
.ccp-term{position:relative;width:240px;max-width:100%;background:linear-gradient(#3a4652,#25303a);border-radius:22px 22px 30px 30px;padding:12px 14px 16px;box-shadow:0 4px 10px #0003;transition:transform .35s}
.ccp-term.cust{transform:rotate(-4deg)}
.ccp-brand{color:#cfd8df;font-size:.72rem;letter-spacing:.14em;text-align:center;margin-bottom:6px;font-weight:700}
.ccp-reader{position:absolute;top:8px;right:14px;width:22px;height:16px}
.ccp-scr{background:#dff0e6;border:3px solid #18212a;border-radius:8px;min-height:118px;padding:6px 8px;font-family:"Courier New",monospace;color:#0e2a1c;text-align:center;display:flex;flex-direction:column;justify-content:center;gap:2px}
.ccp-scr .s1{font-size:.78rem;font-weight:700;letter-spacing:.04em}
.ccp-scr .s2{font-size:1.35rem;font-weight:700}
.ccp-scr .s3{font-size:.8rem}
.ccp-scr .ok{color:#0b6b36}.ccp-scr .no{color:#a2421a}
.ccp-scr .dots{font-size:1.3rem;letter-spacing:.2em}
.ccp-keys{display:grid;grid-template-columns:repeat(3,1fr);gap:6px;margin-top:10px}
.ccp-keys button{min-height:34px;border-radius:7px;border:1px solid #11181f;background:#566370;color:#fff;font:700 1rem system-ui,sans-serif;cursor:pointer;padding:0}
.ccp-keys button:disabled{opacity:1;cursor:default}
.ccp-keys button.cx{background:#b4362a}.ccp-keys button.cl{background:#d6a516;color:#1d1300}.ccp-keys button.okb{background:#1f8a4c}
.ccp-keys button.lit{outline:3px solid #f0b429}
.ccp.keying .ccp-keys button:not(:disabled):hover{filter:brightness(1.15)}
.ccp-slot{width:70%;height:7px;margin:12px auto 0;border-radius:4px;background:#11181f}
.ccp-card{position:absolute;width:120px;height:76px;left:50%;margin-left:-60px;transition:top .5s,opacity .4s,transform .5s;pointer-events:none;opacity:0;top:-40px;z-index:2}
.ccp-card.show{opacity:1}
.ccp-card.tap{top:-24px;transform:rotate(-8deg)}
.ccp-card.insert{top:calc(100% - 48px)}
.ccp-side{padding-bottom:30px}
.ccp-card.swipe{top:40%;transform:translateX(60px) rotate(90deg)}
.ccp-panel{display:flex;flex-direction:column;gap:8px;min-width:0}
.ccp-box{background:#fff;border:1px solid var(--line);border-radius:10px;padding:8px 10px}
.ccp-reg{display:flex;flex-wrap:wrap;gap:4px 14px;align-items:baseline}
.ccp-reg .big{font-size:1.4rem;font-weight:700;font-variant-numeric:tabular-nums}
.ccp-reg .lv{font-size:.78rem;padding:2px 8px;border-radius:999px;background:#e6eef5;color:#2b4456}
.ccp-q{font-weight:600;line-height:1.4}
.ccp-q small{display:block;font-weight:400;color:var(--muted)}
.ccp-ch{display:flex;flex-direction:column;gap:6px;margin-top:6px}
.ccp-ch:empty{display:none}
.ccp-ch button{text-align:left;border:1px solid #b4c4d0;background:#fff;border-radius:8px;padding:7px 10px;min-height:38px;cursor:pointer;font:inherit;color:inherit}
.ccp-ch button:hover{background:#f2f7fb}
.ccp-ch button.wrong{background:#fdecea;border-color:#d9806b;text-decoration:line-through;color:#7a2e1a}
.ccp-ch button.right{background:#dcf5e7;border-color:#3f9f6c}
.ccp-ch button.go{background:var(--accent);border-color:var(--accent);color:#fff;font-weight:600;text-align:center}
.ccp-fb{font-weight:600;min-height:1.2em}
.ccp-fb:empty{display:none}
.ccp-fb.good{color:var(--good)}.ccp-fb.bad{color:var(--bad)}
.ccp-teach{background:#fffbeb;border:1px dashed #e5c07b;border-radius:8px;padding:7px 10px;line-height:1.5}
.ccp-teach:empty{display:none}
.ccp-safe{background:#eef6fd;border:1px solid #9cc6e6;border-radius:8px;padding:6px 10px;font-size:.9rem;line-height:1.45}
.ccp-next{align-self:flex-start;background:#fef3c7;border:1px solid #d97706;color:#7c2d12;font-weight:700;border-radius:8px;padding:6px 16px;min-height:38px;cursor:pointer;font:inherit}
.ccp-next:hover{background:#fde68a}
.ccp-rc{align-self:center;width:230px;max-width:100%;background:#fffef8;border:1px solid #d8d2bd;box-shadow:0 2px 6px #0002;padding:10px 12px;font-family:"Courier New",monospace;font-size:.8rem;line-height:1.35;color:#222}
.ccp-rc .c{text-align:center}.ccp-rc .row{display:flex;justify-content:space-between;gap:8px}
.ccp-rc .big{font-weight:700;font-size:.92rem}
.ccp-rc hr{border:0;border-top:1px dashed #999;margin:5px 0}
@media (max-width:640px){
  .ccp{grid-template-columns:1fr;gap:8px}
  .ccp-term{width:220px;padding:10px 12px 12px}
  .ccp-scr{min-height:100px}
  .ccp-keys button{min-height:30px}
  .ccp-reg .big{font-size:1.2rem}
  .ccp:not(.keying) .ccp-keys{display:none}
  .ccp-cust:empty{display:none}
  .ccp-card.insert{top:calc(100% - 20px)}
  .ccp:not(.keying) .ccp-side{padding-bottom:58px}
  .ccp-side{flex-direction:column}
}`;

function addStyle() {
  if (document.getElementById('ccp-style')) return;
  const s = document.createElement('style'); s.id = 'ccp-style'; s.textContent = CSS; document.head.appendChild(s);
}

function cardSVG(method) {
  const deb = method === 'debit', bg = deb ? '#2f7d5b' : '#8e3b3b', bg2 = deb ? '#1f5c42' : '#6a2626';
  return `<svg viewBox="0 0 120 76" width="120" height="76" aria-hidden="true">
    <defs><linearGradient id="ccpg${deb ? 'd' : 'c'}" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="${bg}"/><stop offset="1" stop-color="${bg2}"/></linearGradient></defs>
    <rect x="1" y="1" width="118" height="74" rx="8" fill="url(#ccpg${deb ? 'd' : 'c'})" stroke="#111" stroke-width="1"/>
    <text x="8" y="15" font-family="Arial" font-size="9" font-weight="700" fill="#fff">PLAY CARD</text>
    <rect x="10" y="24" width="18" height="14" rx="2" fill="#e8c766" stroke="#8a6d1d"/>
    <path d="M100 22 a8 8 0 0 1 0 14 M104 19 a12 12 0 0 1 0 20" fill="none" stroke="#fff" stroke-width="1.6"/>
    <text x="8" y="54" font-family="Courier New" font-size="10" fill="#fff">**** 0000</text>
    <text x="8" y="68" font-family="Arial" font-size="7.5" fill="#fff">${deb ? DEBIT : CREDIT}</text></svg>`;
}

// ---------- main ----------
export function startCardPayment(opts) {
  const { host, amountCents, onDone } = opts;
  const level = Math.max(1, Math.min(6, +opts.level || 1));
  const teach = opts.mode === 'teach';
  const DELAY = opts.delayMs != null ? +opts.delayMs : 900;
  const amount = Math.round(+amountCents || 0);
  addStyle();

  // ---- decide what this customer will do ----
  let sc = opts.scenario || null;
  if (!sc) {
    if (level >= 6) {
      const pool = ['approve', 'approve', 'declined', 'wrongpin', 'removed', 'cashback'];
      if (amount > TAP_LIMIT) pool.push('taplimit', 'taplimit', 'taplimit');
      if (opts.allowRefund) pool.push('refund');
      sc = pick(pool);
    } else if (level === 5) sc = pick(['cashback', 'cashback', 'approve', 'wrongpin']);
    else if (level === 4) sc = pick(['approve', 'approve', 'approve', 'wrongpin', 'swipe']);
    else sc = 'approve';
  }
  const refund = sc === 'refund';
  let method = opts.method || (sc === 'cashback' ? 'debit' : sc === 'swipe' ? 'credit' : pick(['credit', 'debit']));
  if (sc === 'cashback') method = 'debit';
  let entry = opts.entry || (level <= 3 ? 'tap'
    : sc === 'swipe' ? 'swipe'
    : sc === 'taplimit' ? 'tap'
    : (sc === 'wrongpin' || sc === 'removed') ? 'insert'
    : amount > TAP_LIMIT ? 'insert' : pick(['tap', 'insert']));
  if (sc === 'swipe') method = 'credit';
  const cashback = (sc === 'cashback' && level >= 5 && !refund) ? (opts.cashback || pick([2000, 4000, 6000])) : 0;

  const steps = [];
  let dead = false, finished = false;
  const timers = new Set();
  const listeners = [];

  // ---- build the layout ----
  host.innerHTML = '';
  const root = document.createElement('div'); root.className = 'ccp';
  root.innerHTML = `
    <div class="ccp-side">
      <div class="ccp-face" data-r="face">Facing: you (cashier)</div>
      <div class="ccp-cust" data-r="cust" aria-live="polite"></div>
      <div class="ccp-term" data-r="term">
        <div class="ccp-card" data-r="card">${cardSVG(method)}</div>
        <div class="ccp-brand">TILLPAD</div>
        <svg class="ccp-reader" viewBox="0 0 22 16" aria-hidden="true"><path d="M5 3 a7 7 0 0 1 0 10 M10 1 a10 10 0 0 1 0 14 M15 0 a12 12 0 0 1 0 16" fill="none" stroke="#cfd8df" stroke-width="1.6"/></svg>
        <div class="ccp-scr" data-r="scr" role="status" aria-live="polite"></div>
        <div class="ccp-keys" data-r="keys"></div>
        <div class="ccp-slot" title="Chip slot"></div>
      </div>
    </div>
    <div class="ccp-panel">
      <div class="ccp-box ccp-reg"><span>Register total</span><span class="big" data-r="total">${money(amount)}</span><span class="lv">Card · Level ${level}${teach ? ' · Teach' : ''}</span></div>
      ${teach ? `<div class="ccp-safe">${SAFETY}</div>` : ''}
      <div class="ccp-teach" data-r="teach"></div>
      <div class="ccp-box" data-r="qbox"><div class="ccp-q" data-r="q"></div><div class="ccp-ch" data-r="ch"></div><div class="ccp-fb" data-r="fb" aria-live="polite"></div></div>
      ${teach ? '<button class="ccp-next" data-r="next" data-act="next">Next ▶</button>' : ''}
      <div data-r="rc"></div>
    </div>`;
  host.appendChild(root);
  const R = n => root.querySelector(`[data-r="${n}"]`);
  const scr = R('scr'), keysEl = R('keys'), card = R('card'), cust = R('cust'), face = R('face'), term = R('term');

  // keypad
  const KEYS = ['1', '2', '3', '4', '5', '6', '7', '8', '9', 'C', '0', 'OK'];
  const keyBtn = {};
  KEYS.forEach(k => {
    const b = document.createElement('button'); b.type = 'button';
    b.textContent = k === 'C' ? 'Clear' : k; b.dataset.key = k; b.disabled = true;
    if (k === 'C') b.className = 'cl'; if (k === 'OK') b.className = 'okb';
    b.setAttribute('aria-label', k === 'C' ? 'Clear' : k === 'OK' ? 'OK' : k);
    keysEl.appendChild(b); keyBtn[k] = b;
  });
  const cx = document.createElement('button'); cx.type = 'button'; cx.className = 'cx'; cx.textContent = 'Cancel'; cx.dataset.key = 'X'; cx.disabled = true; cx.style.gridColumn = '1 / span 3';
  keysEl.appendChild(cx); keyBtn.X = cx;

  // ---- helpers ----
  const sleep = ms => new Promise(res => { const t = setTimeout(() => { timers.delete(t); res(); }, ms); timers.add(t); });
  function screen(l1, l2, l3, cls) {
    scr.innerHTML = `<div class="s1">${l1 || ''}</div><div class="s2 ${cls || ''}">${l2 || ''}</div><div class="s3">${l3 || ''}</div>`;
  }
  function say(t) { cust.innerHTML = t ? `<b>Customer:</b> ${t}` : ''; }
  function facing(c) { face.textContent = c ? 'Facing: customer' : 'Facing: you (cashier)'; face.classList.toggle('cust', c); term.classList.toggle('cust', c); }
  function cardAt(where) { card.className = 'ccp-card' + (where ? ' show ' + where : ''); }
  function teachSay(html) { const t = R('teach'); if (t) t.innerHTML = teach && html ? html : ''; }
  function rec(step, ok, extra) { const s = Object.assign({ step, ok: !!ok }, extra || {}); if (teach) s.teach = true; steps.push(s); }
  function question(html) { R('q').innerHTML = html || ''; R('ch').innerHTML = ''; fb(''); }
  function fb(t, good) { const f = R('fb'); f.textContent = t || ''; f.className = 'ccp-fb' + (t ? (good ? ' good' : ' bad') : ''); }

  // Teach: customer actions wait for Next. Test: they run after a short pause.
  let nextFn = null;
  if (teach) R('next').addEventListener('click', () => { if (nextFn) { const f = nextFn; nextFn = null; f(); } });
  function pause(html, ms) {
    if (dead) return new Promise(() => {});
    if (html !== undefined) teachSay(html);
    if (!teach) return sleep(ms != null ? ms : DELAY);
    R('next').disabled = false;
    return new Promise(res => { nextFn = res; });
  }

  // a cashier choice: options [{k, t, ok, why}] ; resolves with the chosen correct option
  function ask(step, qHtml, options, teachHtml) {
    if (dead) return new Promise(() => {});
    question(qHtml);
    if (teachHtml !== undefined) teachSay(teachHtml);
    const ch = R('ch'); let missed = false;
    return new Promise(res => {
      const right = options.find(o => o.ok);
      const choose = (o, b) => {
        if (o.ok) {
          b.classList.add('right');
          [...ch.children].forEach(x => x.disabled = true);
          fb(missed ? 'Yes, that one.' : 'Right.', true);
          rec(step, !missed);
          nextFn = null;
          setTimeout(() => res(o), teach ? 150 : Math.min(400, DELAY));
        } else {
          b.classList.add('wrong'); b.disabled = true;
          missed = true; fb(o.why || 'Not quite. Try again.', false);
        }
      };
      shuffle(options.slice()).forEach(o => {
        const b = document.createElement('button'); b.type = 'button'; b.dataset.k = o.k; b.innerHTML = o.t;
        b.addEventListener('click', () => choose(o, b)); ch.appendChild(b);
      });
      if (teach) { R('next').disabled = false; nextFn = () => { const b = ch.querySelector(`[data-k="${right.k}"]`); choose(right, b); }; }
    });
  }
  function button(label, act) {        // a single "do it" button for the cashier (no scoring)
    const ch = R('ch');
    return new Promise(res => {
      const b = document.createElement('button'); b.type = 'button'; b.className = 'go'; b.dataset.k = act; b.dataset.act = act; b.innerHTML = label;
      const go = () => { nextFn = null; b.disabled = true; res(); };
      b.addEventListener('click', go); ch.appendChild(b);
      if (teach) { R('next').disabled = false; nextFn = go; }
    });
  }

  // ---- keying the amount on the keypad (level 6) ----
  function keyAmount(label) {
    return new Promise(res => {
      let digits = '';
      const show = () => screen(label, money(+digits || 0), 'Key the amount, then OK');
      show();
      root.classList.add('keying');
      Object.values(keyBtn).forEach(b => b.disabled = false);
      const press = k => {
        if (dead) return;
        if (/^\d$/.test(k)) { if (digits.length < 7) digits = (digits + k).replace(/^0+/, ''); show(); }
        else if (k === 'C') { digits = digits.slice(0, -1); show(); }
        else if (k === 'X') { digits = ''; show(); }
        else if (k === 'OK') {
          if (!digits) return;
          Object.values(keyBtn).forEach(b => b.disabled = true); root.classList.remove('keying');
          keysEl.removeEventListener('click', onClick); document.removeEventListener('keydown', onKey);
          res(+digits);
        }
        const b = keyBtn[k]; if (b) { b.classList.add('lit'); setTimeout(() => b.classList.remove('lit'), 140); }
      };
      const onClick = e => { const b = e.target.closest('button'); if (b && b.dataset.key) press(b.dataset.key); };
      const onKey = e => {
        if (e.target && /INPUT|TEXTAREA|SELECT/.test(e.target.tagName)) return;
        const m = { Enter: 'OK', Backspace: 'C', Escape: 'X', Delete: 'X' };
        const k = /^\d$/.test(e.key) ? e.key : m[e.key]; if (k) { e.preventDefault(); press(k); }
      };
      keysEl.addEventListener('click', onClick); document.addEventListener('keydown', onKey);
      if (teach) { R('next').disabled = false; nextFn = () => { digits = String(amount); show(); setTimeout(() => press('OK'), 250); }; }
      listeners.push(() => { keysEl.removeEventListener('click', onClick); document.removeEventListener('keydown', onKey); });
    });
  }

  // customer types a PIN: dots only
  async function pinEntry() {
    screen('ENTER PIN', '<span class="dots">&nbsp;</span>', 'then OK');
    for (let i = 1; i <= 4; i++) { await sleep(teach ? 260 : Math.max(60, DELAY / 4)); screen('ENTER PIN', `<span class="dots">${'●'.repeat(i)}</span>`, 'then OK'); }
    await sleep(teach ? 260 : Math.max(60, DELAY / 4));
  }

  // ---- the flow ----
  async function run() {
    facing(false); cardAt('');
    const total0 = amount;
    let word = refund ? 'REFUND' : 'PURCHASE';

    if (teach) {
      screen('TILLPAD', money(amount), 'Card payment');
      question('A customer wants to pay by card. <small>Press Next to start.</small>');
      await pause(TEACH.start(amount));
    }
    // 1. purchase / refund and keying (level 6)
    if (level >= 6) {
      screen('TILLPAD', 'READY', 'Choose a transaction');
      await ask('choose type',
        refund ? `The customer is returning something and gets <b>${money(amount)}</b> back on their card. Which do you pick on the terminal?` : 'The customer is buying. Which do you pick on the terminal?',
        [{ k: 'purchase', t: 'Purchase', ok: !refund, why: 'This customer gets money back, so it is a Refund.' },
         { k: 'refund', t: 'Refund', ok: refund, why: 'Refund gives money back. This customer is paying, so it is a Purchase.' }],
        refund ? TEACH.refund : TEACH.type);
      question(`Key the ${refund ? 'refund' : 'total'} on the terminal keypad, then press <b>OK</b>. <small>The digits fill in from the right: 1 2 3 7 is $12.37. Clear takes off the last digit; Cancel starts over. You can use your keyboard too.</small>`);
      teachSay(TEACH.key);
      let first = true;
      for (;;) {
        const keyed = await keyAmount(word);
        if (keyed === amount) { if (first) rec('key amount', true); fb('The amount matches the register.', true); break; }
        if (first) rec('key amount', false, { note: `keyed ${money(keyed)}` });
        first = false;
        screen(word, money(keyed), 'Is this right?', 'no');
        say(`Wait, that says ${money(keyed)}. My total is ${money(amount)}.`);
        fb(`The terminal says ${money(keyed)} but the register says ${money(amount)}. Key it again.`, false);
        await sleep(teach ? 300 : DELAY);
      }
      say('');
    }

    screen(word, money(amount), 'Waiting for card');
    // 2. say the amount
    const rounded = Math.round(amount / 5) * 5;
    const wrongs = [];
    if (rounded !== amount) wrongs.push({ k: 'rounded', t: `"That's ${money(rounded)}, please." <small>(rounded to 5¢)</small>`, why: 'Card totals are not rounded. Only cash is rounded to the nearest 5¢.' });
    else wrongs.push({ k: 'rounded', t: `"That's ${money(amount + 5)}, please."`, why: 'Read the exact amount on the screen.' });
    wrongs.push({ k: 'nothing', t: 'Say nothing and turn the terminal around.', why: 'Say the amount out loud so the customer can check it first.' });
    await ask('say amount', `The terminal shows <b>${money(amount)}</b>. What do you say to the customer?`,
      [{ k: 'exact', t: `"${refund ? 'Your refund is' : 'Your total is'} ${money(amount)}."`, ok: true }].concat(wrongs), TEACH.say);

    // 3. hand it over
    await ask('hand terminal', 'What do you do next?', [
      { k: 'hand', t: 'Turn the terminal to the customer so they can pay.', ok: true },
      { k: 'takecard', t: 'Take their card and tap it yourself.', why: 'The customer keeps their own card. You never handle it.' },
      { k: 'asknum', t: 'Ask for the card number and type it in.', why: 'Never ask for or write down card numbers.' },
    ], TEACH.hand);
    facing(true);
    question('<span style="font-weight:400">Watch the screen while the customer pays.</span>');

    // 4. customer: debit or credit, cash back
    let total = amount;
    if (level >= 4) {
      screen(word + ' ' + money(amount), 'CREDIT / DEBIT?', 'Customer chooses');
      say(method === 'debit' ? 'I\'ll use debit.' : 'Credit, please.');
      await pause(TEACH.choose);
      screen(word, method === 'debit' ? 'DEBIT' : 'CREDIT', method === 'debit' ? DEBIT : CREDIT);
      if (level >= 5 && method === 'debit' && !refund) {
        await pause(TEACH.cashback, DELAY / 2);
        screen('CASH BACK?', cashback ? money(cashback) : 'NO', '$0  $20  $40  $60');
        say(cashback ? `Can I get ${money(cashback)} cash back?` : 'No cash back, thanks.');
        total = amount + cashback;
        await pause(cashback ? TEACH.cashback : undefined);
        if (cashback) screen('TOTAL', money(total), `${money(amount)} + ${money(cashback)} cash back`);
        if (cashback) await pause(undefined, DELAY / 2);
      }
    }
    screen(word + ' ' + money(total), entry === 'tap' ? 'TAP OR INSERT' : 'TAP OR INSERT', level >= 4 ? 'or swipe' : '');
    await pause(TEACH.present, DELAY / 2);

    // 5. present the card
    let wrongPinDone = false, removedDone = false;
    for (;;) {
      if (entry === 'tap') {
        cardAt('tap'); say('<i>taps the card</i>');
        await pause(undefined, DELAY / 2);
        if (total > TAP_LIMIT && !refund) {
          screen('TAP LIMIT', 'PLEASE INSERT CARD', `over ${money(TAP_LIMIT)}`, 'no');
          cardAt('');
          if (level >= 6) {
            say('Huh, it didn\'t go through?');
            await ask('tap limit', 'The screen says <b>PLEASE INSERT CARD</b>. What do you tell the customer?', [
              { k: 'insert', t: '"That\'s over the tap limit. Please insert your card."', ok: true },
              { k: 'again', t: '"Try tapping again."', why: 'Tapping again will not work. The amount is over the tap limit.' },
              { k: 'cash', t: '"Your card doesn\'t work. You\'ll have to pay cash."', why: 'The card is fine. It just has to be inserted.' },
            ], TEACH.taplimit(total));
            question('<span style="font-weight:400">Watch the screen while the customer pays.</span>');
          } else await pause(TEACH.taplimit(total));
          entry = 'insert';
          continue;
        }
      } else if (entry === 'swipe') {
        cardAt('swipe'); say('<i>swipes the card</i>');
        await pause('A <b>swipe</b> uses the magnetic stripe. It is less secure than the chip, so most cards are inserted or tapped now.', DELAY / 2);
        cardAt('');
      } else {
        cardAt('insert'); say('<i>inserts the card</i>');
        await pause(TEACH.pin, DELAY / 3);
        say('<i>types their PIN</i>');
        await pinEntry();
        if (sc === 'wrongpin' && !wrongPinDone) {
          wrongPinDone = true;
          screen('INCORRECT PIN', 'TRY AGAIN', '', 'no'); say('Oops.');
          if (level >= 4) {
            await ask('wrong pin', 'The screen says <b>INCORRECT PIN</b>. What do you say?', [
              { k: 'retry', t: '"No problem, please try your PIN again."', ok: true },
              { k: 'tellme', t: '"Tell me your PIN and I\'ll type it in."', why: 'Never ask for a PIN. Only the customer types it.' },
              { k: 'cancel', t: '"Your card is declined."', why: 'It is not declined. They typed the PIN wrong and can try again.' },
            ], TEACH.wrongpin);
            question('<span style="font-weight:400">Watch the screen while the customer pays.</span>');
          }
          say('<i>types their PIN again</i>');
          await pinEntry();
        }
        screen('PROCESSING', '. . .', 'Do not remove card');
        if (sc === 'removed' && !removedDone) {
          removedDone = true;
          await pause(undefined, DELAY / 2);
          cardAt(''); say('<i>pulls the card out</i>');
          screen('CARD REMOVED', 'CANCELLED', 'Please try again', 'no');
          await ask('card removed', 'The screen says <b>CARD REMOVED · CANCELLED</b>. What do you say?', [
            { k: 'again', t: '"Please insert your card again and leave it in until the screen says Remove card."', ok: true },
            { k: 'hold', t: 'Push the card in and hold it there yourself.', why: 'The customer handles their own card.' },
            { k: 'paid', t: '"You\'re all set."', why: 'It was cancelled, so it is not paid yet.' },
          ], TEACH.removed);
          question('<span style="font-weight:400">Watch the screen while the customer pays.</span>');
          screen(word + ' ' + money(total), 'INSERT CARD', '');
          continue;
        }
      }
      break;
    }

    // 6. result
    screen('PROCESSING', '. . .', entry === 'insert' ? 'Do not remove card' : 'Please wait');
    await pause(TEACH.processing, DELAY);
    const declined = sc === 'declined';
    if (declined) {
      screen(method === 'debit' ? DEBIT.toUpperCase() : CREDIT.toUpperCase(), 'DECLINED', entry === 'insert' ? 'Remove card' : '', 'no');
      cardAt(''); say('');
      if (level >= 2) await ask('read screen', 'What does the screen say?', [
        { k: 'declined', t: 'Declined: the payment did not go through.', ok: true },
        { k: 'approved', t: 'Approved: it is paid.', why: 'Look again: it says DECLINED.' },
      ], TEACH.declined);
      await ask('declined', 'What do you say to the customer?', [
        { k: 'polite', t: '"Sorry, that didn\'t go through. Would you like to try another card or pay another way?"', ok: true },
        { k: 'loud', t: '"Your card got declined. You must not have any money."', why: 'Never guess why out loud. Keep it polite and private.' },
        { k: 'again', t: '"Just keep trying the same card until it works."', why: 'Offer another card or another way to pay.' },
      ], TEACH.declined);
      facing(false);
      say('Oh. I\'ll pay cash instead.');
      question('The customer will pay another way. <small>The register takes over for cash.</small>');
      await button('Back to the register', 'finish');
      return finish({ paid: false, cashbackCents: 0 });
    }

    const okWord = refund ? 'REFUND APPROVED' : 'APPROVED';
    screen(method === 'debit' ? DEBIT.toUpperCase() : CREDIT.toUpperCase(), okWord, entry === 'insert' ? 'Remove card' : 'Thank you', 'ok');
    await pause(TEACH.approved, DELAY / 2);
    if (entry === 'insert') { cardAt(''); say('<i>takes the card out</i>'); screen(method === 'debit' ? DEBIT.toUpperCase() : CREDIT.toUpperCase(), okWord, 'Thank you', 'ok'); }
    else { cardAt(''); say(''); }
    facing(false);

    if (level >= 2) await ask('read screen', 'The terminal is back with you. What does the screen say?', [
      { k: 'approved', t: refund ? 'Refund approved: the money went back on the card.' : 'Approved: it is paid.', ok: true },
      { k: 'declined', t: 'Declined: ask for another payment.', why: `Look again: it says ${okWord}.` },
    ], TEACH.approved);
    if (level >= 4) await ask('read method', 'How did the customer pay?', [
      { k: 'credit', t: CREDIT + ' (credit)', ok: method === 'credit', why: 'Read the top line of the screen again.' },
      { k: 'debit', t: DEBIT + ' (debit)', ok: method === 'debit', why: 'Read the top line of the screen again.' },
    ], TEACH.method);
    if (cashback) {
      const opts2 = [{ k: 'cb', t: money(cashback), ok: true },
        { k: 'total', t: money(total), why: `${money(total)} is the purchase plus cash back. Hand over only the cash back.` },
        { k: 'none', t: '$0.00 (the terminal pays it)', why: 'The terminal can\'t give cash. You hand it over from the drawer.' }];
      await ask('cash back', 'The customer asked for cash back. How much cash do you take from the drawer for them?', opts2, TEACH.cashback + ' ' + TEACH.givecash);
    }
    await ask('receipt', 'What do you say now?', [
      { k: 'ask', t: '"Do you want your receipt?"', ok: true },
      { k: 'keep', t: 'Keep the receipt and say nothing.', why: 'Ask the customer. It is their choice.' },
      { k: 'write', t: '"Let me write your card number on the receipt for you."', why: 'Never write down card numbers.' },
    ], TEACH.receipt);
    say('Yes, please.');
    showReceipt(total);
    teachSay(TEACH.done + (cashback ? ' ' + TEACH.givecash : ''));
    question(cashback ? `Hand over the receipt. <small>Next, the register will have you give ${money(cashback)} cash back from the drawer.</small>` : 'Hand over the receipt and thank the customer.');
    await button('Hand over the receipt', 'finish');
    return finish({ paid: true, cashbackCents: cashback });
  }

  function showReceipt(total) {
    const items = Array.isArray(opts.items) ? opts.items : [];
    const now = new Date();
    const d = now.toLocaleDateString('en-CA') + ' ' + now.toTimeString().slice(0, 5);
    const rows = items.map(it => `<div class="row"><span>${esc(it.name)}</span><span>${money(it.cents)}</span></div>`).join('');
    R('rc').innerHTML = `<div class="ccp-rc" data-r="receipt">
      <div class="c big">MATH LAB STORE</div><div class="c">CUSTOMER COPY</div><div class="c">${d}</div><hr>
      ${rows ? rows + '<hr>' : ''}
      <div class="row"><span>${refund ? 'REFUND' : 'PURCHASE'}</span><span>${refund ? '-' : ''}${money(amount)}</span></div>
      ${cashback ? `<div class="row"><span>CASH BACK</span><span>${money(cashback)}</span></div>` : ''}
      <div class="row big"><span>TOTAL</span><span>${refund ? '-' : ''}${money(total)}</span></div><hr>
      <div>${method === 'debit' ? DEBIT : CREDIT}</div>
      <div>PLAY CARD **** 0000</div>
      <div>${entry === 'tap' ? 'TAP' : entry === 'insert' ? 'CHIP + PIN' : 'SWIPE'}</div>
      <div class="c big" style="margin-top:4px">${refund ? 'REFUND APPROVED' : 'APPROVED'}</div>
      <div class="c">Thank you</div></div>`;
  }

  function cleanup() {
    dead = true; nextFn = null;
    timers.forEach(t => clearTimeout(t)); timers.clear();
    listeners.forEach(f => f());
    if (root.parentNode === host) host.removeChild(root);
  }
  function finish(r) {
    if (finished) return; finished = true;
    const result = { paid: !!r.paid, method, amountCents: amount, cashbackCents: r.cashbackCents || 0, mixed: false, steps: steps.slice(), refund, entry, scenario: sc };
    cleanup();
    if (typeof onDone === 'function') onDone(result);
  }

  run().catch(err => { console.error('card payment', err); });
  // the register may call stop() to abandon the card payment (no onDone)
  return { stop: cleanup, scenario: sc, method, entry };
}
