/* ==========================================================================
   БЕЛЫЙ МОХ — Interactive Booking, Calm Micro-Animations & Ambient Forest
   ========================================================================== */

(function () {
  'use strict';

  document.documentElement.classList.add('js-ready');

  const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  /* ------------------------------------------------------------------------
     Data: Cabins, Add-ons & Territory Moments
     ------------------------------------------------------------------------ */
  const CABINS = {
    veresk: {
      id: 'veresk',
      name: 'Дом «Вереск»',
      price: 420,
      meta: '48 м² · до 4 гостей · печь-камин на дровах',
      img: 'assets/images/cabin-veresk.jpg',
      desc: 'Просторный скандинавский барнхаус на тихой поляне среди вековых сосен. Панорамное остекление выходит на юг, поэтому утром в гостиной мягкий солнечный свет, а вечером — уютный треск дров в чугунной печи.',
      amenities: [
        'Двуспальная кровать King Size',
        'Удобный диван-кровать в гостиной',
        'Чугунная печь-камин и запас дров',
        'Тёплый пол по всему дому',
        'Кухня с плитой и кофеваркой',
        'Костровая чаша и мангал у террасы',
        'Быстрый Wi-Fi и колонка Marshall',
        'Можно с воспитанной собакой'
      ]
    },
    olha: {
      id: 'olha',
      name: 'Дом «Ольха»',
      price: 460,
      meta: '42 м² · до 4 гостей · первая линия озера Кромань',
      img: 'assets/images/cabin-olha.jpg',
      desc: 'Светлый А-фрейм с панорамным видом на спокойную гладь озера Кромань. У дома собственный деревянный мосток и привязанная лодка — можно встречать рассвет прямо на воде с кружкой горячего чая.',
      amenities: [
        'Прямой выход к озеру и свой мосток',
        'Деревянная лодка и 2 сапборда',
        'Спальня на антресоли с видом на сосны',
        'Тёплый пол и скандинавская печь',
        'Терраса с шезлонгами и пледами',
        'Полностью оборудованная кухня',
        'Льняное бельё и мягкие халаты',
        'Можно с воспитанной собакой'
      ]
    },
    sosna: {
      id: 'sosna',
      name: 'Дом «Сосна»',
      price: 360,
      meta: '32 м² · для двоих · приватная купель фурако',
      img: 'assets/images/cabin-sosna.jpg',
      desc: 'Уединённый лесной дом для двоих в самой тихой части участка. Главная особенность — личная кедровая купель на террасе, которую мы можем разогреть на хвое к вашему приезду.',
      amenities: [
        'Приватная купель фурако на террасе',
        'Кровать Queen Size с ортопедическим матрасом',
        'Проектор для вечернего кино',
        'Виниловый проигрыватель и пластинки',
        'Тёплый пол и панорамная дверь в лес',
        'Кухня, турка и свежемолотый кофе',
        'Личная костровая зона с решёткой',
        'Можно с воспитанной собакой'
      ]
    }
  };

  const ADDONS = {
    banya: { label: 'Баня на дровах', price: 180 },
    chan: { label: 'Хвойный чан', price: 160 },
    breakfast: { label: 'Завтрак к крыльцу', price: 55 }
  };

  const MOMENTS = {
    forest: {
      title: 'Вековой бор и мягкий ягель под ногами',
      text: 'Дома расставлены по краю заповедного соснового леса на дистанции не меньше сорока метров друг от друга. Никаких заборов между соснами и шумных вечеринок — только лесные дорожки, пение птиц на рассвете и звёздное небо без городской засветки.',
      facts: ['4 га закрытой лесной поляны', 'Режим тишины после 22:00', 'Зона без машин у домов']
    },
    lake: {
      title: 'Тихое лесное озеро Кромань в двух минутах ходьбы',
      text: 'Чистейшая вода в окружении сосен, утренние туманы и тихие заводи. Летом здесь приятно купаться и кататься на сапбордах, а осенью и весной — гулять по берегу с термосом и слушать ветер в камышах.',
      facts: ['120 м по хвойной тропе', 'Лодки и сапборды включены', 'Деревянные мостки для закатов']
    },
    fire: {
      title: 'Живой огонь, пледы и травяной чай вечером',
      text: 'У каждого дома подготовлена костровая чаша с сухими берёзовыми дровами и удобными креслами. Можно запечь картофель в фольге, поджарить маршмеллоу или просто смотреть на искры под тихую музыку.',
      facts: ['Сухие берёзовые дрова у дома', 'Чугунные решётки для гриля', 'Тёплые шерстяные пледы']
    },
    trails: {
      title: 'Экотропы Налибокской пущи и прогулки на велосипедах',
      text: 'Прямо от ворот начинаются лесные дороги через старую пущу — здесь легко встретить косулю на рассвете, насобирать черники и белых грибов. Велосипеды для взрослых и детей выдаём гостям бесплатно.',
      facts: ['Проверенные маршруты на 5 и 14 км', 'Бесплатный прокат велосипедов', 'Грибные и ягодные места рядом']
    }
  };

  /* ------------------------------------------------------------------------
     State
     ------------------------------------------------------------------------ */
  const state = {
    adults: 2,
    children: 0,
    withPet: false,
    houseId: 'veresk',
    checkin: '',
    checkout: '',
    addons: {
      banya: false,
      chan: false,
      breakfast: false
    }
  };

  /* ------------------------------------------------------------------------
     Date Utilities
     ------------------------------------------------------------------------ */
  function formatDateISO(date) {
    const y = date.getFullYear();
    const m = String(date.getMonth() + 1).padStart(2, '0');
    const d = String(date.getDate()).padStart(2, '0');
    return `${y}-${m}-${d}`;
  }

  function addDays(baseDate, days) {
    const d = new Date(baseDate.getTime());
    d.setDate(d.getDate() + days);
    return d;
  }

  function getNightsCount(checkinStr, checkoutStr) {
    if (!checkinStr || !checkoutStr) return 2;
    const start = new Date(checkinStr + 'T00:00:00');
    const end = new Date(checkoutStr + 'T00:00:00');
    const diff = Math.round((end - start) / (1000 * 60 * 60 * 24));
    return diff > 0 ? diff : 1;
  }

  function pluralize(n, one, few, many) {
    const mod100 = n % 100;
    const mod10 = n % 10;
    if (mod100 >= 11 && mod100 <= 14) return `${n} ${many}`;
    if (mod10 === 1) return `${n} ${one}`;
    if (mod10 >= 2 && mod10 <= 4) return `${n} ${few}`;
    return `${n} ${many}`;
  }

  /* ------------------------------------------------------------------------
     Header Scroll State & Mobile Menu
     ------------------------------------------------------------------------ */
  const header = document.getElementById('site-header');
  const heroBg = document.getElementById('hero-bg');
  const menuToggle = document.getElementById('menu-toggle');
  const mobileMenu = document.getElementById('mobile-menu');

  function onScroll() {
    const y = window.scrollY;
    if (header) {
      header.classList.toggle('is-scrolled', y > 36);
    }
    if (heroBg && !reducedMotion && y < window.innerHeight * 1.2) {
      heroBg.style.transform = `scale(1.03) translate3d(0, ${Math.round(y * 0.14)}px, 0)`;
    }
  }

  window.addEventListener('scroll', onScroll, { passive: true });
  onScroll();

  if (menuToggle && mobileMenu) {
    menuToggle.addEventListener('click', () => {
      const expanded = menuToggle.getAttribute('aria-expanded') === 'true';
      menuToggle.setAttribute('aria-expanded', String(!expanded));
      mobileMenu.hidden = expanded;
    });

    mobileMenu.querySelectorAll('a, button').forEach((el) => {
      el.addEventListener('click', () => {
        menuToggle.setAttribute('aria-expanded', 'false');
        mobileMenu.hidden = true;
      });
    });
  }

  /* ------------------------------------------------------------------------
     Ambient Forest Hearth Embers / Soft Mist Motes (Hero Canvas)
     ------------------------------------------------------------------------ */
  const emberCanvas = document.getElementById('hero-embers');
  if (emberCanvas && !reducedMotion) {
    const ctx = emberCanvas.getContext('2d');
    let width = 0;
    let height = 0;
    let animFrameId = null;
    let heroVisible = true;

    const particles = Array.from({ length: 28 }, () => ({
      x: Math.random(),
      y: Math.random(),
      r: 0.9 + Math.random() * 1.9,
      vy: 0.00018 + Math.random() * 0.00028,
      vx: (Math.random() - 0.5) * 0.00016,
      phase: Math.random() * Math.PI * 2,
      warm: Math.random() > 0.35
    }));

    function resizeCanvas() {
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      width = emberCanvas.clientWidth;
      height = emberCanvas.clientHeight;
      emberCanvas.width = Math.max(1, Math.floor(width * dpr));
      emberCanvas.height = Math.max(1, Math.floor(height * dpr));
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    }

    function drawParticles(time) {
      if (!heroVisible) {
        animFrameId = null;
        return;
      }
      ctx.clearRect(0, 0, width, height);
      const t = time * 0.001;

      for (const p of particles) {
        p.y -= p.vy;
        p.x += p.vx + Math.sin(t * 0.8 + p.phase) * 0.00009;

        if (p.y < -0.05) {
          p.y = 1.05;
          p.x = Math.random();
        }
        if (p.x < -0.05) p.x = 1.05;
        if (p.x > 1.05) p.x = -0.05;

        const pulse = 0.25 + 0.55 * (0.5 + 0.5 * Math.sin(t * 1.4 + p.phase));
        const px = p.x * width;
        const py = p.y * height;

        const grad = ctx.createRadialGradient(px, py, 0, px, py, p.r * 3.4);
        if (p.warm) {
          grad.addColorStop(0, `rgba(244, 198, 128, ${pulse * 0.72})`);
          grad.addColorStop(1, 'rgba(244, 198, 128, 0)');
        } else {
          grad.addColorStop(0, `rgba(235, 240, 236, ${pulse * 0.42})`);
          grad.addColorStop(1, 'rgba(235, 240, 236, 0)');
        }

        ctx.beginPath();
        ctx.fillStyle = grad;
        ctx.arc(px, py, p.r * 3.4, 0, Math.PI * 2);
        ctx.fill();
      }

      animFrameId = window.requestAnimationFrame(drawParticles);
    }

    resizeCanvas();
    window.addEventListener('resize', resizeCanvas, { passive: true });

    const heroObserver = new IntersectionObserver(
      (entries) => {
        heroVisible = entries[0].isIntersecting;
        if (heroVisible && !animFrameId) {
          animFrameId = window.requestAnimationFrame(drawParticles);
        }
      },
      { threshold: 0.05 }
    );
    const heroEl = document.getElementById('top');
    if (heroEl) heroObserver.observe(heroEl);
    animFrameId = window.requestAnimationFrame(drawParticles);
  }

  /* ------------------------------------------------------------------------
     Scroll Reveal Observer
     ------------------------------------------------------------------------ */
  const revealItems = document.querySelectorAll('.reveal');
  if ('IntersectionObserver' in window && !reducedMotion) {
    const revealObserver = new IntersectionObserver(
      (entries, obs) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-visible');
            obs.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.14, rootMargin: '0px 0px -40px 0px' }
    );
    revealItems.forEach((el) => revealObserver.observe(el));
  } else {
    revealItems.forEach((el) => el.classList.add('is-visible'));
  }

  /* ------------------------------------------------------------------------
     Hero Booking Dock: Dates & Guests Selector
     ------------------------------------------------------------------------ */
  const checkinInput = document.getElementById('checkin-date');
  const checkoutInput = document.getElementById('checkout-date');
  const dockNightsSummary = document.getElementById('dock-nights-summary');
  const guestsTrigger = document.getElementById('guests-trigger');
  const guestsPopover = document.getElementById('guests-popover');
  const guestsSummary = document.getElementById('guests-summary');
  const adultsCountEl = document.getElementById('adults-count');
  const childrenCountEl = document.getElementById('children-count');
  const withPetInput = document.getElementById('with-pet');

  const today = new Date();
  const defaultCheckin = addDays(today, 2);
  const defaultCheckout = addDays(today, 4);

  state.checkin = formatDateISO(defaultCheckin);
  state.checkout = formatDateISO(defaultCheckout);

  if (checkinInput && checkoutInput) {
    const minToday = formatDateISO(today);
    checkinInput.min = minToday;
    checkinInput.value = state.checkin;
    checkoutInput.min = formatDateISO(addDays(defaultCheckin, 1));
    checkoutInput.value = state.checkout;

    checkinInput.addEventListener('change', () => {
      if (!checkinInput.value) return;
      state.checkin = checkinInput.value;
      const nextDay = formatDateISO(addDays(new Date(state.checkin + 'T00:00:00'), 1));
      checkoutInput.min = nextDay;
      if (!checkoutInput.value || checkoutInput.value <= state.checkin) {
        state.checkout = formatDateISO(addDays(new Date(state.checkin + 'T00:00:00'), 2));
        checkoutInput.value = state.checkout;
      }
      syncBookingUI();
    });

    checkoutInput.addEventListener('change', () => {
      if (!checkoutInput.value) return;
      if (checkoutInput.value <= state.checkin) {
        state.checkout = formatDateISO(addDays(new Date(state.checkin + 'T00:00:00'), 1));
        checkoutInput.value = state.checkout;
      } else {
        state.checkout = checkoutInput.value;
      }
      syncBookingUI();
    });
  }

  function updateGuestsSummary() {
    const total = state.adults + state.children;
    let label = pluralize(total, 'гость', 'гостя', 'гостей');
    if (state.withPet) label += ' · с собакой';
    if (guestsSummary) guestsSummary.textContent = label;
    if (adultsCountEl) adultsCountEl.textContent = String(state.adults);
    if (childrenCountEl) childrenCountEl.textContent = String(state.children);
    syncBookingUI();
  }

  if (guestsTrigger && guestsPopover) {
    guestsTrigger.addEventListener('click', (e) => {
      e.stopPropagation();
      const open = guestsTrigger.getAttribute('aria-expanded') === 'true';
      guestsTrigger.setAttribute('aria-expanded', String(!open));
      guestsPopover.hidden = open;
    });

    guestsPopover.addEventListener('click', (e) => {
      e.stopPropagation();
    });

    document.addEventListener('click', () => {
      guestsTrigger.setAttribute('aria-expanded', 'false');
      guestsPopover.hidden = true;
    });
  }

  document.querySelectorAll('[data-guest-step]').forEach((btn) => {
    btn.addEventListener('click', () => {
      const [type, deltaStr] = btn.dataset.guestStep.split(':');
      const delta = Number(deltaStr);
      if (type === 'adults') {
        state.adults = Math.max(1, Math.min(4, state.adults + delta));
      } else if (type === 'children') {
        state.children = Math.max(0, Math.min(3, state.children + delta));
      }
      updateGuestsSummary();
    });
  });

  if (withPetInput) {
    withPetInput.addEventListener('change', () => {
      state.withPet = withPetInput.checked;
      updateGuestsSummary();
    });
  }

  /* ------------------------------------------------------------------------
     Houses Filter Tabs
     ------------------------------------------------------------------------ */
  const filterBtns = document.querySelectorAll('[data-house-filter]');
  const houseCards = document.querySelectorAll('.house-card');

  filterBtns.forEach((btn) => {
    btn.addEventListener('click', () => {
      const filter = btn.dataset.houseFilter;
      filterBtns.forEach((b) => {
        const active = b === btn;
        b.classList.toggle('is-active', active);
        b.setAttribute('aria-selected', String(active));
      });

      houseCards.forEach((card) => {
        const tags = (card.dataset.tags || '').split(' ');
        const match = tags.includes(filter);
        card.classList.toggle('is-hidden', !match);
        card.classList.remove('house-card--wide');
      });

      const visibleSecondary = Array.from(houseCards).filter(
        (c) => !c.classList.contains('is-hidden') && !c.classList.contains('house-card--featured')
      );
      if (visibleSecondary.length === 1) {
        visibleSecondary[0].classList.add('house-card--wide');
      }
    });
  });

  /* ------------------------------------------------------------------------
     Territory Atmospheric Moments Switcher
     ------------------------------------------------------------------------ */
  const momentBtns = document.querySelectorAll('[data-moment]');
  const momentPanel = document.getElementById('moment-panel');
  const momentTitle = document.getElementById('moment-title');
  const momentText = document.getElementById('moment-text');
  const momentFacts = document.getElementById('moment-facts');

  momentBtns.forEach((btn) => {
    btn.addEventListener('click', () => {
      const key = btn.dataset.moment;
      const data = MOMENTS[key];
      if (!data || !momentPanel) return;

      momentBtns.forEach((b) => {
        const active = b === btn;
        b.classList.toggle('is-active', active);
        b.setAttribute('aria-selected', String(active));
      });

      momentPanel.classList.add('is-switching');
      window.setTimeout(() => {
        momentTitle.textContent = data.title;
        momentText.textContent = data.text;
        momentFacts.innerHTML = data.facts.map((f) => `<span>${f}</span>`).join('');
        momentPanel.classList.remove('is-switching');
      }, reducedMotion ? 0 : 180);
    });
  });

  /* ------------------------------------------------------------------------
     Interactive Add-on Toggles (Banya, Chan, Breakfast)
     ------------------------------------------------------------------------ */
  const addonButtons = document.querySelectorAll('[data-addon]');
  const modalAddonCheckboxes = {
    banya: document.getElementById('modal-addon-banya'),
    chan: document.getElementById('modal-addon-chan'),
    breakfast: document.getElementById('modal-addon-breakfast')
  };

  function syncAddonsUI() {
    addonButtons.forEach((btn) => {
      const key = btn.dataset.addon;
      const active = Boolean(state.addons[key]);
      btn.setAttribute('aria-pressed', String(active));
      const span = btn.querySelector('.toggle-text');
      if (!span) return;
      if (key === 'breakfast') {
        span.textContent = active ? 'Завтрак добавлен · 55 BYN' : 'Добавить завтрак на двоих · 55 BYN';
      } else {
        span.textContent = active ? 'Добавлено' : 'Добавить';
      }
    });

    Object.entries(modalAddonCheckboxes).forEach(([key, cb]) => {
      if (cb) cb.checked = Boolean(state.addons[key]);
    });

    syncBookingUI();
  }

  addonButtons.forEach((btn) => {
    btn.addEventListener('click', () => {
      const key = btn.dataset.addon;
      state.addons[key] = !state.addons[key];
      syncAddonsUI();
      showToast(
        state.addons[key]
          ? `${ADDONS[key].label} добавлен к расчёту отдыха`
          : `${ADDONS[key].label} убран из расчёта`
      );
    });
  });

  Object.entries(modalAddonCheckboxes).forEach(([key, cb]) => {
    if (!cb) return;
    cb.addEventListener('change', () => {
      state.addons[key] = cb.checked;
      syncAddonsUI();
    });
  });

  /* ------------------------------------------------------------------------
     Copy Coordinates Toast
     ------------------------------------------------------------------------ */
  const copyCoordsBtn = document.getElementById('copy-coords-btn');
  const copyCoordsLabel = document.getElementById('copy-coords-label');
  const toastEl = document.getElementById('toast');
  let toastTimer = null;

  function showToast(message) {
    if (!toastEl) return;
    toastEl.textContent = message;
    toastEl.hidden = false;
    window.clearTimeout(toastTimer);
    toastTimer = window.setTimeout(() => {
      toastEl.hidden = true;
    }, 2800);
  }

  if (copyCoordsBtn) {
    copyCoordsBtn.addEventListener('click', () => {
      const coords = '53.8914, 26.5482';
      if (navigator.clipboard && navigator.clipboard.writeText) {
        navigator.clipboard.writeText(coords).catch(() => {});
      }
      if (copyCoordsLabel) copyCoordsLabel.textContent = 'Координаты скопированы';
      showToast('Координаты 53.8914, 26.5482 скопированы для навигатора');
      window.setTimeout(() => {
        if (copyCoordsLabel) copyCoordsLabel.textContent = 'Скопировать координаты';
      }, 2500);
    });
  }

  document.querySelectorAll('[data-social]').forEach((btn) => {
    btn.addEventListener('click', () => {
      showToast(`Связь с администратором — ${btn.dataset.social}`);
    });
  });

  /* ------------------------------------------------------------------------
     Modals: Cabin Details & Booking Drawer
     ------------------------------------------------------------------------ */
  const cabinModal = document.getElementById('cabin-modal');
  const bookingModal = document.getElementById('booking-modal');
  const modalHouseSelect = document.getElementById('modal-house');
  const modalCheckin = document.getElementById('modal-checkin');
  const modalCheckout = document.getElementById('modal-checkout');
  const bookingFormView = document.getElementById('booking-form-view');
  const bookingSuccessView = document.getElementById('booking-success-view');
  const bookingSuccessText = document.getElementById('booking-success-text');
  const bookingError = document.getElementById('booking-error');

  let activeModal = null;
  let lastFocusedEl = null;

  function openModal(modal) {
    if (!modal) return;
    lastFocusedEl = document.activeElement;
    closeAllModals(false);
    modal.hidden = false;
    activeModal = modal;
    document.body.style.overflow = 'hidden';
    const focusTarget = modal.querySelector('button, input, select');
    if (focusTarget) focusTarget.focus();
  }

  function closeAllModals(restoreFocus = true) {
    if (cabinModal) cabinModal.hidden = true;
    if (bookingModal) bookingModal.hidden = true;
    document.body.style.overflow = '';
    activeModal = null;
    if (restoreFocus && lastFocusedEl && typeof lastFocusedEl.focus === 'function') {
      lastFocusedEl.focus();
    }
  }

  document.querySelectorAll('[data-close-modal]').forEach((btn) => {
    btn.addEventListener('click', () => closeAllModals(true));
  });

  [cabinModal, bookingModal].forEach((backdrop) => {
    if (!backdrop) return;
    backdrop.addEventListener('click', (e) => {
      if (e.target === backdrop) closeAllModals(true);
    });
  });

  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && activeModal) {
      closeAllModals(true);
    }
  });

  /* Open Cabin Details */
  const cabinModalImg = document.getElementById('cabin-modal-img');
  const cabinModalTitle = document.getElementById('cabin-modal-title');
  const cabinModalPrice = document.getElementById('cabin-modal-price');
  const cabinModalMeta = document.getElementById('cabin-modal-meta');
  const cabinModalDesc = document.getElementById('cabin-modal-desc');
  const cabinModalList = document.getElementById('cabin-modal-list');
  const cabinModalBookBtn = document.getElementById('cabin-modal-book-btn');

  let inspectedCabinId = 'veresk';

  function openCabinModal(cabinId) {
    const cabin = CABINS[cabinId] || CABINS.veresk;
    inspectedCabinId = cabin.id;
    cabinModalImg.src = cabin.img;
    cabinModalImg.alt = cabin.name;
    cabinModalTitle.textContent = cabin.name;
    cabinModalPrice.textContent = `${cabin.price} BYN / сутки`;
    cabinModalMeta.textContent = cabin.meta;
    cabinModalDesc.textContent = cabin.desc;
    cabinModalList.innerHTML = cabin.amenities.map((item) => `<li>${item}</li>`).join('');
    openModal(cabinModal);
  }

  document.querySelectorAll('[data-open-cabin]').forEach((btn) => {
    btn.addEventListener('click', () => openCabinModal(btn.dataset.openCabin));
  });

  if (cabinModalBookBtn) {
    cabinModalBookBtn.addEventListener('click', () => {
      openBookingModal(inspectedCabinId);
    });
  }

  /* Open Booking Modal & Sync Calculations */
  const summaryGuestsLabel = document.getElementById('summary-guests-label');
  const summaryDatesLabel = document.getElementById('summary-dates-label');
  const summaryNightsLabel = document.getElementById('summary-nights-label');
  const summaryBasePrice = document.getElementById('summary-base-price');
  const summaryAddonsLine = document.getElementById('summary-addons-line');
  const summaryAddonsLabel = document.getElementById('summary-addons-label');
  const summaryAddonsPrice = document.getElementById('summary-addons-price');
  const summaryTotalPrice = document.getElementById('summary-total-price');

  function formatShortDate(iso) {
    if (!iso) return '';
    const [y, m, d] = iso.split('-');
    const months = ['янв', 'фев', 'мар', 'апр', 'мая', 'июн', 'июл', 'авг', 'сен', 'окт', 'ноя', 'дек'];
    return `${Number(d)} ${months[Number(m) - 1] || ''}`;
  }

  function syncBookingUI() {
    const nights = getNightsCount(state.checkin, state.checkout);
    const cabin = CABINS[state.houseId] || CABINS.veresk;
    const minRate = 360;

    if (dockNightsSummary) {
      dockNightsSummary.textContent = `${pluralize(nights, 'ночь', 'ночи', 'ночей')} · от ${nights * minRate} BYN`;
    }

    const totalGuests = state.adults + state.children;
    if (summaryGuestsLabel) {
      let gText = pluralize(totalGuests, 'гость', 'гостя', 'гостей');
      if (state.withPet) gText += ' · с собакой';
      summaryGuestsLabel.textContent = gText;
    }
    if (summaryDatesLabel) {
      summaryDatesLabel.textContent = `${formatShortDate(state.checkin)} — ${formatShortDate(state.checkout)}`;
    }

    const baseTotal = nights * cabin.price;
    const activeAddons = Object.entries(state.addons)
      .filter(([, checked]) => checked)
      .map(([key]) => ADDONS[key]);
    const addonsTotal = activeAddons.reduce((sum, a) => sum + a.price, 0);
    const grandTotal = baseTotal + addonsTotal;

    if (summaryNightsLabel) {
      summaryNightsLabel.textContent = `${pluralize(nights, 'ночь', 'ночи', 'ночей')} · ${cabin.name}`;
    }
    if (summaryBasePrice) summaryBasePrice.textContent = `${baseTotal} BYN`;

    if (summaryAddonsLine) {
      if (activeAddons.length > 0) {
        summaryAddonsLine.hidden = false;
        summaryAddonsLabel.textContent = activeAddons.map((a) => a.label).join(', ');
        summaryAddonsPrice.textContent = `+${addonsTotal} BYN`;
      } else {
        summaryAddonsLine.hidden = true;
      }
    }

    if (summaryTotalPrice) summaryTotalPrice.textContent = `${grandTotal} BYN`;
  }

  function openBookingModal(cabinId) {
    if (cabinId && CABINS[cabinId]) {
      state.houseId = cabinId;
    } else if (state.adults + state.children <= 2 && !cabinId) {
      state.houseId = state.houseId || 'veresk';
    }

    if (modalHouseSelect) modalHouseSelect.value = state.houseId;
    if (modalCheckin) {
      modalCheckin.min = formatDateISO(today);
      modalCheckin.value = state.checkin;
    }
    if (modalCheckout) {
      modalCheckout.min = formatDateISO(addDays(new Date(state.checkin + 'T00:00:00'), 1));
      modalCheckout.value = state.checkout;
    }

    if (bookingFormView) bookingFormView.hidden = false;
    if (bookingSuccessView) bookingSuccessView.hidden = true;
    if (bookingError) bookingError.hidden = true;

    syncAddonsUI();
    openModal(bookingModal);
  }

  document.querySelectorAll('[data-open-booking]').forEach((btn) => {
    btn.addEventListener('click', () => openBookingModal());
  });

  document.querySelectorAll('[data-book-cabin]').forEach((btn) => {
    btn.addEventListener('click', () => openBookingModal(btn.dataset.bookCabin));
  });

  const heroBookingForm = document.getElementById('hero-booking-form');
  if (heroBookingForm) {
    heroBookingForm.addEventListener('submit', (e) => {
      e.preventDefault();
      if (state.adults + state.children > 2 && state.houseId === 'sosna') {
        state.houseId = 'veresk';
      }
      openBookingModal(state.houseId);
    });
  }

  if (modalHouseSelect) {
    modalHouseSelect.addEventListener('change', () => {
      state.houseId = modalHouseSelect.value;
      syncBookingUI();
    });
  }

  if (modalCheckin && modalCheckout) {
    modalCheckin.addEventListener('change', () => {
      if (!modalCheckin.value) return;
      state.checkin = modalCheckin.value;
      if (checkinInput) checkinInput.value = state.checkin;
      const nextDay = formatDateISO(addDays(new Date(state.checkin + 'T00:00:00'), 1));
      modalCheckout.min = nextDay;
      if (!modalCheckout.value || modalCheckout.value <= state.checkin) {
        state.checkout = formatDateISO(addDays(new Date(state.checkin + 'T00:00:00'), 2));
        modalCheckout.value = state.checkout;
        if (checkoutInput) checkoutInput.value = state.checkout;
      }
      syncBookingUI();
    });

    modalCheckout.addEventListener('change', () => {
      if (!modalCheckout.value) return;
      if (modalCheckout.value <= state.checkin) {
        state.checkout = formatDateISO(addDays(new Date(state.checkin + 'T00:00:00'), 1));
        modalCheckout.value = state.checkout;
      } else {
        state.checkout = modalCheckout.value;
      }
      if (checkoutInput) checkoutInput.value = state.checkout;
      syncBookingUI();
    });
  }

  /* Booking Form Submission */
  const bookingModalForm = document.getElementById('booking-modal-form');
  const guestNameInput = document.getElementById('guest-name');
  const guestPhoneInput = document.getElementById('guest-phone');
  const bookingSubmitBtn = document.getElementById('booking-submit-btn');

  if (bookingModalForm) {
    bookingModalForm.addEventListener('submit', (e) => {
      e.preventDefault();
      const name = (guestNameInput.value || '').trim();
      const phone = (guestPhoneInput.value || '').trim();

      if (name.length < 2) {
        bookingError.textContent = 'Пожалуйста, укажите ваше имя, чтобы мы знали, как к вам обратиться.';
        bookingError.hidden = false;
        guestNameInput.focus();
        return;
      }

      const digits = phone.replace(/\D/g, '');
      if (digits.length < 9) {
        bookingError.textContent = 'Укажите корректный номер телефона, например +375 (29) 123-45-67.';
        bookingError.hidden = false;
        guestPhoneInput.focus();
        return;
      }

      bookingError.hidden = true;
      bookingSubmitBtn.disabled = true;
      bookingSubmitBtn.querySelector('span').textContent = 'Отправляем заявку...';

      window.setTimeout(() => {
        const cabin = CABINS[state.houseId] || CABINS.veresk;
        const nights = getNightsCount(state.checkin, state.checkout);
        bookingSubmitBtn.disabled = false;
        bookingSubmitBtn.querySelector('span').textContent = 'Отправить заявку на бронь';

        if (bookingSuccessText) {
          bookingSuccessText.textContent = `${name}, заявка на ${cabin.name} (${pluralize(nights, 'ночь', 'ночи', 'ночей')}) принята. Мы свяжемся с вами по номеру ${phone} в течение 15 минут.`;
        }
        bookingFormView.hidden = true;
        bookingSuccessView.hidden = false;
      }, 550);
    });
  }

  /* Initial UI sync */
  updateGuestsSummary();
  syncBookingUI();
})();
