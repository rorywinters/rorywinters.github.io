// MUSIC TRAINER - LANGUAGES - V2 (Script I-4 builds this file, Dec 5 2026)
// Dec 5 2026: keys for Easy setup, Simple view, Add my own song (agent)
// Rory: "the very first thing on the screen should be a language selection. The default should be English, but if you
// select one, all the instructions should be in the language that you selected."
// English stays in the page; this file swaps every instruction, button and message into French, Spanish, Italian or Latin,
// including messages the trainer writes while you play (it watches the page and translates anything new).
// Song words stay in the language they are written in. Add a phrase: put it in the word lists and rebuild.
(function(){
'use strict';
const D=/*DICT*/;
const NAMES={en:'English',fr:'Français',es:'Español',it:'Italiano',la:'Latina'};
let lang='en';try{const v=localStorage.getItem('mt-lang');if(NAMES[v])lang=v}catch(e){}
const esc=s=>s.replace(/[.*+?^${}()|[\]\\]/g,'\\$&');
let TPL={};function tpls(){TPL={};for(const l in D){TPL[l]=Object.keys(D[l]).filter(k=>/\{\d\}/.test(k)).map(k=>{const lit=k.replace(/\{\d\}/g,'').length;
  return {k,lit,re:new RegExp('^'+esc(k).replace(/\\\{(\d)\\\}/g,'(?<g$1>[\\s\\S]+?)')+'$')}}).sort((a,b)=>b.lit-a.lit)}}tpls();
// V2: a {0} may not cut through a tag ("{0} and {1}" must not split "Expert<small>… and …</small>")
const bal=v=>(v.match(/<[a-z][^>]*>/gi)||[]).filter(x=>!/^<br/i.test(x)).length==(v.match(/<\/[a-z]+>/gi)||[]).length;
function T(s,depth){if(lang=='en'||s==null)return s;const d=D[lang];const t=s.trim();if(!t)return s;
 if(d[t]!=null)return s.replace(t,d[t]);
 if((depth||0)>2)return s;
 if(t.includes(', ')){const parts=t.split(', ');if(parts.every(p=>d[p]!=null))return s.replace(t,parts.map(p=>d[p]).join(', '))}
 for(const x of TPL[lang]){const m=t.match(x.re);if(m&&Object.values(m.groups).every(bal)){let r=d[x.k];for(const g in m.groups){const v=m.groups[g];let tv=T(v,(depth||0)+1);if(tv===v&&/</.test(v))tv=v.replace(/>([^<>]+)</g,(q,x)=>'>'+T(x,(depth||0)+1)+'<');r=r.replace('{'+g.slice(1)+'}',tv)}return s.replace(t,r)}}
 return s}
// ---- the page ----
const SKIP='script,style,canvas,svg,input,textarea,#mtLang';
const INL=new Set(['B','I','SMALL','KBD','BR','EM','STRONG','SPAN','CODE']);
const orig=new WeakMap();    // text node / element -> its English
function simple(e){for(const k of e.querySelectorAll('*'))if(!INL.has(k.tagName)||k.id||k.matches('input,select,button'))return false;return true}
function doEl(e){if(e.closest(SKIP))return;
 if(e.tagName=='OPTGROUP'){if(!orig.has(e))orig.set(e,e.label);const en=orig.get(e),k='@'+en,v=lang=='en'?en:(D[lang][k]||en);if(e.label!==v)e.label=v;return}
 if(e.children.length&&simple(e)&&e.innerHTML.trim()&&!e.matches('#mtLang *')){
  let en=orig.get(e);const cur=e.innerHTML;if(en==null||(cur!==e.__mtOut)){en=cur;orig.set(e,en)}
  let out=lang=='en'?en:T(en);
  if(out===en&&lang!='en'){const m=en.match(/^(<small>[^<]*<\/small>)([\s\S]+)$/);if(m){const r=T(m[2]);if(r!==m[2])out=T(m[1].replace(/^<small>|<\/small>$/g,'')).replace(/^/,'<small>')+'</small>'+r}}   // arrow notes: "Step 1 of 4" + text
  if(out!==en||cur!==en){e.__mtOut=out;if(cur!==out)e.innerHTML=out;return true}
  return false}
 return false}
function doText(n){const p=n.parentElement;if(!p||p.closest(SKIP))return;
 let en=orig.get(n);const cur=n.nodeValue;if(en==null||cur!==n.__mtOut){en=cur;orig.set(n,en)}
 const out=lang=='en'?en:T(en);n.__mtOut=out;if(cur!==out)n.nodeValue=out}
let busy=false;
function walk(root){if(busy||!root)return;busy=true;try{
 if(root.nodeType==3){doText(root);return}
 if(root.nodeType!==1||root.closest&&root.closest(SKIP))return;
 const done=new Set();
 const els=[root,...root.querySelectorAll('*')];
 for(const e of els){if([...done].some(d=>d.contains(e)&&d!==e))continue;if(doEl(e))done.add(e)}
 const w=document.createTreeWalker(root,NodeFilter.SHOW_TEXT);let n;
 while(n=w.nextNode()){if([...done].some(d=>d.contains(n)))continue;if(/[A-Za-z]/.test(n.nodeValue))doText(n)}
 // tool tips on buttons
 }finally{busy=false}}
function all(){walk(document.body);document.documentElement.lang=lang}
new MutationObserver(ms=>{if(busy)return;const s=new Set();ms.forEach(m=>{if(m.type=='characterData')s.add(m.target);else m.addedNodes.forEach(x=>s.add(x));if(m.type=='childList'&&m.target.nodeType==1)s.add(m.target)});
 s.forEach(x=>{if(x.isConnected)walk(x)})}).observe(document.documentElement,{childList:true,subtree:true,characterData:true});
// ---- the language bar: first thing on the screen ----
function bar(){if(document.getElementById('mtLang'))return;const b=document.createElement('div');b.id='mtLang';b.setAttribute('role','group');b.setAttribute('aria-label','Language');
 b.innerHTML='<span>🌐</span>'+Object.keys(NAMES).map(k=>`<button type="button" lang="${k}" data-l="${k}">${NAMES[k]}</button>`).join('');
 const st=document.createElement('style');st.textContent='#mtLang{display:flex;flex-wrap:wrap;gap:6px;align-items:center;justify-content:center;padding:8px 10px;background:#0b1f17;border-bottom:1px solid #24503d}#mtLang span{font-size:18px}#mtLang button{min-height:36px;padding:4px 12px;border-radius:999px;border:1px solid #24503d;background:transparent;color:#f4efe2;font:600 14px system-ui,sans-serif;cursor:pointer}#mtLang button[aria-pressed=true]{background:#f2c14e;color:#1b1400;border-color:#f2c14e}';
 document.head.append(st);document.body.prepend(b);
 b.onclick=e=>{const x=e.target.closest('button[data-l]');if(!x)return;set(x.dataset.l)};mark()}
function mark(){document.querySelectorAll('#mtLang button').forEach(x=>x.setAttribute('aria-pressed',x.dataset.l==lang))}
function set(l){if(!NAMES[l])return;lang=l;try{localStorage.setItem('mt-lang',l)}catch(e){}mark();all()}
window.MTL={T:s=>T(s),set,get lang(){return lang},NAMES};
function boot(){bar();all();
 // keep the language bar at the very top even when the site's Home/Back strip is added later
 new MutationObserver(()=>{const b=document.getElementById('mtLang');if(b&&document.body.firstElementChild!==b)document.body.prepend(b)}).observe(document.body,{childList:true})}
if(document.readyState=='loading')document.addEventListener('DOMContentLoaded',boot);else boot();
})();
