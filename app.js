
import createLifeVault from './lifevault.js';

const $ = id => document.getElementById(id);

let api = null;
let language = localStorage.getItem('lv-language') || 'en';
let activities = [];

const estimates = new Map();
const timerStarts = new Map();
const timerBases = new Map();

let calendarMonth = new Date();
let selectedDate = dateKey(new Date());
let editingScheduleActivity = null;

const messages = {
  en: {
    brandSubtitle: 'PERSONAL COMMAND CENTER',
    workspace: 'WORKSPACE',
    dashboard: 'Dashboard',
    activities: 'Activities',
    calendar: 'Calendar',
    analytics: 'Analytics',
    settings: 'Settings',
    preferences: 'PREFERENCES',
    smallSteps: 'Small steps matter.',
    consistency: 'Build consistency. Make progress every day.',
    version: 'LifeVault 2.0 · Version 2.0',
    personalSpace: 'YOUR PERSONAL SPACE',
    yourProgress: 'YOUR TIME. YOUR PROGRESS.',
    toggleTheme: 'Toggle theme',
    timeProgress: 'PERSONAL TIME & PROGRESS',
    makeToday: 'Make today count.',
    focusedSessions: 'Every focused session brings you closer to your goals.',
    createActivity: '＋ Create an activity',
    totalActivities: 'Total activities',
    completed: 'Completed',
    timeInvested: 'Time invested',
    goalsInVault: 'Goals in your vault',
    goalsAchieved: 'Goals achieved',
    timeGrowing: 'Time spent growing',
    progressStarts: 'Your progress starts here',
    createTrackWatch: 'Create an activity, track your time and watch your progress grow.',
    viewActivities: 'View activities →',
    yourRoutine: 'YOUR ROUTINE',
    myActivities: 'My activities',
    manageGoals: 'Manage goals, sessions and progress.',
    addActivity: '＋ Add activity',
    emptyActivities: 'Your activities will appear here. Add your first goal to begin.',
    analyticsWorkspace: 'Your analytics workspace',
    analyticsDescription: 'Activity insights, time distribution and progress charts will be connected to your saved data in the next step.',
    personalize: 'PERSONALIZE YOUR SPACE',
    appearance: 'Appearance',
    chooseTheme: 'Choose the theme that feels right for you.',
    toggleThemeButton: '☼ Toggle light / dark theme',
    language: 'Language',
    chooseLanguage: 'Choose the language for the entire application.',
    newActivity: 'New activity',
    activityName: 'Activity name',
    namePlaceholder: 'e.g. Read Atomic Habits',
    activityType: 'Activity type',
    reading: 'Reading',
    learning: 'Learning',
    general: 'General',
    totalPages: 'Total pages',
    targetHours: 'Target hours',
    currentPage: 'Current page',
    availableHours: 'Available hours per day',
    daysPerWeek: 'Days per week',
    energyLevel: 'Energy level',
    low: 'Low',
    medium: 'Medium',
    high: 'High',
    create: 'Create activity',
    start: 'Start',
    pause: 'Pause',
    resume: 'Resume',
    stop: 'Stop',
    updatePages: 'Update pages',
    complete: 'Complete',
    estimate: 'Estimate',
    schedule: 'Schedule',
    notStarted: 'Not started',
    running: 'Running',
    paused: 'Paused',
    stopped: 'Stopped',
    completedStatus: 'Completed',
    readingSpeed: 'Reading pace (minutes per page):',
    currentPagePrompt: 'Current page (0–{target})',
    validSpeed: 'Enter a valid pace greater than 0 minutes per page.',
    estimateResult: 'Estimated remaining time: {days} calendar days.',
    estimateHours: 'Estimated remaining time: {days} days.',
    checkDetails: 'Please check the activity details.',
    loadError: 'Could not load the WebAssembly module. Build web/lifevault.js using the README instructions.',
    hoursShort: 'h',

    calendarEyebrow: 'PLAN YOUR ROUTINE',
    calendarDescription: 'Choose comfortable days and times for your activities.',
    scheduledDay: 'Scheduled activity',
    selectedDate: 'Selected date',
    chooseDate: 'Choose a date on the calendar.',
    noScheduledActivities: 'No activities scheduled for this date.',
    manageSchedules: 'Manage your schedules',
    scheduleInstructions: 'Set recurring days and reminder times from your activity cards.',
    scheduleActivity: 'Schedule activity',
    reminderTime: 'Reminder time',
    repeatDays: 'Repeat on these days',
    monday: 'Monday',
    tuesday: 'Tuesday',
    wednesday: 'Wednesday',
    thursday: 'Thursday',
    friday: 'Friday',
    saturday: 'Saturday',
    sunday: 'Sunday',
    startDate: 'Start date',
    reminderEnabled: 'Enable this schedule and reminder',
    saveSchedule: 'Save schedule',
    notifications: 'Notifications',
    notificationDescription: 'Allow LifeVault to send activity reminders.',
    enableNotifications: 'Enable notifications',
    notificationsEnabled: 'Browser notifications are enabled.',
    notificationsDenied: 'Notifications were blocked. Change your browser site permissions.',
    notificationsUnsupported: 'This browser does not support notifications.',
    notificationsNotEnabled: 'Notifications are not enabled yet.',
    scheduleSaved: 'Schedule saved.',
    scheduleRemoved: 'Schedule removed.',
    selectDay: 'Select at least one weekday.',
    noSchedules: 'You have not created any schedules yet.',
    remove: 'Remove',
    edit: 'Edit',
    reminderFor: 'Reminder for {name}',
    scheduledAt: 'Scheduled at {time}',
    today: 'Today',
    monthDays: ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat']
  },

  pt: {
    brandSubtitle: 'CENTRAL DE COMANDO PESSOAL',
    workspace: 'ESPAÇO DE TRABALHO',
    dashboard: 'Painel',
    activities: 'Atividades',
    calendar: 'Calendário',
    analytics: 'Análises',
    settings: 'Configurações',
    preferences: 'PREFERÊNCIAS',
    smallSteps: 'Pequenos passos importam.',
    consistency: 'Crie consistência. Progrida todos os dias.',
    version: 'LifeVault 2.0 · Versão 2.0',
    personalSpace: 'SEU ESPAÇO PESSOAL',
    yourProgress: 'SEU TEMPO. SEU PROGRESSO.',
    toggleTheme: 'Alternar tema',
    timeProgress: 'TEMPO E PROGRESSO PESSOAL',
    makeToday: 'Faça o dia de hoje valer a pena.',
    focusedSessions: 'Cada sessão de foco aproxima você dos seus objetivos.',
    createActivity: '＋ Criar atividade',
    totalActivities: 'Total de atividades',
    completed: 'Concluídas',
    timeInvested: 'Tempo investido',
    goalsInVault: 'Metas no seu espaço',
    goalsAchieved: 'Metas alcançadas',
    timeGrowing: 'Tempo dedicado ao seu crescimento',
    progressStarts: 'Seu progresso começa aqui',
    createTrackWatch: 'Crie uma atividade, acompanhe seu tempo e veja seu progresso crescer.',
    viewActivities: 'Ver atividades →',
    yourRoutine: 'SUA ROTINA',
    myActivities: 'Minhas atividades',
    manageGoals: 'Gerencie metas, sessões e progresso.',
    addActivity: '＋ Adicionar atividade',
    emptyActivities: 'Suas atividades aparecerão aqui. Adicione sua primeira meta para começar.',
    analyticsWorkspace: 'Seu espaço de análises',
    analyticsDescription: 'Informações sobre atividades, distribuição de tempo e gráficos de progresso serão conectados aos seus dados salvos na próxima etapa.',
    personalize: 'PERSONALIZE SEU ESPAÇO',
    appearance: 'Aparência',
    chooseTheme: 'Escolha o tema ideal para você.',
    toggleThemeButton: '☼ Alternar tema claro / escuro',
    language: 'Idioma',
    chooseLanguage: 'Escolha o idioma de todo o aplicativo.',
    newActivity: 'Nova atividade',
    activityName: 'Nome da atividade',
    namePlaceholder: 'Ex.: Ler Hábitos Atômicos',
    activityType: 'Tipo de atividade',
    reading: 'Leitura',
    learning: 'Aprendizado',
    general: 'Geral',
    totalPages: 'Total de páginas',
    targetHours: 'Meta de horas',
    currentPage: 'Página atual',
    availableHours: 'Horas disponíveis por dia',
    daysPerWeek: 'Dias por semana',
    energyLevel: 'Nível de energia',
    low: 'Baixo',
    medium: 'Médio',
    high: 'Alto',
    create: 'Criar atividade',
    start: 'Iniciar',
    pause: 'Pausar',
    resume: 'Retomar',
    stop: 'Parar',
    updatePages: 'Atualizar páginas',
    complete: 'Concluir',
    estimate: 'Estimar',
    schedule: 'Agendar',
    notStarted: 'Não iniciada',
    running: 'Em andamento',
    paused: 'Pausada',
    stopped: 'Interrompida',
    completedStatus: 'Concluída',
    readingSpeed: 'Ritmo de leitura (minutos por página):',
    currentPagePrompt: 'Página atual (0–{target})',
    validSpeed: 'Insira um ritmo válido, maior que 0 minutos por página.',
    estimateResult: 'Tempo restante estimado: {days} dias corridos.',
    estimateHours: 'Tempo restante estimado: {days} dias.',
    checkDetails: 'Verifique os dados da atividade.',
    loadError: 'Não foi possível carregar o módulo WebAssembly. Compile web/lifevault.js seguindo as instruções do README.',
    hoursShort: 'h',

    calendarEyebrow: 'PLANEJE SUA ROTINA',
    calendarDescription: 'Escolha dias e horários confortáveis para suas atividades.',
    scheduledDay: 'Atividade agendada',
    selectedDate: 'Data selecionada',
    chooseDate: 'Escolha uma data no calendário.',
    noScheduledActivities: 'Nenhuma atividade agendada para esta data.',
    manageSchedules: 'Gerencie seus horários',
    scheduleInstructions: 'Defina dias recorrentes e horários de lembrete nos cartões de atividades.',
    scheduleActivity: 'Agendar atividade',
    reminderTime: 'Horário do lembrete',
    repeatDays: 'Repetir nestes dias',
    monday: 'Segunda-feira',
    tuesday: 'Terça-feira',
    wednesday: 'Quarta-feira',
    thursday: 'Quinta-feira',
    friday: 'Sexta-feira',
    saturday: 'Sábado',
    sunday: 'Domingo',
    startDate: 'Data de início',
    reminderEnabled: 'Ativar este agendamento e lembrete',
    saveSchedule: 'Salvar agendamento',
    notifications: 'Notificações',
    notificationDescription: 'Permita que o LifeVault envie lembretes de atividades.',
    enableNotifications: 'Ativar notificações',
    notificationsEnabled: 'As notificações do navegador estão ativadas.',
    notificationsDenied: 'As notificações foram bloqueadas. Altere as permissões do site no navegador.',
    notificationsUnsupported: 'Este navegador não oferece suporte a notificações.',
    notificationsNotEnabled: 'As notificações ainda não estão ativadas.',
    scheduleSaved: 'Agendamento salvo.',
    scheduleRemoved: 'Agendamento removido.',
    selectDay: 'Selecione pelo menos um dia da semana.',
    noSchedules: 'Você ainda não criou nenhum agendamento.',
    remove: 'Remover',
    edit: 'Editar',
    reminderFor: 'Lembrete para {name}',
    scheduledAt: 'Agendado para {time}',
    today: 'Hoje',
    monthDays: ['Dom', 'Seg', 'Ter', 'Qua', 'Qui', 'Sex', 'Sáb']
  }
};

function t(key, values = {}) {
  let result = messages[language][key] ?? messages.en[key] ?? key;

  if (Array.isArray(result)) return result;

  Object.entries(values).forEach(([name, value]) => {
    result = result.replaceAll(`{${name}}`, String(value));
  });

  return result;
}

// Date helpers use local time, not UTC.
function dateKey(date) {
  const year = date.getFullYear();
  const month = String(date.getMonth() + 1).padStart(2, '0');
  const day = String(date.getDate()).padStart(2, '0');
  return `${year}-${month}-${day}`;
}

function parseDate(key) {
  const [year, month, day] = key.split('-').map(Number);
  return new Date(year, month - 1, day);
}

function formatDate(key) {
  return parseDate(key).toLocaleDateString(
    language === 'pt' ? 'pt-BR' : 'en-US',
    { weekday: 'long', year: 'numeric', month: 'long', day: 'numeric' }
  );
}

// Schedule data is stored separately from the C activity data.
function getSchedules() {
  try {
    const saved = JSON.parse(localStorage.getItem('lv-schedules') || '[]');
    return Array.isArray(saved) ? saved : [];
  } catch {
    return [];
  }
}

function saveSchedules(schedules) {
  localStorage.setItem('lv-schedules', JSON.stringify(schedules));
}

function applyLanguage() {
  document.documentElement.lang = language === 'pt' ? 'pt-BR' : 'en';

  document.querySelectorAll('[data-i18n]').forEach(element => {
    const key = element.dataset.i18n;
    element.textContent = t(key);
  });

  document.querySelectorAll('[data-i18n-placeholder]').forEach(element => {
    element.placeholder = t(element.dataset.i18nPlaceholder);
  });

  document.querySelectorAll('[data-i18n-title]').forEach(element => {
    element.title = t(element.dataset.i18nTitle);
  });

  const selector = $('languageSelect');
  if (selector) selector.value = language;

  const activePage = document.querySelector('.page.active');
  if (activePage) {
    $('pageTitle').textContent = t(activePage.id.replace('page-', ''));
  }

  // Translate the weekday headings in the calendar.
  const weekdayContainer = $('calendarWeekdays');
  if (weekdayContainer) {
    weekdayContainer.querySelectorAll('span').forEach((span, index) => {
      span.textContent = t('monthDays')[index];
    });
  }

  $('type').dispatchEvent(new Event('change'));

  render(false);
  renderCalendar();
  updateNotificationStatus();
}

function changeLanguage(value) {
  language = value === 'pt' ? 'pt' : 'en';
  localStorage.setItem('lv-language', language);
  applyLanguage();
}

async function boot() {
  api = await createLifeVault();

  try {
    const FS = api.FS;
    FS.mkdir('/persist');
    FS.mount(api.IDBFS, {}, '/persist');

    await new Promise((resolve, reject) => {
      FS.syncfs(true, error => error ? reject(error) : resolve());
    });
  } catch (error) {
    console.info('Persistent filesystem unavailable; using in-memory storage.', error);
  }

  api.ccall('lv_init', 'void', ['string'], ['/persist/lifevault2.dat']);

  getActivities().forEach(activity => {
    if (activity.status === 1) {
      timerBases.set(activity.i, activity.elapsed);
      timerStarts.set(activity.i, Date.now());
    }
  });

  applyLanguage();
  render();
  renderCalendar();
}

const call = (name, ret = 'number', args = [], vals = []) =>
  api.ccall(name, ret, args, vals);

function getActivities() {
  const count = call('lv_count');
  const result = [];

  for (let i = 0; i < count; i++) {
    result.push({
      i,
      name: api.UTF8ToString(call('lv_get_name', 'number', ['number'], [i])),
      type: call('lv_get_type', 'number', ['number'], [i]),
      status: call('lv_get_status', 'number', ['number'], [i]),
      target: call('lv_get_target', 'number', ['number'], [i]),
      progress: call('lv_get_progress', 'number', ['number'], [i]),
      elapsed: call('lv_get_elapsed', 'number', ['number'], [i])
    });
  }

  return result;
}

function fmt(seconds) {
  seconds = Math.max(0, Math.floor(seconds));

  return `${String(Math.floor(seconds / 3600)).padStart(2, '0')}:` +
    `${String(Math.floor(seconds % 3600 / 60)).padStart(2, '0')}:` +
    `${String(seconds % 60).padStart(2, '0')}`;
}

function liveElapsed(activity) {
  if (activity.status !== 1) return activity.elapsed;

  if (!timerStarts.has(activity.i)) {
    timerBases.set(activity.i, activity.elapsed);
    timerStarts.set(activity.i, Date.now());
  }

  return (timerBases.get(activity.i) ?? activity.elapsed) +
    (Date.now() - timerStarts.get(activity.i)) / 1000;
}

// Reading pace is stored in minutes per page.
// Default: 3 minutes per page.
function readingMinutesPerPage() {
  const saved = Number(localStorage.getItem('lv-reading-minutes-per-page'));
  return Number.isFinite(saved) && saved > 0 ? saved : 3;
}

function percentage(activity, elapsed) {
  if (activity.type === 1) {
    const minutesPerPage = readingMinutesPerPage();
    const estimatedPages = elapsed / 60 / minutesPerPage;
    const pagesRead = Math.max(activity.progress, estimatedPages);

    return activity.target > 0
      ? Math.min(100, Math.max(0, pagesRead / activity.target * 100))
      : 0;
  }

  return activity.target > 0
    ? Math.min(100, Math.max(0, elapsed / 3600 / activity.target * 100))
    : 0;
}

function statusText(status) {
  return [
    t('notStarted'),
    t('running'),
    t('paused'),
    t('stopped'),
    t('completedStatus')
  ][status] || '';
}

function typeText(type) {
  return ['', t('reading'), t('learning'), t('general')][type] || '';
}

function openScheduleDialog(activity) {
  editingScheduleActivity = activity.i;

  const schedules = getSchedules();
  const existing = schedules.find(item => item.activityIndex === activity.i);

  $('scheduleActivityName').textContent = activity.name;
  $('reminderTime').value = existing?.time || '17:00';
  $('scheduleStartDate').value = existing?.startDate || dateKey(new Date());
  $('scheduleEnabled').checked = existing ? existing.enabled !== false : true;

  document.querySelectorAll('#scheduleDays input[type="checkbox"]').forEach(box => {
    box.checked = existing ? existing.days.includes(Number(box.value)) : false;
  });

  $('scheduleDialog').showModal();
}

function render(save = true) {
  if (!api) return;

  activities = getActivities();

  $('total').textContent = activities.length;
  $('completed').textContent = call('lv_completed_count');

  const totalElapsed = activities.reduce(
    (sum, activity) => sum + liveElapsed(activity),
    0
  );

  $('hours').textContent = (totalElapsed / 3600).toFixed(1) + t('hoursShort');

  const root = $('activities');
  root.replaceChildren();

  if (!activities.length) {
    const empty = document.createElement('p');
    empty.className = 'empty';
    empty.textContent = t('emptyActivities');
    root.append(empty);
  }

  activities.forEach(activity => {
    const elapsed = liveElapsed(activity);
    const percent = percentage(activity, elapsed);

    const card = document.createElement('article');
    card.className = 'activity';

    const top = document.createElement('div');
    top.className = 'activity-top';

    const info = document.createElement('div');

    const heading = document.createElement('h3');
    heading.textContent = activity.name;

    const sub = document.createElement('div');
    sub.className = 'muted';
    sub.dataset.activityTimer = activity.i;
    sub.textContent =
      `${typeText(activity.type)} · ${fmt(elapsed)} · ${percent.toFixed(1)}%`;

    const estimateLine = document.createElement('div');
    estimateLine.className = 'muted estimate-line';
    estimateLine.style.marginTop = '7px';
    estimateLine.textContent = estimates.get(activity.i) || '';

    info.append(heading, sub, estimateLine);

    const status = document.createElement('span');
    status.className = 'status';
    status.textContent = statusText(activity.status);

    top.append(info, status);

    const bar = document.createElement('div');
    bar.className = 'bar';

    const fill = document.createElement('span');
    fill.dataset.activityFill = activity.i;
    fill.style.width = percent + '%';
    bar.append(fill);

    const actions = document.createElement('div');
    actions.className = 'actions';

    function addButton(label, callback) {
      const button = document.createElement('button');
      button.textContent = t(label);

      button.addEventListener('click', () => {
        callback();
        render();
        renderCalendar();
      });

      actions.append(button);
    }

    if (activity.status === 0) {
      addButton('start', () => {
        call('lv_start', 'number', ['number'], [activity.i]);
        timerBases.set(activity.i, activity.elapsed);
        timerStarts.set(activity.i, Date.now());
      });
    }

    if (activity.status === 1) {
      addButton('pause', () => {
        call('lv_pause', 'number', ['number'], [activity.i]);
        timerStarts.delete(activity.i);
        timerBases.delete(activity.i);
      });
    }

    if (activity.status === 2 || activity.status === 3) {
      addButton('resume', () => {
        call('lv_resume', 'number', ['number'], [activity.i]);
        timerBases.set(activity.i, activity.elapsed);
        timerStarts.set(activity.i, Date.now());
      });
    }

    if (activity.status !== 4) {
      addButton('stop', () => {
        call('lv_stop', 'number', ['number'], [activity.i]);
        timerStarts.delete(activity.i);
        timerBases.delete(activity.i);
      });
    }

    if (activity.type === 1 && activity.status !== 4) {
      addButton('updatePages', () => {
        const value = prompt(
          t('currentPagePrompt', { target: activity.target }),
          activity.progress
        );

        if (value !== null && value.trim() !== '') {
          call(
            'lv_update_progress',
            'number',
            ['number', 'number'],
            [activity.i, Number(value)]
          );
        }
      });
    }

    if (activity.status !== 4) {
      addButton('complete', () => {
        call('lv_complete', 'number', ['number'], [activity.i]);
        timerStarts.delete(activity.i);
        timerBases.delete(activity.i);
      });
    }

    addButton('estimate', () => {
      let speed = 0;

      if (activity.type === 1) {
        const enteredPace = prompt(
          t('readingSpeed'),
          String(readingMinutesPerPage())
        );

        if (enteredPace === null) return;

        const minutesPerPage = Number(enteredPace);

        if (!Number.isFinite(minutesPerPage) || minutesPerPage <= 0) {
          estimates.set(activity.i, t('validSpeed'));
          render(false);
          return;
        }

        localStorage.setItem(
          'lv-reading-minutes-per-page',
          String(minutesPerPage)
        );

        speed = 60 / minutesPerPage;
      }

      const days = call(
        'lv_estimate_days',
        'number',
        ['number', 'number'],
        [activity.i, speed]
      );

      if (days < 0) {
        estimates.set(activity.i, t('validSpeed'));
      } else {
        estimates.set(
          activity.i,
          t(
            activity.type === 1 ? 'estimateResult' : 'estimateHours',
            { days: Math.ceil(days) }
          )
        );
      }
    });

    // New schedule button.
    addButton('schedule', () => openScheduleDialog(activity));

    card.append(top, bar, actions);
    root.append(card);
  });

  if (save) {
    try {
      api.FS.syncfs(false, () => {});
    } catch (error) {
      console.info('Could not synchronize storage.', error);
    }
  }
}

// Update only the timer text and progress bars each second.
function updateLiveTimers() {
  if (!api) return;

  activities = getActivities();

  const totalElapsed = activities.reduce(
    (sum, activity) => sum + liveElapsed(activity),
    0
  );

  $('hours').textContent =
    (totalElapsed / 3600).toFixed(1) + t('hoursShort');

  activities.forEach(activity => {
    const elapsed = liveElapsed(activity);
    const percent = percentage(activity, elapsed);

    const timer = document.querySelector(
      `[data-activity-timer="${activity.i}"]`
    );

    const fill = document.querySelector(
      `[data-activity-fill="${activity.i}"]`
    );

    if (timer) {
      timer.textContent =
        `${typeText(activity.type)} · ${fmt(elapsed)} · ${percent.toFixed(1)}%`;
    }

    if (fill) fill.style.width = percent + '%';
  });
}

// Calendar rendering.
function renderCalendar() {
  const grid = $('calendarGrid');
  if (!grid) return;

  const year = calendarMonth.getFullYear();
  const month = calendarMonth.getMonth();

  $('calendarMonth').textContent = calendarMonth.toLocaleDateString(
    language === 'pt' ? 'pt-BR' : 'en-US',
    { month: 'long', year: 'numeric' }
  );

  grid.replaceChildren();

  const firstWeekday = new Date(year, month, 1).getDay();
  const daysInMonth = new Date(year, month + 1, 0).getDate();

  const schedules = getSchedules();
  const todayKey = dateKey(new Date());

  for (let i = 0; i < firstWeekday; i++) {
    const blank = document.createElement('div');
    blank.setAttribute('aria-hidden', 'true');
    grid.append(blank);
  }

  for (let day = 1; day <= daysInMonth; day++) {
    const key = dateKey(new Date(year, month, day));
    const weekday = new Date(year, month, day).getDay();

    const matching = schedules.filter(schedule =>
      schedule.enabled !== false &&
      schedule.days.includes(weekday) &&
      key >= schedule.startDate
    );

    const button = document.createElement('button');
    button.type = 'button';
    button.className = 'calendar-day';

    if (key === selectedDate) button.classList.add('selected');
    if (key === todayKey) button.classList.add('today');

    button.setAttribute('aria-label', formatDate(key));

    const number = document.createElement('span');
    number.className = 'calendar-day-number';
    number.textContent = day;
    button.append(number);

    if (matching.length) {
      const dots = document.createElement('span');
      dots.className = 'calendar-day-dots';

      const dot = document.createElement('span');
      dots.append(dot);
      button.append(dots);
    }

    button.addEventListener('click', () => {
      selectedDate = key;
      renderCalendar();
    });

    grid.append(button);
  }

  renderCalendarEvents();
  renderScheduleOverview();
}

function schedulesForDate(key) {
  const date = parseDate(key);
  const weekday = date.getDay();

  return getSchedules().filter(schedule =>
    schedule.enabled !== false &&
    schedule.days.includes(weekday) &&
    key >= schedule.startDate
  );
}

function renderCalendarEvents() {
  const root = $('calendarEvents');
  if (!root) return;

  $('selectedDateLabel').textContent = formatDate(selectedDate);
  root.replaceChildren();

  const schedules = schedulesForDate(selectedDate);
  activities = api ? getActivities() : activities;

  const validSchedules = schedules
    .map(schedule => ({
      schedule,
      activity: activities.find(item => item.i === schedule.activityIndex)
    }))
    .filter(item => item.activity)
    .sort((a, b) => a.schedule.time.localeCompare(b.schedule.time));

  if (!validSchedules.length) {
    const empty = document.createElement('p');
    empty.className = 'empty';
    empty.textContent = t('noScheduledActivities');
    root.append(empty);
    return;
  }

  validSchedules.forEach(({ schedule, activity }) => {
    const event = document.createElement('div');
    event.className = 'calendar-event';

    const heading = document.createElement('strong');
    heading.textContent = activity.name;

    const detail = document.createElement('p');
    detail.textContent = t('scheduledAt', { time: schedule.time });

    event.append(heading, detail);
    root.append(event);
  });
}

function renderScheduleOverview() {
  const root = $('scheduleOverview');
  if (!root) return;

  root.replaceChildren();

  const schedules = getSchedules();
  activities = api ? getActivities() : activities;

  const validSchedules = schedules
    .map(schedule => ({
      schedule,
      activity: activities.find(item => item.i === schedule.activityIndex)
    }))
    .filter(item => item.activity);

  if (!validSchedules.length) {
    const empty = document.createElement('p');
    empty.className = 'empty';
    empty.textContent = t('noSchedules');
    root.append(empty);
    return;
  }

  validSchedules.forEach(({ schedule, activity }) => {
    const card = document.createElement('div');
    card.className = 'calendar-event';

    const heading = document.createElement('strong');
    heading.textContent = activity.name;

    const days = schedule.days
      .map(day => t([
        'sunday', 'monday', 'tuesday', 'wednesday',
        'thursday', 'friday', 'saturday'
      ][day]))
      .join(', ');

    const detail = document.createElement('p');
    detail.textContent =
      `${schedule.time} · ${days} · ${schedule.enabled ? t('reminderEnabled') : t('notStarted')}`;

    const actions = document.createElement('div');
    actions.className = 'actions';

    const edit = document.createElement('button');
    edit.textContent = t('edit');
    edit.addEventListener('click', () => openScheduleDialog(activity));

    const remove = document.createElement('button');
    remove.textContent = t('remove');
    remove.addEventListener('click', () => {
      const updated = getSchedules().filter(
        item => item.activityIndex !== activity.i
      );

      saveSchedules(updated);
      renderCalendar();
    });

    actions.append(edit, remove);
    card.append(heading, detail, actions);
    root.append(card);
  });
}

// Save a schedule.
$('scheduleForm').addEventListener('submit', event => {
  event.preventDefault();

  const days = Array.from(
    document.querySelectorAll('#scheduleDays input[type="checkbox"]:checked')
  ).map(box => Number(box.value));

  if (!days.length) {
    alert(t('selectDay'));
    return;
  }

  const schedule = {
    activityIndex: editingScheduleActivity,
    time: $('reminderTime').value,
    days,
    startDate: $('scheduleStartDate').value,
    enabled: $('scheduleEnabled').checked
  };

  const schedules = getSchedules().filter(
    item => item.activityIndex !== editingScheduleActivity
  );

  schedules.push(schedule);
  saveSchedules(schedules);

  $('scheduleDialog').close();
  renderCalendar();
});

// Calendar month navigation.
$('previousMonth').addEventListener('click', () => {
  calendarMonth = new Date(
    calendarMonth.getFullYear(),
    calendarMonth.getMonth() - 1,
    1
  );
  renderCalendar();
});

$('nextMonth').addEventListener('click', () => {
  calendarMonth = new Date(
    calendarMonth.getFullYear(),
    calendarMonth.getMonth() + 1,
    1
  );
  renderCalendar();
});

$('closeSchedule').addEventListener('click', () => {
  $('scheduleDialog').close();
});

// Navigation.
const pageNames = {
  dashboard: 'dashboard',
  activities: 'activities',
  calendar: 'calendar',
  analytics: 'analytics',
  settings: 'settings'
};

function showPage(page) {
  if (!pageNames[page]) return;

  document.querySelectorAll('.page').forEach(section => {
    section.classList.toggle('active', section.id === 'page-' + page);
  });

  document.querySelectorAll('.nav-item').forEach(button => {
    button.classList.toggle('active', button.dataset.nav === page);
  });

  $('pageTitle').textContent = t(pageNames[page]);

  if (page === 'calendar') renderCalendar();
}

document.querySelectorAll('[data-nav]').forEach(button => {
  button.addEventListener('click', event => {
    event.preventDefault();
    showPage(button.dataset.nav);
  });
});

// Activity dialog.
$('new').addEventListener('click', () => $('activityDialog').showModal());
$('dashboardNew').addEventListener('click', () => $('activityDialog').showModal());
$('close').addEventListener('click', () => $('activityDialog').close());

$('type').addEventListener('change', () => {
  const isReading = $('type').value === '1';

  $('targetLabelText').textContent = t(
    isReading ? 'totalPages' : 'targetHours'
  );

  $('progressLabel').hidden = !isReading;
});

$('activityForm').addEventListener('submit', event => {
  event.preventDefault();

  const type = Number($('type').value);
  const target = Number($('target').value);
  const progress = type === 1 ? Number($('progress').value) : 0;

  const result = call(
    'lv_add',
    'number',
    ['string', 'number', 'number', 'number', 'number', 'number', 'number'],
    [
      $('name').value,
      type,
      target,
      progress,
      Number($('daily').value),
      Number($('days').value),
      Number($('energy').value)
    ]
  );

  if (result < 0) {
    alert(t('checkDetails'));
    return;
  }

  $('activityForm').reset();
  $('type').value = '1';
  $('type').dispatchEvent(new Event('change'));
  $('activityDialog').close();

  render();
  renderCalendar();
});

// Language selector.
$('languageSelect').addEventListener('change', event => {
  changeLanguage(event.target.value);
});

// Theme.
function toggleTheme() {
  document.documentElement.classList.toggle('light');

  localStorage.setItem(
    'lv-theme',
    document.documentElement.classList.contains('light') ? 'light' : 'dark'
  );
}

$('theme').addEventListener('click', toggleTheme);
$('settingsTheme').addEventListener('click', toggleTheme);

if (localStorage.getItem('lv-theme') === 'light') {
  document.documentElement.classList.add('light');
}

// Browser notification permission.
function updateNotificationStatus() {
  const status = $('notificationStatus');
  if (!status) return;

  if (!('Notification' in window)) {
    status.textContent = t('notificationsUnsupported');
  } else if (Notification.permission === 'granted') {
    status.textContent = t('notificationsEnabled');
  } else if (Notification.permission === 'denied') {
    status.textContent = t('notificationsDenied');
  } else {
    status.textContent = t('notificationsNotEnabled');
  }
}

$('enableNotifications').addEventListener('click', async () => {
  if (!('Notification' in window)) {
    updateNotificationStatus();
    return;
  }

  try {
    await Notification.requestPermission();
  } catch (error) {
    console.error('Notification permission request failed.', error);
  }

  updateNotificationStatus();
});

// Check schedules while the app is open.
function checkReminders() {
  if (!('Notification' in window)) return;
  if (Notification.permission !== 'granted') return;

  const now = new Date();
  const today = dateKey(now);
  const currentTime =
    String(now.getHours()).padStart(2, '0') + ':' +
    String(now.getMinutes()).padStart(2, '0');

  const schedules = getSchedules();
  const activitiesNow = api ? getActivities() : [];

  schedules.forEach(schedule => {
    if (!schedule.enabled) return;
    if (schedule.startDate > today) return;
    if (schedule.time !== currentTime) return;
    if (!schedule.days.includes(now.getDay())) return;

    const activity = activitiesNow.find(
      item => item.i === schedule.activityIndex
    );

    if (!activity || activity.status === 4) return;

    const reminderKey =
      `lv-reminder-${today}-${schedule.activityIndex}-${schedule.time}`;

    if (localStorage.getItem(reminderKey)) return;

    try {
      new Notification(t('reminderFor', { name: activity.name }), {
        body: t('scheduledAt', { time: schedule.time }),
        tag: reminderKey
      });

      localStorage.setItem(reminderKey, 'sent');
    } catch (error) {
      console.error('Could not display reminder.', error);
    }
  });
}

// Initial page and language.
showPage('dashboard');
applyLanguage();

// Refresh running timers without rebuilding activity cards.
setInterval(updateLiveTimers, 1000);

// Check reminders periodically while the page is open.
setInterval(checkReminders, 15000);

// Initialize.
boot().catch(error => {
  console.error(error);
  $('activities').textContent = t('loadError');
});
