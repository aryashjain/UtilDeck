import { ROADMAPS, COMPANY_ORDER } from './roadmaps-data.js';
import { QUESTIONS } from './roadmaps-questions.js';
import { initNav } from './nav.js';
import { initTheme } from './utils.js';

const STORAGE_KEY = 'utildeck_roadmaps_done';
const $ = id => document.getElementById(id);

initNav();
initTheme($('themeToggle'));

// Progress shape: { [trackId]: { [itemKey]: true } }, where itemKey is "phaseIndex-itemIndex"
function loadProgress() {
  try {
    return JSON.parse(localStorage.getItem(STORAGE_KEY)) || {};
  } catch {
    return {};
  }
}

let progress = loadProgress();
let currentId = ROADMAPS[0].id;
let currentCompany = COMPANY_ORDER[0];
let currentQuestionType = 'All';

function fillList(id, items) {
  $(id).replaceChildren(...items.map(text => {
    const li = document.createElement('li');
    li.textContent = text;
    return li;
  }));
}

function renderInterview(track) {
  const info = track.interview;
  $('interviewOverview').textContent = info.overview;

  fillList('googleRounds', info.google.rounds);
  fillList('googleEvaluates', info.google.evaluates);
  fillList('googlePrep', info.google.prep);

  const companies = COMPANY_ORDER.filter(name => info.companies[name]);
  if (!companies.includes(currentCompany)) currentCompany = companies[0];

  $('companyButtons').replaceChildren(...companies.map(name => {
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

  fillList('companyNotes', info.companies[currentCompany] || []);
}

function renderQuestions(track) {
  const all = QUESTIONS[track.id] || [];
  const types = ['All', ...new Set(all.map(item => item.type))];
  if (!types.includes(currentQuestionType)) currentQuestionType = 'All';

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
      renderQuestions(track);
    });
    return btn;
  }));

  const visible = all.filter(item => currentQuestionType === 'All' || item.type === currentQuestionType);
  $('questionList').replaceChildren(...visible.map(item => {
    const li = document.createElement('li');
    const tag = document.createElement('span');
    tag.className = 'rm-q-type';
    tag.textContent = item.type;
    li.append(tag, document.createTextNode(item.q));
    return li;
  }));
}

function saveProgress() {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(progress));
  } catch {
    // Storage may be full or disabled; ticks still work for this visit
  }
}

function trackDone(track) {
  return progress[track.id] || {};
}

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

function renderTabs() {
  const wrap = $('trackButtons');
  wrap.replaceChildren(...ROADMAPS.map(track => {
    const { total, finished } = countTrack(track);
    const btn = document.createElement('button');
    btn.type = 'button';
    btn.className = 'btn btn-secondary rm-tab';
    btn.dataset.id = track.id;
    btn.setAttribute('aria-pressed', String(track.id === currentId));
    if (track.id === currentId) btn.classList.add('active');
    btn.textContent = track.name;

    const badge = document.createElement('span');
    badge.className = 'rm-tab-count';
    badge.textContent = total ? `${finished}/${total}` : '';
    btn.append(' ', badge);

    btn.addEventListener('click', () => {
      currentId = track.id;
      render();
    });
    return btn;
  }));
}

function updateProgressBar(track) {
  const { total, finished } = countTrack(track);
  const pct = total ? Math.round((finished / total) * 100) : 0;
  $('progressFill').style.width = `${pct}%`;
  $('doneCount').textContent = finished;
  $('totalCount').textContent = total;
  $('donePct').textContent = pct;
}

function renderTrack() {
  const track = ROADMAPS.find(t => t.id === currentId);
  const done = trackDone(track);

  $('trackTitle').textContent = track.title;
  $('trackSummary').textContent = track.summary;
  updateProgressBar(track);
  renderInterview(track);
  renderQuestions(track);

  const phasesEl = $('phases');
  phasesEl.replaceChildren(...track.phases.map((phase, p) => {
    const section = document.createElement('section');
    section.className = 'rm-phase';

    const heading = document.createElement('h4');
    heading.className = 'rm-phase-title';
    heading.textContent = `${p + 1}. ${phase.title}`;

    const list = document.createElement('ul');
    list.className = 'rm-items';
    phase.items.forEach((text, i) => {
      const key = `${p}-${i}`;
      const li = document.createElement('li');
      const label = document.createElement('label');
      label.className = 'rm-item';

      const box = document.createElement('input');
      box.type = 'checkbox';
      box.checked = Boolean(done[key]);
      box.addEventListener('change', () => {
        progress[track.id] = progress[track.id] || {};
        if (box.checked) {
          progress[track.id][key] = true;
        } else {
          delete progress[track.id][key];
        }
        saveProgress();
        updateProgressBar(track);
        renderTabs();
        label.classList.toggle('is-done', box.checked);
      });

      const span = document.createElement('span');
      span.textContent = text;

      label.classList.toggle('is-done', box.checked);
      label.append(box, span);
      li.append(label);
      list.append(li);
    });

    section.append(heading, list);
    return section;
  }));
}

function render() {
  renderTabs();
  renderTrack();
}

$('resetTrackBtn').addEventListener('click', () => {
  const track = ROADMAPS.find(t => t.id === currentId);
  if (!window.confirm(`Reset your progress on the ${track.name} roadmap?`)) return;
  delete progress[track.id];
  saveProgress();
  render();
});

render();
