/* =========================================
   НАВИГАЦИЯ
   ========================================= */
document.getElementById('bottomNav').addEventListener('click', e => {
  const button = e.target.closest('button[data-tab]');
  if (!button) return;
  switchTab(button.dataset.tab);
});

document.getElementById('btnUnlockAll').addEventListener('click', () => {
  unlockAllDays();
  saveState();
  activeDay = getCurrentDay();
  activeTab = 'today';
  updateNav();
  render();
  showToast('Все дни и задания открыты', 'info');
});

// Переключает вкладки и подбирает актуальный день для экрана "Сегодня".
function switchTab(tab) {
  activeTab = tab;
  activeDay = null;
  viewMode = 'interactive';
  if (tab === 'today') {
    activeDay = getCurrentDay();
  }
  updateNav();
  render();
}

function updateNav() {
  document.querySelectorAll('#bottomNav button').forEach(button => {
    button.classList.toggle('active', button.dataset.tab === activeTab);
  });
}

/* =========================================
   ДЕЛЕГИРОВАНИЕ КЛИКОВ (СПИСОК ДНЕЙ, ЖУРНАЛ)
   ========================================= */
document.getElementById('mainContent').addEventListener('click', e => {
  // Клик по карточке дня в списке
  const dayCard = e.target.closest('.day-card[data-goto]');
  if (dayCard) {
    const targetDayId = Number(dayCard.dataset.goto);
    if (!targetDayId) return;
    activeDay = targetDayId;
    viewMode = 'interactive';
    render();
    window.scrollTo({ top: 0, behavior: 'smooth' });
    return;
  }
  // Клик по журналу — раскрыть/свернуть ответы
  const journalHeader = e.target.closest('.journal-header');
  if (journalHeader) {
    const journalItem = journalHeader.closest('.journal-item');
    const journalBody = journalItem.querySelector('.journal-body');
    const isOpen = journalBody.classList.contains('open');
    // Закрыть все
    document.querySelectorAll('.journal-body.open').forEach(body => body.classList.remove('open'));
    document.querySelectorAll('.journal-header.open').forEach(header => header.classList.remove('open'));
    if (!isOpen) {
      journalBody.classList.add('open');
      journalHeader.classList.add('open');
    }
    return;
  }
});

/* =========================================
   ЗАПУСК
   ========================================= */
(function init() {
  // Подключаем шрифт Caveat для письма
  const fontLink = document.createElement('link');
  fontLink.rel = 'stylesheet';
  fontLink.href = 'https://fonts.googleapis.com/css2?family=Caveat:wght@400;600&display=swap';
  document.head.appendChild(fontLink);

  activeDay = getCurrentDay();
  updateNav();
  render();
})();
