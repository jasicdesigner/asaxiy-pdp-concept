# Asaxiy.uz — Yangi UI/UX dizayn konsepti bo‘yicha to‘liq hujjat

**Loyiha:** Asaxiy.uz Universal E-Commerce + Asaxiy Invest Ekotizimi  
**Qamrov:** Bosh sahifa, 18 kategoriyali Katalog, Mahsulot sahifasi (Elektronika, Kitoblar, Raqamli mahsulotlar, Sotuvda yo‘q tovarlar), Savatcha, Taqqoslash, Sevimlilar, Global Footer, Desktop va Mobil (`iPhone 18 Pro · 402×874`)  
**Interaktiv prototip:** [jasicdesigner.github.io/asaxiy-pdp-concept](https://jasicdesigner.github.io/asaxiy-pdp-concept/)  
**Tillari:** O‘zbekcha (`O‘zb`) va Ruscha (`Рус`)

---

## 1. Kirish va strategik maqsad

Ushbu hujjat **asaxiy.uz** saytining amaldagi dizayniga nisbatan ishlab chiqilgan yangi UI/UX konseptidagi har bir o‘zgarishning **biznes va foydalanuvchi tajribasi (UX) mantig‘ini** batafsil tushuntiradi. Yangi konsept shunchaki vizual yangilanish emas — u mahsulotni topishdan tortib to‘lov, muddatli to‘lov (*Asaxiy Nasiya / Uzum Nasiya*), yetkazib berish va **Asaxiy Invest** ekotizimi imtiyozlarigacha bo‘lgan butun xarid yo‘lini yagona tizimga keltiradi.

### Asosiy loyihalash tamoyillari
1. **Yagona ma’lumot manbai (Single Source of Truth):** Narx, chegirma, oylik to‘lov, provayder, artikul va yetkazib berish shartlari sahifaning barcha qismlarida (asosiy karta, yuqori sticky panel, mobil pastki panel, buyurtma formasi) 100% bir xil qiymatni ko‘rsatadi.
2. **Kognitiv yukni kamaytirish (Zero Clutter & Progressive Disclosure):** Foydalanuvchi e’tiborini bo‘ladigan takroriy yozuvlar, kam ishlatiladigan havolalar va ikkilamchi ma’lumotlar olib tashlandi yoki zarur paytda ochiladigan (bosish orqali) ixcham qatlamlarga ko‘chirildi.
3. **Qat’iy rang semantikasi (Color Discipline):** Har bir rangning aniq vazifasi bor — ranglar tasodifiy bezak uchun emas, qaror qabul qilishni tezlashtirish uchun ishlatiladi.
4. **Top e-commerce standartlari va real katalogga moslashuv:** Ozon, Yandex Market, Apple Store va Uzum tajribasidagi ilg‘or UX yechimlari aynan `asaxiy.uz` ning real oq fonli mahsulot bazasi, kitob formatlari va Asaxiy Invest biznes modeliga moslab tatbiq etildi.
5. **Haqiqiy Mobile-First va WCAG 2.2 qulayligi:** Mobil foydalanuvchi desktop sahifaning kichraytirilgan nusxasini emas, balki smartfon ekraniga (`320–430px`, etalon `iPhone 18 Pro · 402×874`) to‘liq moslashgan, konversiyaga yo‘naltirilgan interfeysni ko‘radi.

---

## 2. Dizayn tizimi, tipografika va rang semantikasi

### 2.1. Brend shrifti — `Asaxiy Sans v2.001`
- **Nima o‘zgardi:** Butun interfeys (sarlavhalar, tugmalar, narxlar, jadvallar va mobil ko‘rinish) lokal joylashtirilgan **Asaxiy Sans v2.001** (9 ta vazn: 100–900, `WOFF2` preload bilan) shriftiga o‘tkazildi.
- **Narx raqamlaridagi texnik tuzatish:** Avval `tabular-nums` (monokenglik raqamlari) yoqilgani sababli katta narxlarda (`20 209 000 so‘m`) `1`, `0` va bo‘shliqlar orasida g‘ayritabiiy keng oraliqlar paydo bo‘layotgan edi. `tabular-nums` barcha narxlardan olib tashlanib, `Asaxiy Sans` ning tabiiy proporsional raqamlariga o‘tildi. Natijada narxlar zich, qimmat va bir qarashda o‘qiladigan ko‘rinish oldi.

### 2.2. Vizual masshtab (Ozon / Apple / Uzum darajasi)
Avvalgi konseptda ikonkalar va matnlar keng ekranlarda (`1440px+`) maydaroq ko‘rinayotgan edi. Chuqur audit natijasida barcha asosiy elementlar kattalashtirildi va muvozanatlandi:
- Asosiy interfeys matni: **`14–15px`** (avval `12–13px`).
- Mahsulot sarlavhasi (`H1`): **`26px`** (`extrabold`, `-0.02em` tracking).
- Asosiy mahsulot narxi: **`32px`** (`extrabold`, `-0.025em` tracking).
- Asosiy harakat tugmasi (CTA): **`52px`** balandlik (`rounded-xl`), ikkilamchi tugma **`48px`**.
- Navigatsiya va harakat ikonkalari: **`20–22px`** (qulay ko‘rinish va bosish zonasi).

### 2.3. Qat’iy rang tizimi (Nima uchun aynan shu ranglar?)

| Rang | Kod | Vazifasi | Mantiqiy asosi |
| :--- | :--- | :--- | :--- |
| **To‘q grafit / Qora** | `#0F172A` | **Barcha asosiy mahsulot narxlari**, sarlavhalar, asosiy menyu | Avval narxlar ko‘k yoki qizil rangda bo‘lib, havola va tugmalar bilan raqobatlashardi. Qora narx — premium va sokin ishonch standarti (Apple, Ozon). |
| **Asaxiy Blue** | `#006BFF` | Asosiy xarid harakatlari (`Savatchaga qo‘shish`, `Bo‘limlar`, faol tanlovlar) | Foydalanuvchi ko‘zi sahifada birinchi bo‘lib aynan asosiy harakat tugmasini topadi. |
| **Asaxiy Promo Orange** | `#F26500` | Faqat maqsadli aksiyalar (`CHEGIRMA −24%`, `Bo‘lib to‘lashga olish`, `Kun mahsuloti` taymeri) | Amaldagi `asaxiy.uz` dagi to‘q sariq brend aksenti saqlandi, lekin cheklangan nuqtalarda ishlatildi — aks holda ko‘k va yashil bilan vizual xaos yuzaga keladi. |
| **Asaxiy Invest Teal** | `#007C7C` / `#08C4B6` | Faqat sarmoyador imtiyozlari (`Havaskor`, `2% keshbek`, `Bepul` yetkazish, **Investor + Asaxiy Nasiya** narxi) | Moliyaviy imtiyozlarni oddiy chegirmadan ajratib ko‘rsatadi. Asosiy narx rangi **faqat** Investor foydalanuvchi Asaxiy Nasiyani tanlaganda firuza rangga o‘tadi — bu imtiyoz qiymatini yaqqol sezdiradi. |
| **Sayt foni va kartalar** | `#F5F7FA` / `#FFFFFF` | Och kulrang fon ustida sof oq kartochkalar | Barcha katalog rasmlari oq fonda bo‘lgani uchun mahsulotlar kartochka ichida tabiiy erib ketadi. |

---

## 3. Yuqori navigatsiya (Header), Sticky skroll va 18 kategoriyali Mega-Menyu

### 3.1. Header’da nimalar olib tashlandi va nima uchun?
- **Logo tepasidagi `Toshkent` joylashuv tanlagichi olib tashlandi:** Baymard Institute tadqiqotlariga ko‘ra, foydalanuvchi yetkazib berish shahrini header’dan emas, mahsulot narxi va «Savatchaga qo‘shish» tugmasi yonidan o‘zgartiradi. Shu sababli hudud tanlagichi bevosita **Buy Box ichidagi Yetkazib berish blokiga** ko‘chirildi.
- **`Trek`, `To‘lov`, `Kutubxonam` tugmalari asosiy header’dan olib tashlandi:** Amaldagi saytda yuqori qatorda 7–8 ta ikonka bo‘lib, qidiruv satrini siqib qo‘yar va e’tiborni bo‘lardi (*Hick’s Law*). Yuqori qatorda faqat xarid davomida eng ko‘p ishlatiladigan 4 ta asosiy amal qoldirildi: **Taqqoslash**, **Sevimlilar**, **Savatcha**, **Kabinet**.

### 3.2. Yuqori utilitar qator va tezkor menyu tartibi
- **Yuqori utilitar qator (o‘ngga muvozanatlangan guruh):** Chapdan o‘ngga tartibli oqimda: `Asaxiy Invest · Havaskor` (oddiy foydalanuvchiga `Asaxiy Invest — 2% keshbek`), `Olib ketish punktlari`, `+998 71 200 01 05` telefon raqami + bevosita yonida **Telegram va Instagram** ikonkalari (mijoz qo‘ng‘iroq qilish yoki messenjerda yozishni bitta nuqtadan topadi), hamda `O‘zb / Рус` til almashtirgichi.
- **Gorizontal kategoriya menyusi:** Barcha bandlar bir xil qora/to‘q grafit uslubda (vizual shovqinsiz), `Super narx` bandida esa `asaxiy.uz` rasmiy SVG ikonkasi (`super_icon.svg`) joylashtirildi.

### 3.3. Aqlli Sticky Header texnikasi
- **Qanday ishlaydi:** Sahifa pastga skroll qilinganda yuqoridagi utilitar qator (telefon, punktlar) va pastdagi gorizontal kategoriya menyusi avtomatik yashiriladi — ekranda faqat **Logo + Bo‘limlar + Qidiruv + Savatcha/Kabinet** asosiy qatori saqlanib turadi.
- **Nima uchun:** Foydalanuvchi ekranining vertikal maydoni tejaladi (ayniqsa noutbuk ekranlarida `768–900px`), lekin qidiruv va savatchaga har lahzada kirish imkoniyati yo‘qolmaydi.
- **Soya o‘rniga nafis chiziq:** Skroll paytida yopishgan header va mahsulot mini-paneli ostidagi og‘ir soya o‘rniga **`1px #E2E8F0` ajratuvchi chiziq** qo‘llanildi — bu zamonaviy, toza va ko‘zni charchatmaydigan vizual chegara beradi.

### 3.4. 18 kategoriyali Mega-Menyu (`Bo‘limlar`)
- **To‘liq katalog qamrovi:** Amaldagi `asaxiy.uz` dagi barcha **18 ta real kategoriya** (*Kitoblar*dan *Kofe va choy*gacha), ularning ichki guruhlari va ruscha tarjimalari to‘liq kiritildi.
- **Skrollbarsiz to‘liq ochilish:** Avval chap kategoriya ro‘yxatida ichki skrollbar bor edi, bu esa pastki kategoriyalarni ko‘rishni qiyinlashtirardi. Endi menyu barcha 18 ta kategoriyani skrollbarsiz to‘liq ochib ko‘rsatadi.
- **Ozon darajasidagi tipografika:** O‘ng panelda faol kategoriya sarlavhasi **`26px extrabold`**, yon panel `15px` va `20px` bespoke SVG ikonkalar bilan ishlandi.
- **Pirillashsiz (flicker-free) silliq animatsiya texnikasi:** Avval kategoriyalar ustida sichqoncha yurgizilganda har hover’da butun DOM qayta chizilib pirillash (flicker) yuz berardi. Buni bartaraf etish uchun **harakatlanuvchi fon kapsulasi (`sliding highlight pill`)** va faqat o‘ng kontent qismini yangilash usuli joriy qilindi; menyu ilk ochilganda kapsula keraksiz sakramasligi uchun `syncMegaCatPill(id, instant=true)` reflow-snap texnikasi qo‘llandi.

---

## 4. Bosh sahifa (Homepage) va mahsulot kartochkalari

Yangi konseptda bosh sahifa foydalanuvchini tezda xaridga olib kiruvchi modulli tuzilmaga ega:
1. **Hero Karusel + «Kun mahsuloti»:** 3 slaydli asosiy banner yonida jonli orqaga hisoblagich (`countdown`) bilan «Kun mahsuloti» bloki — tezkor qaror qabul qilish (urgency) mexanizmi.
2. **Tezkor kategoriya plitkalari va filtrlar:** Bitta bosish bilan kerakli toifaga o‘tish.
3. **Premium mahsulot kartochkalari (Ozon / Yandex Market standarti):**
   - **Sof oq rasm sahnasi (`bg-white`):** Oq fonli mahsulot rasmlari kartochka ichida tabiiy ko‘rinadi.
   - **Hover-galereya (Photo-scrubbing):** Desktop’da sichqonchani karta rasmi ustida chapdan o‘ngga yurgizganda mahsulotning boshqa rakurslari sahifaga kirmasdan ko‘rinadi.
   - **Yagona aqlli beyj:** Bir vaqtning o‘zida 3–4 ta rangli stiker o‘rniga ustuvorlik bo‘yicha faqat 1 ta beyj (`Sotuvda yo‘q` → `−24%` → `TOP` → `Yangi`).
   - **Price-First ierarxiya:** Eng tepada qora asosiy narx, undan pastda Investor uchun `+keshbek` yoki oddiy xaridor uchun neytral oylik to‘lov ko‘rsatkichi, so‘ng 2 qatorli tovar nomi va reyting.
   - **Jonli savat stepperi:** «Savatchaga» tugmasi bosilgach, kartaning o‘zida `− 1 ta +` miqdor boshqaruvchisiga aylanadi.
4. **Ekotizim bloklari:** *Asaxiy Invest* imtiyoz banneri, *Asaxiy Books* kitoblar javoni, *Asaxiy Market + Asaxiy Books* ilovalari banneri va *Mashhur brendlar* qatori.

---

## 5. Mahsulot sahifasi (PDP) — 3 ustunli arxitektura mantig‘i

Desktop ko‘rinishda **3 ustunli arxitektura** (Chap: Galereya · O‘rta: Konfiguratsiya va Xususiyatlar · O‘ng: Narx, To‘lov va Yetkazib berish) saqlab qolindi. Bu foydalanuvchiga skroll qilmasdan turib mahsulot ko‘rinishi, tanlangan xotira/rang va yakuniy narxni bitta ekranda solishtirish imkonini beradi.

### 5.1. Chap ustun — Sof oq alohida galereya va Sticky-glide
- **Tashqi qo‘shaloq ramka va kulrang rasm foni nima uchun olib tashlandi?**
  - Avvalgi dizaynda galereya katta oq ramka ichida, uning ichida esa kulrang `#F8FAFC` rasm qutisi bor edi. `asaxiy.uz` katalogidagi barcha mahsulot rasmlarining foni oq bo‘lgani sababli kulrang fon ustida oq to‘rtburchak ajralib qolar va qo‘shaloq ramka joyni yeb qo‘yardi.
  - **Yangi yechim:** Galereya bevosita `#F5F7FA` sayt fonida turadi — chapda alohida sof oq (`bg-white`) `76×76px` miniatyura kartochkalari (faolida `2px #006BFF` hoshiya), o‘ngda esa alohida sof oq (`bg-white`, `rounded-[22px]`) yirik asosiy karta. Oq fonli katalog rasmlari 100% tabiiy ko‘rinadi va rasm o‘lchami kattalashdi.
- **Kafolat va Media tugmalari joylashuvi:**
  - Pastki chap burchakda `asaxiy.uz` dagi kabi yashil ikonkalik **`Kafolat 1 yil`** pill-beyji.
  - Pastki o‘ng burchakda **`Video sharh`** tugmasi (rasmni to‘smaydi).
  - Kitoblar uchun yuqori o‘ngda **`Asaxiy Books nashri`**, pastki markazda **`Parcha o‘qish`** va interaktiv **`Audio parcha`** pleyeri.
- **Sticky-glide texnikasi (`lg:sticky lg:top-[138px]`):** Sahifa pastga aylantirilganda mahsulot rasmi o‘ngdagi narx bloki tugaguncha silliq ergashib tushadi va blok chegarasida to‘xtaydi — foydalanuvchi xususiyatlarni o‘qiyotganda ham tovar rasmini ko‘rib turadi.
- **Kattalashtirish:** Rasm ustida maxsus `+` belgisiga ega lupa kursori (`cursor-zoom-plus`) va to‘liq ekranli Lightbox ishlaydi.

### 5.2. O‘rta ustun — Konfiguratsiya, halol reyting va takrorlanishlardan tozalash
- **«Holati (Sotuvda bor)» va «Yetkazib berish» qatorlari nima uchun olib tashlandi?**
  - Bu ikki ma’lumot o‘ngdagi narx blokida (Buy Box) allaqachon eng aniq, rangli indikator va interaktiv tuman tanlagichi bilan ko‘rsatilgan. O‘rta ustunda ularni qaytarish vizual shovqin yaratardi va o‘rta ustunni keraksiz uzaytirardi.
  - Endi o‘rta ustunda faqat mahsulotga xos asosiy pasport ma’lumotlari qoldi: elektronikada **Brend** va **Model**, kitoblarda **Muallif** va **Nashriyot**, hamda «Barcha xususiyatlarni ko‘rish» tezkor o‘tish tugmasi.
- **Halol reyting (Anti-Deception UX):**
  - Avval sharhi yo‘q yangi mahsulotda ham `5.0 (0 ta sharh)` ko‘rsatilar edi — bu foydalanuvchini chalg‘itadi va ishonchni pasaytiradi.
  - Endi 0 ta sharh bo‘lganda aniq va halol **`Hali sharhlar yo‘q · Birinchi bo‘lib sharh qoldiring`** ko‘rsatiladi.
- **SKU-ga to‘liq bog‘lanish (Variant Synchronization):**
  - Foydalanuvchi rang (`Burgundy`, `Glacier Blue`, `Natural Silver`) yoki xotirani (`256 GB`, `512 GB`, `1 TB`) almashtirganda faqat narx emas, balki **nom, Artikul, ombor qoldig‘i, galereya rasmlari, bo‘lib to‘lash jadvali va «Birgalikda foydaliroq» blokidagi mos rangli g‘ilof** bir vaqtda sinxron yangilanadi.
- **Kitoblar uchun maxsus Format va Til/Yozuv tanlagichi:**
  - Kitoblar uchun o‘rta blokda ikkita mantiqiy tanlov yaratildi: **Format** (`Qog‘oz`, `Audio`, `Elektron`) va **Til va yozuv** (`O‘zbek (lotin)`, `O‘zbek (kirill)`, `Ruscha`, `Inglizcha`).
  - `Audio` tanlanganda yozuv turi (lotin/kirill) ma’nosini yo‘qotgani uchun avtomatik 3 ta og‘zaki til (`O‘zbekcha`, `Ruscha`, `Inglizcha`) qoladi.
  - **Narx o‘rta blokda ko‘rsatilmaydi:** Narx faqat o‘ngdagi Buy Box’da bitta joyda turadi — foydalanuvchi ikki joydagi narxni solishtirib chalg‘imaydi.
- **Interaktiv Breadcrumb va nusxalanuvchi Artikul:** Yuqoridagi yo‘l ko‘rsatkichlar (`Bosh sahifa / Smartfonlar / Apple / iPhone 18 Pro`) oddiy matn emas, bosiladigan navigatsiyaga aylantirildi; Artikul esa bitta bosishda nusxalanadi.

---

## 6. O‘ng ustun (Buy Box): To‘liq to‘lov, Bo‘lib to‘lash, Tugmalar va Yetkazib berish

Buy Box — saytning **asosiy konversiya dvigateli**. Shu sababli uning har bir pikseli alohida audit qilinib qayta qurildi.

### 6.1. «To‘liq to‘lov» va «Bo‘lib to‘lash» ning qat’iy ajratilishi
- **Nima olib tashlandi:** Avval *To‘liq to‘lov* rejimi ichida ham «oyiga X so‘mdan bo‘lib to‘lash» bloki turar edi. Bu rejimlar chegarasini buzib, narx kartasini ortiqcha to‘ldirardi.
- **Yangi mantiq:** Yuqorida toza 2-segmentli almashtirgich (`To‘liq to‘lov` | `Bo‘lib to‘lash`). Har bir rejim faqat o‘ziga tegishli eng kerakli ma’lumotni ko‘rsatadi.

### 6.2. Bo‘lib to‘lash — Yagona hisob-kitob markazi va vizual aniqlik
- **Muammo:** Avvalgi versiyada foydalanuvchi *Uzum Nasiya (6 oy)* ni tanlasa ham, mobil pastki panel *12 oy* ni, buyurtma oynasi esa *Asaxiy Nasiya* ni ko‘rsatib yuborishi mumkin edi (P0 konversiya xatosi).
- **Texnik yechim:** `getSelectedInstallmentOffer()` yagona markaziy funksiyasi yaratildi. Tanlangan muddat (`3 / 6 / 12 oy` yagona 3-segmentli bar) va provayder (*Asaxiy Nasiya* yoki *Uzum Nasiya*) butun ilova bo‘ylab bitta holatdan o‘qiladi — Buy Box, yuqori sticky bar, mobil pastki panel va buyurtma tasdiqlash oynasida summa, muddat va provayder 100% mos keladi.
- **Shaffof yakun bloki:** Pastki xulosa qismida raqamlar aniq nomlandi: **`Umumiy qiymat`** va **`Oylik to‘lov`** (`X so‘m × N oy`), foydaliroq taklifda esa **`Eng qulay`** belgisi avtomatik chiqadi.

### 6.3. CTA tugmalar ierarxiyasi va vizual tozaligi
- **Nomlash aniqligi:** Ikkilamchi tugma `1 klikda buyurtma berish` o‘rniga **`Hoziroq xarid qilish`** (RU: `Купить сейчас`) deb o‘zgartirildi — bu tabiiyroq, ishonchliroq va tez xarid oynasining haqiqiy vazifasiga mos.
- **Tugma soyasi va chegarasi tuzatildi:**
  - Avval `Savatchaga qo‘shish` tugmasi ostidagi kuchli ko‘k soya pastga yoyilib, `Hoziroq xarid qilish` tugmasining yuqori chegarasini xiralashtirib yuborayotgan edi.
  - **Yechim:** Barcha asosiy CTA tugmalaridan tashqi yoyiluvchi rangli soyalar olib tashlandi (faqat tugma ichida nozik yuqori `inset` yaltiroqlik qoldirildi), `Hoziroq xarid qilish` tugmasiga esa nozik `#DCEBFF` kontur (`border`) qo‘shildi. Natijada ikki tugma orasidagi chegara 100% aniq va toza ko‘rinadi.

### 6.4. Yetkazib berish bloki — Ikki qatlamli yaxlit karta arxitekturasi
Bu blokda uchta bir-biriga zid talab mukammal birlashtirildi:
1. **Sayt foniga (`#F5F7FA`) qo‘shilib ketmasligi kerak:** Avvalgi `#F2F5F9` och kulrang pastki blok `#F5F7FA` sayt foni bilan deyarli bir xil bo‘lib erib ketayotgan edi. Endi butun Buy Box `<aside>` **sof oq (`#FFFFFF`)** ramka va yumshoq soya ichida turadi — sayt fonidan aniq ajralib turadi.
2. **Narx blokidan aniq ajralib turishi, lekin u bilan yaxlit qolishi kerak:** Yuqoridagi yumaloq (`rounded-[19px]`) umumiy narx va tugmalar bloki ostiga **nafis pastga tushuvchi soya** (`0 1px 0` + `0 12px 20px -14px`) berildi; undan `16px` nafas oluvchi oraliqdan so‘ng shu yaxlit oq karta ichida alohida yumaloq (`rounded-[14px]`), `#F3F6FB` fonli va `#E2E9F2` hoshiyali ixcham *Yetkazib berish* paneli joylashtirildi.
3. **Hudud tanlash va shaffof narx:** Panel sarlavhasida bevosita shahar/tuman tanlagichi (`Toshkent (Chilonzor) ▾`), undan pastda esa ixcham `32×32px` ikonkali 2 ta aniq qator: **Kuryer** (muddat va narx / Investor uchun chizilgan narx + `Bepul`) va **Olib ketish punkti** (vaqt + `Bepul`).

---

## 7. Asaxiy Invest ekotizimi: Oddiy xaridor va Investor (Havaskor) ssenariylari

Asaxiy Invest — kompaniyaning strategik ustunligi, biroq uni haddan tashqari agressiv reklama qilish asosiy xarid konversiyasiga xalaqit berishi mumkin. Shu sababli ikki xil auditoriya uchun ikki xil darajadagi interfeys ishlab chiqildi:

### 7.1. Oddiy xaridor uchun (Minimalist va tushunarli taklif)
- **Narx ostida:** Katta ko‘p qatorli reklama bloki o‘rniga bor-yo‘g‘i 1 qatorli ixcham, bosiladigan satr: **`Investorlarga: +404 180 so‘m keshbek ›`** (Bo‘lib to‘lashda: `Investorlarga: X so‘m/oy ›`).
- **Nima uchun «Asaxiy Invest:» o‘rniga «Investorlarga:»?** Oddiy xaridor «Asaxiy Invest» brendini darhol tushunmasligi mumkin, «Investorlarga: +404 180 so‘m keshbek» esa foydani 1 soniyada tushuntiradi va bosishga qiziqtiradi.
- **Modal oynasi:** Bosilganda ortiqcha matnlarsiz, 3 ta asosiy ustunlikni (`2% keshbek`, `Bepul kuryer`, `Pasaytirilgan nasiya ustamasi`) sodda ko‘rsatuvchi oyna ochiladi.

### 7.2. Investor (`Havaskor`) uchun (Ixcham karta + Bosilganda ochiluvchi tafsilotlar)
- **Karta ixchamlashtirildi:** Avval kartochka ichida *«✓ Bepul kuryer (−30 000 so‘m)»* va *«✓ Xariddan so‘ng tushadi»* satrlari ham ochiq turar, bu esa narx blokini uzaytirib yuborar edi. Endi kartochka yuzasida faqat eng muhimi qoldi: **`Asaxiy Invest [Havaskor]`** va **`+404 180 so‘m keshbek [2%]`** (`82.5px` balandlik).
- **Nima uchun `(i)` oynasi hover emas, faqat bosilganda (`click`) ochiladi?**
  - Dastlab sichqoncha borganda (hover) avtomatik ochilishi sinab ko‘rildi, biroq foydalanuvchi kursorini pastdagi **`Savatchaga qo‘shish`** tugmasiga tushirayotganda `(i)` ustidan o‘tib ketsa, oyna tasodifan ochilib asosiy xarid tugmasini to‘sib qo‘yar edi.
  - Shu sababli `(i)` oynasi **faqat bosilganda** ochiladigan (ichida `×` yopish tugmasi, tashqariga bosish va `Esc` bilan yopiladigan) qilib sozlandi — xarid oqimiga mutlaqo xalaqit bermaydi.
- **Bo‘lib to‘lashda Investor ustunligi:** Faqat *Investor* rejimida *Asaxiy Nasiya* tanlanganda narx Asaxiy Invest firuza (`#007C7C`) rangiga kiradi, standart oylik to‘lov chizib ko‘rsatiladi, umumiy tejamkorlik (`Havaskor · −2 626 800 so‘m foyda`) va bosilganda `3 / 6 / 12 oy` ustama taqqoslash jadvali ochiladi.

---

## 8. Maxsus mahsulot ssenariylari

### 8.1. Sotuvda yo‘q mahsulot (`MacBook Air 13" M4`)
Ko‘plab do‘konlarda sotuvda yo‘q mahsulot «o‘lik sahifa»ga aylanib, foydalanuvchi saytdan chiqib ketadi. Biz konversiyani saqlab qoluvchi maxsus ssenariy ishlab chiqdik:
- **Buy Box:** «Vaqtincha sotuvda yo‘q» holati, sokin rangdagi «Oxirgi sotuv narxi», telefon raqami maydoni + **`Sotuvga chiqqanda xabar berish`** asosiy CTA va **`Sotuvda bor o‘xshash mahsulotlar →`** tezkor sakrash tugmasi.
- **Ikonka bir xilligi:** Narx yonidagi yuqori o‘ng ikonka sevimlilar yurakchasini takrorlamasligi uchun xuddi boshqa mahsulotlardagi kabi **qo‘ng‘iroqcha (`bell`)** ikonkasi qo‘yildi.
- **Asaxiy Invest bloki olib tashlandi:** Sotib olish imkoni bo‘lmagan mahsulotda keshbek va’da qilish mantiqsiz va foydalanuvchini chalg‘itadi.
- **Aqlli muqobillar (`Sotuvda bor o‘xshash noutbuklar`):** Avval o‘xshash tovarlarda telefon, planshet va kitob chiqardi. Endi sotuvda yo‘q noutbukda aynan **hozir sotuvda mavjud, yaqin byudjetdagi MacBook modellari** taklif qilinadi.

### 8.2. Raqamli kitoblar (`Audio` / `Elektron`)
- Fizik mahsulotning yetkazib berish va bo‘lib to‘lash bloklari raqamli kitobda o‘rinli emas.
- `Audio` yoki `Elektron` tanlanganda Buy Box avtomatik soddalashadi: narx ostida **`To‘lovdan so‘ng darhol ochiladi · Asaxiy Books ilovasida`** izohi chiqadi, asosiy tugma **`Elektron kitobni sotib olish`** / **`Audiokitobni sotib olish`** ga o‘zgaradi, kuryer yetkazish bloki esa yashiriladi.
- Agar to‘plamda fizik aksessuar/kitob qo‘shilsa, qaysi biri ilovada ochilishi, qaysi biri kuryer bilan kelishi aniq belgilab ko‘rsatiladi.

---

## 9. «Birgalikda foydaliroq», Xususiyatlar va Sharhlar/Savollar

- **Birgalikda foydaliroq (Cross-sell):**
  - Mahsulot kartochkalaridagi rasmlar yiriklashtirilib (`146×146px`), sof oq fonga o‘tkazildi.
  - Smartfon rangi o‘zgarganda mos rangli *Apple MagSafe* g‘ilofi avtomatik almashadi va rangi aniq yoziladi.
  - **Takrorlanuvchi matnlar tozalandi:** Avval bir joyning o‘zida «−49 000 so‘m tejaladi», «−49 000 so‘m foyda», «To‘plam chegirmasi: −49 000 so‘m» kabi bir xil ma’lumot 3 marta qaytarilar edi. Endi yakun bloki ixcham va aniq: oddiy foydalanuvchiga aniq **To‘plam tejamkorligi**, investorga esa **To‘plam chegirmasi** va **+Keshbek** alohida satrlarda. Oddiy foydalanuvchidan ortiqcha takroriy *Investorlarga* qatori olib tashlandi (chunki u yuqoridagi narx blokida bor).
- **Barcha xususiyatlar:** Keraksiz `6/18` ko‘rinishidagi sonli beyj barcha joydan olib tashlandi; nuqtali yo‘naltirgichlar (`dot-leader`) va silliq ochilish animatsiyasi (`specs-fade-mask`) qo‘llanildi.
- **Sharhlar va Savollar:** O‘ngdagi harakat tugmasi faol tabga qarab avtomatik o‘zgaradi — *Sharhlar* da **`Sharh qoldirish`**, *Savollar* ga o‘tganda **`Savol berish`**.
- **Desktop Sticky Mini-Bar:** Skroll `700px` dan pastga tushib, Buy Box ko‘zdan yo‘qolgandagina paydo bo‘ladi — ortiqcha og‘ir soyasiz, `1px` chiziq bilan.

---

## 10. Savatcha, Taqqoslash va Sevimlilar sahifalari

- **Alohida to‘liq sahifalar:** Savatcha, Taqqoslash va Sevimlilar kichik qalqib chiquvchi oynalar emas, o‘ziga mos tuzilmali alohida sahifalar sifatida ishlab chiqildi (Taqqoslashda parametrlar bo‘yicha qator-qator solishtirish va farqlarni ajratish, Sevimlilarda tezkor savatga o‘tkazish).
- **Bo‘sh holatlar (Empty States) bir xilligi:** Taqqoslash va Sevimlilar bo‘sh bo‘lganda sahifa ostida ortiqcha tovar kartalari ko‘rsatilar edi — ular olib tashlanib, Savatcha bo‘sh holati bilan 100% bir xil, toza va foydalanuvchini katalogga yo‘naltiruvchi tuzilmaga keltirildi.
- **Savatcha narx aniqligi:** Oylik to‘lov ko‘rsatkichi savatchada faqat foydalanuvchi *Bo‘lib to‘lash* rejimini tanlaganda chiqadi — *To‘liq to‘lov* rejimida ortiqcha raqamlar ko‘zni charchatmaydi.

---

## 11. Global Footer — Asaxiy.uz rasmiy tuzilmasi va vizual muvozanat

Footer faqat Bosh sahifada emas, **barcha sahifalarda** (Bosh sahifa, PDP, Savatcha, Taqqoslash, Sevimlilar — desktop va mobil) yagona standartda ishlaydi:
1. **Ko‘k brend polosasi va 4 ta afzallik kartasi:** Sof `#006BFF` polosa ichida ajratuvchi chiziqlarsiz toza oq karta (`rounded-[20px]`), `asaxiy.uz` ning **4 ta rasmiy SVG ikonkasi** (`market.svg`, `fast-delivery.svg`, `card.svg`, `return.svg`) asl proporsiyasida (atrofidagi sun’iy kvadrat fonlarsiz). Ustun kengliklari `Endi bozorga borishga hojat yo‘q` sarlavhasi bitta qatorda sig‘adigan tarzda kalibrlangan.
2. **5 ustunli optik teng oraliqli panjara:**
   - Avval oddiy `grid` qo‘llanganda matn uzunligi har xil bo‘lgani uchun ustunlar orasida notekis bo‘shliqlar (32px dan 125px gacha) paydo bo‘layotgan edi.
   - **Yechim:** `lg:flex lg:items-start lg:justify-between` texnikasi orqali barcha 5 ustun (*Asaxiy haqida*, *Mijozlar uchun*, *Ma’lumotlar*, *Yetkazib berish va do‘konlar*, *Biz bilan aloqa + Ijtimoiy tarmoqlar*) orasidagi masofa aynan teng (**64.5px**) bo‘ldi, `«Asaxiy Plus» Ommaviy Oferta Shartnomasi` bir qatorda tekis joylashdi, satrlar vertikal oralig‘i ixchamlashtirildi (`space-y-2`).
   - `Asaxiy Invest` havolasi qolgan barcha havolalar bilan bir xil neytral uslubda qoldirildi.
3. **«Yetkazib berish va do‘konlar» tugmalari:** 3 ta aniq `52px` taktil karta (*Bizning do‘konlar*, *Olib ketish punktlari*, *Yetkazib berish*).
4. **7 ta rasmiy to‘lov logotipi:** `asaxiy.uz` dan yuklab olingan rasmiy **Uzcard · Humo, Visa · Mastercard, Payme, Xazna, Uzum Bank, Click, Paynet** logotiplari `60px` balandlikdagi bir xil kartochkalarga optik balandligi kalibrlanib (`21px–29px`) joylashtirildi.

---

## 12. Mobil tajriba (`iPhone 18 Pro · 402×874`) va Adaptivlik

- **Avtomatik mobil va planshet reflow:** Avval telefon ekranidan to‘g‘ridan-to‘g‘ri kirilganda desktop sarlavha yuklanib, qidiruv qirqilib qolar va gorizontal skroll paydo bo‘lar edi. Endi `isCompactMobile()` (`≤768px` yoki Mobil rejim) orqali mobil ko‘rinish avtomatik ishga tushadi, gorizontal skroll **0px** (`WCAG 2.2 Reflow`).
- **Mobil PDP konversiya tartibi:** Asosiy oqimda foydalanuvchi galereya va uzun xususiyatlardan o‘tmasdan oldin qaror qabul qila olishi uchun tartib qayta qurildi: **Sarlavha + Reyting → Ixcham galereya → Rang/Xotira variantlari → Narx + Yetkazish + Xarid tugmalari → Xususiyatlar va Brend**.
- **Native ilova navigatsiyasi:**
  - Pastki qismda 5 tugmali qulay panel (**Asosiy**, **Katalog**, **Savatcha**, **Sevimlilar**, **Kabinet**).
  - 18 ta toifani ichma-ich ochuvchi mobil **Katalog** oynasi.
  - Mobil header’da **`O‘zb / Рус`** til almashtirgichi va `aria-label` li foto-qidiruv tugmasi.
  - Bosh sahifada 2 ustunli mobil mahsulot kartochkalari va barmoq bilan suriladigan tezkor kategoriyalar.

---

## 13. Qulaylik (WCAG 2.2), Ikki tilli interfeys va Texnik arxitektura

- **Accessibility (WCAG 2.2):** Barcha interaktiv tablar (`role="tablist"`, `aria-selected`), variant tanlagichlar (`aria-pressed`), ochiluvchi menyu va popoverlar (`aria-expanded`), hamda ikonkali tugmalar (`aria-label`) ekran o‘quvchi qurilmalar (screen reader) uchun to‘liq belgilandi; barcha modallar `Esc` tugmasi bilan yopiladi.
- **To‘liq `O‘zb / Рус` lokalizatsiya:** Statik yozuvlar, dinamik narx va keshbek iboralari, bo‘lib to‘lash shartlari, 18 ta kategoriya, barcha modallar va global footer bir klikda to‘liq rus tiliga o‘tadi.
- **Lokal aktivlar va mustaqillik:** `Asaxiy Sans` shriftlari, mahsulot rasmlari, 7 ta to‘lov logotipi va 4 ta footer SVG fayllari loyiha ichida lokal saqlangan — bu sahifaning tez ochilishini va tashqi havolalar uzilib qolmasligini kafolatlaydi.

---

## 14. O‘zgarishlarning umumiy matritsasi (Avval → Endi → Natija)

| Yo‘nalish | Avvalgi holat | Yangi konsept | Kutilayotgan UX / Biznes natija |
| :--- | :--- | :--- | :--- |
| **Header** | 7–8 ta tugma, tepada `Toshkent` tanlagichi | Toza 4 ta asosiy tugma, aqlli sticky qator, telefon + Telegram/Instagram | Qidiruv va savatchaga tezroq fokus, vizual tozalik |
| **Katalog menyusi** | Qisqa ro‘yxat, ichki skroll, hover pirillashi | Barcha 18 kategoriya skrollbarsiz, `26px` Ozon-tipografika, silliq pill | Katalog chuqurligini 100% ko‘rsatish va tezkor navigatsiya |
| **Galereya** | Qo‘shaloq ramka, kulrang rasm foni | Sof oq alohida kartalar, sticky-glide, `Kafolat 1 yil` + `Video sharh` | Oq fonli real katalog rasmlari bilan mukammal uyg‘unlik |
| **O‘rta ustun** | Takroriy `Holati` va `Yetkazish`, 0 sharhda `5.0`, SKU uzilishi | Faqat pasport ma’lumotlari, halol reyting, to‘liq SKU/g‘ilof sinxronizatsiyasi | Ishonch ortishi va xato buyurtmalarning kamayishi |
| **Narx va Bo‘lib to‘lash** | To‘lov rejimlarining aralashuvi, nomuvofiq summalar, og‘ir CTA soyalari | Qat’iy ajratilgan tablar, yagona hisob markazi, toza tugma chegaralari | Bo‘lib to‘lash konversiyasining oshishi, shikoyatlarning kamayishi |
| **Yetkazib berish** | Sayt foniga qo‘shilib ketgan blok, shahar tanlash imkoni yo‘q | Yaxlit oq karta ichida soyali ajratish + `#F3F6FB` ixcham panel + hudud tanlagich | Yetkazish shartlarining 100% shaffofligi |
| **Asaxiy Invest** | Uzun reklama matnlari yoki hoverda tugmani to‘suvchi oyna | Oddiy xaridorga 1 qator, Investorga ixcham karta + click `(i)` popover | Invest dasturiga qiziqish ortishi, asosiy CTA to‘silmasligi |
| **Sotuvda yo‘q tovar** | O‘lik sahifa, mos bo‘lmagan tavsiyalar | SMS-xabar berish, `bell` ikonkasi, faqat mavjud noutbuk muqobillari | Yo‘qotilgan trafikni muqobil xaridga aylantirish |
| **Kitoblar** | Fizik va raqamli formatlar aralash | Narxsiz Format + Til/Yozuv tanlagichi, raqamli kitobda alohida CTA | Asaxiy Books konversiyasi va tushunarliligi |
| **Global Footer** | Faqat bosh sahifada, notekis ustunlar | Barcha sahifalarda, rasmiy 4 SVG + teng `64.5px` 5 ustun + 7 to‘lov logosi | Brend yaxlitligi va to‘lov ishonchi |
| **Mobil (`402×874`)** | Desktop qirqilishi, pastda qolib ketgan CTA | Native 5-tab bar, konversiyaga mos blok tartibi, `0px` overflow | Mobil xarid konversiyasining sezilarli o‘sishi |
