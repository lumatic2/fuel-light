// The widget on the page: its own pages with sample numbers. This does for them what the
// app does, and lets a day go by: the numbers rise in the evening and start again in the morning.
const byId = (id) => document.getElementById(id);
const story = document.querySelector('.story');
const pinned = document.querySelector('.pinned');
const widget = byId('widget');
const settingsWindow = byId('settings');
const settingsPage = settingsWindow.querySelector('iframe');
// On a phone the widget stands above the text, not beside it.
const isNarrow = () => matchMedia('(max-width: 919px)').matches;
const clamp = (value, low, high) => Math.min(Math.max(value, low), high);

// ---- the hour: a day takes 40 seconds

const [dusk, evening, night, morning, dawn, today] = [3, 14, 4, 8, 3, 8];
const wholeDay = dusk + evening + night + morning + dawn + today;
let seconds = 0;

// How much of the evening, of the morning and of the day after them is over, from 0 to 1.
function storyNow() {
  const at = seconds % wholeDay;
  const part = (start, length) => clamp((at - start) / length, 0, 1);
  return {
    evening: part(dusk, evening),
    morning: part(dusk + evening + night, morning),
    today: part(wholeDay - today, today)
  };
}

const [minute, hour, day] = [60, 3600, 86400];
function limitsAt({ evening, morning, today }) {
  const [gone, slept] = [evening * 250 * minute, morning * 410 * minute];
  const limit = (usedPercent, resetAfterSeconds) => ({ usedPercent: Math.round(usedPercent), resetAfterSeconds: Math.round(resetAfterSeconds / minute) * minute + 1 });
  // In the morning the 5 hours have begun again.
  const isNew = morning >= .5;
  return {
    claude: {
      isConfigured: true,
      accountLabel: 'you@example.com · Max',
      primary: isNew ? limit(2 + today * 10, 4.8 * hour) : limit(12 + evening * 84, 4.75 * hour - gone),
      secondary: limit(38 + evening * 4, 3.6 * day - gone - slept),
      scoped: [{ label: 'Fable', ...limit(5 + evening * 3, 3.6 * day - gone - slept) }]
    },
    codex: {
      isConfigured: true,
      accountEmail: 'you@example.com',
      plan: 'Pro 100',
      primary: isNew ? limit(today * 8, 4.95 * hour) : limit(8 + evening * 49, 4.9 * hour - gone),
      secondary: limit(24 + evening * 5, 4.65 * day - gone - slept)
    },
    gemini: { isConfigured: true, quotas: [{ label: 'PRO', usedPercent: 12, resetAt: null }, { label: 'FLASH', usedPercent: 3, resetAt: null }] }
  };
}

// For those who switch the strip on.
const user = (who, cores, mb) => ({ who, what: who, cores, mb });
const pc = {
  cpu: { pct: 83, cores: 16, top: [user('rustc', 9.8, 2900), user('chrome', 1.1, 5120), user('node', .8, 2350), user('Windows', .6, 3480), user('blender', .4, 4200)] },
  ram: { used_mb: 21400, total_mb: 32540, top: [user('chrome', 1.1, 5120), user('blender', .4, 4200), user('Windows', .6, 3480), user('rustc', 9.8, 2900), user('node', .8, 2350)] },
  gpu: { temp: 61, pct: 46, top: [{ who: 'blender', what: 'blender', pct: 38 }, { who: 'chrome', what: 'chrome', pct: 6 }, { who: 'Windows', what: 'dwm', pct: 2 }] },
  waiting: null
};

let chosen = {
  language: document.documentElement.lang,
  consentAccepted: true,
  showClaude: true,
  showCodex: true,
  showGemini: false,
  showPc: false,
  pcUsers: 1,
  hidden: [],
  displayMode: 'used',
  uiScale: 1,
  claudeSource: 'auto',
  checkUpdates: true,
  alwaysOnTop: true,
  openOnStartup: true
};
let now = storyNow();

const listeners = {};
const tell = (event, payload) => listeners[event]?.forEach((run) => run({ payload }));
const last = {};
function tellIfNew(event, payload) {
  const text = JSON.stringify(payload);
  if (last[event] !== text) tell(event, payload);
  last[event] = text;
}

function follow() {
  now = storyNow();
  const limits = limitsAt(now);
  tellIfNew('widget-state', limits);
  scene.show({ time: now.evening + now.morning + now.today, bars: [limits.claude.primary, limits.claude.secondary].map((limit) => limit.usedPercent / 100) });
  const time = new Date(2026, 0, 1, 19, 10 + Math.round((now.evening * 250 + now.morning * 410 + now.today * 780) / 10) * 10);
  byId('clock').textContent = time.toLocaleTimeString(document.documentElement.lang, { hour: 'numeric', minute: '2-digit' });
}

if (!matchMedia('(prefers-reduced-motion: reduce)').matches) {
  let isSeen = true;
  new IntersectionObserver(([entry]) => { isSeen = entry.isIntersecting; }).observe(story);
  setInterval(() => {
    if (!isSeen || document.hidden) return;
    seconds += .25;
    follow();
  }, 250);
}

// ---- the widget's window

const place = { x: 0, y: 0 };

function move(x, y) {
  const home = pinned.getBoundingClientRect();
  const room = { x: innerWidth - widget.offsetWidth - 8, y: Math.min(innerHeight, story.getBoundingClientRect().bottom) - widget.offsetHeight - 52 };
  place.x = clamp(place.x + x, 8 - home.left, Math.max(8, room.x) - home.left);
  place.y = clamp(place.y + y, 8 - home.top, Math.max(8, room.y) - home.top);
  widget.style.translate = `${place.x}px ${place.y}px`;
}

function fitWidth() {
  widget.style.width = `${Math.min(410 * chosen.uiScale, isNarrow() ? pinned.clientWidth : innerWidth - 16)}px`;
}

function showWidget(isShown) {
  widget.hidden = !isShown;
  byId('tray').classList.toggle('is-calling', !isShown);
  if (!isShown) settingsWindow.hidden = true;
}

// ---- the app, for the pages of the widget

const base = new URL('.', document.currentScript?.src ?? document.querySelector('script[src$="desktop.js"]').src);
const app = {
  get_settings: () => chosen,
  get_initial_state: () => limitsAt(now),
  get_pc: () => pc,
  has_orca: () => false,
  get_update: () => null,
  update_settings({ partial }) {
    chosen = { ...chosen, ...partial };
    fitWidth();
    tellIfNew('settings', chosen);
    return chosen;
  },
  open_settings() {
    settingsWindow.hidden = false;
    settingsPage.src ||= new URL('widget/settings.html', base);
  },
  hide_widget: () => showWidget(false),
  quit: () => showWidget(false),
  'plugin:window|close': () => { settingsWindow.hidden = true; },
  'plugin:window|start_dragging'() {
    const page = widget.contentWindow;
    let before;
    const drag = (event) => {
      if (before) move(event.screenX - before.x, event.screenY - before.y);
      before = { x: event.screenX, y: event.screenY };
    };
    page.addEventListener('mousemove', drag);
    page.addEventListener('mouseup', () => page.removeEventListener('mousemove', drag), { once: true });
  }
};

window.desktop = {
  connect: (page, version) => ({
    core: {
      async invoke(command, values) {
        // While the widget is not shown yet, its page has no height.
        if (command === 'fit_height' && values.height) {
          const height = `${values.height / page.devicePixelRatio}px`;
          page.frameElement.style.height = height;
          if (page.frameElement === widget) story.style.setProperty('--widget-height', height);
        }
        if (command === 'plugin:app|version') return version;
        return structuredClone(app[command]?.(values));
      }
    },
    event: { listen: (event, run) => (listeners[event] ??= new Set()).add(run) }
  })
};

widget.addEventListener('load', () => {
  // Not in the app: panels below each other, and no edges to pull at.
  const style = widget.contentDocument.createElement('style');
  style.textContent = '.resize-handle { display: none } .two-col { flex-direction: column; align-items: stretch; gap: 20px }';
  widget.contentDocument.head.append(style);
  showWidget(true);
  fitWidth();
}, { once: true });
widget.src = new URL('widget/index.html', base);
addEventListener('resize', () => { fitWidth(); follow(); });
follow();

byId('tray').addEventListener('click', () => showWidget(widget.hidden));
byId('closeSettings').addEventListener('click', () => { settingsWindow.hidden = true; });

// ---- what can be copied

for (const button of document.querySelectorAll('.copy')) {
  const label = button.firstElementChild;
  const word = label.textContent;
  const sentence = button.closest('.way').querySelector('.terminal p');
  let timer;
  button.addEventListener('click', async () => {
    try {
      await navigator.clipboard.writeText(sentence.textContent);
    } catch {
      // The browser doesn't allow it. Selected, the sentence can be copied by hand.
      getSelection().selectAllChildren(sentence);
      return;
    }
    label.textContent = button.dataset.done;
    clearTimeout(timer);
    timer = setTimeout(() => { label.textContent = word; }, 2000);
  });
}
