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
