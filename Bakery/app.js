/* ==========================================================================
   «Тёплая Корка» — Интерактивность пекарни и кондитерской
   - Живой пар на Canvas поверх горячей выпечки главного экрана
   - Живое расписание каменной печи по времени дня
   - Каталог меню с фильтрами и поиском (цены в BYN)
   - Модальная карточка товара с зумом/панорамированием и составом
   - Корзина (localStorage) со шкалой бесплатной доставки от 65 BYN
   - Интерактивный конструктор авторских тортов в BYN
   ========================================================================== */

const MENU_CHAPTERS = [
  {
    id: 'bread',
    title: 'Хлеб на закваске',
    subtitle: 'Жерновая мука, чистая вода, морская соль и 36 часов холодного брожения без промышленных дрожжей.'
  },
  {
    id: 'pastry',
    title: 'Сдоба и круассаны',
    subtitle: 'Катаем тесто вручную на фермерском сливочном масле 82,5% и молотых пряностях.'
  },
  {
    id: 'cakes',
    title: 'Авторские торты',
    subtitle: 'Без мастики: деревенская сметана, сливки 33%, гречишный мёд, свежие ягоды и шоколад 70%.'
  }
];

const BAKERY_PRODUCTS = [
  {
    id: 'tartine-sourdough',
    category: 'bread',
    categoryLabel: 'Хлеб на закваске',
    name: 'Тартин на 36-часовой закваске',
    shortName: 'Тартин 36 ч',
    weight: '750 г',
    price: 11.5,
    image: 'images/tartine-fresh.jpg',
    detailImage: 'images/tartine-fresh.jpg',
    badge: 'Хит пекарни',
    badgeWarm: true,
    ovenTime: '08:30 · 17:00',
    fermentation: '36 часов в холоде',
    aroma: 'карамельная корка, тёплый орех и пшеничное зерно',
    ingredients: 'Пшеничная мука жернового помола, цельнозерновая мука, родниковая вода, пятилетняя пшеничная закваска, морская соль. Без дрожжей и улучшителей.',
    desc: 'Тонкая хрустящая корочка и влажный крупнопористый мякиш. Хорош и тёплым со сливочным маслом, и на второй день в тостере.'
  },
  {
    id: 'baguette-tradition',
    category: 'bread',
    categoryLabel: 'Хлеб на закваске',
    name: 'Багет французский «Традиция»',
    shortName: 'Багет французский',
    weight: '320 г',
    price: 5.9,
    image: 'images/bread-sourdough.jpg',
    detailImage: 'images/card-batard-dark.jpg',
    imagePos: '78% 36%',
    badge: 'Из печи в 08:30',
    badgeWarm: false,
    ovenTime: '08:30 · 14:00',
    fermentation: '24 часа на пулише',
    aroma: 'звонкая золотистая корочка и свежее зерно',
    ingredients: 'Французская мука Т65, вода, опара пулиш, морская соль, щепотка ячменного солода. Выпекается прямо на раскалённом камне при 250 °C.',
    desc: 'Хрустит в руках ещё по дороге домой. Печём на каменном поду небольшими партиями утром и к обеду.'
  },
  {
    id: 'rye-malt-caraway',
    category: 'bread',
    categoryLabel: 'Хлеб на закваске',
    name: 'Бородинский на заварном солоде',
    shortName: 'Бородинский',
    weight: '650 г',
    price: 9.8,
    image: 'images/card-rye-dark.jpg',
    detailImage: 'images/card-rye-dark.jpg',
    badge: 'Ржаная закваска',
    badgeWarm: false,
    ovenTime: '11:00 ежедневно',
    fermentation: '28 часов заварной технологии',
    aroma: 'красный солод, тмин, кориандр и гречишный мёд',
    ingredients: 'Ржаная обдирная мука, пшеничная мука 1 сорта, красный ферментированный солод, гречишный мёд, семена льна, тыквы и подсолнечника, кориандр, тмин, ржаная закваска, соль.',
    desc: 'Плотный ароматный ржаной хлеб с семенами льна и тыквы. Не черствеет и остаётся мягким 3–4 дня.'
  },
  {
    id: 'brioche-butter',
    category: 'bread',
    categoryLabel: 'Хлеб на закваске',
    name: 'Сливочная бриошь к завтраку',
    shortName: 'Сливочная бриошь',
    weight: '420 г',
    price: 12.4,
    image: 'images/card-rings-dark.jpg',
    detailImage: 'images/card-rings-dark.jpg',
    badge: 'Масло 82,5%',
    badgeWarm: false,
    ovenTime: '07:00 ежедневно',
    fermentation: '18 часов в холоде',
    aroma: 'топлёное масло, ваниль и лёгкая медовая сладость',
    ingredients: 'Пшеничная мука высшего сорта, фермерское сливочное масло 82,5%, желтки деревенских яиц, цельное молоко, тростниковый сахар, ваниль, морская соль.',
    desc: 'Невесомый слоистый мякиш на желтках и сливочном масле. Утром к кофе хватает одного ломтика.'
  },
  {
    id: 'croissant-classic',
    category: 'pastry',
    categoryLabel: 'Сдоба и круассаны',
    name: 'Круассан на масле 82,5%',
    shortName: 'Круассан 82,5%',
    weight: '95 г',
    price: 5.8,
    image: 'images/pastries-croissants.jpg',
    detailImage: 'images/pastries-croissants.jpg',
    imagePos: '28% 36%',
    badge: 'Тёплый с 07:00',
    badgeWarm: true,
    ovenTime: '07:00 · 10:30',
    fermentation: '27 слоёв · 18 ч расстойки',
    aroma: 'сладкий сливочный пар и тонкая слоёная корочка',
    ingredients: 'Высокобелковая пшеничная мука, сливочное масло 82,5%, цельное молоко, сахар, морская соль, закваска левито мадре.',
    desc: 'Слышно, как хрустит верхний слой, а внутри — тёплый, шелковистый и по-настоящему сливочный.'
  },
  {
    id: 'cardamom-bun',
    category: 'pastry',
    categoryLabel: 'Сдоба и круассаны',
    name: 'Улитка с корицей и кардамоном',
    shortName: 'Улитка с корицей',
    weight: '120 г',
    price: 6.4,
    image: 'images/pastries-croissants.jpg',
    detailImage: 'images/card-pastry-dark.jpg',
    imagePos: '46% 62%',
    badge: 'Аромат утра',
    badgeWarm: true,
    ovenTime: '07:00 ежедневно',
    fermentation: '14 часов холодного теста',
    aroma: 'молотый зелёный кардамон, цейлонская корица и апельсин',
    ingredients: 'Сдобное тесто на масле 82,5%, свежемолотый зелёный кардамон, цейлонская корица, тростниковый сахар, апельсиновый сироп, жемчужный сахар.',
    desc: 'Смазываем горячим апельсиновым сиропом сразу из печи, чтобы тесто оставалось сочным до вечера.'
  },
  {
    id: 'almond-croissant',
    category: 'pastry',
    categoryLabel: 'Сдоба и круассаны',
    name: 'Миндальный круассан с кремом',
    shortName: 'Миндальный круассан',
    weight: '135 г',
    price: 7.9,
    image: 'images/pastries-croissants.jpg',
    detailImage: 'images/pastries-croissants.jpg',
    imagePos: '78% 60%',
    badge: 'К утреннему кофе',
    badgeWarm: false,
    ovenTime: '07:30 ежедневно',
    fermentation: 'Двойная выпечка с франжипаном',
    aroma: 'поджаренные лепестки миндаля и сливочный крем',
    ingredients: 'Сливочный круассан, бланшированная миндальная мука, сливочное масло, миндальный крем франжипан, капля тёмного рома, лепестки миндаля.',
    desc: 'Щедрая начинка из миндального крема внутри и румяная миндальная шапочка сверху.'
  },
  {
    id: 'medovik-cake',
    category: 'cakes',
    categoryLabel: 'Авторские торты',
    name: 'Медовик на гречишном мёде',
    shortName: 'Медовик на мёде',
    weight: '1,5 кг · 8 порций',
    price: 64,
    image: 'images/cake-signature.jpg',
    detailImage: 'images/cake-signature.jpg',
    imagePos: '28% 58%',
    badge: 'Любимый у гостей',
    badgeWarm: true,
    ovenTime: 'С витрины с 14:00 и на заказ',
    fermentation: '10 тонких коржей · 12 ч пропитки',
    aroma: 'тёплый гречишный мёд и лёгкая сметанная кислинка',
    ingredients: 'Пасечный гречишный мёд, деревенская сметана 25%, сливки 33%, сливочное масло, пшеничная мука, яйца, сахар, свежие ромашки.',
    desc: 'Десять тонких янтарных коржей без лишней приторности. Успевает настояться всю ночь перед тем, как попасть к вам на стол.'
  },
  {
    id: 'pistachio-berry-cake',
    category: 'cakes',
    categoryLabel: 'Авторские торты',
    name: 'Тарт и торт «Фисташка и малина»',
    shortName: 'Тарт с ягодами',
    weight: '1,6 кг · 8 порций',
    price: 78,
    image: 'images/cake-signature.jpg',
    detailImage: 'images/cake-signature.jpg',
    imagePos: '80% 42%',
    badge: 'Свежие ягоды',
    badgeWarm: false,
    ovenTime: 'Сборка за 24 часа',
    fermentation: 'Фисташковый бисквит и конфи',
    aroma: 'жареная фисташка, садовая малина и спелый инжир',
    ingredients: 'Паста из жареной фисташки, свежая малина, сыр маскарпоне, сливки 33%, миндальная мука, свежий инжир, натуральный пектин.',
    desc: 'Воздушный крем на маскарпоне, яркая малиновая кислинка и никаких тяжёлых мастичных покрытий.'
  },
  {
    id: 'chocolate-caramel-cake',
    category: 'cakes',
    categoryLabel: 'Авторские торты',
    name: 'Тёмный шоколад и солёная карамель',
    shortName: 'Шоколад и карамель',
    weight: '1,7 кг · 10 порций',
    price: 82,
    image: 'images/cake-chocolate.jpg',
    detailImage: 'images/cake-chocolate.jpg',
    badge: 'Callebaut 70%',
    badgeWarm: true,
    ovenTime: 'С витрины с 14:00 и на заказ',
    fermentation: 'Тройной ганаш и карамель',
    aroma: 'горький шоколад, домашняя карамель и жареный фундук',
    ingredients: 'Бельгийский тёмный шоколад Callebaut 70%, сливки 33%, домашняя солёная карамель, обжаренный фундук, какао-масло.',
    desc: 'Влажные шоколадные коржи, тягучая карамель с щепоткой морской соли и хрустящий фундук.'
  },
  {
    id: 'napoleon-vanilla',
    category: 'cakes',
    categoryLabel: 'Авторские торты',
    name: 'Наполеон с бурбонской ванилью',
    shortName: 'Наполеон ванильный',
    weight: '1,5 кг · 8 порций',
    price: 68,
    image: 'images/cake-signature.jpg',
    detailImage: 'images/cake-signature.jpg',
    imagePos: '16% 62%',
    badge: 'Ручная раскатка',
    badgeWarm: false,
    ovenTime: 'Сборка за 24 часа',
    fermentation: '14 тонких слоёных коржей',
    aroma: 'стручковая ваниль, слоёное масло и тёплые сливки',
    ingredients: 'Слоёное тесто ручной раскатки на масле 82,5%, заварной крем дипломат на молоке, стручки мадагаскарской ванили, сливки.',
    desc: 'Четырнадцать слоёных коржей и нежный ванильный крем с настоящими зёрнышками ванили.'
  },
  {
    id: 'medovik-slice',
    category: 'cakes',
    categoryLabel: 'Авторские торты',
    name: 'Кусочек торта с витрины к чаю',
    shortName: 'Кусочек торта к чаю',
    weight: '160 г',
    price: 9.5,
    image: 'images/cake-chocolate.jpg',
    detailImage: 'images/cake-chocolate.jpg',
    imagePos: '78% 70%',
    badge: 'С 14:00 сегодня',
    badgeWarm: false,
    ovenTime: 'На витрине с 14:00',
    fermentation: 'Свежий срез дня',
    aroma: 'свежий срез Медовика или Шоколадного торта',
    ingredients: 'Натуральные сливки 33%, шоколад 70% или гречишный мёд — уточните любимый вкус при звонке.',
    desc: 'Удобно взять на пробу к чаю в маленькой коробочке, прежде чем заказывать целый торт на праздник.'
  }
];

const OVEN_SCHEDULE = [
  { hour: 7, time: '07:00', short: 'Круассаны и бриошь', name: 'Круассаны и бриошь', aroma: 'Тёплое сливочное масло 82,5%, ваниль и корица' },
  { hour: 8.5, time: '08:30', short: 'Тартин и круассаны', name: 'Тартин и багет «Традиция»', aroma: 'Хрустящая пшеничная корочка с каменного пода' },
  { hour: 11, time: '11:00', short: 'Бородинский и сдоба', name: 'Бородинский и узелки', aroma: 'Заварной красный солод, тмин и кардамон' },
  { hour: 14, time: '14:00', short: 'Торты и тарты', name: 'Свежие торты на витрине', aroma: 'Гречишный мёд, садовая малина и тёмный шоколад' },
  { hour: 17, time: '17:00', short: 'Вечерний тартин', name: 'Вечерняя закладка хлеба', aroma: 'Ещё горячий хлеб к семейному ужину' }
];

const CART_KEY = 'teplaya_korka_cart_byn_v2';
const FREE_DELIVERY_THRESHOLD = 65;

function getCart() {
  try {
    return JSON.parse(localStorage.getItem(CART_KEY)) || [];
  } catch {
    return [];
  }
}

function saveCart(cart) {
  localStorage.setItem(CART_KEY, JSON.stringify(cart));
  updateCartUI();
}

function formatPriceNumber(value) {
  const rounded = Math.round(value * 100) / 100;
  if (Number.isInteger(rounded)) {
    return new Intl.NumberFormat('ru-RU').format(rounded);
  }
  return new Intl.NumberFormat('ru-RU', {
    minimumFractionDigits: 2,
    maximumFractionDigits: 2
  }).format(rounded);
}

function formatPrice(value) {
  return `${formatPriceNumber(value)} BYN`;
}

function showToast(message) {
  let toast = document.getElementById('bakery-toast');
  if (!toast) {
    toast = document.createElement('div');
    toast.id = 'bakery-toast';
    toast.className = 'toast';
    toast.setAttribute('role', 'status');
    toast.setAttribute('aria-live', 'polite');
    document.body.appendChild(toast);
  }
  toast.textContent = message;
  toast.classList.add('show');
  clearTimeout(toast._timer);
  toast._timer = setTimeout(() => toast.classList.remove('show'), 2800);
}

function addToCart(product, quantity = 1) {
  const cart = getCart();
  const existing = cart.find(item => item.id === product.id);
  if (existing) {
    existing.qty += quantity;
  } else {
    cart.push({
      id: product.id,
      name: product.shortName || product.name,
      weight: product.weight || '',
      price: product.price,
      image: product.image,
      qty: quantity
    });
  }
  saveCart(cart);
  const qtyText = quantity > 1 ? ` (${quantity} шт.)` : '';
  showToast(`«${product.shortName || product.name}»${qtyText} в корзине`);
}

function changeCartQty(id, delta) {
  let cart = getCart();
  const item = cart.find(i => i.id === id);
  if (!item) return;
  item.qty += delta;
  if (item.qty <= 0) {
    cart = cart.filter(i => i.id !== id);
  }
  saveCart(cart);
}

function updateCartUI() {
  const cart = getCart();
  const totalCount = cart.reduce((sum, item) => sum + item.qty, 0);
  const totalSum = cart.reduce((sum, item) => sum + item.price * item.qty, 0);

  document.querySelectorAll('[data-cart-count]').forEach(el => {
    el.textContent = totalCount;
  });

  document.querySelectorAll('[data-open-cart]').forEach(btn => {
    btn.classList.toggle('has-items', totalCount > 0);
  });

  const body = document.getElementById('cart-drawer-body');
  const totalEl = document.getElementById('cart-drawer-total');
  const checkoutBtn = document.getElementById('cart-checkout-btn');
  const deliveryText = document.getElementById('cart-delivery-text');
  const deliveryBar = document.getElementById('cart-delivery-bar');
  if (!body || !totalEl) return;

  totalEl.textContent = formatPrice(totalSum);
  if (checkoutBtn) checkoutBtn.disabled = cart.length === 0;

  if (deliveryText && deliveryBar) {
    const pct = Math.min(100, Math.round((totalSum / FREE_DELIVERY_THRESHOLD) * 100));
    deliveryBar.style.width = `${pct}%`;
    if (totalSum === 0) {
      deliveryText.textContent = `Бесплатная доставка по городу от ${formatPrice(FREE_DELIVERY_THRESHOLD)}`;
    } else if (totalSum >= FREE_DELIVERY_THRESHOLD) {
      deliveryText.textContent = 'Доставка бесплатная — привезём ещё тёплым';
    } else {
      const remain = Math.max(0, FREE_DELIVERY_THRESHOLD - totalSum);
      deliveryText.textContent = `До бесплатной доставки ещё ${formatPrice(remain)}`;
    }
  }

  if (cart.length === 0) {
    body.innerHTML = `
      <div class="cart-empty">
        <strong>Корзина пока пустая</strong>
        <p>Добавьте тёплый тартин, утренний круассан или домашний торт к чаю.</p>
      </div>
    `;
    return;
  }

  body.innerHTML = cart.map(item => `
    <div class="cart-item">
      <img src="${item.image}" alt="${item.name}">
      <div>
        <div class="cart-item-title">${item.name}</div>
        <div class="cart-item-meta">${item.weight ? `${item.weight} · ` : ''}${formatPrice(item.price)}</div>
      </div>
      <div class="qty-control">
        <button type="button" aria-label="Уменьшить количество" data-cart-dec="${item.id}">−</button>
        <span>${item.qty}</span>
        <button type="button" aria-label="Увеличить количество" data-cart-inc="${item.id}">+</button>
      </div>
    </div>
  `).join('');
}

function openCart() {
  closeProductModal();
  document.getElementById('cart-backdrop')?.classList.add('open');
  document.getElementById('cart-drawer')?.classList.add('open');
  document.body.style.overflow = 'hidden';
}

function closeCart() {
  document.getElementById('cart-backdrop')?.classList.remove('open');
  document.getElementById('cart-drawer')?.classList.remove('open');
  document.body.style.overflow = '';
}

/* ==========================================================================
   Управление фоновой анимацией главного экрана при скрытии вкладки
   ========================================================================== */
function initHeroSteam() {
  const hero = document.querySelector('.hero-stage');
  if (!hero) return;

  const syncVisibility = () => {
    hero.classList.toggle('motion-paused', document.hidden);
  };

  document.addEventListener('visibilitychange', syncVisibility);
  syncVisibility();
}

/* ==========================================================================
   Модальная карточка товара с зумом и честным составом
   ========================================================================== */
let activeModalProduct = null;
let activeModalQty = 1;
let lastTriggerElement = null;

function injectProductModal() {
  if (document.getElementById('product-modal-backdrop')) return;
  const wrapper = document.createElement('div');
  wrapper.innerHTML = `
    <div id="product-modal-backdrop" class="product-modal-backdrop" role="dialog" aria-modal="true" aria-labelledby="modal-product-title">
      <div class="product-modal" id="product-modal-dialog">
        <button type="button" class="detail-close" id="modal-close-btn" aria-label="Закрыть карточку товара">
          <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><path d="M18 6 6 18M6 6l12 12"/></svg>
        </button>

        <div class="detail-layout">
          <div class="detail-photo-stage" id="modal-photo-stage" title="Нажмите, чтобы рассмотреть корочку поближе">
            <img src="" alt="" class="detail-photo-img" id="modal-product-img">
            <div class="detail-photo-controls">
              <span class="detail-photo-tag" id="modal-product-badge">Хит пекарни</span>
              <button type="button" class="detail-zoom-btn" id="modal-zoom-toggle">
                <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true"><circle cx="11" cy="11" r="7"/><path d="m21 21-4.3-4.3M11 8v6M8 11h6"/></svg>
                <span id="modal-zoom-label">Увеличить</span>
              </button>
            </div>
          </div>

          <div class="detail-content">
            <div>
              <span class="detail-category" id="modal-product-category">Хлеб на закваске</span>
              <h2 class="detail-title" id="modal-product-title">Тартин на закваске</h2>
              <p class="detail-desc" id="modal-product-desc"></p>
            </div>

            <section class="ingredient-card" aria-label="Состав и выпечка">
              <h4>Из чего печём</h4>
              <p class="ingredient-text" id="modal-product-ingredients"></p>
              <div class="ingredient-meta">
                <div class="ingredient-meta-row">
                  <span>Аромат</span>
                  <strong id="modal-product-aroma"></strong>
                </div>
                <div class="ingredient-meta-row">
                  <span>Из печи</span>
                  <strong id="modal-product-oven"></strong>
                </div>
                <div class="ingredient-meta-row">
                  <span>Тесто</span>
                  <strong id="modal-product-fermentation"></strong>
                </div>
              </div>
            </section>

            <div class="detail-purchase-bar">
              <div>
                <div class="detail-price-wrap" id="modal-price-amount">11,50 BYN</div>
                <div class="detail-weight-pill" id="modal-product-weight">750 г</div>
              </div>

              <div class="detail-controls">
                <div class="detail-qty" aria-label="Количество">
                  <button type="button" id="modal-qty-minus" aria-label="Уменьшить количество">−</button>
                  <span id="modal-qty-value">1</span>
                  <button type="button" id="modal-qty-plus" aria-label="Увеличить количество">+</button>
                </div>
                <button type="button" class="btn btn-primary btn-sm" id="modal-add-btn">
                  В корзину
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  `;
  document.body.appendChild(wrapper);

  const backdrop = document.getElementById('product-modal-backdrop');
  const closeBtn = document.getElementById('modal-close-btn');
  const stage = document.getElementById('modal-photo-stage');
  const img = document.getElementById('modal-product-img');
  const zoomBtn = document.getElementById('modal-zoom-toggle');
  const zoomLabel = document.getElementById('modal-zoom-label');

  function setZoom(zoomed) {
    stage.classList.toggle('is-zoomed', zoomed);
    if (!zoomed) {
      img.style.transformOrigin = 'center center';
      zoomLabel.textContent = 'Увеличить';
    } else {
      zoomLabel.textContent = 'Сбросить';
    }
  }

  stage.addEventListener('click', (e) => {
    if (e.target.closest('#modal-zoom-toggle')) return;
    setZoom(!stage.classList.contains('is-zoomed'));
  });

  zoomBtn.addEventListener('click', (e) => {
    e.stopPropagation();
    setZoom(!stage.classList.contains('is-zoomed'));
  });

  stage.addEventListener('mousemove', (e) => {
    if (!stage.classList.contains('is-zoomed')) return;
    const rect = stage.getBoundingClientRect();
    const x = ((e.clientX - rect.left) / rect.width) * 100;
    const y = ((e.clientY - rect.top) / rect.height) * 100;
    img.style.transformOrigin = `${x}% ${y}%`;
  });

  stage.addEventListener('mouseleave', () => {
    if (stage.classList.contains('is-zoomed')) {
      img.style.transformOrigin = 'center center';
    }
  });

  backdrop.addEventListener('click', (e) => {
    if (e.target === backdrop) closeProductModal();
  });
  closeBtn.addEventListener('click', closeProductModal);

  document.getElementById('modal-qty-minus').addEventListener('click', () => {
    if (activeModalQty > 1) {
      activeModalQty -= 1;
      updateModalPrice();
    }
  });

  document.getElementById('modal-qty-plus').addEventListener('click', () => {
    activeModalQty += 1;
    updateModalPrice();
  });

  document.getElementById('modal-add-btn').addEventListener('click', () => {
    if (!activeModalProduct) return;
    addToCart(activeModalProduct, activeModalQty);
    closeProductModal();
  });
}

function updateModalPrice() {
  if (!activeModalProduct) return;
  document.getElementById('modal-qty-value').textContent = activeModalQty;
  document.getElementById('modal-price-amount').textContent = formatPrice(activeModalProduct.price * activeModalQty);
}

function openProductModal(productId, triggerEl = null) {
  const product = BAKERY_PRODUCTS.find(p => p.id === productId);
  if (!product) return;

  injectProductModal();
  activeModalProduct = product;
  activeModalQty = 1;
  lastTriggerElement = triggerEl || document.activeElement;

  const backdrop = document.getElementById('product-modal-backdrop');
  const stage = document.getElementById('modal-photo-stage');
  const img = document.getElementById('modal-product-img');

  document.getElementById('modal-product-category').textContent = product.categoryLabel;
  document.getElementById('modal-product-title').textContent = product.name;
  document.getElementById('modal-product-ingredients').textContent = product.ingredients;
  document.getElementById('modal-product-aroma').textContent = product.aroma;
  document.getElementById('modal-product-oven').textContent = product.ovenTime;
  document.getElementById('modal-product-fermentation').textContent = product.fermentation;
  document.getElementById('modal-product-badge').textContent = product.badge;
  document.getElementById('modal-product-weight').textContent = product.weight;
  document.getElementById('modal-product-desc').textContent = product.desc;

  img.src = product.detailImage || product.image;
  img.alt = product.name;
  img.style.objectPosition = product.detailPos || product.imagePos || 'center center';
  img.style.transformOrigin = 'center center';

  stage.classList.remove('is-zoomed');
  document.getElementById('modal-zoom-label').textContent = 'Увеличить';

  updateModalPrice();
  backdrop.classList.add('open');
  document.body.style.overflow = 'hidden';
  document.getElementById('modal-close-btn')?.focus();
}

function closeProductModal() {
  const backdrop = document.getElementById('product-modal-backdrop');
  if (!backdrop || !backdrop.classList.contains('open')) return;
  backdrop.classList.remove('open');
  document.body.style.overflow = '';
  if (lastTriggerElement && typeof lastTriggerElement.focus === 'function') {
    lastTriggerElement.focus();
  }
}

/* ==========================================================================
   Живое расписание каменной печи
   ========================================================================== */
function initOvenSchedule() {
  const now = new Date();
  const currentHour = now.getHours() + now.getMinutes() / 60;

  let activeIdx = 1; // по умолчанию утренняя 08:30 до открытия
  if (currentHour >= 7) {
    activeIdx = 0;
    for (let i = 0; i < OVEN_SCHEDULE.length; i++) {
      if (currentHour >= OVEN_SCHEDULE[i].hour) activeIdx = i;
    }
  }
  const activeBatch = OVEN_SCHEDULE[activeIdx];

  document.querySelectorAll('[data-oven-pill]').forEach(el => {
    el.textContent = `${activeBatch.time} · ${activeBatch.short}`;
  });

  document.querySelectorAll('[data-oven-batch-time]').forEach(el => {
    el.textContent = `Горячая партия · ${activeBatch.time}`;
  });

  const grid = document.getElementById('oven-schedule-grid');
  if (grid) {
    grid.innerHTML = OVEN_SCHEDULE.map((slot, idx) => {
      const isCurrent = idx === activeIdx;
      const isPast = idx < activeIdx;
      const statusText = isCurrent
        ? 'Свежая партия'
        : (isPast ? 'На витрине' : 'Скоро из печи');
      return `
        <article class="oven-card ${isCurrent ? 'is-current' : ''} ${isPast ? 'is-past' : ''}">
          <div class="oven-time">${slot.time}</div>
          <span class="oven-status">${isCurrent ? '<span class="live-dot" aria-hidden="true"></span>' : ''}${statusText}</span>
          <h3 class="oven-name">${slot.name}</h3>
          <p class="oven-aroma">${slot.aroma}</p>
        </article>
      `;
    }).join('');
  }
}

/* ==========================================================================
   Каталог меню (menu.html)
   ========================================================================== */
function renderProductCard(item) {
  const posStyle = item.imagePos ? ` style="object-position: ${item.imagePos};"` : '';
  return `
    <article class="product-card" data-open-product="${item.id}" tabindex="0" role="button" aria-label="Открыть карточку: ${item.name}">
      <div class="product-card-media">
        <img src="${item.image}" alt="${item.name}" loading="lazy"${posStyle}>
        <span class="product-badge ${item.badgeWarm ? 'is-warm' : ''}">${item.badge}</span>
        <span class="product-zoom-chip" aria-hidden="true">
          <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="11" cy="11" r="7"/><path d="m21 21-4.3-4.3M11 8v6M8 11h6"/></svg>
        </span>
      </div>
      <div class="product-card-body">
        <div class="product-card-meta-top">
          <span>${item.categoryLabel}</span>
          <span>${item.ovenTime}</span>
        </div>
        <h3 class="product-card-title">${item.shortName || item.name}</h3>
        <p class="product-card-desc">${item.desc}</p>
        <div class="product-card-footer">
          <div>
            <span class="product-price">${formatPrice(item.price)}</span>
            <span class="product-weight">${item.weight}</span>
          </div>
          <button type="button" class="btn-quick-add" data-quick-add="${item.id}">
            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" aria-hidden="true"><path d="M12 5v14M5 12h14"/></svg>
            В корзину
          </button>
        </div>
      </div>
    </article>
  `;
}

function initMenuCatalog() {
  const container = document.getElementById('menu-product-grid');
  if (!container) return;

  let currentCategory = new URLSearchParams(window.location.search).get('category') || 'all';
  let searchQuery = '';

  const tabs = document.querySelectorAll('[data-filter-category]');
  const searchInput = document.getElementById('menu-search-input');

  function setActiveTab() {
    tabs.forEach(btn => {
      const isActive = btn.dataset.filterCategory === currentCategory;
      btn.classList.toggle('active', isActive);
      btn.setAttribute('aria-selected', String(isActive));
    });
  }

  function renderProducts() {
    const q = searchQuery.trim().toLowerCase();
    const filtered = BAKERY_PRODUCTS.filter(item => {
      const matchCategory = currentCategory === 'all' || item.category === currentCategory;
      const matchSearch = !q ||
        item.name.toLowerCase().includes(q) ||
        item.shortName.toLowerCase().includes(q) ||
        item.desc.toLowerCase().includes(q) ||
        item.aroma.toLowerCase().includes(q) ||
        item.ingredients.toLowerCase().includes(q);
      return matchCategory && matchSearch;
    });

    if (filtered.length === 0) {
      container.innerHTML = `
        <div class="menu-empty">
          <h3>Ничего не нашлось</h3>
          <p>Попробуйте сбросить фильтр или поискать «тартин», «круассан», «медовик» или «малина».</p>
        </div>
      `;
      return;
    }

    const activeChapters = MENU_CHAPTERS.filter(chapter =>
      filtered.some(item => item.category === chapter.id)
    );

    container.innerHTML = activeChapters.map(chapter => {
      const items = filtered.filter(item => item.category === chapter.id);
      return `
        <section class="menu-section-block" aria-label="${chapter.title}">
          <div class="menu-section-head">
            <h2>${chapter.title}</h2>
            <p>${chapter.subtitle}</p>
          </div>
          <div class="product-grid">
            ${items.map(renderProductCard).join('')}
          </div>
        </section>
      `;
    }).join('');
  }

  tabs.forEach(btn => {
    btn.addEventListener('click', () => {
      currentCategory = btn.dataset.filterCategory;
      setActiveTab();
      renderProducts();
    });
  });

  if (searchInput) {
    searchInput.addEventListener('input', e => {
      searchQuery = e.target.value;
      renderProducts();
    });
  }

  setActiveTab();
  renderProducts();
}

/* ==========================================================================
   Конструктор торта на заказ (cakes.html, расчёт в BYN)
   ========================================================================== */
function initCakeBuilder() {
  const builder = document.getElementById('cake-builder');
  if (!builder) return;

  const state = {
    weight: 2,
    pricePerKg: 46,
    sponge: 'Медовые карамельные коржи',
    spongeAroma: 'тёплого гречишного мёда',
    filling: 'Спелая малина и конфи',
    fillingExtra: 8,
    fillingAroma: 'свежей садовой малины',
    decor: 'Свежие ягоды, инжир и ромашки',
    decorExtra: 12,
    inscription: '',
    date: ''
  };

  function updateSummary() {
    const total = Math.round((state.weight * state.pricePerKg + state.fillingExtra + state.decorExtra) * 100) / 100;
    const set = (id, text) => {
      const el = document.getElementById(id);
      if (el) el.textContent = text;
    };
    set('sum-weight', `${String(state.weight).replace('.', ',')} кг (${Math.round(state.weight * 5)}–${Math.round(state.weight * 6)} гостей)`);
    set('sum-sponge', state.sponge);
    set('sum-filling', state.filling);
    set('sum-decor', state.decor);
    set('sum-date', state.date || 'Уточним при звонке');
    set('sum-aroma', `Во вкусе: ${state.spongeAroma}, ${state.fillingAroma} и нежный сливочный крем.`);
    set('sum-price', formatPrice(total));
    return total;
  }

  builder.querySelectorAll('[data-cake-group]').forEach(btn => {
    btn.addEventListener('click', () => {
      const group = btn.dataset.cakeGroup;
      builder.querySelectorAll(`[data-cake-group="${group}"]`).forEach(b => {
        b.classList.remove('selected');
        b.setAttribute('aria-pressed', 'false');
      });
      btn.classList.add('selected');
      btn.setAttribute('aria-pressed', 'true');

      if (group === 'weight') state.weight = parseFloat(btn.dataset.value);
      if (group === 'sponge') {
        state.sponge = btn.dataset.label;
        state.pricePerKg = parseFloat(btn.dataset.price);
        state.spongeAroma = btn.dataset.aroma;
      }
      if (group === 'filling') {
        state.filling = btn.dataset.label;
        state.fillingExtra = parseFloat(btn.dataset.extra);
        state.fillingAroma = btn.dataset.aroma;
      }
      if (group === 'decor') {
        state.decor = btn.dataset.label;
        state.decorExtra = parseFloat(btn.dataset.extra);
      }
      updateSummary();
    });
  });

  const dateInput = document.getElementById('cake-date');
  const noteInput = document.getElementById('cake-inscription');
  if (dateInput) {
    dateInput.addEventListener('change', e => {
      state.date = e.target.value;
      updateSummary();
    });
  }
  if (noteInput) {
    noteInput.addEventListener('input', e => {
      state.inscription = e.target.value.trim();
    });
  }

  const orderBtn = document.getElementById('cake-add-order');
  if (orderBtn) {
    orderBtn.addEventListener('click', () => {
      const total = updateSummary();
      const customId = `custom-cake-${Date.now()}`;
      addToCart({
        id: customId,
        name: `Торт на заказ: ${state.sponge}`,
        shortName: `Торт: ${state.sponge}`,
        weight: `${String(state.weight).replace('.', ',')} кг · ${state.filling}${state.inscription ? ` · «${state.inscription}»` : ''}`,
        price: total,
        image: 'images/cake-signature.jpg'
      });
      openCart();
    });
  }

  updateSummary();
}

/* ==========================================================================
   Выдвижная корзина Drawer
   ========================================================================== */
function injectCartDrawer() {
  if (document.getElementById('cart-drawer')) return;
  const wrapper = document.createElement('div');
  wrapper.innerHTML = `
    <div id="cart-backdrop" class="drawer-backdrop"></div>
    <aside id="cart-drawer" class="cart-drawer" aria-label="Корзина заказа">
      <div class="drawer-header">
        <h3>Ваш заказ</h3>
        <button type="button" class="icon-btn" id="cart-close-btn" aria-label="Закрыть корзину">
          <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><path d="M18 6 6 18M6 6l12 12"/></svg>
        </button>
      </div>
      <div class="delivery-meter">
        <span id="cart-delivery-text">Бесплатная доставка по городу от ${formatPrice(FREE_DELIVERY_THRESHOLD)}</span>
        <div class="delivery-bar-track"><div id="cart-delivery-bar" class="delivery-bar-fill"></div></div>
      </div>
      <div id="cart-drawer-body" class="drawer-body"></div>
      <div class="drawer-footer">
        <div class="drawer-total">
          <span>Итого к оплате</span>
          <strong id="cart-drawer-total">0 BYN</strong>
        </div>
        <button type="button" id="cart-checkout-btn" class="btn btn-primary btn-block">
          Оформить предзаказ
        </button>
        <p class="drawer-note">
          Соберём в белую коробку с лентой к удобному часу
        </p>
      </div>
    </aside>
  `;
  document.body.appendChild(wrapper);

  document.getElementById('cart-backdrop')?.addEventListener('click', closeCart);
  document.getElementById('cart-close-btn')?.addEventListener('click', closeCart);
  document.getElementById('cart-drawer-body')?.addEventListener('click', (e) => {
    const dec = e.target.closest('[data-cart-dec]');
    if (dec) {
      changeCartQty(dec.dataset.cartDec, -1);
      return;
    }
    const inc = e.target.closest('[data-cart-inc]');
    if (inc) {
      changeCartQty(inc.dataset.cartInc, 1);
    }
  });
  document.getElementById('cart-checkout-btn')?.addEventListener('click', () => {
    const cart = getCart();
    if (!cart.length) return;
    localStorage.removeItem(CART_KEY);
    updateCartUI();
    closeCart();
    showToast('Заказ записан — пекарь уже готовит вашу коробку.');
  });
}

function initCommon() {
  injectCartDrawer();
  injectProductModal();
  updateCartUI();
  initOvenSchedule();
  initHeroSteam();
  initMenuCatalog();
  initCakeBuilder();

  document.addEventListener('click', (e) => {
    const cartTrigger = e.target.closest('[data-open-cart]');
    if (cartTrigger) {
      openCart();
      return;
    }

    const quickAdd = e.target.closest('[data-quick-add]');
    if (quickAdd) {
      e.stopPropagation();
      const prod = BAKERY_PRODUCTS.find(p => p.id === quickAdd.dataset.quickAdd);
      if (prod) addToCart(prod);
      return;
    }

    const openProd = e.target.closest('[data-open-product]');
    if (openProd) {
      openProductModal(openProd.dataset.openProduct, openProd);
    }
  });

  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') {
      closeProductModal();
      closeCart();
      const nav = document.querySelector('.nav-links');
      const toggle = document.querySelector('.menu-toggle');
      if (nav?.classList.contains('open')) {
        nav.classList.remove('open');
        toggle?.setAttribute('aria-expanded', 'false');
      }
      return;
    }
    if ((e.key === 'Enter' || e.key === ' ') && e.target.matches('[data-open-product]')) {
      e.preventDefault();
      openProductModal(e.target.dataset.openProduct, e.target);
    }
  });

  const header = document.querySelector('.site-header');
  if (header) {
    const onScroll = () => header.classList.toggle('scrolled', window.scrollY > 12);
    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();
  }

  const toggle = document.querySelector('.menu-toggle');
  const nav = document.querySelector('.nav-links');
  if (toggle && nav) {
    toggle.setAttribute('aria-expanded', 'false');
    toggle.addEventListener('click', () => {
      const isOpen = nav.classList.toggle('open');
      toggle.setAttribute('aria-expanded', String(isOpen));
    });
  }

  document.querySelectorAll('[data-bakery-form]').forEach(form => {
    form.addEventListener('submit', e => {
      e.preventDefault();
      form.reset();
      showToast('Заявка у нас — перезвоним в течение 15 минут.');
    });
  });
}

document.addEventListener('DOMContentLoaded', initCommon);
