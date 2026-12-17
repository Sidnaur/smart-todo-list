/* ==========================================================================
   Constants and helpers
   ========================================================================== */
const KEY = 'smartTodoV1';
const $ = id => document.getElementById(id);

const esc = s => String(s).replace(/[&<>"']/g, c => ({
  '&': '&amp;',
  '<': '&lt;',
  '>': '&gt;',
  '"': '&quot;',
  "'": '&#39;'
}[c]));

const HR = 36e5;
const DAY = 864e5;

const PROFILES = {
  planner: {
    name: 'Structured Planner',
    description: 'See deadlines in order, with priority suggestions and reminders.'
  },
  adapter: {
    name: 'Flexible Adapter',
    description: 'Find tasks that fit your free time and get short first steps for delayed work.'
  }
};


/* ==========================================================================
   State and storage
   ========================================================================== */
let S = load();
let editId = null;
let openMod = null;

function blank() {
  return { tasks: [], dismissed: [], log: [], avail: 30, seq: 1 };
}

function load() {
  try {
    const s = JSON.parse(localStorage.getItem(KEY));
    if (s && s.d) return s;
  } catch (e) {}
  return { user: 'planner', d: { planner: blank(), adapter: blank() } };
}

function save() {
  resetPlan();
  openMod = null;
  try {
    localStorage.setItem(KEY, JSON.stringify(S));
  } catch (e) {}
}

const D = () => S.d[S.user];
const isP = () => S.user === 'planner';


/* ==========================================================================
   Date and time helpers
   ========================================================================== */
const dueMs = t => t.due ? new Date(t.due).getTime() : null;

const sameDay = (a, b) => new Date(a).toDateString() === new Date(b).toDateString();

const fmt = iso => iso
  ? new Date(iso).toLocaleString([], { month: 'short', day: 'numeric', hour: 'numeric', minute: '2-digit' })
  : '';

const toLocalInput = ms => {
  const d = new Date(ms - new Date(ms).getTimezoneOffset() * 6e4);
  return d.toISOString().slice(0, 16);
};

function rel(ms) {
  const h = (ms - Date.now()) / HR;
  if (h < 0) return 'overdue';
  if (h < 1) return 'due within the hour';
  if (h < 24) return 'due in ' + Math.round(h) + ' h';
  return 'due in ' + Math.round(h / 24) + ' d';
}


/* ==========================================================================
   User switch
   ========================================================================== */
function setUser(u) {
  S.user = u;
  resetEditor();
  $('planTask').value = '';
  save();
  render();
}

$('bp').onclick = () => setUser('planner');
$('ba').onclick = () => setUser('adapter');


/* ==========================================================================
   CRUD
   ========================================================================== */
function resetEditor() {
  editId = null;
  $('form').reset();
  $('mins').disabled = false;
  $('err').textContent = '';
}

$('form').onsubmit = event => {
  event.preventDefault();
  const title = $('title').value.trim();
  const due = $('due').value;

  if (!title) {
    $('err').textContent = 'Enter a task name.';
    return;
  }
  if (isP() && !due) {
    $('err').textContent = 'Planners need a deadline. Pick a date and time.';
    return;
  }
  if (!$('mins').value || !$('mins').checkValidity()) {
    $('err').textContent = 'Enter 1 to 600 whole minutes.';
    return;
  }
  $('err').textContent = '';

  const d = D();
  const f = {
    title,
    due,
    mins: Number($('mins').value),
    pri: isP() ? $('pri').value : 'normal'
  };

  if (editId) {
    Object.assign(d.tasks.find(t => t.id === editId), f);
    editId = null;
  } else {
    d.tasks.push({
      id: d.seq++,
      done: false,
      doneAt: null,
      created: Date.now(),
      remind: null,
      pinned: false,
      ...f
    });
  }

  resetEditor();
  save();
  render();
};

$('cancel').onclick = () => {
  resetEditor();
  render();
};

function edit(id) {
  resetPlan();
  const t = D().tasks.find(x => x.id === id);
  editId = id;
  $('title').value = t.title;
  $('due').value = t.due;
  $('mins').value = t.mins;
  $('mins').disabled = Boolean(t.steps);
  $('err').textContent = t.steps ? 'Remove the steps to change the total duration.' : '';
  $('pri').value = t.pri;
  render();
  $('title').focus();
}

function del(id) {
  if (!confirm('Delete this task?')) return;
  if (editId === id) resetEditor();
  const d = D();
  d.tasks = d.tasks.filter(t => t.id !== id);
  save();
  render();
}

function toggle(id) {
  const t = D().tasks.find(x => x.id === id);
  t.done = !t.done;
  if (t.steps) t.steps.forEach(step => { step.done = t.done; });
  t.doneAt = t.done ? Date.now() : null;
  t.pinned = false;
  save();
  render();
}

$('seed').onclick = () => {
  const d = D();
  const n = Date.now();

  const mk = (title, h, mins, pri, ageDays) => d.tasks.push({
    id: d.seq++,
    title,
    due: h == null ? '' : toLocalInput(n + h * HR),
    mins,
    pri: pri || 'normal',
    done: false,
    doneAt: null,
    created: n - (ageDays || 0) * DAY,
    remind: null,
    pinned: false
  });

  if (isP()) {
    mk('Submit lab report', 5, 60, 'normal');
    mk('Group meeting slides', 20, 90, 'normal');
    mk('Pay internet bill', -3, 10, 'high');
    mk('Read chapter 4', 72, 45, 'normal');
  } else {
    mk('Tidy desk', null, 10, 'normal', 1);
    mk('Write essay draft', null, 120, 'normal', 4);
    mk('Reply to emails', null, 20, 'normal', 0);
    mk('Practice guitar', null, 30, 'normal', 3);
  }

  [
    { t: 'Water the plants', a: 1, m: 10 },
    { t: 'Do laundry', a: 2, m: 40 }
  ].forEach(x => {
    const k = d.tasks.push({
      id: d.seq++,
      title: x.t,
      due: '',
      mins: x.m,
      pri: 'normal',
      done: true,
      doneAt: n - x.a * DAY * 0,
      created: n - 3 * DAY,
      remind: null,
      pinned: false
    });
    if (x.a > 1) d.tasks[k - 1].doneAt = n - DAY;
  });

  save();
  render();
};


/* ==========================================================================
   AI-style suggestions (rules-based, never auto-applied)
   ========================================================================== */
function suggestions() {
  const d = D();
  const p = d.tasks.filter(t => !t.done);
  const out = [];
  const now = Date.now();

  if (isP()) {
    // Planner: raise priority on tasks due within a day
    p.filter(t => t.due && dueMs(t) - now < DAY && t.pri !== 'high').forEach(t => out.push({
      key: 'pri-' + t.id,
      tid: t.id,
      text: `Make "${t.title}" high priority?`,
      why: `It is ${rel(dueMs(t))}.`,
      mod: { type: 'select', opts: [['normal', 'Normal'], ['high', 'High']], val: 'high' },
      apply: v => { t.pri = v; },
      label: v => `priority of "${t.title}" set to ${v}`
    }));

    // Planner: suggest a reminder for upcoming deadlines
    p.filter(t => t.due && dueMs(t) > now && t.remind == null).forEach(t => out.push({
      key: 'rem-' + t.id,
      tid: t.id,
      text: `Remind you 2 hours before "${t.title}" is due?`,
      why: 'A reminder gives you time to finish before the deadline.',
      mod: { type: 'number', val: 2, unit: 'hours before' },
      apply: v => { t.remind = +v; },
      label: v => `reminder ${v} h before "${t.title}"`
    }));
  } else {
    const av = d.avail;
    const morning = new Date().getHours() < 12;

    // Adapter: suggest a task that fits the free time
    const fit = p
      .filter(t => remainingMinutes(t) <= av && !t.pinned)
      .sort((a, b) => (morning ? -1 : 1) * (remainingMinutes(a) - remainingMinutes(b)));

    if (fit.length) {
      const t = fit[0];
      out.push({
        key: `fit-${t.id}-${av}`,
        tid: t.id,
        text: `With ${av} min free, try "${t.title}" (${remainingMinutes(t)} min).`,
        why: morning
          ? 'Longest task that fits your free time.'
          : 'Shortest task that fits your free time.',
        mod: { type: 'select', opts: fit.map(x => [x.id, `${x.title} (${remainingMinutes(x)} min)`]), val: t.id },
        apply: v => { const x = d.tasks.find(y => y.id == v); x.pinned = true; },
        label: v => `chose "${d.tasks.find(y => y.id == v).title}" to do now`
      });
    }

    // Keep the remaining work when the user chooses a short first step.
    const startMinutes = Math.min(15, av);
    p.filter(t => !t.steps && now - t.created >= 2 * DAY && t.mins > 20).forEach(t => out.push({
      key: 'split-' + t.id,
      tid: t.id,
      text: `Start "${t.title}" with a ${startMinutes}-minute step?`,
      why: 'A short first step can make it easier to start.',
      mod: { type: 'number', val: startMinutes, max: t.mins - 1, unit: 'minutes' },
      apply: v => { t.steps = firstStep(t, Number(v)); },
      label: v => `first step for "${t.title}" set to ${v} min`
    }));
  }

  return out.filter(s => !d.dismissed.includes(s.key)).slice(0, 4);
}

let cur = [];

function act(i, kind) {
  const s = cur[i];
  const d = D();

  if (kind === 'mod') {
    openMod = openMod === i ? null : i;
    renderSugs();
    return;
  }

  if (kind === 'accept' || kind === 'apply') {
    if (editId === s.tid) return alert('Save or cancel your edit first.');
    const v = kind === 'apply' ? $('modv' + i).value : s.mod.val;
    if (s.mod.type === 'number') {
      const max = s.mod.max ?? 8760;
      if (!Number.isInteger(+v) || +v < 1 || +v > max) {
        return alert('Enter a whole number from 1 to ' + max + '.');
      }
    }
    s.apply(v);
    d.log.push({
      a: kind === 'apply' ? 'modified' : 'accepted',
      t: s.label(v),
      at: Date.now()
    });
  } else {
    d.log.push({ a: 'rejected', t: s.text, at: Date.now() });
  }

  d.dismissed.push(s.key);
  openMod = null;
  save();
  render();
}


/* ==========================================================================
   Rendering
   ========================================================================== */
function taskHtml(t) {
  const ms = dueMs(t);
  const over = ms && !t.done && ms < Date.now();

  const tags =
    (t.pri === 'high' ? '<span class="tag warn">High priority</span>' : '') +
    (over ? '<span class="tag warn">Overdue</span>' : '') +
    (t.pinned ? '<span class="tag">Doing now</span>' : '') +
    (t.remind != null && !t.done ? `<span class="tag">Reminder ${t.remind} h before</span>` : '');

  return `<div class="task ${t.done?'done':''}"><input type="checkbox" ${t.done?'checked':''} onchange="toggle(${t.id})" aria-label="Mark ${esc(t.title)} complete">
  <div class="body"><div class="t">${esc(t.title)}</div><div class="meta">${tags}${t.due?'Due '+fmt(t.due)+' · ':''}${t.done ? t.mins : remainingMinutes(t)} min${t.steps && !t.done ? ' left' : ''}</div>${stepList(t)}</div>
  <div class="acts"><button onclick="edit(${t.id})">Edit</button><button class="danger" onclick="del(${t.id})">Delete</button></div></div>`;
}

function renderSugs() {
  cur = suggestions();

  if (!cur.length) {
    $('sugs').innerHTML = $('planning').hidden ? '<p class="empty">No suggestions yet.</p>' : '';
    return;
  }

  $('sugs').innerHTML = cur.map((s, i) => {
    let m = '';

    if (openMod === i) {
      m = s.mod.type === 'select'
        ? `<select id="modv${i}">${s.mod.opts.map(o => `<option value="${o[0]}" ${o[0]==s.mod.val?'selected':''}>${esc(o[1])}</option>`).join('')}</select>`
        : `<div class="row" style="align-items:center"><input id="modv${i}" type="number" min="1" value="${s.mod.val}" style="max-width:90px"><span class="meta">${s.mod.unit}</span></div>`;
      m += `<div class="buttons"><button class="primary" onclick="act(${i},'apply')">Apply my change</button></div>`;
    }

    return `<div class="sug"><p><b>${esc(s.text)}</b></p><p class="why">Why: ${esc(s.why)}</p>${m}<div class="buttons"><button class="primary" onclick="act(${i},'accept')">Accept</button><button onclick="act(${i},'mod')">Modify</button><button onclick="act(${i},'reject')">Reject</button></div></div>`;
  }).join('');
}

function renderSummary() {
  const d = D();
  const n = Date.now();
  const doneToday = d.tasks.filter(t => t.done && sameDay(t.doneAt, n));
  const p = d.tasks.filter(t => !t.done);
  const over = p.filter(t => dueMs(t) && dueMs(t) < n).length;
  const left = p.reduce((a, t) => a + remainingMinutes(t), 0);

  // Stat tiles
  let h =
    `<div class="stats"><div><b>${doneToday.length}</b><span>done today</span></div><div><b>${p.length}</b><span>pending</span></div>` +
    (isP()
      ? `<div><b style="color:${over?'var(--warn)':'inherit'}">${over}</b><span>overdue</span></div></div>`
      : `<div><b>${left}</b><span>minutes left</span></div></div>`);

  if (isP()) {
    // Planner: next deadline
    const nx = p
      .filter(t => dueMs(t) && dueMs(t) > n)
      .sort((a, b) => dueMs(a) - dueMs(b))[0];

    h += `<p class="meta">${nx ? `Next deadline: <b>${esc(nx.title)}</b>, ${rel(dueMs(nx))}.` : 'No upcoming deadlines.'}</p>`;
  } else {
    // Adapter: weekly pattern bars
    const days = [...Array(7)].map((_, i) => {
      const t = n - (6 - i) * DAY;
      return {
        l: new Date(t).toLocaleDateString([], { weekday: 'short' }).slice(0, 2),
        c: d.tasks.filter(x => x.done && sameDay(x.doneAt, t)).length
      };
    });
    const mx = Math.max(1, ...days.map(x => x.c));

    h += `<p class="meta" style="margin-bottom:0">Completed in the last 7 days</p><div class="bars" style="margin-bottom:22px">${days.map(x => `<div style="height:${x.c/mx*100}%"><small>${x.l}</small></div>`).join('')}</div>`;

    const st = p.filter(t => n - t.created >= 2 * DAY).length;
    if (st) h += `<p class="meta">${st} task${st>1?'s have':' has'} been unfinished for 2+ days.</p>`;
  }

  // Decision log
  const c = k => d.log.filter(x => x.a === k).length;

  if (d.log.length) {
    h += `<p class="meta"><b>Suggestion history</b> · ${c('accepted')} accepted, ${c('modified')} modified, ${c('rejected')} rejected.</p>`;
    h += `<ul class="log">${d.log.slice(-4).reverse().map(x => `<li>${x.a}: ${esc(x.t)}</li>`).join('')}</ul>`;
  }

  $('summary').innerHTML = h;
}

function render() {
  const d = D();
  const pl = isP();
  const pr = PROFILES[S.user];

  document.body.className = S.user;
  $('bp').setAttribute('aria-pressed', pl);
  $('ba').setAttribute('aria-pressed', !pl);

  $('profile').innerHTML = `<h2>${pr.name}</h2><p class="meta" style="margin:0">${pr.description}</p>`;

  $('dueL').textContent = pl ? 'Deadline (required)' : 'Deadline (optional)';
  $('priW').hidden = !pl;
  $('avail').hidden = pl;
  if (!pl) $('availMin').value = d.avail;

  $('sumTitle').textContent = pl ? 'Daily summary' : 'Daily summary and weekly pattern';
  $('formTitle').textContent = editId ? 'Edit task' : 'Add a task';
  $('save').textContent = editId ? 'Save changes' : 'Add task';
  $('cancel').hidden = !editId;

  // Reminder banners (planner only)
  const now = Date.now();
  const rem = pl
    ? d.tasks.filter(t => !t.done && t.remind != null && dueMs(t) && dueMs(t) - t.remind * HR <= now && dueMs(t) > now)
    : [];

  $('banner').innerHTML = rem
    .map(t => `<div class="banner">Reminder: "${esc(t.title)}" is ${rel(dueMs(t))}.</div>`)
    .join('');

  // Pending tasks: planner sorts by deadline, adapter by pinned then shortest
  let p = d.tasks.filter(t => !t.done);
  p = pl
    ? p.sort((a, b) => (dueMs(a) ?? 1e18) - (dueMs(b) ?? 1e18))
    : p.sort((a, b) => (b.pinned - a.pinned) || (a.mins - b.mins));

  $('pending').innerHTML = p.length
    ? p.map(taskHtml).join('')
    : '<p class="empty">No pending tasks.</p>';

  // Completed tasks, newest first
  const c = d.tasks.filter(t => t.done).sort((a, b) => b.doneAt - a.doneAt);

  $('completed').innerHTML = c.length
    ? c.map(taskHtml).join('')
    : '<p class="empty">Nothing completed yet.</p>';

  renderPlanChoices();
  renderSugs();
  renderSummary();
}


/* ==========================================================================
   Init
   ========================================================================== */
$('availMin').onchange = e => {
  if (!e.target.value || !e.target.checkValidity()) {
    e.target.reportValidity();
    e.target.value = D().avail;
    return;
  }
  D().avail = Number(e.target.value);
  save();
  render();
};

setInterval(() => {
  if (openMod === null && (!document.activeElement || document.activeElement.tagName === 'BODY')) render();
}, 6e4);

initPlanning();
render();
