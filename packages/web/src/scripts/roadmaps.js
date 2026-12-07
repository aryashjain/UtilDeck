import { ROADMAPS, COMPANY_ORDER } from './roadmaps-data.js';
import { QUESTIONS, QUESTION_TYPES, OUTLINES } from './roadmaps-questions.js';
import { initNav } from './nav.js';
import { initTheme } from './utils.js';

const STORAGE_KEY = 'utildeck_roadmaps_done';
const QUESTION_KEY = 'utildeck_roadmaps_practised';
const $ = id => document.getElementById(id);

initNav();
initTheme($('themeToggle'));

function readJson(key) {
  try {
    return JSON.parse(localStorage.getItem(key)) || {};
  } catch {
    return {};
  }
}

function writeJson(key, value) {
  try {
    localStorage.setItem(key, JSON.stringify(value));
  } catch {
    // Storage may be full or disabled; ticks still work for this visit
  }
}

// Progress shapes: topics { [trackId]: { "p-i": true } }, practised { "trackId-n": true }
let progress = readJson(STORAGE_KEY);
let practised = readJson(QUESTION_KEY);

let currentId = ROADMAPS[0].id;
let currentCompany = COMPANY_ORDER[0];
let currentQuestionType = 'All';
let shuffleIndex = null;
// Remember which phases are open so re-rendering does not collapse them
const openPhases = new Set();
const openOutlines = new Set();

const currentTrack = () => ROADMAPS.find(t => t.id === currentId);
const trackDone = track => progress[track.id] || {};

function countTrack(track) {
  const done = trackDone(track);
  let total = 0;
  let finished = 0;
  track.phases.forEach((phase, p) => {
    phase.items.forEach((_, i) => {
      total++;
      if (done[`${p}-${i}`]) finished++;
    });
  });
  return { total, finished };
}

function countPhase(track, p) {
  const done = trackDone(track);
  const items = track.phases[p].items;
  const finished = items.filter((_, i) => done[`${p}-${i}`]).length;
  return { total: items.length, finished };
}

function setTopic(track, key, checked) {
  progress[track.id] = progress[track.id] || {};
  if (checked) {
    progress[track.id][key] = true;
  } else {
    delete progress[track.id][key];
  }
  writeJson(STORAGE_KEY, progress);
}

// First unticked topic, in learning order
function nextTopic(track) {
  const done = trackDone(track);
  for (let p = 0; p < track.phases.length; p++) {
    for (let i = 0; i < track.phases[p].items.length; i++) {
      if (!done[`${p}-${i}`]) return { p, i, text: track.phases[p].items[i], phase: track.phases[p].title };
    }
  }
  return null;
}

function renderTabs() {
  $('trackButtons').replaceChildren(...ROADMAPS.map(track => {
    const { total, finished } = countTrack(track);
    const btn = document.createElement('button');
    btn.type = 'button';
    btn.className = 'btn btn-secondary rm-tab';
    btn.setAttribute('aria-pressed', String(track.id === currentId));
    if (track.id === currentId) btn.classList.add('active');
    btn.textContent = track.name;

    const badge = document.createElement('span');
    badge.className = 'rm-tab-count';
    badge.textContent = total && finished ? `${finished}/${total}` : '';
    btn.append(' ', badge);

    btn.addEventListener('click', () => {
      currentId = track.id;
      render();
    });
    return btn;
  }));
}

function renderHeader(track) {
  const { total, finished } = countTrack(track);
  const pct = total ? Math.round((finished / total) * 100) : 0;
  $('trackTitle').textContent = track.title;
  $('trackSummary').textContent = track.summary;
  $('progressFill').style.width = `${pct}%`;
  $('doneCount').textContent = finished;
  $('totalCount').textContent = total;
  $('donePct').textContent = pct;

  const next = nextTopic(track);
  const nextBox = $('nextUp');
  const celebrate = $('celebrate');
  if (next) {
    nextBox.hidden = false;
    celebrate.hidden = true;
    $('nextLabel').textContent = finished === 0 ? 'Start here' : 'Next up';
    $('nextText').textContent = next.text;
    $('nextWhere').textContent = `In: ${next.phase}`;
    $('nextDoneBtn').onclick = () => {
      setTopic(track, `${next.p}-${next.i}`, true);
      render();
    };
  } else {
    nextBox.hidden = true;
    celebrate.hidden = false;
  }
}

function phaseStatus(finished, total) {
  if (finished === 0) return { label: 'Not started', cls: 'todo' };
  if (finished === total) return { label: 'Done', cls: 'done' };
  return { label: 'In progress', cls: 'doing' };
}

function renderPhases(track) {
  const done = trackDone(track);
  // On a first visit to this roadmap, open its first phase so the page is not empty
  const seen = [...openPhases].some(key => key.startsWith(`${track.id}-`));
  if (!seen && !Object.keys(done).length) openPhases.add(`${track.id}-0`);

  $('phases').replaceChildren(...track.phases.map((phase, p) => {
    const key = `${track.id}-${p}`;
    const { total, finished } = countPhase(track, p);
    const status = phaseStatus(finished, total);

    const details = document.createElement('details');
    details.className = 'rm-phase';
    details.open = openPhases.has(key);
    details.addEventListener('toggle', () => {
      if (details.open) openPhases.add(key);
      else openPhases.delete(key);
    });

    const summary = document.createElement('summary');
    const title = document.createElement('span');
    title.className = 'rm-phase-title';
    title.textContent = `${p + 1}. ${phase.title}`;
    const pill = document.createElement('span');
    pill.className = `rm-status rm-status-${status.cls}`;
    pill.textContent = `${status.label} · ${finished}/${total}`;
    summary.append(title, pill);

    const list = document.createElement('ul');
    list.className = 'rm-items';
    phase.items.forEach((text, i) => {
      const itemKey = `${p}-${i}`;
      const li = document.createElement('li');
      const label = document.createElement('label');
      label.className = 'rm-item';
      label.classList.toggle('is-done', Boolean(done[itemKey]));

      const box = document.createElement('input');
      box.type = 'checkbox';
      box.checked = Boolean(done[itemKey]);
      box.addEventListener('change', () => {
        setTopic(track, itemKey, box.checked);
        render();
      });

      const span = document.createElement('span');
      span.textContent = text;
      label.append(box, span);
      li.append(label);
      list.append(li);
    });

    details.append(summary, list);
    return details;
  }));
}

// Google's loop is a full object (rounds, evaluates, prep). Other companies are a list of notes.
// Both show in the same panel, selected from the same company buttons.
function companyEntries(info) {
  const entries = { Google: info.google, ...info.companies };
  return COMPANY_ORDER.filter(name => entries[name]).map(name => ({ name, entry: entries[name] }));
}

function loopSection(title, items, ordered) {
  const wrap = document.createElement('div');
  wrap.className = 'rm-loop-section';
  const h = document.createElement('h6');
  h.textContent = title;
  const list = document.createElement(ordered ? 'ol' : 'ul');
  list.className = ordered ? 'rm-steps' : 'rm-bullets';
  items.forEach((text, i) => {
    const li = document.createElement('li');
    if (ordered) {
      const n = document.createElement('span');
      n.className = 'rm-step-num';
      n.textContent = i + 1;
      const body = document.createElement('span');
      body.textContent = text;
      li.append(n, body);
    } else {
      li.textContent = text;
    }
    list.append(li);
  });
  wrap.append(h, list);
  return wrap;
}

function renderInterview(track) {
  const info = track.interview;
  $('interviewOverview').textContent = info.overview;

  const companies = companyEntries(info);
  if (!companies.some(c => c.name === currentCompany)) currentCompany = companies[0].name;

  $('companyButtons').replaceChildren(...companies.map(({ name }) => {
    const btn = document.createElement('button');
    btn.type = 'button';
    btn.className = 'btn btn-secondary rm-tab';
    btn.textContent = name;
    const pressed = name === currentCompany;
    btn.setAttribute('aria-pressed', String(pressed));
    if (pressed) btn.classList.add('active');
    btn.addEventListener('click', () => {
      currentCompany = name;
      renderInterview(track);
    });
    return btn;
  }));

  const selected = companies.find(c => c.name === currentCompany).entry;
  const panel = $('loopPanel');
  const heading = document.createElement('h5');
  heading.className = 'rm-loop-title';
  heading.textContent = `${currentCompany} interview loop`;

  if (Array.isArray(selected)) {
    panel.replaceChildren(heading, loopSection('What to expect', selected, false));
  } else {
    panel.replaceChildren(
      heading,
      loopSection('Rounds, in order', selected.rounds, true),
      loopSection('What they evaluate', selected.evaluates, false),
      loopSection('How to prepare', selected.prep, false),
    );
  }
}

function questionId(track, index) {
  return `${track.id}-${index}`;
}

function renderQuestions(track) {
  const all = (QUESTIONS[track.id] || []).map((item, index) => ({ ...item, index }));
  const types = ['All', ...QUESTION_TYPES.filter(t => all.some(item => item.type === t))];
  if (!types.includes(currentQuestionType)) currentQuestionType = 'All';

  const doneCount = all.filter(item => practised[questionId(track, item.index)]).length;
  $('practisedCount').textContent = doneCount;
  $('questionTotal').textContent = all.length;

  $('questionFilters').replaceChildren(...types.map(type => {
    const btn = document.createElement('button');
    btn.type = 'button';
    btn.className = 'btn btn-secondary rm-tab';
    btn.textContent = type;
    const pressed = type === currentQuestionType;
    btn.setAttribute('aria-pressed', String(pressed));
    if (pressed) btn.classList.add('active');
    btn.addEventListener('click', () => {
      currentQuestionType = type;
      shuffleIndex = null;
      renderQuestions(track);
    });
    return btn;
  }));

  const visible = all.filter(item => currentQuestionType === 'All' || item.type === currentQuestionType);
  const shuffled = visible.find(item => item.index === shuffleIndex);

  $('questionList').replaceChildren(...visible.map(item => {
    const id = questionId(track, item.index);
    const li = document.createElement('li');
    li.className = 'rm-question';
    li.id = `q-${item.index}`;
    if (shuffled && shuffled.index === item.index) li.classList.add('is-highlight');
    if (practised[id]) li.classList.add('is-done');

    const top = document.createElement('div');
    top.className = 'rm-q-top';
    const tag = document.createElement('span');
    tag.className = 'rm-q-type';
    tag.textContent = item.type;
    const text = document.createElement('p');
    text.className = 'rm-q-text';
    text.textContent = item.q;
    top.append(tag, text);

    const actions = document.createElement('div');
    actions.className = 'rm-q-actions';

    const outlineBtn = document.createElement('button');
    outlineBtn.type = 'button';
    outlineBtn.className = 'btn btn-secondary rm-q-btn';
    const isOpen = openOutlines.has(id);
    outlineBtn.textContent = isOpen ? 'Hide outline' : 'Show answer outline';
    outlineBtn.setAttribute('aria-expanded', String(isOpen));
    outlineBtn.addEventListener('click', () => {
      if (openOutlines.has(id)) openOutlines.delete(id);
      else openOutlines.add(id);
      renderQuestions(track);
    });

    const check = document.createElement('label');
    check.className = 'rm-practised';
    const box = document.createElement('input');
    box.type = 'checkbox';
    box.checked = Boolean(practised[id]);
    box.addEventListener('change', () => {
      if (box.checked) practised[id] = true;
      else delete practised[id];
      writeJson(QUESTION_KEY, practised);
      renderQuestions(track);
    });
    check.append(box, document.createTextNode(' I practised this'));

    actions.append(outlineBtn, check);
    li.append(top, actions);

    if (isOpen) {
      const outline = document.createElement('ol');
      outline.className = 'rm-outline';
      (OUTLINES[item.type] || []).forEach(step => {
        const s = document.createElement('li');
        s.textContent = step;
        outline.append(s);
      });
      li.append(outline);
    }
    return li;
  }));

  $('shuffleBtn').onclick = () => {
    const pool = visible.filter(item => !practised[questionId(track, item.index)]);
    const source = pool.length ? pool : visible;
    if (!source.length) return;
    const pick = source[Math.floor(Math.random() * source.length)];
    shuffleIndex = pick.index;
    openOutlines.delete(questionId(track, pick.index));
    renderQuestions(track);
    $(`q-${pick.index}`)?.scrollIntoView({ behavior: 'smooth', block: 'center' });
  };
}

function render() {
  const track = currentTrack();
  renderTabs();
  renderHeader(track);
  renderPhases(track);
  renderInterview(track);
  renderQuestions(track);
}

$('resetTrackBtn').addEventListener('click', () => {
  const track = currentTrack();
  if (!window.confirm(`Reset your progress on the ${track.name} roadmap, including practised questions?`)) return;
  delete progress[track.id];
  for (const key of Object.keys(practised)) {
    if (key.startsWith(`${track.id}-`)) delete practised[key];
  }
  writeJson(STORAGE_KEY, progress);
  writeJson(QUESTION_KEY, practised);
  openPhases.clear();
  render();
});

render();
