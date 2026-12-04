(() => {
  // =========================================================================
  // TEST 1: REALITY OR PELEVIN?
  // =========================================================================
  const qrItems = [
    {
      q: "Учёные восстановили клеточную активность и кровообращение в изолированном мозге свиньи спустя несколько часов после смерти (проект BrainEx).",
      ans: "real",
      info: "Это реальность (Йельский университет, 2019, журнал Nature). Именно этот эксперимент стал научным прообразом «банок» у Пелевина."
    },
    {
      q: "Стартап предлагает «стопроцентно смертную» процедуру бальзамирования мозга альдегидом, чтобы в будущем оцифровать личность клиента (Nectome).",
      ans: "real",
      info: "Это реальность! Компания Nectome действительно существовала, получила грант NIMH и собирала депозиты в лист ожидания."
    },
    {
      q: "Мозговой имплант подсвечивает нужные товары и политические идеи прямым выбросом дофамина, чтобы вы считали навязанный выбор своим.",
      ans: "pelevin",
      info: "Это выдумка Пелевина («имплант-подсветка» фонда «Открытый Мозг»), но продлённая ровно на один шаг от реального нейромаркетинга и алгоритмов соцсетей."
    },
    {
      q: "Человеку вживляют нейрочип, позволяющий управлять курсором и интерфейсами силой мысли; технология уже проходит клинические испытания на людях.",
      ans: "real",
      info: "Это реальность: компания Neuralink с 2024 года проводит клинические испытания на пациентах и получила статус прорывного устройства FDA."
    },
    {
      q: "Квантовая нейросеть «Око Брамы минус» сканирует световые отпечатки прошлого, работая как поисковик по истории Вселенной.",
      ans: "pelevin",
      info: "Это фантастика из романа «Путешествие в Элевсин». Пелевин изящно маскирует эзотерические «хроники Акаши» под язык квантовых вычислений."
    },
    {
      q: "Стриминговое искусство «вбойка» (B2B): исполнитель транслирует зрителям не музыку, а готовые нейронные состояния и озарения с импланта на имплант.",
      ans: "pelevin",
      info: "Это образ из романа «KGBT+» – сатирическое продление TikTok, стриминга и генеративной музыки до прямой загрузки эмоций."
    },
    {
      q: "Нейросеть обучают выбирать ответы, которые больше всего нравятся людям-оценщикам (метод RLHF), и она начинает идеально имитировать человеческую речь.",
      ans: "real",
      info: "Это реальность! В «Путешествии в Элевсин» Пелевин почти документально описывает устройство современных LLM и RLHF."
    },
    {
      q: "Заключённые в сибирской колонии крутят педали «обратных ветряков» ради духовного спасения планеты, но на деле вырабатывают энергию для криптомайнинга.",
      ans: "pelevin",
      info: "Это гротеск из романов «Круть» и «A Sinistra» – сборка из реальных элементов: эко-повестки, лагерной системы и криптоэкономики."
    }
  ];

  let qrIdx = 0, qrScore = 0;
  const qrProg = document.getElementById('qrProgress');
  const qrQ = document.getElementById('qrQuestion');
  const qrOpts = document.getElementById('qrOptions');
  const qrFb = document.getElementById('qrFeedback');
  const qrNext = document.getElementById('qrNext');

  function renderQR() {
    if (!qrQ) return;
    if (qrIdx >= qrItems.length) {
      qrProg.textContent = 'ИТОГ ТЕСТА';
      let verdict = '';
      if (qrScore >= 7) verdict = 'Уровень допуска: адмирал-епископ Ломас. Вы безошибочно отличаете реальный прототип от корпоративной симуляции.';
      else if (qrScore >= 4) verdict = 'Уровень допуска: оперативник 1-го таера. Вы чувствуете подвох, но граница реальности и фантастики уже начинает плыть.';
      else verdict = 'Уровень допуска: идеальный клиент «Открытого Мозга». Вы готовы к переезду в банку – реальность вам больше не мешает.';
      qrQ.textContent = 'Ваш результат: ' + qrScore + ' из ' + qrItems.length;
      qrOpts.innerHTML = '';
      qrFb.innerHTML = '<b>Вердикт корпорации:</b> ' + verdict;
      qrFb.classList.add('is-visible');
      qrNext.textContent = 'Пройти тест ещё раз ↻';
      qrNext.classList.add('is-visible');
      return;
    }
    const item = qrItems[qrIdx];
    qrProg.textContent = 'ВОПРОС ' + (qrIdx + 1) + ' / ' + qrItems.length;
    qrQ.textContent = item.q;
    qrFb.classList.remove('is-visible');
    qrNext.classList.remove('is-visible');
    qrNext.textContent = qrIdx === qrItems.length - 1 ? 'Показать результат →' : 'Следующий вопрос →';
    qrOpts.innerHTML =
      '<button type="button" class="quiz-opt-btn" data-v="real">Это уже существует в реальности</button>' +
      '<button type="button" class="quiz-opt-btn" data-v="pelevin">Это выдумка из романов Пелевина</button>';

    qrOpts.querySelectorAll('button').forEach(btn => {
      btn.addEventListener('click', () => {
        const picked = btn.dataset.v;
        const ok = picked === item.ans;
        if (ok) qrScore++;
        qrOpts.querySelectorAll('button').forEach(b => {
          b.disabled = true;
          if (b.dataset.v === item.ans) b.classList.add('is-correct');
          else if (b === btn && !ok) b.classList.add('is-wrong');
        });
        qrFb.innerHTML = '<b>' + (ok ? 'Точно в цель.' : 'Мимо – симуляция вас переиграла.') + '</b> ' + item.info;
        qrFb.classList.add('is-visible');
        qrNext.classList.add('is-visible');
      });
    });
  }

  qrNext?.addEventListener('click', () => {
    if (qrIdx >= qrItems.length) { qrIdx = 0; qrScore = 0; }
    else { qrIdx++; }
    renderQR();
  });
  renderQR();

  // =========================================================================
  // TEST 2: WHICH TIER ARE YOU ASSIGNED?
  // =========================================================================
  const qtItems = [
    {
      q: "Как вы относитесь к идее платить ежемесячную подписку за то, чтобы не стареть?",
      opts: [
        { t: "Если есть пробный период и кэшбэк – беру!", pts: 3 },
        { t: "Зависит от цены и условий договора.", pts: 2 },
        { t: "Жизнь не должна быть подпиской.", pts: 0 }
      ]
    },
    {
      q: "Вам предлагают имплант для идеального фокуса перед дедлайном, но он иногда показывает рекламу. Ваша реакция?",
      opts: [
        { t: "Ставьте два, лишь бы сдать сессию.", pts: 3 },
        { t: "Только если можно докупить тариф без рекламы.", pts: 2 },
        { t: "Спасибо, я как-нибудь со своим мозгом справлюсь.", pts: 0 }
      ]
    },
    {
      q: "Какую симуляцию вы бы выбрали на выходные?",
      opts: [
        { t: "«A Sinistra» – хочу тайные знания и приключения.", pts: 3 },
        { t: "«ROMA-3» или «Юрасик» – ради острых ощущений.", pts: 2 },
        { t: "Никакую, мне нравится реальный мир.", pts: 0 }
      ]
    },
    {
      q: "Если бы ваш начальник оказался нейросетью, которая просто генерирует убедительные тексты, вы бы...",
      opts: [
        { t: "Попросил бы у неё промпт на повышение зарплаты.", pts: 3 },
        { t: "Не удивился бы – я и так это подозревал.", pts: 2 },
        { t: "Уволился бы в тот же день.", pts: 0 }
      ]
    },
    {
      q: "Готовы ли вы обменять личную свободу на гарантированное, стабильное и настроенное счастье?",
      opts: [
        { t: "Да, случайности жизни слишком утомляют.", pts: 3 },
        { t: "Только если можно поставить на паузу.", pts: 1 },
        { t: "Нет, без риска и боли счастье ненастоящее.", pts: 0 }
      ]
    }
  ];

  let qtIdx = 0, qtScore = 0;
  const qtProg = document.getElementById('qtProgress');
  const qtQ = document.getElementById('qtQuestion');
  const qtOpts = document.getElementById('qtOptions');
  const qtFb = document.getElementById('qtFeedback');
  const qtNext = document.getElementById('qtNext');

  function renderQT() {
    if (!qtQ) return;
    if (qtIdx >= qtItems.length) {
      qtProg.textContent = 'РАСПРЕДЕЛЕНИЕ ЗАВЕРШЕНО';
      let title = '', desc = '';
      if (qtScore <= 3) {
        title = 'Нулевой таер (или скоморох-бескукушник)';
        desc = 'Вы упорно держитесь за реальность и собственную свободу. Корпорация вами недовольна, зато вы единственный, кого не отключить за неуплату.';
      } else if (qtScore <= 7) {
        title = '1-й таер – базовый контракт';
        desc = 'Вы скептичны, но прагматичны: на выходные в симуляцию съездить не против, а вот в банку навсегда – только после прочтения мелкого шрифта.';
      } else if (qtScore <= 11) {
        title = '3-й таер – брокеры, блогеры и элита комфорта';
        desc = 'Вы цените эффективность и готовы доверить алгоритмам настройку настроения. Добро пожаловать на аттракцион «Сансара»!';
      } else {
        title = '5-й таер и выше – почётный клиент Transhumanism Inc.';
        desc = 'Вы идеально вписываетесь в логику корпорации: комфорт, симуляции и управляемое счастье для вас важнее «устаревшей» биологии. Гольденштерн одобряет.';
      }
      qtQ.textContent = 'Ваш статус: ' + title;
      qtOpts.innerHTML = '';
      qtFb.innerHTML = '<b>Комментарий отдела кадров:</b> ' + desc;
      qtFb.classList.add('is-visible');
      qtNext.textContent = 'Пройти ещё раз ↻';
      qtNext.classList.add('is-visible');
      return;
    }

    const item = qtItems[qtIdx];
    qtProg.textContent = 'ВОПРОС ' + (qtIdx + 1) + ' / ' + qtItems.length;
    qtQ.textContent = item.q;
    qtFb.classList.remove('is-visible');
    qtNext.classList.remove('is-visible');
    qtOpts.innerHTML = item.opts.map((o, idx) =>
      '<button type="button" class="quiz-opt-btn" data-pts="' + o.pts + '">' + o.t + '</button>'
    ).join('');

    qtOpts.querySelectorAll('button').forEach(btn => {
      btn.addEventListener('click', () => {
        qtScore += Number(btn.dataset.pts);
        qtIdx++;
        renderQT();
      });
    });
  }

  qtNext?.addEventListener('click', () => {
    qtIdx = 0; qtScore = 0;
    renderQT();
  });
  renderQT();
})();
