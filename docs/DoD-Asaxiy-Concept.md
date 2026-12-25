# Asaxiy.uz Web & Mobile Konsepti — To‘liq Definition of Done (DoD)

> [!IMPORTANT]
> **Etalon versiya:** `V2.8.138 · 97b84a0` · **Jonli namuna:** https://jasicdesigner.github.io/asaxiy-pdp-concept/?v=28138  
> Ushbu hujjat konseptdagi barcha sahifalar, komponentlar, biznes mantiqi, dizayn tizimi, WCAG 2.2 AA qoidalari va QA mezonlarini **production** ga joriy qilish uchun majburiy qabul qilish (Acceptance / DoD) standarti hisoblanadi.

---

## 1. Umumiy Qamrov (Scope) va Qatlamlar

Loyiha **2 ta asosiy platforma ko‘rinishi** (`Desktop ≥ 1024px`, `Tablet 768–1023px`, `Mobile < 768px`), **2 ta til** (`O‘zbekcha` va `Русский`), **3 ta foydalanuvchi holati** (`Oddiy xaridor`, `Asaxiy Plus`, `Asaxiy Invest · Havaskor`) hamda **2 ta vizual mavzu** (`Standart` va `Yangi yil`) bo‘yicha to‘liq ishlashi shart.

| Qatlam / Modul | Asosiy etalon manbalar | Majburiy qamrov |
|---|---|---|
| Dizayn tizimi va ranglar | `AGENTS.md`, `index.html` (`<style>`), `assets/market.css`, `assets/plus/plus.css`, `assets/account.css` | Borderless Tonal + Elevation, WCAG 2.2 AA/High Contrast |
| Brend ikonkalari | `assets/icons/asaxiy-icons.js`, `assets/icons/Asaxiy-UI-Icons.zip`, `docs/Asaxiy-UI-Icons.svg` | 87 outline + 22 solid + 11 glass ikonka |
| Sahifalar (9 ta) | Bosh sahifa, PDP (elektronika / kitob / sotuvda yo‘q), Qidiruv/Katalog, Savatcha, Sevimlilar, Taqqoslash, Shaxsiy kabinet (10 bo‘lim), Asaxiy Plus, Asaxiy Invest | Desktop + Mobile to‘liq adaptiv |
| Modallar va overlaylar | Tezkor xarid (`#quickbuy-modal`), Rasm orqali qidiruv (`#photo-search-modal`), Lightbox (`#lightbox-modal`), Asaxiy Plus (`#plus-dialog`), Asaxiy Invest (`#invest-modal`), Kitob parcha/audio (`#book-room`), Profil tahrirlash / Balans / Kupon | Desktop modal + Mobile bottom-sheet (`Escape` va tashqariga bosilganda yopilish) |

---

## 2. Dizayn Tizimi va Vizual Qoidalar (UI DoD)

### 2.1. «Yoki Fon, Yoki Chiziq — Ikkalasi Birga Emas» Qoidasi
- [ ] **Sahifa foni (canvas):** `#F1F4F9` (oq `#FFFFFF` kartalar barcha ekranlarda tiniq ajralib turishi uchun).
- [ ] **Tashqi oq kartalar (`.surface-card`, `.surface-card-interactive`):** `border: 0`, ko‘p qatlamli mayin soya (`0 1px 2px rgba(15,23,42,0.04), 0 6px 20px -12px rgba(15,23,42,0.08)`).
- [ ] **Chiziqsiz tonal ichki bloklar (`border: 0`):**
  - Neytral info / chip / yetkazib berish / footer kartalari: `#F3F6FA` (hover `#EAF0F8`)
  - Ikkilamchi ko‘k tugmalar / raqamli bloklar / savat stepper: `#EAF3FF` (hover `#DCEBFF`)
  - Asaxiy Plus qatorlari: `#F4F1FF` (hover `#ECE6FF`)
  - Asaxiy Invest / status / chegirma chiplari: `#EDF8F6` (hover `#E1F4F0`)
  - Muddatli to‘lov ikkilamchi tugmalar / chegirma filtri: `#FFF1E6` (hover `#FFE3CC`)
  - Destruktiv / chiqish / sevimlilar aksenti: `#FFF0F6` (matn/ikonka `#E0005E`)
- [ ] **Chiziq (`border`) ALBATTA saqlanadigan elementlar (WCAG 1.4.11):**
  - Oq fonda oq boshqaruv elementlari (variant chiplari, tanlanadigan to‘plam kartalari, oq ikonka tugmalari, `input` / `textarea` / `select`, hamkorlar ro‘yxati).
  - Faol tanlangan holatlar (`2px solid #006BFF`) va klaviatura fokus halqalari (`focus-visible`).
  - Sticky header pastki chegarasi (skroll/sticky bar bilan) va mobil pastki navigatsiya yuqori chegarasi.
- [ ] **High Contrast himoyasi:** `@media (forced-colors: active)` rejimida barcha `.surface-card` va asosiy tugmalarga avtomatik `1px solid CanvasText` / `ButtonText` ramka qaytadi.

### 2.2. Asaxiy UI Ikonkalari
- [ ] Barcha interfeys ikonkalari yagona vektor manbadan (`24×24`, `stroke-width: 1.8`, kichik o‘lchamda `1.95`, yumaloq `linecap/linejoin`) ishlatiladi — uchinchi tomon aralash ikonka kutubxonalari qo‘shilmaydi.
- [ ] Har bir ikonka `currentColor` meros oladi; matnsiz tugmalarda ikki tilda `aria-label` bo‘ladi, SVG da `aria-hidden="true"` qo‘yiladi.
- [ ] Rasmiy to‘lov logolari (`assets/payments/*`) va brend logolari (`images/asaxiy-logo.svg`) alohida saqlanadi.

---

## 3. Header, Navigatsiya va Qidiruv (Desktop & Mobile DoD)

### 3.1. Desktop Header
- [ ] **1-qatlam (Utility strip, `30px`):** `Asaxiy Plus` (obunasiz foydalanuvchiga), `Asaxiy Invest` (investor holatida `Havaskor` medalyoni bilan), `Olib ketish punktlari`, `+998 71 200 01 05` + Telegram/Instagram, **bayroqsiz globusli til tanlash dropdown menyusi** (`.hdr-lang-wrap`).
  - Til menyusi hover va click’da sticky header ustidan (`z-index: 45+`) ochiladi, bayroqsiz `O‘zbekcha` / `Русский` endonimlarini ko‘rsatadi, faol tilda `#EAF3FF` + `✓` bo‘ladi va til tanlanishi bilan **darhol yopiladi**.
- [ ] **2-qatlam (Sticky asosiy qator, `72px`, soyasiz):**
  - Chap: Asaxiy logosi + `Bo‘limlar` (Mega-katalog tugmasi).
  - Markaz: Keng qidiruv satri (`Mahsulot, brend yoki artikul`) + **Rasm orqali qidiruv** fotoapparat tugmasi (`camera` brend ikonkasi) + `Qidirish` tugmasi + jonli qidiruv dropdown natijalari.
  - O‘ng: 4 ta teng oraliqli harakat tugmasi (`Taqqoslash`, `Sevimlilar`, `Savatcha`, `Profil / Kirish`) — ikonka ustida toza hisoblagich badge (ikonkani to‘smaydi), profil ustiga sichqoncha borganda hover menyu ochiladi (bosilganda Shaxsiy kabinet sahifasiga o‘tadi).
- [ ] **3-qatlam (Kategoriya qatori, `40px`):** `Super narx` (apelsin ikonkali), `Noutbuklar`, `Ustamasiz nasiya!`, `Smartfonlar`, `Maishiy texnika`, `Kitoblar`, `Televizorlar`, `Asaxiy Books kitoblari`.
- [ ] **Mega-katalog (`Bo‘limlar`):** Ozon/Wildberries standarti — chap panel `24×24px` ikonkalar, `16px` Regular/Medium, `44px` qator balandligi va silliq faol pill; o‘ng panel `28px / 16px / 15px` tipografika, reklama bannerlarisiz toza ustunlar.

### 3.2. Mobile Header va Doimiy Pastki Navigatsiya
- [ ] Mobil headerda yuqori utility qator (`Asaxiy Plus`, `Asaxiy Invest`, `O‘zbekcha`) **yo‘q** — til tanlash Profil ichiga ko‘chirilgan.
- [ ] Mobil header o‘ng burchagida `Taqqoslash` **yo‘q**:
  - Akkauntga kirilmagan bo‘lsa — **`Kirish`** tugmasi (`.mob-hdr-login`, `#EAF3FF` / `#006BFF`).
  - Akkauntga kirilgan bo‘lsa — **`Chat`** ikonkasi (`.mob-hdr-chat`, `messageSquare` ikonkasi, bosilganda Profil → Chat bo‘limini ochadi).
- [ ] **Kontekstga mos mobil header:**
  - Qidiruv satri (fotoapparat tugmasi bilan) faqat `Bosh sahifa`, `Qidiruv`, `Mahsulot`, `Tafsilot` sahifalarida ko‘rinadi; `Savatcha`, `Sevimlilar`, `Taqqoslash` va `Profil` da yashiriladi.
  - Gorizontal kategoriya chiplari faqat **`Bosh sahifa`** da ko‘rinadi.
- [ ] **Pastki 5 tabli navigatsiya (`Asosiy`, `Katalog`, `Savatcha`, `Sevimlilar`, `Profil/Kirish`):** Barcha mobil sahifalarda (jumladan PDP, Savatcha, Katalog, Profil) **doimiy ko‘rinadi**, tegish maydoni `≥ 44–48px`, faol tab pill (`#EAF3FF` / `#FFF0F6`) va jonli hisoblagichlar bilan.

### 3.3. Rasm orqali qidiruv (`#photo-search-modal`)
- [ ] Desktop va Mobil qidiruv satrlarida `camera` tugmasi bosilganda modal (Mobil’da bottom-sheet) ochiladi.
- [ ] Fayl yuklash (`input[type=file]`, drag-and-drop, kamera capture) va namuna rasmlar orqali katalog qidiruviga o‘tish ishlaydi.

---

## 4. Sahifalar bo‘yicha Funksional DoD

### 4.1. Bosh sahifa (Homepage)
- [ ] **Hero Banner karuseli:** Sichqoncha bilan sudrash (drag), mobil swipe, avto-almashish va pastki nuqtalar ishlaydi. `< >` strelkalari faqat **Desktop** da ko‘rinadi (Mobil’da olib tashlangan).
- [ ] **Kun mahsuloti (`#home-deal-card`):** Jonli teskari taymer (`HH:MM:SS`, `tabular-nums`, pirillashsiz), 3 ta taklif o‘rtasida almashish, tovar kartochkasi bilan bir xil ixcham slayd indikatori (`12×4px` faol kapsula `#FF006B`, `4×4px` nuqtalar `#CBD5E1`, `4px` oraliq).
- [ ] **Tovar javonlari:** `Ommabop tovarlar` (2–3 qatorli grid), `Asaxiy Books`, `Kitob to‘plamlari` va boshqa bo‘limlar — `Barchasini ko‘rish` bosilganda tegishli bo‘lim to‘liq sahifada ochiladi (`Yana ko‘rsatish` tugmasi yo‘q).
- [ ] **Tovar kartochkalari:**
  - Desktop’da hover galereya va `Hoziroq xarid qilish` + savatcha tugmasi, Mobil’da ixcham 2-ustunli karta, ghost yurakcha va **`Sotib olish`** (`Купить`) + savatcha tugmasi.
  - Savatchaga qo‘shilganda `− 1 ta +` stepperga aylanadi.
- [ ] **Footer:** Desktop’da barcha sahifalarda; Mobil’da **faqat Bosh sahifada** ko‘rinadi (ichki sahifalarda olib tashlangan). Ishonch bloklari 4 ta shishali (`glass`) ikonka bilan chiqadi.

### 4.2. Mahsulot sahifasi (PDP)
- [ ] **3 ustunli Desktop / 1 ustunli Mobile tuzilma:** Barcha 44+ mahsulot (smartfon, noutbuk, planshet, televizor, maishiy texnika, kitob, kitob to‘plami, aksessuar) yagona 3-ustunli strukturada ochiladi.
- [ ] **Desktop Sticky Narx Paneli (`#desktop-sticky-bar`):** Skroll qilinganda sticky header tagiga oraliqsiz yopishadi, tepasida `1px solid #E2E8F0` ajratuvchi chiziq bo‘ladi (ostida chiziq yo‘q).
- [ ] **Galereya va Lightbox (`#lightbox-modal`):** Minimalist oq fon, zoom (`+`/`-`, klik/pinch), klaviatura `← / → / Escape`, mobil swipe.
- [ ] **Markaziy ustun:**
  - Brend/Muallif/Nashriyot qatori (`Brend mahsulotlari` / `Muallif kitoblari` / `Nashriyot kitoblari`).
  - Kategoriya bo‘yicha interaktiv variantlar (`Xotira`, `Rang`, `Diagonali`, `Yuklash hajmi`, `Format`: `Qog‘oz / Audio / Elektron` bir qatorli `40px` chiplar + `Bepul` Plus micro-badge, har bir kitobning real til/yozuvi).
  - 2 qatorli qisqa xususiyatlar + `Barcha xususiyatlarni ko‘rish` (tepasida chiziq yo‘q).
  - Desktop’da markaziy ustun va `To‘liq to‘lov` Buy Box ostki chizig‘i bir tekisda turadi.
- [ ] **Buy Box:** `To‘liq to‘lov` / `Bo‘lib to‘lash` (3/6/12 oy, hamkorlar ro‘yxati, Investor chegirmali tariflari), `Asaxiy Plus` keshbek qatori, `Yetkazib berish` bloki (`Toshkent` | `Viloyatlar` + `Almashtirish va qaytarish`). Audio/Elektron kitob tanlanganda Buy Box ixcham (`bo‘sh joy qolmasdan`) ko‘rinishga o‘tadi.
- [ ] **Sotuvda yo‘q holat:** `Kelganda xabar berish` tugmasi + o‘xshash mavjud mahsulotlar taklifi.
- [ ] **Birgalikda foydaliroq (Bundle):** Ixchamlashtirilgan balandlik, tanlanadigan kartalar va real vaqtda jami narx/foyda hisobi.
- [ ] **Mobil PDP:** Ko‘p qatorli breadcrumb o‘rniga ixcham `‹ Kategoriya` tugmasi (`.mob-back-chip`), pastda ixcham xarid paneli (`[data-product-dock]`) + doimiy 5 tabli navigatsiya.

### 4.3. Savatcha (Cart)
- [ ] `Hozir to‘lash` va `Bo‘lib to‘lash` (3/6/12 oy) tablari, `Barchasini tanlash`, `Hammasini o‘chirish`, miqdor stepper (`− 1 +`), chegirma va yetkazib berish (`500 000 so‘m+` yoki `Plus` bilan bepul) hisobi.
- [ ] **Mobil’da yagona asosiy CTA (Single Primary CTA):** Ichki xulosa kartasida takroriy `Buyurtma berish` tugmasi **yo‘q** — faqat pastki `.reach-bar` da (`20 209 000 so‘m · 1 ta mahsulot` + `Rasmiylashtirish`, nasiyada oylik to‘lov + apelsin `Bo‘lib to‘lash`).
- [ ] **Bo‘sh Savatcha:** Ixcham holat kartasi (`.empty-compact-card`) + darhol birinchi ekranda ko‘rinadigan **`Siz uchun tavsiyalar`** (`Рекомендуем для вас`) katalog lentasi — barcha unikal mavjud mahsulotlar takrorlanishsiz bosqichma-bosqich yuklanadi, barcha `Sotib olish` va `+ Savatcha` tugmalari to‘liq ishlaydi.

### 4.4. Sevimlilar (Wishlist)
- [ ] **Saqlangan mahsulotlar bo‘lganda:** Ixcham xulosa kartasi (umumiy qiymat + faol chegirmalar yonma-yon + `Barchasini savatchaga qo‘shish`), brend ko‘k faol filtr chiplari (`.wish-filter-chip`), **maxsus brend saralash dropdown menyusi** (`.wish-sort-btn` / `.wish-sort-menu`, standart OS `<select>` uchburchagisiz), dizayn tizimiga mos yumaloq `Savatchaga` / `Savatda (N)` tugmalari (`.wish-mob-cta`).
- [ ] **Bo‘sh Sevimlilar:** Ixcham holat kartasi + **`Tavsiya qilamiz`** (`Вам может понравиться`) unikal katalog tavsiyalari lentasi (Desktop 5 ustun / Mobile 2 ustun).
- [ ] **Saqlangan tovarlar gridi:** Desktop’da **5 ustunli** (`.wish-grid-5`, Bosh sahifa kartochkalari bilan 1:1 o‘lchamda; `1160px` da 4, `930px` da 3, Mobile’da 2 ustun) + Ro‘yxat (List) ko‘rinishiga o‘tish.

### 4.5. Taqqoslash (Compare) va Qidiruv (Search)
- [ ] **Taqqoslash:** Kategoriya filtrlari, `Faqat farqlar` rejimi, eng arzon narx (`Eng qulay`) va eng tez yetkazish ajratilishi, ulashish va tozalash.
- [ ] **Qidiruv / Bo‘lim sahifasi:** Kategoriya chiplari, `Sotuvda bor` / `Chegirmali` filtrlari, saralash, bo‘sh natijada tavsiya mahsulotlari.

### 4.6. Shaxsiy Kabinet (Profile / Account)
- [ ] **Desktop:** Chap 10 bo‘limli menyu (`Bosh sahifa`, `Asaxiy Plus`, `“El-yurt ishonchi”`, `Buyurtmalar`, `Kutubxonam`, `Siz uchun tavsiyalar`, `To‘lovlar`, `Muddatli to‘lovlar`, `Chat`, `Mening sharhlarim`) + o‘ng kontent paneli + `Chiqish`.
- [ ] **Mobile (Hub-and-Spoke arxitekturasi):**
  - Yagona identifikatsiya kartasi (`.mp-hero`, takrorlanishsiz) + tahrirlash tugmasi.
  - 2 ustunli moliyaviy bento (`Shaxsiy balans` + `+ To‘ldirish`, `Bonus ballarim` + `Kupon`).
  - `Asaxiy Plus` / `Investor` status qatori.
  - 4 talik tezkor bento (`Buyurtmalar`, `Nasiya`, `Kutubxona`, `Chat`).
  - Guruhlangan ro‘yxat menyusi (`Shaxsiy ma’lumotlar`, `To‘lovlar tarixi`, `Mening sharhlarim`, `Siz uchun tavsiyalar`, `“El-yurt ishonchi”`, `Taqqoslash`).
  - `Sozlamalar` ichida **`Ilova tili`** (`O‘zbekcha` | `Русский`) segmented almashtirgichi.
  - `Akkauntdan chiqish` xavfsiz pastki hududda.
  - Har qanday ichki bo‘limga kirilganda yuqorida **`← Profil`** qaytish paneli (`.mp-sub-bar`); `Shaxsiy ma’lumotlar` da Hub’dagi balans/bonus bloklari takrorlanmaydi.

### 4.7. Mavsumiy «Yangi yil» Mavzusi (Feature Flag)
- [ ] Sayt foni (`#F1F4F9`), header foni (`#FFFFFF`) va oq kartalar o‘zgarmaydi; yog‘ayotgan qorparchalar va yon archalar qo‘shilmaydi.
- [ ] Faqat nafis bayramona detallar: logoda soyasiz va `A` cho‘qqisini to‘liq yopuvchi qorbobo qalpoqchasi, `Bo‘limlar` va `Qidirish` tugmalari ustida och-ko‘k 3D qor qatlami, qidiruv satrida vektorli qirov (`images/ny-frost-left.svg`, `images/ny-frost-right.svg`, lupa atrofi toza, o‘ng qirra to‘liq bo‘yalgan), `Yangi yil chegirmalari` chipi va bayramona hero banner.

---

## 5. Backend va API Integratsiya Talablari (Production DoD)

Konseptdagi statik/demo ma’lumotlar production’da quyidagi real API endpointlar bilan almashtirilishi shart:

- [ ] **Katalog va Qidiruv:** Mahsulot ro‘yxati, filtrlash, saralash, jonli qidiruv takliflari (autocomplete), **Rasm orqali qidiruv (Visual Search API)**, pagination (`limit/offset` yoki cursor — takrorlanishsiz barcha mahsulotlar).
- [ ] **Mahsulot (PDP):** Variantlar matritsasi (rang/xotira/format/til), qoldiq (stock), `Kelganda xabar berish` obunasi, nasiya kalkulyatori (Asaxiy, hamkorlar va Investor tariflari), sharhlar va savollar CRUD, `Birgalikda foydaliroq` to‘plamlari.
- [ ] **Savatcha va Checkout:** Server-side savat sinxronizatsiyasi, yetkazib berish hududi va narxi hisobi, `Asaxiy Plus` bepul yetkazib berish va keshbek hisobi, buyurtma yaratish (naqd / karta / muddatli to‘lov).
- [ ] **Sevimlilar va Taqqoslash:** Auth foydalanuvchida DB’da, mehmon foydalanuvchida `localStorage` da saqlash va login paytida birlashtirish (merge).
- [ ] **Shaxsiy kabinet:** Autentifikatsiya (OTP/SMS), profil tahrirlash, balans to‘ldirish (Payme/Click/Uzum Bank/Paynet), kupon faollashtirish, buyurtmalar, to‘lovlar, muddatli to‘lov grafigi, `Asaxiy Plus` obuna boshqaruvi, `Kutubxonam` (elektron/audio kirish), jonli qo‘llab-quvvatlash `Chat` (WebSocket/polling).

---

## 6. Sifat, Kirishimlik (WCAG 2.2 AA) va Samaradorlik DoD

### 6.1. Accessibility (WCAG 2.2 AA)
- [ ] Barcha interaktiv elementlar klaviatura (`Tab`, `Enter`, `Space`, `Escape`) bilan boshqariladi va aniq `focus-visible` halqasiga ega.
- [ ] Mobil tegish maydonlari kamida `40–48px`; hech qanday ko‘rinmas qatlam (`#toast-container`, overlay) pastdagi tugmalarning bosilishini to‘smaydi (`pointer-events: none`).
- [ ] Matn kontrasti normal matn uchun `≥ 4.5:1`, yirik matn va UI chegaralari uchun `≥ 3:1`.
- [ ] `@media (prefers-reduced-motion: reduce)` rejimida barcha ortiqcha animatsiyalar o‘chiriladi.
- [ ] Ikki tilda (`O‘zbekcha` va `Русский`) barcha yorliqlar, `aria-label`, `title`, xato va toast xabarlari to‘liq tarjima qilinadi; til nomlari (`O‘zbekcha`, `Русский`) har doim asl endonimda qoladi.

### 6.2. Samaradorlik (Core Web Vitals & Stability)
- [ ] **LCP** `< 2.5s`, **INP** `< 200ms`, **CLS** `< 0.05` (rasmlarda aniq `aspect-ratio` / o‘lcham, `loading="lazy"` va `decoding="async"`).
- [ ] **Pirillash (flicker) yo‘q:** Sticky header, taymer (`contain: strict`, `tabular-nums`), karusel va hover menyularda layout reflow / repaint tebranishi kuzatilmaydi.
- [ ] **Konsol tozaligi:** Brauzer konsolida `0` ta JS xato (`console.error` / `pageerror`) va `0` ta `404` / singan rasm (`naturalWidth === 0`).

---

## 7. Yakuniy QA va Release Qabul Qilish Ro‘yxati (Sign-Off)

Har bir release production’ga chiqishidan oldin quyidagi matritsa bo‘yicha **100% o‘tishi** shart:

| Tekshiruv yo‘nalishi | Desktop (1440px & 1024px) | Mobile (390px & 360px) | `O‘zbekcha` | `Русский` |
|---|:---:|:---:|:---:|:---:|
| Bosh sahifa: Header, til dropdown, rasm qidiruv, Hero banner, Kun mahsuloti, javonlar | [ ] | [ ] | [ ] | [ ] |
| PDP: Elektronika, Kitob (Qog‘oz/Audio/Elektron), Sotuvda yo‘q, Lightbox, Bundle | [ ] | [ ] | [ ] | [ ] |
| Savatcha: Bo‘sh holat + barcha unikal tavsiyalar, 1+ mahsulot, Hozir/Bo‘lib to‘lash, Checkout | [ ] | [ ] | [ ] | [ ] |
| Sevimlilar: Bo‘sh holat + tavsiyalar, 3+ mahsulot, filtrlar, maxsus saralash menyusi | [ ] | [ ] | [ ] | [ ] |
| Taqqoslash va Qidiruv: Filtrlar, saralash, `Faqat farqlar` | [ ] | [ ] | [ ] | [ ] |
| Shaxsiy kabinet: Desktop 10 tab + Mobile Hub-and-Spoke, Chat, Til, Chiqish/Kirish | [ ] | [ ] | [ ] | [ ] |
| Foydalanuvchi holatlari: Oddiy xaridor, Asaxiy Plus, Asaxiy Invest (Havaskor) | [ ] | [ ] | [ ] | [ ] |
| Mavzular: Standart va Yangi yil (header/qirov/qalpoqcha) | [ ] | [ ] | [ ] | [ ] |
| Xavfsizlik va QA: 0 console error, 0 404, 0 gorizontal overflow (`scrollWidth <= innerWidth`) | [ ] | [ ] | [ ] | [ ] |

---

## 12. Toza HTML / Toza CSS va SEO Tarixini Saqlash Arxitekturasi (Production)

Asaxiy.uz’ning mavjud Google/Yandex SEO tarixi, indekslangan URL’lari va organik trafigi yo‘qolmasligi uchun production implementatsiyada quyidagi **HTML/CSS-First** qoidalari majburiy bajariladi:

- [ ] **SSR / Server-Rendered HTML + Haqiqiy `<a href>` havolalar:** Barcha tovar kartochkalari, kategoriyalar, brendlar, pagination va footer havolalari `<button onclick>` emas, mavjud canonical URL’li haqiqiy `<a href="/product/...">` teglari bilan serverdan tayyor HTML ko‘rinishida keladi (URL strukturasi o‘zgarmaydi; o‘zgarsa `301 Permanent Redirect`).
- [ ] **Semantik HTML5 tuzilma:** Har bir sahifada aniq 1 ta `<h1>`, tartibli `<h2> → <h3>`, `<header>`, `<nav>`, `<search>`, `<main>`, `<aside>`, `<footer>`, native `<dialog>` va `<details>/<summary>` (FAQ/ochiluvchi matnlar Google va `Ctrl+F` uchun ko‘rinadigan qoladi).
- [ ] **Strukturalangan ma’lumotlar (JSON-LD) va Meta:** `Organization`, `WebSite` (`SearchAction`), `BreadcrumbList` hamda PDP’da `Product` (`Offer`, `AggregateRating`, `availability`) JSON-LD, `<link rel="canonical">`, `hreflang="uz"` / `hreflang="ru"`, OpenGraph to‘liq saqlanadi.
- [ ] **Animatsiya va vizual holatlar — 100% Toza CSS (0 JS):**
  - Ko‘p rasmli tovar kartochkasi hover galereyasi: CSS `:has(.sku-zone:nth-child(N):hover)` (`0` JS handler).
  - Toast hayot sikli, dropdown/hover/active holatlar, 3D tanga aylanishi va tilt: faqat CSS `@keyframes` / `:hover` (GPU compositor: `opacity` + `transform`, `@media (prefers-reduced-motion)` bilan).
  - Apple $G^2$ burchaklar: `@supports (corner-shape: superellipse(1.4))` — JS/SVG polifillsiz.
- [ ] **LCP & Rendering Performance:** Hero LCP rasmiga `<link rel="preload" as="image" fetchpriority="high">` + `<img>` da `fetchpriority="high"` (`loading="lazy"` qo‘yilmaydi!); faqat 2 ta asosiy shrift vazni preload qilinadi; ekran ostidagi (below-the-fold) javonlar va `<footer>` uchun `content-visibility: auto; contain-intrinsic-size: auto ...`.
- [ ] **JavaScript faqat zarur biznes mantiqi uchun:** Savatcha/Sevimlilar/Taqqoslash API mutatsiyalari, qidiruv autocomplete, bo‘lib to‘lash kalkulyatori, to‘lov/checkout va filtr so‘rovlari (progressive enhancement).

> [!TIP]
> Dasturchilar jamoasi uchun ushbu DoD ni Jira / Linear / Trello da **Epic → Story** lar bo‘yicha bo‘lib (1. Design System & Icons, 2. Header & Search + Visual Search, 3. Homepage, 4. PDP & Lightbox, 5. Cart & Checkout, 6. Wishlist & Compare, 7. Profile Hub & 10 Modules, 8. New Year Theme & QA), har bir PR da yuqoridagi bandlarni avtomatik tekshirish tavsiya etiladi.
