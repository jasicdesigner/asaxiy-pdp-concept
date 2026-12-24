# Asaxiy.uz Konsept — UI/UX Dizayn Tizimi Qoidalari

## 1. Yuzalar va Chiziqlar Qoidasi: «Yoki Fon, Yoki Chiziq — Ikkalasi Birga Emas»

Oq karta (`#FFFFFF`) ichida joylashgan va o‘zining alohida tusli foniga ega ichki elementlarga qo‘shimcha `1px` tashqi chiziq (`border`) qo‘yilmaydi. Ikkalasini birga ishlatish «ramka ichida ramka» (double framing) vizual shovqinini keltirib chiqaradi.

### A. Chiziqsiz (Borderless Tonal) bo‘lishi shart bo‘lgan ichki bloklar
Quyidagi ichki elementlar **tashqi `border`siz**, aniq tonal fon bilan ishlanadi (barcha ekranlarda tiniq ko‘rinishi uchun fon `#FFFFFF` dan kamida 4–6% farq qilishi kerak):

| Element turi | Tonal fon (Normal) | Hover fon | Misollar |
|---|---|---|---|
| Neytral info / metama’lumot chiplari va kartalari | `#F3F6FA` | `#EAF0F8` | `Artikul` chipi, `Yetkazib berish` bloki (`.deliv-tray`), `To‘plam yakuni`, sharh/javob qutilari, bo‘sh holat ikonka qutilari, brend emblem qutisi, footer foydali havolalar va to‘lov kartochkalari |
| Ikkilamchi ko‘k tugmalar va raqamli kirish bloklari | `#EAF3FF` | `#DCEBFF` | `Hoziroq xarid qilish`, raqamli kitob eslatma bloki, savatcha soni stepper (`− 1 ta +`) |
| Asaxiy Plus qatorlari | `#F4F1FF` | `#ECE6FF` | Buy Box’dagi `Plus bilan +... keshbek` qatori (`.pl-benefit`) |
| Asaxiy Invest / foyda / status chiplari | `#EDF8F6` | `#E1F4F0` | `Investorlarga / Havaskor` qatori (`.inst-inv-strip`), `Asaxiy Books nashri`, `Eng qulay`, `Investor chegirmasi`, `Xabarnoma yoqildi` holati |
| Muddatli to‘lov ikkilamchi apelsin tugmalari | `#FFF1E6` | `#FFE3CC` | Sevimlilar / Taqqoslashdagi `Nasiya` tugmalari va chegirma filtri |

> **Ichki ajratuvchi chiziqlar (hairline dividers):** Ramkasiz tonal blok *ichida* ma’lumotni ajratish uchun nozik ichki chiziqlar (`1px solid #E2E8F2` yoki `#DFE6F0`, masalan `Toshkent | Viloyatlar` vertikal chizig‘i va `Almashtirish` tepasidagi chiziq) saqlanib qoladi.

### B. Sahifa darajasidagi tashqi oq kartalar — Gibrid Borderless Elevation Tizimi
Sahifa darajasidagi oq kartalar (`Galereya`, `Xususiyatlar`, `Brend kartasi`, `Buy Box`, `Ovoz bering`, `Birgalikda foydaliroq`, `Mahsulot ta’rifi`, `Sharhlar va savollar`, Bosh sahifadagi `Kun mahsuloti`, `Tezkor kategoriyalar`, tovar kartochkalari, brend tugmalari, `Savatcha`, `Sevimlilar`, `Taqqoslash`, `.visit-item`, `.pl-digital`) **tashqi `1px` chiziqsiz (`border: 0`)** ishlanadi:
- **Sahifa foni (canvas):** `#F1F4F9` (sof oq `#FFFFFF` kartalar arzon va yorqin monitorlarda ham tiniq ajralib turishi uchun).
- **Elevation tokenlari:** `.surface-card` (statik bloklar) va `.surface-card-interactive` (bosiladigan kartochkalar, hover holatida mayin ko‘tarilish soyasi) — ko‘p qatlamli nafis soya (`0 1px 2px rgba(15,23,42,0.04), 0 6px 20px -12px rgba(15,23,42,0.08)`).
- **WCAG 2.2 High Contrast himoyasi:** `@media (forced-colors: active)` rejimida barcha `.surface-card` va `.surface-card-interactive` bloklariga avtomatik `1px solid CanvasText` ramka qaytadi.

### C. Chiziq (`border`) ALBATTA saqlanishi shart bo‘lgan elementlar (WCAG 1.4.11)
1. **Oq karta ichidagi oq interaktiv boshqaruv elementlari (White-on-White):**
   - Variant chiplari (`256 GB / 512 GB / 1 TB`, `Qog‘oz / Audio / Elektron`, `Lotin / Kirill / Ruscha / Inglizcha`, `3 oy / 6 oy / 12 oy`).
   - Tanlanadigan mahsulot kartalari (`Birgalikda foydaliroq` ichidagi 3 ta mahsulot kartasi hamda `Sotuvda bor o‘xshash noutbuklar` ichki kartochkalari — faol ko‘k `#006BFF` va nofaol kulrang `#E4E8EF` holati aniq ajralib turishi shart).
   - Oq ikonka tugmalari (`Taqqoslash`, `Sevimlilar`, `Ulashish`, `Kafolat 1 yil`, `Video sharh`, `Parcha o‘qish`, `Audio parcha`, karusel o‘qlari).
   - Yagona hamkorlar ro‘yxati (`.inst-sheet` — oq fonda oq qatorlar).
   - Matn kiritish maydonlari (`input`, `select`, `textarea`, qidiruv satri) — foydalanuvchi kiritish maydonini aniq ko‘rishi shart.
2. **Faol (selected / pressed) holatlar:** faol galereya kichik rasmi (`2px solid #006BFF`), tanlangan variantlar, faol tablar va fokus halqalari (`focus-visible`).
3. **Yopishqoq strukturaviy chegaralar:** sticky `Header` pastki ajratuvchi chizig‘i va `Footer` / mobil pastki panel (`reach-bar`) yuqori ajratuvchi chizig‘i.

---

## 2. Loyiha Texnik Qoidalari
- `index.html` va `asaxiy_uz_universal_pdp_asaxiy_invest (1) (1).html` har doim 100% bir xil (sinxron) saqlanadi.
- `assets/market.css` oldindan kompilyatsiya qilingan statik CSS — unda yo‘q yangi Tailwind arbitrary klasslarini ishlatmang; kerak bo‘lsa `<style>` ichida yoki `assets/plus/plus.css` da aniq semantik CSS klass yozing va `?v=N` kesh versiyasini oshiring.
- Interfeys doim ikki tilda (`O‘zb` va `Рус`) to‘liq mos ishlaydi.

## 3. Asaxiy UI ikonkalari

- Har qanday yangi interfeys ikonkasi uchun avval [ikonka qo‘llanmasi](assets/icons/README.md) va [tasdiqlangan namunalar](docs/Asaxiy-UI-Icons.svg) bilan tanishing. Mavjud belgi mos kelsa, uni `ico()` yoki `featureIcon()` orqali qayta ishlating.
- Yangi geometriya faqat `assets/icons/asaxiy-icons.js` ichida yaratiladi. 24×24, yumaloq uch va tutashuvlar, 1.8 birlik kontur, 12–16 px ko‘rinishda 1.95 birlik saqlanadi. Har bir nom uchun o‘zbekcha va ruscha yorliq kiriting. Rasmiy logolar, ijtimoiy tarmoq va to‘lov tizimlari belgilari alohida saqlanadi.
- O‘zgarishdan keyin `python3 assets/icons/build.py`, so‘ng `python3 assets/icons/build.py --check` ni ishlating. Katalog va haqiqiy sahifada kichik o‘lcham, optik vazn va tanlangan holatni tekshiring. Manba, yangilangan HTML, SVG jadval va ZIP bir versiyada saqlanadi.

## 4. Versiyalash va GitHub Pages nashri — majburiy

- Har bir nashrda avval GitHub’dagi eng yangi `main` bilan loyiha mosligini tekshiring. Nashr uchun bitta yangi commit tayyorlang. Versiya HTML ichida saqlanadi. Foydalanuvchi brauzeridan GitHub API orqali versiyani hisoblamang.
- Oxirgi o‘zgarishdan keyin commitdan oldin `python3 scripts/version.py` buyrug‘ini ishga tushiring. Skript V2.8 boshlang‘ich nuqtasidan keyingi commitlar soni bo‘yicha navbatdagi raqamni hisoblaydi. Mahalliy HEAD eskirgan bo‘lsa, `--repo` orqali eng yangi main tarixining to‘liq nusxasini ko‘rsating. Ikkala HTML nusxasini sinxron saqlang.
- Yangilangan index.html shu nashr commitiga kirishi shart. Commitdan keyin yangi HEAD bilan `python3 scripts/version.py --check` muvaffaqiyatli o‘tishi kerak. Raqamni qaytadan V2.8 ga tushirmang. HTML raqami tarmoqsiz ham ko‘rinsin.
- Pages har safar assets/revision.json ichiga aynan e’lon qilingan commit SHA sini qo‘yadi. Bu mexanizm uchun .nojekyll faylini qaytarmang. Panel raqami va qisqa SHA birgalikda nashrni bildiradi.
- GitHub Pages muvaffaqiyatli tugagach jonli manzilda raqamni, commit belgisini va til almashtirilgandan keyingi holatni tekshiring. Nomuvofiqlik bo‘lsa, bosqichni yakunlangan deb hisoblamang.

## 5. Dizayn tizimi va Ikonkalar katalogini avtomatik sinxronlash — majburiy

- Konseptda har qanday vizual element (rang, shrift, radius, soya, tugma, tovar kartochkasi, menyu, navigatsiya, badge, modal yoki ikonka) o‘zgartirilganda yoki yangi komponent qo‘shilganda, `docs/Asaxiy-Design-System.html` (1:1 ko‘rinish va spetsifikatsiya) hamda `docs/Asaxiy-UI-Icons.html` aynan shu commit ichida birgalikda yangilanishi shart.
- `python3 scripts/version.py` har bir nashr oldidan avtomatik ravishda `assets/icons/build.py` ni ishga tushirib barcha ikonka aktivlarini (`Asaxiy-UI-Icons.svg`, `Asaxiy-UI-Icons.zip`, `images/categories/*.svg`, `index.html`, `docs/Asaxiy-UI-Icons.html`, `docs/Asaxiy-Design-System.html`) yangilaydi va `docs/Asaxiy-Design-System.html` dagi `.ds-ver` versiya belgisini `index.html` bilan bir xil raqamga sinxronlaydi.
- `python3 scripts/version.py --check` esa ikkala HTML nusxasi, Dizayn tizimi versiyasi va ikonka katalogining to‘liq mosligini majburiy tekshiradi.
