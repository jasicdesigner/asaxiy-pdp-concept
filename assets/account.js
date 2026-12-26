// ============================================================================
// Asaxiy.uz — Shaxsiy kabinet va Hover Profil Menyusi moduli (10 bo‘lim)
// Ikki tilda (O‘zb / Рус), WCAG 2.2 AA va Mobil optimizatsiya bilan
// ============================================================================
(() => {
  'use strict';

  const ACCOUNT_STATE = {
    fullName: 'Jasur O‘rolov',
    firstName: 'Jasur',
    userId: 'A116998',
    passport: '—',
    birthDate: '21-09-1991',
    gender: 'Erkak',
    email: '—',
    phone: '+998 97 480 64 77',
    workAddress: '',
    addressUz: 'Asaxiy Books Kamolon; Toshkent sh., Shayxontohur tumani, 1-Oqoltin ko‘chasi, 34',
    addressRu: 'Asaxiy Books Kamolon; г. Ташкент, Шайхонтохурский район, 1-й проезд Околтин, 34',
    addresses: [
      { id: 'addr-1', label: 'Manzil 1 · Asaxiy Books Kamolon', textUz: 'Toshkent sh., Shayxontohur tumani, 1-Oqoltin ko‘chasi, 34', textRu: 'г. Ташкент, Шайхонтохурский район, 1-й проезд Околтин, 34' },
    ],
    balance: 52480,
    points: 2040,
    tier: 'BRONZA',
    tierLeftPct: 20,
    totalSpent: 2200230,
    notifyOrders: true,
    notifyPromo: false,
    plusBilling: 'yearly',
    plusCancelConfirm: false,
    calcOrders: 2,
    calcSpend: 1500000,
    ordersFilter: 'active',
    expandedOrderId: null,
    libTab: 'paper',
    libQuery: '',
    libSort: 'recent',
    libGroupByCat: true,
    libView: 'shelf',
    libHideRead: false,
    payTab: 'card',
    reviewsTab: 'mine',
    myReviews: [],
    elyurtActive: false,
    studentDocName: '',
    modal: null, // 'topup' | 'coupon' | 'edit' | 'addresses' | null
    searchTags: ['molxona', 'iphone 18 pro'],
    books: [
      { id: 'lib-1', tab: 'paper', cat: 'Psixologiya va shaxsiy rivojlanish', title: 'Jeyms Klir: Atom odatlar', pages: 300, read: 0, img: 'images/catalog/cat-book-atom-odatlar-0.webp', prodId: 'cat-book-atom-odatlar' },
      { id: 'lib-2', tab: 'paper', cat: 'Asaxiy Books kitoblari', title: 'Nikolas Sparks: Hayot qadri', pages: 240, read: 96, img: 'images/book-hayot-0.webp', pdpKey: 'book' },
      { id: 'lib-3', tab: 'paper', cat: 'Asaxiy Books kitoblari', title: 'Daron Ajemo‘g‘li: Mamlakatlar tanazzuli sabablari', pages: 544, read: 136, img: 'images/catalog/cat-book-mamlakatlar-0.webp', prodId: 'cat-book-mamlakatlar' },
      { id: 'lib-4', tab: 'paper', cat: 'Bolalar adabiyoti', title: 'Ibratli hikoyalar va imlo qoidalari', pages: 224, read: 224, img: 'images/catalog/cat-book-ibratli-imlo-0.webp', prodId: 'cat-book-ibratli-imlo' },
      { id: 'lib-5', tab: 'paper', cat: 'Asaxiy Books kitoblari', title: 'Asaxiy Books 2026 to‘plami', pages: 1288, read: 0, img: 'images/catalog/cat-bookset-2026-0.webp', prodId: 'cat-bookset-2026' },
      { id: 'lib-6', tab: 'ebook', cat: 'Biznes va fan', title: 'Harvard Business Review 3 tomlik', pages: 640, read: 160, img: 'images/catalog/cat-bookset-hbr-3-0.webp', prodId: 'cat-bookset-hbr-3' },
      { id: 'lib-7', tab: 'ebook', cat: 'Jahon adabiyoti', title: 'Nikolas Sparks: Hayot qadri (Elektron)', pages: 240, read: 192, img: 'images/book-hayot-0.webp', pdpKey: 'book' },
      { id: 'lib-8', tab: 'ebook', cat: 'Bolalar adabiyoti', title: 'Bolalar uchun 10 ta kitob to‘plami', pages: 480, read: 0, img: 'images/catalog/cat-bookset-kids-10-0.webp', prodId: 'cat-bookset-kids-10' },
    ],
    orders: [
      {
        id: 'B118402',
        status: 'active',
        statusUz: 'Yo‘lda · Kuryerda',
        statusRu: 'В пути · У курьера',
        dateUz: '21 dekabr 2026 soat 14:15',
        dateRu: '21 декабря 2026 в 14:15',
        etaUz: 'Yetib keladi 23 dekabr 2026',
        etaRu: 'Доставка 23 декабря 2026',
        itemTitle: 'Apple iPhone 18 Pro 256 GB Burgundy',
        itemImg: 'images/iphone-burgundy-0.webp',
        qty: 1,
        total: 20129000,
        pdpKey: 'iphone',
      },
      {
        id: 'B1161617',
        status: 'canceled',
        statusUz: 'Bekor qilindi',
        statusRu: 'Отменён',
        dateUz: '11 noyabr 2026 soat 17:42',
        dateRu: '11 ноября 2026 в 17:42',
        etaUz: 'Yetib keladi 14 noyabr 2026',
        etaRu: 'Доставка 14 ноября 2026',
        itemTitle: 'Jeyms Klir: Atom odatlar (Asaxiy Books)',
        itemImg: 'images/catalog/cat-book-atom-odatlar-0.webp',
        qty: 1,
        total: 69000,
        prodId: 'cat-book-atom-odatlar',
      },
      {
        id: 'B1138795',
        status: 'delivered',
        statusUz: 'Yetkazib berildi',
        statusRu: 'Доставлен',
        dateUz: '16 oktabr 2026 soat 13:04',
        dateRu: '16 октября 2026 в 13:04',
        etaUz: 'Yetib keladi 19 oktabr 2026',
        etaRu: 'Доставка 19 октября 2026',
        itemTitle: 'HONOR X9e Pro 8/256GB Reddish Brown smartfoni',
        itemImg: 'images/catalog/cat-honor-x9e-pro-0.webp',
        qty: 1,
        total: 4299000,
        prodId: 'cat-honor-x9e-pro',
      },
    ],
    payments: {
      card: [
        { id: 1, check: 'B745508', date: '19-06-2025 · 21:35:55', card: '986008******2065', amount: 166500, ok: true },
        { id: 2, check: 'B745508', date: '19-06-2025 · 21:29:48', card: '—', amount: 174000, ok: false },
        { id: 3, check: 'A116998', date: '30-09-2023 · 18:04:40', card: '—', amount: 1000, ok: false },
      ],
      account: [
        { id: 1, check: 'BAL-4092', date: '12-11-2026 · 11:20:10', card: 'Shaxsiy balans', amount: 52480, ok: true },
      ],
      systems: [
        { id: 1, check: 'PAYME-991', date: '16-10-2026 · 13:05:12', card: 'Payme', amount: 4299000, ok: true },
      ],
      cashback: [
        { id: 1, check: 'CB-8812', date: '19-10-2026 · 15:10:00', card: 'Asaxiy Plus 2%', amount: 85980, ok: true },
      ],
      books: [
        { id: 1, check: 'AB-2204', date: '03-10-2026 · 19:42:08', card: 'Asaxiy Books', amount: 69000, ok: true },
      ],
    },
    installments: [
      { id: 1, act: 'M16420', date: '09.12.2022', total: 644670, saldo: 0, left: 0, done: true },
      { id: 2, act: 'M16420', date: '24.10.2022', total: 1555560, saldo: 0, left: 0, done: true },
    ],
    chatTab: 'support', // 'support' | 'notifications'
    chatOperatorMode: false,
    chatTyping: false,
    chatAttachOpen: false,
    chatContactPop: null, // 'phone' | 'telegram' | null
    chatDraftOrderId: null,
    chat: [
      { type: 'date', textUz: '11.11.2026', textRu: '11.11.2026' },
      {
        type: 'me',
        time: '17:43',
        read: true,
        orderId: 'B1161617',
        textUz: 'B1161617 buyurtmasini bekor qildim. Sabab: noto‘g‘ri mahsulot tanladim.',
        textRu: 'Отменил заказ B1161617. Причина: выбрал другой товар.',
      },
      {
        type: 'bot',
        sender: 'operator',
        nameUz: 'Operator · Madina',
        nameRu: 'Оператор · Мадина',
        time: '17:45',
        textUz: 'Assalomu alaykum, Jasur! B1161617 buyurtmasi muvaffaqiyatli bekor qilindi. Boshqa mahsulot tanlashda yordam kerak bo‘lsa, bemalol yozing.',
        textRu: 'Здравствуйте, Jasur! Заказ B1161617 успешно отменён. Если нужна помощь с подбором другого товара — напишите, поможем.',
      },
      { type: 'date', textUz: 'Bugun', textRu: 'Сегодня' },
      {
        type: 'bot',
        sender: 'ai',
        nameUz: 'Asaxiy Yordam',
        nameRu: 'Поддержка Asaxiy',
        time: '09:00',
        orderId: 'B118402',
        textUz: 'Assalomu alaykum! Buyurtma holati, to‘lov yoki olib ketish punktlari bo‘yicha darhol yordam beraman — istalgan vaqtda jonli operatorni ham ulayman.',
        textRu: 'Здравствуйте! Помогу со статусом заказа, оплатой и пунктами выдачи — в любой момент подключу живого оператора.',
      },
    ],
    notifications: [
      {
        id: 'notif-1',
        kind: 'order',
        unread: true,
        dateUz: '21.12.2026 · 14:20',
        dateRu: '21.12.2026 · 14:20',
        titleUz: 'Buyurtmangiz kuryerga topshirildi',
        titleRu: 'Заказ передан курьеру',
        bodyUz: 'ID: B118402 · Apple iPhone 18 Pro 256 GB Burgundy — yetib kelishi: 23-dekabr.',
        bodyRu: 'ID: B118402 · Apple iPhone 18 Pro 256 GB Burgundy — доставка 23 декабря.',
        actionUz: 'Buyurtmani kuzatish',
        actionRu: 'Отследить заказ',
        actionFn: "openAccountOrdersFilter('active')",
      },
      {
        id: 'notif-2',
        kind: 'receipt',
        unread: true,
        dateUz: '16.10.2026 · 15:51',
        dateRu: '16.10.2026 · 15:51',
        titleUz: 'Fiskal chek tasdiqlandi (soliq.uz)',
        titleRu: 'Фискальный чек зарегистрирован (soliq.uz)',
        bodyUz: 'B1138795 raqamli buyurtmangiz cheki soliq.uz tizimida ro‘yxatdan o‘tkazildi.',
        bodyRu: 'Фискальный чек по заказу B1138795 зарегистрирован в системе soliq.uz.',
        actionUz: 'Chekni ko‘rish',
        actionRu: 'Открыть чек',
        actionFn: "openFiscalReceiptModal('B1138795')",
      },
      {
        id: 'notif-3',
        kind: 'pickup',
        unread: false,
        dateUz: '16.10.2026 · 14:47',
        dateRu: '16.10.2026 · 14:47',
        titleUz: 'Buyurtmangiz punktda kutmoqda',
        titleRu: 'Заказ в пункте выдачи',
        bodyUz: 'ID: B1138795 · Asaxiy Books Kamolon · Ish vaqti: 09:00–22:00 · +998 71 200 01 05.',
        bodyRu: 'ID: B1138795 · Asaxiy Books Kamolon · Время работы: 09:00–22:00 · +998 71 200 01 05.',
        actionUz: 'Buyurtmani ochish',
        actionRu: 'Открыть заказ',
        actionFn: "openAccountOrdersFilter('delivered')",
      },
      {
        id: 'notif-4',
        kind: 'gift',
        unread: false,
        dateUz: '21.09.2026 · 09:30',
        dateRu: '21.09.2026 · 09:30',
        titleUz: 'Tug‘ilgan kuningiz bilan!',
        titleRu: 'С днём рождения!',
        bodyUz: 'Sizga sog‘lik, baxt, omad va barcha ishlaringizda muvaffaqiyatlar tilaymiz!',
        bodyRu: 'Желаем здоровья, счастья, удачи и успехов во всех начинаниях!',
        actionUz: 'Asaxiy Plus imtiyozlari',
        actionRu: 'Преимущества Asaxiy Plus',
        actionFn: "setAccountTab('plus')",
      },
    ],
  };

  window.ACCOUNT_STATE = ACCOUNT_STATE;

  function esc(str) {
    return String(str ?? '').replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
  }

  function closeHoverMenuFocus() {
    if (document.activeElement instanceof HTMLElement) document.activeElement.blur();
  }

  // --------------------------------------------------------------------------
  // 1. HEADER HOVER PROFIL MENYUSI (Screenshot 1 asosida + Borderless Tonal)
  // --------------------------------------------------------------------------
  window.renderProfileHoverMenu = function renderProfileHoverMenu() {
    const isInvestor = state.userMode === 'investor';
    if (!state.isLoggedIn) {
      return `
        <div onclick="event.stopPropagation()" class="hdr-profile-hover-menu hdr-login-pop bg-white rounded-2xl border border-[#E4E8EF] shadow-2xl p-4">
          <div class="text-sm font-bold text-[#0F172A]">${pl('Akkauntga kirish', 'Войти в аккаунт')}</div>
          <p class="text-[11.5px] text-[#64748B] mt-1 leading-relaxed">${pl('Buyurtmalar va bonuslarni boshqarish uchun kiring', 'Войдите, чтобы управлять заказами и бонусами')}</p>
          <form onsubmit="event.preventDefault(); loginAccount();" class="mt-3 space-y-2.5">
            <input type="tel" value="${esc(ACCOUNT_STATE.phone)}" aria-label="${pl('Telefon raqami', 'Номер телефона')}" class="w-full h-10 px-3 rounded-xl border border-[#E4E8EF] focus:border-[#006BFF] focus:outline-none text-xs font-medium text-[#0F172A]" />
            <button type="submit" class="w-full h-10 rounded-xl bg-[#006BFF] hover:bg-[#0052CC] text-white text-xs font-bold transition-colors">${pl('Kirish', 'Войти')}</button>
          </form>
        </div>`;
    }

    const items = [
      { icon: 'user', label: pl('Shaxsiy ma’lumotlar', 'Личные данные'), fn: "openAccountPage('profile')" },
      { icon: 'package', label: pl('Mening buyurtmalarim', 'Мои заказы'), fn: "openAccountPage('orders')" },
      { icon: 'truck', label: pl('Buyurtma holati', 'Статус заказа'), fn: 'openOrderStatusModal()' },
      { icon: 'wallet', label: pl('Buyurtmani to‘lash', 'Оплатить заказ'), fn: 'openOrderPayModal()' },
      { icon: 'creditCard', label: pl('Muddatli to‘lovlar', 'Рассрочка'), fn: "openAccountPage('installments')" },
      { icon: 'library', label: pl('Kutubxonam', 'Моя библиотека'), fn: "openAccountPage('library')" },
    ];

    return `
      <div onclick="event.stopPropagation()" class="hdr-profile-hover-menu hdr-profile-menu-card">
        <button type="button" onclick="openAccountPage('profile')" class="hdr-pm-head ${isInvestor ? 'is-investor' : ''}">
          <span class="min-w-0">
            <span class="text-[13.5px] font-extrabold text-[#0F172A] flex items-center gap-1.5">
              <span class="truncate">${esc(ACCOUNT_STATE.fullName)}</span>
              ${isInvestor ? HAVASKOR_MEDALLION(15) : ''}
            </span>
            <span class="block text-[11.5px] font-medium text-[#64748B] mt-0.5">ID: ${esc(ACCOUNT_STATE.userId)}</span>
          </span>
          ${ico('chevronRight', 'w-4 h-4 text-[#64748B] shrink-0')}
        </button>

        <div class="hdr-pm-fin">
          <button type="button" onclick="openAccountModal('topup')" class="hdr-pm-fin-card">
            <span class="hdr-pm-fin-lbl">${pl('Balans', 'Баланс')}</span>
            <span class="hdr-pm-fin-val">${formatPrice(ACCOUNT_STATE.balance)}</span>
          </button>
          <button type="button" onclick="openAccountPage('balance')" class="hdr-pm-fin-card">
            <span class="hdr-pm-fin-lbl">${pl('Ball', 'Баллы')}</span>
            <span class="hdr-pm-fin-val">${formatNum(ACCOUNT_STATE.points)}</span>
          </button>
        </div>

        <div class="space-y-0.5">
          ${items.map(it => `
            <button type="button" onclick="${it.fn}" class="hdr-pm-item">
              <span class="hdr-pm-item-left">${ico(it.icon, 'w-[18px] h-[18px]')}<span class="truncate">${it.label}</span></span>
            </button>
          `).join('')}
        </div>

        <div class="hdr-pm-div"></div>

        <div class="space-y-0.5">
          <button type="button" onclick="openAccountModal('topup')" class="hdr-pm-item">
            <span class="hdr-pm-item-left">${ico('plusCircle', 'w-[18px] h-[18px]')}<span>${pl('Hisobni to‘ldirish', 'Пополнить баланс')}</span></span>
          </button>
          <button type="button" onclick="openAccountModal('coupon')" class="hdr-pm-item">
            <span class="hdr-pm-item-left">${ico('ticket', 'w-[18px] h-[18px]')}<span>${pl('Kuponni faollashtirish', 'Активировать купон')}</span></span>
          </button>
        </div>

        <div class="hdr-pm-div"></div>

        <button type="button" onclick="logoutAccount()" class="acct-logout-btn">
          ${ico('logOut', 'w-[18px] h-[18px]')}
          <span>${pl('Chiqish', 'Выйти')}</span>
        </button>
      </div>`;
  };

  // --------------------------------------------------------------------------
  // 2. INTERAKTIV HARAKATLAR
  // --------------------------------------------------------------------------
  window.openAccountOrdersFilter = function openAccountOrdersFilter(filter) {
    ACCOUNT_STATE.ordersFilter = filter;
    openAccountPage('orders');
  };

  window.openAccountModal = function openAccountModal(kind) {
    closeHoverMenuFocus();
    ACCOUNT_STATE.modal = kind;
    if (state.page !== 'account') {
      state.accountTab = (kind === 'topup' || kind === 'coupon') ? 'balance' : 'profile';
      state.page = 'account';
    }
    state.profileMenuOpen = false;
    renderApp();
  };

  window.acctTogglePref = function acctTogglePref(key) {
    ACCOUNT_STATE[key] = !ACCOUNT_STATE[key];
    renderApp();
    showToast(pl('Sozlamalar saqlandi', 'Настройки сохранены'));
  };

  window.closeAccountModal = function closeAccountModal() {
    ACCOUNT_STATE.modal = null;
    renderApp();
  };

  window.acctPickTopupSum = function acctPickTopupSum(sum) {
    const inp = document.getElementById('acct-topup-input');
    if (inp) inp.value = String(sum);
    document.querySelectorAll('.acct-sum-chip[data-sum]').forEach(btn => {
      const on = Number(btn.dataset.sum) === Number(sum);
      btn.classList.toggle('is-active', on);
      btn.setAttribute('aria-pressed', String(on));
    });
    const cta = document.getElementById('acct-topup-cta-sum');
    if (cta) cta.textContent = formatPrice(sum);
  };

  window.acctTopupSubmit = function acctTopupSubmit(amount) {
    const val = Number(amount || document.getElementById('acct-topup-input')?.value || 0);
    if (!val || val < 1000) return showToast(pl('Kamida 1 000 so‘m kiriting', 'Введите минимум 1 000 сум'));
    ACCOUNT_STATE.balance += val;
    ACCOUNT_STATE.payments.account.unshift({
      id: ACCOUNT_STATE.payments.account.length + 1,
      check: 'TOP-' + String(Math.floor(1000 + Math.random() * 9000)),
      date: pl('Bugun · Hozir', 'Сегодня · Сейчас'),
      card: pl('Shaxsiy balans', 'Личный баланс'),
      amount: val,
      ok: true,
    });
    ACCOUNT_STATE.modal = null;
    renderApp();
    showToast(pl(`Balans ${formatPrice(val)} ga to‘ldirildi`, `Баланс пополнен на ${formatPrice(val)}`));
  };

  window.acctCouponSubmit = function acctCouponSubmit(e) {
    e.preventDefault();
    const code = (document.getElementById('acct-coupon-input')?.value || '').trim().toUpperCase();
    if (!code) return showToast(pl('Kupon kodini kiriting', 'Введите код купона'));
    ACCOUNT_STATE.points += 5000;
    ACCOUNT_STATE.modal = null;
    renderApp();
    showToast(pl(`Kupon «${code}» faollashtirildi: +5 000 ball`, `Купон «${code}» активирован: +5 000 баллов`));
  };

  window.acctEditSubmit = function acctEditSubmit(e) {
    e.preventDefault();
    const full = document.getElementById('acct-edit-name')?.value?.trim();
    const phone = document.getElementById('acct-edit-phone')?.value?.trim();
    const email = document.getElementById('acct-edit-email')?.value?.trim();
    const birth = document.getElementById('acct-edit-birth')?.value?.trim();
    const pass = document.getElementById('acct-edit-pass')?.value?.trim();
    const gender = document.getElementById('acct-edit-gender')?.value?.trim();
    const addr = document.getElementById('acct-edit-addr')?.value?.trim();
    const work = document.getElementById('acct-edit-work')?.value?.trim();
    if (full) {
      ACCOUNT_STATE.fullName = full;
      ACCOUNT_STATE.firstName = full.split(/\s+/)[0] || full;
      state.userName = ACCOUNT_STATE.firstName;
    }
    if (phone) { ACCOUNT_STATE.phone = phone; state.restockPhone = phone; }
    if (email !== undefined) ACCOUNT_STATE.email = email || '—';
    if (birth) ACCOUNT_STATE.birthDate = birth;
    if (pass !== undefined) ACCOUNT_STATE.passport = pass || '—';
    if (gender) ACCOUNT_STATE.gender = gender;
    if (addr) {
      ACCOUNT_STATE.addressUz = addr;
      ACCOUNT_STATE.addressRu = addr;
      if (ACCOUNT_STATE.addresses[0]) {
        ACCOUNT_STATE.addresses[0].textUz = addr;
        ACCOUNT_STATE.addresses[0].textRu = addr;
      }
    }
    if (work !== undefined) ACCOUNT_STATE.workAddress = work;
    ACCOUNT_STATE.modal = null;
    renderApp();
    showToast(pl('Profil ma’lumotlari saqlandi', 'Данные профиля сохранены'));
  };

  window.acctAddAddress = function acctAddAddress(e) {
    e.preventDefault();
    const lbl = document.getElementById('acct-new-addr-lbl')?.value?.trim() || `Manzil ${ACCOUNT_STATE.addresses.length + 1}`;
    const txt = document.getElementById('acct-new-addr-txt')?.value?.trim();
    if (!txt || txt.length < 4) return showToast(pl('Manzilni to‘liq kiriting', 'Введите полный адрес'));
    ACCOUNT_STATE.addresses.push({ id: 'addr-' + Date.now(), label: lbl, textUz: txt, textRu: txt });
    renderApp();
    showToast(pl('Yangi manzil qo‘shildi', 'Новый адрес добавлен'));
  };

  window.acctRemoveAddress = function acctRemoveAddress(id) {
    if (ACCOUNT_STATE.addresses.length <= 1) return showToast(pl('Kamida bitta manzil saqlanishi kerak', 'Должен остаться минимум один адрес'));
    ACCOUNT_STATE.addresses = ACCOUNT_STATE.addresses.filter(a => a.id !== id);
    renderApp();
  };

  window.acctAddCustomBook = function acctAddCustomBook() {
    const title = pl('O‘tkir Hoshimov: Dunyoning ishlari', 'Уткир Хашимов: Дела земные');
    if (ACCOUNT_STATE.books.some(b => b.tab === 'custom')) return showToast(pl('Kitob javoningizda mavjud', 'Книга уже на вашей полке'));
    ACCOUNT_STATE.books.unshift({
      id: 'lib-custom-' + Date.now(),
      tab: 'custom',
      cat: 'O‘zbek adabiyoti',
      title,
      pages: 280,
      read: 40,
      img: 'images/book-hayot-0.webp',
      pdpKey: 'book',
    });
    ACCOUNT_STATE.libTab = 'custom';
    renderApp();
    showToast(pl('Kitob «O‘zim qo‘shganlar» javoniga qo‘shildi', 'Книга добавлена на полку «Добавленные вручную»'));
  };

  window.acctSetPlusBilling = function acctSetPlusBilling(mode) {
    ACCOUNT_STATE.plusBilling = mode;
    if (typeof membership !== 'undefined') membership.plan = mode === 'yearly' ? 1 : 0;
    renderApp();
  };

  window.acctSetCalc = function acctSetCalc(patch) {
    Object.assign(ACCOUNT_STATE, patch);
    renderApp();
  };

  window.acctSubmitElYurt = function acctSubmitElYurt(e) {
    e.preventDefault();
    const pass = (document.getElementById('acct-ey-passport')?.value || '').trim().toUpperCase();
    if (pass.length < 7) {
      showToast(pl('Pasport seriyasini kiriting (masalan: AD1234567)', 'Введите серию паспорта (например: AD1234567)'));
      return;
    }
    ACCOUNT_STATE.passport = pass;
    ACCOUNT_STATE.elyurtActive = true;
    renderApp();
    showToast(pl('“El-yurt ishonchi” arizasi tasdiqlandi!', 'Статус «Эл-юрт ишончи» активирован!'));
  };

  window.acctSetOrdersFilter = function acctSetOrdersFilter(f) {
    ACCOUNT_STATE.ordersFilter = f;
    renderApp();
  };

  window.acctToggleOrder = function acctToggleOrder(id) {
    ACCOUNT_STATE.expandedOrderId = ACCOUNT_STATE.expandedOrderId === id ? null : id;
    renderApp();
  };

  window.acctSetLib = function acctSetLib(patch) {
    Object.assign(ACCOUNT_STATE, patch);
    renderApp();
  };

  window.acctBumpBookProgress = function acctBumpBookProgress(bookId) {
    const b = ACCOUNT_STATE.books.find(x => x.id === bookId);
    if (!b) return;
    const step = Math.max(20, Math.round(b.pages * 0.25));
    b.read = b.read >= b.pages ? 0 : Math.min(b.pages, b.read + step);
    renderApp();
    showToast(pl(`O‘qish jarayoni yangilandi: ${Math.round((b.read / b.pages) * 100)}%`, `Прогресс чтения обновлён: ${Math.round((b.read / b.pages) * 100)}%`));
  };

  window.acctRemoveSearchTag = function acctRemoveSearchTag(tag) {
    ACCOUNT_STATE.searchTags = ACCOUNT_STATE.searchTags.filter(t => t !== tag);
    renderApp();
  };

  window.acctClearSearchTags = function acctClearSearchTags() {
    ACCOUNT_STATE.searchTags = [];
    renderApp();
    showToast(pl('Qidiruv tarixi tozalandi', 'История поиска очищена'));
  };

  window.acctSetPayTab = function acctSetPayTab(t) {
    ACCOUNT_STATE.payTab = t;
    renderApp();
  };

  window.acctSetReviewsTab = function acctSetReviewsTab(t) {
    ACCOUNT_STATE.reviewsTab = t;
    renderApp();
  };

  window.acctSubmitQuickReview = function acctSubmitQuickReview(title, stars) {
    ACCOUNT_STATE.myReviews.unshift({
      title,
      stars,
      date: pl('Bugun', 'Сегодня'),
      text: pl('Sifatli mahsulot va tezkor yetkazib berish uchun rahmat!', 'Спасибо за качественный товар и быструю доставку!'),
    });
    ACCOUNT_STATE.reviewsTab = 'mine';
    renderApp();
    showToast(pl('Sharhingiz qo‘shildi!', 'Ваш отзыв опубликован!'));
  };

  let chatReplyTimer = null;

  function chatNowHHMM() {
    const now = new Date();
    return String(now.getHours()).padStart(2, '0') + ':' + String(now.getMinutes()).padStart(2, '0');
  }

  window.acctSyncChatScroll = function acctSyncChatScroll() {
    requestAnimationFrame(() => {
      const box = document.getElementById('acct-chat-scroll');
      if (box && ACCOUNT_STATE.chatTab === 'support') {
        box.scrollTop = box.scrollHeight;
      }
    });
  };

  window.acctSetChatTab = function acctSetChatTab(tab) {
    ACCOUNT_STATE.chatTab = tab === 'notifications' ? 'notifications' : 'support';
    ACCOUNT_STATE.chatAttachOpen = false;
    ACCOUNT_STATE.chatContactPop = null;
    renderApp();
    if (ACCOUNT_STATE.chatTab === 'support') acctSyncChatScroll();
  };

  window.acctMarkAllNotifsRead = function acctMarkAllNotifsRead() {
    ACCOUNT_STATE.notifications.forEach(n => { n.unread = false; });
    renderApp();
    showToast(pl('Barcha xabarnomalar o‘qildi', 'Все уведомления прочитаны'));
  };

  window.acctToggleChatAttach = function acctToggleChatAttach() {
    ACCOUNT_STATE.chatAttachOpen = !ACCOUNT_STATE.chatAttachOpen;
    ACCOUNT_STATE.chatContactPop = null;
    renderApp();
  };

  window.acctToggleChatContact = function acctToggleChatContact(kind) {
    ACCOUNT_STATE.chatContactPop = ACCOUNT_STATE.chatContactPop === kind ? null : kind;
    ACCOUNT_STATE.chatAttachOpen = false;
    renderApp();
  };

  window.acctCopyChatContact = function acctCopyChatContact(val, msgUz, msgRu) {
    try { navigator.clipboard?.writeText(val); } catch (e) {}
    ACCOUNT_STATE.chatContactPop = null;
    renderApp();
    showToast(pl(msgUz, msgRu));
  };

  window.acctOpenChatForOrder = function acctOpenChatForOrder(orderId) {
    ACCOUNT_STATE.chatTab = 'support';
    ACCOUNT_STATE.chatDraftOrderId = orderId || null;
    ACCOUNT_STATE.chatAttachOpen = false;
    ACCOUNT_STATE.chatContactPop = null;
    setAccountTab('chat');
    setTimeout(() => {
      document.getElementById('acct-chat-input')?.focus();
    }, 60);
  };

  window.acctClearDraftOrder = function acctClearDraftOrder() {
    ACCOUNT_STATE.chatDraftOrderId = null;
    renderApp();
  };

  window.acctSendOrderCard = function acctSendOrderCard(orderId) {
    const ord = ACCOUNT_STATE.orders.find(o => o.id === orderId);
    if (!ord) return;
    ACCOUNT_STATE.chatAttachOpen = false;
    ACCOUNT_STATE.chatDraftOrderId = null;
    const hhmm = chatNowHHMM();
    ACCOUNT_STATE.chat.push({
      type: 'me',
      time: hhmm,
      read: true,
      orderId: ord.id,
      textUz: `${ord.id} buyurtmam bo‘yicha yordam kerak`,
      textRu: `Нужна помощь по заказу ${ord.id}`,
    });
    scheduleSmartChatReply(`order:${ord.id}`, ord.id);
  };

  window.acctTriggerChatFile = function acctTriggerChatFile() {
    document.getElementById('acct-chat-file')?.click();
  };

  window.acctHandleChatFile = function acctHandleChatFile(input) {
    const file = input?.files?.[0];
    if (!file) return;
    let url = 'images/iphone-burgundy-0.webp';
    try { url = URL.createObjectURL(file); } catch (e) {}
    ACCOUNT_STATE.chatAttachOpen = false;
    ACCOUNT_STATE.chat.push({
      type: 'me',
      time: chatNowHHMM(),
      read: true,
      photo: { src: url, name: file.name },
      textUz: 'Rasm biriktirdim',
      textRu: 'Прикрепил изображение',
    });
    scheduleSmartChatReply('photo', null);
  };

  window.acctSendDemoPhoto = function acctSendDemoPhoto() {
    ACCOUNT_STATE.chatAttachOpen = false;
    ACCOUNT_STATE.chat.push({
      type: 'me',
      time: chatNowHHMM(),
      read: true,
      photo: { src: 'images/iphone-burgundy-0.webp', name: 'chek-B118402.jpg' },
      textUz: 'To‘lov cheki va mahsulot rasmini yubordim',
      textRu: 'Отправил чек об оплате и фото товара',
    });
    scheduleSmartChatReply('photo', null);
  };

  window.acctConnectOperator = function acctConnectOperator() {
    ACCOUNT_STATE.chatAttachOpen = false;
    ACCOUNT_STATE.chatContactPop = null;
    if (ACCOUNT_STATE.chatOperatorMode) {
      showToast(pl('Operator · Madina allaqachon chatda', 'Оператор Мадина уже в чате'));
      renderApp();
      return;
    }
    ACCOUNT_STATE.chatOperatorMode = true;
    ACCOUNT_STATE.chat.push({
      type: 'sys',
      textUz: 'Operator · Madina suhbatga qo‘shildi',
      textRu: 'Оператор · Мадина подключилась к чату',
    });
    ACCOUNT_STATE.chat.push({
      type: 'bot',
      sender: 'operator',
      nameUz: 'Operator · Madina',
      nameRu: 'Оператор · Мадина',
      time: chatNowHHMM(),
      textUz: 'Assalomu alaykum, Jasur! Men jonli operatorman. Savolingizni yozing yoki buyurtma raqamini tanlang — darhol hal qilamiz.',
      textRu: 'Здравствуйте, Jasur! Я живой оператор. Опишите вопрос или выберите заказ — сразу помогу разобраться.',
    });
    renderApp();
    acctSyncChatScroll();
  };

  function buildSmartReply(rawText, attachedOrderId) {
    const q = String(rawText || '').toLowerCase();
    const hhmm = chatNowHHMM();

    if (q === 'photo') {
      return {
        type: 'bot',
        sender: ACCOUNT_STATE.chatOperatorMode ? 'operator' : 'ai',
        nameUz: ACCOUNT_STATE.chatOperatorMode ? 'Operator · Madina' : 'Asaxiy Yordam',
        nameRu: ACCOUNT_STATE.chatOperatorMode ? 'Оператор · Мадина' : 'Поддержка Asaxiy',
        time: hhmm,
        textUz: 'Rasm muvaffaqiyatli qabul qilindi. Mutaxassis uni tekshirib, 2 daqiqa ichida aniq javob beradi.',
        textRu: 'Изображение получено. Специалист проверит его и ответит в течение 2 минут.',
        cta: !ACCOUNT_STATE.chatOperatorMode ? { labelUz: 'Operatorni ulash', labelRu: 'Позвать оператора', fn: 'acctConnectOperator()', tone: 'teal' } : null,
      };
    }

    if (/operator|odam|jonli|оператор|менеджер/.test(q)) {
      ACCOUNT_STATE.chatOperatorMode = true;
      return [
        { type: 'sys', textUz: 'Operator · Madina suhbatga qo‘shildi', textRu: 'Оператор · Мадина подключилась к чату' },
        {
          type: 'bot',
          sender: 'operator',
          nameUz: 'Operator · Madina',
          nameRu: 'Оператор · Мадина',
          time: hhmm,
          textUz: 'Assalomu alaykum, Jasur! Men sizga bevosita yordam beraman. Qaysi buyurtma yoki masala bo‘yicha tekshirib beray?',
          textRu: 'Здравствуйте, Jasur! Я на связи. Подскажите, по какому заказу или вопросу вам помочь?',
        },
      ];
    }

    if (/filial|manzil|punkt|olib ket|адрес|пункт|филиал/.test(q)) {
      return {
        type: 'bot',
        sender: ACCOUNT_STATE.chatOperatorMode ? 'operator' : 'ai',
        nameUz: ACCOUNT_STATE.chatOperatorMode ? 'Operator · Madina' : 'Asaxiy Yordam',
        nameRu: ACCOUNT_STATE.chatOperatorMode ? 'Оператор · Мадина' : 'Поддержка Asaxiy',
        time: hhmm,
        textUz: 'Toshkentdagi eng yaqin punkt: Asaxiy Books Kamolon (1-Oqoltin ko‘chasi, 34 · 09:00–22:00). Barcha olib ketish punktlarini xaritada ko‘rishingiz mumkin:',
        textRu: 'Ближайший пункт в Ташкенте: Asaxiy Books Kamolon (1-й проезд Околтин, 34 · 09:00–22:00). Все пункты выдачи доступны на карте:',
        cta: { labelUz: 'Olib ketish punktlarini ko‘rish', labelRu: 'Смотреть пункты выдачи', fn: 'openPickupPointsModal()', tone: 'blue' },
      };
    }

    if (/to‘lov|tolov|pul|karta|ortiqcha|оплат|списан|возврат|чек/.test(q)) {
      return {
        type: 'bot',
        sender: ACCOUNT_STATE.chatOperatorMode ? 'operator' : 'ai',
        nameUz: ACCOUNT_STATE.chatOperatorMode ? 'Operator · Madina' : 'Asaxiy Yordam',
        nameRu: ACCOUNT_STATE.chatOperatorMode ? 'Оператор · Мадина' : 'Поддержка Asaxiy',
        time: hhmm,
        textUz: 'Agar karta bo‘yicha ikki marta yechilish yoki xatolik bo‘lsa, bank 1–3 ish kunida avtomatik qaytaradi. Chekni tekshirish yoki operatordan yordam olish uchun quyidagini tanlang:',
        textRu: 'Если произошло двойное списание или ошибка оплаты, банк возвращает сумму за 1–3 рабочих дня. Проверьте историю платежей или подключите оператора:',
        cta: { labelUz: 'To‘lovlar tarixi', labelRu: 'История платежей', fn: "setAccountTab('payments')", tone: 'blue' },
        cta2: !ACCOUNT_STATE.chatOperatorMode ? { labelUz: 'Operatorni ulash', labelRu: 'Позвать оператора', fn: 'acctConnectOperator()', tone: 'teal' } : null,
      };
    }

    const foundOrder = attachedOrderId
      ? ACCOUNT_STATE.orders.find(o => o.id === attachedOrderId)
      : ACCOUNT_STATE.orders.find(o => q.includes(o.id.toLowerCase())) || (/buyurtma|qayerda|kuryer|заказ|где|доставк|order:/.test(q) ? ACCOUNT_STATE.orders[0] : null);

    if (foundOrder) {
      const msgUz = foundOrder.status === 'active'
        ? `${foundOrder.id} buyurtmangiz hozir kuryerda yo‘lda. Taxminiy yetib kelish vaqti: 23-dekabr 2026.`
        : foundOrder.status === 'delivered'
          ? `${foundOrder.id} buyurtmangiz topshirilgan va fiskal cheki soliq.uz tizimida mavjud.`
          : `${foundOrder.id} buyurtmangiz bekor qilingan. Istasangiz 1 bosishda qayta rasmiylashtirishingiz mumkin.`;
      const msgRu = foundOrder.status === 'active'
        ? `Заказ ${foundOrder.id} сейчас у курьера в пути. Ожидаемая доставка: 23 декабря 2026.`
        : foundOrder.status === 'delivered'
          ? `Заказ ${foundOrder.id} доставлен, а фискальный чек доступен в системе soliq.uz.`
          : `Заказ ${foundOrder.id} отменён. При желании вы можете повторить его в один клик.`;
      return {
        type: 'bot',
        sender: ACCOUNT_STATE.chatOperatorMode ? 'operator' : 'ai',
        nameUz: ACCOUNT_STATE.chatOperatorMode ? 'Operator · Madina' : 'Asaxiy Yordam',
        nameRu: ACCOUNT_STATE.chatOperatorMode ? 'Оператор · Мадина' : 'Поддержка Asaxiy',
        time: hhmm,
        orderId: foundOrder.id,
        textUz: msgUz,
        textRu: msgRu,
      };
    }

    return {
      type: 'bot',
      sender: ACCOUNT_STATE.chatOperatorMode ? 'operator' : 'ai',
      nameUz: ACCOUNT_STATE.chatOperatorMode ? 'Operator · Madina' : 'Asaxiy Yordam',
      nameRu: ACCOUNT_STATE.chatOperatorMode ? 'Оператор · Мадина' : 'Поддержка Asaxiy',
      time: hhmm,
      textUz: ACCOUNT_STATE.chatOperatorMode
        ? 'Murojaatingizni ko‘rib chiqyapman — 1–2 daqiqa ichida batafsil javob yozaman.'
        : 'Savolingiz qabul qilindi! Aniqroq yordam uchun buyurtmangizni (+) orqali biriktirishingiz yoki jonli operatorni ulashingiz mumkin.',
      textRu: ACCOUNT_STATE.chatOperatorMode
        ? 'Уже проверяю ваш вопрос — отвечу с подробностями в течение 1–2 минут.'
        : 'Вопрос принят! Для быстрого решения прикрепите заказ через (+) или подключите живого оператора.',
      cta: !ACCOUNT_STATE.chatOperatorMode ? { labelUz: 'Operatorni ulash', labelRu: 'Позвать оператора', fn: 'acctConnectOperator()', tone: 'teal' } : null,
    };
  }

  function scheduleSmartChatReply(rawText, attachedOrderId) {
    if (chatReplyTimer) clearTimeout(chatReplyTimer);
    const reduced = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (reduced) {
      const rep = buildSmartReply(rawText, attachedOrderId);
      if (Array.isArray(rep)) ACCOUNT_STATE.chat.push(...rep);
      else ACCOUNT_STATE.chat.push(rep);
      ACCOUNT_STATE.chatTyping = false;
      renderApp();
      acctSyncChatScroll();
      return;
    }
    ACCOUNT_STATE.chatTyping = true;
    renderApp();
    acctSyncChatScroll();
    chatReplyTimer = setTimeout(() => {
      ACCOUNT_STATE.chatTyping = false;
      const rep = buildSmartReply(rawText, attachedOrderId);
      if (Array.isArray(rep)) ACCOUNT_STATE.chat.push(...rep);
      else ACCOUNT_STATE.chat.push(rep);
      renderApp();
      acctSyncChatScroll();
    }, 480);
  }

  window.acctSendChat = function acctSendChat(presetText) {
    const inp = document.getElementById('acct-chat-input');
    const text = (presetText || inp?.value || '').trim();
    const attachedId = ACCOUNT_STATE.chatDraftOrderId;
    if (!text && !attachedId) return;
    ACCOUNT_STATE.chatAttachOpen = false;
    ACCOUNT_STATE.chatContactPop = null;
    ACCOUNT_STATE.chatDraftOrderId = null;
    const msgText = text || pl(`${attachedId} buyurtmasi bo‘yicha savolim bor`, `Вопрос по заказу ${attachedId}`);
    ACCOUNT_STATE.chat.push({
      type: 'me',
      time: chatNowHHMM(),
      read: true,
      orderId: attachedId || null,
      textUz: msgText,
      textRu: msgText,
    });
    scheduleSmartChatReply(msgText, attachedId);
  };

  // --------------------------------------------------------------------------
  // 3. SHAXSIY KABINET BO‘LIMLARI (BALANS VA BONUSLAR ≠ SHAXSIY MA’LUMOTLAR)
  // --------------------------------------------------------------------------
  function renderBalanceTab() {
    const isMobile = isCompactMobile();
    const isInvestor = state.userMode === 'investor';
    const cashbackVal = isInvestor ? formatPrice(85980) : hasPlus() ? formatPrice(48500) : pl('0.00 so‘m', '0.00 сум');
    const tierName = isInvestor ? pl('INVESTOR · HAVASKOR', 'ИНВЕСТОР · ЛЮБИТЕЛЬ') : ACCOUNT_STATE.tier;
    const recentOps = [
      ...ACCOUNT_STATE.payments.account.map(r => ({ ...r, kindUz: 'Balans', kindRu: 'Баланс', sign: '+' })),
      ...ACCOUNT_STATE.payments.cashback.map(r => ({ ...r, kindUz: 'Keshbek', kindRu: 'Кешбэк', sign: '+' })),
    ].slice(0, 4);

    return `
      <div class="space-y-4">
        ${!isMobile ? `
          <div class="acct-head">
            <div>
              <h1 class="acct-h1">${pl('Balans va bonuslar', 'Баланс и бонусы')}</h1>
              <p class="acct-sub">${pl('Shaxsiy hisobingiz, bonus ballari va sodiqlik darajasi', 'Личный счёт, бонусные баллы и уровень лояльности')}</p>
            </div>
            <div class="flex items-center gap-2.5 flex-wrap">
              <button type="button" onclick="openAccountModal('coupon')" class="h-11 px-4 rounded-xl tn-blue tn-blue-hover text-[#005BD9] text-sm font-bold inline-flex items-center gap-2 transition-colors">
                ${ico('gift', 'w-4 h-4')}
                <span>${pl('Kupon faollashtirish', 'Активировать купон')}</span>
              </button>
              <button type="button" onclick="openAccountModal('topup')" class="h-11 px-5 rounded-xl bg-[#006BFF] hover:bg-[#0057D6] text-white text-sm font-bold inline-flex items-center gap-2 transition-colors">
                ${ico('wallet', 'w-4 h-4')}
                <span>${pl('Hisobni to‘ldirish', 'Пополнить баланс')}</span>
              </button>
            </div>
          </div>
        ` : ''}

        <div class="acct-bento">
          <div class="acct-bal-stack">
            <section class="surface-card acct-bal-card">
              <div class="acct-bal-top">
                <div class="min-w-0">
                  <div class="text-xs font-semibold text-[#64748B]">${pl('Shaxsiy balans', 'Личный баланс')}</div>
                  <div class="acct-bal-val">${formatPrice(ACCOUNT_STATE.balance)}</div>
                  <p class="text-xs text-[#64748B] mt-1.5">${pl('Buyurtmalar va muddatli to‘lovlarda to‘lov uchun ishlatiladi', 'Можно использовать для оплаты заказов и рассрочки')}</p>
                </div>
                <span class="acct-ico-tile">${ico('wallet', 'w-5 h-5')}</span>
              </div>
              <button type="button" onclick="openAccountModal('topup')" class="acct-link-inline">
                <span>${pl('Hisobni to‘ldirish', 'Пополнить баланс')}</span>
                ${ico('arrowRight', 'w-3.5 h-3.5')}
              </button>
            </section>

            <section class="surface-card acct-bal-card">
              <div class="acct-bal-top">
                <div class="min-w-0">
                  <div class="text-xs font-semibold text-[#64748B]">${pl('Bonus ballari', 'Бонусные баллы')}</div>
                  <div class="acct-bal-val">
                    <span>${formatNum(ACCOUNT_STATE.points)} ${pl('ball', 'бал.')}</span>
                    <span class="acct-bal-eq">= ${formatPrice(ACCOUNT_STATE.points)}</span>
                  </div>
                  <p class="text-xs text-[#64748B] mt-1.5">${pl('1 ball = 1 so‘m · keyingi xaridlarga chegirma sifatida qo‘llanadi', '1 балл = 1 сум · применяются как скидка на следующие покупки')}</p>
                </div>
                <span class="acct-ico-tile is-plus">${ico('gift', 'w-5 h-5')}</span>
              </div>
              <button type="button" onclick="openAccountModal('coupon')" class="acct-link-inline">
                <span>${pl('Kuponni faollashtirish', 'Активировать купон')}</span>
                ${ico('arrowRight', 'w-3.5 h-3.5')}
              </button>
            </section>
          </div>

          <!-- Sodiqlik maqomi (BRONZA) -->
          <section class="surface-card acct-tier-card">
            <div class="acct-tier-top">
              <span class="acct-tier-medal">${ico('shieldCheck', 'w-6 h-6')}</span>
              <div>
                <div class="text-base font-extrabold text-[#B47034] tracking-tight">${tierName}</div>
                <div class="text-xs text-[#64748B]">${pl('Sodiqlik darajangiz', 'Ваш уровень лояльности')}</div>
              </div>
            </div>

            <div class="flex items-center justify-between text-xs font-bold text-[#0F172A]">
              <span>${pl('Keyingi darajagacha qoldi:', 'До следующего уровня:')}</span>
              <span class="tabular-nums">${ACCOUNT_STATE.tierLeftPct}%</span>
            </div>
            <div class="acct-tier-bar" role="progressbar" aria-valuenow="80" aria-valuemin="0" aria-valuemax="100" aria-label="${pl('Sodiqlik darajasi', 'Уровень лояльности')}">
              <div class="acct-tier-fill" style="width: 80%"></div>
              <div class="acct-tier-dots" aria-hidden="true">
                <span class="acct-tier-dot is-lit">★</span>
                <span class="acct-tier-dot is-lit">★</span>
                <span class="acct-tier-dot is-lit">★</span>
                <span class="acct-tier-dot is-lit">★</span>
                <span class="acct-tier-dot">★</span>
              </div>
            </div>

            <div class="acct-tier-row">
              <span class="text-[#64748B]">${pl('Yig‘ilgan keshbek', 'Накопленный кешбэк')}</span>
              <span class="font-bold text-[#0F172A] tabular-nums">${cashbackVal}</span>
            </div>
            <div class="acct-tier-row">
              <span class="text-[#64748B]">${pl('Umumiy xaridlar', 'Общая сумма покупок')}</span>
              <span class="font-bold text-[#0F172A] tabular-nums">${formatPrice(ACCOUNT_STATE.totalSpent)}</span>
            </div>
            <div class="acct-tier-row">
              <span class="text-[#64748B]">${pl('Jami buyurtmalar', 'Всего заказов')}</span>
              <span class="font-bold text-[#0F172A] tabular-nums">${ACCOUNT_STATE.orders.length}</span>
            </div>

            ${!hasPlus() ? `
              <button type="button" onclick="setAccountTab('plus')" class="mt-3 w-full p-3 rounded-xl bg-[#F4F1FF] hover:bg-[#ECE6FF] text-left flex items-center justify-between gap-2 transition-colors">
                <span class="text-xs font-bold text-[#5B21B6]">${pl('Asaxiy Plus bilan 5% gacha keshbek oling', 'Получайте до 5% кешбэка с Asaxiy Plus')}</span>
                ${ico('chevronRight', 'w-4 h-4 text-[#5B21B6] shrink-0')}
              </button>
            ` : ''}
          </section>
        </div>

        <!-- So‘nggi balans va keshbek amallari -->
        <section class="surface-card acct-ops-card">
          <div class="flex items-center justify-between gap-3 mb-2">
            <h2 class="text-[15px] font-extrabold text-[#0F172A]">${pl('So‘nggi amallar', 'Последние операции')}</h2>
            <button type="button" onclick="setAccountTab('payments')" class="acct-link-inline">
              <span>${pl('Barcha to‘lovlar', 'Вся история')}</span>
              ${ico('chevronRight', 'w-4 h-4')}
            </button>
          </div>
          <div>
            ${recentOps.map(op => `
              <div class="acct-ops-row">
                <div class="min-w-0">
                  <div class="text-sm font-bold text-[#0F172A] truncate">${pl(op.kindUz, op.kindRu)} · ${esc(op.card)}</div>
                  <div class="text-xs text-[#64748B] mt-0.5">${esc(op.date)} · #${esc(op.check)}</div>
                </div>
                <div class="text-right shrink-0">
                  <div class="text-sm font-extrabold text-[#00756F] tabular-nums">${op.sign}${formatPrice(op.amount)}</div>
                  <div class="text-[11px] text-[#64748B]">${pl('Muvaffaqiyatli', 'Успешно')}</div>
                </div>
              </div>
            `).join('')}
          </div>
        </section>
      </div>`;
  }

  function renderProfileTab() {
    const isMobile = isCompactMobile();
    const isInvestor = state.userMode === 'investor';
    const addr = state.lang === 'ru' ? ACCOUNT_STATE.addressRu : ACCOUNT_STATE.addressUz;
    const genderLabel = ACCOUNT_STATE.gender === 'Ayol' ? pl('Ayol', 'Женский') : pl('Erkak', 'Мужской');
    const missingAction = (lbl) => `<button type="button" onclick="openAccountModal('edit')" class="text-xs font-bold text-[#005BD9] hover:underline">${lbl}</button>`;

    return `
      <div class="space-y-4">
        ${!isMobile ? `
          <div class="acct-head">
            <div>
              <h1 class="acct-h1">${pl('Shaxsiy ma’lumotlar', 'Личные данные')}</h1>
              <p class="acct-sub">${pl('Shaxsiy profil, aloqa ma’lumotlari va xabarnoma sozlamalari', 'Личный профиль, контакты и настройки уведомлений')}</p>
            </div>
            <button type="button" onclick="openAccountModal('edit')" class="h-11 px-5 rounded-xl bg-[#006BFF] hover:bg-[#0057D6] text-white text-sm font-bold inline-flex items-center gap-2 transition-colors">
              ${ico('pen', 'w-4 h-4')}
              <span>${pl('Tahrirlash', 'Редактировать')}</span>
            </button>
          </div>
        ` : ''}

        <!-- 1. Foydalanuvchi shaxsi kartasi -->
        <section class="surface-card acct-prof-card">
          <div class="flex items-center justify-between gap-4 flex-wrap">
            <div class="flex items-center gap-3.5 min-w-0">
              <div class="${isMobile ? 'mp-avatar' : 'acct-avatar-lg'} ${hasPlus() ? 'pl-avatar' : ''}">${esc(ACCOUNT_STATE.firstName.charAt(0).toUpperCase())}</div>
              <div class="min-w-0">
                <div class="text-base font-extrabold text-[#0F172A] flex items-center gap-1.5 flex-wrap">
                  <span>${esc(ACCOUNT_STATE.fullName)}</span>
                  ${isInvestor ? HAVASKOR_MEDALLION(16) : ''}
                  ${ACCOUNT_STATE.elyurtActive ? `<span class="acct-badge is-ok">${pl('El-yurt ishonchi', 'Эл-юрт ишончи')}</span>` : ''}
                </div>
                <div class="text-xs font-medium text-[#64748B] mt-0.5 tabular-nums">ID: ${esc(ACCOUNT_STATE.userId)} · ${esc(ACCOUNT_STATE.phone)}</div>
              </div>
            </div>
            <span class="acct-badge is-ok">${pl('Tasdiqlangan', 'Подтверждён')}</span>
          </div>
        </section>

        <!-- 2. Shaxsiy va aloqa ma’lumotlari -->
        <section class="surface-card acct-prof-card space-y-4">
          <div class="flex items-center justify-between gap-2">
            <h2 class="text-[15px] font-extrabold text-[#0F172A]">${pl('Aloqa va pasport ma’lumotlari', 'Контактные и паспортные данные')}</h2>
            ${!isMobile ? `<button type="button" onclick="openAccountModal('edit')" class="acct-link-inline">${pl('O‘zgartirish', 'Изменить')}</button>` : ''}
          </div>

          <div class="acct-prof-grid">
            <div>
              <div class="acct-meta-lbl">${pl('Ism va familiya', 'Имя и фамилия')}</div>
              <div class="acct-meta-val">${esc(ACCOUNT_STATE.fullName)}</div>
            </div>
            <div>
              <div class="acct-meta-lbl">${pl('Telefon raqami', 'Номер телефона')}</div>
              <div class="acct-meta-val tabular-nums">${esc(ACCOUNT_STATE.phone)}</div>
            </div>
            <div>
              <div class="acct-meta-lbl">Email</div>
              <div class="acct-meta-val">${ACCOUNT_STATE.email && ACCOUNT_STATE.email !== '—' ? esc(ACCOUNT_STATE.email) : missingAction(pl('+ Email qo‘shish', '+ Добавить email'))}</div>
            </div>
            <div>
              <div class="acct-meta-lbl">${pl('Tug‘ilgan kun', 'Дата рождения')}</div>
              <div class="acct-meta-val tabular-nums">${esc(ACCOUNT_STATE.birthDate)}</div>
            </div>
            <div>
              <div class="acct-meta-lbl">${pl('Jins', 'Пол')}</div>
              <div class="acct-meta-val">${genderLabel}</div>
            </div>
            <div>
              <div class="acct-meta-lbl">${pl('Pasport seriyasi', 'Серия паспорта')}</div>
              <div class="acct-meta-val">${ACCOUNT_STATE.passport && ACCOUNT_STATE.passport !== '—' ? esc(ACCOUNT_STATE.passport) : missingAction(pl('+ Kiritish', '+ Указать'))}</div>
            </div>
            <div class="is-full pt-3 border-t border-[#EEF2F6] flex items-start justify-between gap-3 flex-wrap">
              <div class="min-w-0 flex-1">
                <div class="acct-meta-lbl">${pl('Asosiy yetkazib berish manzili', 'Основной адрес доставки')}</div>
                <div class="acct-meta-val">${esc(addr)}</div>
              </div>
              <button type="button" onclick="openAccountModal('addresses')" class="acct-link-inline shrink-0 mt-1">
                <span>${pl('Manzillarim', 'Мои адреса')} (${ACCOUNT_STATE.addresses.length})</span>
                ${ico('chevronRight', 'w-4 h-4')}
              </button>
            </div>
            ${ACCOUNT_STATE.workAddress ? `
              <div class="is-full">
                <div class="acct-meta-lbl">${pl('Ish manzili', 'Рабочий адрес')}</div>
                <div class="acct-meta-val">${esc(ACCOUNT_STATE.workAddress)}</div>
              </div>
            ` : ''}
          </div>

          ${isMobile ? `
            <button type="button" onclick="openAccountModal('edit')" class="w-full h-11 rounded-xl tn-blue tn-blue-hover text-[#005BD9] text-sm font-bold inline-flex items-center justify-center gap-2 transition-colors">
              ${ico('pen', 'w-4 h-4')}
              <span>${pl('Ma’lumotlarni tahrirlash', 'Редактировать данные')}</span>
            </button>
          ` : ''}
        </section>

        <!-- 3. Xabarnomalar va til sozlamalari -->
        <section class="surface-card acct-prof-card">
          <h2 class="text-[15px] font-extrabold text-[#0F172A] mb-2">${pl('Xabarnomalar va til', 'Уведомления и язык')}</h2>
          <div>
            <div class="acct-pref-row">
              <div class="min-w-0">
                <div class="text-sm font-semibold text-[#0F172A]">${pl('Buyurtma holati bo‘yicha SMS', 'SMS о статусе заказов')}</div>
                <div class="text-xs text-[#64748B] mt-0.5">${pl('Yetkazib berish va olib ketish punktiga kelishi haqida', 'О доставке и поступлении в пункт выдачи')}</div>
              </div>
              <button type="button" role="switch" aria-checked="${ACCOUNT_STATE.notifyOrders}" aria-label="${pl('Buyurtma holati bo‘yicha SMS', 'SMS о статусе заказов')}" onclick="acctTogglePref('notifyOrders')" class="acct-switch"></button>
            </div>
            <div class="acct-pref-row">
              <div class="min-w-0">
                <div class="text-sm font-semibold text-[#0F172A]">${pl('Aksiyalar va shaxsiy chegirmalar', 'Акции и персональные скидки')}</div>
                <div class="text-xs text-[#64748B] mt-0.5">${pl('Yopiq narxlar, promokodlar va yangiliklar', 'Закрытые цены, промокоды и новинки')}</div>
              </div>
              <button type="button" role="switch" aria-checked="${ACCOUNT_STATE.notifyPromo}" aria-label="${pl('Aksiyalar va shaxsiy chegirmalar', 'Акции и персональные скидки')}" onclick="acctTogglePref('notifyPromo')" class="acct-switch"></button>
            </div>
            ${!isMobile ? `
              <div class="acct-pref-row">
                <div class="min-w-0">
                  <div class="text-sm font-semibold text-[#0F172A]">${pl('Interfeys tili', 'Язык интерфейса')}</div>
                  <div class="text-xs text-[#64748B] mt-0.5">${pl('Sayt va bildirishnomalar tili', 'Язык сайта и уведомлений')}</div>
                </div>
                <div class="inline-flex items-center gap-1" role="group" aria-label="${pl('Interfeys tili', 'Язык интерфейса')}">
                  <button type="button" translate="no" lang="uz" onclick="setLang('uz')" aria-pressed="${state.lang !== 'ru'}" class="acct-lang-pill ${state.lang !== 'ru' ? 'is-active' : ''}">O‘zbekcha</button>
                  <button type="button" translate="no" lang="ru" onclick="setLang('ru')" aria-pressed="${state.lang === 'ru'}" class="acct-lang-pill ${state.lang === 'ru' ? 'is-active' : ''}">Русский</button>
                </div>
              </div>
            ` : ''}
          </div>
        </section>
      </div>`;
  }

  function renderPlusTab() {
    const yearly = ACCOUNT_STATE.plusBilling === 'yearly';
    const plusActive = hasPlus();
    const isInvestor = state.userMode === 'investor';

    const perks = [
      { icon: 'truck', tile: '', kpi: pl('Bepul yetkazib berish', 'Бесплатная доставка'), desc: pl('O‘zbekiston bo‘ylab barcha buyurtmalar 0 so‘m — cheklovsiz', 'Все заказы по Узбекистану за 0 сум — без ограничений') },
      { icon: 'coins', tile: 'is-plus', kpi: pl('5% gacha keshbek', 'До 5% кешбэка'), desc: pl('Kitoblarga 5%, texnika va boshqa mahsulotlarga 2%', '5% за книги, 2% за технику и остальные товары') },
      { icon: 'headphones', tile: 'is-pink', kpi: pl('Asaxiy Books kutubxonasi', 'Библиотека Asaxiy Books'), desc: pl('1 000+ elektron va audiokitoblar ilovada bepul', '1 000+ электронных и аудиокниг бесплатно в приложении') },
      { icon: 'zap', tile: 'is-teal', kpi: pl('Yopiq narxlar va ustuvor yordam', 'Закрытые цены и приоритет'), desc: pl('Maxsus aksiyalar, shaxsiy kuponlar va tezkor xizmat', 'Специальные акции, личные купоны и быстрая поддержка') },
    ];

    const faqs = [
      {
        q: pl('Keshbek qanday hisoblanadi va qachon tushadi?', 'Как начисляется и когда приходит кешбэк?'),
        a: pl('Buyurtmani qabul qilganingizdan so‘ng 24 soat ichida shaxsiy hisobingizga tushadi: kitoblar uchun 5%, boshqa tovarlar uchun 2%.', 'Зачисляется на личный счёт в течение 24 часов после получения заказа: 5% за книги и 2% за остальные товары.'),
      },
      {
        q: pl('Obunani istalgan payt bekor qilsam bo‘ladimi?', 'Можно ли отменить подписку в любой момент?'),
        a: pl('Ha, avtomatik uzaytirishni 1 klikda o‘chirishingiz mumkin. To‘langan muddat oxirigacha barcha imtiyozlar saqlanib qoladi.', 'Да, автопродление отключается в 1 клик. Все преимущества сохраняются до конца оплаченного периода.'),
      },
      {
        q: pl('Asaxiy Books ilovasida qanday foydalaniladi?', 'Как пользоваться в приложении Asaxiy Books?'),
        a: pl('Asaxiy Books ilovasiga aynan shu telefon raqamingiz bilan kiring — barcha elektron va audiokitoblar avtomatik ochiladi.', 'Войдите в приложение Asaxiy Books с этим же номером телефона — все электронные и аудиокниги откроются автоматически.'),
      },
    ];

    const ctaLabel = plusActive
      ? pl('Obunani boshqarish', 'Управлять подпиской')
      : pl('Asaxiy Plus’ga ulanish', 'Подключить Asaxiy Plus');

    return `
      <div class="plp-wrap">
        <!-- 1. APPLE HIG NURli OQ HERO + 3D LIQUID GLASS EMBLEMA + HALOL TARIFLAR -->
        <section class="surface-card plp-hero">
          <div class="plp-hero-copy">
            ${isInvestor ? `
              <div class="plp-pill-row">
                <span class="plp-status-pill is-invest">
                  <span class="plp-status-dot" aria-hidden="true"></span>
                  <span>${pl('Investorlarga bepul', 'Бесплатно для инвесторов')}</span>
                </span>
              </div>
            ` : plusActive ? `
              <div class="plp-pill-row">
                <span class="plp-status-pill">
                  <span class="plp-status-dot" aria-hidden="true"></span>
                  <span>${pl('Obuna faol', 'Подписка активна')}</span>
                </span>
              </div>
            ` : ''}

            <h1 class="plp-hero-h1">${pl('Barcha imtiyozlar bitta obunada', 'Все преимущества в одной подписке')}</h1>
            <p class="plp-hero-proof">
              ${pl(
                'Toshkentda bitta kuryer — <strong>30 000 so‘m</strong>. Plus bilan barcha yetkazishlar bepul, xaridlardan esa 5% gacha keshbek qaytadi.',
                'Одна доставка в Ташкенте — <strong>30 000 сум</strong>. С Plus все доставки бесплатны, а с покупок возвращается до 5% кешбэка.'
              )}
            </p>

            <div class="plp-plan-pick" role="radiogroup" aria-label="${pl('Tarifni tanlang', 'Выберите тариф')}">
              <button type="button" role="radio" aria-checked="${!yearly}" onclick="acctSetPlusBilling('monthly')" class="plp-plan-opt ${!yearly ? 'is-active' : ''}">
                <span class="plp-plan-opt-top">
                  <span class="plp-plan-opt-left"><span>${pl('Oylik', 'Месячный')}</span></span>
                  <span class="plp-plan-radio" aria-hidden="true"></span>
                </span>
                <span class="plp-plan-opt-price">${formatPrice(29900)}</span>
                <span class="plp-plan-opt-sub">${pl('oyiga · har oy to‘lov', 'в месяц · помесячно')}</span>
              </button>

              <button type="button" role="radio" aria-checked="${yearly}" onclick="acctSetPlusBilling('yearly')" class="plp-plan-opt ${yearly ? 'is-active' : ''}">
                <span class="plp-plan-opt-top">
                  <span class="plp-plan-opt-left">
                    <span>${pl('Yillik', 'Годовой')}</span>
                    <span class="plp-save-tag">−17%</span>
                  </span>
                  <span class="plp-plan-radio" aria-hidden="true"></span>
                </span>
                <span class="plp-plan-opt-price">${formatPrice(299000)}</span>
                <span class="plp-plan-opt-sub">${pl('yiliga · 59 800 so‘m foyda', 'в год · выгода 59 800 сум')}</span>
              </button>
            </div>

            <div class="plp-hero-actions">
              <button type="button" onclick="${plusActive ? 'openPlus()' : "if(typeof membership!=='undefined')membership.plan=ACCOUNT_STATE.plusBilling==='yearly'?1:0; switchUserMode('plus')"}" class="plp-cta-main">
                ${ctaLabel}
              </button>
              ${plusActive && !isInvestor ? (
                ACCOUNT_STATE.plusCancelConfirm ? `
                  <div class="plp-cancel-bar">
                    <span class="text-xs font-medium text-[#0F172A]">${pl('Obunani bekor qilishni xohlaysizmi?', 'Отменить подписку Asaxiy Plus?')}</span>
                    <div class="flex items-center gap-2">
                      <button type="button" onclick="ACCOUNT_STATE.plusCancelConfirm=false; switchUserMode('regular'); showToast(pl('Asaxiy Plus obunasi bekor qilindi','Подписка Asaxiy Plus отменена'));" class="h-9 px-3 rounded-lg bg-[#C2410C] text-white text-xs font-bold">${pl('Bekor qilish', 'Отменить')}</button>
                      <button type="button" onclick="ACCOUNT_STATE.plusCancelConfirm=false; renderApp();" class="h-9 px-3 rounded-lg bg-white text-[#0F172A] text-xs font-semibold">${pl('Orqaga', 'Назад')}</button>
                    </div>
                  </div>
                ` : `<button type="button" onclick="ACCOUNT_STATE.plusCancelConfirm=true; renderApp();" class="text-xs font-semibold text-[#C2410C] hover:underline">${pl('Obunani bekor qilish', 'Отменить подписку')}</button>`
              ) : `
                <div class="plp-cta-meta">
                  <span>${pl('Istalgan payt 1 klikda bekor qilish', 'Отмена в 1 клик в любой момент')}</span>
                  <span aria-hidden="true">·</span>
                  <button type="button" onclick="openInfoPage('plus-oferta')" class="plp-meta-link">${pl('Ommaviy oferta', 'Публичная оферта')}</button>
                </div>
              `}
            </div>
          </div>

          <div class="plp-visual" aria-hidden="true">
            <img src="images/asaxiy-plus-3d.webp?v=3" alt="" class="plp-3d-img" width="248" height="248" decoding="async" />
          </div>
        </section>

        <!-- 2. APPLE HIG GURUHLANGAN AFZALLIKLAR KARTASI (1 TA TOZA KARTA) -->
        <section class="surface-card plp-list-card" aria-label="${pl('Obuna afzalliklari', 'Преимущества подписки')}">
          <h2 class="plp-sec-h2">${pl('Obunaga nimalar kiradi', 'Что входит в подписку')}</h2>
          <div class="plp-perk-grid">
            ${perks.map(p => `
              <div class="plp-perk-row">
                <span class="plp-perk-ico ${p.tile}">${ico(p.icon, 'w-5 h-5')}</span>
                <div class="min-w-0">
                  <div class="plp-perk-kpi">${p.kpi}</div>
                  <p class="plp-perk-desc">${p.desc}</p>
                </div>
              </div>
            `).join('')}
          </div>
        </section>

        <!-- 3. IXCHAM ASAXIY INVEST IMTIYOZI -->
        <div class="surface-card plp-eco-bar">
          <div class="flex items-center gap-3 min-w-0">
            <span class="plp-perk-ico is-teal">${ico('gem', 'w-5 h-5')}</span>
            <div class="min-w-0">
              <div class="text-sm font-bold text-[#0F172A]">${pl('Asaxiy Invest investorlariga bepul', 'Бесплатно для инвесторов Asaxiy Invest')}</div>
              <div class="text-xs text-[#64748B] mt-0.5">${pl('Sayt, iOS, Android va Asaxiy Books ilovalarida bir vaqtda ishlaydi', 'Работает одновременно на сайте и в приложениях Asaxiy')}</div>
            </div>
          </div>
          <button type="button" onclick="openInvestModal()" class="acct-link-inline shrink-0">
            <span>${pl('Batafsil', 'Подробнее')}</span>
            ${ico('chevronRight', 'w-4 h-4')}
          </button>
        </div>

        <!-- 4. KO‘P SO‘RALADIGAN SAVOLLAR (TOZA HTML/CSS <details>) -->
        <section class="surface-card plp-faq-card" aria-label="${pl('Ko‘p so‘raladigan savollar', 'Частые вопросы')}">
          <h2 class="plp-sec-h2">${pl('Ko‘p so‘raladigan savollar', 'Частые вопросы')}</h2>
          ${faqs.map(f => `
            <details class="plp-faq-item">
              <summary>
                <span>${f.q}</span>
                ${ico('chevronRight', 'w-4 h-4')}
              </summary>
              <p>${f.a}</p>
            </details>
          `).join('')}
        </section>
      </div>`;
  }

  function renderElYurtTab() {
    return `
      <div class="acct-head">
        <div>
          <h1 class="acct-h1">${pl('“El-yurt ishonchi” statusini qo‘lga kiritish', 'Получить статус «Эл-юрт ишончи»')}</h1>
          <p class="acct-sub">${pl('27 yoshgacha bo‘lgan yoshlar uchun maxsus bepul chegirma dasturi', 'Специальная бесплатная программа скидок для молодёжи до 27 лет')}</p>
        </div>
      </div>

      <div class="acct-elyurt-grid">
        <div class="space-y-4">
          <section class="acct-elyurt-hero">
            <div class="max-w-md">
              <span class="acct-badge is-ok mb-2">${ico('shieldCheck', 'w-3.5 h-3.5 mr-1')} ${pl('Bepul · 27 yoshgacha va talabalar', 'Бесплатно · до 27 лет и студентам')}</span>
              <h2 class="text-2xl font-extrabold text-[#0F172A] leading-tight">${pl('El-yurt ishonchi', 'Эл-юрт ишончи')}</h2>
              <p class="text-xs sm:text-sm text-[#334155] mt-2 leading-relaxed">
                ${pl('27 yoshgacha bo‘lgan yoshlar va istalgan yoshdagi talabalar uchun Asaxiy maxsus keshbek va chegirmalar taqdim etadi.', 'Для молодёжи до 27 лет и студентов любого возраста Asaxiy дарит специальный кешбэк и скидки.')}
              </p>
              <div class="acct-elyurt-pills">
                <div class="acct-elyurt-pill is-blue">${pl('Kitoblarga 5% keshbek · 10–15% chegirma', 'На книги 5% кешбэк · скидка 10–15%')}</div>
                <div class="acct-elyurt-pill is-green">${pl('Boshqa mahsulotlarga 2% keshbek', 'На остальные товары 2% кешбэк')}</div>
              </div>
            </div>
          </section>

          <section class="surface-card rounded-[20px] p-5 space-y-3 text-[13.5px] text-[#334155] leading-relaxed">
            <p class="font-bold text-[#0F172A]">${pl('Dastur ishtirokchisiga aylanish tartibi', 'Как стать участником программы')}</p>
            <p>${pl('Asaxiy’da pasport ma’lumotlaringizni kiriting (talabalar uchun talaba guvohnomasini yuklang) va “El-yurt ishonchi” statusini bepul faollashtiring.', 'Введите паспортные данные (для студентов — загрузите скан студенческого билета) и бесплатно активируйте статус «Эл-юрт ишончи».')}</p>
            <p>${pl('Status tasdiqlangandan so‘ng kitob va o‘quv materiallariga 5%, boshqa mahsulotlarga 2% keshbek hamda savatchada maxsus chegirmalar avtomatik qo‘llanadi.', 'После подтверждения автоматически начисляется 5% кешбэк на книги и учебники, 2% на остальные товары и действуют спецскидки в корзине.')}</p>
          </section>
        </div>

        <section class="surface-card rounded-[20px] p-5">
          ${ACCOUNT_STATE.elyurtActive ? `
            <div class="p-4 rounded-2xl tn-teal text-center space-y-2">
              <div class="w-12 h-12 rounded-2xl bg-white text-[#00756F] mx-auto flex items-center justify-center">${ico('shieldCheck', 'w-6 h-6')}</div>
              <div class="text-sm font-extrabold text-[#0F172A]">${pl('Status faollashtirildi!', 'Статус активирован!')}</div>
              <div class="text-xs text-[#00756F] font-semibold">${pl('Pasport', 'Паспорт')}: ${esc(ACCOUNT_STATE.passport)}</div>
            </div>
          ` : `
            <form onsubmit="acctSubmitElYurt(event)" class="space-y-3.5">
              <label class="block space-y-1.5">
                <span class="text-xs font-semibold text-[#475569]">${pl('Pasport seriyasi', 'Серия паспорта')}</span>
                <input id="acct-ey-passport" type="text" placeholder="AD1234567" value="${ACCOUNT_STATE.passport === '—' ? '' : esc(ACCOUNT_STATE.passport)}" class="w-full h-11 px-3.5 rounded-xl border border-[#E4E8EF] focus:border-[#006BFF] focus:outline-none text-sm text-[#0F172A]" />
              </label>
              <label class="block space-y-1.5">
                <span class="text-xs font-semibold text-[#475569]">${pl('Tug‘ilgan kun', 'Дата рождения')}</span>
                <input type="text" value="${esc(ACCOUNT_STATE.birthDate.replace(/-/g, '.'))}" class="w-full h-11 px-3.5 rounded-xl border border-[#E4E8EF] focus:border-[#006BFF] focus:outline-none text-sm text-[#0F172A]" />
              </label>
              <label class="block space-y-1.5">
                <span class="text-xs font-semibold text-[#475569]">${pl('Talaba guvohnomasi (ixtiyoriy)', 'Студенческий билет (если старше 27 лет)')}</span>
                <input type="file" accept="image/*,.pdf" onchange="ACCOUNT_STATE.studentDocName=this.files?.[0]?.name||''; renderApp();" class="block w-full text-xs text-[#475569]" />
                ${ACCOUNT_STATE.studentDocName ? `<span class="block text-xs font-semibold text-[#00756F]">✓ ${esc(ACCOUNT_STATE.studentDocName)}</span>` : ''}
              </label>
              <button type="submit" class="w-full h-11 rounded-xl bg-[#006BFF] hover:bg-[#005BD9] text-white text-sm font-bold transition-colors">
                ${pl('Statusni olish', 'Получить статус')}
              </button>
            </form>
          `}
        </section>
      </div>`;
  }

  function renderOrderTracker(step = 2) {
    const steps = [
      pl('Qabul qilindi', 'Принят'),
      pl('Yo‘lda', 'В пути'),
      pl('Topshirildi', 'Вручён'),
    ];
    return `
      <div class="acct-track" aria-label="${pl('Buyurtma holati', 'Статус заказа')}">
        ${steps.map((lbl, idx) => {
          const st = idx + 1 < step ? 'is-done' : idx + 1 === step ? 'is-now' : '';
          return `
            <div class="acct-track-step ${st}">
              <span class="acct-track-bar" aria-hidden="true"></span>
              <span class="acct-track-lbl">${lbl}</span>
            </div>`;
        }).join('')}
      </div>`;
  }

  function renderOrdersTab() {
    const isMobile = isCompactMobile();
    const filter = ACCOUNT_STATE.ordersFilter === 'history' ? 'history' : 'active';
    const activeOrders = ACCOUNT_STATE.orders.filter(o => o.status === 'active');
    const historyOrders = ACCOUNT_STATE.orders.filter(o => o.status !== 'active');
    const list = filter === 'active' ? activeOrders : historyOrders;
    const addr = state.lang === 'ru' ? ACCOUNT_STATE.addressRu : ACCOUNT_STATE.addressUz;

    return `
      <div class="acct-head ${isMobile ? 'mb-3' : ''}">
        ${!isMobile ? `
          <div>
            <h1 class="acct-h1">${pl('Buyurtmalar', 'Заказы')}</h1>
          </div>
        ` : ''}
        <div class="acct-seg ${isMobile ? 'w-full' : ''}" role="tablist" aria-label="${pl('Buyurtmalar filtri', 'Фильтр заказов')}">
          <button type="button" role="tab" aria-selected="${filter === 'active'}" onclick="acctSetOrdersFilter('active')" class="acct-seg-btn ${isMobile ? 'flex-1 justify-center' : ''} ${filter === 'active' ? 'is-active' : ''}">
            ${pl('Faol', 'Активные')} · ${activeOrders.length}
          </button>
          <button type="button" role="tab" aria-selected="${filter === 'history'}" onclick="acctSetOrdersFilter('history')" class="acct-seg-btn ${isMobile ? 'flex-1 justify-center' : ''} ${filter === 'history' ? 'is-active' : ''}">
            ${pl('Tarix', 'История')} · ${historyOrders.length}
          </button>
        </div>
      </div>

      <div class="space-y-4">
        ${list.map(o => {
          const badgeCls = o.status === 'active' ? 'is-blue' : o.status === 'delivered' ? 'is-ok' : 'is-err';
          const shortStatus = o.status === 'active' ? pl('Yo‘lda', 'В пути') : pl(o.statusUz, o.statusRu);
          const openFn = o.pdpKey ? `switchProduct('${o.pdpKey}')` : `openCatalogItem('${o.prodId}')`;
          return `
            <article class="surface-card rounded-2xl p-4 sm:p-5 space-y-4">
              <div class="flex items-start justify-between gap-3 flex-wrap">
                <div>
                  <div class="flex items-center gap-2 flex-wrap">
                    <span class="acct-badge ${badgeCls}">${shortStatus}</span>
                    <span class="text-sm font-bold text-[#0F172A] tabular-nums">${o.id}</span>
                  </div>
                  <div class="text-xs leading-4 text-[#64748B] mt-1">${pl(o.dateUz, o.dateRu)}</div>
                </div>
                <div class="text-sm font-bold text-[#0F172A]">${pl(o.etaUz, o.etaRu)}</div>
              </div>

              ${o.status === 'active' ? renderOrderTracker(2) : ''}

              <button type="button" onclick="${openFn}" class="w-full p-3 rounded-xl bg-[#F8FAFC] hover:bg-[#EAF3FF] flex items-center gap-3 text-left transition-colors">
                <img src="${o.itemImg}" alt="${esc(o.itemTitle)}" class="w-14 h-14 rounded-xl bg-white p-1.5 object-contain mix-blend-multiply shrink-0" />
                <div class="min-w-0 flex-1">
                  <div class="text-sm font-semibold text-[#0F172A] line-clamp-2">${esc(o.itemTitle)}</div>
                  <div class="text-xs text-[#64748B] mt-0.5">${o.qty} ${pl('mahsulot', 'товар')}</div>
                </div>
                ${ico('chevronRight', 'w-4 h-4 text-[#64748B] shrink-0')}
              </button>

              <div class="flex items-center justify-between text-sm pt-1">
                <span class="text-[#475569]">${pl('Umumiy qiymat', 'Итого')}</span>
                <span class="text-base font-bold text-[#0F172A] tabular-nums">${formatPrice(o.total)}</span>
              </div>

              <!-- Real /profile/my-order/<id> amallari: Chek (soliq.uz), Yana sotib olish, Savatchaga, Sharh -->
              <div class="flex items-center flex-wrap gap-2">
                ${o.status !== 'canceled' ? `
                  <button type="button" onclick="openFiscalReceiptModal('${o.id}')" class="h-10 px-3.5 rounded-xl bg-[#EDF8F6] hover:bg-[#E1F4F0] text-[#00756F] text-xs font-bold inline-flex items-center gap-1.5 transition-colors">
                    ${ico('receipt', 'w-4 h-4')}
                    <span>${pl('Chekni olish (soliq.uz)', 'Скачать чек (soliq.uz)')}</span>
                  </button>
                ` : ''}
                <button type="button" onclick="${o.pdpKey ? `addProductToCart('${o.pdpKey}')` : `addHomeItemToCart('${o.prodId}')`}" class="h-10 px-3.5 rounded-xl bg-[#EAF3FF] hover:bg-[#DCEBFF] text-[#005BD9] text-xs font-bold inline-flex items-center gap-1.5 transition-colors">
                  ${ico('basket', 'w-4 h-4')}
                  <span>${pl('Yana sotib olish', 'Повторить заказ')}</span>
                </button>
                ${o.status === 'delivered' ? `
                  <button type="button" onclick="setAccountTab('reviews'); acctSetReviewsTab('pending');" class="h-10 px-3.5 rounded-xl bg-[#EEF2F7] hover:bg-[#E2E8F0] text-[#0F172A] text-xs font-bold inline-flex items-center gap-1.5 transition-colors">
                    ${ico('star', 'w-4 h-4')}
                    <span>${pl('Sharh qoldirish', 'Оставить отзыв')}</span>
                  </button>
                ` : ''}
              </div>

              <div class="pt-3 border-t border-[#E2E8F0] space-y-3">
                <div class="text-sm">
                  <div class="font-semibold text-[#0F172A]">${pl('Qabul qilish punkti', 'Пункт выдачи')}</div>
                  <div class="text-xs leading-5 text-[#475569] mt-0.5">${esc(addr)} · 09:00–20:00</div>
                </div>
                <div class="grid grid-cols-2 gap-2.5">
                  <button type="button" onclick="showToast('${pl('Asaxiy Books Kamolon xaritada ochildi', 'Пункт Asaxiy Books Kamolon открыт на карте')}')" class="h-11 rounded-xl bg-[#EAF3FF] hover:bg-[#DCEBFF] text-[#005BD9] text-sm font-semibold inline-flex items-center justify-center gap-1.5 transition-colors">
                    ${ico('mapPin', 'w-4 h-4')}
                    <span>${pl('Xaritada', 'На карте')}</span>
                  </button>
                  <button type="button" onclick="acctOpenChatForOrder('${o.id}')" class="h-11 rounded-xl bg-[#EEF2F7] hover:bg-[#E2E8F0] text-[#0F172A] text-sm font-semibold inline-flex items-center justify-center gap-1.5 transition-colors">
                    ${ico('messageSquare', 'w-4 h-4')}
                    <span>${pl('Savol berish', 'Задать вопрос')}</span>
                  </button>
                </div>
              </div>
            </article>`;
        }).join('')}
      </div>`;
  }

  function renderLibraryTab() {
    const q = (ACCOUNT_STATE.libQuery || '').trim().toLowerCase();
    const paperCount = ACCOUNT_STATE.books.filter(b => b.tab === 'paper').length;
    const ebookCount = ACCOUNT_STATE.books.filter(b => b.tab === 'ebook').length;
    const customCount = ACCOUNT_STATE.books.filter(b => b.tab === 'custom').length;
    let filtered = ACCOUNT_STATE.books.filter(b => {
      if (b.tab !== ACCOUNT_STATE.libTab) return false;
      if (ACCOUNT_STATE.libHideRead && b.read >= b.pages) return false;
      if (q && !b.title.toLowerCase().includes(q)) return false;
      return true;
    });
    if (ACCOUNT_STATE.libSort === 'most') filtered = [...filtered].sort((a, b) => (b.read / b.pages) - (a.read / a.pages));
    else if (ACCOUNT_STATE.libSort === 'least') filtered = [...filtered].sort((a, b) => (a.read / a.pages) - (b.read / b.pages));
    else if (ACCOUNT_STATE.libSort === 'az') filtered = [...filtered].sort((a, b) => a.title.localeCompare(b.title));

    return `
      <section class="surface-card rounded-[22px] p-5 sm:p-6 space-y-5">
        <div class="flex items-start justify-between gap-3 flex-wrap">
          <div>
            <h1 class="acct-h1">${pl('Kutubxonam', 'Моя библиотека')}</h1>
            <p class="acct-sub">${pl('Xarid qilgan barcha kitoblaringiz bir javonda', 'Все ваши купленные книги на одной полке')}</p>
          </div>
          <div class="flex items-center gap-2 flex-wrap">
            <button type="button" onclick="acctAddCustomBook()" class="h-10 px-4 rounded-xl bg-[#EAF3FF] hover:bg-[#DCEBFF] text-[#005BD9] text-xs font-bold inline-flex items-center gap-2 transition-colors">
              ${ico('plus', 'w-4 h-4')}
              <span>${pl('Kutubxonamda bor', 'Есть в библиотеке')}</span>
            </button>
            <button type="button" onclick="openShelf()" class="h-10 px-4 rounded-xl bg-[#006BFF] hover:bg-[#005BD9] text-white text-xs font-bold inline-flex items-center gap-2 transition-colors">
              ${ico('book', 'w-4 h-4')}
              <span>${pl('Asaxiy Books o‘qish xonasi', 'Читальный зал Asaxiy Books')}</span>
            </button>
          </div>
        </div>

        <div class="flex items-center gap-2 flex-wrap" role="tablist">
          <button type="button" role="tab" aria-selected="${ACCOUNT_STATE.libTab === 'paper'}" onclick="acctSetLib({libTab:'paper'})" class="h-10 px-3.5 rounded-xl text-xs font-bold inline-flex items-center gap-2 ${ACCOUNT_STATE.libTab === 'paper' ? 'tn-blue text-[#005BD9]' : 'tn-neutral text-[#475569]'}">
            <span>${pl('Qog‘oz kitoblar', 'Бумажные книги')}</span>
            <span class="px-1.5 py-0.5 rounded-full bg-white text-xs">${paperCount}</span>
          </button>
          <button type="button" role="tab" aria-selected="${ACCOUNT_STATE.libTab === 'ebook'}" onclick="acctSetLib({libTab:'ebook'})" class="h-10 px-3.5 rounded-xl text-xs font-bold inline-flex items-center gap-2 ${ACCOUNT_STATE.libTab === 'ebook' ? 'tn-blue text-[#005BD9]' : 'tn-neutral text-[#475569]'}">
            <span>${pl('Elektron kitoblar', 'Электронные книги')}</span>
            <span class="px-1.5 py-0.5 rounded-full bg-white text-xs">${ebookCount}</span>
          </button>
          <button type="button" role="tab" aria-selected="${ACCOUNT_STATE.libTab === 'custom'}" onclick="acctSetLib({libTab:'custom'})" class="h-10 px-3.5 rounded-xl text-xs font-bold inline-flex items-center gap-2 ${ACCOUNT_STATE.libTab === 'custom' ? 'tn-blue text-[#005BD9]' : 'tn-neutral text-[#475569]'}">
            <span>${pl('O‘zim qo‘shganlar', 'Добавленные вручную')}</span>
            <span class="px-1.5 py-0.5 rounded-full bg-white text-xs">${customCount}</span>
          </button>
        </div>

        ${ACCOUNT_STATE.libTab === 'ebook' ? `
          <div class="p-3.5 rounded-xl bg-[#EAF3FF] flex items-center justify-between gap-3 flex-wrap text-xs text-[#0F172A]">
            <span>${pl('Xarid qilingan elektron va audiokitoblarni Asaxiy Books mobil ilovasida sinxron o‘qing.', 'Читайте купленные электронные и аудиокниги в приложении Asaxiy Books.')}</span>
            <button type="button" onclick="openShelf()" class="font-bold text-[#005BD9] hover:underline shrink-0">${pl('O‘qish xonasini ochish ›', 'Открыть читальный зал ›')}</button>
          </div>
        ` : ''}

        <div class="acct-lib-toolbar">
          <div class="flex items-center gap-2 flex-1 min-w-[200px]">
            <input type="search" value="${esc(ACCOUNT_STATE.libQuery)}" oninput="acctSetLib({libQuery:this.value})" placeholder="${pl('Kutubxonadan kitob qidirish...', 'Поиск книги в библиотеке...')}" aria-label="${pl('Kutubxonadan kitob qidirish', 'Поиск книги в библиотеке')}" class="w-full h-10 px-3.5 rounded-xl bg-white border border-[#E4E8EF] focus:border-[#006BFF] focus:outline-none text-xs text-[#0F172A]" />
          </div>
          <div class="flex items-center gap-3 flex-wrap">
            <select aria-label="${pl('Saralash', 'Сортировка')}" onchange="acctSetLib({libSort:this.value})" class="h-10 px-3 rounded-xl bg-white border border-[#E4E8EF] text-xs font-semibold text-[#0F172A]">
              <option value="recent" ${ACCOUNT_STATE.libSort === 'recent' ? 'selected' : ''}>${pl('Yangi qo‘shilganlar avval', 'Сначала новые')}</option>
              <option value="most" ${ACCOUNT_STATE.libSort === 'most' ? 'selected' : ''}>${pl('Ko‘p o‘qilganlar ↓', 'Больше прочитано ↓')}</option>
              <option value="least" ${ACCOUNT_STATE.libSort === 'least' ? 'selected' : ''}>${pl('Kam o‘qilganlar ↑', 'Меньше прочитано ↑')}</option>
              <option value="az" ${ACCOUNT_STATE.libSort === 'az' ? 'selected' : ''}>${pl('Nomi bo‘yicha A–Z', 'По названию А–Я')}</option>
            </select>
            <label class="inline-flex items-center gap-2 text-xs font-semibold text-[#334155] cursor-pointer">
              <input type="checkbox" ${ACCOUNT_STATE.libHideRead ? 'checked' : ''} onchange="acctSetLib({libHideRead:this.checked})" />
              <span>${pl('O‘qilganlarni yashirish', 'Скрыть прочитанные')}</span>
            </label>
            <div class="acct-seg">
              <button type="button" onclick="acctSetLib({libView:'shelf'})" class="acct-seg-btn ${ACCOUNT_STATE.libView === 'shelf' ? 'is-active' : ''}" style="min-height:30px;padding:0 11px;font-size:12px">${pl('Javonlar', 'Полки')}</button>
              <button type="button" onclick="acctSetLib({libView:'list'})" class="acct-seg-btn ${ACCOUNT_STATE.libView === 'list' ? 'is-active' : ''}" style="min-height:30px;padding:0 11px;font-size:12px">${pl('Ro‘yxat', 'Список')}</button>
            </div>
          </div>
        </div>

        ${filtered.length ? (ACCOUNT_STATE.libView === 'shelf' ? `
          <div>
            <div class="text-xs font-bold text-[#64748B] mb-3">${pl('Topilgan kitoblar:', 'Найдено книг:')} ${filtered.length}</div>
            <div class="acct-lib-shelf">
              ${filtered.map(b => {
                const pct = Math.round((b.read / b.pages) * 100);
                const openFn = b.pdpKey ? `switchProduct('${b.pdpKey}')` : `openCatalogItem('${b.prodId}')`;
                return `
                  <article class="acct-book-tile">
                    <button type="button" onclick="${openFn}" class="acct-book-cover">
                      <img src="${b.img}" alt="${esc(b.title)}" class="w-full h-full object-contain" />
                      <span class="acct-book-pct ${pct >= 100 ? 'is-done' : ''}">${pct}%</span>
                    </button>
                    <div class="acct-book-title">${esc(b.title)}</div>
                    <button type="button" onclick="acctBumpBookProgress('${b.id}')" class="h-8 px-2.5 rounded-lg tn-blue tn-blue-hover text-[11px] font-bold text-[#006BFF] transition-colors">
                      ${pl('Sahifani belgilash', 'Отметить страницу')}
                    </button>
                    <div class="text-[10.5px] text-[#64748B] tabular-nums">${b.pages} ${pl(`sahifadan ${b.read} tasi`, `стр., прочитано ${b.read}`)}</div>
                  </article>`;
              }).join('')}
            </div>
            <div class="acct-shelf-plank" aria-hidden="true"></div>
          </div>
        ` : `
          <div class="space-y-2.5">
            ${filtered.map(b => {
              const pct = Math.round((b.read / b.pages) * 100);
              return `
                <div class="p-3 rounded-2xl tn-neutral flex items-center justify-between gap-3 flex-wrap">
                  <div class="flex items-center gap-3 min-w-0">
                    <img src="${b.img}" alt="${esc(b.title)}" class="w-11 h-14 rounded-lg bg-white p-1 object-contain shrink-0" />
                    <div class="min-w-0">
                      <div class="text-sm font-bold text-[#0F172A] truncate">${esc(b.title)}</div>
                      <div class="text-xs text-[#64748B]">${b.pages} ${pl(`sahifadan ${b.read} tasi (${pct}%)`, `стр., прочитано ${b.read} (${pct}%)`)}</div>
                    </div>
                  </div>
                  <button type="button" onclick="acctBumpBookProgress('${b.id}')" class="h-9 px-3.5 rounded-xl tn-blue tn-blue-hover text-xs font-bold text-[#006BFF]">
                    ${pl('Sahifani belgilash', 'Отметить страницу')}
                  </button>
                </div>`;
            }).join('')}
          </div>
        `) : `
          <div class="p-8 rounded-2xl tn-neutral text-center space-y-2">
            <div class="text-sm font-bold text-[#0F172A]">${pl('Bu bo‘limda hozircha kitoblar yo‘q', 'В этом разделе пока нет книг')}</div>
            <p class="text-xs text-[#64748B]">${pl('Asaxiy Books katalogidan yangi kitoblarni tanlang.', 'Выберите новые книги в каталоге Asaxiy Books.')}</p>
          </div>
        `}
      </section>`;
  }

  function renderRecommendationsTab() {
    const recItems = HOME_CATALOG.filter(it => it.category === 'books' || it.id === 'home-iphone-burgundy').slice(0, 4);
    return `
      <section class="surface-card rounded-[22px] p-5 sm:p-6 space-y-6">
        <div>
          <h1 class="acct-h1">${pl('Siz uchun tavsiyalar', 'Рекомендации для вас')}</h1>
          <p class="acct-sub">${pl('So‘nggi qidiruvlaringiz asosida kerakli mahsulotlarni toping', 'Подбираем нужные товары на основе ваших недавних поисков')}</p>
        </div>

        <div class="pt-4 border-t border-[#F1F5F9] space-y-2.5">
          <div class="flex items-center justify-between gap-2">
            <h2 class="text-sm font-extrabold text-[#0F172A]">${pl('Qidiruv tarixi', 'История поиска')}</h2>
            ${ACCOUNT_STATE.searchTags.length ? `<button type="button" onclick="acctClearSearchTags()" class="text-xs font-bold text-[#006BFF] hover:underline">${pl('Tarixni tozalash', 'Очистить историю')}</button>` : ''}
          </div>
          <div class="flex items-center gap-2 flex-wrap">
            ${ACCOUNT_STATE.searchTags.length ? ACCOUNT_STATE.searchTags.map(t => `
              <span class="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full tn-neutral text-xs font-semibold text-[#0F172A]">
                <button type="button" onclick="runSearch('${esc(t)}')">${esc(t)}</button>
                <button type="button" onclick="acctRemoveSearchTag('${esc(t)}')" aria-label="${pl('O‘chirish', 'Удалить')} ${esc(t)}" class="text-[#64748B] wish-hover">×</button>
              </span>
            `).join('') : `<span class="text-xs text-[#64748B]">${pl('Qidiruv tarixi bo‘sh', 'История поиска пуста')}</span>`}
          </div>
          <p class="text-[11.5px] text-[#64748B]">${pl('Oxirgi 90 kun uchun 50 tagacha qidiruv saqlanadi. Tarix tozalansa, unga asoslangan tavsiyalar ham yangilanadi.', 'Хранится до 50 запросов за последние 90 дней.')}</p>
        </div>

        <div class="p-4 rounded-2xl tn-neutral space-y-3">
          <div class="flex items-center justify-between gap-2 flex-wrap">
            <h2 class="text-sm font-extrabold text-[#0F172A]">${pl('Tanlashga yordam beramiz', 'Поможем с выбором')}</h2>
            <span class="acct-badge is-blue">${pl('AI maslahati', 'Совет ИИ')}</span>
          </div>
          <p class="text-xs sm:text-[13px] text-[#334155] leading-relaxed">
            ${pl('Siz kitoblar va zamonaviy gadjetlarga qiziqasiz. Asaxiy Books bo‘limida yangi bestsellerlar hamda 12 oygacha muddatli to‘lov imkoniyati mavjud.', 'Вы интересуетесь книгами и современными гаджетами. В разделе Asaxiy Books доступны новинки и бестселлеры с доставкой.')}
          </p>
          <div class="flex items-center gap-2 flex-wrap">
            <button type="button" onclick="runSearch('',{category:'books'},false)" class="h-8 px-3.5 rounded-xl tn-blue tn-blue-hover text-xs font-bold text-[#006BFF]">${pl('Asaxiy Books kitoblari', 'Книги Asaxiy Books')}</button>
            <button type="button" onclick="runSearch('',{category:'smartphones'},false)" class="h-8 px-3.5 rounded-xl tn-blue tn-blue-hover text-xs font-bold text-[#006BFF]">${pl('Smartfonlar', 'Смартфоны')}</button>
          </div>
        </div>

        <div>
          <h2 class="text-sm font-extrabold text-[#0F172A] mb-3">${pl('Qidiruvlaringizga mos', 'Подходит под ваши запросы')}</h2>
          <div class="grid grid-cols-2 lg:grid-cols-4 gap-3">
            ${recItems.map(renderHomeProductCard).join('')}
          </div>
        </div>
      </section>`;
  }

  function renderPaymentsTab() {
    const isMobile = isCompactMobile();
    const tabs = [
      { id: 'card', label: pl('Karta orqali', 'Картой') },
      { id: 'account', label: pl('Shaxsiy hisob orqali', 'С личного счёта') },
      { id: 'systems', label: pl('To‘lov tizimlari orqali', 'Платёжные системы') },
      { id: 'cashback', label: pl('Keshbeklar', 'Кешбэк') },
      { id: 'books', label: 'AsaxiyBooks' },
    ];
    const rows = ACCOUNT_STATE.payments[ACCOUNT_STATE.payTab] || [];

    return `
      <section class="surface-card rounded-[22px] p-5 sm:p-6 space-y-5">
        <h1 class="acct-h1">${pl('Mening to‘lovlarim', 'Мои платежи')}</h1>

        <div class="acct-mob-bar no-scrollbar" role="tablist">
          ${tabs.map(t => `
            <button type="button" role="tab" aria-selected="${ACCOUNT_STATE.payTab === t.id}" onclick="acctSetPayTab('${t.id}')" class="acct-seg-btn ${ACCOUNT_STATE.payTab === t.id ? 'is-active' : ''}" style="background:${ACCOUNT_STATE.payTab === t.id ? '#EAF3FF' : '#F3F6FA'};color:${ACCOUNT_STATE.payTab === t.id ? '#006BFF' : '#475569'}">
              ${t.label}
            </button>
          `).join('')}
        </div>

        ${isMobile ? `
          <div class="space-y-2.5">
            ${rows.map(r => `
              <div class="p-3.5 rounded-2xl tn-neutral space-y-2">
                <div class="flex items-center justify-between gap-2">
                  <span class="text-xs font-extrabold text-[#0F172A]">#${r.check}</span>
                  <span class="acct-badge ${r.ok ? 'is-ok' : 'is-err'}">${r.ok ? pl('Muvaffaqiyatli', 'Успешно') : pl('To‘lov yaratildi', 'Платёж создан')}</span>
                </div>
                <div class="text-xs text-[#64748B]">${r.date} · ${r.card}</div>
                <div class="flex items-center justify-between pt-1">
                  <span class="text-sm font-extrabold text-[#0F172A] tabular-nums">${formatPrice(r.amount)}</span>
                  <button type="button" onclick="showToast('${pl('Chek', 'Чек')} ${r.check}: ${formatPrice(r.amount)}')" class="h-8 px-3 rounded-lg tn-blue text-xs font-bold text-[#006BFF]">${pl('Batafsil', 'Подробнее')}</button>
                </div>
              </div>
            `).join('')}
          </div>
        ` : `
          <div class="acct-table-wrap">
            <table class="acct-table">
              <thead>
                <tr>
                  <th>#</th>
                  <th>${pl('Chek', 'Чек')}</th>
                  <th>${pl('Yaratilgan', 'Создан')}</th>
                  <th>${pl('Karta / manba', 'Карта / источник')}</th>
                  <th>${pl('Miqdori', 'Сумма')}</th>
                  <th>${pl('Holati', 'Статус')}</th>
                  <th>${pl('Funksiyalar', 'Действия')}</th>
                </tr>
              </thead>
              <tbody>
                ${rows.map((r, i) => `
                  <tr>
                    <td class="text-[#64748B]">${i + 1}</td>
                    <td class="font-bold">${r.check}</td>
                    <td class="text-[#475569]">${r.date}</td>
                    <td class="text-[#475569]">${r.card}</td>
                    <td class="font-extrabold">${formatPrice(r.amount)}</td>
                    <td><span class="acct-badge ${r.ok ? 'is-ok' : 'is-err'}">${r.ok ? pl('Muvaffaqiyatli', 'Успешно') : pl('To‘lov yaratildi', 'Платёж создан')}</span></td>
                    <td>
                      <button type="button" onclick="showToast('${pl('Chek', 'Чек')} ${r.check}: ${formatPrice(r.amount)}')" class="h-8 px-3.5 rounded-lg tn-blue tn-blue-hover text-xs font-bold text-[#006BFF]">
                        ${pl('Batafsil', 'Подробнее')}
                      </button>
                    </td>
                  </tr>
                `).join('')}
              </tbody>
            </table>
          </div>
        `}
      </section>`;
  }

  function renderInstallmentsTab() {
    const isMobile = isCompactMobile();
    const list = ACCOUNT_STATE.installments;

    return `
      <section class="surface-card rounded-[22px] p-5 sm:p-6 space-y-5">
        <div class="flex items-center gap-3 flex-wrap">
          <h1 class="acct-h1">${pl('Mening muddatli to‘lovlarim', 'Мои рассрочки')}</h1>
          <span class="px-3 py-1 rounded-full tn-neutral text-xs font-bold text-[#475569]">ID: M16420</span>
        </div>

        ${isMobile ? `
          <div class="space-y-3">
            ${list.map(r => `
              <div class="p-4 rounded-2xl tn-neutral space-y-2">
                <div class="flex items-center justify-between">
                  <span class="text-sm font-extrabold text-[#0F172A]">AKT ${r.act}</span>
                  <span class="acct-badge is-ok">${pl('Tugagan', 'Закрыт')}</span>
                </div>
                <div class="text-xs text-[#64748B]">${pl('Buyurtma sanasi:', 'Дата заказа:')} ${r.date}</div>
                <div class="flex items-center justify-between text-xs pt-1">
                  <span>${pl('Jami:', 'Итого:')} <strong>${formatPrice(r.total)}</strong></span>
                  <span>${pl('Qoldi:', 'Осталось:')} <strong>${formatPrice(r.left)}</strong></span>
                </div>
              </div>
            `).join('')}
          </div>
        ` : `
          <div class="acct-table-wrap">
            <table class="acct-table">
              <thead>
                <tr>
                  <th>#</th>
                  <th>${pl('AKT nomeri', 'Номер АКТа')}</th>
                  <th>${pl('Buyurtma sanasi', 'Дата заказа')}</th>
                  <th>${pl('Jami', 'Итого')}</th>
                  <th>${pl('Saldo', 'Сальдо')}</th>
                  <th>${pl('Qoldi', 'Осталось')}</th>
                  <th>${pl('Holati', 'Статус')}</th>
                  <th>${pl('Amallar', 'Действия')}</th>
                </tr>
              </thead>
              <tbody>
                ${list.map((r, i) => `
                  <tr>
                    <td class="text-[#64748B]">${i + 1}</td>
                    <td class="font-extrabold">${r.act}</td>
                    <td class="text-[#475569]">${r.date}</td>
                    <td class="font-bold">${formatPrice(r.total)}</td>
                    <td class="text-[#475569]">${formatPrice(r.saldo)}</td>
                    <td class="text-[#475569]">${formatPrice(r.left)}</td>
                    <td><span class="acct-badge is-ok">${pl('Tugagan', 'Закрыт')}</span></td>
                    <td>
                      <button type="button" onclick="showToast('AKT ${r.act} · ${pl('To‘liq yopilgan', 'Полностью погашен')}')" aria-label="${pl('Batafsil', 'Подробнее')}" class="w-8 h-8 rounded-lg tn-neutral tn-neutral-hover inline-flex items-center justify-center">
                        ${ico('chevronRight', 'w-4 h-4')}
                      </button>
                    </td>
                  </tr>
                `).join('')}
              </tbody>
            </table>
          </div>
        `}
      </section>`;
  }

  function renderChatOrderEmbed(orderId, isOutgoing) {
    const o = ACCOUNT_STATE.orders.find(x => x.id === orderId);
    if (!o) return '';
    const statusCls = o.status === 'active' ? 'is-blue' : o.status === 'delivered' ? 'is-ok' : 'is-warn';
    const filterKey = o.status === 'active' ? 'active' : o.status === 'delivered' ? 'delivered' : 'all';
    return `
      <div class="chat-embed-card">
        <div class="chat-embed-row">
          <img src="${o.itemImg}" alt="${esc(o.itemTitle)}" class="chat-embed-thumb" />
          <div class="min-w-0 flex-1">
            <div class="flex items-center justify-between gap-2">
              <span class="chat-embed-id">#${esc(o.id)}</span>
              <span class="acct-badge ${statusCls}">${pl(o.statusUz, o.statusRu)}</span>
            </div>
            <div class="chat-embed-title mt-0.5">${esc(o.itemTitle)}</div>
            <div class="chat-embed-price">${formatPrice(o.total)}</div>
          </div>
        </div>
        ${!isOutgoing ? `
          <div class="chat-embed-actions">
            <button type="button" onclick="openAccountOrdersFilter('${filterKey}')" class="chat-inline-btn">
              <span>${pl('Buyurtmani ochish', 'Открыть заказ')}</span>
              ${ico('chevronRight', 'chat-ico-sm')}
            </button>
            ${o.status !== 'canceled' ? `
              <button type="button" onclick="openFiscalReceiptModal('${o.id}')" class="chat-inline-btn is-teal">
                ${ico('receipt', 'chat-ico-sm')}
                <span>${pl('Chek', 'Чек')}</span>
              </button>
            ` : ''}
          </div>
        ` : ''}
      </div>`;
  }

  function renderChatReadTicks() {
    return `<svg width="15" height="11" viewBox="0 0 16 11" fill="none" aria-hidden="true" class="shrink-0"><path d="M1.2 5.6L4.1 8.5L9.6 2.5" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"/><path d="M6.4 5.6L9.3 8.5L14.8 2.5" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"/></svg>`;
  }

  function renderChatMessages() {
    const items = ACCOUNT_STATE.chat;
    const blocks = [];
    let i = 0;
    while (i < items.length) {
      const m = items[i];
      if (m.type === 'date') {
        blocks.push(`<span class="acct-chat-date">${esc(pl(m.textUz || m.text, m.textRu || m.text))}</span>`);
        i++;
        continue;
      }
      if (m.type === 'sys') {
        blocks.push(`<span class="chat-sys-note">${ico('headphones', 'chat-ico-sm')}<span>${esc(pl(m.textUz, m.textRu))}</span></span>`);
        i++;
        continue;
      }
      const groupKey = m.type === 'me' ? 'me' : (m.sender || 'ai');
      const grp = [];
      while (i < items.length && items[i].type === m.type && (m.type === 'me' || (items[i].sender || 'ai') === groupKey)) {
        grp.push(items[i]);
        i++;
      }
      const isMe = m.type === 'me';
      const isOp = !isMe && m.sender === 'operator';
      const senderName = !isMe ? pl(m.nameUz || 'Asaxiy Yordam', m.nameRu || 'Поддержка Asaxiy') : '';
      blocks.push(`
        <div class="chat-group ${isMe ? 'is-me' : 'is-bot'}">
          ${!isMe ? `<div class="chat-sender ${isOp ? 'is-operator' : ''}">${isOp ? ico('headphones', 'chat-ico-sm') : ico('sparkles', 'chat-ico-sm')}<span>${esc(senderName)}</span></div>` : ''}
          ${grp.map((msg, idx) => {
            const isLast = idx === grp.length - 1;
            const txt = pl(msg.textUz, msg.textRu);
            return `
              <div class="acct-chat-msg ${isMe ? 'is-me' : 'is-bot'} ${isLast ? 'is-tail' : ''}">
                <div>${esc(txt)}</div>
                ${msg.photo ? `
                  <div class="chat-photo-preview">
                    <img src="${esc(msg.photo.src)}" alt="${esc(msg.photo.name)}" />
                    <div class="chat-photo-cap">${ico('camera', 'chat-ico-sm')}<span class="truncate">${esc(msg.photo.name)}</span></div>
                  </div>
                ` : ''}
                ${msg.orderId ? renderChatOrderEmbed(msg.orderId, isMe) : ''}
                ${msg.cta || msg.cta2 ? `
                  <div class="chat-cta-row">
                    ${msg.cta ? `<button type="button" onclick="${msg.cta.fn}" class="chat-inline-btn ${msg.cta.tone === 'teal' ? 'is-teal' : ''}">${esc(pl(msg.cta.labelUz, msg.cta.labelRu))}</button>` : ''}
                    ${msg.cta2 ? `<button type="button" onclick="${msg.cta2.fn}" class="chat-inline-btn ${msg.cta2.tone === 'teal' ? 'is-teal' : ''}">${esc(pl(msg.cta2.labelUz, msg.cta2.labelRu))}</button>` : ''}
                  </div>
                ` : ''}
                <div class="chat-msg-meta">
                  <span>${esc(msg.time)}</span>
                  ${isMe && msg.read ? renderChatReadTicks() : ''}
                </div>
              </div>`;
          }).join('')}
        </div>`);
    }
    if (ACCOUNT_STATE.chatTyping) {
      blocks.push(`
        <div class="chat-group is-bot" aria-live="polite">
          <div class="chat-sender ${ACCOUNT_STATE.chatOperatorMode ? 'is-operator' : ''}">
            <span>${ACCOUNT_STATE.chatOperatorMode ? pl('Operator · Madina yozmoqda...', 'Оператор · Мадина печатает...') : pl('Asaxiy Yordam yozmoqda...', 'Поддержка Asaxiy печатает...')}</span>
          </div>
          <div class="acct-chat-msg is-bot is-tail">
            <span class="chat-typing" aria-hidden="true"><i></i><i></i><i></i></span>
          </div>
        </div>`);
    }
    return blocks.join('');
  }

  function renderChatNotifications() {
    return `
      <div class="chat-notif-list">
        ${ACCOUNT_STATE.notifications.map(n => {
          const icoName = n.kind === 'receipt' ? 'receipt' : n.kind === 'pickup' ? 'mapPin' : n.kind === 'gift' ? 'gift' : 'package';
          const icoTone = n.kind === 'receipt' ? 'is-teal' : n.kind === 'gift' ? 'is-pink' : '';
          return `
            <article class="chat-notif-item ${n.unread ? 'is-unread' : ''}">
              <span class="chat-notif-ico ${icoTone}">${ico(icoName, 'w-5 h-5')}</span>
              <div class="min-w-0 flex-1">
                <div class="flex items-start justify-between gap-2">
                  <div class="text-sm font-bold text-[#0F172A] leading-snug">${esc(pl(n.titleUz, n.titleRu))}</div>
                  ${n.unread ? `<span class="chat-notif-dot" aria-label="${pl('O‘qilmagan', 'Непрочитано')}"></span>` : ''}
                </div>
                <p class="chat-notif-body">${esc(pl(n.bodyUz, n.bodyRu))}</p>
                <div class="chat-notif-foot">
                  <span class="chat-notif-time">${esc(pl(n.dateUz, n.dateRu))}</span>
                  <button type="button" onclick="${n.actionFn}" class="chat-inline-btn ${n.kind === 'receipt' ? 'is-teal' : ''}">
                    <span>${esc(pl(n.actionUz, n.actionRu))}</span>
                    ${ico('chevronRight', 'chat-ico-sm')}
                  </button>
                </div>
              </div>
            </article>`;
        }).join('')}
      </div>`;
  }

  function renderChatTab() {
    const isMobile = isCompactMobile();
    const isSupport = ACCOUNT_STATE.chatTab !== 'notifications';
    const unreadNotifs = ACCOUNT_STATE.notifications.filter(n => n.unread).length;
    const draftOrder = ACCOUNT_STATE.chatDraftOrderId ? ACCOUNT_STATE.orders.find(o => o.id === ACCOUNT_STATE.chatDraftOrderId) : null;
    const asaxiyMarkHtml = window.BRAND_LOGOS?.asaxiyMark ? window.BRAND_LOGOS.asaxiyMark(isMobile ? 16 : 18, '#006BFF') : '<span class="font-black text-[#006BFF]">A</span>';

    const quicks = [
      { txt: pl('Buyurtmam qayerda?', 'Где мой заказ?'), icon: 'package' },
      { txt: pl('Filiallar manzili', 'Адреса пунктов'), icon: 'mapPin' },
      { txt: pl('To‘lov muammosi', 'Проблема с оплатой'), icon: 'creditCard' },
      { txt: pl('Operatorni ulash', 'Позвать оператора'), icon: 'headphones' },
    ];

    return `
      <section class="surface-card acct-chat-card" aria-label="${pl('Qo‘llab-quvvatlash chati', 'Чат поддержки')}">
        <header class="acct-chat-head">
          <div class="chat-head-left">
            ${isMobile ? `
              <button type="button" onclick="setAccountTab('hub')" class="chat-back-btn" aria-label="${pl('Profilga qaytish', 'Назад в профиль')}">
                ${ico('chevronLeft', 'w-5 h-5')}
              </button>
            ` : ''}
            <span class="chat-emblem-wrap">
              <span class="chat-emblem" aria-hidden="true">${asaxiyMarkHtml}</span>
              <span class="chat-online-dot" aria-hidden="true"></span>
            </span>
            <div class="min-w-0">
              <div class="chat-head-title truncate">${pl('Asaxiy Yordam', 'Поддержка Asaxiy')}</div>
              <div class="chat-head-sub ${ACCOUNT_STATE.chatOperatorMode ? 'is-human' : ''}">
                <span class="truncate">${ACCOUNT_STATE.chatOperatorMode
                  ? pl('Operator · Madina onlayn', 'Оператор · Мадина онлайн')
                  : isMobile
                    ? pl('Javob ~2 daq · 24/7', 'Ответ ~2 мин · 24/7')
                    : pl('Odatda 2 daqiqada javob · 24/7', 'Обычно отвечаем за 2 мин · 24/7')}</span>
              </div>
            </div>
          </div>

          <div class="chat-head-actions">
            <button type="button" onclick="acctToggleChatContact('phone')" aria-expanded="${ACCOUNT_STATE.chatContactPop === 'phone'}" aria-label="${pl('Telefon raqami', 'Позвонить в поддержку')}" class="chat-hdr-btn ${isMobile ? 'is-icon-only' : ''}">
              ${ico('phone', 'w-4 h-4')}
              ${!isMobile ? `<span class="tabular-nums">+998 71 200 01 05</span>` : ''}
            </button>
            <button type="button" onclick="acctToggleChatContact('telegram')" aria-expanded="${ACCOUNT_STATE.chatContactPop === 'telegram'}" aria-label="Telegram @asaxiybot" class="chat-hdr-btn ${isMobile ? 'is-icon-only' : ''}">
              ${ico('send', 'w-4 h-4')}
              ${!isMobile ? `<span>Telegram</span>` : ''}
            </button>
          </div>

          ${ACCOUNT_STATE.chatContactPop === 'phone' ? `
            <div class="chat-contact-pop" role="dialog" aria-label="${pl('Call-markaz', 'Колл-центр')}">
              <div class="flex items-start justify-between gap-2">
                <div>
                  <div class="chat-contact-val">+998 71 200 01 05</div>
                  <div class="chat-contact-sub mt-0.5">${pl('Har kuni 09:00–22:00 · Asaxiy Call-markaz', 'Ежедневно 09:00–22:00 · Колл-центр Asaxiy')}</div>
                </div>
                <button type="button" onclick="acctToggleChatContact(null)" class="chat-ctx-close" aria-label="${pl('Yopish', 'Закрыть')}">${ico('x', 'w-4 h-4')}</button>
              </div>
              <div class="chat-contact-btns">
                <a href="tel:+998712000105" class="chat-pop-cta is-primary">
                  ${ico('phone', 'chat-ico-sm')}
                  <span>${pl('Qo‘ng‘iroq', 'Позвонить')}</span>
                </a>
                <button type="button" onclick="acctCopyChatContact('+998 71 200 01 05', 'Raqam nusxalandi', 'Номер скопирован')" class="chat-pop-cta is-neutral">
                  ${ico('copy', 'chat-ico-sm')}
                  <span>${pl('Nusxa olish', 'Копировать')}</span>
                </button>
              </div>
            </div>
          ` : ACCOUNT_STATE.chatContactPop === 'telegram' ? `
            <div class="chat-contact-pop" role="dialog" aria-label="Telegram">
              <div class="flex items-start justify-between gap-2">
                <div>
                  <div class="chat-contact-val">@asaxiybot</div>
                  <div class="chat-contact-sub mt-0.5">${pl('Rasmiy Telegram yordam boti · 24/7', 'Официальный Telegram-бот поддержки · 24/7')}</div>
                </div>
                <button type="button" onclick="acctToggleChatContact(null)" class="chat-ctx-close" aria-label="${pl('Yopish', 'Закрыть')}">${ico('x', 'w-4 h-4')}</button>
              </div>
              <button type="button" onclick="acctCopyChatContact('@asaxiybot', '@asaxiybot nusxalandi', '@asaxiybot скопирован')" class="chat-pop-cta is-blue">
                ${ico('copy', 'chat-ico-sm')}
                <span>${pl('@asaxiybot nusxa olish', 'Копировать @asaxiybot')}</span>
              </button>
            </div>
          ` : ''}
        </header>

        <div class="chat-seg-bar">
          <div class="chat-seg" role="tablist" aria-label="${pl('Chat kanallari', 'Каналы связи')}">
            <button type="button" role="tab" aria-selected="${isSupport}" onclick="acctSetChatTab('support')" class="chat-seg-btn">
              <span>${pl('Yordam chati', 'Чат поддержки')}</span>
            </button>
            <button type="button" role="tab" aria-selected="${!isSupport}" onclick="acctSetChatTab('notifications')" class="chat-seg-btn">
              <span>${pl('Xabarnomalar', 'Уведомления')}</span>
              ${unreadNotifs > 0 ? `<span class="chat-tab-badge">${unreadNotifs}</span>` : ''}
            </button>
          </div>
          ${!isSupport && unreadNotifs > 0 ? `
            <button type="button" onclick="acctMarkAllNotifsRead()" class="chat-mark-read">
              ${pl('Hammasini o‘qish', 'Прочитать все')}
            </button>
          ` : ''}
        </div>

        <div id="acct-chat-scroll" class="acct-chat-body" role="tabpanel">
          ${isSupport ? renderChatMessages() : renderChatNotifications()}
        </div>

        ${isSupport ? `
          <div class="acct-chat-foot">
            ${ACCOUNT_STATE.chatAttachOpen ? `
              <div class="chat-attach-menu" role="dialog" aria-label="${pl('Biriktirish', 'Прикрепить')}">
                <div class="chat-attach-sec">${pl('Buyurtmani biriktirish', 'Прикрепить заказ')}</div>
                ${ACCOUNT_STATE.orders.map(o => `
                  <button type="button" onclick="acctSendOrderCard('${o.id}')" class="chat-attach-item">
                    <img src="${o.itemImg}" alt="" class="chat-att-thumb" />
                    <div class="min-w-0 flex-1">
                      <div class="text-xs font-bold text-[#0F172A] flex items-center justify-between gap-2">
                        <span class="tabular-nums">#${esc(o.id)}</span>
                        <span class="text-[#64748B] font-semibold">${pl(o.statusUz, o.statusRu)}</span>
                      </div>
                      <div class="text-xs text-[#475569] truncate">${esc(o.itemTitle)}</div>
                    </div>
                  </button>
                `).join('')}
                <div class="chat-att-div"></div>
                <button type="button" onclick="acctTriggerChatFile()" class="chat-attach-item">
                  <span class="chat-att-ico is-blue">${ico('camera', 'w-4 h-4')}</span>
                  <div class="min-w-0">
                    <div class="text-xs font-bold text-[#0F172A]">${pl('Rasm yoki chek yuklash', 'Загрузить фото или чек')}</div>
                    <div class="text-xs text-[#64748B]">${pl('Galereyadan tanlash', 'Выбрать из устройства')}</div>
                  </div>
                </button>
                <button type="button" onclick="acctSendDemoPhoto()" class="chat-attach-item">
                  <span class="chat-att-ico is-neutral">${ico('receipt', 'w-4 h-4')}</span>
                  <div class="min-w-0">
                    <div class="text-xs font-bold text-[#0F172A]">${pl('Chek namunasini yuborish', 'Отправить пример чека')}</div>
                    <div class="text-xs text-[#64748B]">chek-B118402.jpg</div>
                  </div>
                </button>
                ${!ACCOUNT_STATE.chatOperatorMode ? `
                  <button type="button" onclick="acctConnectOperator()" class="chat-attach-item">
                    <span class="chat-att-ico is-teal">${ico('headphones', 'w-4 h-4')}</span>
                    <div class="min-w-0">
                      <div class="text-xs font-bold text-[#00756F]">${pl('Jonli operatorni ulash', 'Подключить живого оператора')}</div>
                      <div class="text-xs text-[#64748B]">${pl('Odatda 2 daqiqada javob', 'Обычно отвечает за 2 мин')}</div>
                    </div>
                  </button>
                ` : ''}
              </div>
            ` : ''}

            <div class="acct-quick-row" role="group" aria-label="${pl('Tezkor savollar', 'Быстрые вопросы')}">
              ${quicks.map(q => `
                <button type="button" onclick="acctSendChat('${esc(q.txt)}')" class="acct-quick-chip">
                  ${ico(q.icon, 'chat-ico-sm')}
                  <span>${esc(q.txt)}</span>
                </button>
              `).join('')}
            </div>

            ${draftOrder ? `
              <div class="chat-ctx-pill">
                <div class="flex items-center gap-2 min-w-0">
                  <img src="${draftOrder.itemImg}" alt="" class="chat-ctx-thumb" />
                  <div class="min-w-0">
                    <div class="text-xs font-bold text-[#005BD9] truncate">${pl('Buyurtma biriktirildi', 'Прикреплён заказ')} #${esc(draftOrder.id)}</div>
                    <div class="text-xs text-[#334155] truncate">${esc(draftOrder.itemTitle)}</div>
                  </div>
                </div>
                <button type="button" onclick="acctClearDraftOrder()" class="chat-ctx-close" aria-label="${pl('Bekor qilish', 'Убрать')}">${ico('x', 'chat-ico-sm')}</button>
              </div>
            ` : ''}

            <form onsubmit="event.preventDefault(); acctSendChat();" class="chat-form">
              <input id="acct-chat-file" type="file" accept="image/*" class="hidden" onchange="acctHandleChatFile(this)" />
              <button type="button" onclick="acctToggleChatAttach()" aria-expanded="${ACCOUNT_STATE.chatAttachOpen}" aria-label="${pl('Buyurtma yoki rasm biriktirish', 'Прикрепить заказ или фото')}" class="chat-attach-btn">
                ${ico('plus', 'w-5 h-5')}
              </button>
              <input id="acct-chat-input" type="text" placeholder="${pl('Xabar yozing...', 'Напишите сообщение...')}" aria-label="${pl('Xabar yozish', 'Написать сообщение')}" class="chat-input" />
              <button type="submit" aria-label="${pl('Yuborish', 'Отправить')}" class="chat-send-btn">
                ${ico('send', 'w-4 h-4')}
              </button>
            </form>
          </div>
        ` : ''}
      </section>`;
  }

  function renderReviewsTab() {
    const mine = ACCOUNT_STATE.reviewsTab === 'mine';
    const pendingItems = [
      { title: 'HONOR X9e Pro 8/256GB Reddish Brown smartfoni', img: 'images/catalog/cat-honor-x9e-pro-0.webp' },
      { title: pl('Nikolas Sparks: Hayot qadri (Asaxiy Books)', 'Николас Спаркс: Спеши любить (Asaxiy Books)'), img: 'images/book-hayot-0.webp' },
    ];
    return `
      <section class="surface-card rounded-[22px] p-5 sm:p-6 space-y-5">
        <h1 class="acct-h1">${pl('Mening sharhlarim', 'Мои отзывы')}</h1>

        <div class="flex items-center gap-6 border-b border-[#EEF2F6]" role="tablist">
          <button type="button" role="tab" aria-selected="${mine}" onclick="acctSetReviewsTab('mine')" class="pb-3 text-sm font-bold border-b-2 transition-colors ${mine ? 'border-[#006BFF] text-[#0F172A]' : 'border-transparent text-[#64748B] hover:text-[#0F172A]'}">
            ${pl('Mening sharhlarim', 'Мои отзывы')} ${ACCOUNT_STATE.myReviews.length ? `(${ACCOUNT_STATE.myReviews.length})` : ''}
          </button>
          <button type="button" role="tab" aria-selected="${!mine}" onclick="acctSetReviewsTab('pending')" class="pb-3 text-sm font-bold border-b-2 transition-colors ${!mine ? 'border-[#006BFF] text-[#0F172A]' : 'border-transparent text-[#64748B] hover:text-[#0F172A]'}">
            ${pl('Sharhlar kutilmoqda', 'Ожидают отзыва')} (${pendingItems.length})
          </button>
        </div>

        ${mine ? (ACCOUNT_STATE.myReviews.length ? `
          <div class="space-y-3">
            ${ACCOUNT_STATE.myReviews.map(r => `
              <article class="p-4 rounded-2xl tn-neutral space-y-1.5">
                <div class="flex items-center justify-between gap-2">
                  <div class="text-sm font-bold text-[#0F172A]">${esc(r.title)}</div>
                  <span class="text-xs font-bold text-[#F59E0B]">${'★'.repeat(r.stars)}</span>
                </div>
                <p class="text-xs text-[#334155]">${esc(r.text)}</p>
                <div class="text-[11px] text-[#64748B]">${r.date}</div>
              </article>
            `).join('')}
          </div>
        ` : `
          <div class="py-10 px-4 rounded-2xl tn-neutral text-center space-y-3">
            <span class="w-12 h-12 rounded-2xl bg-white text-[#64748B] mx-auto flex items-center justify-center">${ico('star', 'w-6 h-6')}</span>
            <div class="text-sm font-bold text-[#0F172A]">${pl('Sizda hali hech qanday sharh yo‘q.', 'У вас пока нет ни одного отзыва.')}</div>
            <p class="text-xs text-[#64748B]">${pl('Xarid qilgan mahsulotlaringizni baholang va boshqa xaridorlarga yordam bering.', 'Оцените купленные товары и помогите другим покупателям.')}</p>
            <button type="button" onclick="acctSetReviewsTab('pending')" class="h-10 px-5 rounded-xl bg-[#006BFF] hover:bg-[#0052CC] text-white text-xs font-bold transition-colors">
              ${pl('Sharh qoldirish', 'Оставить отзыв')}
            </button>
          </div>
        `) : `
          <div class="space-y-3">
            ${pendingItems.map(p => `
              <div class="p-4 rounded-2xl tn-neutral flex items-center justify-between gap-4 flex-wrap">
                <div class="flex items-center gap-3 min-w-0">
                  <img src="${p.img}" alt="${esc(p.title)}" class="w-12 h-12 rounded-xl bg-white p-1 object-contain shrink-0" />
                  <div class="text-sm font-bold text-[#0F172A] truncate">${esc(p.title)}</div>
                </div>
                <button type="button" onclick="acctSubmitQuickReview('${esc(p.title)}', 5)" class="h-9 px-4 rounded-xl bg-[#006BFF] hover:bg-[#0052CC] text-white text-xs font-bold shrink-0">
                  ★★★★★ ${pl('Baholash', 'Оценить')}
                </button>
              </div>
            `).join('')}
          </div>
        `}
      </section>`;
  }

  function renderAccountModal() {
    const kind = ACCOUNT_STATE.modal;
    if (!kind) return '';
    const isSheet = isCompactMobile();
    const wrapCls = `acct-modal-backdrop${isSheet ? ' is-sheet' : ''}`;
    const sheetShell = (title, bodyHtml, footHtml) => `
      <div class="${wrapCls}" onclick="closeAccountModal()">
        <div class="acct-modal-box" onclick="event.stopPropagation()" role="dialog" aria-modal="true" aria-label="${esc(title)}">
          <div class="acct-sheet-grab" aria-hidden="true"></div>
          <div class="acct-sheet-head">
            <h2 class="acct-sheet-title">${title}</h2>
            <button type="button" onclick="closeAccountModal()" aria-label="${pl('Yopish', 'Закрыть')}" class="acct-sheet-close">${ico('x', 'w-4 h-4')}</button>
          </div>
          <div class="acct-sheet-body">${bodyHtml}</div>
          ${footHtml ? `<div class="acct-sheet-foot">${footHtml}</div>` : ''}
        </div>
      </div>`;

    if (kind === 'topup') {
      const initSum = 100000;
      return sheetShell(
        pl('Hisobni to‘ldirish', 'Пополнить баланс'),
        `
          <div class="space-y-3.5">
            <div class="p-3.5 rounded-2xl bg-[#F3F6FA] flex items-center justify-between gap-3">
              <span class="text-xs font-medium text-[#64748B]">${pl('Joriy balans', 'Текущий баланс')}</span>
              <span class="text-sm font-extrabold text-[#0F172A] tabular-nums">${formatPrice(ACCOUNT_STATE.balance)}</span>
            </div>
            <div>
              <span class="acct-field-lbl">${pl('Tezkor summa', 'Быстрый выбор суммы')}</span>
              <div class="acct-chip-row">
                ${[50000, 100000, 250000].map(sum => `
                  <button type="button" data-sum="${sum}" aria-pressed="${sum === initSum}" onclick="acctPickTopupSum(${sum})" class="acct-sum-chip ${sum === initSum ? 'is-active' : ''}">+${formatNum(sum)}</button>
                `).join('')}
              </div>
            </div>
            <form id="acct-topup-form" onsubmit="event.preventDefault(); acctTopupSubmit();" class="space-y-2">
              <label for="acct-topup-input" class="acct-field-lbl">${pl('To‘ldirish summasi (so‘m)', 'Сумма пополнения (сум)')}</label>
              <input id="acct-topup-input" type="number" inputmode="numeric" min="1000" step="1000" value="${initSum}" oninput="const v=Number(this.value||0);const c=document.getElementById('acct-topup-cta-sum');if(c)c.textContent=v>=1000?formatPrice(v):'';document.querySelectorAll('.acct-sum-chip[data-sum]').forEach(b=>{const on=Number(b.dataset.sum)===v;b.classList.toggle('is-active',on);b.setAttribute('aria-pressed',String(on));})" aria-label="${pl('Summa', 'Сумма')}" class="acct-input font-bold tabular-nums" />
              <div class="text-xs text-[#64748B]">${pl('Uzcard · Humo · Visa · MasterCard orqali komissiyasiz', 'Через Uzcard · Humo · Visa · MasterCard без комиссии')}</div>
            </form>
          </div>
        `,
        `<button type="submit" form="acct-topup-form" class="acct-sheet-cta"><span>${pl('To‘ldirish', 'Пополнить')}</span><span id="acct-topup-cta-sum" class="tabular-nums opacity-90">${formatPrice(initSum)}</span></button>`
      );
    }

    if (kind === 'coupon') {
      return sheetShell(
        pl('Kuponni faollashtirish', 'Активировать купон'),
        `
          <form id="acct-coupon-form" onsubmit="acctCouponSubmit(event)" class="space-y-3.5">
            <p class="text-xs leading-5 text-[#64748B]">${pl('Promokod yoki sovg‘a kuponini kiriting — bonus ballari darhol hisobingizga tushadi.', 'Введите промокод или подарочный купон — бонусные баллы сразу зачислятся на счёт.')}</p>
            <div>
              <label for="acct-coupon-input" class="acct-field-lbl">${pl('Kupon yoki promokod', 'Купон или промокод')}</label>
              <input id="acct-coupon-input" type="text" placeholder="ASAXIY2026" value="ASAXIY2026" autocomplete="off" class="acct-input font-bold uppercase tracking-wide" />
            </div>
            <div class="flex items-center gap-2 flex-wrap">
              <span class="text-xs text-[#64748B]">${pl('Namuna:', 'Пример:')}</span>
              <button type="button" onclick="const i=document.getElementById('acct-coupon-input');if(i){i.value='ASAXIY2026';i.focus();}" class="h-7 px-2.5 rounded-full bg-[#EAF3FF] text-[#005BD9] text-xs font-bold">ASAXIY2026</button>
              <button type="button" onclick="const i=document.getElementById('acct-coupon-input');if(i){i.value='BOOKS2026';i.focus();}" class="h-7 px-2.5 rounded-full bg-[#EAF3FF] text-[#005BD9] text-xs font-bold">BOOKS2026</button>
            </div>
          </form>
        `,
        `<button type="submit" form="acct-coupon-form" class="acct-sheet-cta">${pl('Faollashtirish', 'Активировать')}</button>`
      );
    }

    if (kind === 'addresses') {
      return sheetShell(
        pl('Mening manzillarim', 'Мои адреса'),
        `
          <div class="space-y-4">
            <div class="space-y-2.5">
              ${ACCOUNT_STATE.addresses.map((a, idx) => `
                <div class="p-3.5 rounded-2xl bg-[#F3F6FA] flex items-start justify-between gap-2.5">
                  <div class="min-w-0">
                    <div class="flex items-center gap-2 flex-wrap">
                      <span class="text-xs font-bold text-[#005BD9]">${esc(a.label || `${pl('Manzil', 'Адрес')} ${idx + 1}`)}</span>
                      ${idx === 0 ? `<span class="px-2 py-0.5 rounded-full bg-[#EDF8F6] text-[#00756F] text-[10.5px] font-bold">${pl('Asosiy', 'Основной')}</span>` : ''}
                    </div>
                    <div class="text-sm leading-5 text-[#0F172A] mt-1">${esc(state.lang === 'ru' ? a.textRu : a.textUz)}</div>
                  </div>
                  ${ACCOUNT_STATE.addresses.length > 1 ? `<button type="button" onclick="acctRemoveAddress('${a.id}')" aria-label="${pl('O‘chirish', 'Удалить')}" class="w-9 h-9 rounded-xl text-[#64748B] hover:text-[#C2410C] hover:bg-[#FFF1E6] inline-flex items-center justify-center shrink-0">${ico('trash', 'w-4 h-4')}</button>` : ''}
                </div>
              `).join('')}
            </div>
            <form id="acct-addr-form" onsubmit="acctAddAddress(event)" class="space-y-3 pt-3.5 border-t border-[#EEF2F6]">
              <div class="text-xs font-bold text-[#0F172A]">+ ${pl('Yangi manzil qo‘shish', 'Добавить новый адрес')}</div>
              <div>
                <label for="acct-new-addr-lbl" class="acct-field-lbl">${pl('Manzil nomi', 'Название адреса')}</label>
                <input id="acct-new-addr-lbl" type="text" placeholder="${pl('Masalan: Uy, Ofis', 'Например: Дом, Офис')}" class="acct-input" />
              </div>
              <div>
                <label for="acct-new-addr-txt" class="acct-field-lbl">${pl('To‘liq manzil', 'Полный адрес')}</label>
                <input id="acct-new-addr-txt" type="text" required placeholder="${pl('Toshkent sh., Chilonzor t., Gavhar 124', 'г. Ташкент, Чиланзарский р-н, Гавхар 124')}" class="acct-input" />
              </div>
            </form>
          </div>
        `,
        `<button type="submit" form="acct-addr-form" class="acct-sheet-cta">${pl('Manzilni saqlash', 'Сохранить адрес')}</button>`
      );
    }

    return sheetShell(
      pl('Shaxsiy ma’lumotlar', 'Личные данные'),
      `
        <form id="acct-edit-form" onsubmit="acctEditSubmit(event)" class="space-y-3">
          <div class="acct-field-grid">
            <label class="block">
              <span class="acct-field-lbl">${pl('Ism va familiya', 'Имя и фамилия')}</span>
              <input id="acct-edit-name" type="text" required value="${esc(ACCOUNT_STATE.fullName)}" class="acct-input" />
            </label>
            <label class="block">
              <span class="acct-field-lbl">${pl('Telefon raqami', 'Номер телефона')}</span>
              <input id="acct-edit-phone" type="tel" inputmode="tel" required value="${esc(ACCOUNT_STATE.phone)}" class="acct-input tabular-nums" />
            </label>
          </div>
          <div class="acct-field-grid is-pair">
            <label class="block">
              <span class="acct-field-lbl">${pl('Pasport seriyasi', 'Серия паспорта')}</span>
              <input id="acct-edit-pass" type="text" value="${ACCOUNT_STATE.passport === '—' ? '' : esc(ACCOUNT_STATE.passport)}" placeholder="AD1234567" class="acct-input uppercase" />
            </label>
            <label class="block">
              <span class="acct-field-lbl">${pl('Tug‘ilgan kun', 'Дата рождения')}</span>
              <input id="acct-edit-birth" type="text" value="${esc(ACCOUNT_STATE.birthDate)}" class="acct-input tabular-nums" />
            </label>
          </div>
          <div class="acct-field-grid">
            <label class="block">
              <span class="acct-field-lbl">Email</span>
              <input id="acct-edit-email" type="email" value="${ACCOUNT_STATE.email === '—' ? '' : esc(ACCOUNT_STATE.email)}" placeholder="name@mail.uz" class="acct-input" />
            </label>
            <label class="block">
              <span class="acct-field-lbl">${pl('Jins', 'Пол')}</span>
              <select id="acct-edit-gender" class="acct-input">
                <option value="Erkak" ${ACCOUNT_STATE.gender !== 'Ayol' ? 'selected' : ''}>${pl('Erkak', 'Мужской')}</option>
                <option value="Ayol" ${ACCOUNT_STATE.gender === 'Ayol' ? 'selected' : ''}>${pl('Ayol', 'Женский')}</option>
              </select>
            </label>
          </div>
          <label class="block">
            <span class="acct-field-lbl">${pl('Asosiy manzil', 'Основной адрес')}</span>
            <input id="acct-edit-addr" type="text" value="${esc(state.lang === 'ru' ? ACCOUNT_STATE.addressRu : ACCOUNT_STATE.addressUz)}" class="acct-input" />
          </label>
          <label class="block">
            <span class="acct-field-lbl">${pl('Ish manzili', 'Рабочий адрес')}</span>
            <input id="acct-edit-work" type="text" value="${esc(ACCOUNT_STATE.workAddress)}" placeholder="${pl('Ixtiyoriy', 'Необязательно')}" class="acct-input" />
          </label>
        </form>
      `,
      `<button type="submit" form="acct-edit-form" class="acct-sheet-cta">${pl('O‘zgarishlarni saqlang', 'Сохранить изменения')}</button>`
    );
  }

  window.renderAccountOverlay = function renderAccountOverlay() {
    return renderAccountModal();
  };

  function renderMobileProfileHub() {
    const isInvestor = state.userMode === 'investor';
    const plusActive = hasPlus();
    const ordersCount = ACCOUNT_STATE.orders.length;
    const activeOrder = ACCOUNT_STATE.orders.find(o => o.status === 'active');

    const quickTiles = [
      { id: 'orders', icon: 'package', label: pl('Buyurtmalar', 'Заказы'), badge: ordersCount > 0 ? String(ordersCount) : '' },
      { id: 'installments', icon: 'calendar', label: pl('Bo‘lib to‘lash', 'Рассрочка'), badge: '' },
      { id: 'library', icon: 'library', label: pl('Kutubxona', 'Книги'), badge: '' },
      { id: 'reviews', icon: 'star', label: pl('Sharhlarim', 'Отзывы'), badge: '' },
    ];

    const moneyRows = [
      { icon: 'wallet', label: pl('Balans', 'Баланс'), val: formatPrice(ACCOUNT_STATE.balance), fn: "openAccountModal('topup')" },
      { icon: 'gift', label: pl('Bonuslar', 'Бонусы'), val: `${formatNum(ACCOUNT_STATE.points)} ${pl('ball', 'бал.')}`, fn: "openAccountModal('coupon')" },
      { icon: 'plusBadge', label: 'Asaxiy Plus', val: isInvestor ? pl('Bepul', 'Бесплатно') : plusActive ? pl('Faol', 'Активен') : pl('Ulanish', 'Подключить'), valCls: isInvestor ? 'text-[#00756F]' : 'text-[#5B21B6]', fn: "setAccountTab('plus')" },
      { icon: 'receipt', label: pl('To‘lovlar tarixi', 'История платежей'), fn: "setAccountTab('payments')" },
    ];

    const dataRows = [
      { icon: 'user', label: pl('Shaxsiy ma’lumotlar', 'Личные данные'), fn: "setAccountTab('profile')" },
      { icon: 'mapPin', label: pl('Manzillarim', 'Мои адреса'), val: String(ACCOUNT_STATE.addresses.length), fn: "openAccountModal('addresses')" },
      { icon: 'shieldCheck', label: pl('«El-yurt ishonchi» statusi', 'Статус «Эл-юрт ишончи»'), fn: "setAccountTab('elyurt')" },
    ];

    return `
      <!-- 1. Profil tepasi + chat tugmasi (Band #62) -->
      <div class="mp-top-head">
        <h1 class="text-2xl leading-8 font-bold text-[#0F172A] tracking-[-0.02em]">${pl('Profil', 'Профиль')}</h1>
        <button type="button" onclick="setAccountTab('chat')" aria-label="${pl('Yordam chati', 'Чат поддержки')}" class="w-11 h-11 rounded-xl bg-white text-[#006BFF] inline-flex items-center justify-center shadow-xs">
          ${ico('messageSquare', 'w-5 h-5')}
        </button>
      </div>

      <!-- 2. Ism va telefon (48px+ ixcham qator) -->
      <section class="surface-card mp-hero">
        <div class="flex items-center gap-3 min-w-0">
          <span class="mp-avatar ${plusActive ? 'pl-avatar' : ''}">${esc(ACCOUNT_STATE.firstName.charAt(0).toUpperCase())}</span>
          <div class="min-w-0">
            <div class="text-base leading-6 font-bold text-[#0F172A] flex items-center gap-1.5">
              <span class="truncate">${esc(ACCOUNT_STATE.fullName)}</span>
              ${isInvestor ? HAVASKOR_MEDALLION(15) : ''}
            </div>
            <div class="text-xs leading-4 text-[#64748B] truncate mt-0.5">${esc(ACCOUNT_STATE.phone)}</div>
          </div>
        </div>
        <button type="button" onclick="openAccountModal('edit')" aria-label="${pl('Profilni tahrirlash', 'Редактировать профиль')}" class="w-11 h-11 rounded-xl bg-[#EEF2F7] text-[#475569] inline-flex items-center justify-center shrink-0">
          ${ico('pen', 'w-4 h-4')}
        </button>
      </section>

      <!-- 3. Faol buyurtma kartasi: ism ostida birinchi (Band #62) -->
      ${activeOrder ? `
        <button type="button" onclick="openAccountOrdersFilter('active')" class="surface-card mp-order-card text-left w-full">
          <div class="flex items-center gap-3">
            <img src="${activeOrder.itemImg}" alt="${esc(activeOrder.itemTitle)}" class="w-14 h-14 rounded-xl bg-[#F8FAFC] p-1.5 object-contain mix-blend-multiply shrink-0" />
            <div class="min-w-0 flex-1">
              <div class="text-xs leading-4 font-bold text-[#005BD9]">${pl('Yo‘lda', 'В пути')}</div>
              <div class="text-sm leading-5 font-bold text-[#0F172A] truncate mt-0.5">${pl('23-dekabr kuni yetib keladi', 'Доставим 23 декабря')}</div>
              <div class="text-xs leading-4 text-[#64748B] truncate">${esc(activeOrder.itemTitle)}</div>
            </div>
            ${ico('chevronRight', 'w-5 h-5 text-[#94A3B8] shrink-0')}
          </div>
          ${renderOrderTracker(2)}
        </button>
      ` : ''}

      <!-- 4. Xaridlarim: 4 ta asosiy bo‘lim (Band #63) -->
      <div>
        <div class="mp-group-title">${pl('Xaridlarim', 'Мои покупки')}</div>
        <nav class="mp-quick-grid" aria-label="${pl('Xaridlarim', 'Мои покупки')}">
          ${quickTiles.map(t => `
            <button type="button" onclick="setAccountTab('${t.id}')" class="surface-card mp-quick-tile">
              <span class="mp-quick-ico">
                ${ico(t.icon, 'w-5 h-5')}
                ${t.badge ? `<span class="mp-quick-badge">${t.badge}</span>` : ''}
              </span>
              <span class="mp-quick-lbl">${t.label}</span>
            </button>
          `).join('')}
        </nav>
      </div>

      <!-- 5. Pul va bonuslar (Band #63) -->
      <div>
        <div class="mp-group-title">${pl('Pul va bonuslar', 'Деньги и бонусы')}</div>
        <div class="surface-card mp-group">
          ${moneyRows.map(r => `
            <button type="button" onclick="${r.fn}" class="mp-row">
              <span class="mp-row-left">
                <span class="mp-row-ico">${r.icon === 'plusBadge' ? plusBadge(18, true) : ico(r.icon, 'w-5 h-5')}</span>
                <span class="truncate">${r.label}</span>
              </span>
              <span class="inline-flex items-center gap-2 shrink-0">
                ${r.val ? `<span class="mp-row-val ${r.valCls || ''}">${r.val}</span>` : ''}
                ${ico('chevronRight', 'w-4 h-4 text-[#94A3B8]')}
              </span>
            </button>
          `).join('')}
        </div>
      </div>

      <!-- 6. Ma’lumotlarim (Band #63) -->
      <div>
        <div class="mp-group-title">${pl('Ma’lumotlarim', 'Мои данные')}</div>
        <div class="surface-card mp-group">
          ${dataRows.map(r => `
            <button type="button" onclick="${r.fn}" class="mp-row">
              <span class="mp-row-left">
                <span class="mp-row-ico">${ico(r.icon, 'w-5 h-5')}</span>
                <span class="truncate">${r.label}</span>
              </span>
              ${ico('chevronRight', 'w-4 h-4 text-[#94A3B8] shrink-0')}
            </button>
          `).join('')}
        </div>
      </div>

      <!-- 7. Yordam va sozlamalar (Band #63–#64: Taqqoslash va Tavsiyalar yo‘q) -->
      <div>
        <div class="mp-group-title">${pl('Yordam va sozlamalar', 'Помощь и настройки')}</div>
        <div class="surface-card mp-group">
          <button type="button" onclick="setAccountTab('chat')" class="mp-row">
            <span class="mp-row-left">
              <span class="mp-row-ico">${ico('messageSquare', 'w-5 h-5')}</span>
              <span>${pl('Yordam chati', 'Чат поддержки')}</span>
            </span>
            ${ico('chevronRight', 'w-4 h-4 text-[#94A3B8] shrink-0')}
          </button>
          <div class="p-3 border-t border-[#F1F5F9]">
            <div class="acct-lang-row">
              <span class="inline-flex items-center gap-2.5 text-sm font-medium text-[#0F172A]">
                ${ico('globe', 'w-5 h-5 text-[#006BFF]')}
                <span>${pl('Til', 'Язык')}</span>
              </span>
              <div class="inline-flex items-center gap-1" role="group" aria-label="${pl('Interfeys tili', 'Язык интерфейса')}">
                <button type="button" translate="no" lang="uz" onclick="setLang('uz')" aria-pressed="${state.lang !== 'ru'}" class="acct-lang-pill ${state.lang !== 'ru' ? 'is-active' : ''}">O‘zbekcha</button>
                <button type="button" translate="no" lang="ru" onclick="setLang('ru')" aria-pressed="${state.lang === 'ru'}" class="acct-lang-pill ${state.lang === 'ru' ? 'is-active' : ''}">Русский</button>
              </div>
            </div>
          </div>
          <button type="button" onclick="logoutAccount()" class="mp-row border-t border-[#F1F5F9]" style="color:#C2410C">
            <span class="mp-row-left">
              <span class="mp-row-ico" style="color:#C2410C">${ico('logOut', 'w-5 h-5')}</span>
              <span>${pl('Chiqish', 'Выйти')}</span>
            </span>
          </button>
        </div>
      </div>`;
  }

  window.renderAccountPage = function renderAccountPage() {
    const isMobile = isCompactMobile();
    const rawTab = state.accountTab === 'overview' ? 'profile' : (state.accountTab || (isMobile ? 'hub' : 'orders'));
    const tab = !isMobile && rawTab === 'hub' ? 'orders' : rawTab;

    // 4 ta mantiqiy guruh (Band #63, #74: har bir menyu o‘z mustaqil sahifasiga ega)
    const navGroups = [
      {
        title: pl('Xaridlarim', 'Мои покупки'),
        items: [
          { id: 'orders', icon: 'package', label: pl('Buyurtmalar', 'Заказы'), badge: String(ACCOUNT_STATE.orders.length) },
          { id: 'installments', icon: 'calendar', label: pl('Bo‘lib to‘lash', 'Рассрочка') },
          { id: 'library', icon: 'library', label: pl('Kutubxona', 'Библиотека') },
          { id: 'reviews', icon: 'star', label: pl('Sharhlarim', 'Мои отзывы') },
        ],
      },
      {
        title: pl('Pul va bonuslar', 'Деньги и бонусы'),
        items: [
          { id: 'balance', icon: 'wallet', label: pl('Balans va bonuslar', 'Баланс и бонусы') },
          { id: 'plus', icon: 'plusBadge', label: 'Asaxiy Plus' },
          { id: 'payments', icon: 'receipt', label: pl('To‘lovlar tarixi', 'История платежей') },
        ],
      },
      {
        title: pl('Ma’lumotlarim', 'Мои данные'),
        items: [
          { id: 'profile', icon: 'user', label: pl('Shaxsiy ma’lumotlar', 'Личные данные') },
          { id: 'addresses', icon: 'mapPin', label: pl('Manzillarim', 'Мои адреса'), fn: "openAccountModal('addresses')" },
          { id: 'elyurt', icon: 'shieldCheck', label: pl('«El-yurt ishonchi» statusi', 'Статус «Эл-юрт ишончи»') },
        ],
      },
      {
        title: pl('Yordam', 'Помощь'),
        items: [
          { id: 'chat', icon: 'messageSquare', label: pl('Yordam chati', 'Чат поддержки') },
        ],
      },
    ];
    const flatNav = navGroups.flatMap(g => g.items);

    const panels = {
      balance: renderBalanceTab,
      profile: renderProfileTab,
      overview: renderProfileTab,
      plus: renderPlusTab,
      elyurt: renderElYurtTab,
      orders: renderOrdersTab,
      library: renderLibraryTab,
      recommendations: renderRecommendationsTab,
      payments: renderPaymentsTab,
      installments: renderInstallmentsTab,
      chat: renderChatTab,
      reviews: renderReviewsTab,
    };

    if (isMobile) {
      if (tab === 'chat') {
        return `<main class="acct-is-mobile">${renderChatTab()}</main>`;
      }
      const isHub = tab === 'hub';
      const activeMeta = flatNav.find(n => n.id === tab);
      const subTitle = activeMeta ? activeMeta.label : pl('Profil', 'Профиль');
      return `
        <main class="acct-is-mobile px-4 py-3 pb-8 space-y-3.5">
          ${isHub ? renderMobileProfileHub() : `
            <div class="mp-sub-bar">
              <button type="button" onclick="setAccountTab('hub')" class="mp-back-btn" aria-label="${pl('Profilga qaytish', 'Назад в профиль')}">
                ${ico('chevronLeft', 'w-5 h-5')}
                <span>${pl('Profil', 'Профиль')}</span>
              </button>
              <h1 class="mp-sub-title">${subTitle}</h1>
            </div>
            <div class="min-w-0 space-y-3.5">
              ${(panels[tab] || renderOrdersTab)()}
            </div>
          `}
        </main>`;
    }

    const panelHtml = (panels[tab] || renderOrdersTab)();

    return `
      <main class="max-w-[1370px] mx-auto px-4 lg:px-6 py-5 pb-16 space-y-4">
        <nav aria-label="Breadcrumb" class="flex items-center gap-1.5 text-xs text-[#64748B]">
          <button type="button" onclick="openHomePage()" class="hover:text-[#005BD9]">${pl('Bosh sahifa', 'Главная')}</button>
          <span class="text-slate-300">/</span>
          <span class="text-[#0F172A] font-semibold">${pl('Profil', 'Профиль')}</span>
        </nav>

        <div class="acct-shell">
          <aside class="surface-card acct-sidebar">
            <div class="acct-side-profile">
              <span class="mp-avatar ${hasPlus() ? 'pl-avatar' : ''}">${esc(ACCOUNT_STATE.firstName.charAt(0).toUpperCase())}</span>
              <div class="min-w-0">
                <div class="text-sm font-bold text-[#0F172A] truncate">${esc(ACCOUNT_STATE.fullName)}</div>
                <div class="text-xs text-[#64748B] truncate">${esc(ACCOUNT_STATE.phone)}</div>
              </div>
            </div>

            <nav class="acct-side-nav" aria-label="${pl('Profil bo‘limlari', 'Разделы профиля')}">
              ${navGroups.map(g => `
                <div class="acct-side-grp">
                  <div class="acct-side-grp-lbl">${g.title}</div>
                  ${g.items.map(n => {
                    const isAct = !n.fn && tab === n.id;
                    return `
                      <button type="button" onclick="${n.fn || `setAccountTab('${n.id}')`}" aria-current="${isAct ? 'page' : 'false'}" class="acct-side-btn ${isAct ? 'is-active' : ''}">
                        <span class="acct-side-btn-left">
                          ${n.icon === 'plusBadge' ? plusBadge(20, true) : ico(n.icon, 'w-5 h-5')}
                          <span class="truncate">${n.label}</span>
                        </span>
                        ${n.badge ? `<span class="acct-side-badge">${n.badge}</span>` : ''}
                      </button>`;
                  }).join('')}
                </div>
              `).join('')}
            </nav>
            <div class="hdr-pm-div" style="margin:8px 6px"></div>
            <button type="button" onclick="logoutAccount()" class="acct-logout-btn">
              ${ico('logOut', 'w-5 h-5')}
              <span>${pl('Chiqish', 'Выйти')}</span>
            </button>
          </aside>

          <div class="min-w-0">
            ${panelHtml}
          </div>
        </div>
      </main>`;
  };
})();
