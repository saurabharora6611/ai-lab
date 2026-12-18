{
const D = window.AI;
const C = D.concepts;
const G = D.glossary;
const byId = {};
C.forEach(c => { byId[c.id] = c; });
const ORDER = ['agents', 'huggingface', 'colab', 'tools', 'transformers'];
C.sort((a, b) => ORDER.indexOf(a.id) - ORDER.indexOf(b.id));
const app = document.getElementById('app');
const esc = s => String(s).replace(/[&<>"']/g, ch => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[ch]));

/* ---------- saved progress (this browser only) ---------- */
const KEY = 'ailab-v1';
let P = {};
try { P = JSON.parse(localStorage.getItem(KEY)) || {}; } catch (e) { P = {}; }
const fill = () => { P.lesson = P.lesson || {}; P.cards = P.cards || {}; P.quiz = P.quiz || {}; P.wrong = P.wrong || {}; P.days = P.days || []; };
fill();
const today = () => { const t = new Date(); return t.getFullYear() + '-' + String(t.getMonth() + 1).padStart(2, '0') + '-' + String(t.getDate()).padStart(2, '0'); };
const save = () => {
  const d = today();
  if (!P.days.includes(d)) P.days.push(d);
  try { localStorage.setItem(KEY, JSON.stringify(P)); } catch (e) {}
  pill();
};

/* ---------- helpers ---------- */
function seeded(n, seed) {
  const a = [...Array(n).keys()];
  let s = seed;
  for (let i = n - 1; i > 0; i--) { s = (s * 9301 + 49297) % 233280; const j = Math.floor(s / 233280 * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; }
  if (a.every((v, i) => v === i)) a.reverse();
  return a;
}
const shuffle = a => { a = a.slice(); for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; };
const hash = s => [...s].reduce((h, c) => (h * 31 + c.charCodeAt(0)) % 100000, 7);

const ICON = {
  lesson: '<path d="M7 4v16l13-8z"/>',
  learn: '<path d="M4 5a2 2 0 0 1 2-2h13v16H6a2 2 0 0 0-2 2z"/><path d="M4 21V5"/><path d="M9 7h6"/>',
  cards: '<rect x="3" y="7" width="14" height="13" rx="2"/><path d="M7 4h12a2 2 0 0 1 2 2v11"/>',
  map: '<circle cx="12" cy="12" r="3"/><circle cx="4" cy="5" r="2"/><circle cx="20" cy="5" r="2"/><circle cx="4" cy="19" r="2"/><circle cx="20" cy="19" r="2"/><path d="M6 6.5l3.6 3.6M18 6.5l-3.6 3.6M6 17.5l3.6-3.6M18 17.5l-3.6-3.6"/>',
  diagram: '<rect x="3" y="3" width="7" height="6" rx="1.5"/><rect x="14" y="15" width="7" height="6" rx="1.5"/><rect x="14" y="3" width="7" height="6" rx="1.5"/><path d="M10 6h4M17.5 9v6"/>',
  quiz: '<circle cx="12" cy="12" r="9"/><path d="M8 12.5l2.8 2.8L16.5 9.5"/>',
  check: '<path d="M5 12.5l4.5 4.5L19 7.5"/>',
  star: '<path d="M12 3l2.7 5.6 6.1.9-4.4 4.3 1 6.1L12 17l-5.4 2.9 1-6.1L3.2 9.5l6.1-.9z"/>',
  flame: '<path d="M12 3c1 3.5 5 5.5 5 10a5 5 0 0 1-10 0c0-2.5 1.5-3.5 2-5.5C10.5 9.5 12 7 12 3z"/>',
  ext: '<path d="M14 4h6v6M20 4l-9 9M18 14v5a1 1 0 0 1-1 1H5a1 1 0 0 1-1-1V7a1 1 0 0 1 1-1h5"/>'
};
const ico = (k, extra = '') => `<svg class="ico" ${extra} viewBox="0 0 24 24" aria-hidden="true">${ICON[k]}</svg>`;
const TABS = [['lesson', 'Lesson'], ['learn', 'Concept'], ['cards', 'Flashcards'], ['map', 'Mind map'], ['diagram', 'Diagram'], ['quiz', 'Quiz · 20']];
const tabHref = (id, t) => '#' + id + (t === 'lesson' ? '' : '-' + t);
const groups = [['core', 'Core ideas'], ['sites', 'Tools and sites']];

/* ---------- progress maths ---------- */
function cstats(c) {
  let easy = 0, hard = 0;
  c.cards.forEach((_, i) => { const v = P.cards[c.id + ':' + i]; if (v === 'easy') easy++; if (v === 'hard') hard++; });
  const best = P.quiz[c.id] || 0;
  const lesson = !!P.lesson[c.id];
  const pct = Math.round(((lesson ? 1 : 0) + easy / c.cards.length + best / c.quiz.length) / 3 * 100);
  return { easy, hard, best, lesson, pct };
}
const overall = () => Math.round(C.reduce((s, c) => s + cstats(c).pct, 0) / C.length);
function ring(p, size = 26, sw = 4) {
  const r = (size - sw) / 2, L = 2 * Math.PI * r;
  return `<svg class="ring" width="${size}" height="${size}" viewBox="0 0 ${size} ${size}" aria-hidden="true"><circle cx="${size / 2}" cy="${size / 2}" r="${r}" fill="none" stroke="var(--line2)" stroke-width="${sw}"/><circle cx="${size / 2}" cy="${size / 2}" r="${r}" fill="none" stroke="var(--acc)" stroke-width="${sw}" stroke-linecap="round" stroke-dasharray="${L * p / 100} ${L}" transform="rotate(-90 ${size / 2} ${size / 2})"/></svg>`;
}
function pill() { document.getElementById('pill').innerHTML = ring(overall()) + `<span>${overall()}% mastered</span>`; }

/* ---------- view state ---------- */
const L = {};          // lesson state per concept
const F = {};          // flashcard decks by key
const Q = {};          // quizzes by key
const MM = {};         // mind map state
const DG = {};         // diagram state
const EX = {};         // explainer open analogies
const GL = { q: '', f: 'all', open: {} };
const RV = { mode: 'menu', sel: 'all' };
let HOME = { step: 0 };
let timer = null;
let route = { view: 'home' };

/* ---------- routing ---------- */
function parse() {
  const h = location.hash.slice(1);
  if (!h || h === 'home') return { view: 'home' };
  if (['concepts', 'glossary', 'revise', 'progress'].includes(h)) return { view: h };
  const parts = h.split('-');
  const c = byId[parts[0]];
  if (!c) return { view: 'home' };
  const tab = TABS.some(t => t[0] === parts[1]) ? parts[1] : 'lesson';
  return { view: 'concept', id: c.id, tab };
}
function go() {
  stopPlay();
  route = parse();
  render();
  window.scrollTo(0, 0);
}
function render() {
  const keep = document.activeElement && document.activeElement.dataset ? (document.activeElement.dataset.act || '') + '|' + (document.activeElement.dataset.i || '') : '';
  const v = route.view;
  const navKey = v === 'concept' ? 'concepts' : v;
  document.querySelectorAll('#nav a').forEach(a => { if (a.getAttribute('href') === '#' + navKey) a.setAttribute('aria-current', 'page'); else a.removeAttribute('aria-current'); });
  let html = '';
  if (v === 'home') html = homeView();
  else if (v === 'concepts') html = conceptsView();
  else if (v === 'glossary') html = glossaryView();
  else if (v === 'revise') html = reviseView();
  else if (v === 'progress') html = progressView();
  else html = conceptView(byId[route.id], route.tab);
  app.innerHTML = html;
  document.title = (v === 'concept' ? byId[route.id].title + ' · ' : '') + 'AI Lab: learn AI by doing';
  if (keep && keep !== '|') {
    const [a, i] = keep.split('|');
    const el = app.querySelector(`[data-act="${a}"]${i ? `[data-i="${i}"]` : ''}`);
    if (el && !el.disabled) el.focus({ preventScroll: true });
  }
}

/* ---------- home ---------- */
const LOOPDEMO = [
  ['goal', 'Goal', 'Find me the cheapest flight to Rome next Friday.'],
  ['think', 'Think', 'I need flight prices. I will search.'],
  ['act', 'Act', 'search_flights(to="Rome", date="Fri")'],
  ['observe', 'Observe', '3 flights found: $210, $180, $260.'],
  ['think', 'Think', '$180 is cheapest. Booking spends money, so ask first.'],
  ['act', 'Act', 'ask_user("Book the $180 flight?")'],
  ['observe', 'Observe', 'User says: yes.'],
  ['act', 'Act', 'book_flight(id="F180") and send_email(ticket)'],
  ['done', 'Done', 'Booked! Your ticket is in your inbox.']
];
function homeView() {
  const s = HOME.step;
  const cur = LOOPDEMO[s][0];
  const st = [['think', 'Think', 160, 52], ['act', 'Act', 268, 160], ['observe', 'Observe', 160, 268], ['done', 'Done', 52, 160]];
  const svg = `<svg viewBox="0 0 320 320" role="img" aria-label="Agent loop: think, act, observe, then done. The current station is highlighted.">
    <circle class="ringp" cx="160" cy="160" r="108"/>
    <text x="160" y="156" text-anchor="middle" style="font:700 18px 'Space Grotesk';fill:var(--ink)">Agent</text>
    <text x="160" y="178" text-anchor="middle" style="font:500 13px Inter;fill:var(--mut)">step ${s + 1} of ${LOOPDEMO.length}</text>
    ${st.map(([k, t, x, y]) => `<g class="st ${cur === k ? 'on' : ''}"><circle cx="${x}" cy="${y}" r="40"/><text x="${x}" y="${y + 5}">${t}</text></g>`).join('')}
  </svg>`;
  const log = LOOPDEMO.slice(0, s + 1).map(([k, t, m]) => `<div class="${k === 'goal' ? 'goal' : ''}"><b>${t}:</b> ${esc(m)}</div>`).slice(-5).join('');
  const nextC = C.find(c => !P.lesson[c.id]) || C[0];
  return `<div class="wrap stack">
  <section class="hero">
    <div>
      <h1>Learn AI by doing, one step at a time</h1>
      <p class="lede">Short hands-on lessons with instant feedback, then flashcards, mind maps, diagrams you can play, and a 20-question quiz for every concept.</p>
      <div class="row"><a class="btn acc big" href="${tabHref(nextC.id, 'lesson')}">${ico('lesson')}${P.lesson[nextC.id] ? 'Continue' : 'Start'}: ${esc(nextC.title)}</a><a class="btn big" href="#concepts">See all concepts</a></div>
    </div>
    <div class="loop" aria-label="Try it: watch an agent think and act">
      ${svg}
      <div class="stack">
        <p class="tiny mut" style="font-weight:600">Try it: step through an agent booking a flight</p>
        <div class="log" aria-live="polite">${log}</div>
        <div class="row"><button class="btn acc" data-act="homeNext" ${s >= LOOPDEMO.length - 1 ? 'disabled' : ''}>Next step</button><button class="btn" data-act="homeReset">Restart</button></div>
      </div>
    </div>
  </section>
  <section class="stack" style="margin-top:40px">
    <h2>Your learning path</h2>
    <div class="grid">${C.map(conceptCard).join('')}</div>
  </section>
  <section class="stack" style="margin-top:40px">
    <h2>Every concept, six ways</h2>
    <div class="ways">
      <div>${ico('lesson')}<b>Lesson</b><span class="small mut">Solve 6 hands-on steps with instant feedback.</span></div>
      <div>${ico('learn')}<b>Concept</b><span class="small mut">Plain-English explainer and real-world analogies.</span></div>
      <div>${ico('cards')}<b>Flashcards</b><span class="small mut">Flip, then rate Easy or Hard.</span></div>
      <div>${ico('map')}<b>Mind map</b><span class="small mut">Open branches, tap ideas.</span></div>
      <div>${ico('diagram')}<b>Diagram</b><span class="small mut">Play the architecture step by step.</span></div>
      <div>${ico('quiz')}<b>Quiz</b><span class="small mut">20 questions with explanations.</span></div>
    </div>
  </section>
  <section class="band" style="margin-top:40px">${wordOfDay()}</section>
</div>`;
}
function wordOfDay() {
  const g = G[hash(today()) % G.length];
  const open = HOME.word;
  return `<div class="row" style="justify-content:space-between;align-items:flex-start;gap:20px">
    <div class="stack" style="flex:1 1 300px"><p class="small mut">Word of the day</p><h2>${esc(g[0])}</h2>
    ${open ? `<p style="font-size:18px">${esc(g[2])}</p><p class="mut">Example: ${esc(g[3])}</p>` : '<p class="mut">Do you know what it means? Guess, then reveal.</p>'}</div>
    <div class="row"><button class="btn" data-act="word">${open ? 'Hide' : 'Reveal meaning'}</button><a class="btn" href="#glossary">Open glossary</a></div>
  </div>`;
}
function conceptCard(c, n) {
  const s = cstats(c);
  return `<article class="ccard cc ${c.id}">
    <p class="tiny mut" style="font-weight:600">${c.group === 'core' ? 'Core idea' : 'Tools and sites'} · ${c.minutes} min lesson</p>
    <h3><a href="${tabHref(c.id, 'lesson')}">${esc(c.title)}</a></h3>
    <p class="small mut">${esc(c.blurb)}</p>
    <div class="row small" style="gap:8px"><div class="bar" style="flex:1"><span style="width:${s.pct}%"></span></div><b>${s.pct}%</b></div>
    <div class="tools6">${TABS.map(([t, lab]) => `<a href="${tabHref(c.id, t)}">${ico(t)}${lab}</a>`).join('')}</div>
  </article>`;
}

/* ---------- concepts list ---------- */
function conceptsView() {
  return `<div class="wrap stack">
    <h1>Concepts</h1>
    <p class="mut" style="font-size:18px;max-width:40em">Each one starts with a hands-on lesson. When you finish, the review tools are waiting: flashcards, a mind map, an interactive diagram and a 20-question quiz.</p>
    ${groups.map(([g, gl]) => `<section class="stack" style="margin-top:28px"><h2>${gl}</h2><div class="grid">${C.filter(c => c.group === g).map(conceptCard).join('')}</div></section>`).join('')}
  </div>`;
}

/* ---------- concept page ---------- */
function conceptView(c, tab) {
  const s = cstats(c);
  const done = { lesson: s.lesson, quiz: s.best > 0, cards: s.easy + s.hard > 0 };
  let body = '';
  if (tab === 'lesson') body = lessonView(c);
  else if (tab === 'learn') body = learnView(c);
  else if (tab === 'cards') body = cardsView(c.id, c.cards.map((_, i) => [c.id, i]), false);
  else if (tab === 'map') body = mapView(c);
  else if (tab === 'diagram') body = diagramView(c);
  else body = quizView(c.id, () => c.quiz.map((_, i) => [c.id, i]), true);
  return `<div class="wrap">
    <div class="chead">
      <p class="crumb"><a href="#concepts">Concepts</a> / ${c.group === 'core' ? 'Core ideas' : 'Tools and sites'}</p>
      <div class="row" style="justify-content:space-between"><h1>${esc(c.title)}</h1>${c.link ? `<a class="btn" href="${c.link}" target="_blank" rel="noopener">${ico('ext')}Visit site</a>` : ''}</div>
      <nav class="tabs" aria-label="${esc(c.title)} sections">${TABS.map(([t, lab]) => `<a href="${tabHref(c.id, t)}" ${t === tab ? 'aria-current="page"' : ''}>${ico(t)}${lab}${done[t] ? '<span class="done" title="Done"></span>' : ''}</a>`).join('')}</nav>
    </div>
    ${body}
  </div>`;
}

/* ---------- lesson engine ---------- */
const freshStep = () => ({ sel: null, built: [], assign: [], checked: false, ok: false, tried: false });
function lst(id) { return L[id] || (L[id] = Object.assign({ step: 0, first: 0 }, freshStep())); }
function evalStep(st, S) {
  if (st.type === 'choice') return { ready: S.sel !== null, ok: S.sel === st.ans };
  if (st.type === 'order') { const r = S.built.length === st.items.length; return { ready: r, ok: r && S.built.every((b, i) => b === i) }; }
  const r = st.items.every((_, i) => S.assign[i] !== undefined);
  return { ready: r, ok: r && st.items.every((it, i) => S.assign[i] === it[1]) };
}
function lessonView(c) {
  const S = lst(c.id);
  const n = c.lesson.length;
  const segs = `<div class="segs" style="grid-template-columns:repeat(${n + 1},minmax(0,1fr))" aria-hidden="true">${[...Array(n + 1).keys()].map(i => `<span class="${i < S.step ? 'd' : i === S.step ? 'c' : ''}"></span>`).join('')}</div>`;
  if (S.step >= n) {
    return `<div class="narrow" style="padding:0">${segs}<div class="card stack" style="text-align:center;margin-top:20px">
      <div class="badge"><svg class="ico" style="width:36px;height:36px;stroke-width:2.4" viewBox="0 0 24 24">${ICON.check}</svg></div>
      <h2>Lesson complete</h2>
      <p class="mut" style="max-width:32em;margin:0 auto">You solved ${S.first} of ${n} on the first try. Now lock it in with the review tools.</p>
      <div class="grid" style="text-align:left;margin-top:20px">${TABS.slice(1).map(([t, lab]) => `<a class="btn" style="justify-content:flex-start;min-height:56px" href="${tabHref(c.id, t)}">${ico(t)}${lab}</a>`).join('')}</div>
      <div><button class="btn" data-act="lessonRestart">Replay the lesson</button></div>
    </div></div>`;
  }
  const st = c.lesson[S.step];
  const lock = S.checked && S.ok;
  const wrong = S.checked && !S.ok;
  let inner = '';
  if (st.type === 'choice') {
    inner = `<div class="stack">${st.opts.map((o, i) => {
      let cl = S.sel === i ? 'sel' : '';
      if (wrong && S.sel === i) cl = 'bad';
      if (lock && i === st.ans) cl = 'good';
      return `<button class="opt ${st.mono ? 'mono' : ''} ${cl}" data-act="pick" data-i="${i}" aria-pressed="${S.sel === i}" ${lock ? 'disabled' : ''}>${esc(o)}</button>`;
    }).join('')}</div>`;
  } else if (st.type === 'order') {
    const mix = seeded(st.items.length, hash(c.id + S.step));
    inner = `<div class="slots">${st.items.map((_, i) => {
      const b = S.built[i];
      const has = b !== undefined;
      const bad = wrong && has && b !== i;
      return `<button class="slot ${st.mono ? 'mono' : ''} ${has ? 'has' : ''} ${bad ? 'bad' : ''}" data-act="unbuild" data-i="${i}" ${!has || lock ? 'disabled' : ''} aria-label="${has ? 'Step ' + (i + 1) + ': ' + esc(st.items[b]) + '. Tap to remove.' : 'Empty step ' + (i + 1)}"><span class="n">${i + 1}</span>${has ? esc(st.items[b]) : 'Empty'}</button>`;
    }).join('')}</div>
    <div class="pool">${mix.filter(b => !S.built.includes(b)).map(b => `<button class="${st.mono ? 'mono' : ''}" data-act="build" data-i="${b}" ${lock ? 'disabled' : ''}>${esc(st.items[b])}</button>`).join('')}
    ${S.built.length && !lock ? '<button class="btn" data-act="clearBuild">Clear</button>' : ''}</div>`;
  } else {
    inner = `<div class="stack" style="--gap:10px">${st.items.map((it, i) => {
      const bad = wrong && S.assign[i] !== it[1];
      return `<div class="sortrow ${bad ? 'bad' : ''}"><span style="font-weight:600">${esc(it[0])}</span>
        <div class="row" role="group" aria-label="Choose a box">${st.buckets.map((b, k) => `<button class="chip" data-act="assign" data-i="${i}.${k}" aria-pressed="${S.assign[i] === k}" ${lock ? 'disabled' : ''}>${esc(b)}</button>`).join('')}</div></div>`;
    }).join('')}</div>`;
  }
  const e = evalStep(st, S);
  let cls = '', head, msg, act, lab, off = false;
  if (!S.checked) { head = e.ready ? 'Ready when you are' : 'Your move'; msg = e.ready ? 'Check your answer.' : (st.type === 'sort' ? 'Pick a box for every item.' : st.type === 'order' ? 'Tap the steps in order.' : 'Make a choice above.'); act = 'check'; lab = 'Check'; off = !e.ready; }
  else if (S.ok) { cls = 'ok'; head = S.tried > 1 ? 'Got it' : 'Nice work'; msg = st.good; act = 'next'; lab = S.step === n - 1 ? 'Finish' : 'Continue'; }
  else { cls = 'no'; head = 'Not yet'; msg = st.bad; act = 'retry'; lab = 'Try again'; }
  return `<div class="narrow" style="padding:0">
    ${segs}
    <p class="tiny mut" style="margin:10px 0 14px;font-weight:600">${esc(c.title)} · Step ${S.step + 1} of ${n}</p>
    <div class="card stack">
      <h2>${esc(st.title)}</h2>
      <p class="mut" style="font-size:17px">${esc(st.text)}</p>
      ${st.code ? `<pre>${esc(st.code)}</pre>` : ''}
      ${inner}
    </div>
  </div>
  <div class="checkbar ${cls}" aria-live="polite"><div class="in">
    <div class="msg"><p class="head">${head}</p><p class="small">${esc(msg)}</p></div>
    <button class="btn ${off ? '' : 'acc'} big" data-act="${act}" ${off ? 'disabled' : ''}>${lab}</button>
  </div></div>`;
}

/* ---------- explainer ---------- */
function learnView(c) {
  const x = c.explain;
  const open = EX[c.id] || (EX[c.id] = {});
  return `<div class="stack">
    <div class="card"><p class="intro">${x.intro}</p></div>
    <h2 style="margin-top:28px">Real-world analogies</h2>
    <p class="mut">Read the story, then reveal how each part maps to the AI idea.</p>
    <div class="ana">${x.analogies.map((a, i) => `<div class="card">
      <h3>${esc(a.t)}</h3><p class="mut">${esc(a.story)}</p>
      ${open[i] ? `<div class="maps">${a.map.map(([l, r]) => `<span>${esc(l)}</span><span aria-hidden="true">→</span><span>${esc(r)}</span>`).join('')}</div>` : ''}
      <div><button class="btn ${open[i] ? '' : 'acc'}" data-act="ana" data-i="${i}" aria-expanded="${!!open[i]}">${open[i] ? 'Hide the mapping' : 'Show how it maps'}</button></div>
    </div>`).join('')}</div>
    <h2 style="margin-top:28px">How it works</h2>
    <div class="grid" style="grid-template-columns:repeat(auto-fill,minmax(min(100%,420px),1fr))">${x.sections.map(s => `<div class="card prose"><h3 style="margin-bottom:10px">${esc(s.h)}</h3>${s.body}</div>`).join('')}</div>
    <h2 style="margin-top:28px">Where you see it</h2>
    <div class="grid">${x.examples.map(e => `<div class="card" style="padding:20px"><h3 style="margin-bottom:6px">${esc(e.t)}</h3><p class="mut small">${esc(e.body)}</p></div>`).join('')}</div>
    <h2 style="margin-top:28px">In code</h2>
    ${x.code.map((k, i) => `<div class="stack"><p style="font-weight:600">${esc(k.t)}</p><div class="codebox"><pre>${esc(k.code)}</pre><button class="btn" data-act="copy" data-i="${c.id}.${i}">Copy</button></div></div>`).join('')}
    <h2 style="margin-top:28px">Quick check</h2>
    ${x.checks.map(([q, a]) => `<details><summary>${esc(q)}</summary><p>${esc(a)}</p></details>`).join('')}
    <div class="row" style="margin-top:20px"><a class="btn acc big" href="${tabHref(c.id, 'cards')}">${ico('cards')}Practise with flashcards</a><a class="btn big" href="${tabHref(c.id, 'quiz')}">${ico('quiz')}Take the quiz</a></div>
  </div>`;
}

/* ---------- flashcards (deck = list of [conceptId, cardIndex]) ---------- */
function deck(key, items) {
  let d = F[key];
  if (!d || d.sig !== items.length + ':' + key) d = F[key] = { sig: items.length + ':' + key, all: items, i: 0, on: false, hardOnly: false };
  return d;
}
function cardsView(key, items, mixed) {
  const d = deck(key, items);
  const list = d.hardOnly ? d.all.filter(([c, i]) => P.cards[c + ':' + i] === 'hard') : d.all;
  const k = c => P.cards[c[0] + ':' + c[1]];
  const easy = d.all.filter(c => k(c) === 'easy').length, hard = d.all.filter(c => k(c) === 'hard').length;
  const stats = `<div class="row small"><span class="tag easy">Easy ${easy}</span><span class="tag hard">Hard ${hard}</span><span class="tag new">New ${d.all.length - easy - hard}</span></div>`;
  const tools = `<div class="row"><button class="chip" data-act="hardOnly" aria-pressed="${d.hardOnly}">Hard cards only (${hard})</button><button class="btn" data-act="shuffleDeck">Shuffle</button>${mixed ? '<button class="btn" data-act="rvMenu">Back to Revise</button>' : ''}</div>`;
  if (!list.length) return `<div class="narrow stack" style="padding:0">${stats}<div class="card" style="text-align:center"><h3>No hard cards left</h3><p class="mut" style="margin-top:8px">Nice. Turn off “Hard cards only” to see every card.</p></div>${tools}</div>`;
  if (d.i >= list.length) d.i = 0;
  const [cid, ci] = list[d.i];
  const card = byId[cid].cards[ci];
  const st = k(list[d.i]);
  return `<div class="narrow stack" style="padding:0">
    <div class="row" style="justify-content:space-between">${stats}<span class="small mut" style="font-weight:600">Card ${d.i + 1} of ${list.length}</span></div>
    <button class="flash ${d.on ? 'on' : ''}" data-act="flip" aria-label="${d.on ? 'Answer: ' + esc(card[1]) + '. Tap to see the question.' : 'Question: ' + esc(card[0]) + '. Tap to flip.'}">
      <span class="inner">
        <span class="face front"><span class="lab">${mixed ? esc(byId[cid].title) + ' · ' : ''}Question ${st ? `<span class="tag ${st}">${st}</span>` : ''}</span><span class="q">${esc(card[0])}</span><span class="lab">Tap or press Space to flip</span></span>
        <span class="face back"><span class="lab">Answer</span><span class="a">${esc(card[1])}</span></span>
      </span>
    </button>
    <div class="row" style="justify-content:center">
      <button class="btn" data-act="cardPrev" aria-label="Previous card">←</button>
      <button class="btn big" data-act="rate" data-i="hard" style="border-color:var(--hot);color:var(--hot-ink)">Hard, show again</button>
      <button class="btn acc big" data-act="rate" data-i="easy">Easy, I knew it</button>
      <button class="btn" data-act="cardNext" aria-label="Next card">→</button>
    </div>
    <p class="tiny mut" style="text-align:center">Keys: Space flips, ← and → move, 1 marks Hard, 2 marks Easy.</p>
    ${tools}
  </div>`;
}

/* ---------- mind map ---------- */
function mapView(c) {
  const m = c.map;
  const S = MM[c.id] || (MM[c.id] = { open: { 0: true }, sel: null });
  const rowH = 54, pad = 24;
  let rows = 0;
  const lay = m.branches.map((b, bi) => { const r = S.open[bi] ? b.kids.length : 1; const y0 = rows; rows += r; return { y0, r }; });
  rows += (m.branches.length - 1) * 0.35;
  let y = pad;
  const pos = m.branches.map((b, bi) => {
    const r = lay[bi].r;
    const top = y;
    y += r * rowH + 0.35 * rowH;
    return { top, mid: top + (r * rowH) / 2, kids: S.open[bi] ? b.kids.map((_, k) => top + k * rowH + rowH / 2) : [] };
  });
  const H = Math.round(y - 0.35 * rowH + pad);
  const cy = H / 2;
  const cx = 20, cw = 180, bx = 300, bw = 220, lx = 610, lw = 320;
  const col = i => `var(--b${i % 5})`;
  let links = '', nodes = '';
  pos.forEach((p, bi) => {
    links += `<path class="mm-link" style="stroke:${col(bi)}" d="M${cx + cw} ${cy} C${cx + cw + 60} ${cy}, ${bx - 60} ${p.mid}, ${bx} ${p.mid}"/>`;
    p.kids.forEach((ky) => { links += `<path class="mm-link" style="stroke:${col(bi)};opacity:.6" d="M${bx + bw} ${p.mid} C${bx + bw + 45} ${p.mid}, ${lx - 45} ${ky}, ${lx} ${ky}"/>`; });
  });
  nodes += `<g><rect x="${cx}" y="${cy - 34}" width="${cw}" height="68" rx="34" style="fill:var(--dark)"/><text x="${cx + cw / 2}" y="${cy + 6}" text-anchor="middle" style="fill:var(--on-dark);font:700 18px 'Space Grotesk',sans-serif">${esc(m.center)}</text></g>`;
  m.branches.forEach((b, bi) => {
    const p = pos[bi];
    const open = !!S.open[bi];
    nodes += `<g class="mm-node" tabindex="0" role="button" aria-expanded="${open}" aria-label="${esc(b.t)}, ${b.kids.length} ideas. ${open ? 'Collapse' : 'Expand'}" data-act="mmb" data-i="${bi}">
      <rect x="${bx}" y="${p.mid - 22}" width="${bw}" height="44" rx="12" style="fill:${col(bi)};stroke:${col(bi)}"/>
      <text x="${bx + 16}" y="${p.mid + 5}" style="fill:var(--card);font-weight:700;font-size:16px">${esc(b.t)}</text>
      <text x="${bx + bw - 16}" y="${p.mid + 5}" text-anchor="end" style="fill:var(--card);font-weight:700;font-size:15px">${open ? '−' : '+' + b.kids.length}</text></g>`;
    p.kids.forEach((ky, k) => {
      const sel = S.sel && S.sel[0] === bi && S.sel[1] === k;
      nodes += `<g class="mm-node" tabindex="0" role="button" aria-pressed="${!!sel}" aria-label="${esc(b.kids[k][0])}" data-act="mml" data-i="${bi}.${k}">
        <rect x="${lx}" y="${ky - 20}" width="${lw}" height="40" rx="10" style="fill:${sel ? col(bi) : 'var(--card)'};stroke:${col(bi)}"/>
        <text x="${lx + 14}" y="${ky + 5}" style="fill:${sel ? 'var(--card)' : 'var(--ink)'};font-size:15px;font-weight:600">${esc(b.kids[k][0])}</text></g>`;
    });
  });
  const det = S.sel ? m.branches[S.sel[0]].kids[S.sel[1]] : null;
  return `<div class="stack">
    <div class="row" style="justify-content:space-between"><p class="mut">Tap a branch to open or close it. Tap an idea to read about it.</p>
    <div class="row"><button class="btn" data-act="mmAll" data-i="1">Open all</button><button class="btn" data-act="mmAll" data-i="0">Close all</button></div></div>
    <div class="panel" aria-live="polite" style="min-height:84px">${det ? `<p class="small" style="font-weight:700;color:${col(S.sel[0])}">${esc(m.branches[S.sel[0]].t)}</p><h3>${esc(det[0])}</h3><p class="mut">${esc(det[1])}</p>` : '<p class="mut">Pick an idea on the right side of the map to see its explanation here.</p>'}</div>
    <div class="svgbox scroll"><svg viewBox="0 0 950 ${H}" role="group" aria-label="Mind map of ${esc(c.title)}">${links}${nodes}</svg></div>
  </div>`;
}

/* ---------- architecture diagram ---------- */
function diagramView(c) {
  const d = c.diagram;
  const S = DG[c.id] || (DG[c.id] = { step: -1, pick: null, play: false });
  const nodes = {};
  d.nodes.forEach(n => { nodes[n.id] = Object.assign({ h: 64 }, n); });
  const fl = S.step >= 0 ? d.flow[S.step] : null;
  const onN = new Set(fl ? fl.n : []), onE = new Set(fl ? fl.e : []);
  const ctr = n => [n.x + n.w / 2, n.y + n.h / 2];
  const clip = (n, dx, dy) => { const hw = n.w / 2 + 6, hh = n.h / 2 + 6; const t = Math.min(dx ? hw / Math.abs(dx) : 1e9, dy ? hh / Math.abs(dy) : 1e9); return [dx * t, dy * t]; };
  let edges = '', labels = '';
  d.edges.forEach(([a, b, lab], i) => {
    const A = nodes[a], B = nodes[b];
    const [ax, ay] = ctr(A), [bx, by] = ctr(B);
    const dx = bx - ax, dy = by - ay;
    const [sx, sy] = clip(A, dx, dy), [ex, ey] = clip(B, -dx, -dy);
    const rev = d.edges.some(([p, q]) => p === b && q === a);
    const len = Math.hypot(dx, dy) || 1, off = rev ? 14 : 0;
    const ox = -dy / len * off, oy = dx / len * off;
    const x1 = ax + sx + ox, y1 = ay + sy + oy, x2 = bx + ex + ox, y2 = by + ey + oy;
    const on = onE.has(i);
    edges += `<line class="dg-edge ${on ? 'on' : ''}" x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}" marker-end="url(#ar${on ? 'on' : ''})"/>`;
    const w = lab.length * 7 + 14;
    const lo = off ? (Math.abs(ox / off) * (w / 2) + Math.abs(oy / off) * 11 + 4) / 14 : 0;
    const mx = (x1 + x2) / 2 + ox * lo, my = (y1 + y2) / 2 + oy * lo;
    labels += `<g class="dg-lab ${on ? 'on' : ''}"><rect x="${mx - w / 2}" y="${my - 11}" width="${w}" height="22" rx="6"/><text x="${mx}" y="${my + 4}">${esc(lab)}</text></g>`;
  });
  const nodeSvg = d.nodes.map(n0 => {
    const n = nodes[n0.id];
    return `<g class="dg-node ${onN.has(n.id) ? 'on' : ''} ${S.pick === n.id ? 'pick' : ''}" tabindex="0" role="button" aria-label="${esc(n.t)}: ${esc(n.sub)}. Show details." data-act="dgn" data-i="${n.id}">
      <rect x="${n.x}" y="${n.y}" width="${n.w}" height="${n.h}" rx="14"/>
      <text x="${n.x + n.w / 2}" y="${n.y + n.h / 2 - 3}" style="font-weight:700;font-size:16px">${esc(n.t)}</text>
      <text class="sub" x="${n.x + n.w / 2}" y="${n.y + n.h / 2 + 16}">${esc(n.sub)}</text></g>`;
  }).join('');
  const pk = S.pick ? nodes[S.pick] : null;
  const total = d.flow.length;
  return `<div class="stack">
    <div class="row" style="justify-content:space-between"><h2>${esc(d.title)}</h2>
    <div class="row">
      <button class="btn" data-act="dgPrev" ${S.step <= 0 ? 'disabled' : ''}>← Back</button>
      <button class="btn acc" data-act="dgPlay">${S.play ? 'Pause' : S.step >= total - 1 ? 'Play again' : S.step < 0 ? 'Play the flow' : 'Play'}</button>
      <button class="btn" data-act="dgNext" ${S.step >= total - 1 ? 'disabled' : ''}>Next →</button>
    </div></div>
    <div class="panel" aria-live="polite" style="min-height:96px">${fl ? `<p class="stepn">Step ${S.step + 1} of ${total}</p><p style="font-size:17px">${esc(fl.text)}</p>${fl.code ? `<pre>${esc(fl.code)}</pre>` : ''}` : `<p class="stepn">Ready</p><p class="mut">Press “Play the flow” to watch a request move through the system, or step through it yourself. Tap any box to learn what it does.</p>`}</div>
    <div class="svgbox scroll"><svg viewBox="0 0 880 ${d.h}" role="group" aria-label="Architecture diagram: ${esc(d.title)}">
      <defs>
        <marker id="ar" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse"><path class="arrow" d="M0 0L10 5L0 10z"/></marker>
        <marker id="aron" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse"><path class="arrow on" d="M0 0L10 5L0 10z"/></marker>
      </defs>
      ${edges}${labels}${nodeSvg}
    </svg></div>
    <div class="panel" aria-live="polite">${pk ? `<h3>${esc(pk.t)}</h3><p class="mut">${esc(pk.info)}</p>` : '<p class="mut">Tap a box in the diagram to see what that part does.</p>'}</div>
  </div>`;
}
function stopPlay() { if (timer) { clearInterval(timer); timer = null; } Object.values(DG).forEach(s => { s.play = false; }); }

/* ---------- quiz (items = [conceptId, questionIndex]) ---------- */
function newQuiz(items) {
  return { list: items.map(([c, q]) => ({ c, q, o: shuffle([0, 1, 2, 3]) })), i: 0, pick: null, res: [], done: false };
}
function quizView(key, make, full, back) {
  let Z = Q[key];
  if (!Z) Z = Q[key] = Object.assign(newQuiz(shuffle(make())), { full });
  const n = Z.list.length;
  const dots = `<div class="dots" style="grid-template-columns:repeat(${n},minmax(0,1fr))" aria-hidden="true">${Z.list.map((_, i) => `<span class="${Z.res[i] === true ? 'r' : Z.res[i] === false ? 'w' : i === Z.i ? 'c' : ''}"></span>`).join('')}</div>`;
  if (Z.done) {
    const score = Z.res.filter(Boolean).length;
    const missed = Z.list.filter((_, i) => !Z.res[i]);
    const best = full ? P.quiz[key] || 0 : null;
    const msg = score === n ? 'Perfect score. You have this one nailed.' : score >= n * 0.8 ? 'Strong result. Review the few you missed below.' : score >= n * 0.5 ? 'Good start. Go over the misses, then try again.' : 'Worth another pass. Try the lesson or flashcards first.';
    return `<div class="narrow stack" style="padding:0">${dots}
      <div class="card stack" style="text-align:center"><p class="score">${score}<span class="mut" style="font-size:28px">/${n}</span></p><p style="font-size:18px">${msg}</p>${best !== null ? `<p class="small mut">Best score: ${best}/${n}</p>` : ''}
      <div class="row" style="justify-content:center">${missed.length ? `<button class="btn acc big" data-act="qRetryMissed">Retry the ${missed.length} I missed</button>` : ''}<button class="btn big" data-act="qRestart">Start over</button>${back ? '<button class="btn big" data-act="rvMenu">Back to Revise</button>' : ''}</div></div>
      ${missed.length ? `<h3>Review what you missed</h3>${missed.map(m => { const q = byId[m.c].quiz[m.q]; return `<div class="card" style="padding:18px"><p style="font-weight:600">${esc(q[0])}</p><p class="small" style="margin-top:6px;color:var(--acc-ink)">Answer: ${esc(q[1][q[2]])}</p><p class="small mut" style="margin-top:4px">${esc(q[3])}</p></div>`; }).join('')}` : ''}
    </div>`;
  }
  const it = Z.list[Z.i];
  const q = byId[it.c].quiz[it.q];
  const answered = Z.pick !== null;
  const right = answered && Z.pick === q[2];
  return `<div class="narrow stack" style="padding:0">
    ${dots}
    <p class="tiny mut" style="font-weight:600">${back ? esc(byId[it.c].title) + ' · ' : ''}Question ${Z.i + 1} of ${n} · ${Z.res.filter(Boolean).length} correct so far</p>
    <div class="card stack">
      <h2 style="font-size:22px">${esc(q[0])}</h2>
      <div class="stack">${it.o.map(oi => {
        let cl = '';
        if (answered && oi === q[2]) cl = 'good';
        else if (answered && oi === Z.pick) cl = 'bad';
        return `<button class="opt ${cl}" data-act="qPick" data-i="${oi}" ${answered ? 'disabled' : ''}>${esc(q[1][oi])}</button>`;
      }).join('')}</div>
      ${answered ? `<div class="expl ${right ? 'ok' : 'no'}" aria-live="polite"><p style="font-weight:700;color:${right ? 'var(--acc-ink)' : 'var(--hot-ink)'}">${right ? 'Correct' : 'Not quite. The answer is: ' + esc(q[1][q[2]])}</p><p class="small" style="margin-top:4px">${esc(q[3])}</p></div>
      <div><button class="btn acc big" data-act="qNext">${Z.i === n - 1 ? 'See my score' : 'Next question'}</button></div>` : ''}
    </div>
  </div>`;
}

/* ---------- glossary ---------- */
function glossaryList() {
  const q = GL.q.trim().toLowerCase();
  const rows = G.map((g, i) => ({ g, i })).filter(({ g }) => (GL.f === 'all' || g[1] === GL.f) && (!q || (g[0] + ' ' + g[2]).toLowerCase().includes(q)))
    .sort((a, b) => a.g[0].localeCompare(b.g[0]));
  if (!rows.length) return `<p class="mut">No terms match “${esc(GL.q)}”. Try a shorter word.</p>`;
  let html = '', last = '';
  let buf = [];
  const flush = () => { if (buf.length) html += `<div class="gl">${buf.join('')}</div>`; buf = []; };
  rows.forEach(({ g, i }) => {
    const L1 = g[0][0].toUpperCase();
    if (L1 !== last) { flush(); html += `<p class="letter">${L1}</p>`; last = L1; }
    const open = GL.open[i];
    buf.push(`<div class="term cc ${g[1]}"><button class="tbtn" data-act="term" data-i="${i}" aria-expanded="${!!open}">
      <span class="t">${esc(g[0])}<span aria-hidden="true" class="mut">${open ? '−' : '+'}</span></span>
      <span class="cl">${esc(byId[g[1]].title)}</span>
      <span class="mut small">${esc(g[2])}</span></button>
      ${open ? `<span class="ex"><b>Example:</b> ${esc(g[3])}</span><a class="small" style="font-weight:600" href="${tabHref(g[1], 'learn')}">Learn more in ${esc(byId[g[1]].title)} →</a>` : ''}
    </div>`);
  });
  flush();
  return `<p class="small mut" style="margin-bottom:8px">${rows.length} term${rows.length === 1 ? '' : 's'}</p>` + html;
}
function glossaryView() {
  return `<div class="wrap stack">
    <h1>Glossary</h1>
    <p class="mut" style="font-size:18px">${G.length} key terms in plain English. Tap a term for an example.</p>
    <label class="sr" for="gq">Search terms</label>
    <input id="gq" class="search" type="search" placeholder="Search, e.g. token, LoRA, runtime" value="${esc(GL.q)}" autocomplete="off">
    <div class="row" role="group" aria-label="Filter by concept"><button class="chip" data-act="gf" data-i="all" aria-pressed="${GL.f === 'all'}">All</button>${C.map(c => `<button class="chip" data-act="gf" data-i="${c.id}" aria-pressed="${GL.f === c.id}">${esc(c.title)}</button>`).join('')}</div>
    <div id="glist">${glossaryList()}</div>
  </div>`;
}

/* ---------- revise ---------- */
const selC = () => RV.sel === 'all' ? C : [byId[RV.sel]];
function reviseView() {
  if (RV.mode === 'cards') {
    return `<div class="wrap stack"><h1>Flashcard review</h1><p class="mut">Mixed deck from ${RV.sel === 'all' ? 'all concepts' : esc(byId[RV.sel].title)}. Hard cards come first.</p>${cardsView('mix-' + RV.sel, RV.deck, true)}</div>`;
  }
  if (RV.mode === 'quiz') {
    return `<div class="wrap stack"><h1>${RV.title}</h1>${quizView('rv', () => RV.items, false, true)}</div>`;
  }
  const wrong = Object.keys(P.wrong);
  const allCards = selC().reduce((s, c) => s + c.cards.length, 0);
  const hard = selC().reduce((s, c) => s + cstats(c).hard, 0);
  return `<div class="wrap stack">
    <h1>Revise</h1>
    <p class="mut" style="font-size:18px">Mix concepts to test real recall. Pick what to include, then choose a mode.</p>
    <div class="row" role="group" aria-label="Concepts to include"><button class="chip" data-act="rvSel" data-i="all" aria-pressed="${RV.sel === 'all'}">All concepts</button>${C.map(c => `<button class="chip" data-act="rvSel" data-i="${c.id}" aria-pressed="${RV.sel === c.id}">${esc(c.title)}</button>`).join('')}</div>
    <div class="grid" style="margin-top:8px">
      <div class="card stack">${ico('cards', 'style="width:32px;height:32px;color:var(--acc)"')}<h3>Flashcard review</h3><p class="mut small">${allCards} cards, ${hard} marked Hard. Hard cards first, then new ones, then easy.</p><button class="btn acc big" data-act="rvCards">Start review</button></div>
      <div class="card stack">${ico('quiz', 'style="width:32px;height:32px;color:var(--acc)"')}<h3>Quick 10</h3><p class="mut small">Ten random questions from your selection, with explanations.</p><button class="btn acc big" data-act="rvQuick">Start quiz</button></div>
      <div class="card stack">${ico('flame', 'style="width:32px;height:32px;color:var(--hot)"')}<h3>My mistakes</h3><p class="mut small">${wrong.length ? `${wrong.length} question${wrong.length === 1 ? '' : 's'} you got wrong last time.` : 'Nothing yet. Questions you miss in any quiz land here.'}</p><button class="btn ${wrong.length ? 'acc' : ''} big" data-act="rvWrong" ${wrong.length ? '' : 'disabled'}>Retry mistakes</button></div>
    </div>
    <div class="band stack" style="margin-top:28px"><h2>Fast facts</h2><p class="mut">One line per concept, to read before a quiz.</p>
      ${C.map(c => `<p><b>${esc(c.title)}:</b> ${esc(c.blurb)}</p>`).join('')}
    </div>
  </div>`;
}

/* ---------- progress ---------- */
function progressView() {
  const o = overall();
  const st = C.map(c => [c, cstats(c)]);
  const medals = [
    ['First steps', 'Finish any lesson', st.some(([, s]) => s.lesson)],
    ['Full path', 'Finish every lesson', st.every(([, s]) => s.lesson)],
    ['Quiz ace', 'Score 20/20 on any quiz', st.some(([c, s]) => s.best === c.quiz.length)],
    ['Card shark', 'Mark every card Easy in one concept', st.some(([c, s]) => s.easy === c.cards.length)],
    ['On a roll', 'Study on 3 different days', P.days.length >= 3],
    ['Mastered', 'Reach 100% overall', o === 100]
  ];
  return `<div class="wrap stack">
    <h1>Progress</h1>
    <div class="grid">
      <div class="card row" style="gap:20px">${ring(o, 96, 10)}<div><p class="big">${o}%</p><p class="mut">overall mastery</p></div></div>
      <div class="card"><p class="big">${st.filter(([, s]) => s.lesson).length}<span class="mut" style="font-size:28px">/${C.length}</span></p><p class="mut">lessons finished</p></div>
      <div class="card"><p class="big">${P.days.length}</p><p class="mut">day${P.days.length === 1 ? '' : 's'} studied</p></div>
    </div>
    <div class="card" style="padding-top:12px">
      <div class="prow small mut" style="border:0;font-weight:600"><span>Concept</span><span>Lesson</span><span>Flashcards Easy</span><span>Best quiz</span></div>
      ${st.map(([c, s]) => `<div class="prow cc ${c.id}">
        <div><a href="${tabHref(c.id, 'lesson')}" style="font-weight:700;color:var(--ink)">${esc(c.title)}</a><p class="tiny mut">${s.pct}% mastered</p></div>
        <div class="small">${s.lesson ? '<span class="tag easy">Done</span>' : `<a href="${tabHref(c.id, 'lesson')}">Start</a>`}</div>
        <div class="small"><div class="bar"><span style="width:${s.easy / c.cards.length * 100}%"></span></div>${s.easy}/${c.cards.length}</div>
        <div class="small"><div class="bar"><span style="width:${s.best / c.quiz.length * 100}%"></span></div>${s.best}/${c.quiz.length}</div>
      </div>`).join('')}
    </div>
    <h2 style="margin-top:20px">Badges</h2>
    <div class="medals">${medals.map(([t, d, got]) => `<div class="medal ${got ? 'got' : 'lock'}"><span class="m">${ico(got ? 'star' : 'check')}</span><div><b>${t}</b><p class="tiny mut">${d}</p></div></div>`).join('')}</div>
    <div class="row" style="margin-top:20px">${PR.confirm ? '<span class="small" style="font-weight:600">Erase all progress in this browser?</span><button class="btn" data-act="resetYes" style="border-color:var(--bad);color:var(--bad)">Yes, erase</button><button class="btn" data-act="resetNo">Cancel</button>' : '<button class="btn" data-act="reset">Reset progress</button>'}</div>
  </div>`;
}
const PR = { confirm: false };

/* ---------- actions ---------- */
const A = {
  homeNext() { HOME.step = Math.min(HOME.step + 1, LOOPDEMO.length - 1); render(); },
  homeReset() { HOME.step = 0; render(); },
  word() { HOME.word = !HOME.word; render(); },
  // lesson
  pick(i) { const S = lst(route.id); S.sel = +i; S.checked = false; render(); },
  build(i) { const S = lst(route.id); S.built.push(+i); S.checked = false; render(); },
  unbuild(i) { const S = lst(route.id); S.built.splice(+i, 1); S.checked = false; render(); },
  clearBuild() { const S = lst(route.id); S.built = []; S.checked = false; render(); },
  assign(v) { const S = lst(route.id); const [i, k] = v.split('.').map(Number); S.assign[i] = k; S.checked = false; render(); },
  check() {
    const c = byId[route.id], S = lst(c.id);
    const e = evalStep(c.lesson[S.step], S);
    S.tried++;
    S.checked = true; S.ok = e.ok;
    if (e.ok && S.tried === 1) S.first++;
    render();
  },
  retry() { const S = lst(route.id); S.checked = false; render(); },
  next() {
    const c = byId[route.id], S = lst(c.id);
    S.step++;
    Object.assign(S, freshStep());
    if (S.step >= c.lesson.length) { P.lesson[c.id] = true; save(); }
    render(); window.scrollTo(0, 0);
  },
  lessonRestart() { L[route.id] = null; delete L[route.id]; render(); },
  // explainer
  ana(i) { const o = EX[route.id]; o[i] = !o[i]; render(); },
  copy(v, el) {
    const [cid, i] = v.split('.');
    const txt = byId[cid].explain.code[+i].code;
    const done = ok => { el.textContent = ok ? 'Copied' : 'Select and copy'; setTimeout(() => { el.textContent = 'Copy'; }, 1500); };
    try { navigator.clipboard.writeText(txt).then(() => done(true), () => done(false)); } catch (e) { done(false); }
  },
  // flashcards
  flip() { const d = curDeck(); d.on = !d.on; render(); },
  cardNext() { const d = curDeck(); d.i = (d.i + 1) % Math.max(1, curList(d).length); d.on = false; render(); },
  cardPrev() { const d = curDeck(); const n = Math.max(1, curList(d).length); d.i = (d.i - 1 + n) % n; d.on = false; render(); },
  rate(v) {
    const d = curDeck(); const list = curList(d);
    const [c, i] = list[d.i];
    P.cards[c + ':' + i] = v; save();
    if (!d.hardOnly || v === 'hard') d.i = (d.i + 1) % list.length;
    d.on = false; render();
  },
  hardOnly() { const d = curDeck(); d.hardOnly = !d.hardOnly; d.i = 0; d.on = false; render(); },
  shuffleDeck() { const d = curDeck(); d.all = shuffle(d.all); d.i = 0; d.on = false; render(); },
  // mind map
  mmb(i) { const S = MM[route.id]; S.open[i] = !S.open[i]; if (S.sel && S.sel[0] === +i && !S.open[i]) S.sel = null; render(); },
  mml(v) { const S = MM[route.id]; S.sel = v.split('.').map(Number); render(); },
  mmAll(v) { const S = MM[route.id]; byId[route.id].map.branches.forEach((_, i) => { S.open[i] = v === '1'; }); if (v !== '1') S.sel = null; render(); },
  // diagram
  dgn(id) { const S = DG[route.id]; S.pick = S.pick === id ? null : id; render(); },
  dgNext() { stopPlay(); const S = DG[route.id]; S.step = Math.min(S.step + 1, byId[route.id].diagram.flow.length - 1); render(); },
  dgPrev() { stopPlay(); const S = DG[route.id]; S.step = Math.max(S.step - 1, 0); render(); },
  dgPlay() {
    const id = route.id, S = DG[id], n = byId[id].diagram.flow.length;
    if (S.play) { stopPlay(); render(); return; }
    if (S.step >= n - 1) S.step = -1;
    S.step++; S.play = true; render();
    timer = setInterval(() => {
      if (route.id !== id || route.tab !== 'diagram') { stopPlay(); return; }
      if (S.step >= n - 1) { stopPlay(); render(); return; }
      S.step++; render();
    }, 2800);
  },
  // quiz
  qPick(i) {
    const k = curQuizKey(), Z = Q[k];
    const it = Z.list[Z.i]; const q = byId[it.c].quiz[it.q];
    Z.pick = +i; const ok = +i === q[2]; Z.res[Z.i] = ok;
    const wk = it.c + ':' + it.q;
    if (ok) delete P.wrong[wk]; else P.wrong[wk] = 1;
    save(); render();
  },
  qNext() {
    const k = curQuizKey(), Z = Q[k];
    if (Z.i < Z.list.length - 1) { Z.i++; Z.pick = null; }
    else {
      Z.done = true;
      if (Z.full) { const s = Z.res.filter(Boolean).length; P.quiz[k] = Math.max(P.quiz[k] || 0, s); save(); }
    }
    render(); window.scrollTo(0, 0);
  },
  qRestart() { const k = curQuizKey(), Z = Q[k]; Q[k] = Object.assign(newQuiz(shuffle(Z.list.map(x => [x.c, x.q]))), { full: Z.full && Z.list.length === byId[Z.list[0].c].quiz.length }); render(); },
  qRetryMissed() { const k = curQuizKey(), Z = Q[k]; const m = Z.list.filter((_, i) => !Z.res[i]).map(x => [x.c, x.q]); Q[k] = Object.assign(newQuiz(m), { full: false }); render(); },
  // glossary
  gf(v) { GL.f = v; render(); },
  term(i) {
    GL.open[i] = !GL.open[i]; document.getElementById('glist').innerHTML = glossaryList();
    const el = app.querySelector(`[data-act="term"][data-i="${i}"]`); if (el) el.focus({ preventScroll: true });
  },
  // revise
  rvSel(v) { RV.sel = v; render(); },
  rvCards() {
    const items = [];
    selC().forEach(c => c.cards.forEach((_, i) => items.push([c.id, i])));
    const rank = ([c, i]) => ({ hard: 0, undefined: 1, easy: 2 }[P.cards[c + ':' + i]]);
    RV.deck = shuffle(items).sort((a, b) => rank(a) - rank(b));
    delete F['mix-' + RV.sel];
    RV.mode = 'cards'; render(); window.scrollTo(0, 0);
  },
  rvQuick() {
    const items = [];
    selC().forEach(c => c.quiz.forEach((_, i) => items.push([c.id, i])));
    RV.items = shuffle(items).slice(0, 10); RV.title = 'Quick 10'; delete Q.rv;
    RV.mode = 'quiz'; render(); window.scrollTo(0, 0);
  },
  rvWrong() {
    RV.items = Object.keys(P.wrong).map(k => { const [c, q] = k.split(':'); return [c, +q]; }).filter(([c, q]) => byId[c] && byId[c].quiz[q]);
    RV.title = 'My mistakes'; delete Q.rv;
    RV.mode = 'quiz'; render(); window.scrollTo(0, 0);
  },
  rvMenu() { RV.mode = 'menu'; render(); window.scrollTo(0, 0); },
  // progress
  reset() { PR.confirm = true; render(); },
  resetNo() { PR.confirm = false; render(); },
  resetYes() { P = {}; fill(); try { localStorage.removeItem(KEY); } catch (e) {} PR.confirm = false; Object.keys(L).forEach(k => delete L[k]); Object.keys(Q).forEach(k => delete Q[k]); pill(); render(); }
};
function curDeck() { return route.view === 'revise' ? F['mix-' + RV.sel] : F[route.id]; }
function curList(d) { return d.hardOnly ? d.all.filter(([c, i]) => P.cards[c + ':' + i] === 'hard') : d.all; }
function curQuizKey() { return route.view === 'revise' ? 'rv' : route.id; }

app.addEventListener('click', e => {
  const el = e.target.closest('[data-act]');
  if (!el || el.disabled) return;
  const f = A[el.dataset.act];
  if (f) f(el.dataset.i, el);
});
app.addEventListener('keydown', e => {
  const el = e.target.closest('[role=button][data-act]');
  if (el && el.tagName !== 'BUTTON' && (e.key === 'Enter' || e.key === ' ')) { e.preventDefault(); A[el.dataset.act](el.dataset.i, el); return; }
  const onCards = (route.view === 'concept' && route.tab === 'cards') || (route.view === 'revise' && RV.mode === 'cards');
  if (onCards && !/INPUT|TEXTAREA/.test(e.target.tagName)) {
    const d = curDeck(); if (!d || !curList(d).length) return;
    if (e.key === 'ArrowRight') { e.preventDefault(); A.cardNext(); }
    else if (e.key === 'ArrowLeft') { e.preventDefault(); A.cardPrev(); }
    else if (e.key === '1') A.rate('hard');
    else if (e.key === '2') A.rate('easy');
  }
});
app.addEventListener('input', e => {
  if (e.target.id === 'gq') { GL.q = e.target.value; document.getElementById('glist').innerHTML = glossaryList(); }
});
addEventListener('hashchange', go);
pill();
go();
}
