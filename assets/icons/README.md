# Asaxiy UI Icons

[Interaktiv katalog](https://jasicdesigner.github.io/asaxiy-pdp-concept/docs/Asaxiy-UI-Icons.html) · [SVG jadval](../../docs/Asaxiy-UI-Icons.svg) · [Alohida SVG fayllari](Asaxiy-UI-Icons.zip)

Do‘kon, katalog va eksport bir xil [vektor manbasidan](asaxiy-icons.js) foydalanadi. Katalogda o‘zbekcha, ruscha yoki koddagi nom bilan qidiring. Dastlabki 81 konturli va 19 to‘ldirilgan namuna keyingi ishlar uchun etalon.

## 1. Chizma parametrlari

| Parametr | Qiymat |
|---|---|
| Ish maydoni | 24 × 24, markaz (12, 12), viewBox 0 0 24 24 |
| Optik hajm | Odatda 18–21 birlik. Tor va keng shakllarning tabiiy nisbati saqlanadi. |
| Kontur | 1.8 birlik. 12–16 px uchun 1.95. Uchlar va tutashuvlar yumaloq. |
| Konturli SVG | Outline, fill none, stroke #172234. Tahrirlanadigan chiziqni saqlang. |
| To‘ldirilgan SVG | Solid, fill #006BFF, stroke none, fill-rule evenodd. Teshiklar shaffof. |
| Shishali SVG | Glass (duotone), 64 × 64 px, orqa qatlam #006BFF (aksiyalar uchun #F8703F), old qatlam xira shisha (Gaussian blur 4.2 px) va sof oq #FFFFFF detallar. |
| Ichki masofa | Alohida chiziqlar orasida taxminan 2 birlik. Kontur chetdan kesilmasin. |
| Rang merosi | Interfeysda currentColor. Eksport ranglari holat ranglarini almashtirmaydi. |
| Yuzalar | Xizmat belgisi #006BFF, foni #EAF3FF, qo‘shimcha chegara yo‘q. Plus va Invest o‘z rangini saqlaydi. |

Bir ikonka bitta tushunchani ifodalaydi. Avval siluetni, keyin ma’noni ochadigan 1–3 detalni chizing. Keraksiz kesishuv, soya, gradient, 3D effekt va ichki yozuv ishlatmang. Landshaft va portret shakllarni bir xil kenglikka zo‘rlab cho‘zmang. Aylana va qiya qirralarni yonidagi to‘g‘ri shakl bilan optik solishtiring.

## 2. Interfeysdagi o‘rni

| Kontekst | O‘lcham va holat |
|---|---|
| Kichik yordamchi amal, strelka | 12–16 px. Bir qatorda optik markazlarni tenglang. |
| Tovar kartochkasi | Sevimlilar va taqqoslash 18 px. Sevimlilar tanlanganda yurak to‘ladi. |
| Profil va katalog | 19–20 px kontur. Faol yoki fokusdagi satr brend rangiga o‘tadi. |
| Desktop sarlavha, mobil navigatsiya | 22 va 23 px. Faol sahifa uchun tayyor Solid varianti, yonida matn. |
| Xizmat va imtiyozlar | 48 px yuzada 29 px belgi, radius 14 px. Ixcham yuzada 40 / 24 / 12 px. |
| Sensorli boshqaruv | Belgini cho‘zmasdan bosish maydonini kamida 44 × 44 px qilishga intiling. Yonma-yon maydonlar kesishmasin. |

Faol holatni faqat rang bilan ifodalamang. Tegishli joyda to‘ldirilgan shakl va aria-current yoki aria-pressed ishlating. Funksional nom tugmaga tegishli. Matn bo‘lmasa, tugmaga ikki tildagi aria-label bering. Ikonka ekran o‘quvchisidan yashiriladi. Asaxiy Plus, Invest, Super narx, to‘lov va ijtimoiy tarmoq logolarini qayta chizmang.

## 3. Ishlatish

```js
ico('package', 'w-5 h-5')                         // buyurtma
ico('search', 'w-4 h-4')                         // kichik kontur
ico('heart', 'w-5 h-5', saved ? 'currentColor' : 'none')
ico('cart', 'w-5 h-5', 'none', isCart)            // tanlangan sahifa
featureIcon('wallet')                            // imtiyoz
AsaxiyIcons.svg('wallet', true, 24)              // mustaqil SVG
```

Saytda faqat mavjud CSS o‘lchamlarini ishlating. Yangi sinf kerak bo‘lsa, uning o‘lchamini CSS da aniq belgilang. Play va pause interfeysda doim to‘ldirilgan. Katalogda ularning ikkala varianti ham mavjud.

## 4. Yangi ikonka yaratish

1. Ma’nodosh belgini katalogdan qidiring. Masalan, buyurtma uchun package, to‘lov tarixi uchun receipt, balans uchun wallet ishlatiladi.
2. Manbadagi ICONS obyektiga barqaror camelCase nomi bilan SVG path qo‘shing. Mavjud ring va boxPath yordamchilaridan foydalanish mumkin. Yangi ikonka boshlang‘ich koordinata sifatida M buyrug‘ini ishlatadi.
3. labels obyektiga shu kalit bilan o‘zbekcha va ruscha nomlarni kiriting. Faol yoki xizmat ko‘rinishi kerak bo‘lsa, SOLID_ICONS ichiga ayni kalit bilan alohida siluet qo‘shing. Ichki kesiklar oq fondan mustaqil bo‘lsin.
4. Loyiha ildizida quyidagi buyruqlarni bajaring. Node.js 18+ va Python 3.9+ kerak. Qo‘shimcha paket talab qilinmaydi.

```sh
python3 assets/icons/build.py
python3 assets/icons/build.py --check
```

Birinchi buyruq HTML dagi kesh versiyasini, SVG jadvalni va ZIP arxivni yangilaydi. Ikkinchisi manba bilan moslikni fayllarni o‘zgartirmasdan tekshiradi. Lokal HTML nusxasi mavjud bo‘lsa, u index.html bilan sinxronlanadi.

5. Katalogda 12, 16, 18, 20, 24 va 32 px ko‘rinishlarni tekshiring. 16 px da mayda detallar qo‘shilib ketmasin. Belgini yonidagi ikonkalar bilan och va to‘q fonda, mobil va desktopda, oddiy va tanlangan holatda solishtiring. Klaviatura fokusi hamda tegish maydonini haqiqiy tugmada sinang.
6. Manba va undan hosil bo‘lgan fayllarni birga saqlang. ZIP ichidagi fayllarni qo‘lda o‘zgartirmang. Keyingi eksport ularni manbadan qayta yaratadi.
