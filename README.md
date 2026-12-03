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
  js/components/              # navbar, photoGrid, productCards, sidebar-ууд
  js/layouts/                 # page, sidebarPage, notification
  js/pages/                   # home, parts, cart, services, contact, notFound
  js/services/                # productService, imageService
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

Үнэ нь жишээ (₮) бөгөөд бодит дэлгүүрийн үнэ биш. Зураг: Wikimedia Commons (CC BY / CC BY-SA / Public Domain), эх сурвалж `src/data/imageCredits.json`-д.
