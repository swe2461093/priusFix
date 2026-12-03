# PriusFix — SPA (CON354, 4–6-р ажил)

"Хүнсний найрлагын мэдээллийн сангаар Single Page Application бүтээх" номын II бүлгийн (2.1–2.13) жишээг өөр сэдвээр — **зөвхөн Toyota Prius машинд зориулсан сэлбэг, тоноглол, гоёл чимэглэл, обуд-дугуй, засварын үйлчилгээний сайт** болгон бүрэн өөрчилж бүтээсэн SPA. Vanilla JavaScript (ES modules), Bulma, Sass, Font Awesome.

Гүйцэтгэсэн: **Б.Бүдрагчаа (SWE24)**

Сайт: https://swe2461093.github.io/priusFix/

| Ажил | Номын хэсэг | Энэ төсөлд |
|---|---|---|
| 4-р ажил | 2.1–2.5 | Төслийн бүтэц, Bulma + Sass, hash router (query-тэй), хуудсуудыг салгах, renderPageLayout, navbar, монгол/англи хэл, бодит зурагтай сэлбэгийн картууд, сагсны жишээ |
| 5-р ажил | 2.6–2.9 | JSON өгөгдөл + service давхарга, sidebar хайлт/шүүлт (ангилал, Prius-ийн загвар, үнээр эрэмбэлэх), сэлбэгийн зураг (modal), өгөгдлийн MN/EN хөрвүүлэлт |
| 6-р ажил | 2.10–2.13 | Prius-ийн интерактив зураг (хэсэг дээр дарахад сэлбэг), сагс ба үнийн тооцоо, QPay / SocialPay / карт (туршилтын горим), засварын цаг захиалга, footer |

## Ажиллуулах

```
npm install
npm run build:css     # src/scss/main.scss → src/css/main.css
npm start             # http://localhost:5500/
```

GitHub Pages: `npm run docs` нь src-ийг docs руу хуулна, Pages-ийн эх үүсвэр `main /docs`. Өгөгдлийг fetch-ээр уншдаг тул сайтыг file://-ээр биш, http сервер (npm start, Live Server)-ээр нээнэ.

## Бүтэц

```
src/
  index.html                  # цорын ганц HTML
  css/main.css                # Sass-аас үүссэн загвар
  data/products.json          # Prius-ийн сэлбэг, тоноглол, обуд, дугуй (монгол нэр, үнэ, загвар)
  data/imageCredits.json      # зургийн эх сурвалж, лиценз
  img/products/               # сэлбэгийн бодит зургууд (Wikimedia Commons)
  js/app.js                   # эхлэл: хэл → navbar → router
  js/config.js                # өгөгдлийн зам, Prius-ийн загварууд (20, 30, α 40, 50, 60)
  js/router.js, routes.js     # hash → хуудас, query параметр (#/parts?cat=Тоормос)
  js/i18n/                    # i18n.js (t, tr, toggleLanguage), translations.js (mn, en)
  data/txt.json, checkout.json, services.json   # 6-р ажлын өгөгдөл
  img/prius.svg               # интерактив машины зураг
  js/components/              # navbar, footer, productCards, sidebar-ууд, priusMap, infoModal, paymentModal, bookingModal, serviceCard, toast
  js/layouts/                 # page, sidebarPage, splitPage, gridPage, notification
  js/pages/                   # home, parts, cart, services, contact, notFound
  js/services/                # productService, imageService, dataService, cartService, bookingService
  js/fn/                      # хайлт, sidebar, формат
  js/data/showcase.js         # нүүр, үйлчилгээ, сагсны жишээ бараа
  scss/                       # main + components + layouts
tools/                        # serve.mjs (статик сервер), copyDocs.mjs
```

## Номын кодоос өөрчилсөн зүйлс

### 4-р ажил (2.1–2.5)
- **Сэдэв:** хүнсний мэдээллийн сан → Toyota Prius-ийн сэлбэг, засварын дэлгүүр. Хуудсууд: Нүүр, Сэлбэг, Сагс, Үйлчилгээ, Холбоо барих, 404.
- **router.js** — `parseHash()` нь `#/parts?cat=Тоормос&model=Prius 30` гэх мэт query-г задалж хуудсанд дамжуулна; хуудас солигдоход дээш scroll хийнэ; олдохгүй хаяг → 404.
- **routes.js** — хуудас бүр `js/pages/`-д тусдаа модуль.
- **pageLayout.js** — `renderPageLayout({ id, title, subtitle, icon, content })`: гарчиг, Font Awesome дүрс, дэд гарчиг.
- **navbar.js** — цэсийг `NAV_LINKS` массиваас үүсгэнэ, идэвхтэй цэсийг тодруулна, burger товч, EN/МН хэл солих товч.
- **i18n** — `t(key, params)` (`{n}` орлуулга), `tr({mn, en})`, хэл localStorage-д хадгалагдана, `?lang=mn|en` URL параметр.
- **photoGrid.js + showcase.js** — сэлбэг, обуд, чимэглэлийг бодит зураг, монгол нэр, үнэ, хямдралын хувьтай карт болгон харуулна; сагсны хүснэгт (тоо × үнэ, нийт).
- **Загвар** — Bulma-г Sass-аар өөрийн өнгөөр (ногоон `#0e9f6e`, хар хөх `#0b1f3a`) тохируулсан.

### 5-р ажил (2.6–2.9)
- **2.6 Service давхарга** — 61 барааны өгөгдөл `data/products.json`-д (код, бүлэг, ангилал, монгол нэр, тохирох Prius загвар, үнэ, хуучин үнэ, брэнд, баталгаа, үлдэгдэл). `config.js`-д зам төвлөрсөн, `productService.js` JSON-ийг нэг удаа татаж cache-лана.
- **2.7 Хайлт, шүүлт** — `sidebarPageLayout.js` + 3 sidebar компонент: нэр/кодоор хайх, Prius-ийн загвар, эрэмбэлэх (үнэ ↑↓, нэр), карт дээр харуулах мэдээлэл; Сэлбэг / Тоноглол, чимэглэл / Обуд, дугуй гэсэн нээгддэг ангиллын цэс (тоотой). Номын хүснэгтийн оронд дэлгүүрт тохирох карт (хямдралын %, хуучин үнэ, үлдэгдэл). `#/parts?cat=Тоормос&model=Prius 30` гэж URL-ээр шүүнэ. Гар утсанд sidebar off-canvas.
- **2.8 Зураг** — 103 бодит зураг (`img/products/<код>_<дугаар>.jpg`). `src/tools/generate-images-json.mjs` (`npm run build:images`) хавтсыг уншиж `images.json` үүсгэнэ. Карт дээр эхний зураг + "Зураг (n)" товч → `imageModal.js` (← → товч ба сум, эргэлддэг, ESC, бүтэн дэлгэц, зохиогч/лиценз/эх сурвалж).
- **2.9 Хэл солих** — `tools/convertProductsMnEn.mjs` (`npm run convert:mnen`) нь `tools/dictionaryMnEn.json` толиор текст бүрийг `{ mn, en }` болгож `productsMnEn.json` үүсгэнэ, орчуулгагүй утгыг хэвлэнэ. Карт, ангиллын цэс `tr()`-ээр одоогийн хэлээр; хайлт хоёр хэлний нэрээр ажиллана; ангиллын түлхүүр монгол тул URL хоёр хэлэнд ижил.

### 6-р ажил (2.10–2.13)
- **2.10 Интерактив зураг** — аймгийн газрын зургийн оронд `img/prius.svg` (7 хэсэг: урд, хөдөлгүүр, дээвэр, салон, гибрид, хойд, дугуй). `priusMap.js` хэсэг бүрийг дарж (гар, хулгана) сонгоно → `infoModal.js` тухайн хэсгийн сэлбэгийг зураг, үнэтэй нь харуулна → `#/parts?zone=engine`. `data/txt.json` танилцуулга, хэсгийн нэр; `dataService.js` JSON/SVG-г cache-лна; `splitPageLayout.js` нүүр хуудсыг хуваана.
- **2.11 Тооцоо, төлбөр** — `cartService.js` (localStorage + `cart-change` event → navbar-ийн тоо), `cartCalc.js` (хямдрал, ангиллын суурилуулалтын хөлс, хүргэлт, НӨАТ), `cartPage.js`, `paymentModal.js`: QPay (QR), SocialPay (утасны дугаар шалгах), карт (банкны хуудас руу, картын дугаар асуухгүй), дансаар. **Туршилтын горим — бодит төлбөр хийгдэхгүй.** `data/checkout.json` хүргэлт, хөлс, банкнууд.
- **2.12 Grid, форм** — `data/services.json` (8 үйлчилгээ, ажлын цаг), `gridPageLayout.js`, `serviceCard.js`, шошгоор шүүх; `bookingModal.js` цаг захиалгын форм (утас, улсын дугаар, ням гараг, захиалагдсан цаг шалгана), `bookingService.js`, "Миний захиалсан цагууд" (цуцлах).
- **2.13 Footer, холбоо барих** — `footer.js` бүх хуудсанд (хэл, сагс өөрчлөгдөхөд дахин зурна); `contactPage.js` хаяг/утас (жишээ), зурвасын форм, 103 зургийн эх сурвалжийн хайлттай хүснэгт.

Үнэ нь жишээ (₮) бөгөөд бодит дэлгүүрийн үнэ биш. Зураг: Wikimedia Commons (CC BY / CC BY-SA / Public Domain), эх сурвалж `src/data/imageCredits.json`-д.
