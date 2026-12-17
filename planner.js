let activeRequest = null;
let draft = null;
let geminiConfigured = false;

function remainingMinutes(task) {
  if (!task.steps) return task.mins;
  return task.steps.reduce((sum, step) => sum + (step.done ? 0 : step.minutes), 0);
}

function firstStep(task, minutes) {
  let start = 'Start ';
  let finish = 'Finish ';
  if (/\b(essay|slides|paper|presentation|report|draft)\b/i.test(task.title)) {
    start = 'Outline key points for ';
    finish = 'Complete and review ';
  } else if (/\b(study|review|read|chapter)\b/i.test(task.title)) {
    start = 'Preview the main topics for ';
    finish = 'Work through and summarize ';
  }
  return [
    { title: (start + task.title).slice(0, 80), minutes },
    { title: (finish + task.title).slice(0, 80), minutes: task.mins - minutes }
  ];
}

function localPlan(task) {
  const urgent = task.pri === 'high' || (task.due && dueMs(task) - Date.now() < DAY);
  const plannerLimit = urgent ? 25 : 15;
  const limit = isP() ? plannerLimit : D().avail;
  const minutes = Math.min(limit, Math.ceil(task.mins / 2));
  return {
    why: isP() ? 'The first session leaves time to finish the remaining work.'
      : 'The first session fits your available time.',
    steps: firstStep(task, minutes)
  };
}

function resetPlan() {
  activeRequest?.abort();
  activeRequest = null;
  draft = null;
  $('planStatus').textContent = '';
  $('proposal').replaceChildren();
  $('generatePlan').disabled = false;
}

async function initPlanning() {
  $('planTask').onchange = resetPlan;
  $('generatePlan').onclick = generatePlan;
  geminiConfigured = false;
  try {
    if (location.protocol === 'file:') throw Error();
    const response = await fetch('/api/status', { signal: AbortSignal.timeout(3000) });
    const status = await response.json();
    geminiConfigured = response.ok && status.configured === true;
    $('planInfo').textContent = geminiConfigured
      ? 'Suggest steps sends this task’s details, profile and time budget to Gemini.'
      : 'Local rules active. Add a Gemini key to .env and refresh to enable AI planning.';
  } catch {
    $('planInfo').textContent = 'Local rules active. Start the app server for Gemini planning.';
  }
}

function renderPlanChoices() {
  const select = $('planTask');
  const previous = select.value;
  const tasks = D().tasks.filter(t => !t.done && !t.steps && t.mins >= 2 && t.mins <= 600);
  $('planning').hidden = tasks.length === 0;
  select.replaceChildren(...tasks.map(t => new Option(t.title + ' · ' + t.mins + ' min', t.id)));
  if (tasks.some(t => String(t.id) === previous)) select.value = previous;
}

async function generatePlan() {
  const task = D().tasks.find(t => t.id === Number($('planTask').value));
  if (!task || task.done || task.steps) return;
  resetPlan();
  if (task.id === editId) {
    $('planStatus').textContent = 'Save or cancel your edit before planning this task.';
    return;
  }
  if (!geminiConfigured) {
    draft = { task, source: 'Local rules', ...localPlan(task) };
    renderDraft(false);
    return;
  }

  const controller = new AbortController();
  activeRequest = controller;
  $('generatePlan').disabled = true;
  $('planStatus').textContent = 'Preparing steps…';
  let plan;
  let source = 'Gemini';
  let message = '';
  try {
    const response = await fetch('/api/plan', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      signal: AbortSignal.any([controller.signal, AbortSignal.timeout(10000)]),
      body: JSON.stringify({
        title: task.title, minutes: task.mins, profile: S.user,
        deadline: task.due ? new Date(task.due).toISOString() : null,
        priority: task.pri, available: isP() ? null : D().avail
      })
    });
    const data = await response.json();
    if (!response.ok || !Array.isArray(data.steps)) {
      message = data.error || 'Planning service unavailable.';
      throw Error();
    }
    plan = data;
  } catch {
    if (controller.signal.aborted) return;
    message ||= 'Gemini unavailable.';
    plan = localPlan(task);
    source = 'Local rules';
  }
  // A profile switch, edit or task update makes earlier results obsolete.
  if (activeRequest !== controller) return;
  activeRequest = null;
  $('generatePlan').disabled = false;
  $('planStatus').textContent = message;
  draft = { task, source, why: plan.why, steps: plan.steps };
  renderDraft(false);
}

function renderDraft(editing) {
  const { task, source, steps, why } = draft;
  const items = steps.map((step, i) => editing
    ? `<div class="step-edit">
         <label>Step ${i + 1}<input id="stepTitle${i}" maxlength="80" value="${esc(step.title)}"></label>
         <label>Minutes<input id="stepTime${i}" type="number" min="1" max="${task.mins}" value="${step.minutes}"></label>
       </div>`
    : `<li>${esc(step.title)} · ${step.minutes} min</li>`).join('');
  $('proposal').innerHTML = `<div class="sug">
    <p class="meta">${esc(source)} · ${task.mins} min total</p>
    <p><b>${esc(task.title)}</b></p>
    ${editing ? items : '<ol>' + items + '</ol>'}
    <p class="why">${esc(why)}</p>
    <p class="meta" id="planError" role="alert"></p>
    <div class="buttons">
      <button class="primary" onclick="decidePlan('${editing ? 'modified' : 'accepted'}')">${editing ? 'Apply changes' : 'Accept'}</button>
      <button onclick="renderDraft(${!editing})">${editing ? 'Cancel edit' : 'Modify'}</button>
      <button onclick="decidePlan('rejected')">Reject</button>
    </div>
  </div>`;
}

function decidePlan(action) {
  if (!draft) return;
  const { task, source, steps } = draft;
  if (action !== 'rejected') {
    const chosen = action === 'modified' ? steps.map((_, i) => ({
      title: $('stepTitle' + i).value.trim(), minutes: Number($('stepTime' + i).value)
    })) : steps;
    if (chosen.some(s => !s.title || s.title.length > 80 || !Number.isInteger(s.minutes) || s.minutes < 1)
        || chosen.reduce((sum, s) => sum + s.minutes, 0) !== task.mins) {
      $('planError').textContent = 'Name each step and enter whole minutes totaling ' + task.mins + '.';
      return;
    }
    task.steps = chosen.map(s => ({ title: s.title, minutes: s.minutes, done: false }));
  }
  D().log.push({ a: action, t: source + ' · Steps for ' + task.title, at: Date.now() });
  save();
  render();
}

function stepList(task) {
  if (!task.steps || task.done) return '';
  const items = task.steps.map((step, index) => `<label class="step">
    <input type="checkbox" ${step.done ? 'checked' : ''} onchange="toggleStep(${task.id}, ${index})">
    <span>${esc(step.title)} · ${step.minutes} min</span>
  </label>`).join('');
  return items + `<button class="meta" onclick="removePlan(${task.id})">Remove steps</button>`;
}

function toggleStep(id, index) {
  const task = D().tasks.find(t => t.id === id);
  const step = task.steps[index];
  step.done = !step.done;
  if (task.steps.every(s => s.done)) {
    toggle(id);
    return;
  }
  save();
  render();
}

function removePlan(id) {
  if (!confirm('Remove this checklist and its progress? The original task will stay.')) return;
  const task = D().tasks.find(t => t.id === id);
  delete task.steps;
  if (editId === id) $('mins').disabled = false;
  save();
  render();
}
