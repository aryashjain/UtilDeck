import { TOPICS, METHOD_STEPS, QUESTIONS, LATENCY, POWERS, FLASHCARDS, SOURCE } from './system-design-data.js';
import { initNav } from './nav.js';
import { initTheme } from './utils.js';

const STORAGE_KEY = 'utildeck_sd_progress';
const $ = id => document.getElementById(id);

initNav();
initTheme($('themeToggle'));

function loadProgress() {
  try {
    const saved = JSON.parse(localStorage.getItem(STORAGE_KEY));
    return { studied: {}, practised: {}, got: {}, ...saved };
  } catch {
    return { studied: {}, practised: {}, got: {} };
  }
}

const progress = loadProgress();

function saveProgress() {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(progress));
  } catch {
    // Storage may be full or disabled; ticks still work for this visit
  }
}

const el = (tag, className, text) => {
  const node = document.createElement(tag);
  if (className) node.className = className;
  if (text !== undefined) node.textContent = text;
  return node;
};

function linkTo(href, text) {
  const a = el('a', null, text);
  a.href = href;
  a.target = '_blank';
  a.rel = 'noopener';
  return a;
}

function checkbox(checked, onChange, labelText) {
  const label = el('label', 'sd-check');
  const box = document.createElement('input');
  box.type = 'checkbox';
  box.checked = checked;
  box.addEventListener('change', () => onChange(box.checked));
  label.append(box, document.createTextNode(` ${labelText}`));
  return label;
}

function updateProgressBar() {
  const studied = TOPICS.filter(t => progress.studied[t.id]).length;
  const practised = QUESTIONS.filter(q => progress.practised[q.id]).length;
  const total = TOPICS.length + QUESTIONS.length;
  const done = studied + practised;
  $('progressFill').style.width = `${total ? Math.round((done / total) * 100) : 0}%`;
  $('studiedCount').textContent = studied;
  $('topicTotal').textContent = TOPICS.length;
  $('practisedCount').textContent = practised;
  $('questionTotal').textContent = QUESTIONS.length;
}

// ---------- Learn ----------
function renderTopics() {
  $('topicList').replaceChildren(...TOPICS.map(topic => {
    const card = el('details', 'sd-topic');
    if (progress.studied[topic.id]) card.classList.add('is-done');
    const summary = el('summary');
    summary.append(el('span', 'sd-topic-name', topic.name));
    summary.append(el('span', `sd-pill ${progress.studied[topic.id] ? 'sd-pill-done' : ''}`, progress.studied[topic.id] ? 'Studied' : 'Not yet'));
    card.append(summary);

    const body = el('div', 'sd-topic-body');
    body.append(el('p', null, topic.summary));
    body.append(el('h5', 'sd-mini', 'Trade-offs to name'));
    const list = el('ul', 'sd-bullets');
    topic.tradeoffs.forEach(t => list.append(el('li', null, t)));
    body.append(list);

    const footer = el('div', 'sd-topic-foot');
    footer.append(
      checkbox(Boolean(progress.studied[topic.id]), checked => {
        if (checked) progress.studied[topic.id] = true;
        else delete progress.studied[topic.id];
        saveProgress();
        renderTopics();
        updateProgressBar();
      }, 'I can explain this without notes'),
      linkTo(topic.source, 'Read the source section'),
    );
    body.append(footer);
    card.append(body);
    return card;
  }));
}

// ---------- Approach and timer ----------
const TOTAL_MINUTES = METHOD_STEPS.reduce((sum, s) => sum + s.minutes, 0);

function renderSteps() {
  let start = 0;
  $('stepList').replaceChildren(...METHOD_STEPS.map((step, i) => {
    const li = el('li', 'sd-step');
    const head = el('div', 'sd-step-head');
    head.append(
      el('span', 'sd-step-num', String(i + 1)),
      el('strong', null, step.title),
      el('span', 'sd-step-time', `${start}–${start + step.minutes} min`),
    );
    start += step.minutes;
    const list = el('ul', 'sd-bullets');
    step.prompts.forEach(p => list.append(el('li', null, p)));
    li.append(head, list);
    return li;
  }));
}

// Timer: 45 minutes, with the current step suggested from elapsed time.
const TIMER_SECONDS = 45 * 60;
let remaining = TIMER_SECONDS;
let timerId = null;

function formatTime(seconds) {
  const m = Math.floor(seconds / 60);
  const s = seconds % 60;
  return `${String(m).padStart(2, '0')}:${String(s).padStart(2, '0')}`;
}

function stepForElapsed(elapsedMinutes) {
  let start = 0;
  for (let i = 0; i < METHOD_STEPS.length; i++) {
    start += METHOD_STEPS[i].minutes;
    if (elapsedMinutes < start) return { index: i, title: METHOD_STEPS[i].title };
  }
  return null;
}

function renderTimer() {
  const elapsed = TIMER_SECONDS - remaining;
  $('timerDisplay').textContent = formatTime(remaining);
  $('timerBox').classList.toggle('is-low', remaining <= 5 * 60 && remaining > 0);
  $('timerBox').classList.toggle('is-over', remaining === 0);

  let label = 'Interview timer';
  if (remaining === 0) label = 'Time is up. Review your answer against the rubric.';
  else if (elapsed > 0) {
    const step = stepForElapsed(elapsed / 60);
    label = step ? `Step ${step.index + 1} · ${step.title}` : 'Wrap up with trade-offs';
  }
  $('timerLabel').textContent = label;
  $('timerStart').disabled = timerId !== null || remaining === 0;
  $('timerStart').textContent = remaining === TIMER_SECONDS ? 'Start 45 min' : 'Resume';
  $('timerPause').disabled = timerId === null;
}

function tick() {
  remaining = Math.max(0, remaining - 1);
  if (remaining === 0) stopTimer();
  renderTimer();
}

function stopTimer() {
  if (timerId !== null) clearInterval(timerId);
  timerId = null;
}

$('timerStart').addEventListener('click', () => {
  if (timerId !== null || remaining === 0) return;
  timerId = setInterval(tick, 1000);
  renderTimer();
});

$('timerPause').addEventListener('click', () => {
  stopTimer();
  renderTimer();
});

$('timerReset').addEventListener('click', () => {
  stopTimer();
  remaining = TIMER_SECONDS;
  renderTimer();
});

// ---------- Practice ----------
let currentQuestion = QUESTIONS[0].id;

function renderQuestionPicker() {
  $('questionPicker').replaceChildren(...QUESTIONS.map((q, i) => {
    const btn = el('button', 'btn btn-secondary sd-tab-small', `${i + 1}. ${q.title.replace(/^Design /, '')}`);
    btn.type = 'button';
    const pressed = q.id === currentQuestion;
    btn.setAttribute('aria-pressed', String(pressed));
    if (pressed) btn.classList.add('active');
    if (progress.practised[q.id]) btn.classList.add('is-done');
    btn.addEventListener('click', () => {
      currentQuestion = q.id;
      renderQuestionPicker();
      renderQuestion();
    });
    return btn;
  }));
}

function renderQuestion() {
  const q = QUESTIONS.find(item => item.id === currentQuestion);
  const card = $('questionCard');

  const head = el('div', 'sd-q-head');
  head.append(el('h3', null, q.title));
  head.append(checkbox(Boolean(progress.practised[q.id]), checked => {
    if (checked) progress.practised[q.id] = true;
    else delete progress.practised[q.id];
    saveProgress();
    updateProgressBar();
    renderQuestionPicker();
  }, 'I practised this'));

  const prompt = el('p', 'sd-q-prompt', q.prompt);

  const clarify = el('section', 'sd-block');
  clarify.append(el('h4', null, '1. Clarify before you design'));
  const clarifyList = el('ul', 'sd-bullets');
  q.clarify.forEach(text => clarifyList.append(el('li', null, text)));
  clarify.append(clarifyList);

  const reveal = el('button', 'btn btn-primary sd-reveal', 'Show model answer');
  reveal.type = 'button';
  const answer = el('div', 'sd-answer');
  answer.hidden = true;
  answer.append(
    el('h4', null, 'Estimate'),
    el('p', null, q.estimate),
    el('h4', null, 'Core components'),
    (() => {
      const ul = el('ul', 'sd-bullets');
      q.components.forEach(c => ul.append(el('li', null, c)));
      return ul;
    })(),
    el('h4', null, 'Bottleneck to discuss'),
    el('p', null, q.bottleneck),
    el('p', 'sd-source', ''),
  );
  answer.querySelector('.sd-source').append('Full solution: ', linkTo(q.source, 'source README'), ` (${SOURCE.license}, ${SOURCE.name})`);
  reveal.addEventListener('click', () => {
    answer.hidden = !answer.hidden;
    reveal.textContent = answer.hidden ? 'Show model answer' : 'Hide model answer';
  });

  const rubric = el('section', 'sd-block');
  rubric.append(el('h4', null, 'Self-check rubric'), el('p', 'sd-hint', 'Tick what you covered in your answer.'));
  q.rubric.forEach(item => rubric.append(checkbox(false, () => {}, item)));

  card.replaceChildren(head, prompt, clarify, reveal, answer, rubric);
}

// ---------- Numbers ----------
function renderTables() {
  $('latencyRows').replaceChildren(...LATENCY.map(([op, time]) => {
    const tr = el('tr');
    tr.append(el('td', null, op), el('td', null, time));
    return tr;
  }));
  $('powerRows').replaceChildren(...POWERS.map(row => {
    const tr = el('tr');
    row.forEach(cell => tr.append(el('td', null, cell)));
    return tr;
  }));
}

function humanBytes(kb) {
  const units = [['TB', 1e9], ['GB', 1e6], ['MB', 1e3], ['KB', 1]];
  for (const [unit, size] of units) {
    if (kb >= size) return `${(kb / size).toFixed(kb / size >= 100 ? 0 : 1)} ${unit}`;
  }
  return `${kb.toFixed(1)} KB`;
}

function renderCalc() {
  const qps = Number($('calcQps').value) || 0;
  const size = Number($('calcSize').value) || 0;
  const write = Number($('calcWrite').value) || 0;
  const years = Number($('calcYears').value) || 0;
  const secondsPerDay = 86400;

  const perDay = qps * secondsPerDay;
  const perMonth = perDay * 30;
  const bandwidthDayKb = qps * size * secondsPerDay;
  const storageKb = qps * write * secondsPerDay * 365 * years;

  const rows = [
    ['Requests per day', Math.round(perDay).toLocaleString()],
    ['Requests per month (30 days)', Math.round(perMonth).toLocaleString()],
    ['Outbound data per day', humanBytes(bandwidthDayKb)],
    [`New data stored over ${years} year${years === 1 ? '' : 's'}`, humanBytes(storageKb)],
  ];
  $('calcResults').replaceChildren(...rows.flatMap(([term, value]) => [el('dt', null, term), el('dd', null, value)]));
}

['calcQps', 'calcSize', 'calcWrite', 'calcYears'].forEach(id => $(id).addEventListener('input', renderCalc));

// ---------- Flashcards ----------
let order = FLASHCARDS.map((_, i) => i);
let position = 0;
let flipped = false;

function renderCard() {
  const index = order[position];
  const card = FLASHCARDS[index];
  flipped = false;
  $('card').setAttribute('aria-pressed', 'false');
  $('cardText').textContent = card.q;
  $('card').classList.remove('is-flipped');
  $('cardCount').textContent = `${position + 1} of ${FLASHCARDS.length}`;
  $('cardGot').textContent = progress.got[index] ? 'Marked as known' : 'I knew this';
  $('cardGot').disabled = Boolean(progress.got[index]);
  const known = Object.keys(progress.got).length;
  $('cardScore').textContent = `Known: ${known} of ${FLASHCARDS.length}`;
}

$('card').addEventListener('click', () => {
  flipped = !flipped;
  const index = order[position];
  $('cardText').textContent = flipped ? FLASHCARDS[index].a : FLASHCARDS[index].q;
  $('card').classList.toggle('is-flipped', flipped);
  $('card').setAttribute('aria-pressed', String(flipped));
});

$('cardNext').addEventListener('click', () => {
  position = (position + 1) % order.length;
  renderCard();
});

$('cardPrev').addEventListener('click', () => {
  position = (position - 1 + order.length) % order.length;
  renderCard();
});

$('cardShuffle').addEventListener('click', () => {
  order = [...order].sort(() => Math.random() - 0.5);
  position = 0;
  renderCard();
});

$('cardGot').addEventListener('click', () => {
  progress.got[order[position]] = true;
  saveProgress();
  renderCard();
});

// ---------- Tabs ----------
document.querySelectorAll('.sd-tab[data-tab]').forEach(tab => {
  tab.addEventListener('click', () => {
    const name = tab.dataset.tab;
    document.querySelectorAll('.sd-tab[data-tab]').forEach(t => {
      const active = t === tab;
      t.classList.toggle('active', active);
      t.setAttribute('aria-selected', String(active));
    });
    document.querySelectorAll('.sd-panel').forEach(panel => {
      panel.hidden = panel.id !== `panel-${name}`;
    });
  });
});

// ---------- Init ----------
renderTopics();
renderSteps();
renderQuestionPicker();
renderQuestion();
renderTables();
renderCalc();
renderCard();
renderTimer();
updateProgressBar();
