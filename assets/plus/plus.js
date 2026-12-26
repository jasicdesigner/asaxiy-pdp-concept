// Membership is separate from the investor-only installment rate.
const plusPlans = [{days:30, price:29900}, {days:365, price:299000}];
const membership = {plan:0, renewal:false, started:Date.now()};
const pl = (uz,ru) => state.lang === 'ru' ? ru : uz;
const hasPlus = () => state.userMode === 'plus' || state.userMode === 'investor';
const plusBadge = (h=20, short=false) => `<img class="${short?'pl-star':'pl-badge'}" src="assets/plus/${short?'star':'plus'}.svg" style="height:${h}px" alt="${short?'':'Plus'}">`;
const plusEnd = () => new Date(membership.started + 86400000 * plusPlans[membership.plan].days).toLocaleDateString('ru-RU');
const includedInPlus = item => hasPlus() && item.digital;
const plusBook = item => item.bundleId ? item.bundleId==='b-bk-1' : (item.productKey||item.pdpKey)==='book' && (item.id||item.key)!=='home-book-bookmark';
const reward = (sum, book=false) => Math.round(sum*(book?5:2)/100);
const plusArt = '<img class="pl-art" src="assets/plus/medallion.svg" alt="">';
const plArrow = () => ico('chevronRight','w-4 h-4');
const plInfo = () => state.userMode==='investor' ? pl('Asaxiy Invest orqali','От Asaxiy Invest') : hasPlus() ? pl('Obuna faol','Подписка активна') : pl('Obuna bo‘lish','Подключить');
function plusHome(){
  const active=hasPlus(), inv=state.userMode==='investor';
  const title=inv ? pl('Plus sizga sovg‘a','Plus в подарок') : active ? pl('Bepul yetkazib berish va 5% gacha keshbek','Бесплатная доставка и до 5% кешбэка') : pl('Asaxiy Plus bilan ko‘proq tejang','Экономьте с Asaxiy Plus');
  const subtitle=inv ? pl('Investor sifatida Plus sizga avtomatik ulandi. Qo‘shimcha to‘lov yo‘q.','Plus подключён автоматически благодаря Asaxiy Invest. Без доплат.') : active ? pl('Asaxiy Books’da elektron va audiokitoblar ham obunangizga kiradi.','Электронные и аудиокниги в Asaxiy Books тоже входят в подписку.') : pl('Bepul yetkazib berish, 5% gacha keshbek va Asaxiy Books. Oyiga 29 900 so‘m.','Бесплатная доставка, до 5% кешбэка и Asaxiy Books за 29 900 сум в месяц.');
  return `${plusArt}<div class="pl-copy"><span>${plusBadge(isCompactMobile()?18:23)} ${plInfo()}</span><h1>${title}</h1><p>${subtitle}</p>
    <button onclick="openPlus()">${active?pl('Imtiyozlarim','Мои преимущества'):pl('Tarifni tanlash','Выбрать тариф')} ${ico('arrowRight','w-4 h-4')}</button></div>`;
}
// One estimate per order. Future credit never changes the payable total.
function orderBenefits(){
  let lines, installment=false, investorDiscount=0;
  if(state.page==='cart'){
    const totals=getCartTotals();
    lines=totals.selected;
    installment=state.cartTab==='installment';
    if(installment && state.userMode==='investor' && totals.count){
      const total=inv=>calcAsaxiyInstallment(totals.finalSum,state.cartMonths,inv).total;
      investorDiscount=Math.max(0,total(false)-total(true));
    }
  }else if(state.page==='detail'){
    const item=compactItems.get(state.catalogId);
    if(!item)return null;
    lines=[{...item,qty:1}];
  }else if(state.page==='product'){
    if(PRODUCTS[state.productKey].outOfStock)return null;
    const p=getPricing();
    lines=[{productKey:state.productKey,price:p.price,digital:p.isDigital,qty:1}];
    installment=!p.isDigital && state.buyMode==='installment';
    if(installment){
      const offer=getSelectedInstallmentOffer();
      if(offer.isInvestorDiscounted)investorDiscount=offer.activeInstallmentSaving;
    }
  }else return null;
  if(!lines.length)return null;
  const physical=lines.filter(i=>!i.digital);
  // Digital access replaces the purchase when Plus is activated.
  const subtotal=physical.reduce((sum,i)=>sum+i.price*i.qty,0);
  const shipping=physical.length && subtotal<1000000 ? getDeliveryZone().courierCost : 0;
  const credit=book=>installment?0:physical.reduce((sum,i)=>sum+(plusBook(i)===book?reward(i.price,book)*i.qty:0),0);
  const books=credit(true),goods=credit(false);
  return {books,goods,shipping,installment,investorDiscount,value:books+goods+shipping,
    digital:physical.length!==lines.length,physical:physical.length>0};
}
function plusOffer(){
  const b=orderBenefits();
  if(!b || b.installment)return '';
  const active=hasPlus(),credit=b.books+b.goods;
  const pctLabel=b.books && b.goods ? '2–5%' : (b.books ? '5%' : '2%');
  const joinCta=`<span class="pl-benefit-cta">${pl('Ulash','Подключить')}${plArrow()}</span>`;
  const upsellIco=ico('plusStar','pl-upsell-ico');
  if(b.digital && !b.physical){
    return `<button type="button" class="pl-benefit is-upsell" onclick="openPlus()">
      ${upsellIco}<span class="pl-benefit-text">${pl('Plus bilan bepul','С Plus бесплатно')}</span>${joinCta}</button>`;
  }
  if(!credit)return '';
  if(active){
    const label=pl(`Sizga <b>+${formatPrice(credit)}</b> keshbek`,`Вам <b>+${formatPrice(credit)}</b> кешбэка`);
    return `<button type="button" class="pl-benefit is-active" onclick="openPlus()">
      ${plusBadge(16,true)}<span class="pl-benefit-text">${label}</span><em class="pl-benefit-pct">${pctLabel}</em>${plArrow()}</button>`;
  }
  return `<button type="button" class="pl-benefit is-upsell" onclick="openPlus()">
    ${upsellIco}<span class="pl-benefit-text">${pl('Plus bilan keshbek oling','Получайте кешбэк с Plus')}</span>${joinCta}</button>`;
}
function plusReadLabel(){return state.selectedFormat==='audio'?pl('Ilovada tinglash','Слушать в приложении'):pl('Ilovada o‘qish','Читать в приложении')}
function plusDigitalCard(){
  return `<section class="pl-digital"><button type="button" class="pl-digital-pill" onclick="openPlus()">${plusBadge(16,true)}<span>Asaxiy Plus</span></button>
    <h2>${pl('Obunangizga kiradi','Входит в подписку')}</h2>
    <p>${pl('Asaxiy Books ilovasiga shu hisob bilan kiring. Obuna faol bo‘lgan davrda kitobdan bepul foydalanasiz.','Войдите в Asaxiy Books с этим же аккаунтом. Книга доступна бесплатно, пока действует подписка.')}</p>
    <button class="pl-primary" onclick="openPlus('books')">${ico(state.selectedFormat==='audio'?'headphones':'book','w-5 h-5')} ${plusReadLabel()}</button>
    <button class="pl-quiet" onclick="openPlus()">${pl('Obuna tafsilotlari','О подписке')}</button></section>`;
}
function plusRow(icon,title,sub,action=''){
  const tag=!action?'div':action.startsWith('https:')||action.startsWith('tel:')?'a':'button';
  const attr=tag==='a'?`href="${action}" target="_blank" rel="noopener"`:tag==='button'?`onclick="${action}"`:'';
  return `<${tag} class="pl-row" ${attr}><i>${featureIcon(icon)}</i><span>${title}<small>${sub}</small></span>${action?plArrow():''}</${tag}>`;
}
function plusBenefits(){
  const active=hasPlus();
  return plusRow('truck',pl('Bepul yetkazib berish','Бесплатная доставка'),pl('O‘zbekiston bo‘ylab, buyurtma soni cheklanmagan','По Узбекистану без ограничения числа заказов'))+
    plusRow('wallet',pl('5% gacha keshbek','До 5% кешбэка'),pl('Kitoblarga 5%, boshqa tovarlarga 2%','5% за книги, 2% за остальные товары'))+
    plusRow('headphones','Asaxiy Books',pl('Ilovada elektron va audiokitoblar','Электронные и аудиокниги в приложении'),active?"openPlus('books')":"")+
    plusRow('phone',pl('Ustuvor yordam','Приоритетная поддержка'),'+998 71 200 01 05',active?'tel:+998712000105':'');
}
function plusTariffs(){
  return `<div class="pl-plans">${plusPlans.map((p,i)=>`<button aria-pressed="${membership.plan===i}" onclick="membership.plan=${i};openPlus('plans',${i})">${i?pl('Yillik','Годовая'):pl('Oylik','Месячная')} ${i?'<em>−17%</em>':''}<strong>${formatPrice(p.price)}</strong>${p.days} ${pl('kun','дней')}</button>`).join('')}</div>
    <button class="pl-primary" onclick="openPlus('confirm')">${pl('Davom etish','Продолжить')} · ${formatPrice(plusPlans[membership.plan].price)}</button>
    <button class="pl-quiet" onclick="plusInvest()">${pl('Investorlarga Plus bepul','Для инвесторов Plus бесплатно')}</button>`;
}
function plusInvest(){document.getElementById('plus-dialog').close();openInvestModal()}
function plusToggle(){
  if(state.userMode!=='plus')return;
  membership.renewal=!membership.renewal;
  openPlus('account','switch');
}
function activatePlus(){
  if(hasPlus())return openPlus();
  membership.started=Date.now();
  membership.renewal=false;
  state.userMode='plus';
  refreshMembership();
  openPlus('success');
}
function refreshMembership(){
  state.profileMenuOpen=false;
  renderApp();
}
function openPlus(view='account',focus){
  const dialog=document.getElementById('plus-dialog'),active=hasPlus(),inv=state.userMode==='investor', plan=plusPlans[membership.plan];
  if(active && ['plans','confirm'].includes(view))view='account';
  if(!active && view!=='confirm')view='plans';
  if(state.profileMenuOpen){state.profileMenuOpen=false;renderApp()}
  const close=`<button class="pl-close" aria-label="${pl('Yopish','Закрыть')}" onclick="this.closest('dialog').close()">${ico('x','w-5 h-5')}</button>`;
  const back=`<button class="pl-quiet" onclick="openPlus()">${pl('Orqaga','Назад')}</button>`;
  let title=pl('Asaxiy Plus faol','Asaxiy Plus активен'), sub=inv?pl('Asaxiy Invest orqali avtomatik ulandi','Подключено автоматически через Asaxiy Invest'):`${membership.plan?pl('Yillik','Годовая'):pl('Oylik','Месячная')} · ${formatPrice(plan.price)}`,body='';
  if(view==='books'){
    title='Asaxiy Books';sub=pl('Elektron va audiokitoblar obunangizga kiradi','Электронные и аудиокниги входят в подписку');
    body=plusRow('library',pl('Shu hisob bilan ilovaga kiring','Войдите с тем же аккаунтом'),pl('Kitobni topib, «O‘qish» yoki «Tinglash»ni tanlang.','Найдите книгу и нажмите «Читать» или «Слушать».'))+
    plusRow('book',pl('Asaxiy Books kutubxonasini ochish','Открыть библиотеку Asaxiy Books'),pl('Elektron va audiokitoblarni shu yerda sinab ko‘ring','Откройте электронные и аудиокниги прямо здесь'),"document.getElementById('plus-dialog')?.close();openShelf()")+
    plusRow('smartphone',pl('Mobil ilovalar (Android · iOS)','Мобильные приложения (Android · iOS)'),pl('Asaxiy Books va Asaxiy Market tafsilotlari','Подробнее о Asaxiy Books и Asaxiy Market'),"document.getElementById('plus-dialog')?.close();openInfoPage('apps')")+back;
  }else if(view==='confirm'){
    title=pl('Obunani tasdiqlash','Подтверждение');sub=`${plan.days} ${pl('kun','дней')} · ${formatPrice(plan.price)}`;
    body=plusRow('creditCard',pl('Bir martalik to‘lov','Разовый платёж'),pl('Avtomatik to‘lov o‘chiq. Uni kabinetda yoqishingiz mumkin.','Автоплатёж выключен. Включить его можно в личном кабинете.'))+
      `<p class="pl-caption">${pl('Bu sinov rejimi. Kartangizdan pul yechilmaydi.','Деморежим. Деньги с карты не спишутся.')} <button type="button" style="color:#005BD9;text-decoration:underline;font-weight:600" onclick="document.getElementById('plus-dialog')?.close();openInfoPage('plus-oferta')">${pl('Ommaviy oferta','Публичная оферта')}</button></p><button class="pl-primary" onclick="activatePlus()">${pl('Faollashtirish','Активировать')} · ${formatPrice(plan.price)}</button>${back}`;
  }else if(!active){
    title=pl('Asaxiy Plus obunasi','Подписка Asaxiy Plus');sub=pl('Tarifni tanlang','Выберите тариф');
    body=plusTariffs()+plusBenefits();
  }else{
    if(view==='success') title=pl('Plus faollashdi','Plus подключён');
    body=inv ? `<div class="pl-plan invest"><div><strong>${pl('Investor imtiyozi','Привилегия инвестора')}</strong>${pl('Plus uchun alohida to‘lov olinmaydi.','Отдельной платы за Plus нет.')}</div>${HAVASKOR_MEDALLION(28)}</div>` :
      `<div class="pl-plan"><div><strong>${pl('Avtomatik to‘lov','Автоплатёж')}</strong>${membership.renewal?pl('Keyingi to‘lov','Следующий платёж')+' · '+plusEnd()+' · '+formatPrice(plan.price):pl('Obuna tugaydi','Дата окончания')+' · '+plusEnd()}</div><button role="switch" aria-checked="${membership.renewal}" aria-label="${pl('Avtomatik to‘lov','Автоплатёж')}" onclick="plusToggle()"></button></div>`;
    body+=plusBenefits()+`<details><summary>${pl('Keshbek qanday ishlaydi?','Как работает кешбэк?')}</summary><p>${pl('Keshbek buyurtmani olganingizdan keyin 24 soat ichida hisobingizga tushadi. Uni keyingi xaridga ishlatishingiz mumkin.','Кешбэк поступит в течение 24 часов после получения заказа. Используйте его при следующей покупке.')}</p></details>
      <button class="pl-primary" onclick="this.closest('dialog').close()">${pl('Xaridni davom ettirish','Продолжить покупки')}</button>`;
    if(inv)body+=`<button class="pl-quiet" onclick="plusInvest()">${pl('Investor imtiyozlari','Привилегии инвестора')}</button>`;
  }
  dialog.classList.toggle('compact',isCompactMobile());
  dialog.innerHTML=`<header class="pl-back">${plusArt}${close}${plusBadge(24)}<h2 id="plus-title">${title}</h2><p>${sub}</p></header><div class="pl-content">${body}</div>`;
  if(!dialog.open){if(typeof presentDialog==='function')presentDialog(dialog);else dialog.showModal();}
  if(focus===undefined)dialog.scrollTop=0;
  (focus==='switch'?dialog.querySelector('[role=switch]'):typeof focus==='number'?dialog.querySelectorAll('.pl-plans button')[focus]:dialog.querySelector('.pl-close'))?.focus({preventScroll:true});
}
