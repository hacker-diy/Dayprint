const weekdays = ['Воскресенье', 'Понедельник', 'Вторник', 'Среда', 'Четверг', 'Пятница', 'Суббота'];
const monthsRu = ['января', 'февраля', 'марта', 'апреля', 'мая', 'июня', 'июля', 'августа', 'сентября', 'октября', 'ноября', 'декабря'];
const monthsStandalone = ['Январь', 'Февраль', 'Март', 'Апрель', 'Май', 'Июнь', 'Июль', 'Август', 'Сентябрь', 'Октябрь', 'Ноябрь', 'Декабрь'];
const zodiacSigns = [
  { name: 'Козерог', start: [12, 22], end: [1, 19] },
  { name: 'Водолей', start: [1, 20], end: [2, 18] },
  { name: 'Рыбы', start: [2, 19], end: [3, 20] },
  { name: 'Овен', start: [3, 21], end: [4, 19] },
  { name: 'Телец', start: [4, 20], end: [5, 20] },
  { name: 'Близнецы', start: [5, 21], end: [6, 20] },
  { name: 'Рак', start: [6, 21], end: [7, 22] },
  { name: 'Лев', start: [7, 23], end: [8, 22] },
  { name: 'Дева', start: [8, 23], end: [9, 22] },
  { name: 'Весы', start: [9, 23], end: [10, 22] },
  { name: 'Скорпион', start: [10, 23], end: [11, 21] },
  { name: 'Стрелец', start: [11, 22], end: [12, 21] }
];
const chineseAnimals = ['Крыса', 'Бык', 'Тигр', 'Кролик', 'Дракон', 'Змея', 'Лошадь', 'Коза', 'Обезьяна', 'Петух', 'Собака', 'Свинья'];

const emblemAssets = {
  western: {
    'Овен': './assets/emblems/western/aries.png',
    'Телец': './assets/emblems/western/taurus.png',
    'Близнецы': './assets/emblems/western/gemini.png',
    'Рак': './assets/emblems/western/cancer.png',
    'Лев': './assets/emblems/western/leo.png',
    'Дева': './assets/emblems/western/virgo.png',
    'Весы': './assets/emblems/western/libra.png',
    'Скорпион': './assets/emblems/western/scorpio.png',
    'Стрелец': './assets/emblems/western/sagittarius.png',
    'Козерог': './assets/emblems/western/capricorn.png',
    'Водолей': './assets/emblems/western/aquarius.png',
    'Рыбы': './assets/emblems/western/pisces.png'
  },
  eastern: {
    'Крыса': './assets/emblems/eastern/rat.png',
    'Бык': './assets/emblems/eastern/ox.png',
    'Тигр': './assets/emblems/eastern/tiger.png',
    'Кролик': './assets/emblems/eastern/rabbit.png',
    'Дракон': './assets/emblems/eastern/dragon.png',
    'Змея': './assets/emblems/eastern/snake.png',
    'Лошадь': './assets/emblems/eastern/horse.png',
    'Коза': './assets/emblems/eastern/goat.png',
    'Обезьяна': './assets/emblems/eastern/monkey.png',
    'Петух': './assets/emblems/eastern/rooster.png',
    'Собака': './assets/emblems/eastern/dog.png',
    'Свинья': './assets/emblems/eastern/pig.png'
  }
};
const emblemImageCache = new Map();
const chineseNewYearDates = {
  1900: [1, 31], 1901: [2, 19], 1902: [2, 8], 1903: [1, 29], 1904: [2, 16], 1905: [2, 4], 1906: [1, 25], 1907: [2, 13], 1908: [2, 2], 1909: [1, 22],
  1910: [2, 10], 1911: [1, 30], 1912: [2, 18], 1913: [2, 6], 1914: [1, 26], 1915: [2, 14], 1916: [2, 3], 1917: [1, 23], 1918: [2, 11], 1919: [2, 1],
  1920: [2, 20], 1921: [2, 8], 1922: [1, 28], 1923: [2, 16], 1924: [2, 5], 1925: [1, 24], 1926: [2, 13], 1927: [2, 2], 1928: [1, 23], 1929: [2, 10],
  1930: [1, 30], 1931: [2, 17], 1932: [2, 6], 1933: [1, 26], 1934: [2, 14], 1935: [2, 4], 1936: [1, 24], 1937: [2, 11], 1938: [1, 31], 1939: [2, 19],
  1940: [2, 8], 1941: [1, 27], 1942: [2, 15], 1943: [2, 5], 1944: [1, 25], 1945: [2, 13], 1946: [2, 2], 1947: [1, 22], 1948: [2, 10], 1949: [1, 29],
  1950: [2, 17], 1951: [2, 6], 1952: [1, 27], 1953: [2, 14], 1954: [2, 3], 1955: [1, 24], 1956: [2, 12], 1957: [1, 31], 1958: [2, 18], 1959: [2, 8],
  1960: [1, 28], 1961: [2, 15], 1962: [2, 5], 1963: [1, 25], 1964: [2, 13], 1965: [2, 2], 1966: [1, 21], 1967: [2, 9], 1968: [1, 30], 1969: [2, 17],
  1970: [2, 6], 1971: [1, 27], 1972: [2, 15], 1973: [2, 3], 1974: [1, 23], 1975: [2, 11], 1976: [1, 31], 1977: [2, 18], 1978: [2, 7], 1979: [1, 28],
  1980: [2, 16], 1981: [2, 5], 1982: [1, 25], 1983: [2, 13], 1984: [2, 2], 1985: [2, 20], 1986: [2, 9], 1987: [1, 29], 1988: [2, 17], 1989: [2, 6],
  1990: [1, 27], 1991: [2, 15], 1992: [2, 4], 1993: [1, 23], 1994: [2, 10], 1995: [1, 31], 1996: [2, 19], 1997: [2, 7], 1998: [1, 28], 1999: [2, 16],
  2000: [2, 5], 2001: [1, 24], 2002: [2, 12], 2003: [2, 1], 2004: [1, 22], 2005: [2, 9], 2006: [1, 29], 2007: [2, 18], 2008: [2, 7], 2009: [1, 26],
  2010: [2, 14], 2011: [2, 3], 2012: [1, 23], 2013: [2, 10], 2014: [1, 31], 2015: [2, 19], 2016: [2, 8], 2017: [1, 28], 2018: [2, 16], 2019: [2, 5],
  2020: [1, 25], 2021: [2, 12], 2022: [2, 1], 2023: [1, 22], 2024: [2, 10], 2025: [1, 29], 2026: [2, 17],
  2027: [2, 6], 2028: [1, 26], 2029: [2, 13], 2030: [2, 3], 2031: [1, 23], 2032: [2, 11], 2033: [1, 31], 2034: [2, 19], 2035: [2, 8], 2036: [1, 28], 2037: [2, 15], 2038: [2, 4], 2039: [1, 24], 2040: [2, 12], 2041: [2, 1], 2042: [1, 22], 2043: [2, 10]
};
const ITEM_HEIGHT = 48;
const CLICK_SOUND_MIN_INTERVAL = 70;
const SOUND_STORAGE_KEY = 'dayprint:sound';
const NAME_STORAGE_KEY = 'dayprint:lastName';
const PRINT_REVEAL_MS = 980;
const CIRCULAR_WHEEL_COPIES = 9;
const CIRCULAR_TYPES = new Set(['day', 'month']);

const safeStorage = {
  get(key) {
    try { return window.localStorage.getItem(key); }
    catch { return null; }
  },
  set(key, value) {
    try { window.localStorage.setItem(key, value); }
    catch {}
  },
  remove(key) {
    try { window.localStorage.removeItem(key); }
    catch {}
  }
};

function lockAppViewportGestures() {
  const prevent = (event) => {
    if (event.cancelable) event.preventDefault();
  };

  ['gesturestart', 'gesturechange', 'gestureend'].forEach((eventName) => {
    document.addEventListener(eventName, prevent, { passive: false });
  });

  document.addEventListener('touchmove', (event) => {
    if (event.touches && event.touches.length > 1 && event.cancelable) event.preventDefault();
  }, { passive: false });
}

lockAppViewportGestures();

const els = {
  form: document.getElementById('birth-form'),
  nameInput: document.getElementById('person-name-input'),
  pickerTrigger: document.getElementById('birth-picker-trigger'),
  selectedDateText: document.getElementById('selected-date-text'),
  error: document.getElementById('form-error'),
  emptyState: document.getElementById('empty-state'),
  results: document.getElementById('results'),
  ageValue: document.getElementById('age-value'),
  ageCaption: document.getElementById('age-caption'),
  resultIdentity: document.getElementById('result-identity'),
  resultName: document.getElementById('result-name'),
  weekdayValue: document.getElementById('weekday-value'),
  bornDateLabel: document.getElementById('born-date-label'),
  zodiacValue: document.getElementById('zodiac-value'),
  chineseValue: document.getElementById('chinese-value'),
  daysLivedValue: document.getElementById('days-lived-value'),
  monthsLivedValue: document.getElementById('months-lived-value'),
  hoursLivedValue: document.getElementById('hours-lived-value'),
  weeksLivedValue: document.getElementById('weeks-lived-value'),
  weekendValue: document.getElementById('weekend-value'),
  leapYearValue: document.getElementById('leap-year-value'),
  ordinalDayValue: document.getElementById('ordinal-day-value'),
  isoWeekValue: document.getElementById('iso-week-value'),
  seasonValue: document.getElementById('season-value'),
  daysUntilValue: document.getElementById('days-until-value'),
  nextBirthdayValue: document.getElementById('next-birthday-value'),
  nextBirthdayWeekdayValue: document.getElementById('next-birthday-weekday-value'),
  milestoneValue: document.getElementById('milestone-value'),
  signsPairValue: document.getElementById('signs-pair-value'),
  zodiacTileValue: document.getElementById('zodiac-tile-value'),
  chineseTileValue: document.getElementById('chinese-tile-value'),
  zodiacEmblemImg: document.getElementById('zodiac-emblem-img'),
  chineseEmblemImg: document.getElementById('chinese-emblem-img'),
  shareCardDate: document.getElementById('share-card-date'),
  shareCardName: document.getElementById('share-card-name'),
  shareCardAge: document.getElementById('share-card-age'),
  shareCardBorn: document.getElementById('share-card-born'),
  shareCardDays: document.getElementById('share-card-days'),
  shareCardZodiac: document.getElementById('share-card-zodiac'),
  shareCardNext: document.getElementById('share-card-next'),
  shareCardChinese: document.getElementById('share-card-chinese'),
  shareCardSignPair: document.getElementById('share-card-sign-pair'),
  shareZodiacEmblemImg: document.getElementById('share-zodiac-emblem-img'),
  shareChineseEmblemImg: document.getElementById('share-chinese-emblem-img'),
  shareCardFooter: document.getElementById('share-card-footer'),
  heroSeal: document.getElementById('hero-seal'),
  resultSeal: document.getElementById('result-seal'),
  shareCardSeal: document.getElementById('share-card-seal'),
  printReveal: document.getElementById('print-reveal'),
  printRevealSeal: document.getElementById('print-reveal-seal'),
  soundToggle: document.getElementById('sound-toggle'),
  soundToggleState: document.getElementById('sound-toggle-state'),
  savePhotosBtn: document.getElementById('save-photos-btn'),
  shareCardBtn: document.getElementById('share-card-btn'),
  downloadFileBtn: document.getElementById('download-file-btn'),
  copySummaryBtn: document.getElementById('copy-summary-btn'),
  copyFeedback: document.getElementById('copy-feedback'),
  modal: document.getElementById('picker-modal'),
  closeButtons: document.querySelectorAll('[data-close-modal]'),
  quickYearButtons: document.querySelectorAll('[data-quick-year]'),
  resetBtn: document.getElementById('picker-reset-btn'),
  okBtn: document.getElementById('picker-ok-btn'),
  dayWheel: document.getElementById('day-wheel'),
  monthWheel: document.getElementById('month-wheel'),
  yearWheel: document.getElementById('year-wheel')
};

const state = {
  selectedDate: null,
  currentResult: null,
  displayName: '',
  draft: { day: 1, month: 1, year: new Date().getFullYear() },
  wheelValues: { day: [], month: [], year: [] },
  baseWheelValues: { day: [], month: [], year: [] },
  wheelTimers: new Map(),
  wheelSettleTimers: new Map(),
  wheelRefreshTimers: new Map(),
  isProgrammaticScroll: { day: false, month: false, year: false },
  lastActiveValues: { day: null, month: null, year: null },
  audioContext: null,
  lastClickSoundAt: 0,
  soundEnabled: safeStorage.get(SOUND_STORAGE_KEY) !== 'off',
  isRevealing: false
};


function sanitizePersonName(value = '') {
  return String(value)
    .replace(/[<>]/g, '')
    .replace(/\s+/g, ' ')
    .trim()
    .slice(0, 32);
}

function formatDisplayName(value = '') {
  const cleaned = sanitizePersonName(value);
  if (!cleaned) return '';
  return cleaned.replace(/(^|\s|-)(\p{L})/gu, (match) => match.toUpperCase());
}

function getInitials(name = '') {
  const parts = sanitizePersonName(name).split(/[\s-]+/).filter(Boolean).slice(0, 2);
  const initials = parts.map((part) => Array.from(part)[0] || '').join('').toUpperCase();
  return initials || 'DP';
}

function formatNameForPreview(name = '') {
  const cleaned = formatDisplayName(name);
  const parts = cleaned.split(/\s+/).filter(Boolean);
  if (parts.length <= 1) return cleaned;
  return parts.join('\n');
}

function getEmblemAsset(type, name) {
  return emblemAssets[type]?.[name] || '';
}

function setEmblemImage(img, src, label) {
  if (!img) return;
  if (!src) {
    img.hidden = true;
    img.removeAttribute('src');
    img.alt = '';
    return;
  }
  if (img.getAttribute('src') !== src) img.src = src;
  img.alt = '';
  img.hidden = false;
}

function updateEmblemBlocks(result = null) {
  const zodiacSrc = result ? getEmblemAsset('western', result.zodiac) : '';
  const chineseSrc = result ? getEmblemAsset('eastern', result.chinese) : '';
  setEmblemImage(els.zodiacEmblemImg, zodiacSrc, result?.zodiac);
  setEmblemImage(els.chineseEmblemImg, chineseSrc, result?.chinese);
  setEmblemImage(els.shareZodiacEmblemImg, zodiacSrc, result?.zodiac);
  setEmblemImage(els.shareChineseEmblemImg, chineseSrc, result?.chinese);
}

function loadImageAsset(src) {
  if (!src) return Promise.resolve(null);
  if (emblemImageCache.has(src)) return emblemImageCache.get(src);

  const promise = new Promise((resolve) => {
    const img = new Image();
    img.decoding = 'async';
    img.onload = () => resolve(img);
    img.onerror = () => resolve(null);
    img.src = src;
  });
  emblemImageCache.set(src, promise);
  return promise;
}

function preloadResultEmblems(result) {
  if (!result) return Promise.resolve([]);
  return Promise.all([
    loadImageAsset(getEmblemAsset('western', result.zodiac)),
    loadImageAsset(getEmblemAsset('eastern', result.chinese))
  ]);
}

function updateIdentityBlocks(result = null) {
  const name = formatDisplayName(result?.displayName || state.displayName || '');
  if (els.resultIdentity) els.resultIdentity.classList.toggle('hidden', !name);
  if (els.resultName) els.resultName.textContent = name || '—';
  if (els.shareCardName) {
    els.shareCardName.textContent = name ? formatNameForPreview(name) : '—';
    els.shareCardName.classList.toggle('hidden', !name);
  }
  if (els.shareCardFooter) {
    els.shareCardFooter.textContent = name
      ? `Персональный отпечаток ${name}: ${result?.zodiac || '—'} × ${result?.chinese || '—'}`
      : 'Персональный золотой отпечаток даты рождения';
  }
}

function updateSignBlocks(result = null) {
  const empty = '—';
  const zodiac = result?.zodiac || empty;
  const chinese = result?.chinese || empty;
  if (els.signsPairValue) els.signsPairValue.textContent = result ? `${zodiac} × ${chinese}` : `${empty} × ${empty}`;
  if (els.zodiacTileValue) els.zodiacTileValue.textContent = zodiac;
  if (els.chineseTileValue) els.chineseTileValue.textContent = chinese;
  if (els.shareCardSignPair) els.shareCardSignPair.textContent = result ? `${zodiac} × ${chinese}` : `${empty} × ${empty}`;
  updateEmblemBlocks(result);
}

function updateStoredName(value) {
  state.displayName = formatDisplayName(value);
  if (els.nameInput && els.nameInput.value !== state.displayName) els.nameInput.value = state.displayName;
  if (state.displayName) safeStorage.set(NAME_STORAGE_KEY, state.displayName);
  else safeStorage.remove(NAME_STORAGE_KEY);
  if (state.currentResult) {
    state.currentResult.displayName = state.displayName;
    state.currentResult.initials = getInitials(state.displayName);
    updateIdentityBlocks(state.currentResult);
    updateSharePreview(state.currentResult);
  } else {
    updateIdentityBlocks(null);
  }
}

function ensureAudioContext() {
  if (!window.AudioContext && !window.webkitAudioContext) return null;
  if (!state.audioContext) {
    const AudioCtor = window.AudioContext || window.webkitAudioContext;
    state.audioContext = new AudioCtor();
  }
  if (state.audioContext.state === 'suspended') {
    state.audioContext.resume().catch(() => {});
  }
  return state.audioContext;
}

function updateSoundToggle() {
  if (!els.soundToggle || !els.soundToggleState) return;
  els.soundToggle.setAttribute('aria-pressed', state.soundEnabled ? 'true' : 'false');
  els.soundToggleState.textContent = state.soundEnabled ? 'Вкл' : 'Выкл';
}

function playSoftTone(kind = 'tick') {
  if (!state.soundEnabled) return;
  const ctx = ensureAudioContext();
  if (!ctx) return;

  const start = ctx.currentTime;
  const gain = ctx.createGain();
  gain.connect(ctx.destination);

  const makeOsc = (type, frequency, when, duration, peak = 0.018) => {
    const osc = ctx.createOscillator();
    const localGain = ctx.createGain();
    osc.type = type;
    osc.frequency.setValueAtTime(frequency, start + when);
    localGain.gain.setValueAtTime(0.0001, start + when);
    localGain.gain.exponentialRampToValueAtTime(peak, start + when + 0.006);
    localGain.gain.exponentialRampToValueAtTime(0.0001, start + when + duration);
    osc.connect(localGain);
    localGain.connect(gain);
    osc.start(start + when);
    osc.stop(start + when + duration + 0.012);
  };

  if (kind === 'confirm') {
    makeOsc('sine', 660, 0, 0.07, 0.02);
    makeOsc('sine', 990, 0.055, 0.09, 0.016);
    return;
  }

  if (kind === 'reveal') {
    makeOsc('triangle', 440, 0, 0.16, 0.014);
    makeOsc('sine', 880, 0.045, 0.18, 0.018);
    makeOsc('sine', 1320, 0.11, 0.16, 0.010);
    return;
  }

  if (kind === 'success') {
    makeOsc('sine', 740, 0, 0.08, 0.016);
    makeOsc('sine', 1180, 0.075, 0.11, 0.014);
    return;
  }

  makeOsc('triangle', 620, 0, 0.036, 0.011);
  makeOsc('sine', 930, 0.008, 0.034, 0.006);
}

function playWheelTick() {
  const now = performance.now();
  if (now - state.lastClickSoundAt < CLICK_SOUND_MIN_INTERVAL) return;
  state.lastClickSoundAt = now;
  playSoftTone('tick');
}

function toggleSound() {
  state.soundEnabled = !state.soundEnabled;
  safeStorage.set(SOUND_STORAGE_KEY, state.soundEnabled ? 'on' : 'off');
  updateSoundToggle();
  if (state.soundEnabled) playSoftTone('confirm');
}

function clearWheelTimers(type = null) {
  const types = type ? [type] : ['day', 'month', 'year'];
  types.forEach((key) => {
    clearTimeout(state.wheelTimers.get(key));
    clearTimeout(state.wheelSettleTimers.get(key));
    clearTimeout(state.wheelRefreshTimers.get(key));
    state.wheelTimers.delete(key);
    state.wheelSettleTimers.delete(key);
    state.wheelRefreshTimers.delete(key);
    state.isProgrammaticScroll[key] = false;
  });
}

function clearRenderedValues() {
  state.currentResult = null;
  els.ageValue.textContent = '—';
  els.ageCaption.textContent = '—';
  els.bornDateLabel.textContent = '—';
  els.weekdayValue.textContent = '—';
  els.zodiacValue.textContent = '—';
  els.chineseValue.textContent = '—';
  els.daysLivedValue.textContent = '—';
  els.monthsLivedValue.textContent = '—';
  els.hoursLivedValue.textContent = '—';
  els.weeksLivedValue.textContent = '—';
  els.weekendValue.textContent = '—';
  els.leapYearValue.textContent = '—';
  els.ordinalDayValue.textContent = '—';
  els.isoWeekValue.textContent = '—';
  els.seasonValue.textContent = '—';
  els.daysUntilValue.textContent = '—';
  els.nextBirthdayValue.textContent = '—';
  els.nextBirthdayWeekdayValue.textContent = '—';
  els.milestoneValue.textContent = '—';
  updateIdentityBlocks(null);
  updateSignBlocks(null);
  updateSharePreview(null);
  updateGoldSeals(null);
}

function resetDateSelection() {
  const now = new Date();
  state.selectedDate = null;
  state.draft = { day: now.getDate(), month: now.getMonth() + 1, year: now.getFullYear() };
  state.lastActiveValues = { day: null, month: null, year: null };
  clearWheelTimers();
  safeStorage.remove('dayprint:lastDate');
  els.selectedDateText.textContent = 'Введите число, месяц, год рождения';
  els.results.classList.add('hidden');
  els.results.classList.remove('is-visible');
  els.emptyState.classList.remove('hidden');
  clearRenderedValues();
  setError('');
  populateWheels();
  syncWheelPositions();
}

function daysInMonth(year, month) {
  return new Date(year, month, 0).getDate();
}

function makeDate(year, month, day) {
  const date = new Date(year, month - 1, day, 12, 0, 0, 0);
  if (date.getFullYear() !== year || date.getMonth() !== month - 1 || date.getDate() !== day) return null;
  return date;
}

function startOfDay(date) {
  return new Date(date.getFullYear(), date.getMonth(), date.getDate());
}

function formatDateRu(date) {
  return `${date.getDate()} ${monthsRu[date.getMonth()]} ${date.getFullYear()}`;
}

function formatDisplayDate(day, month, year) {
  return `${day} ${monthsRu[month - 1]} ${year}`;
}

function formatSavedDate(year, month, day) {
  return `${year}-${String(month).padStart(2, '0')}-${String(day).padStart(2, '0')}`;
}


function getSealMetrics(dateLike) {
  const date = dateLike instanceof Date && !Number.isNaN(dateLike.getTime()) ? dateLike : new Date();
  const day = date.getDate();
  const month = date.getMonth() + 1;
  const year = date.getFullYear();
  const seed = (day * 97 + month * 193 + year * 17) % 360;
  return { day, month, year, seed };
}

function polarPoint(cx, cy, radius, angleDeg) {
  const angle = (angleDeg - 90) * Math.PI / 180;
  return {
    x: cx + Math.cos(angle) * radius,
    y: cy + Math.sin(angle) * radius
  };
}

function createGoldSealSvg(dateLike, label = 'DP', sealId = 'main') {
  const { day, month, year, seed } = getSealMetrics(dateLike);
  const safeSealId = String(sealId).replace(/[^a-zA-Z0-9_-]/g, 'seal');
  const glowId = `sealGlow-${safeSealId}-${day}-${month}-${year}`;
  const goldId = `sealGold-${safeSealId}-${day}-${month}-${year}`;
  const monthAngle = (month - 1) * 30;
  const dayAngle = ((day - 1) / 31) * 360;
  const digits = `${String(day).padStart(2, '0')}${String(month).padStart(2, '0')}${year}`;
  const nodes = digits.split('').map((digit, index) => {
    const angle = seed + index * 47 + Number(digit) * 11;
    const outer = polarPoint(60, 60, 30 + (Number(digit) % 4) * 3, angle);
    const inner = polarPoint(60, 60, 12 + (index % 3) * 5, angle + 136);
    return `<line x1="${inner.x.toFixed(2)}" y1="${inner.y.toFixed(2)}" x2="${outer.x.toFixed(2)}" y2="${outer.y.toFixed(2)}" stroke="rgba(255,232,156,.44)" stroke-width=".8" stroke-linecap="round"/>`;
  }).join('');
  const monthDots = Array.from({ length: 12 }, (_, index) => {
    const point = polarPoint(60, 60, index === month - 1 ? 50 : 46, index * 30);
    const active = index === month - 1;
    return `<circle cx="${point.x.toFixed(2)}" cy="${point.y.toFixed(2)}" r="${active ? 2.8 : 1.35}" fill="${active ? '#fff2b8' : 'rgba(255,232,156,.46)'}"/>`;
  }).join('');
  const dayPoint = polarPoint(60, 60, 39, dayAngle);
  const monthPoint = polarPoint(60, 60, 54, monthAngle);
  return `<svg viewBox="0 0 120 120" role="img" aria-label="Печать Dayprint"><defs><radialGradient id="${glowId}" cx="50%" cy="42%" r="58%"><stop offset="0" stop-color="#fff5c9" stop-opacity=".32"/><stop offset=".48" stop-color="#dca741" stop-opacity=".18"/><stop offset="1" stop-color="#6b3b0b" stop-opacity="0"/></radialGradient><linearGradient id="${goldId}" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#fff5c9"/><stop offset=".42" stop-color="#e7bd57"/><stop offset="1" stop-color="#9d611c"/></linearGradient></defs><circle cx="60" cy="60" r="58" fill="url(#${glowId})"/><g class="seal-rotor"><circle cx="60" cy="60" r="50" fill="none" stroke="url(#${goldId})" stroke-width="1.4"/><circle cx="60" cy="60" r="39" fill="none" stroke="rgba(255,232,156,.24)" stroke-width=".85" stroke-dasharray="3 5"/>${monthDots}</g><g>${nodes}</g><line x1="60" y1="60" x2="${dayPoint.x.toFixed(2)}" y2="${dayPoint.y.toFixed(2)}" stroke="#fff2b8" stroke-width="1.3" stroke-linecap="round"/><circle class="seal-hot" cx="${dayPoint.x.toFixed(2)}" cy="${dayPoint.y.toFixed(2)}" r="3.1" fill="#fff2b8"/><circle cx="${monthPoint.x.toFixed(2)}" cy="${monthPoint.y.toFixed(2)}" r="2.1" fill="#dca741"/><circle cx="60" cy="60" r="20" fill="rgba(14,10,6,.72)" stroke="rgba(255,232,156,.34)"/><text x="60" y="57" text-anchor="middle" fill="#fff2b8" font-size="12" font-weight="800" font-family="-apple-system,BlinkMacSystemFont,Segoe UI,sans-serif">${label}</text><text x="60" y="70" text-anchor="middle" fill="rgba(255,232,156,.62)" font-size="8" font-weight="700" font-family="-apple-system,BlinkMacSystemFont,Segoe UI,sans-serif">${String(day).padStart(2,'0')}.${String(month).padStart(2,'0')}</text><path class="seal-shine" d="M60 6 A54 54 0 0 1 114 60" fill="none" stroke="rgba(255,255,255,.28)" stroke-width="2" stroke-linecap="round"/></svg>`;
}

function updateGoldSeals(result = null) {
  const date = result?.birthDate || state.selectedDate || makeDate(state.draft.year, state.draft.month, state.draft.day) || new Date();
  const label = getInitials(result?.displayName || state.displayName);
  [
    [els.heroSeal, 'hero'],
    [els.resultSeal, 'result'],
    [els.shareCardSeal, 'share'],
    [els.printRevealSeal, 'reveal']
  ].forEach(([node, sealId]) => {
    if (node) node.innerHTML = createGoldSealSvg(date, label, sealId);
  });
}

function prefersReducedMotion() {
  return window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
}

function isFutureBirthDate(date) {
  const now = new Date();
  const today = new Date(now.getFullYear(), now.getMonth(), now.getDate(), 12, 0, 0, 0);
  return date > today;
}

function showDayprintResult(birthDate, options = {}) {
  if (!birthDate) return;
  if (isFutureBirthDate(birthDate)) {
    setError('Дата рождения не может быть в будущем.');
    return;
  }
  updateGoldSeals({ birthDate });
  if (!options.reveal || prefersReducedMotion() || !els.printReveal) {
    renderResult(birthDate);
    return;
  }
  if (state.isRevealing) return;
  state.isRevealing = true;
  els.printReveal.classList.remove('hidden');
  els.printReveal.classList.remove('is-active');
  requestAnimationFrame(() => {
    playSoftTone('reveal');
    els.printReveal.classList.add('is-active');
  });
  window.setTimeout(() => {
    renderResult(birthDate);
    window.setTimeout(() => {
      els.printReveal.classList.add('hidden');
      els.printReveal.classList.remove('is-active');
      state.isRevealing = false;
    }, 240);
  }, PRINT_REVEAL_MS);
}

function parseSavedDate(value) {
  const match = /^(\d{4})-(\d{2})-(\d{2})$/.exec(value || '');
  if (!match) return null;
  const parsed = {
    year: Number(match[1]),
    month: Number(match[2]),
    day: Number(match[3])
  };
  const currentYear = new Date().getFullYear();
  if (parsed.year < 1900 || parsed.year > currentYear || parsed.month < 1 || parsed.month > 12) return null;
  return makeDate(parsed.year, parsed.month, parsed.day) ? parsed : null;
}

function setError(message = '') {
  els.error.textContent = message;
}

function isLeapYear(year) {
  return (year % 4 === 0 && year % 100 !== 0) || year % 400 === 0;
}

function getZodiac(date) {
  const month = date.getMonth() + 1;
  const day = date.getDate();
  for (const sign of zodiacSigns) {
    const [sMonth, sDay] = sign.start;
    const [eMonth, eDay] = sign.end;
    if (sMonth <= eMonth) {
      if ((month === sMonth && day >= sDay) || (month === eMonth && day <= eDay) || (month > sMonth && month < eMonth)) return sign.name;
    } else if ((month === sMonth && day >= sDay) || (month === eMonth && day <= eDay) || month > sMonth || month < eMonth) {
      return sign.name;
    }
  }
  return '—';
}

function getChineseZodiac(date) {
  let chineseYear = date.getFullYear();
  const boundary = chineseNewYearDates[chineseYear];

  if (boundary) {
    const newYearDate = makeDate(chineseYear, boundary[0], boundary[1]);
    if (newYearDate && date < newYearDate) chineseYear -= 1;
  } else if (date.getMonth() < 2) {
    return '—';
  }

  return chineseAnimals[((chineseYear - 4) % 12 + 12) % 12];
}

function getSeason(date) {
  const month = date.getMonth() + 1;
  if ([12, 1, 2].includes(month)) return 'Зима';
  if ([3, 4, 5].includes(month)) return 'Весна';
  if ([6, 7, 8].includes(month)) return 'Лето';
  return 'Осень';
}

function calculateAge(birthDate, today) {
  let age = today.getFullYear() - birthDate.getFullYear();
  const hadBirthday = today.getMonth() > birthDate.getMonth() || (today.getMonth() === birthDate.getMonth() && today.getDate() >= birthDate.getDate());
  if (!hadBirthday) age -= 1;
  return age;
}

function calculateFullMonths(birthDate, today) {
  let months = (today.getFullYear() - birthDate.getFullYear()) * 12 + (today.getMonth() - birthDate.getMonth());
  if (today.getDate() < birthDate.getDate()) months -= 1;
  return Math.max(0, months);
}

function makeBirthdayDate(year, monthIndex, day) {
  if (monthIndex === 1 && day === 29 && !isLeapYear(year)) return new Date(year, 1, 28, 12, 0, 0, 0);
  return new Date(year, monthIndex, day, 12, 0, 0, 0);
}

function getNextBirthday(birthDate, today) {
  const monthIndex = birthDate.getMonth();
  const day = birthDate.getDate();
  let year = today.getFullYear();
  const thisYearBirthday = makeBirthdayDate(year, monthIndex, day);
  if (startOfDay(thisYearBirthday) < startOfDay(today)) year += 1;
  return makeBirthdayDate(year, monthIndex, day);
}

function diffDays(a, b) {
  return Math.round((startOfDay(b) - startOfDay(a)) / 86400000);
}

function getNextRoundAge(age) {
  return age < 10 ? 10 : Math.ceil((age + 1) / 10) * 10;
}

function getDayOfYear(date) {
  const start = new Date(date.getFullYear(), 0, 0, 12, 0, 0, 0);
  return diffDays(start, date);
}

function getISOWeek(date) {
  const target = new Date(Date.UTC(date.getFullYear(), date.getMonth(), date.getDate()));
  const dayNumber = target.getUTCDay() || 7;
  target.setUTCDate(target.getUTCDate() + 4 - dayNumber);
  const yearStart = new Date(Date.UTC(target.getUTCFullYear(), 0, 1));
  return Math.ceil((((target - yearStart) / 86400000) + 1) / 7);
}

function decline(num, words) {
  const value = Math.abs(num) % 100;
  const last = value % 10;
  if (value > 10 && value < 20) return words[2];
  if (last > 1 && last < 5) return words[1];
  if (last === 1) return words[0];
  return words[2];
}

function formatNumber(num, fractionDigits = 0) {
  return new Intl.NumberFormat('ru-RU', {
    minimumFractionDigits: fractionDigits,
    maximumFractionDigits: fractionDigits
  }).format(num);
}

function formatAge(age) {
  return `${formatNumber(age)} ${decline(age, ['год', 'года', 'лет'])}`;
}

function formatDaysCount(days) {
  return `${formatNumber(days)} ${decline(days, ['день', 'дня', 'дней'])}`;
}

function slugifyFilePart(value = '') {
  return sanitizePersonName(value)
    .toLowerCase()
    .replace(/[^a-zа-яё0-9]+/gi, '-')
    .replace(/^-+|-+$/g, '')
    .slice(0, 28);
}

function getCardFileName() {
  if (!state.currentResult) return 'dayprint.png';
  const datePart = formatSavedDate(state.currentResult.birthDate.getFullYear(), state.currentResult.birthDate.getMonth() + 1, state.currentResult.birthDate.getDate());
  const namePart = slugifyFilePart(state.currentResult.displayName || state.displayName);
  return namePart ? `dayprint-${namePart}-${datePart}.png` : `dayprint-${datePart}.png`;
}

function getResultDisplayName(result = state.currentResult) {
  return formatDisplayName(result?.displayName || state.displayName || '');
}

function buildShareCaption(result = state.currentResult) {
  if (!result) return 'Dayprint — персональная золотая карта по дате рождения.';
  const name = getResultDisplayName(result);
  const title = name ? `Dayprint ${name}` : 'Мой Dayprint';
  return `${title} — персональная золотая карта по дате рождения: ${result.ageLabel}, ${result.signPair}.`;
}

function buildResultSummary(result = state.currentResult) {
  if (!result) return '';
  const name = getResultDisplayName(result);
  const rows = [
    'Dayprint',
    '',
    name ? `Имя: ${name}` : null,
    `Дата рождения: ${result.birthDateLabel}`,
    `Возраст: ${result.ageLabel}`,
    `Прожито дней: ${formatNumber(result.daysLived)}`,
    `Прожито месяцев: ${formatNumber(result.fullMonthsLived)}`,
    `Прожито часов: ${formatNumber(result.hoursLived)}`,
    `Знаки: ${result.signPair}`,
    `До дня рождения: ${result.daysUntilLabel}`,
    '',
    'Создано в Dayprint'
  ].filter((line) => line !== null);
  return rows.join('\n');
}

function setCopyFeedback(message = '') {
  if (!els.copyFeedback) return;
  els.copyFeedback.textContent = message;
  els.copyFeedback.classList.toggle('is-visible', Boolean(message));
  if (!message) return;
  window.clearTimeout(setCopyFeedback.timer);
  setCopyFeedback.timer = window.setTimeout(() => {
    if (els.copyFeedback) {
      els.copyFeedback.textContent = '';
      els.copyFeedback.classList.remove('is-visible');
    }
  }, 2400);
}

async function copyTextToClipboard(text) {
  if (!text) return false;
  if (navigator.clipboard && window.isSecureContext) {
    try {
      await navigator.clipboard.writeText(text);
      return true;
    } catch {}
  }
  const textarea = document.createElement('textarea');
  textarea.value = text;
  textarea.setAttribute('readonly', '');
  textarea.style.position = 'fixed';
  textarea.style.left = '-9999px';
  textarea.style.top = '0';
  document.body.appendChild(textarea);
  textarea.focus();
  textarea.select();
  let ok = false;
  try { ok = document.execCommand('copy'); }
  catch { ok = false; }
  textarea.remove();
  return ok;
}

async function copyResultSummary() {
  if (!state.currentResult) return;
  const ok = await copyTextToClipboard(buildResultSummary(state.currentResult));
  setCopyFeedback(ok ? 'Текст Dayprint скопирован.' : 'Не удалось скопировать текст.');
  if (ok) playSoftTone('success');
}

function updateSharePreview(result) {
  const empty = '—';
  const name = result?.displayName || state.displayName || '';
  els.shareCardDate.textContent = result ? result.birthDateLabel : empty;
  if (els.shareCardName) {
    if (name) {
      els.shareCardName.textContent = formatNameForPreview(name);
      els.shareCardName.classList.remove('hidden');
    } else {
      els.shareCardName.textContent = empty;
      els.shareCardName.classList.add('hidden');
    }
  }
  els.shareCardAge.textContent = result ? result.ageLabel : empty;
  els.shareCardBorn.textContent = result ? `Рождение: ${result.weekday}, ${result.birthDateLabel}` : empty;
  els.shareCardDays.textContent = result ? formatNumber(result.daysLived) : empty;
  els.shareCardZodiac.textContent = result ? result.zodiac : empty;
  els.shareCardNext.textContent = result ? result.daysUntilLabel : empty;
  els.shareCardChinese.textContent = result ? result.chinese : empty;
  updateIdentityBlocks(result);
  updateSignBlocks(result);
  updateGoldSeals(result);
}

function renderResult(birthDate) {
  const now = new Date();
  const today = new Date(now.getFullYear(), now.getMonth(), now.getDate(), 12, 0, 0, 0);
  if (birthDate > today) {
    setError('Дата рождения не может быть в будущем.');
    return;
  }

  setError('');
  const age = calculateAge(birthDate, today);
  const daysLived = diffDays(birthDate, today);
  const fullMonthsLived = calculateFullMonths(birthDate, today);
  const hoursLived = daysLived * 24;
  const weeksLived = daysLived / 7;
  const nextBirthday = getNextBirthday(birthDate, today);
  const daysUntilBirthday = Math.max(0, diffDays(today, nextBirthday));
  const nextRoundAge = getNextRoundAge(age);
  const nextRoundDate = makeBirthdayDate(birthDate.getFullYear() + nextRoundAge, birthDate.getMonth(), birthDate.getDate());
  const daysToRoundAge = diffDays(today, nextRoundDate);
  const weekday = weekdays[birthDate.getDay()];
  const isWeekend = birthDate.getDay() === 0 || birthDate.getDay() === 6;
  const zodiac = getZodiac(birthDate);
  const chinese = getChineseZodiac(birthDate);
  const birthDateLabel = formatDateRu(birthDate);
  const daysUntilLabel = daysUntilBirthday === 0 ? 'Сегодня' : formatDaysCount(daysUntilBirthday);
  const displayName = state.displayName;
  const result = {
    birthDate,
    birthDateLabel,
    age,
    ageLabel: formatAge(age),
    displayName,
    initials: getInitials(displayName),
    ageCaption: `Уже прожито ${formatDaysCount(daysLived)}`,
    daysLived,
    fullMonthsLived,
    hoursLived,
    weeksLived,
    weekday,
    isWeekend,
    zodiac,
    chinese,
    signPair: `${zodiac} × ${chinese}`,
    season: getSeason(birthDate),
    dayOfYear: getDayOfYear(birthDate),
    isoWeek: getISOWeek(birthDate),
    isLeap: isLeapYear(birthDate.getFullYear()),
    nextBirthday,
    nextBirthdayLabel: formatDateRu(nextBirthday),
    nextBirthdayWeekday: weekdays[nextBirthday.getDay()],
    daysUntilBirthday,
    daysUntilLabel,
    nextRoundAge,
    daysToRoundAge,
    milestoneLabel: `${nextRoundAge} ${decline(nextRoundAge, ['год', 'года', 'лет'])} через ${formatDaysCount(daysToRoundAge)}`
  };

  state.currentResult = result;
  els.emptyState.classList.add('hidden');
  els.results.classList.remove('is-visible');
  els.results.classList.remove('hidden');
  requestAnimationFrame(() => els.results.classList.add('is-visible'));

  els.ageValue.textContent = result.ageLabel;
  els.ageCaption.textContent = result.ageCaption;
  els.bornDateLabel.textContent = result.birthDateLabel;
  els.weekdayValue.textContent = result.weekday;
  els.zodiacValue.textContent = result.zodiac;
  els.chineseValue.textContent = result.chinese;
  updateIdentityBlocks(result);
  updateSignBlocks(result);
  els.daysLivedValue.textContent = formatDaysCount(result.daysLived);
  els.monthsLivedValue.textContent = `${formatNumber(result.fullMonthsLived)} ${decline(result.fullMonthsLived, ['месяц', 'месяца', 'месяцев'])}`;
  els.hoursLivedValue.textContent = `${formatNumber(result.hoursLived)} ${decline(result.hoursLived, ['час', 'часа', 'часов'])}`;
  els.weeksLivedValue.textContent = `${formatNumber(result.weeksLived, 2)} ${decline(Math.floor(result.weeksLived), ['неделя', 'недели', 'недель'])}`;
  els.weekendValue.textContent = result.isWeekend ? 'Выходной' : 'Будний день';
  els.leapYearValue.textContent = result.isLeap ? 'Да' : 'Нет';
  els.ordinalDayValue.textContent = `${result.dayOfYear}-й день года`;
  els.isoWeekValue.textContent = `${result.isoWeek}-я ISO-неделя`;
  els.seasonValue.textContent = result.season;
  els.daysUntilValue.textContent = result.daysUntilLabel;
  els.nextBirthdayValue.textContent = result.nextBirthdayLabel;
  els.nextBirthdayWeekdayValue.textContent = result.nextBirthdayWeekday;
  els.milestoneValue.textContent = result.milestoneLabel;

  updateSharePreview(result);
  preloadResultEmblems(result);
  safeStorage.set('dayprint:lastDate', formatSavedDate(birthDate.getFullYear(), birthDate.getMonth() + 1, birthDate.getDate()));
}

function roundRect(ctx, x, y, width, height, radius) {
  const r = Math.min(radius, width / 2, height / 2);
  ctx.beginPath();
  ctx.moveTo(x + r, y);
  ctx.arcTo(x + width, y, x + width, y + height, r);
  ctx.arcTo(x + width, y + height, x, y + height, r);
  ctx.arcTo(x, y + height, x, y, r);
  ctx.arcTo(x, y, x + width, y, r);
  ctx.closePath();
}

function drawImageContain(ctx, image, x, y, boxWidth, boxHeight) {
  if (!image) return;
  const sourceWidth = image.naturalWidth || image.width || boxWidth;
  const sourceHeight = image.naturalHeight || image.height || boxHeight;
  if (!sourceWidth || !sourceHeight) return;
  const scale = Math.min(boxWidth / sourceWidth, boxHeight / sourceHeight);
  const drawWidth = sourceWidth * scale;
  const drawHeight = sourceHeight * scale;
  const drawX = x + (boxWidth - drawWidth) / 2;
  const drawY = y + (boxHeight - drawHeight) / 2;
  ctx.drawImage(image, drawX, drawY, drawWidth, drawHeight);
}

function drawWrappedText(ctx, text, x, y, maxWidth, lineHeight, maxLines = 2) {
  const words = String(text).split(' ');
  let line = '';
  let lines = 0;
  for (let i = 0; i < words.length; i += 1) {
    const testLine = `${line}${words[i]} `;
    if (ctx.measureText(testLine).width > maxWidth && i > 0) {
      ctx.fillText(line.trim(), x, y + lines * lineHeight);
      line = `${words[i]} `;
      lines += 1;
      if (lines >= maxLines - 1) break;
    } else {
      line = testLine;
    }
  }
  if (lines < maxLines) ctx.fillText(line.trim(), x, y + lines * lineHeight);
}

function drawGoldSealCanvas(ctx, centerX, centerY, radius, dateLike, label = 'DP') {
  const { day, month, year, seed } = getSealMetrics(dateLike);
  const monthAngle = (month - 1) * 30;
  const dayAngle = ((day - 1) / 31) * 360;
  const digits = `${String(day).padStart(2, '0')}${String(month).padStart(2, '0')}${year}`;

  ctx.save();
  ctx.translate(centerX, centerY);

  const glow = ctx.createRadialGradient(0, 0, 0, 0, 0, radius * 1.35);
  glow.addColorStop(0, 'rgba(255,244,200,0.30)');
  glow.addColorStop(0.48, 'rgba(220,167,65,0.12)');
  glow.addColorStop(1, 'rgba(220,167,65,0)');
  ctx.fillStyle = glow;
  ctx.beginPath();
  ctx.arc(0, 0, radius * 1.35, 0, Math.PI * 2);
  ctx.fill();

  const sealGold = ctx.createLinearGradient(-radius, -radius, radius, radius);
  sealGold.addColorStop(0, '#fff5c9');
  sealGold.addColorStop(0.45, '#e7bd57');
  sealGold.addColorStop(1, '#9d611c');

  ctx.strokeStyle = sealGold;
  ctx.lineWidth = 3;
  ctx.beginPath();
  ctx.arc(0, 0, radius, 0, Math.PI * 2);
  ctx.stroke();
  ctx.strokeStyle = 'rgba(255,232,156,0.23)';
  ctx.lineWidth = 1.5;
  ctx.setLineDash([7, 9]);
  ctx.beginPath();
  ctx.arc(0, 0, radius * 0.76, 0, Math.PI * 2);
  ctx.stroke();
  ctx.setLineDash([]);

  for (let i = 0; i < 12; i += 1) {
    const angle = (i * 30 - 90) * Math.PI / 180;
    const r = i === month - 1 ? radius * 1.03 : radius * 0.91;
    ctx.beginPath();
    ctx.arc(Math.cos(angle) * r, Math.sin(angle) * r, i === month - 1 ? 6 : 3.2, 0, Math.PI * 2);
    ctx.fillStyle = i === month - 1 ? '#fff2b8' : 'rgba(255,232,156,0.48)';
    ctx.fill();
  }

  ctx.strokeStyle = 'rgba(255,232,156,0.42)';
  ctx.lineWidth = 1.6;
  ctx.lineCap = 'round';
  digits.split('').forEach((digit, index) => {
    const angle = (seed + index * 47 + Number(digit) * 11 - 90) * Math.PI / 180;
    const angle2 = angle + 2.35;
    const inner = radius * (0.23 + (index % 3) * 0.09);
    const outer = radius * (0.58 + (Number(digit) % 4) * 0.055);
    ctx.beginPath();
    ctx.moveTo(Math.cos(angle2) * inner, Math.sin(angle2) * inner);
    ctx.lineTo(Math.cos(angle) * outer, Math.sin(angle) * outer);
    ctx.stroke();
  });

  const dAngle = (dayAngle - 90) * Math.PI / 180;
  ctx.strokeStyle = '#fff2b8';
  ctx.lineWidth = 2.4;
  ctx.beginPath();
  ctx.moveTo(0, 0);
  ctx.lineTo(Math.cos(dAngle) * radius * 0.74, Math.sin(dAngle) * radius * 0.74);
  ctx.stroke();
  ctx.fillStyle = '#fff2b8';
  ctx.beginPath();
  ctx.arc(Math.cos(dAngle) * radius * 0.74, Math.sin(dAngle) * radius * 0.74, 5.2, 0, Math.PI * 2);
  ctx.fill();

  ctx.fillStyle = 'rgba(14,10,6,0.78)';
  ctx.strokeStyle = 'rgba(255,232,156,0.34)';
  ctx.lineWidth = 1.4;
  ctx.beginPath();
  ctx.arc(0, 0, radius * 0.39, 0, Math.PI * 2);
  ctx.fill();
  ctx.stroke();

  ctx.textAlign = 'center';
  ctx.fillStyle = '#fff2b8';
  ctx.font = `${Math.round(radius * 0.22)}px -apple-system, BlinkMacSystemFont, "Segoe UI", sans-serif`;
  ctx.fillText(label || 'DP', 0, -radius * 0.02);
  ctx.fillStyle = 'rgba(255,232,156,0.62)';
  ctx.font = `700 ${Math.round(radius * 0.13)}px -apple-system, BlinkMacSystemFont, "Segoe UI", sans-serif`;
  ctx.fillText(`${String(day).padStart(2, '0')}.${String(month).padStart(2, '0')}`, 0, radius * 0.19);
  ctx.restore();
}

async function createDayprintCanvas(result) {
  const canvasEmblems = await preloadResultEmblems(result);
  const [zodiacEmblemImage, chineseEmblemImage] = canvasEmblems;
  const canvas = document.createElement('canvas');
  const width = 1080;
  const height = 1350;
  const scale = Math.max(1, window.devicePixelRatio || 1);
  canvas.width = width * scale;
  canvas.height = height * scale;
  canvas.style.width = `${width}px`;
  canvas.style.height = `${height}px`;
  const ctx = canvas.getContext('2d');
  ctx.scale(scale, scale);

  const name = result.displayName || '';
  const initials = result.initials || getInitials(name);
  const titleName = name ? name.toUpperCase() : 'ПЕРСОНАЛЬНЫЙ DAYPRINT';

  const bg = ctx.createLinearGradient(0, 0, width, height);
  bg.addColorStop(0, '#332110');
  bg.addColorStop(0.36, '#15110d');
  bg.addColorStop(1, '#050506');
  ctx.fillStyle = bg;
  ctx.fillRect(0, 0, width, height);

  const glowTop = ctx.createRadialGradient(772, 156, 0, 772, 156, 610);
  glowTop.addColorStop(0, 'rgba(255,232,156,0.36)');
  glowTop.addColorStop(0.38, 'rgba(230,188,87,0.14)');
  glowTop.addColorStop(1, 'rgba(255,232,156,0)');
  ctx.fillStyle = glowTop;
  ctx.fillRect(0, 0, width, height);

  const glowBottom = ctx.createRadialGradient(138, 1168, 0, 138, 1168, 560);
  glowBottom.addColorStop(0, 'rgba(216,171,69,0.20)');
  glowBottom.addColorStop(1, 'rgba(216,171,69,0)');
  ctx.fillStyle = glowBottom;
  ctx.fillRect(0, 0, width, height);

  ctx.save();
  ctx.globalAlpha = 0.08;
  ctx.strokeStyle = 'rgba(255,232,156,0.34)';
  ctx.lineWidth = 1;
  for (let y = 0; y < height; y += 18) {
    ctx.beginPath();
    ctx.moveTo(0, y + 0.5);
    ctx.lineTo(width, y + 0.5);
    ctx.stroke();
  }
  ctx.restore();

  ctx.strokeStyle = 'rgba(255,232,156,0.36)';
  ctx.lineWidth = 2.2;
  roundRect(ctx, 54, 54, width - 108, height - 108, 62);
  ctx.stroke();

  ctx.strokeStyle = 'rgba(255,232,156,0.12)';
  ctx.lineWidth = 1;
  roundRect(ctx, 76, 76, width - 152, height - 152, 44);
  ctx.stroke();

  drawGoldSealCanvas(ctx, width - 224, 228, 108, result.birthDate, initials);

  ctx.fillStyle = 'rgba(255,232,168,0.82)';
  ctx.font = '800 34px -apple-system, BlinkMacSystemFont, "Segoe UI", sans-serif';
  ctx.fillText('DAYPRINT', 86, 122);
  ctx.font = '500 28px -apple-system, BlinkMacSystemFont, "Segoe UI", sans-serif';
  ctx.fillStyle = 'rgba(255,232,168,0.62)';
  ctx.fillText(result.birthDateLabel, 86, 160);

  ctx.fillStyle = 'rgba(255,232,168,0.58)';
  ctx.font = '800 24px -apple-system, BlinkMacSystemFont, "Segoe UI", sans-serif';
  ctx.fillText(name ? 'ПЕРСОНАЛЬНЫЙ DAYPRINT' : 'ЗОЛОТАЯ КАРТА', 86, 214);

  ctx.fillStyle = '#fff0b4';
  ctx.font = `900 ${name ? 72 : 58}px -apple-system, BlinkMacSystemFont, "Segoe UI", sans-serif`;
  drawWrappedText(ctx, titleName, 86, 292, width - 510, name ? 72 : 64, 2);

  ctx.fillStyle = '#fff0b4';
  ctx.font = '900 98px -apple-system, BlinkMacSystemFont, "Segoe UI", sans-serif';
  drawWrappedText(ctx, result.ageLabel, 86, name ? 444 : 414, width - 172, 100, 2);

  ctx.fillStyle = 'rgba(255,232,168,0.74)';
  ctx.font = '500 34px -apple-system, BlinkMacSystemFont, "Segoe UI", sans-serif';
  drawWrappedText(ctx, `Рождение: ${result.weekday}, ${result.birthDateLabel}`, 86, name ? 588 : 548, width - 172, 44, 2);

  const signY = name ? 654 : 626;
  const signCardW = 432;
  const signCardH = 142;
  const signGap = 44;
  const signCards = [
    ['Западный знак', result.zodiac, zodiacEmblemImage],
    ['Восточный знак', result.chinese, chineseEmblemImage]
  ];
  signCards.forEach(([label, value, emblem], index) => {
    const x = 86 + index * (signCardW + signGap);
    const y = signY;
    const cardGradient = ctx.createLinearGradient(x, y, x, y + signCardH);
    cardGradient.addColorStop(0, 'rgba(255,232,156,0.12)');
    cardGradient.addColorStop(1, 'rgba(255,232,156,0.044)');
    ctx.fillStyle = cardGradient;
    roundRect(ctx, x, y, signCardW, signCardH, 32);
    ctx.fill();
    ctx.strokeStyle = 'rgba(249,224,138,0.18)';
    ctx.lineWidth = 1.5;
    ctx.stroke();

    if (emblem) {
      drawImageContain(ctx, emblem, x + 18, y + 15, 112, 112);
    }

    ctx.fillStyle = 'rgba(255,232,168,0.54)';
    ctx.font = '800 20px -apple-system, BlinkMacSystemFont, "Segoe UI", sans-serif';
    ctx.textAlign = 'left';
    ctx.fillText(label.toUpperCase(), x + 142, y + 56);
    ctx.fillStyle = '#fff0b4';
    ctx.font = '860 42px -apple-system, BlinkMacSystemFont, "Segoe UI", sans-serif';
    ctx.fillText(value, x + 142, y + 108);
    ctx.textAlign = 'left';
  });

  const cards = [
    ['Прожито дней', formatNumber(result.daysLived)],
    ['До дня рождения', result.daysUntilLabel],
    ['Прожито месяцев', formatNumber(result.fullMonthsLived)],
    ['Сезон рождения', result.season]
  ];
  const cardW = 420;
  const cardH = 124;
  const gap = 28;
  const startX = 86;
  const startY = signY + signCardH + 38;
  cards.forEach(([label, value], index) => {
    const col = index % 2;
    const row = Math.floor(index / 2);
    const x = startX + col * (cardW + 36);
    const y = startY + row * (cardH + gap);

    const cardGradient = ctx.createLinearGradient(x, y, x, y + cardH);
    cardGradient.addColorStop(0, 'rgba(255,232,156,0.095)');
    cardGradient.addColorStop(1, 'rgba(255,232,156,0.036)');
    ctx.fillStyle = cardGradient;
    roundRect(ctx, x, y, cardW, cardH, 28);
    ctx.fill();
    ctx.strokeStyle = 'rgba(249,224,138,0.15)';
    ctx.lineWidth = 1.4;
    ctx.stroke();

    ctx.fillStyle = 'rgba(255,232,168,0.54)';
    ctx.font = '500 24px -apple-system, BlinkMacSystemFont, "Segoe UI", sans-serif';
    ctx.fillText(label, x + 28, y + 42);
    ctx.fillStyle = '#fff0b4';
    ctx.font = '780 34px -apple-system, BlinkMacSystemFont, "Segoe UI", sans-serif';
    drawWrappedText(ctx, String(value), x + 28, y + 86, cardW - 56, 36, 2);
  });

  ctx.fillStyle = 'rgba(255,232,168,0.58)';
  ctx.font = '500 26px -apple-system, BlinkMacSystemFont, "Segoe UI", sans-serif';
  drawWrappedText(ctx, name ? `Персональный отпечаток ${name}: ${result.zodiac} × ${result.chinese}` : 'Персональный отпечаток даты рождения', 86, 1210, width - 172, 36, 2);

  ctx.fillStyle = 'rgba(255,232,168,0.38)';
  ctx.font = '500 24px -apple-system, BlinkMacSystemFont, "Segoe UI", sans-serif';
  ctx.textAlign = 'right';
  ctx.fillText('Создано в Dayprint', width - 86, 1266);
  ctx.textAlign = 'left';

  return canvas;
}

function downloadCanvas(canvas, filename) {
  const link = document.createElement('a');
  link.download = filename;
  link.href = canvas.toDataURL('image/png');
  document.body.appendChild(link);
  link.click();
  link.remove();
}

function canvasToBlob(canvas) {
  return new Promise((resolve) => {
    if (canvas && typeof canvas.toBlob === 'function') {
      canvas.toBlob(resolve, 'image/png', 0.96);
      return;
    }

    try {
      const dataUrl = canvas.toDataURL('image/png');
      const parts = dataUrl.split(',');
      const byteString = atob(parts[1] || '');
      const bytes = new Uint8Array(byteString.length);
      for (let i = 0; i < byteString.length; i += 1) bytes[i] = byteString.charCodeAt(i);
      resolve(new Blob([bytes], { type: 'image/png' }));
    } catch {
      resolve(null);
    }
  });
}

async function downloadResultCard() {
  if (!state.currentResult) return;
  const canvas = await createDayprintCanvas(state.currentResult);
  playSoftTone('success');
  downloadCanvas(canvas, getCardFileName());
}

async function createResultCardFile() {
  if (!state.currentResult) return null;
  const canvas = await createDayprintCanvas(state.currentResult);
  const blob = await canvasToBlob(canvas);
  if (!blob) return null;
  const fileName = getCardFileName();
  const file = typeof File === 'function' ? new File([blob], fileName, { type: 'image/png' }) : null;
  return { canvas, blob, file, fileName };
}

async function shareImageCard({ fallbackToDownload = true } = {}) {
  if (!state.currentResult) return;
  const payload = await createResultCardFile();
  if (!payload) {
    if (fallbackToDownload) downloadResultCard();
    return;
  }

  const shareData = {
    title: 'Dayprint',
    text: buildShareCaption(state.currentResult),
    files: payload.file ? [payload.file] : []
  };

  if (payload.file && navigator.canShare && navigator.canShare({ files: [payload.file] }) && navigator.share) {
    try {
      await navigator.share(shareData);
      playSoftTone('success');
      return;
    } catch (error) {
      if (error && error.name === 'AbortError') return;
    }
  }

  if (navigator.share) {
    try {
      await navigator.share({ title: shareData.title, text: shareData.text });
      playSoftTone('success');
      return;
    } catch (error) {
      if (error && error.name === 'AbortError') return;
    }
  }

  if (fallbackToDownload) {
    downloadCanvas(payload.canvas, payload.fileName || getCardFileName());
    playSoftTone('success');
  }
}

async function saveCardToPhotos() {
  await shareImageCard({ fallbackToDownload: true });
}

async function shareResultCard() {
  await shareImageCard({ fallbackToDownload: true });
}

function openModal() {
  if (state.selectedDate) {
    state.draft = {
      day: state.selectedDate.getDate(),
      month: state.selectedDate.getMonth() + 1,
      year: state.selectedDate.getFullYear()
    };
  }
  populateWheels();
  syncWheelPositions();
  els.modal.classList.remove('hidden');
  document.body.classList.add('modal-open');
}

function closeModal() {
  clearWheelTimers();
  els.modal.classList.add('hidden');
  document.body.classList.remove('modal-open');
}

function createWheelItems(type, values, formatter = (value) => value) {
  state.baseWheelValues[type] = values.slice();
  const renderedValues = CIRCULAR_TYPES.has(type)
    ? Array.from({ length: CIRCULAR_WHEEL_COPIES }, () => values).flat()
    : values.slice();
  state.wheelValues[type] = renderedValues;
  const wheel = els[`${type}Wheel`];
  wheel.innerHTML = renderedValues.map((value, index) => `<div class="wheel-item" data-index="${index}" data-value="${value}" role="button" tabindex="0">${formatter(value)}</div>`).join('');
}

function populateWheels() {
  const currentYear = new Date().getFullYear();
  createWheelItems('day', Array.from({ length: daysInMonth(state.draft.year, state.draft.month) }, (_, i) => i + 1));
  createWheelItems('month', Array.from({ length: 12 }, (_, i) => i + 1), (value) => monthsStandalone[value - 1]);
  createWheelItems('year', Array.from({ length: currentYear - 1900 + 1 }, (_, i) => currentYear - i));
}

function clampDraftDay() {
  const maxDay = daysInMonth(state.draft.year, state.draft.month);
  if (state.draft.day > maxDay) state.draft.day = maxDay;
}

function syncWheelPositions() {
  scrollWheelToValue('day', state.draft.day, false);
  scrollWheelToValue('month', state.draft.month, false);
  scrollWheelToValue('year', state.draft.year, false);
  updateWheelVisualState('day', { playSound: false });
  updateWheelVisualState('month', { playSound: false });
  updateWheelVisualState('year', { playSound: false });
}

function getCircularCenterIndex(type, value, currentScrollTop = null) {
  const baseValues = state.baseWheelValues[type];
  const baseIndex = baseValues.indexOf(value);
  if (baseIndex < 0) return -1;
  const middleCopyIndex = Math.floor(CIRCULAR_WHEEL_COPIES / 2);
  if (currentScrollTop === null || currentScrollTop === undefined) {
    return middleCopyIndex * baseValues.length + baseIndex;
  }
  const rawIndex = Math.round(currentScrollTop / ITEM_HEIGHT);
  let bestIndex = middleCopyIndex * baseValues.length + baseIndex;
  let bestDistance = Math.abs(bestIndex - rawIndex);
  for (let copy = 0; copy < CIRCULAR_WHEEL_COPIES; copy += 1) {
    const candidate = copy * baseValues.length + baseIndex;
    const distance = Math.abs(candidate - rawIndex);
    if (distance < bestDistance) {
      bestIndex = candidate;
      bestDistance = distance;
    }
  }
  return bestIndex;
}

function normalizeCircularWheelPosition(type) {
  if (!CIRCULAR_TYPES.has(type)) return;
  const wheel = els[`${type}Wheel`];
  const baseValues = state.baseWheelValues[type];
  if (!baseValues.length) return;
  const rawIndex = Math.round(wheel.scrollTop / ITEM_HEIGHT);
  const actualIndex = ((rawIndex % baseValues.length) + baseValues.length) % baseValues.length;
  const middleCopyIndex = Math.floor(CIRCULAR_WHEEL_COPIES / 2);
  const normalizedIndex = middleCopyIndex * baseValues.length + actualIndex;
  if (rawIndex !== normalizedIndex) {
    wheel.scrollTop = normalizedIndex * ITEM_HEIGHT;
  }
}

function scrollWheelToValue(type, value, smooth = true) {
  const wheel = els[`${type}Wheel`];
  let index;
  if (CIRCULAR_TYPES.has(type)) {
    index = getCircularCenterIndex(type, value, wheel.scrollTop);
  } else {
    index = state.wheelValues[type].indexOf(value);
  }
  if (index < 0) return;

  const top = index * ITEM_HEIGHT;
  clearTimeout(state.wheelTimers.get(type));
  state.isProgrammaticScroll[type] = true;

  if (smooth) {
    wheel.scrollTo({ top, behavior: 'smooth' });
    state.wheelTimers.set(type, setTimeout(() => {
      if (CIRCULAR_TYPES.has(type)) normalizeCircularWheelPosition(type);
      state.isProgrammaticScroll[type] = false;
      updateWheelVisualState(type, { playSound: false });
    }, 220));
    return;
  }

  wheel.scrollTop = top;
  if (CIRCULAR_TYPES.has(type)) normalizeCircularWheelPosition(type);
  state.isProgrammaticScroll[type] = false;
  updateWheelVisualState(type, { playSound: false });
}

function updateWheelVisualState(type, { playSound = true } = {}) {
  const wheel = els[`${type}Wheel`];
  const items = wheel.querySelectorAll('.wheel-item');
  if (!items.length) return undefined;

  const rawIndex = Math.round(wheel.scrollTop / ITEM_HEIGHT);
  const clampedIndex = Math.max(0, Math.min(rawIndex, items.length - 1));
  items.forEach((item, itemIndex) => {
    item.classList.toggle('active', itemIndex === clampedIndex);
  });

  const activeItem = items[clampedIndex];
  const selectedValue = activeItem ? Number(activeItem.dataset.value) : undefined;
  const previousValue = state.lastActiveValues[type];

  if (
    playSound
    && !state.isProgrammaticScroll[type]
    && selectedValue !== undefined
    && previousValue !== null
    && selectedValue !== previousValue
  ) {
    playWheelTick();
  }

  state.lastActiveValues[type] = selectedValue;
  if (selectedValue !== undefined) state.draft[type] = selectedValue;
  return selectedValue;
}

function refreshDaysWheelIfNeeded() {
  const maxDay = daysInMonth(state.draft.year, state.draft.month);
  if (state.baseWheelValues.day.length !== maxDay) {
    clampDraftDay();
    createWheelItems('day', Array.from({ length: maxDay }, (_, i) => i + 1));
    scrollWheelToValue('day', state.draft.day, false);
    return;
  }
  updateWheelVisualState('day', { playSound: false });
}

function scheduleDependentWheelRefresh() {
  clearTimeout(state.wheelRefreshTimers.get('day'));
  state.wheelRefreshTimers.set('day', setTimeout(() => {
    refreshDaysWheelIfNeeded();
  }, 90));
}

function settleWheel(type, smooth = false) {
  clearTimeout(state.wheelSettleTimers.get(type));
  state.wheelSettleTimers.set(type, setTimeout(() => {
    const selectedValue = state.draft[type];
    scrollWheelToValue(type, selectedValue, smooth);
    if (type === 'month' || type === 'year') {
      refreshDaysWheelIfNeeded();
      scrollWheelToValue('day', state.draft.day, false);
    }
  }, 110));
}

function handleWheelScroll(type) {
  updateWheelVisualState(type);
  if (state.isProgrammaticScroll[type]) return;
  if (type === 'month' || type === 'year') scheduleDependentWheelRefresh();
  settleWheel(type, false);
}

function commitDraftDate() {
  clampDraftDay();
  const birthDate = makeDate(state.draft.year, state.draft.month, state.draft.day);
  if (!birthDate) {
    setError('Не удалось собрать корректную дату.');
    return;
  }
  state.selectedDate = birthDate;
  els.selectedDateText.textContent = formatDisplayDate(state.draft.day, state.draft.month, state.draft.year);
  closeModal();
  playSoftTone('confirm');
  showDayprintResult(state.selectedDate, { reveal: true });
}

if (els.nameInput) {
  els.nameInput.addEventListener('input', () => updateStoredName(els.nameInput.value));
  els.nameInput.addEventListener('blur', () => updateStoredName(els.nameInput.value));
}

els.form.addEventListener('submit', (event) => {
  event.preventDefault();
  if (!state.selectedDate) {
    setError('Сначала выбери дату рождения через крутилки.');
    openModal();
    return;
  }
  showDayprintResult(state.selectedDate, { reveal: true });
});

els.pickerTrigger.addEventListener('click', () => { ensureAudioContext(); openModal(); });
els.resetBtn.addEventListener('click', () => { ensureAudioContext(); resetDateSelection(); });
els.okBtn.addEventListener('click', () => { ensureAudioContext(); commitDraftDate(); });
els.savePhotosBtn.addEventListener('click', saveCardToPhotos);
els.shareCardBtn.addEventListener('click', shareResultCard);
if (els.copySummaryBtn) els.copySummaryBtn.addEventListener('click', copyResultSummary);
els.downloadFileBtn.addEventListener('click', downloadResultCard);
els.soundToggle.addEventListener('click', () => { ensureAudioContext(); toggleSound(); });
els.closeButtons.forEach((button) => button.addEventListener('click', closeModal));
els.modal.addEventListener('click', (event) => {
  if (event.target.hasAttribute('data-close-modal')) closeModal();
});

els.quickYearButtons.forEach((button) => {
  button.addEventListener('click', () => {
    const year = Number(button.dataset.quickYear);
    const currentYear = new Date().getFullYear();
    if (!Number.isFinite(year) || year < 1900 || year > currentYear) return;
    ensureAudioContext();
    state.draft.year = year;
    clampDraftDay();
    refreshDaysWheelIfNeeded();
    scrollWheelToValue('year', year, false);
    scrollWheelToValue('day', state.draft.day, false);
    updateGoldSeals(null);
    playSoftTone('tick');
  });
});

['day', 'month', 'year'].forEach((type) => {
  const wheel = els[`${type}Wheel`];
  wheel.addEventListener('scroll', () => handleWheelScroll(type), { passive: true });
  wheel.addEventListener('pointerdown', () => { ensureAudioContext(); }, { passive: true });
  wheel.addEventListener('touchstart', () => { ensureAudioContext(); }, { passive: true });
  wheel.addEventListener('click', (event) => {
    const button = event.target.closest('.wheel-item');
    if (!button) return;
    const value = Number(button.dataset.value);
    state.draft[type] = value;
    if (type === 'month' || type === 'year') refreshDaysWheelIfNeeded();
    scrollWheelToValue(type, value, false);
    updateGoldSeals(null);
    playSoftTone('tick');
  });
  wheel.addEventListener('keydown', (event) => {
    const item = event.target.closest('.wheel-item');
    if (!item) return;
    if (event.key !== 'Enter' && event.key !== ' ') return;
    event.preventDefault();
    const value = Number(item.dataset.value);
    state.draft[type] = value;
    if (type === 'month' || type === 'year') refreshDaysWheelIfNeeded();
    scrollWheelToValue(type, value, false);
    updateGoldSeals(null);
    playSoftTone('tick');
  });
});

window.addEventListener('keydown', (event) => {
  if (event.key === 'Escape' && !els.modal.classList.contains('hidden')) closeModal();
});

window.addEventListener('DOMContentLoaded', () => {
  updateSoundToggle();
  state.displayName = formatDisplayName(safeStorage.get(NAME_STORAGE_KEY) || '');
  if (els.nameInput) els.nameInput.value = state.displayName;
  updateIdentityBlocks(null);
  updateSignBlocks(null);
  const saved = parseSavedDate(safeStorage.get('dayprint:lastDate'));
  const now = new Date();
  if (saved) {
    state.selectedDate = makeDate(saved.year, saved.month, saved.day);
    state.draft = { ...saved };
  } else {
    state.draft = { day: now.getDate(), month: now.getMonth() + 1, year: now.getFullYear() };
  }

  if (state.selectedDate) {
    els.selectedDateText.textContent = formatDisplayDate(state.draft.day, state.draft.month, state.draft.year);
    renderResult(state.selectedDate);
  } else {
    updateGoldSeals(null);
    els.selectedDateText.textContent = 'Введите число, месяц, год рождения';
  }

  if ('serviceWorker' in navigator) {
    navigator.serviceWorker.register('./sw.js').catch(() => {});
  }
});

let lastTouchEnd = 0;
document.addEventListener('touchend', (event) => {
  const now = Date.now();
  const target = event.target instanceof Element ? event.target : null;
  const isEditable = Boolean(target?.closest('input, textarea, [contenteditable="true"]'));
  if (!isEditable && now - lastTouchEnd <= 300 && event.cancelable) {
    event.preventDefault();
  }
  lastTouchEnd = now;
}, { passive: false });

document.addEventListener('dblclick', (event) => {
  event.preventDefault();
}, { passive: false });
