(() => {
  const t = document.getElementById('t');
  const y = document.getElementById('y');
  const s = document.getElementById('s');
  const d = document.getElementById('d');
  const priceEl = document.getElementById('contractPrice');
  const simBadge = document.getElementById('selectedSimName');
  const addons = Array.from(document.querySelectorAll('.bank-addon-cb'));

  const modal = document.getElementById('contractModal');
  const openBtn = document.getElementById('openContractBtn');
  const closeBtn = document.getElementById('closeContractBtn');
  const cancelBtn = document.getElementById('cancelContractBtn');
  const signBtn = document.getElementById('signContractBtn');
  const resetBtn = document.getElementById('resetContractBtn');
  const step1 = document.getElementById('contractStep1');
  const step2 = document.getElementById('contractStep2');
  const summaryEl = document.getElementById('contractSummary');

  const tierNotes = {
    1: 'Базовый баночный уровень. При просрочке оплаты возможен перевод в гладиаторы ROMA-3.',
    2: 'Комфортная вечность среднего класса: стабильные симуляции и налоговые льготы для семьи на поверхности.',
    3: 'Уровень биржевых брокеров, топ-блогеров и кукухотерапевтов. Доступ к аттракциону «Сансара».',
    4: 'Расширенный пакет ощущений и персональная настройка гормонального фона.',
    5: 'Элитный доступ: закрытые бутики, включая «A Sinistra» и приватные симуляции.',
    6: 'Надчеловеческий сенсорный спектр и отвязка от антропоморфного аватара.',
    7: 'Закрытая инфраструктура элит: возможность существовать в виде стихии или чистой энергии.',
    8: 'Уровень политических вождей и руководителей государств. Максимальная глубина бункера.',
    9: 'Почти полная автономия в подземной галактике корпорации.',
    10: 'Вершина доступной иерархии. Выше – только мифический одиннадцатый таер Прекрасного Гольденштерна.'
  };

  function getSelectedAddons() {
    return addons.filter(cb => cb.checked).map(cb => ({
      name: cb.dataset.name,
      cost: Number(cb.dataset.cost || 0)
    }));
  }

  function updateUI() {
    if (!t) return;
    const n = Number(t.value);
    const years = n * 200;
    y.textContent = years + ' лет';
    s.style.width = (n * 10) + '%';
    d.textContent = 'Таер ' + n + ': гарантированные ' + years + ' лет жизни. ' + (tierNotes[n] || '');
    const baseCost = n * 100;
    const extraCost = getSelectedAddons().reduce((acc, item) => acc + item.cost, 0);
    if (priceEl) {
      priceEl.textContent = (baseCost + extraCost) + ' млн гринкоинов';
    }
  }

  if (t) {
    t.addEventListener('input', updateUI);
    addons.forEach(cb => cb.addEventListener('change', updateUI));
    updateUI();
  }

  function openModal() {
    if (!modal) return;
    const n = Number(t.value);
    const sim = simBadge ? simBadge.textContent : 'ЮРАСИК';
    const picked = getSelectedAddons();
    const addonsText = picked.length ? picked.map(a => a.name).join(', ') : 'не выбраны';
    summaryEl.innerHTML =
      '<b>Выбранный таер:</b> Таер ' + n + ' (' + (n * 200) + ' лет)<br>' +
      '<b>Базовая симуляция:</b> ' + sim + '<br>' +
      '<b>Дополнительные опции:</b> ' + addonsText + '<br>' +
      '<b>Итоговая стоимость:</b> ' + (priceEl ? priceEl.textContent : '');
    step1.style.display = 'block';
    step2.style.display = 'none';
    modal.classList.add('is-open');
  }

  function closeModal() {
    if (modal) modal.classList.remove('is-open');
  }

  openBtn?.addEventListener('click', openModal);
  closeBtn?.addEventListener('click', closeModal);
  cancelBtn?.addEventListener('click', closeModal);
  resetBtn?.addEventListener('click', closeModal);
  signBtn?.addEventListener('click', () => {
    step1.style.display = 'none';
    step2.style.display = 'block';
  });
  modal?.addEventListener('click', (e) => {
    if (e.target === modal) closeModal();
  });
})();
