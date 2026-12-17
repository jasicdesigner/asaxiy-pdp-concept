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
function plusOffer(amount, digital=false, installment=false){
  const active=hasPlus(),inv=state.userMode==='investor';
  const title=digital?pl('Plus bilan bepul','Бесплатно с Plus'):installment?pl('Plus bilan bepul yetkazish','Бесплатная доставка с Plus'):`${active?'':pl('Plus bilan ','С Plus ')}+${formatPrice(amount)} ${pl('keshbek','кешбэка')}`;
  const note=digital?pl('Obuna davomida Asaxiy Books ilovasida','В приложении Asaxiy Books по подписке'):installment?pl('O‘zbekiston bo‘ylab','По всему Узбекистану'):`${state.productKey==='book'?5:2}% · ${getDeliveryInfo().regularCourierCost ? pl('Bepul yetkazib berish','Бесплатная доставка') : pl('To‘liq to‘lovda','При полной оплате')}`;
  return `<button class="pl-benefit" onclick="openPlus()">${plusBadge(22,true)}<span>${title}<small>${note}</small>${inv?`<small style="color:#006c68;margin-top:5px">${pl('Asaxiy Invest orqali faol','Активно через Asaxiy Invest')}</small>`:''}</span>${plArrow()}</button>`;
}
function plusReadLabel(){return state.selectedFormat==='audio'?pl('Ilovada tinglash','Слушать в приложении'):pl('Ilovada o‘qish','Читать в приложении')}
function plusDigitalCard(){
  return `<section class="pl-digital"><button onclick="openPlus()">${plusBadge(24)}</button>
    <h2>${pl('Obunangizga kiradi','Входит в подписку')}</h2>
    <p>${pl('Asaxiy Books ilovasiga shu hisob bilan kiring. Obuna faol bo‘lgan davrda kitobdan bepul foydalanasiz.','Войдите в Asaxiy Books с этим же аккаунтом. Книга доступна бесплатно, пока действует подписка.')}</p>
    <button class="pl-primary" onclick="openPlus('books')">${ico(state.selectedFormat==='audio'?'headphones':'book','w-5 h-5')} ${plusReadLabel()}</button>
    <button class="pl-quiet" onclick="openPlus()">${pl('Obuna tafsilotlari','О подписке')}</button></section>`;
}
function plusRow(icon,title,sub,action=''){
  const tag=!action?'div':action.startsWith('https:')||action.startsWith('tel:')?'a':'button';
  const attr=tag==='a'?`href="${action}" target="_blank" rel="noopener"`:tag==='button'?`onclick="${action}"`:'';
  return `<${tag} class="pl-row" ${attr}><i>${ico(icon,'w-5 h-5')}</i><span>${title}<small>${sub}</small></span>${action?plArrow():''}</${tag}>`;
}
function plusCartSummary(){
  if(state.page!=='cart' || state.cartTab!=='cash')return '';
  const totals=getCartTotals();
  if(!totals.cashback)return '';
  const byType=[true,false].map(book=>{
    const sum=totals.selected.reduce((acc,it)=>acc+(plusBook(it)===book && !it.digital?reward(it.price,book)*it.qty:0),0);
    return sum ? `<div class="pl-note">${book?pl('Kitoblar · 5%','Книги · 5%'):pl('Boshqa tovarlar · 2%','Другие товары · 2%')} <b>+${formatPrice(sum)}</b></div>`:'';
  }).join('');
  return `<div class="pl-summary"><strong>${pl('Tanlangan tovarlar uchun keshbek','Кешбэк за выбранные товары')}</strong>${byType}</div>`;
}
function plusBenefits(){
  const active=hasPlus();
  return plusRow('truck',pl('Bepul yetkazib berish','Бесплатная доставка'),pl('O‘zbekiston bo‘ylab, buyurtma soni cheklanmagan','По Узбекистану без ограничения числа заказов'))+
    plusRow('coins',pl('5% gacha keshbek','До 5% кешбэка'),pl('Kitoblarga 5%, boshqa tovarlarga 2%','5% за книги, 2% за остальные товары'))+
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
    plusRow('smartphone','Google Play','Android','https://play.google.com/store/apps/details?id=uz.asaxiy.asaxiybooks')+
    plusRow('smartphone','App Store','iOS','https://apps.apple.com/uz/app/asaxiy-books/id1486109975')+back;
  }else if(view==='confirm'){
    title=pl('Obunani tasdiqlash','Подтверждение');sub=`${plan.days} ${pl('kun','дней')} · ${formatPrice(plan.price)}`;
    body=plusRow('creditCard',pl('Bir martalik to‘lov','Разовый платёж'),pl('Avtomatik to‘lov o‘chiq. Uni kabinetda yoqishingiz mumkin.','Автоплатёж выключен. Включить его можно в личном кабинете.'))+
      `<p class="pl-caption">${pl('Bu sinov rejimi. Kartangizdan pul yechilmaydi.','Деморежим. Деньги с карты не спишутся.')} <a href="https://asaxiy.uz/page/asaxiy-plus-oferta" target="_blank" rel="noopener">${pl('Ommaviy oferta','Публичная оферта')}</a></p><button class="pl-primary" onclick="activatePlus()">${pl('Faollashtirish','Активировать')} · ${formatPrice(plan.price)}</button>${back}`;
  }else if(!active){
    title=pl('Asaxiy Plus obunasi','Подписка Asaxiy Plus');sub=pl('Tarifni tanlang','Выберите тариф');
    body=plusCartSummary()+plusBenefits()+plusTariffs();
  }else{
    if(view==='success') title=pl('Plus faollashdi','Plus подключён');
    body=inv ? `<div class="pl-plan invest"><div><strong>${pl('Investor imtiyozi','Привилегия инвестора')}</strong>${pl('Plus uchun alohida to‘lov olinmaydi.','Отдельной платы за Plus нет.')}</div>${HAVASKOR_MEDALLION(28)}</div>` :
      `<div class="pl-plan"><div><strong>${pl('Avtomatik to‘lov','Автоплатёж')}</strong>${membership.renewal?pl('Keyingi to‘lov','Следующий платёж')+' · '+plusEnd()+' · '+formatPrice(plan.price):pl('Obuna tugaydi','Дата окончания')+' · '+plusEnd()}</div><button role="switch" aria-checked="${membership.renewal}" aria-label="${pl('Avtomatik to‘lov','Автоплатёж')}" onclick="plusToggle()"></button></div>`;
    body+=plusCartSummary()+plusBenefits()+`<details><summary>${pl('Keshbek qanday ishlaydi?','Как работает кешбэк?')}</summary><p>${pl('Keshbek buyurtmani olganingizdan keyin 24 soat ichida hisobingizga tushadi. Uni keyingi xaridga ishlatishingiz mumkin.','Кешбэк поступит в течение 24 часов после получения заказа. Используйте его при следующей покупке.')}</p></details>
      <button class="pl-primary" onclick="this.closest('dialog').close()">${pl('Xaridni davom ettirish','Продолжить покупки')}</button>`;
    if(inv)body+=`<button class="pl-quiet" onclick="plusInvest()">${pl('Investor imtiyozlari','Привилегии инвестора')}</button>`;
  }
  dialog.classList.toggle('compact',isCompactMobile());
  dialog.innerHTML=`<header class="pl-back">${plusArt}${close}${plusBadge(24)}<h2 id="plus-title">${title}</h2><p>${sub}</p></header><div class="pl-content">${body}</div>`;
  if(!dialog.open)dialog.showModal();
  if(focus===undefined)dialog.scrollTop=0;
  (focus==='switch'?dialog.querySelector('[role=switch]'):typeof focus==='number'?dialog.querySelectorAll('.pl-plans button')[focus]:dialog.querySelector('.pl-close'))?.focus({preventScroll:true});
}
