/* =========================================
   РЕНДЕР ЗАДАНИЙ
   ========================================= */
function renderTask(day) {
  switch(day.taskType) {
    case 'reasons': return renderReasons();
    case 'friends': return renderFriends();
    case 'judgment': return renderJudgment();
    case 'achievements': return renderAchievements();
    case 'letter': return renderLetter();
    case 'loveScale': return renderLoveScale();
    case 'brightMinds': return renderBrightMinds();
    case 'habits': return renderHabits();
    case 'strategy': return renderStrategy();
    case 'scales': return renderScales();
    case 'potential': return renderPotential();
    case 'brainBattle': return renderBrainBattle();
    case 'inspiration': return renderInspiration();
    case 'nancyStep': return renderNancyStep();
    case 'shepherd': return renderShepherd();
    case 'brainStart': return renderBrainStart();
    case 'healthyRhythm': return renderHealthyRhythm();
    case 'automaticPhase': return renderAutomaticPhase();
    default: return '';
  }
}

function createEmptyFriends() {
  return Array.from({length:10}, () => ({name:'', helped:false, type:''}));
}

function normalizeReasonsAnswer() {
  if (!state.answers.day1) state.answers.day1 = { reasons: ['','',''], sealed: false };
  if (!Array.isArray(state.answers.day1.reasons)) state.answers.day1.reasons = ['','',''];
  while (state.answers.day1.reasons.length < 3) state.answers.day1.reasons.push('');
  state.answers.day1.reasons = state.answers.day1.reasons.slice(0, 3);
  state.answers.day1.sealed = Boolean(state.answers.day1.sealed);
  return state.answers.day1;
}

function normalizeFriendsAnswer() {
  if (!state.answers.day2) state.answers.day2 = { friends: createEmptyFriends() };
  if (!Array.isArray(state.answers.day2.friends)) state.answers.day2.friends = createEmptyFriends();
  while (state.answers.day2.friends.length < 10) state.answers.day2.friends.push({name:'', helped:false, type:''});
  state.answers.day2.friends = state.answers.day2.friends.slice(0, 10).map(friend => {
    const name = friend && friend.name ? friend.name : '';
    const helped = Boolean(name.trim() && friend && friend.helped);
    return {
      name,
      helped,
      type: helped && friend && friend.type ? friend.type : ''
    };
  });
  return state.answers.day2;
}

function createEmptyJudgmentPeople() {
  return Array.from({length:4}, () => ({name:'', judgment:'', hasBrainIssue:false, how:''}));
}

function normalizeJudgmentAnswer() {
  if (!state.answers.day3) state.answers.day3 = { people: createEmptyJudgmentPeople(), flipped: false };
  if (!Array.isArray(state.answers.day3.people)) state.answers.day3.people = createEmptyJudgmentPeople();
  if (state.answers.day3.people.length < 3) {
    while (state.answers.day3.people.length < 3) state.answers.day3.people.push({name:'', judgment:'', hasBrainIssue:false, how:''});
  }
  state.answers.day3.people = state.answers.day3.people.slice(0, 4).map(person => ({
    name: person && person.name ? person.name : '',
    judgment: person && person.judgment ? person.judgment : '',
    hasBrainIssue: Boolean(person && person.hasBrainIssue),
    how: person && person.how ? person.how : ''
  }));
  state.answers.day3.flipped = Boolean(state.answers.day3.flipped);
  return state.answers.day3;
}

function normalizeAchievementsAnswer() {
  if (!state.answers.day4) state.answers.day4 = { achievements: [{achievement:'',who:''},{achievement:'',who:''},{achievement:'',who:''}] };
  if (!Array.isArray(state.answers.day4.achievements)) state.answers.day4.achievements = [];
  while (state.answers.day4.achievements.length < 3) state.answers.day4.achievements.push({achievement:'', who:''});
  state.answers.day4.achievements = state.answers.day4.achievements.slice(0, 3).map(item => ({
    achievement: item && item.achievement ? item.achievement : '',
    who: item && item.who ? item.who : ''
  }));
  return state.answers.day4;
}

function normalizeBrightMindsAnswer() {
  if (!state.answers.day7) state.answers.day7 = { risks: Array(11).fill(false), expanded: null };
  if (!Array.isArray(state.answers.day7.risks)) state.answers.day7.risks = Array(11).fill(false);
  state.answers.day7.risks = state.answers.day7.risks.slice(0, 11).map(Boolean);
  while (state.answers.day7.risks.length < 11) state.answers.day7.risks.push(false);
  if (typeof state.answers.day7.expanded !== 'number') state.answers.day7.expanded = null;
  return state.answers.day7;
}

function normalizeHabitsAnswer() {
  if (!state.answers.day8) state.answers.day8 = { habits: [], consequences: [], links: {}, worst: '', activeHabit: '' };
  const answer = state.answers.day8;
  if (!Array.isArray(answer.habits)) answer.habits = [];
  if (!Array.isArray(answer.consequences)) answer.consequences = [];
  if (!answer.links || typeof answer.links !== 'object' || Array.isArray(answer.links)) answer.links = {};
  const habitAliases = {
    'Избыток сахара': 'Сахар',
    'Токсичное окружение': 'Общение с токсичными людьми'
  };
  answer.activeHabit = habitAliases[answer.activeHabit] || answer.activeHabit || '';
  const legacyConsequences = answer.consequences
    .filter((item, index, consequences) => LIFE_CONSEQUENCES.includes(item) && consequences.indexOf(item) === index);
  const normalizedLinks = {};
  Object.keys(answer.links).forEach(habit => {
    const normalizedHabit = habitAliases[habit] || habit;
    if (!Array.isArray(normalizedLinks[normalizedHabit])) normalizedLinks[normalizedHabit] = [];
    if (Array.isArray(answer.links[habit])) normalizedLinks[normalizedHabit].push(...answer.links[habit]);
  });
  answer.links = normalizedLinks;
  answer.habits = answer.habits
    .map(habit => habitAliases[habit] || habit)
    .filter((habit, index, habits) => HARMFUL_HABITS.includes(habit) && habits.indexOf(habit) === index);
  answer.habits.forEach(habit => {
    if (!Array.isArray(answer.links[habit])) answer.links[habit] = legacyConsequences.slice();
    answer.links[habit] = answer.links[habit]
      .filter((item, index, links) => LIFE_CONSEQUENCES.includes(item) && links.indexOf(item) === index);
  });
  Object.keys(answer.links).forEach(habit => {
    if (!answer.habits.includes(habit)) delete answer.links[habit];
  });
  if (!answer.habits.includes(answer.activeHabit)) answer.activeHabit = answer.habits[0] || '';
  syncHabitConsequences(answer);
  answer.worst = answer.worst || '';
  return answer;
}

function syncHabitConsequences(answer) {
  answer.consequences = [];
  answer.habits.forEach(habit => {
    const links = Array.isArray(answer.links[habit]) ? answer.links[habit] : [];
    links.forEach(consequence => {
      if (!answer.consequences.includes(consequence)) answer.consequences.push(consequence);
    });
  });
}

function normalizeStrategyAnswer() {
  if (!state.answers.day9) state.answers.day9 = { strategy: null, date: '', time: '', frequency: '', frequencyOther: '', promised: false };
  const answer = state.answers.day9;
  if (typeof answer.strategy !== 'number') answer.strategy = null;
  if (answer.strategy !== null && !BRAIN_STRATEGIES[answer.strategy]) answer.strategy = null;
  answer.date = answer.date || '';
  answer.time = answer.time || '';
  answer.frequency = answer.frequency || '';
  answer.frequencyOther = answer.frequencyOther || '';
  const allowedFrequencies = ['', 'Каждый день', '4 раза в неделю', 'Другое'];
  if (!allowedFrequencies.includes(answer.frequency)) {
    answer.frequencyOther = answer.frequency;
    answer.frequency = 'Другое';
  }
  answer.promised = Boolean(answer.promised);
  return answer;
}

function normalizeScalesAnswer() {
  if (!state.answers.day10) state.answers.day10 = { steals: ['','',''], strengthens: ['','',''] };
  if (!Array.isArray(state.answers.day10.steals)) state.answers.day10.steals = ['','',''];
  if (!Array.isArray(state.answers.day10.strengthens)) state.answers.day10.strengthens = ['','',''];
  while (state.answers.day10.steals.length < 3) state.answers.day10.steals.push('');
  while (state.answers.day10.strengthens.length < 3) state.answers.day10.strengthens.push('');
  state.answers.day10.steals = state.answers.day10.steals.slice(0, 3);
  state.answers.day10.strengthens = state.answers.day10.strengthens.slice(0, 3);
  return state.answers.day10;
}

function normalizePotentialAnswer() {
  if (!state.answers.day11) state.answers.day11 = { areas: [], improvements: {}, importance: {}, firstStep: '' };
  const answer = state.answers.day11;
  const allowedAreaIds = POTENTIAL_AREAS.map(area => area.id);
  if (!Array.isArray(answer.areas)) answer.areas = [];
  if (!answer.improvements || typeof answer.improvements !== 'object' || Array.isArray(answer.improvements)) answer.improvements = {};
  if (!answer.importance || typeof answer.importance !== 'object' || Array.isArray(answer.importance)) answer.importance = {};
  answer.areas = answer.areas.filter((areaId, index, areas) => allowedAreaIds.includes(areaId) && areas.indexOf(areaId) === index);
  answer.areas.forEach(areaId => {
    answer.improvements[areaId] = answer.improvements[areaId] || '';
    const score = Number(answer.importance[areaId]);
    answer.importance[areaId] = score >= 1 && score <= 5 ? score : 3;
  });
  Object.keys(answer.improvements).forEach(areaId => {
    if (!answer.areas.includes(areaId)) delete answer.improvements[areaId];
  });
  Object.keys(answer.importance).forEach(areaId => {
    if (!answer.areas.includes(areaId)) delete answer.importance[areaId];
  });
  answer.firstStep = answer.firstStep || '';
  return answer;
}

function getFilledPotentialCount(answer) {
  return answer.areas.filter(areaId => answer.improvements[areaId] && answer.improvements[areaId].trim()).length;
}

function normalizeBrainBattleAnswer() {
  if (!state.answers.day12) state.answers.day12 = { threats: [], allies: [], focusThreat: '', shieldAction: '' };
  const answer = state.answers.day12;
  const allowedThreats = BRAIN_BATTLE_THREATS.map(item => item.id);
  const allowedAllies = BRAIN_BATTLE_ALLIES.map(item => item.id);
  if (!Array.isArray(answer.threats)) answer.threats = [];
  if (!Array.isArray(answer.allies)) answer.allies = [];
  answer.threats = answer.threats.filter((id, index, ids) => allowedThreats.includes(id) && ids.indexOf(id) === index);
  answer.allies = answer.allies.filter((id, index, ids) => allowedAllies.includes(id) && ids.indexOf(id) === index);
  answer.focusThreat = allowedThreats.includes(answer.focusThreat) && answer.threats.includes(answer.focusThreat)
    ? answer.focusThreat
    : (answer.threats[0] || '');
  answer.shieldAction = answer.shieldAction || '';
  return answer;
}

function getBrainBattleName(collection, id) {
  const item = collection.find(entry => entry.id === id);
  return item ? item.name : id;
}

function isBrainBattleReady(answer) {
  return answer.threats.length > 0 && answer.allies.length > 0 && answer.focusThreat && answer.shieldAction.trim();
}

function createEmptyInspirationPeople() {
  return Array.from({length:3}, () => ({name:'', visibleChange:'', firstSignal:''}));
}

function normalizeInspirationAnswer() {
  if (!state.answers.day13) state.answers.day13 = { signs: [], people: createEmptyInspirationPeople(), firstStep: '' };
  const answer = state.answers.day13;
  const allowedSigns = RECOVERY_SIGNS.map(sign => sign.id);
  if (!Array.isArray(answer.signs)) answer.signs = [];
  if (!Array.isArray(answer.people)) answer.people = createEmptyInspirationPeople();
  answer.signs = answer.signs.filter((id, index, ids) => allowedSigns.includes(id) && ids.indexOf(id) === index).slice(0, 3);
  while (answer.people.length < 3) answer.people.push({name:'', visibleChange:'', firstSignal:''});
  answer.people = answer.people.slice(0, 3).map(person => ({
    name: person && person.name ? person.name : '',
    visibleChange: person && person.visibleChange ? person.visibleChange : '',
    firstSignal: person && person.firstSignal ? person.firstSignal : ''
  }));
  answer.firstStep = answer.firstStep || '';
  return answer;
}

function getFilledInspirationCount(answer) {
  return answer.people.filter(person => person.name.trim() && person.visibleChange.trim() && person.firstSignal.trim()).length;
}

function isInspirationReady(answer) {
  return getFilledInspirationCount(answer) >= 2 && answer.signs.length > 0 && answer.firstStep.trim();
}

function getRecoverySignName(id) {
  const sign = RECOVERY_SIGNS.find(item => item.id === id);
  return sign ? sign.name : id;
}

function normalizeNancyStepAnswer() {
  if (!state.answers.day14) state.answers.day14 = { step: '', pace: 'gradual', microStep: '', when: '', committed: false };
  const answer = state.answers.day14;
  const allowedSteps = NANCY_STEPS.map(step => step.id);
  if (!allowedSteps.includes(answer.step)) answer.step = '';
  if (!['fast', 'gradual'].includes(answer.pace)) answer.pace = 'gradual';
  answer.microStep = answer.microStep || '';
  answer.when = answer.when || '';
  answer.committed = Boolean(answer.committed);
  return answer;
}

function getNancyStepName(id) {
  const step = NANCY_STEPS.find(item => item.id === id);
  return step ? step.name : id;
}

function isNancyStepReady(answer) {
  return Boolean(answer.step && answer.pace && answer.microStep.trim() && answer.when.trim() && answer.committed);
}

function createEmptyShepherdPeople() {
  return Array.from({length:4}, () => ({name:'', threats: [], support: '', action: ''}));
}

function normalizeShepherdAnswer() {
  if (!state.answers.day15) state.answers.day15 = { people: createEmptyShepherdPeople(), boundary: '' };
  const answer = state.answers.day15;
  const allowedThreats = SHEPHERD_THREATS.map(threat => threat.id);
  const allowedSupport = SHEPHERD_SUPPORT_STYLES.map(style => style.id);
  if (!Array.isArray(answer.people)) answer.people = createEmptyShepherdPeople();
  while (answer.people.length < 4) answer.people.push({name:'', threats: [], support: '', action: ''});
  answer.people = answer.people.slice(0, 4).map(person => {
    const threats = Array.isArray(person && person.threats) ? person.threats : [];
    const support = person && allowedSupport.includes(person.support) ? person.support : '';
    return {
      name: person && person.name ? person.name : '',
      threats: threats.filter((id, index, ids) => allowedThreats.includes(id) && ids.indexOf(id) === index),
      support,
      action: person && person.action ? person.action : ''
    };
  });
  answer.boundary = answer.boundary || '';
  return answer;
}

function getFilledShepherdCount(answer) {
  return answer.people.filter(person => person.name.trim() && person.threats.length && person.support && person.action.trim()).length;
}

function isShepherdReady(answer) {
  return getFilledShepherdCount(answer) >= 2 && answer.boundary.trim();
}

function getShepherdThreatName(id) {
  const threat = SHEPHERD_THREATS.find(item => item.id === id);
  return threat ? threat.name : id;
}

function getShepherdSupportName(id) {
  const style = SHEPHERD_SUPPORT_STYLES.find(item => item.id === id);
  return style ? style.name : id;
}

function normalizeBrainStartAnswer() {
  if (!state.answers.day16) {
    state.answers.day16 = {
      decision: '',
      customDecision: '',
      awkward: [],
      horizon: 60,
      support: '',
      nextStep: '',
      restart: '',
      committed: false
    };
  }
  const answer = state.answers.day16;
  const allowedDecisions = BRAIN_START_DECISIONS.map(item => item.id);
  const allowedAwkward = BRAIN_START_AWKWARD.map(item => item.id);
  if (!allowedDecisions.includes(answer.decision)) answer.decision = '';
  answer.customDecision = answer.customDecision || '';
  if (!Array.isArray(answer.awkward)) answer.awkward = [];
  answer.awkward = answer.awkward.filter((id, index, ids) => allowedAwkward.includes(id) && ids.indexOf(id) === index);
  answer.horizon = [30, 60, 90].includes(Number(answer.horizon)) ? Number(answer.horizon) : 60;
  answer.support = answer.support || '';
  answer.nextStep = answer.nextStep || '';
  answer.restart = answer.restart || '';
  answer.committed = Boolean(answer.committed);
  return answer;
}

function getBrainStartDecisionName(id, customDecision) {
  if (id === 'other' && customDecision && customDecision.trim()) return customDecision.trim();
  const decision = BRAIN_START_DECISIONS.find(item => item.id === id);
  return decision ? decision.name : id;
}

function getBrainStartAwkwardName(id) {
  const item = BRAIN_START_AWKWARD.find(entry => entry.id === id);
  return item ? item.name : id;
}

function isBrainStartReady(answer) {
  const hasDecision = answer.decision && (answer.decision !== 'other' || answer.customDecision.trim());
  return Boolean(
    hasDecision &&
    answer.awkward.length &&
    answer.support.trim() &&
    answer.nextStep.trim() &&
    answer.restart.trim() &&
    answer.committed
  );
}

function normalizeHealthyRhythmAnswer() {
  if (!state.answers.day17) {
    state.answers.day17 = {
      changes: [],
      changed: '',
      support: '',
      returnMode: '',
      returnStep: ''
    };
  }
  const answer = state.answers.day17;
  const allowedChanges = HEALTHY_RHYTHM_CHANGES.map(item => item.id);
  const allowedReturns = HEALTHY_RHYTHM_RETURNS.map(item => item.id);
  if (!Array.isArray(answer.changes)) answer.changes = [];
  answer.changes = answer.changes
    .filter((id, index, ids) => allowedChanges.includes(id) && ids.indexOf(id) === index)
    .slice(0, 5);
  answer.changed = answer.changed || '';
  answer.support = answer.support || '';
  answer.returnMode = allowedReturns.includes(answer.returnMode) ? answer.returnMode : '';
  answer.returnStep = answer.returnStep || '';
  return answer;
}

function getHealthyRhythmChangeName(id) {
  const item = HEALTHY_RHYTHM_CHANGES.find(entry => entry.id === id);
  return item ? item.name : id;
}

function getHealthyRhythmReturnName(id) {
  const item = HEALTHY_RHYTHM_RETURNS.find(entry => entry.id === id);
  return item ? item.name : id;
}

function isHealthyRhythmReady(answer) {
  return Boolean(
    answer.changes.length >= 2 &&
    answer.changed.trim() &&
    answer.support.trim() &&
    answer.returnMode &&
    answer.returnStep.trim()
  );
}

function createEmptyAutomaticWays() {
  return Array.from({length:3}, () => ({text:'', impact:3}));
}

function normalizeAutomaticPhaseAnswer() {
  if (!state.answers.day18) {
    state.answers.day18 = {
      habits: [],
      ways: createEmptyAutomaticWays(),
      returnMode: '',
      returnPhrase: ''
    };
  }
  const answer = state.answers.day18;
  const allowedHabits = AUTOMATIC_HABITS.map(item => item.id);
  const allowedReturns = AUTOMATIC_RETURNS.map(item => item.id);
  if (!Array.isArray(answer.habits)) answer.habits = [];
  answer.habits = answer.habits
    .filter((id, index, ids) => allowedHabits.includes(id) && ids.indexOf(id) === index)
    .slice(0, 6);
  if (!Array.isArray(answer.ways)) answer.ways = createEmptyAutomaticWays();
  while (answer.ways.length < 3) answer.ways.push({text:'', impact:3});
  answer.ways = answer.ways.slice(0, 3).map(item => {
    const impact = Number(item && item.impact);
    return {
      text: item && item.text ? item.text : '',
      impact: impact >= 1 && impact <= 5 ? impact : 3
    };
  });
  answer.returnMode = allowedReturns.includes(answer.returnMode) ? answer.returnMode : '';
  answer.returnPhrase = answer.returnPhrase || '';
  return answer;
}

function getAutomaticHabitName(id) {
  const item = AUTOMATIC_HABITS.find(entry => entry.id === id);
  return item ? item.name : id;
}

function getAutomaticReturnName(id) {
  const item = AUTOMATIC_RETURNS.find(entry => entry.id === id);
  return item ? item.name : id;
}

function getFilledAutomaticWaysCount(answer) {
  return answer.ways.filter(item => item.text.trim()).length;
}

function isAutomaticPhaseReady(answer) {
  return Boolean(
    answer.habits.length >= 3 &&
    getFilledAutomaticWaysCount(answer) === 3 &&
    answer.returnMode &&
    answer.returnPhrase.trim()
  );
}

/* --- День 1: Конверты --- */
function renderReasons() {
  const answer = normalizeReasonsAnswer();
  if (answer.sealed) {
    let html = '<div style="margin-top:12px">';
    for (let i = 0; i < 3; i++) {
      html += `<div class="envelope-wrap"><div class="envelope flipped sealed-envelope"><div class="env-front"></div><div class="env-back"><i class="fa-solid fa-lock"></i><span>Причина ${i+1} запечатана</span></div></div></div>`;
    }
    html += '<div class="sealed-reasons">';
    answer.reasons.forEach((reason, i) => {
      if (reason) html += `<div><strong>Причина ${i+1}</strong><span>${escapeHtml(reason)}</span></div>`;
    });
    html += '</div>';
    html += '</div>';
    return html;
  }
  let html = '<div style="margin-top:12px">';
  for (let i = 0; i < 3; i++) {
    html += `<div class="envelope-wrap reason-reveal" style="animation-delay:${i * 0.12}s"><div class="envelope" id="env${i}">
      <div class="env-front"><label class="field-label">Причина ${i+1}</label><input class="input-field reason-input" data-idx="${i}" placeholder="Напишите причину..." value="${escapeHtml(answer.reasons[i] || '')}"></div>
      <div class="env-back"><i class="fa-solid fa-lock"></i><span>Запечатано</span></div>
    </div></div>`;
  }
  const canSeal = answer.reasons.every(reason => reason.trim());
  html += `<div style="margin-top:12px"><button class="btn btn-secondary" id="btnSeal" ${canSeal ? '' : 'disabled'}><i class="fa-solid fa-lock"></i> Зафиксировать намерение</button></div>`;
  html += '</div>';
  return html;
}

/* --- День 2: Друзья --- */
function renderFriends() {
  const answer = normalizeFriendsAnswer();
  const total = answer.friends.filter(friend => friend.name.trim()).length;
  const progress = Math.round((total / 10) * 100);
  const circumference = 113;
  const offset = circumference - (circumference * total / 10);
  let html = '<div style="margin-top:12px">';
  html += `<div class="friends-progress">
    <svg viewBox="0 0 44 44" aria-hidden="true">
      <circle cx="22" cy="22" r="18"></circle>
      <circle class="progress" cx="22" cy="22" r="18" style="stroke-dashoffset:${offset}"></circle>
    </svg>
    <div><strong>${total} из 10 друзей</strong><span>${progress}% списка заполнено</span></div>
  </div>`;
  for (let i = 0; i < 10; i++) {
    const friend = answer.friends[i];
    const hasName = Boolean(friend.name.trim());
    const isHelped = hasName && friend.helped;
    html += `<div class="friend-slot">
      <div class="num">${i+1}</div>
      <input class="input-field friend-name" data-idx="${i}" placeholder="Имя друга..." value="${escapeHtml(friend.name)}">
      <div class="toggle-wrap">
        <span class="toggle-label">Нуждался в помощи</span>
        <button class="toggle friend-toggle ${isHelped ? 'on' : ''}" data-idx="${i}" aria-label="Нуждался в помощи" ${hasName ? '' : 'disabled'}></button>
      </div>
    </div>
    <select class="input-field friend-type ${isHelped ? 'show' : ''}" data-idx="${i}">
      <option value="">Тип проблемы...</option>
      <option value="Тревога" ${friend.type==='Тревога'?'selected':''}>Тревога</option>
      <option value="Депрессия" ${friend.type==='Депрессия'?'selected':''}>Депрессия</option>
      <option value="Проблемы со вниманием" ${friend.type==='Проблемы со вниманием'?'selected':''}>Проблемы со вниманием</option>
      <option value="Проблемы с памятью" ${friend.type==='Проблемы с памятью'?'selected':''}>Проблемы с памятью</option>
      <option value="Другое" ${friend.type==='Другое'?'selected':''}>Другое</option>
    </select>`;
  }
  html += `<div class="insight-box" id="friendInsight"></div>`;
  html += '</div>';
  return html;
}

/* --- День 3: Суждения --- */
function renderJudgment() {
  const answer = normalizeJudgmentAnswer();
  const canFlip = answer.people.every(person => person.name.trim() && person.judgment.trim() && (!person.hasBrainIssue || person.how.trim()));
  let html = '<div style="margin-top:12px">';
  for (let i = 0; i < answer.people.length; i++) {
    const p = answer.people[i];
    if (answer.flipped) {
      html += `<div class="judgment-card"><div class="judgment-inner flipped">
        <div class="judgment-front"></div>
        <div class="judgment-back"><div class="new-view"><strong>${escapeHtml(p.name || 'Этот человек')}</strong> — не плохой человек. Возможно, его мозг нуждается в помощи.</div></div>
      </div></div>`;
    } else {
      html += `<div class="judgment-card" data-jidx="${i}"><div class="judgment-inner" id="jcard${i}">
        <div class="judgment-front">
          <input class="input-field j-name" data-idx="${i}" placeholder="Кто это?" value="${escapeHtml(p.name)}" style="margin-bottom:8px">
          <input class="input-field j-judgment" data-idx="${i}" placeholder="В чём вы его осуждаете?" value="${escapeHtml(p.judgment)}" style="margin-bottom:8px">
          <div style="display:flex;align-items:center;gap:10px;margin-bottom:8px">
            <span style="font-size:0.82rem;color:var(--muted);white-space:nowrap">Может ли это быть связано с работой мозга?</span>
            <button class="toggle ${p.hasBrainIssue?'on':''}" data-idx="${i}" aria-label="Проблема с мозгом"></button>
          </div>
          <div class="j-how-wrap ${p.hasBrainIssue ? 'show' : ''}">
            <input class="input-field j-how" data-idx="${i}" placeholder="Как именно?" value="${escapeHtml(p.how)}">
          </div>
          ${answer.people.length > 3 ? `<button class="btn-back" style="margin-top:6px;margin-bottom:0;font-size:0.78rem" data-remove="${i}"><i class="fa-solid fa-xmark"></i> Убрать</button>` : ''}
        </div>
        <div class="judgment-back"><div class="new-view"><strong>${escapeHtml(p.name || 'Этот человек')}</strong> — не плохой человек. Возможно, его мозг нуждается в помощи.</div></div>
      </div></div>`;
    }
  }
  if (!answer.flipped) {
    html += `<div style="margin-top:12px"><button class="btn btn-secondary" id="btnFlipJudgment" ${canFlip ? '' : 'disabled'}><i class="fa-solid fa-arrows-rotate"></i> Посмотреть с новой стороны</button></div>`;
  }
  html += '</div>';
  return html;
}

/* --- День 4: Достижения --- */
function renderAchievements() {
  const answer = normalizeAchievementsAnswer();
  const allAlive = answer.achievements.every(a => a.achievement && a.who);
  let html = '<div style="margin-top:12px">';
  for (let i = 0; i < 3; i++) {
    const a = answer.achievements[i];
    const alive = a.achievement && a.who;
    html += `<div class="achievement-card ${alive ? 'alive' : ''}" id="ach${i}">
      <div class="achievement-brain"><i class="fa-solid fa-brain"></i></div>
      <input class="input-field ach-what" data-idx="${i}" placeholder="Достижение, изменившее мир..." value="${escapeHtml(a.achievement)}">
      <input class="input-field ach-who" data-idx="${i}" placeholder="Чей мозг это создал?" value="${escapeHtml(a.who)}">
      <div class="achievement-creator ${alive ? 'show' : ''}">Мозг <strong>${escapeHtml(a.who)}</strong> создал это</div>
    </div>`;
  }
  html += `<div class="achievement-insight ${allAlive ? 'show' : ''}" id="achievementInsight">
    <button class="btn btn-primary achievement-cta" id="btnAchievementInsight" type="button"><i class="fa-solid fa-brain"></i> Все эти достижения совершил мозг. Ваш мозг — такого же масштаба</button>
    <p>Человеческий мозг содержит около 100 миллиардов нейронов и около 100 триллионов связей.</p>
  </div>`;
  html += '</div>';
  return html;
}

/* --- День 5: Письмо --- */
function renderLetter() {
  const answer = state.answers.day5 || { letter: '', sent: false };
  if (answer.sent) {
    return `<div style="margin-top:12px"><div class="letter-sent"><div class="heart"><i class="fa-solid fa-heart"></i></div><p>Письмо доставлено вашему мозгу</p></div>
    <div class="letter-card" style="margin-top:16px"><div class="letter-brain"><i class="fa-solid fa-brain"></i></div><p style="font-family:'Caveat',cursive;font-size:1.1rem;line-height:1.8;color:rgba(236,236,236,0.8)">${escapeHtml(answer.letter)}</p></div></div>`;
  }
  return `<div style="margin-top:12px"><div class="letter-card" id="letterCard">
    <div class="letter-brain"><i class="fa-solid fa-brain"></i></div>
    <textarea placeholder="Дорогой мой мозг..." id="letterText">${escapeHtml(answer.letter)}</textarea>
  </div>
  <div style="margin-top:12px;text-align:center"><button class="btn btn-primary" id="btnSendLetter"><i class="fa-solid fa-paper-plane"></i> Отправить своему мозгу ♡</button></div></div>`;
}

/* --- День 6: Слайдеры --- */
function renderLoveScale() {
  const answer = state.answers.day6 || { loveOthers: 5, loveBrain: 5, reflection: '' };
  const diff = answer.loveOthers - answer.loveBrain;
  const isBad = diff >= 3;
  let html = `<div style="margin-top:12px">
    <div class="slider-group"><label>Насколько сильно вы любите важных людей в жизни?</label>
      <div class="slider-row"><input type="range" min="0" max="10" value="${answer.loveOthers}" id="sliderOthers"><div class="slider-val" id="valOthers">${answer.loveOthers}</div></div>
    </div>
    <div class="diff-result ${isBad ? 'bad' : 'good'} show" id="diffResult">
      ${isBad ? 'Ваш мозг получает меньше любви, чем он заслуживает' : 'Вы относитесь к своему мозгу с заботой'}
    </div>
    <div class="slider-group"><label>Насколько сильно вы любите свой мозг?</label>
      <div class="slider-row"><input type="range" min="0" max="10" value="${answer.loveBrain}" id="sliderBrain"><div class="slider-val" id="valBrain">${answer.loveBrain}</div></div>
    </div>
    <textarea class="input-field" id="loveReflection" placeholder="${isBad ? 'Почему возникает эта разница?' : 'Что помогает вам так заботиться о мозге?'}">${escapeHtml(answer.reflection)}</textarea>
  </div>`;
  return html;
}

/* --- День 7: BRIGHT MINDS радар --- */
function renderBrightMinds() {
  const answer = normalizeBrightMindsAnswer();
  let html = '<div style="margin-top:12px">';
  BRIGHT_MINDS_FACTORS.forEach((b, i) => {
    html += `<div class="risk-item ${answer.risks[i] ? 'on' : ''} ${answer.expanded === i ? 'expanded' : ''}" data-ridx="${i}">
      <div class="risk-row">
        <div class="risk-letter">${b.letter}</div>
        <div class="risk-copy"><div class="risk-name">${b.name}</div><div class="risk-desc">${b.desc}</div></div>
        <button class="toggle risk-toggle ${answer.risks[i] ? 'on' : ''}" data-ridx="${i}" aria-label="${b.name}"></button>
      </div>
    </div>`;
  });
  // Радарная диаграмма
  const cx = 100, cy = 100, r = 75;
  let gridLines = '';
  for (let level = 1; level <= 4; level++) {
    const lr = r * (level / 4);
    let points = [];
    for (let j = 0; j < 11; j++) {
      const a = (j / 11) * 2 * Math.PI - Math.PI / 2;
      points.push(`${cx + lr * Math.cos(a)},${cy + lr * Math.sin(a)}`);
    }
    gridLines += `<polygon points="${points.join(' ')}" fill="none" stroke="rgba(255,255,255,0.06)" stroke-width="0.5"/>`;
  }
  let axisLines = '';
  for (let j = 0; j < 11; j++) {
    const a = (j / 11) * 2 * Math.PI - Math.PI / 2;
    axisLines += `<line x1="${cx}" y1="${cy}" x2="${cx + r * Math.cos(a)}" y2="${cy + r * Math.sin(a)}" stroke="rgba(255,255,255,0.06)" stroke-width="0.5"/>`;
    const lx = cx + (r + 14) * Math.cos(a);
    const ly = cy + (r + 14) * Math.sin(a);
    axisLines += `<text x="${lx}" y="${ly}" text-anchor="middle" dominant-baseline="middle" fill="var(--muted)" font-size="7" font-weight="700">${BRIGHT_MINDS_FACTORS[j].letter}</text>`;
  }
  // Полигон данных
  let dataPoints = [];
  let dataDots = '';
  for (let j = 0; j < 11; j++) {
    const a = (j / 11) * 2 * Math.PI - Math.PI / 2;
    const dr = answer.risks[j] ? r : 0;
    dataPoints.push(`${cx + dr * Math.cos(a)},${cy + dr * Math.sin(a)}`);
    if (answer.risks[j]) {
      dataDots += `<circle cx="${cx + dr * Math.cos(a)}" cy="${cy + dr * Math.sin(a)}" r="3" fill="var(--accent)"/>`;
    }
  }
  const riskCount = answer.risks.filter(Boolean).length;

  html += `<div class="radar-wrap"><svg viewBox="0 0 200 200">
    ${gridLines}${axisLines}
    <polygon points="${dataPoints.join(' ')}" fill="rgba(212,148,58,0.15)" stroke="var(--accent)" stroke-width="1.5"/>
    ${dataDots}
  </svg></div>`;
  html += `<div class="risk-summary">У вас ${riskCount} из 11 факторов риска. Мы разберём каждый из них в ближайшие дни.</div>`;
  html += '</div>';
  return html;
}

/* --- День 8: Теги --- */
function renderHabits() {
  const answer = normalizeHabitsAnswer();
  let html = '<div style="margin-top:12px">';
  html += '<div class="habits-board"><div class="habits-panel tags-section"><h4>Вредные привычки</h4><div class="tags-wrap">';
  HARMFUL_HABITS.forEach(h => {
    html += `<div class="tag danger ${answer.habits.includes(h) ? 'selected' : ''}" data-habit="${escapeHtml(h)}">${h}</div>`;
  });
  html += '</div></div>';
  html += '<div class="habits-panel consequences-panel"><h4>Последствия</h4><div class="habit-links" id="habitLinks">';
  if (!answer.habits.length) {
    html += '<div class="empty-hint">Выберите привычку слева, а затем отметьте, что именно она затрагивает.</div>';
  } else {
    html += '<div class="habit-focus-list">';
    answer.habits.forEach(habit => {
      html += `<button type="button" class="habit-focus-chip ${answer.activeHabit === habit ? 'selected' : ''}" data-active-habit="${escapeHtml(habit)}">${escapeHtml(habit)}</button>`;
    });
    html += '</div>';
    html += `<div class="habit-active-title">Последствия для: <strong>${escapeHtml(answer.activeHabit)}</strong></div>`;
    html += '<div class="tags-wrap consequence-tags">';
    LIFE_CONSEQUENCES.forEach(c => {
      const selected = answer.links[answer.activeHabit] && answer.links[answer.activeHabit].includes(c);
      html += `<div class="tag ${selected ? 'selected' : ''}" data-link-habit="${escapeHtml(answer.activeHabit)}" data-consequence="${escapeHtml(c)}">${c}</div>`;
    });
    html += '</div>';
  }
  html += '</div></div></div>';
  html += renderHabitsTable(answer);
  html += `<textarea class="input-field" id="worstAspect" placeholder="Какой аспект страдает больше всего?" style="margin-top:12px">${escapeHtml(answer.worst)}</textarea>`;
  html += '</div>';
  return html;
}

function renderHabitsTable(answer) {
  const rows = answer.habits
    .filter(habit => answer.links[habit] && answer.links[habit].length)
    .map(habit => `<tr><td>${escapeHtml(habit)}</td><td>${answer.links[habit].map(escapeHtml).join(', ')}</td></tr>`)
    .join('');
  return `<div class="habit-table-wrap ${rows ? 'show' : ''}" id="habitTableWrap">
    <h4>Таблица связей</h4>
    <table class="habit-table"><thead><tr><th>Привычка</th><th>Последствия</th></tr></thead><tbody>${rows}</tbody></table>
  </div>`;
}

/* --- День 9: Стратегии --- */
function renderStrategy() {
  const answer = normalizeStrategyAnswer();
  let html = '<div style="margin-top:12px">';
  html += '<div class="strategy-carousel" aria-label="Стратегии BRIGHT MINDS">';
  BRAIN_STRATEGIES.forEach((s, i) => {
    html += `<div class="strategy-card ${answer.strategy === i ? 'selected' : ''}" data-sidx="${i}">
      <div class="strategy-icon"><i class="fa-solid ${s.icon}"></i></div>
      <div class="strategy-info"><h4>${s.name}</h4><p>${s.desc}</p></div>
    </div>`;
  });
  html += '</div>';
  html += `<div class="planner ${answer.strategy !== null ? 'show' : ''}" id="planner">
    <label>Когда я начну?</label><input type="date" id="planDate" value="${answer.date}">
    <label>В какое время?</label><input type="time" id="planTime" value="${answer.time}">
    <label>Как часто?</label><select id="planFreq">
      <option value="">Выберите...</option>
      <option value="Каждый день" ${answer.frequency==='Каждый день'?'selected':''}>Каждый день</option>
      <option value="4 раза в неделю" ${answer.frequency==='4 раза в неделю'?'selected':''}>4 раза в неделю</option>
      <option value="Другое" ${answer.frequency==='Другое'?'selected':''}>Другое</option>
    </select>
    <input type="text" id="planFreqOther" class="${answer.frequency==='Другое' ? 'show' : ''}" placeholder="Укажите частоту..." value="${escapeHtml(answer.frequencyOther)}">
    <button class="btn btn-primary promise-button" id="btnPromise"><i class="fa-solid fa-hand-holding-heart"></i> Дать обещание своему мозгу</button>
  </div>`;
  if (answer.promised && answer.strategy !== null) {
    const strategy = BRAIN_STRATEGIES[answer.strategy];
    const frequency = answer.frequency === 'Другое' ? answer.frequencyOther : answer.frequency;
    const schedule = [answer.date, answer.time, frequency].filter(Boolean).map(escapeHtml).join(', ');
    html += `<div class="promise-badge"><i class="fa-solid fa-certificate"></i><div><strong>Обещание мозгу активно</strong><span>${strategy.name}: ${strategy.desc}</span>${schedule ? `<span>${schedule}</span>` : ''}</div></div>`;
  }
  html += '</div>';
  return html;
}

/* --- День 10: Весы --- */
function renderScales() {
  const answer = normalizeScalesAnswer();
  const sCount = answer.steals.filter(item => item.trim()).length;
  const stCount = answer.strengthens.filter(item => item.trim()).length;
  const balance = sCount - stCount;
  const angle = Math.max(-30, Math.min(30, (stCount - sCount) * 10));
  const leftPanOffset = Math.max(-12, Math.min(12, balance * 4));
  const rightPanOffset = Math.max(-12, Math.min(12, -balance * 4));
  let html = `<div style="margin-top:12px">
    <svg class="scales-svg" viewBox="0 0 200 140">
      <line x1="100" y1="18" x2="100" y2="120" stroke="rgba(255,255,255,0.15)" stroke-width="3"/>
      <line x1="72" y1="120" x2="128" y2="120" stroke="rgba(255,255,255,0.15)" stroke-width="3"/>
      <g id="scalesBeam" style="transform-origin:100px 42px;transform:rotate(${angle}deg);transition:transform 0.6s ease">
        <line x1="28" y1="42" x2="172" y2="42" stroke="var(--accent)" stroke-width="2.5" stroke-linecap="round"/>
        <g id="scalesLeftPan" class="scale-pan" style="transform:translateY(${leftPanOffset}px)">
          <line x1="28" y1="42" x2="28" y2="72" stroke="var(--accent)" stroke-width="1.5"/>
          <ellipse cx="28" cy="80" rx="22" ry="7" fill="none" stroke="var(--danger)" stroke-width="1.5" opacity="0.7"/>
        </g>
        <g id="scalesRightPan" class="scale-pan" style="transform:translateY(${rightPanOffset}px)">
          <line x1="172" y1="42" x2="172" y2="72" stroke="var(--accent)" stroke-width="1.5"/>
          <ellipse cx="172" cy="80" rx="22" ry="7" fill="none" stroke="var(--success)" stroke-width="1.5" opacity="0.7"/>
        </g>
      </g>
      <circle cx="100" cy="42" r="4" fill="var(--accent)"/>
      <text x="28" y="100" text-anchor="middle" fill="var(--danger)" font-size="7" font-weight="700" opacity="0.7">КРАДУТ</text>
      <text x="172" y="100" text-anchor="middle" fill="var(--success)" font-size="7" font-weight="700" opacity="0.7">УКРЕПЛЯЮТ</text>
    </svg>
    <div class="scales-columns">
      <div class="scales-col steals">
        <h4><i class="fa-solid fa-minus-circle"></i> Крадут резерв</h4>
        ${[0,1,2].map(i => `<input class="input-field scale-steal" data-idx="${i}" placeholder="Фактор ${i+1}..." value="${escapeHtml(answer.steals[i])}">`).join('')}
      </div>
      <div class="scales-col strengthens">
        <h4><i class="fa-solid fa-plus-circle"></i> Укрепляют резерв</h4>
        ${[0,1,2].map(i => `<input class="input-field scale-strengthen" data-idx="${i}" placeholder="Фактор ${i+1}..." value="${escapeHtml(answer.strengthens[i])}">`).join('')}
      </div>
      <div class="scales-result ${sCount + stCount === 6 ? 'show' : ''}" id="scalesResult" style="${sCount > stCount ? 'background:rgba(229,84,84,0.08);border:1px solid rgba(229,84,84,0.15);color:var(--danger)' : sCount < stCount ? 'background:rgba(74,232,138,0.08);border:1px solid rgba(74,232,138,0.15);color:var(--success)' : 'background:rgba(212,148,58,0.08);border:1px solid rgba(212,148,58,0.15);color:var(--accent)'}">
        ${sCount > stCount ? 'Ваши весы склоняются в сторону разрушения — пора действовать' : sCount < stCount ? 'Ваши весы склоняются в сторону укрепления — отличный баланс' : 'Ваши весы в равновесии'}
      </div>
    </div>
  </div>`;
  return html;
}

/* --- День 11: Потенциал --- */
function renderPotential() {
  const answer = normalizePotentialAnswer();
  const filledCount = getFilledPotentialCount(answer);
  let html = '<div class="potential-task" style="margin-top:12px">';
  html += `<div class="potential-chain" aria-label="Прогресс освобождения потенциала">
    ${[0,1,2,3,4].map(index => `<span class="chain-link ${index < filledCount ? 'open' : ''}"><i class="fa-solid ${index < filledCount ? 'fa-link-slash' : 'fa-link'}"></i></span>`).join('')}
  </div>`;
  html += `<div class="potential-progress"><strong id="potentialFilled">${filledCount}</strong> сфер описано. Минимум для итогового шага — 3.</div>`;
  html += '<div class="potential-picker"><div class="tags-wrap">';
  POTENTIAL_AREAS.forEach(area => {
    html += `<button type="button" class="potential-tag ${answer.areas.includes(area.id) ? 'selected' : ''}" data-potential-area="${area.id}">
      <i class="fa-solid ${area.icon}"></i><span>${area.name}</span>
    </button>`;
  });
  html += '</div></div>';
  html += '<div class="potential-cards">';
  if (!answer.areas.length) {
    html += '<div class="empty-hint">Выберите сферы, где более здоровый мозг мог бы дать вам больше свободы и эффективности.</div>';
  } else {
    answer.areas.forEach(areaId => {
      const area = POTENTIAL_AREAS.find(item => item.id === areaId);
      const value = answer.improvements[areaId] || '';
      const score = answer.importance[areaId] || 3;
      html += `<div class="potential-card" data-potential-card="${area.id}">
        <div class="potential-card-header">
          <span><i class="fa-solid ${area.icon}"></i></span>
          <strong>${area.name}</strong>
        </div>
        <textarea class="input-field potential-note" data-potential-note="${area.id}" placeholder="Что станет легче, лучше или эффективнее?">${escapeHtml(value)}</textarea>
        <div class="potential-importance">
          <label>Насколько это важно?</label>
          <div class="slider-row">
            <input type="range" min="1" max="5" value="${score}" data-potential-score="${area.id}">
            <div class="slider-val" data-potential-score-val="${area.id}">${score}</div>
          </div>
        </div>
      </div>`;
    });
  }
  html += '</div>';
  html += `<div class="potential-result ${filledCount >= 3 ? 'show' : ''}" id="potentialResult">
    <strong>Более здоровый мозг — это больше свободы.</strong>
    <span>Не только меньше проблем, но и больше способности действовать, выбирать и раскрывать потенциал.</span>
    <textarea class="input-field" id="potentialFirstStep" placeholder="Первый маленький шаг к этому потенциалу...">${escapeHtml(answer.firstStep)}</textarea>
  </div>`;
  html += '</div>';
  return html;
}

/* --- День 12: Поле влияний --- */
function renderBrainBattle() {
  const answer = normalizeBrainBattleAnswer();
  const threatPower = Math.min(1, answer.threats.length / 4).toFixed(2);
  const allyPower = Math.min(1, answer.allies.length / 4).toFixed(2);
  const canPlan = answer.threats.length > 0 && answer.allies.length > 0;
  let html = `<div class="brain-battle" style="--threat-power:${threatPower};--ally-power:${allyPower};margin-top:12px">`;
  html += `<div class="battle-map" aria-label="Карта влияний">
    <div class="battle-pulse threat-pulse"></div>
    <div class="battle-pulse ally-pulse"></div>
    <div class="battle-brain"><i class="fa-solid fa-brain"></i></div>
    <div class="battle-count threat-count"><strong>${answer.threats.length}</strong><span>атакуют</span></div>
    <div class="battle-count ally-count"><strong>${answer.allies.length}</strong><span>защищают</span></div>
  </div>`;
  html += '<div class="battle-columns">';
  html += '<div class="battle-panel threats"><h4><i class="fa-solid fa-triangle-exclamation"></i> Атакуют мозг</h4><div class="battle-chip-wrap">';
  BRAIN_BATTLE_THREATS.forEach(item => {
    html += `<button type="button" class="battle-chip threat ${answer.threats.includes(item.id) ? 'selected' : ''}" data-battle-threat="${item.id}">
      <i class="fa-solid ${item.icon}"></i><span>${item.name}</span>
    </button>`;
  });
  html += '</div></div>';
  html += '<div class="battle-panel allies"><h4><i class="fa-solid fa-shield-halved"></i> Защищают мозг</h4><div class="battle-chip-wrap">';
  BRAIN_BATTLE_ALLIES.forEach(item => {
    html += `<button type="button" class="battle-chip ally ${answer.allies.includes(item.id) ? 'selected' : ''}" data-battle-ally="${item.id}">
      <i class="fa-solid ${item.icon}"></i><span>${item.name}</span>
    </button>`;
  });
  html += '</div></div></div>';
  html += `<div class="battle-plan ${canPlan ? 'show' : ''}" id="brainBattlePlan">
    <strong>Мой ход воина мозга</strong>
    <label for="battleFocus">Главная атака на сегодня</label>
    <select class="input-field" id="battleFocus" ${canPlan ? '' : 'disabled'}>
      ${answer.threats.map(id => `<option value="${id}" ${answer.focusThreat === id ? 'selected' : ''}>${escapeHtml(getBrainBattleName(BRAIN_BATTLE_THREATS, id))}</option>`).join('')}
    </select>
    <textarea class="input-field" id="battleShieldAction" placeholder="Как я защищу мозг от этого влияния?">${escapeHtml(answer.shieldAction)}</textarea>
  </div>`;
  html += '</div>';
  return html;
}

/* --- День 13: Цепочка вдохновения --- */
function renderInspiration() {
  const answer = normalizeInspirationAnswer();
  const filledCount = getFilledInspirationCount(answer);
  let html = `<div class="inspiration-task" style="margin-top:12px">`;
  html += `<div class="inspiration-map" aria-label="Цепочка вдохновения">
    <div class="inspiration-center"><i class="fa-solid fa-seedling"></i><span>Моё настоящее<br>выздоровление</span></div>
    ${[0,1,2].map(index => `<div class="inspiration-ray ray-${index + 1} ${index < filledCount ? 'active' : ''}">
      <span>${index + 1}</span>
    </div>`).join('')}
  </div>`;
  html += `<div class="inspiration-progress"><strong id="inspirationFilled">${filledCount}</strong> человека описано. Минимум для завершения — 2.</div>`;
  html += '<div class="inspiration-signs"><div class="answer-label">Что во мне может стать заметным примером?</div><div class="tags-wrap">';
  RECOVERY_SIGNS.forEach(sign => {
    html += `<button type="button" class="inspiration-sign ${answer.signs.includes(sign.id) ? 'selected' : ''}" data-recovery-sign="${sign.id}">
      <i class="fa-solid ${sign.icon}"></i><span>${sign.name}</span>
    </button>`;
  });
  html += '</div></div>';
  html += '<div class="inspiration-people">';
  answer.people.forEach((person, index) => {
    const complete = person.name.trim() && person.visibleChange.trim() && person.firstSignal.trim();
    html += `<div class="inspiration-card ${complete ? 'complete' : ''}">
      <div class="inspiration-card-head">
        <span>${index + 1}</span>
        <strong>${index < 2 ? 'Человек, которого может вдохновить мой пример' : 'Ещё один человек, если он приходит на ум'}</strong>
      </div>
      <input class="input-field inspiration-name" data-inspiration-idx="${index}" placeholder="Кто это?" value="${escapeHtml(person.name)}">
      <textarea class="input-field inspiration-change" data-inspiration-change="${index}" placeholder="Что именно в моём восстановлении может его/её вдохновить?">${escapeHtml(person.visibleChange)}</textarea>
      <input class="input-field inspiration-signal" data-inspiration-signal="${index}" placeholder="Какой мягкий первый сигнал я могу подать?" value="${escapeHtml(person.firstSignal)}">
    </div>`;
  });
  html += '</div>';
  html += `<div class="inspiration-result ${filledCount >= 2 ? 'show' : ''}" id="inspirationResult">
    <strong>Выздоровление одного человека может стать разрешением для другого начать свой путь.</strong>
    <textarea class="input-field" id="inspirationFirstStep" placeholder="С чего я начну без давления и проповедей?">${escapeHtml(answer.firstStep)}</textarea>
  </div>`;
  html += '</div>';
  return html;
}

/* --- День 14: Лестница Нэнси --- */
function renderNancyStep() {
  const answer = normalizeNancyStepAnswer();
  const selectedIndex = NANCY_STEPS.findIndex(step => step.id === answer.step);
  const selectedStep = NANCY_STEPS[selectedIndex];
  let html = `<div class="nancy-task" style="margin-top:12px">`;
  html += '<div class="nancy-stairs" aria-label="Лестница маленьких шагов Нэнси">';
  NANCY_STEPS.forEach((step, index) => {
    const isSelected = answer.step === step.id;
    const isPassed = selectedIndex >= 0 && index < selectedIndex;
    html += `<div class="nancy-stair ${isSelected ? 'selected' : ''} ${isPassed ? 'passed' : ''}" style="--stair-height:${54 + index * 8}px">
      <span class="nancy-stair-icon"><i class="fa-solid ${step.icon}"></i></span>
      <span>${step.name}</span>
    </div>`;
  });
  html += '</div>';
  html += `<div class="nancy-progress">${selectedStep ? `Выбрана ступень: <strong>${escapeHtml(selectedStep.name)}</strong>` : 'Выберите одну ступень, с которой реально начать сегодня.'}</div>`;
  html += '<div class="nancy-step-grid">';
  NANCY_STEPS.forEach(step => {
    html += `<button type="button" class="nancy-step-card ${answer.step === step.id ? 'selected' : ''}" data-nancy-step="${step.id}">
      <span><i class="fa-solid ${step.icon}"></i></span>
      <strong>${step.name}</strong>
      <em>${step.desc}</em>
    </button>`;
  });
  html += '</div>';
  html += `<div class="nancy-plan ${answer.step ? 'show' : ''}" id="nancyPlan">
    <div class="answer-label">Какой темп даст мне больше шансов?</div>
    <div class="pace-toggle" role="group" aria-label="Темп движения">
      <button type="button" class="${answer.pace === 'fast' ? 'selected' : ''}" data-nancy-pace="fast"><i class="fa-solid fa-bolt"></i> Быстрый рывок</button>
      <button type="button" class="${answer.pace === 'gradual' ? 'selected' : ''}" data-nancy-pace="gradual"><i class="fa-solid fa-shoe-prints"></i> Постепенно</button>
    </div>
    <textarea class="input-field" id="nancyMicroStep" placeholder="Мой первый микрошаг сегодня...">${escapeHtml(answer.microStep)}</textarea>
    <input class="input-field" id="nancyWhen" placeholder="Когда именно сегодня?" value="${escapeHtml(answer.when)}">
    <button class="btn btn-secondary nancy-commit" id="btnNancyCommit" ${answer.step && answer.pace && answer.microStep.trim() && answer.when.trim() ? '' : 'disabled'}>
      <i class="fa-solid fa-shoe-prints"></i> Поставить первый шаг
    </button>
  </div>`;
  html += `<div class="nancy-result ${answer.committed ? 'show' : ''}" id="nancyResult">
    <strong>Первый шаг поставлен.</strong>
    <span>Большие изменения начинаются не с идеального плана, а с первого повторяемого шага.</span>
  </div>`;
  html += '</div>';
  return html;
}

/* --- День 15: Овчарка для близких --- */
function renderShepherd() {
  const answer = normalizeShepherdAnswer();
  const filledCount = getFilledShepherdCount(answer);
  let html = `<div class="shepherd-task" style="margin-top:12px">`;
  html += `<div class="shepherd-role-map" aria-label="Моя роль сегодня">
    <div class="shepherd-role muted"><i class="fa-solid fa-triangle-exclamation"></i><span>Волк</span></div>
    <div class="shepherd-role muted"><i class="fa-solid fa-user-group"></i><span>Овца</span></div>
    <div class="shepherd-role active"><i class="fa-solid fa-shield-halved"></i><span>Овчарка</span></div>
  </div>`;
  html += `<div class="shepherd-progress">
    <div class="shepherd-shields" aria-label="Прогресс карты защиты">
      ${[0,1,2,3].map(index => `<span class="${index < filledCount ? 'active' : ''}"><i class="fa-solid fa-shield-halved"></i></span>`).join('')}
    </div>
    <p><strong id="shepherdFilled">${filledCount}</strong> человека описано. Минимум для завершения — 2.</p>
  </div>`;
  html += '<div class="shepherd-people">';
  answer.people.forEach((person, index) => {
    const complete = person.name.trim() && person.threats.length && person.support && person.action.trim();
    html += `<div class="shepherd-card ${complete ? 'complete' : ''}">
      <div class="shepherd-card-head">
        <span>${index + 1}</span>
        <strong>${index < 2 ? 'Человек, которому нужна моя защита' : 'Ещё один человек, если он приходит на ум'}</strong>
      </div>
      <input class="input-field shepherd-name" data-shepherd-idx="${index}" placeholder="Кому нужна моя защита?" value="${escapeHtml(person.name)}">
      <div class="answer-label">От чего я хочу его/её защитить?</div>
      <div class="shepherd-threats tags-wrap">
        ${SHEPHERD_THREATS.map(threat => `<button type="button" class="shepherd-chip threat ${person.threats.includes(threat.id) ? 'selected' : ''}" data-shepherd-threat="${threat.id}" data-shepherd-threat-idx="${index}">
          <i class="fa-solid ${threat.icon}"></i><span>${threat.name}</span>
        </button>`).join('')}
      </div>
      <div class="answer-label">Как я поддержу?</div>
      <div class="shepherd-support">
        ${SHEPHERD_SUPPORT_STYLES.map(style => `<button type="button" class="${person.support === style.id ? 'selected' : ''}" data-shepherd-support="${style.id}" data-shepherd-support-idx="${index}">
          <i class="fa-solid ${style.icon}"></i><span>${style.name}</span>
        </button>`).join('')}
      </div>
      <textarea class="input-field shepherd-action" data-shepherd-action="${index}" placeholder="Один мягкий защитный шаг...">${escapeHtml(person.action)}</textarea>
    </div>`;
  });
  html += '</div>';
  html += `<div class="shepherd-result ${filledCount >= 2 ? 'show' : ''}" id="shepherdResult">
    <strong>Быть овчаркой — значит защищать тех, кого любишь, не нападая и не управляя ими.</strong>
    <textarea class="input-field" id="shepherdBoundary" placeholder="Моя граница: как я помогу без давления?">${escapeHtml(answer.boundary)}</textarea>
  </div>`;
  html += '</div>';
  return html;
}

/* --- День 16: Неловкий старт --- */
function renderBrainStart() {
  const answer = normalizeBrainStartAnswer();
  const hasDecision = Boolean(answer.decision);
  const canCommit = answer.decision &&
    (answer.decision !== 'other' || answer.customDecision.trim()) &&
    answer.awkward.length &&
    answer.support.trim() &&
    answer.nextStep.trim() &&
    answer.restart.trim();
  const horizonFill = answer.horizon === 30 ? 33 : answer.horizon === 60 ? 66 : 100;

  let html = `<div class="brain-start-task" style="--horizon-fill:${horizonFill}%;margin-top:12px">`;
  html += `<div class="brain-start-timeline" aria-label="Горизонт адаптации">
    <div class="timeline-line"></div>
    ${[30, 60, 90].map(days => `<button type="button" class="timeline-step ${answer.horizon === days ? 'selected' : ''}" data-start-horizon="${days}">
      <strong>${days}</strong><span>дней</span>
    </button>`).join('')}
  </div>`;
  html += '<div class="brain-start-note"><i class="fa-solid fa-seedling"></i><span>Сначала неловко — это не провал, это мозг строит новые пути.</span></div>';

  html += '<div class="answer-label">Одно решение ради здоровья мозга</div>';
  html += '<div class="brain-start-decisions">';
  BRAIN_START_DECISIONS.forEach(decision => {
    html += `<button type="button" class="brain-start-card ${answer.decision === decision.id ? 'selected' : ''}" data-start-decision="${decision.id}">
      <span><i class="fa-solid ${decision.icon}"></i></span>
      <strong>${decision.name}</strong>
      <em>${decision.desc}</em>
    </button>`;
  });
  html += '</div>';

  html += `<div class="brain-start-plan ${hasDecision ? 'show' : ''}" id="brainStartPlan">
    <input class="input-field ${answer.decision === 'other' ? 'show' : ''}" id="brainStartCustom" placeholder="Сформулируйте своё одно решение..." value="${escapeHtml(answer.customDecision)}">
    <div class="answer-label">Что может быть неловко в начале?</div>
    <div class="brain-start-awkward tags-wrap">
      ${BRAIN_START_AWKWARD.map(item => `<button type="button" class="brain-start-chip ${answer.awkward.includes(item.id) ? 'selected' : ''}" data-start-awkward="${item.id}">
        <i class="fa-solid ${item.icon}"></i><span>${item.name}</span>
      </button>`).join('')}
    </div>
    <textarea class="input-field" id="brainStartSupport" placeholder="Как я буду мягче к себе, когда будет трудно?">${escapeHtml(answer.support)}</textarea>
    <textarea class="input-field" id="brainStartNextStep" placeholder="Первый маленький шаг в ближайшие 24 часа...">${escapeHtml(answer.nextStep)}</textarea>
    <input class="input-field" id="brainStartRestart" placeholder="Если я ошибусь, я начну снова с..." value="${escapeHtml(answer.restart)}">
    <button class="btn btn-secondary brain-start-commit" id="btnBrainStartCommit" ${canCommit ? '' : 'disabled'}>
      <i class="fa-solid fa-check"></i> Зафиксировать решение
    </button>
  </div>`;
  html += `<div class="brain-start-result ${answer.committed ? 'show' : ''}" id="brainStartResult">
    <strong>Моё решение принято.</strong>
    <span>Ошибки ожидаемы, настойчивость важнее идеального старта.</span>
  </div>`;
  html += '</div>';
  return html;
}

/* --- День 17: Здоровый ритм --- */
function renderHealthyRhythm() {
  const answer = normalizeHealthyRhythmAnswer();
  const canAnswerQuestions = answer.changes.length >= 2;
  const rhythmFill = Math.min(100, Math.max(22, answer.changes.length * 18 + (answer.changed.trim() ? 12 : 0) + (answer.support.trim() ? 12 : 0)));

  let html = `<div class="healthy-rhythm-task" style="--rhythm-fill:${rhythmFill}%;margin-top:12px">`;
  html += `<div class="rhythm-timeline" aria-label="Линия здорового ритма">
    <div class="rhythm-line"></div>
    <div class="rhythm-stage">
      <span>1–3</span>
      <strong>начало</strong>
    </div>
    <div class="rhythm-stage active">
      <span>2–6</span>
      <strong>ритм</strong>
    </div>
    <div class="rhythm-stage">
      <span>∞</span>
      <strong>образ жизни</strong>
    </div>
  </div>`;
  html += `<div class="rhythm-wave" aria-label="Волна ритма">
    ${[0,1,2,3,4].map(index => `<span class="${index < answer.changes.length ? 'active' : ''}" style="--wave-delay:${index * 0.08}s"></span>`).join('')}
  </div>`;
  html += '<div class="answer-label">Что уже изменилось с начала программы?</div>';
  html += '<div class="rhythm-changes tags-wrap">';
  HEALTHY_RHYTHM_CHANGES.forEach(change => {
    html += `<button type="button" class="rhythm-chip ${answer.changes.includes(change.id) ? 'selected' : ''}" data-rhythm-change="${change.id}">
      <i class="fa-solid ${change.icon}"></i><span>${change.name}</span>
    </button>`;
  });
  html += '</div>';
  html += `<div class="rhythm-progress"><strong id="rhythmChangeCount">${answer.changes.length}</strong> изменения выбрано. Для завершения нужно минимум 2.</div>`;
  html += `<div class="rhythm-questions ${canAnswerQuestions ? 'show' : ''}" id="rhythmQuestions">
    <textarea class="input-field" id="healthyRhythmChanged" placeholder="Как я изменился с тех пор, как начал программу, полезную для мозга?">${escapeHtml(answer.changed)}</textarea>
    <textarea class="input-field" id="healthyRhythmSupport" placeholder="Что помогает мне продолжать?">${escapeHtml(answer.support)}</textarea>
  </div>`;
  html += `<div class="rhythm-return ${canAnswerQuestions ? 'show' : ''}" id="rhythmReturn">
    <div class="answer-label">Если будет плохой день</div>
    <div class="rhythm-return-options">
      ${HEALTHY_RHYTHM_RETURNS.map(item => `<button type="button" class="${answer.returnMode === item.id ? 'selected' : ''}" data-rhythm-return="${item.id}">
        <i class="fa-solid ${item.icon}"></i><span>${item.name}</span>
      </button>`).join('')}
    </div>
    <input class="input-field" id="healthyRhythmReturnStep" placeholder="Мой первый шаг возвращения..." value="${escapeHtml(answer.returnStep)}">
  </div>`;
  html += `<div class="rhythm-result ${isHealthyRhythmReady(answer) ? 'show' : ''}" id="healthyRhythmResult">
    <strong>Я нахожу свой ритм.</strong>
    <span>Ошибки становятся реже, а возвращение — быстрее.</span>
  </div>`;
  html += '</div>';
  return html;
}

/* --- День 18: Автоматическая фаза --- */
function renderAutomaticPhase() {
  const answer = normalizeAutomaticPhaseAnswer();
  const canFillWays = answer.habits.length >= 3;
  const filledWays = getFilledAutomaticWaysCount(answer);
  const pilotFill = Math.min(100, Math.max(18, answer.habits.length * 11 + filledWays * 16 + (answer.returnMode ? 10 : 0)));

  let html = `<div class="automatic-task" style="--pilot-fill:${pilotFill}%;margin-top:12px">`;
  html += `<div class="automatic-timeline" aria-label="Автоматическая фаза">
    <div class="automatic-line"></div>
    ${[6, 9, 12].map(month => `<div class="automatic-stage ${month === 9 ? 'active' : ''}">
      <span>${month}</span><strong>мес.</strong>
    </div>`).join('')}
  </div>`;
  html += `<div class="automatic-nature" aria-label="Вторая натура">
    <div><i class="fa-solid fa-infinity"></i><span>Вторая натура</span></div>
    <div class="automatic-dots">
      ${[0,1,2].map(index => `<span class="${index < Math.min(3, answer.habits.length) ? 'active' : ''}"></span>`).join('')}
    </div>
  </div>`;

  html += '<div class="answer-label">Что стало бы естественным для меня?</div>';
  html += '<div class="automatic-habits tags-wrap">';
  AUTOMATIC_HABITS.forEach(habit => {
    html += `<button type="button" class="automatic-chip ${answer.habits.includes(habit.id) ? 'selected' : ''}" data-auto-habit="${habit.id}">
      <i class="fa-solid ${habit.icon}"></i><span>${habit.name}</span>
    </button>`;
  });
  html += '</div>';
  html += `<div class="automatic-progress"><strong id="automaticHabitCount">${answer.habits.length}</strong> привычки выбрано. Для завершения нужно минимум 3.</div>`;

  html += `<div class="automatic-ways ${canFillWays ? 'show' : ''}" id="automaticWays">
    ${answer.ways.map((way, index) => `<div class="automatic-way-card ${way.text.trim() ? 'complete' : ''}">
      <div class="automatic-way-head">
        <span>${index + 1}</span>
        <strong>Способ, которым моя жизнь станет лучше</strong>
      </div>
      <textarea class="input-field automatic-way-text" data-auto-way="${index}" placeholder="Например: больше энергии к вечеру, меньше внутренней борьбы, больше уверенности...">${escapeHtml(way.text)}</textarea>
      <div class="automatic-impact">
        <label>Насколько это изменит мой обычный день?</label>
        <div class="slider-row">
          <input type="range" min="1" max="5" value="${way.impact}" data-auto-impact="${index}">
          <div class="slider-val" data-auto-impact-val="${index}">${way.impact}</div>
        </div>
      </div>
    </div>`).join('')}
  </div>`;

  html += `<div class="automatic-return ${canFillWays ? 'show' : ''}" id="automaticReturn">
    <div class="answer-label">Если привычка прервётся</div>
    <div class="automatic-return-options">
      ${AUTOMATIC_RETURNS.map(item => `<button type="button" class="${answer.returnMode === item.id ? 'selected' : ''}" data-auto-return="${item.id}">
        <i class="fa-solid ${item.icon}"></i><span>${item.name}</span>
      </button>`).join('')}
    </div>
    <input class="input-field" id="automaticReturnPhrase" placeholder="Моя фраза возвращения..." value="${escapeHtml(answer.returnPhrase)}">
  </div>`;
  html += `<div class="automatic-result ${isAutomaticPhaseReady(answer) ? 'show' : ''}" id="automaticResult">
    <strong>Автопилот настроен.</strong>
    <span>Я строю не идеальную неделю, а образ жизни, к которому возвращаюсь автоматически.</span>
  </div>`;
  html += '</div>';
  return html;
}

/* =========================================
   ИНИЦИАЛИЗАЦИЯ ЗАДАНИЙ (ПРИВЯЗКА СОБЫТИЙ)
   ========================================= */
function initDayTask(dayId, mode) {
  if (mode === 'readonly') return;

  // Кнопка "Назад"
  const backButton = document.getElementById('btnBack');
  if (backButton) backButton.addEventListener('click', () => {
    if (activeTab === 'today') activeTab = 'days';
    activeDay = null;
    updateNav();
    render();
  });

  // Кнопка "Я прочитал"
  const markReadButton = document.getElementById('btnMarkRead');
  if (markReadButton) markReadButton.addEventListener('click', () => {
    unlockDayTask(dayId);
    saveState();
    showToast('Задание открыто');
    render();
  });

  // Кнопка "Завершить день"
  const completeButton = document.getElementById('btnCompleteDay');
  if (completeButton) completeButton.addEventListener('click', () => {
    completeDay(dayId);
    saveState();
    showToast('День выполнен');
    setTimeout(() => {
      activeDay = state.allUnlocked ? getCurrentDay() : null;
      render();
    }, 600);
  });

  // Подключает обработчики только для открытого и ещё не завершённого задания.
  if (isDayUnlocked(dayId) && !isDayCompleted(dayId)) {
    switch(DAYS[dayId-1].taskType) {
      case 'reasons': initReasons(); break;
      case 'friends': initFriends(); break;
      case 'judgment': initJudgment(dayId); break;
      case 'achievements': initAchievements(); break;
      case 'letter': initLetter(dayId); break;
      case 'loveScale': initLoveScale(); break;
      case 'brightMinds': initBrightMinds(dayId); break;
      case 'habits': initHabits(); break;
      case 'strategy': initStrategy(); break;
      case 'scales': initScales(dayId); break;
      case 'potential': initPotential(); break;
      case 'brainBattle': initBrainBattle(); break;
      case 'inspiration': initInspiration(); break;
      case 'nancyStep': initNancyStep(); break;
      case 'shepherd': initShepherd(); break;
      case 'brainStart': initBrainStart(); break;
      case 'healthyRhythm': initHealthyRhythm(); break;
      case 'automaticPhase': initAutomaticPhase(); break;
    }
  }
}

/* --- Инициализаторы --- */

function initReasons() {
  normalizeReasonsAnswer();
  function updateSealButton() {
    const sealButton = document.getElementById('btnSeal');
    if (!sealButton) return;
    sealButton.disabled = !state.answers.day1.reasons.every(reason => reason.trim());
  }
  document.querySelectorAll('.reason-input').forEach(input => {
    input.addEventListener('input', e => {
      state.answers.day1.reasons[+e.target.dataset.idx] = e.target.value;
      saveState();
      updateSealButton();
    });
  });
  const sealButton = document.getElementById('btnSeal');
  if (sealButton) sealButton.addEventListener('click', () => {
    const filled = state.answers.day1.reasons.filter(r => r.trim()).length;
    if (filled < 3) { showToast('Напишите все три причины', 'info'); return; }
    state.answers.day1.sealed = true;
    saveState();
    document.querySelectorAll('.envelope').forEach((env, i) => {
      setTimeout(() => env.classList.add('flipped'), i * 200);
    });
    setTimeout(() => render(), 1100);
    showToast('Намерения зафиксированы');
  });
  updateSealButton();
}

function initFriends() {
  normalizeFriendsAnswer();
  function updateFriendRow(idx) {
    const friend = state.answers.day2.friends[idx];
    const hasName = Boolean(friend.name.trim());
    if (!hasName) {
      friend.helped = false;
      friend.type = '';
    }
    const button = document.querySelector(`.friend-toggle[data-idx="${idx}"]`);
    if (button) {
      button.disabled = !hasName;
      button.classList.toggle('on', hasName && friend.helped);
    }
    const select = document.querySelector(`.friend-type[data-idx="${idx}"]`);
    if (select) {
      select.value = friend.type;
      select.classList.toggle('show', hasName && friend.helped);
    }
  }
  document.querySelectorAll('.friend-name').forEach(input => {
    input.addEventListener('input', e => {
      const idx = +e.target.dataset.idx;
      state.answers.day2.friends[idx].name = e.target.value;
      updateFriendRow(idx);
      saveState();
      updateFriendInsight();
    });
  });
  document.querySelectorAll('.friend-toggle').forEach(button => {
    button.addEventListener('click', () => {
      const idx = +button.dataset.idx;
      if (!state.answers.day2.friends[idx].name.trim()) {
        showToast('Сначала укажите имя друга', 'info');
        return;
      }
      state.answers.day2.friends[idx].helped = !state.answers.day2.friends[idx].helped;
      if (!state.answers.day2.friends[idx].helped) state.answers.day2.friends[idx].type = '';
      updateFriendRow(idx);
      const sel = document.querySelector(`.friend-type[data-idx="${idx}"]`);
      if (sel) sel.classList.toggle('show', state.answers.day2.friends[idx].helped);
      saveState(); updateFriendInsight();
    });
  });
  document.querySelectorAll('.friend-type').forEach(sel => {
    sel.addEventListener('change', e => { state.answers.day2.friends[+e.target.dataset.idx].type = e.target.value; saveState(); });
  });
  updateFriendInsight();
}

function updateFriendInsight() {
  const box = document.getElementById('friendInsight');
  if (!box) return;
  const progressText = document.querySelector('.friends-progress strong');
  const progressSubtext = document.querySelector('.friends-progress span');
  const progressCircle = document.querySelector('.friends-progress .progress');
  const total = state.answers.day2.friends.filter(f => f.name.trim()).length;
  const helped = state.answers.day2.friends.filter(f => f.name.trim() && f.helped).length;
  const progress = Math.round((total / 10) * 100);
  if (progressText) progressText.textContent = `${total} из 10 друзей`;
  if (progressSubtext) progressSubtext.textContent = `${progress}% списка заполнено`;
  if (progressCircle) progressCircle.style.strokeDashoffset = 113 - (113 * total / 10);
  if (total === 10) {
    const pct = Math.round((helped / 10) * 100);
    box.textContent = `Более 50% людей сталкиваются с проблемами психического здоровья. Ваш круг: ${pct}% — вы не одиноки.`;
    box.classList.add('show');
  } else {
    box.classList.remove('show');
  }
}

function initJudgment(dayId) {
  normalizeJudgmentAnswer();
  function updateFlipButton() {
    const flipButton = document.getElementById('btnFlipJudgment');
    if (!flipButton) return;
    const canFlip = state.answers.day3.people.every(person => person.name.trim() && person.judgment.trim() && (!person.hasBrainIssue || person.how.trim()));
    flipButton.disabled = !canFlip;
  }
  document.querySelectorAll('.j-name').forEach(input => {
    input.addEventListener('input', e => { state.answers.day3.people[+e.target.dataset.idx].name = e.target.value; saveState(); updateFlipButton(); });
  });
  document.querySelectorAll('.j-judgment').forEach(input => {
    input.addEventListener('input', e => { state.answers.day3.people[+e.target.dataset.idx].judgment = e.target.value; saveState(); updateFlipButton(); });
  });
  document.querySelectorAll('.judgment-card .toggle').forEach(button => {
    button.addEventListener('click', () => {
      const idx = +button.dataset.idx;
      state.answers.day3.people[idx].hasBrainIssue = !state.answers.day3.people[idx].hasBrainIssue;
      button.classList.toggle('on');
      const how = document.querySelector(`.j-how[data-idx="${idx}"]`);
      if (how) how.closest('.j-how-wrap').classList.toggle('show', state.answers.day3.people[idx].hasBrainIssue);
      saveState();
      updateFlipButton();
    });
  });
  document.querySelectorAll('.j-how').forEach(input => {
    input.addEventListener('input', e => { state.answers.day3.people[+e.target.dataset.idx].how = e.target.value; saveState(); updateFlipButton(); });
  });
  document.querySelectorAll('[data-remove]').forEach(button => {
    button.addEventListener('click', e => {
      e.stopPropagation();
      const idx = +button.dataset.remove;
      state.answers.day3.people.splice(idx, 1);
      saveState();
      render(); // перерендерим день
    });
  });
  const flipButton = document.getElementById('btnFlipJudgment');
  if (flipButton) flipButton.addEventListener('click', () => {
    const canFlip = state.answers.day3.people.every(person => person.name.trim() && person.judgment.trim() && (!person.hasBrainIssue || person.how.trim()));
    if (!canFlip) {
      showToast('Заполните все оставшиеся карточки', 'info');
      return;
    }
    state.answers.day3.flipped = true;
    saveState();
    document.querySelectorAll('.judgment-inner').forEach((el, i) => {
      setTimeout(() => el.classList.add('flipped'), i * 150);
    });
    flipButton.style.display = 'none';
    showToast('Посмотрите на них с новой стороны', 'info');
  });
}

function initAchievements() {
  normalizeAchievementsAnswer();
  document.querySelectorAll('.ach-what').forEach(input => {
    input.addEventListener('input', e => {
      const idx = +e.target.dataset.idx;
      state.answers.day4.achievements[idx].achievement = e.target.value;
      updateAlive(idx);
      saveState();
    });
  });
  document.querySelectorAll('.ach-who').forEach(input => {
    input.addEventListener('input', e => {
      const idx = +e.target.dataset.idx;
      state.answers.day4.achievements[idx].who = e.target.value;
      updateAlive(idx);
      saveState();
    });
  });
  function updateAlive(idx) {
    const a = state.answers.day4.achievements[idx];
    const card = document.getElementById('ach' + idx);
    if (card) {
      const alive = !!(a.achievement && a.who);
      card.classList.toggle('alive', alive);
      const creator = card.querySelector('.achievement-creator');
      if (creator) {
        creator.classList.toggle('show', alive);
        creator.innerHTML = `Мозг <strong>${escapeHtml(a.who)}</strong> создал это`;
      }
    }
    const insight = document.getElementById('achievementInsight');
    if (insight) insight.classList.toggle('show', state.answers.day4.achievements.every(item => item.achievement && item.who));
  }
  const insightButton = document.getElementById('btnAchievementInsight');
  if (insightButton) insightButton.addEventListener('click', () => {
    const insight = document.getElementById('achievementInsight');
    if (insight) insight.classList.add('celebrated');
    showToast('Ваш мозг — такого же масштаба', 'info');
  });
}

function initLetter(dayId) {
  if (!state.answers.day5) state.answers.day5 = { letter: '', sent: false };
  const textarea = document.getElementById('letterText');
  if (textarea) textarea.addEventListener('input', e => { state.answers.day5.letter = e.target.value; saveState(); });
  const sendButton = document.getElementById('btnSendLetter');
  if (sendButton) sendButton.addEventListener('click', () => {
    if (!state.answers.day5.letter.trim()) { showToast('Напишите хотя бы пару строк', 'info'); return; }
    state.answers.day5.sent = true;
    saveState();
    const card = document.getElementById('letterCard');
    if (card) { card.style.animation = 'flyUp 0.6s ease forwards'; }
    setTimeout(() => render(), 700);
    showToast('Письмо доставлено');
  });
}

function initLoveScale() {
  if (!state.answers.day6) state.answers.day6 = { loveOthers: 5, loveBrain: 5, reflection: '' };
  const othersLoveSlider = document.getElementById('sliderOthers');
  const brainLoveSlider = document.getElementById('sliderBrain');
  const othersLoveValue = document.getElementById('valOthers');
  const brainLoveValue = document.getElementById('valBrain');

  function updateDiff() {
    const diff = state.answers.day6.loveOthers - state.answers.day6.loveBrain;
    const box = document.getElementById('diffResult');
    if (!box) return;
    const isBad = diff >= 3;
    box.className = `diff-result ${isBad ? 'bad' : 'good'} show`;
    box.textContent = isBad ? 'Ваш мозг получает меньше любви, чем он заслуживает' : 'Вы относитесь к своему мозгу с заботой';
    const textarea = document.getElementById('loveReflection');
    if (textarea) textarea.placeholder = isBad ? 'Почему возникает эта разница?' : 'Что помогает вам так заботиться о мозге?';
  }

  if (othersLoveSlider) othersLoveSlider.addEventListener('input', e => {
    state.answers.day6.loveOthers = +e.target.value;
    othersLoveValue.textContent = e.target.value;
    saveState(); updateDiff();
  });
  if (brainLoveSlider) brainLoveSlider.addEventListener('input', e => {
    state.answers.day6.loveBrain = +e.target.value;
    brainLoveValue.textContent = e.target.value;
    saveState(); updateDiff();
  });
  const textarea = document.getElementById('loveReflection');
  if (textarea) textarea.addEventListener('input', e => { state.answers.day6.reflection = e.target.value; saveState(); });
}

function initBrightMinds(dayId) {
  normalizeBrightMindsAnswer();
  document.querySelectorAll('.risk-item').forEach(item => {
    item.addEventListener('click', () => {
      const idx = +item.dataset.ridx;
      state.answers.day7.expanded = state.answers.day7.expanded === idx ? null : idx;
      saveState();
      render();
    });
  });
  document.querySelectorAll('.risk-toggle').forEach(button => {
    button.addEventListener('click', e => {
      e.stopPropagation();
      const idx = +button.dataset.ridx;
      state.answers.day7.risks[idx] = !state.answers.day7.risks[idx];
      saveState();
      render(); // перерендерим для обновления радара
    });
  });
}

function initHabits() {
  normalizeHabitsAnswer();
  document.querySelectorAll('[data-habit]').forEach(tag => {
    tag.addEventListener('click', () => {
      const val = tag.dataset.habit;
      const arr = state.answers.day8.habits;
      const idx = arr.indexOf(val);
      if (idx >= 0) {
        arr.splice(idx, 1);
        delete state.answers.day8.links[val];
        if (state.answers.day8.activeHabit === val) state.answers.day8.activeHabit = arr[0] || '';
      } else {
        arr.push(val);
        state.answers.day8.links[val] = [];
        state.answers.day8.activeHabit = val;
      }
      syncHabitConsequences(state.answers.day8);
      saveState();
      render();
    });
  });
  document.querySelectorAll('[data-active-habit]').forEach(button => {
    button.addEventListener('click', () => {
      state.answers.day8.activeHabit = button.dataset.activeHabit;
      saveState();
      render();
    });
  });
  document.querySelectorAll('[data-link-habit]').forEach(tag => {
    tag.addEventListener('click', () => {
      const habit = tag.dataset.linkHabit;
      const consequence = tag.dataset.consequence;
      if (!state.answers.day8.links[habit]) state.answers.day8.links[habit] = [];
      const arr = state.answers.day8.links[habit];
      const idx = arr.indexOf(consequence);
      if (idx >= 0) arr.splice(idx, 1);
      else arr.push(consequence);
      syncHabitConsequences(state.answers.day8);
      saveState();
      render();
    });
  });
  const wa = document.getElementById('worstAspect');
  if (wa) wa.addEventListener('input', e => { state.answers.day8.worst = e.target.value; saveState(); });
}

function initStrategy() {
  normalizeStrategyAnswer();
  function clearPromiseBadge() {
    state.answers.day9.promised = false;
    const badge = document.querySelector('.promise-badge');
    if (badge) badge.remove();
  }
  document.querySelectorAll('.strategy-card').forEach(card => {
    card.addEventListener('click', () => {
      const idx = +card.dataset.sidx;
      state.answers.day9.strategy = idx;
      clearPromiseBadge();
      saveState();
      document.querySelectorAll('.strategy-card').forEach(c => c.classList.remove('selected'));
      card.classList.add('selected');
      const pl = document.getElementById('planner');
      if (pl) pl.classList.add('show');
    });
  });
  const pd = document.getElementById('planDate');
  if (pd) pd.addEventListener('change', e => { state.answers.day9.date = e.target.value; clearPromiseBadge(); saveState(); });
  const pt = document.getElementById('planTime');
  if (pt) pt.addEventListener('change', e => { state.answers.day9.time = e.target.value; clearPromiseBadge(); saveState(); });
  const pf = document.getElementById('planFreq');
  if (pf) pf.addEventListener('change', e => {
    state.answers.day9.frequency = e.target.value;
    if (state.answers.day9.frequency !== 'Другое') state.answers.day9.frequencyOther = '';
    const other = document.getElementById('planFreqOther');
    if (other) other.classList.toggle('show', state.answers.day9.frequency === 'Другое');
    clearPromiseBadge();
    saveState();
  });
  const pfo = document.getElementById('planFreqOther');
  if (pfo) pfo.addEventListener('input', e => { state.answers.day9.frequencyOther = e.target.value; clearPromiseBadge(); saveState(); });
  const promiseButton = document.getElementById('btnPromise');
  if (promiseButton) promiseButton.addEventListener('click', () => {
    if (state.answers.day9.strategy === null) {
      showToast('Сначала выберите стратегию', 'info');
      return;
    }
    const hasCustomFrequency = state.answers.day9.frequency !== 'Другое' || state.answers.day9.frequencyOther.trim();
    if (!state.answers.day9.date || !state.answers.day9.time || !state.answers.day9.frequency || !hasCustomFrequency) {
      showToast('Укажите дату, время и частоту', 'info');
      return;
    }
    state.answers.day9.promised = true;
    saveState();
    showToast('Обещание зафиксировано');
    render();
  });
}

function initScales(dayId) {
  normalizeScalesAnswer();
  function updateScales() {
    const sCount = state.answers.day10.steals.filter(item => item.trim()).length;
    const stCount = state.answers.day10.strengthens.filter(item => item.trim()).length;
    const balance = sCount - stCount;
    const angle = Math.max(-30, Math.min(30, (stCount - sCount) * 10));
    const leftPanOffset = Math.max(-12, Math.min(12, balance * 4));
    const rightPanOffset = Math.max(-12, Math.min(12, -balance * 4));
    const beam = document.getElementById('scalesBeam');
    if (beam) beam.style.transform = `rotate(${angle}deg)`;
    const leftPan = document.getElementById('scalesLeftPan');
    if (leftPan) leftPan.style.transform = `translateY(${leftPanOffset}px)`;
    const rightPan = document.getElementById('scalesRightPan');
    if (rightPan) rightPan.style.transform = `translateY(${rightPanOffset}px)`;
    const res = document.getElementById('scalesResult');
    if (res) {
      if (sCount + stCount === 6) {
        res.classList.add('show');
        if (sCount > stCount) {
          res.style.cssText = 'background:rgba(229,84,84,0.08);border:1px solid rgba(229,84,84,0.15);color:var(--danger)';
          res.textContent = 'Ваши весы склоняются в сторону разрушения — пора действовать';
        } else if (sCount < stCount) {
          res.style.cssText = 'background:rgba(74,232,138,0.08);border:1px solid rgba(74,232,138,0.15);color:var(--success)';
          res.textContent = 'Ваши весы склоняются в сторону укрепления — отличный баланс';
        } else {
          res.style.cssText = 'background:rgba(212,148,58,0.08);border:1px solid rgba(212,148,58,0.15);color:var(--accent)';
          res.textContent = 'Ваши весы в равновесии';
        }
      } else {
        res.classList.remove('show');
      }
    }
  }
  document.querySelectorAll('.scale-steal').forEach(input => {
    input.addEventListener('input', e => { state.answers.day10.steals[+e.target.dataset.idx] = e.target.value; saveState(); updateScales(); });
  });
  document.querySelectorAll('.scale-strengthen').forEach(input => {
    input.addEventListener('input', e => { state.answers.day10.strengthens[+e.target.dataset.idx] = e.target.value; saveState(); updateScales(); });
  });
}

function initPotential() {
  normalizePotentialAnswer();
  function updatePotentialProgress() {
    const answer = state.answers.day11;
    const filledCount = getFilledPotentialCount(answer);
    document.querySelectorAll('.chain-link').forEach((link, index) => {
      const isOpen = index < filledCount;
      link.classList.toggle('open', isOpen);
      const icon = link.querySelector('i');
      if (icon) icon.className = `fa-solid ${isOpen ? 'fa-link-slash' : 'fa-link'}`;
    });
    const filled = document.getElementById('potentialFilled');
    if (filled) filled.textContent = filledCount;
    const result = document.getElementById('potentialResult');
    if (result) result.classList.toggle('show', filledCount >= 3);
    const completeButton = document.getElementById('btnCompleteDay');
    if (completeButton) completeButton.disabled = filledCount < 3;
  }

  document.querySelectorAll('[data-potential-area]').forEach(button => {
    button.addEventListener('click', () => {
      const areaId = button.dataset.potentialArea;
      const index = state.answers.day11.areas.indexOf(areaId);
      if (index >= 0) {
        state.answers.day11.areas.splice(index, 1);
        delete state.answers.day11.improvements[areaId];
        delete state.answers.day11.importance[areaId];
      } else {
        state.answers.day11.areas.push(areaId);
        state.answers.day11.improvements[areaId] = '';
        state.answers.day11.importance[areaId] = 3;
      }
      saveState();
      render();
    });
  });
  document.querySelectorAll('[data-potential-note]').forEach(textarea => {
    textarea.addEventListener('input', e => {
      state.answers.day11.improvements[e.target.dataset.potentialNote] = e.target.value;
      saveState();
      updatePotentialProgress();
    });
  });
  document.querySelectorAll('[data-potential-score]').forEach(slider => {
    slider.addEventListener('input', e => {
      const areaId = e.target.dataset.potentialScore;
      state.answers.day11.importance[areaId] = Number(e.target.value);
      const value = document.querySelector(`[data-potential-score-val="${areaId}"]`);
      if (value) value.textContent = e.target.value;
      saveState();
    });
  });
  const firstStep = document.getElementById('potentialFirstStep');
  if (firstStep) firstStep.addEventListener('input', e => {
    state.answers.day11.firstStep = e.target.value;
    saveState();
  });
  updatePotentialProgress();
}

function initBrainBattle() {
  normalizeBrainBattleAnswer();
  function updateBattleCompleteButton() {
    const completeButton = document.getElementById('btnCompleteDay');
    if (completeButton) completeButton.disabled = !isBrainBattleReady(state.answers.day12);
  }

  document.querySelectorAll('[data-battle-threat]').forEach(button => {
    button.addEventListener('click', () => {
      const threatId = button.dataset.battleThreat;
      const index = state.answers.day12.threats.indexOf(threatId);
      if (index >= 0) {
        state.answers.day12.threats.splice(index, 1);
        if (state.answers.day12.focusThreat === threatId) state.answers.day12.focusThreat = state.answers.day12.threats[0] || '';
      } else {
        state.answers.day12.threats.push(threatId);
        if (!state.answers.day12.focusThreat) state.answers.day12.focusThreat = threatId;
      }
      saveState();
      render();
    });
  });
  document.querySelectorAll('[data-battle-ally]').forEach(button => {
    button.addEventListener('click', () => {
      const allyId = button.dataset.battleAlly;
      const index = state.answers.day12.allies.indexOf(allyId);
      if (index >= 0) state.answers.day12.allies.splice(index, 1);
      else state.answers.day12.allies.push(allyId);
      saveState();
      render();
    });
  });
  const focus = document.getElementById('battleFocus');
  if (focus) focus.addEventListener('change', e => {
    state.answers.day12.focusThreat = e.target.value;
    saveState();
    updateBattleCompleteButton();
  });
  const shieldAction = document.getElementById('battleShieldAction');
  if (shieldAction) shieldAction.addEventListener('input', e => {
    state.answers.day12.shieldAction = e.target.value;
    saveState();
    updateBattleCompleteButton();
  });
  updateBattleCompleteButton();
}

function initInspiration() {
  normalizeInspirationAnswer();
  function updateInspirationProgress() {
    const answer = state.answers.day13;
    const filledCount = getFilledInspirationCount(answer);
    document.querySelectorAll('.inspiration-ray').forEach((ray, index) => {
      ray.classList.toggle('active', index < filledCount);
    });
    document.querySelectorAll('.inspiration-card').forEach((card, index) => {
      const person = answer.people[index];
      card.classList.toggle('complete', Boolean(person && person.name.trim() && person.visibleChange.trim() && person.firstSignal.trim()));
    });
    const filled = document.getElementById('inspirationFilled');
    if (filled) filled.textContent = filledCount;
    const result = document.getElementById('inspirationResult');
    if (result) result.classList.toggle('show', filledCount >= 2);
    const completeButton = document.getElementById('btnCompleteDay');
    if (completeButton) completeButton.disabled = !isInspirationReady(answer);
  }

  document.querySelectorAll('[data-recovery-sign]').forEach(button => {
    button.addEventListener('click', () => {
      const signId = button.dataset.recoverySign;
      const index = state.answers.day13.signs.indexOf(signId);
      if (index >= 0) {
        state.answers.day13.signs.splice(index, 1);
      } else if (state.answers.day13.signs.length < 3) {
        state.answers.day13.signs.push(signId);
      } else {
        showToast('Выберите до трёх заметных признаков', 'info');
        return;
      }
      button.classList.toggle('selected', state.answers.day13.signs.includes(signId));
      saveState();
      updateInspirationProgress();
    });
  });
  document.querySelectorAll('.inspiration-name').forEach(input => {
    input.addEventListener('input', e => {
      state.answers.day13.people[+e.target.dataset.inspirationIdx].name = e.target.value;
      saveState();
      updateInspirationProgress();
    });
  });
  document.querySelectorAll('.inspiration-change').forEach(textarea => {
    textarea.addEventListener('input', e => {
      state.answers.day13.people[+e.target.dataset.inspirationChange].visibleChange = e.target.value;
      saveState();
      updateInspirationProgress();
    });
  });
  document.querySelectorAll('.inspiration-signal').forEach(input => {
    input.addEventListener('input', e => {
      state.answers.day13.people[+e.target.dataset.inspirationSignal].firstSignal = e.target.value;
      saveState();
      updateInspirationProgress();
    });
  });
  const firstStep = document.getElementById('inspirationFirstStep');
  if (firstStep) firstStep.addEventListener('input', e => {
    state.answers.day13.firstStep = e.target.value;
    saveState();
    updateInspirationProgress();
  });
  updateInspirationProgress();
}

function initNancyStep() {
  normalizeNancyStepAnswer();

  function clearNancyCommit() {
    state.answers.day14.committed = false;
    const result = document.getElementById('nancyResult');
    if (result) result.classList.remove('show');
  }

  function updateNancyState() {
    const answer = state.answers.day14;
    const selectedIndex = NANCY_STEPS.findIndex(step => step.id === answer.step);
    document.querySelectorAll('.nancy-stair').forEach((stair, index) => {
      stair.classList.toggle('selected', selectedIndex === index);
      stair.classList.toggle('passed', selectedIndex >= 0 && index < selectedIndex);
    });
    document.querySelectorAll('[data-nancy-step]').forEach(button => {
      button.classList.toggle('selected', button.dataset.nancyStep === answer.step);
    });
    document.querySelectorAll('[data-nancy-pace]').forEach(button => {
      button.classList.toggle('selected', button.dataset.nancyPace === answer.pace);
    });
    const progress = document.querySelector('.nancy-progress');
    if (progress) {
      progress.innerHTML = answer.step
        ? `Выбрана ступень: <strong>${escapeHtml(getNancyStepName(answer.step))}</strong>`
        : 'Выберите одну ступень, с которой реально начать сегодня.';
    }
    const plan = document.getElementById('nancyPlan');
    if (plan) plan.classList.toggle('show', Boolean(answer.step));
    const commitButton = document.getElementById('btnNancyCommit');
    if (commitButton) commitButton.disabled = !(answer.step && answer.pace && answer.microStep.trim() && answer.when.trim());
    const result = document.getElementById('nancyResult');
    if (result) result.classList.toggle('show', answer.committed);
    const completeButton = document.getElementById('btnCompleteDay');
    if (completeButton) completeButton.disabled = !isNancyStepReady(answer);
  }

  document.querySelectorAll('[data-nancy-step]').forEach(button => {
    button.addEventListener('click', () => {
      state.answers.day14.step = button.dataset.nancyStep;
      clearNancyCommit();
      saveState();
      updateNancyState();
    });
  });
  document.querySelectorAll('[data-nancy-pace]').forEach(button => {
    button.addEventListener('click', () => {
      state.answers.day14.pace = button.dataset.nancyPace;
      clearNancyCommit();
      saveState();
      updateNancyState();
    });
  });
  const microStep = document.getElementById('nancyMicroStep');
  if (microStep) microStep.addEventListener('input', e => {
    state.answers.day14.microStep = e.target.value;
    clearNancyCommit();
    saveState();
    updateNancyState();
  });
  const when = document.getElementById('nancyWhen');
  if (when) when.addEventListener('input', e => {
    state.answers.day14.when = e.target.value;
    clearNancyCommit();
    saveState();
    updateNancyState();
  });
  const commitButton = document.getElementById('btnNancyCommit');
  if (commitButton) commitButton.addEventListener('click', () => {
    if (!(state.answers.day14.step && state.answers.day14.pace && state.answers.day14.microStep.trim() && state.answers.day14.when.trim())) {
      showToast('Выберите шаг и заполните план на сегодня', 'info');
      return;
    }
    state.answers.day14.committed = true;
    saveState();
    updateNancyState();
    showToast('Первый шаг зафиксирован');
  });
  updateNancyState();
}

function initShepherd() {
  normalizeShepherdAnswer();

  function updateShepherdState() {
    const answer = state.answers.day15;
    const filledCount = getFilledShepherdCount(answer);
    document.querySelectorAll('.shepherd-shields span').forEach((shield, index) => {
      shield.classList.toggle('active', index < filledCount);
    });
    document.querySelectorAll('.shepherd-card').forEach((card, index) => {
      const person = answer.people[index];
      card.classList.toggle('complete', Boolean(person && person.name.trim() && person.threats.length && person.support && person.action.trim()));
    });
    const filled = document.getElementById('shepherdFilled');
    if (filled) filled.textContent = filledCount;
    const result = document.getElementById('shepherdResult');
    if (result) result.classList.toggle('show', filledCount >= 2);
    const completeButton = document.getElementById('btnCompleteDay');
    if (completeButton) completeButton.disabled = !isShepherdReady(answer);
  }

  document.querySelectorAll('.shepherd-name').forEach(input => {
    input.addEventListener('input', e => {
      state.answers.day15.people[+e.target.dataset.shepherdIdx].name = e.target.value;
      saveState();
      updateShepherdState();
    });
  });
  document.querySelectorAll('[data-shepherd-threat]').forEach(button => {
    button.addEventListener('click', () => {
      const personIndex = +button.dataset.shepherdThreatIdx;
      const threatId = button.dataset.shepherdThreat;
      const threats = state.answers.day15.people[personIndex].threats;
      const index = threats.indexOf(threatId);
      if (index >= 0) threats.splice(index, 1);
      else threats.push(threatId);
      button.classList.toggle('selected', threats.includes(threatId));
      saveState();
      updateShepherdState();
    });
  });
  document.querySelectorAll('[data-shepherd-support]').forEach(button => {
    button.addEventListener('click', () => {
      const personIndex = +button.dataset.shepherdSupportIdx;
      state.answers.day15.people[personIndex].support = button.dataset.shepherdSupport;
      document.querySelectorAll(`[data-shepherd-support-idx="${personIndex}"]`).forEach(item => {
        item.classList.toggle('selected', item === button);
      });
      saveState();
      updateShepherdState();
    });
  });
  document.querySelectorAll('.shepherd-action').forEach(textarea => {
    textarea.addEventListener('input', e => {
      state.answers.day15.people[+e.target.dataset.shepherdAction].action = e.target.value;
      saveState();
      updateShepherdState();
    });
  });
  const boundary = document.getElementById('shepherdBoundary');
  if (boundary) boundary.addEventListener('input', e => {
    state.answers.day15.boundary = e.target.value;
    saveState();
    updateShepherdState();
  });
  updateShepherdState();
}

function initBrainStart() {
  normalizeBrainStartAnswer();

  function clearBrainStartCommit() {
    state.answers.day16.committed = false;
    const result = document.getElementById('brainStartResult');
    if (result) result.classList.remove('show');
  }

  function updateBrainStartState() {
    const answer = state.answers.day16;
    const hasDecision = Boolean(answer.decision);
    const canCommit = answer.decision &&
      (answer.decision !== 'other' || answer.customDecision.trim()) &&
      answer.awkward.length &&
      answer.support.trim() &&
      answer.nextStep.trim() &&
      answer.restart.trim();

    document.querySelectorAll('[data-start-horizon]').forEach(button => {
      button.classList.toggle('selected', Number(button.dataset.startHorizon) === answer.horizon);
    });
    const task = document.querySelector('.brain-start-task');
    if (task) {
      const horizonFill = answer.horizon === 30 ? 33 : answer.horizon === 60 ? 66 : 100;
      task.style.setProperty('--horizon-fill', `${horizonFill}%`);
    }
    document.querySelectorAll('[data-start-decision]').forEach(button => {
      button.classList.toggle('selected', button.dataset.startDecision === answer.decision);
    });
    document.querySelectorAll('[data-start-awkward]').forEach(button => {
      button.classList.toggle('selected', answer.awkward.includes(button.dataset.startAwkward));
    });
    const custom = document.getElementById('brainStartCustom');
    if (custom) custom.classList.toggle('show', answer.decision === 'other');
    const plan = document.getElementById('brainStartPlan');
    if (plan) plan.classList.toggle('show', hasDecision);
    const commitButton = document.getElementById('btnBrainStartCommit');
    if (commitButton) commitButton.disabled = !canCommit;
    const result = document.getElementById('brainStartResult');
    if (result) result.classList.toggle('show', answer.committed);
    const completeButton = document.getElementById('btnCompleteDay');
    if (completeButton) completeButton.disabled = !isBrainStartReady(answer);
  }

  document.querySelectorAll('[data-start-horizon]').forEach(button => {
    button.addEventListener('click', () => {
      state.answers.day16.horizon = Number(button.dataset.startHorizon);
      clearBrainStartCommit();
      saveState();
      updateBrainStartState();
    });
  });
  document.querySelectorAll('[data-start-decision]').forEach(button => {
    button.addEventListener('click', () => {
      state.answers.day16.decision = button.dataset.startDecision;
      clearBrainStartCommit();
      saveState();
      updateBrainStartState();
    });
  });
  const custom = document.getElementById('brainStartCustom');
  if (custom) custom.addEventListener('input', e => {
    state.answers.day16.customDecision = e.target.value;
    clearBrainStartCommit();
    saveState();
    updateBrainStartState();
  });
  document.querySelectorAll('[data-start-awkward]').forEach(button => {
    button.addEventListener('click', () => {
      const awkwardId = button.dataset.startAwkward;
      const index = state.answers.day16.awkward.indexOf(awkwardId);
      if (index >= 0) state.answers.day16.awkward.splice(index, 1);
      else state.answers.day16.awkward.push(awkwardId);
      clearBrainStartCommit();
      saveState();
      updateBrainStartState();
    });
  });
  const support = document.getElementById('brainStartSupport');
  if (support) support.addEventListener('input', e => {
    state.answers.day16.support = e.target.value;
    clearBrainStartCommit();
    saveState();
    updateBrainStartState();
  });
  const nextStep = document.getElementById('brainStartNextStep');
  if (nextStep) nextStep.addEventListener('input', e => {
    state.answers.day16.nextStep = e.target.value;
    clearBrainStartCommit();
    saveState();
    updateBrainStartState();
  });
  const restart = document.getElementById('brainStartRestart');
  if (restart) restart.addEventListener('input', e => {
    state.answers.day16.restart = e.target.value;
    clearBrainStartCommit();
    saveState();
    updateBrainStartState();
  });
  const commitButton = document.getElementById('btnBrainStartCommit');
  if (commitButton) commitButton.addEventListener('click', () => {
    const answer = state.answers.day16;
    const canCommit = answer.decision &&
      (answer.decision !== 'other' || answer.customDecision.trim()) &&
      answer.awkward.length &&
      answer.support.trim() &&
      answer.nextStep.trim() &&
      answer.restart.trim();
    if (!canCommit) {
      showToast('Выберите решение и заполните карту адаптации', 'info');
      return;
    }
    answer.committed = true;
    saveState();
    updateBrainStartState();
    showToast('Решение зафиксировано');
  });
  updateBrainStartState();
}

function initHealthyRhythm() {
  normalizeHealthyRhythmAnswer();

  function updateHealthyRhythmState() {
    const answer = state.answers.day17;
    const canAnswerQuestions = answer.changes.length >= 2;
    const rhythmFill = Math.min(100, Math.max(22, answer.changes.length * 18 + (answer.changed.trim() ? 12 : 0) + (answer.support.trim() ? 12 : 0)));
    const task = document.querySelector('.healthy-rhythm-task');
    if (task) task.style.setProperty('--rhythm-fill', `${rhythmFill}%`);
    document.querySelectorAll('[data-rhythm-change]').forEach(button => {
      button.classList.toggle('selected', answer.changes.includes(button.dataset.rhythmChange));
    });
    document.querySelectorAll('.rhythm-wave span').forEach((segment, index) => {
      segment.classList.toggle('active', index < answer.changes.length);
    });
    document.querySelectorAll('[data-rhythm-return]').forEach(button => {
      button.classList.toggle('selected', button.dataset.rhythmReturn === answer.returnMode);
    });
    const count = document.getElementById('rhythmChangeCount');
    if (count) count.textContent = answer.changes.length;
    const questions = document.getElementById('rhythmQuestions');
    if (questions) questions.classList.toggle('show', canAnswerQuestions);
    const returnBlock = document.getElementById('rhythmReturn');
    if (returnBlock) returnBlock.classList.toggle('show', canAnswerQuestions);
    const result = document.getElementById('healthyRhythmResult');
    if (result) result.classList.toggle('show', isHealthyRhythmReady(answer));
    const completeButton = document.getElementById('btnCompleteDay');
    if (completeButton) completeButton.disabled = !isHealthyRhythmReady(answer);
  }

  document.querySelectorAll('[data-rhythm-change]').forEach(button => {
    button.addEventListener('click', () => {
      const changeId = button.dataset.rhythmChange;
      const index = state.answers.day17.changes.indexOf(changeId);
      if (index >= 0) {
        state.answers.day17.changes.splice(index, 1);
      } else if (state.answers.day17.changes.length < 5) {
        state.answers.day17.changes.push(changeId);
      } else {
        showToast('Выберите до пяти заметных изменений', 'info');
        return;
      }
      saveState();
      updateHealthyRhythmState();
    });
  });

  const changed = document.getElementById('healthyRhythmChanged');
  if (changed) changed.addEventListener('input', e => {
    state.answers.day17.changed = e.target.value;
    saveState();
    updateHealthyRhythmState();
  });
  const support = document.getElementById('healthyRhythmSupport');
  if (support) support.addEventListener('input', e => {
    state.answers.day17.support = e.target.value;
    saveState();
    updateHealthyRhythmState();
  });
  document.querySelectorAll('[data-rhythm-return]').forEach(button => {
    button.addEventListener('click', () => {
      state.answers.day17.returnMode = button.dataset.rhythmReturn;
      saveState();
      updateHealthyRhythmState();
    });
  });
  const returnStep = document.getElementById('healthyRhythmReturnStep');
  if (returnStep) returnStep.addEventListener('input', e => {
    state.answers.day17.returnStep = e.target.value;
    saveState();
    updateHealthyRhythmState();
  });
  updateHealthyRhythmState();
}

function initAutomaticPhase() {
  normalizeAutomaticPhaseAnswer();

  function updateAutomaticPhaseState() {
    const answer = state.answers.day18;
    const canFillWays = answer.habits.length >= 3;
    const filledWays = getFilledAutomaticWaysCount(answer);
    const pilotFill = Math.min(100, Math.max(18, answer.habits.length * 11 + filledWays * 16 + (answer.returnMode ? 10 : 0)));
    const task = document.querySelector('.automatic-task');
    if (task) task.style.setProperty('--pilot-fill', `${pilotFill}%`);
    document.querySelectorAll('[data-auto-habit]').forEach(button => {
      button.classList.toggle('selected', answer.habits.includes(button.dataset.autoHabit));
    });
    document.querySelectorAll('.automatic-dots span').forEach((dot, index) => {
      dot.classList.toggle('active', index < Math.min(3, answer.habits.length));
    });
    const count = document.getElementById('automaticHabitCount');
    if (count) count.textContent = answer.habits.length;
    const ways = document.getElementById('automaticWays');
    if (ways) ways.classList.toggle('show', canFillWays);
    const returnBlock = document.getElementById('automaticReturn');
    if (returnBlock) returnBlock.classList.toggle('show', canFillWays);
    document.querySelectorAll('.automatic-way-card').forEach((card, index) => {
      const way = answer.ways[index];
      card.classList.toggle('complete', Boolean(way && way.text.trim()));
    });
    document.querySelectorAll('[data-auto-impact-val]').forEach(value => {
      const index = Number(value.dataset.autoImpactVal);
      value.textContent = answer.ways[index] ? answer.ways[index].impact : 3;
    });
    document.querySelectorAll('[data-auto-return]').forEach(button => {
      button.classList.toggle('selected', button.dataset.autoReturn === answer.returnMode);
    });
    const result = document.getElementById('automaticResult');
    if (result) result.classList.toggle('show', isAutomaticPhaseReady(answer));
    const completeButton = document.getElementById('btnCompleteDay');
    if (completeButton) completeButton.disabled = !isAutomaticPhaseReady(answer);
  }

  document.querySelectorAll('[data-auto-habit]').forEach(button => {
    button.addEventListener('click', () => {
      const habitId = button.dataset.autoHabit;
      const index = state.answers.day18.habits.indexOf(habitId);
      if (index >= 0) {
        state.answers.day18.habits.splice(index, 1);
      } else if (state.answers.day18.habits.length < 6) {
        state.answers.day18.habits.push(habitId);
      } else {
        showToast('Выберите до шести привычек для автопилота', 'info');
        return;
      }
      saveState();
      updateAutomaticPhaseState();
    });
  });

  document.querySelectorAll('.automatic-way-text').forEach(textarea => {
    textarea.addEventListener('input', e => {
      state.answers.day18.ways[+e.target.dataset.autoWay].text = e.target.value;
      saveState();
      updateAutomaticPhaseState();
    });
  });

  document.querySelectorAll('[data-auto-impact]').forEach(slider => {
    slider.addEventListener('input', e => {
      const index = +e.target.dataset.autoImpact;
      state.answers.day18.ways[index].impact = Number(e.target.value);
      saveState();
      updateAutomaticPhaseState();
    });
  });

  document.querySelectorAll('[data-auto-return]').forEach(button => {
    button.addEventListener('click', () => {
      state.answers.day18.returnMode = button.dataset.autoReturn;
      saveState();
      updateAutomaticPhaseState();
    });
  });

  const returnPhrase = document.getElementById('automaticReturnPhrase');
  if (returnPhrase) returnPhrase.addEventListener('input', e => {
    state.answers.day18.returnPhrase = e.target.value;
    saveState();
    updateAutomaticPhaseState();
  });

  updateAutomaticPhaseState();
}
