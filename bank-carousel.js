(() => {
  const track = document.getElementById("experienceTrack");
  if (!track) return;
  const cards = Array.from(track.querySelectorAll(".experience-card"));
  const prev = document.querySelector(".experience-prev");
  const next = document.querySelector(".experience-next");
  const simBadge = document.getElementById("selectedSimName");

  const simTitle = document.getElementById("simTitle");
  const simBook = document.getElementById("simBook");
  const simDesc = document.getElementById("simDesc");
  const simQuote = document.getElementById("simQuote");
  const simProto = document.getElementById("simProto");
  const simCatch = document.getElementById("simCatch");

  const SIM_DATA = {
    "ROMA-3": {
      title: "ROMA-3 (Древний Рим III века)",
      book: "В. О. Пелевин, «Путешествие в Элевсин» (2023)",
      desc: "Главная историческая симуляция корпорации: императорский Рим, гладиаторские арены и тотализатор. Пространство управляется нейросетью-императором Порфирием, а массовку составляют неотличимые от людей чат-боты (NPRы).",
      quote: "«На стыке поддельного мира и поддельной идентичности бенгальским огнём зажигается Древний Рим».",
      quoteSrc: "В. О. Пелевин, «Путешествие в Элевсин» (2023)",
      proto: "Генеративные виртуальные миры, VR-аттракционы полного погружения, ИИ-NPC в видеоиграх и экономика впечатлений.",
      catch: "Если клиент первого таера просрочит оплату контракта, его мозг могут перевести в гладиаторы арены без права выхода."
    },
    "ЮРАСИК": {
      title: "ЮРАСИК (Мезозой-трип)",
      book: "В. О. Пелевин, «Путешествие в Элевсин» (2023), «Круть» (2024)",
      desc: "Премиальный бутик для новобрачных и эстетов: полное погружение в доисторическую природу и переживание телесного опыта гигантской рептилии. Мозг клиента подключается к нейросетевой модели древнего ящера.",
      quote: "«Симуляция воссоздаёт самоощущение большого ящера… нейросетевую модель мозга древней рептилии».",
      quoteSrc: "В. О. Пелевин, «Путешествие в Элевсин» (2023)",
      proto: "Нейростимуляция, исследования сенсорного замещения и коммерческие VR-симуляторы дикой природы.",
      catch: "Погружение меняет привычную человеческую идентичность – возвращаться в «обычное» сознание после долгого сеанса всё сложнее."
    },
    "БАЗИЛИО": {
      title: "БАЗИЛИО (Курорт безмятежности)",
      book: "Вселенная «Transhumanism Inc.» В. О. Пелевина (2021–2025)",
      desc: "Мягкий релаксационный режим без исторических потрясений: солнечный покой, выверенная дозировка дофамина и сглаживание тревожных воспоминаний. Идеальная витрина «управляемого счастья».",
      quote: "«Соединяя конфликтующие части опыта в непрерывную последовательность, мы увеличиваем срок годности мозга».",
      quoteSrc: "В. О. Пелевин, «Путешествие в Элевсин» (2023)",
      proto: "Алгоритмические ленты комфорта, приложения для регуляции настроения, нейромаркетинг и фармакология эмоций.",
      catch: "За «стабильное счастье» клиент платит отказом от подлинной свободы переживаний: любые неудобные мысли отсекаются имплант-подсветкой."
    }
  };

  let activeCard = null;

  function renderDossier(simKey) {
    const info = SIM_DATA[simKey];
    if (!info) return;
    if (simTitle) simTitle.textContent = info.title;
    if (simBook) simBook.textContent = info.book;
    if (simDesc) simDesc.textContent = info.desc;
    if (simQuote) {
      simQuote.innerHTML = info.quote + '<cite class="quote-src">– ' + info.quoteSrc + '</cite>';
    }
    if (simProto) simProto.textContent = info.proto;
    if (simCatch) simCatch.textContent = info.catch;
  }

  function focusCard(card, shouldCenter = true) {
    if (!card) return;
    cards.forEach(item => item.classList.toggle("is-focused", item === card));
    activeCard = card;
    const key = card.dataset.sim;
    if (simBadge && key) {
      simBadge.textContent = key;
    }
    if (key) renderDossier(key);
    if (shouldCenter) {
      card.scrollIntoView({ behavior: window.matchMedia("(prefers-reduced-motion: reduce)").matches ? "auto" : "smooth", block: "nearest", inline: "center" });
    }
  }

  cards.forEach(card => {
    card.addEventListener("focusin", () => focusCard(card));
    card.addEventListener("click", () => focusCard(card));
  });

  function move(direction) {
    const currentIndex = Math.max(0, cards.indexOf(activeCard));
    const nextIndex = Math.min(cards.length - 1, Math.max(0, currentIndex + direction));
    focusCard(cards[nextIndex]);
  }
  prev?.addEventListener("click", () => move(-1));
  next?.addEventListener("click", () => move(1));

  track.addEventListener("keydown", event => {
    if (event.key === "ArrowRight") { event.preventDefault(); move(1); }
    if (event.key === "ArrowLeft") { event.preventDefault(); move(-1); }
  });

  if (cards.length) focusCard(cards[1] || cards[0], false);
})();
