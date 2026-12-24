# MAAG — collection page with footer overscroll

Static prototype of the MAAG collection page. The footer fills one screen;
scrolling past it fills a progress line and opens the new-arrivals block
(ZARA-style overscroll).

Open `maag-1115/index.html` in a browser, no build step.

- `assets/` — images and SVG icons exported from Figma
- Overscroll threshold, decay and View Transition are in the script at the bottom of `index.html`
- With `prefers-reduced-motion` the overscroll is off and «Новинки» works as a plain link

## Structure

- `index.html` — project selector (tabs MAAG / VILET, task list in each)
- `shared/` — общее меню переключения состояний прототипов (`state-menu.css` + `state-menu.js`, Figma «MAAG» → system-menu). Десктоп: панель закреплена внизу по центру; ≤760px: кнопка «Меню» справа внизу, панель раскрывается над ней и закрывается по выбору, клику снаружи и Esc. Подключено в `maag-1137/` и `ecru-173/`; API: `StateMenu.mount({get})`, `menu.update()`
- `maag-1110/` — MAAG catalog with quick add to cart (1440 / 360, with the mobile tab bar, from Figma «MAAG» frames «1440 - catalog» / «360 - catalog»)
  - «+» on a card opens colour + size: a panel over the lower edge of the photo on desktop, a dimmed bottom sheet on ≤760px; tapping a size adds the item at once, «Отменить» undoes it, the header cart badge counts
  - Esc / outside click / ✕ close the picker; the second icon in the 360 header switches to one column
  - Colour is picked by photo thumbnails (52×70); the card photo follows the chosen colour. Per-colour photos and stock are stubbed in the script (`BODY`, `stub`)
- `maag-1115/` — MAAG collection page with footer overscroll (1440 / 360, Figma «MAAG-1115 Редизайн футера»)
  - Footer: «Новинки» + progress line, «Подписка на рассылку» with an underlined e-mail field and arrow button (inline validation / thank-you message), О нас / Магазины / Карьера, VK / Telegram
  - ≤760px: 48px header (burger, logo, search, location), two-column cards, bottom tab bar (Главная / Каталог / Корзина / Профиль)
  - Header icons (location, profile, bookmark) are redrawn as plain 1px strokes: the Figma export draws them through a mask with a doubled stroke, which renders heavier in some browsers
  - Tab bar, search and mobile logo icons from `maag-1110`
- `maag-1137/` — MAAG, единый чекаут без отдельной регистрации (1440 / 360, Figma «MAAG», секция «Регистрация в чекауте 7.12.2026»)
  - Телефон + код из СМС прямо в «Данных получателя»: известному клиенту подтягиваются имя, фамилия, email; новому те же поля появляются на месте, плюс два согласия (обработка ПД обязательно, рассылка отдельно, оба без предвыбора)
  - Состояния переключаются панелью внизу или хэшем: `#phone`, `#code`, `#new`, `#newfilled`, `#known`, `#blocked`, `#exhausted`, `#errors`
  - Код из СМС: `1234`; номер +7 (953) 240-02-32 «есть в базе», +7 (900) 000-00-00 заблокирован, любой другой считается новым клиентом
  - Не из макета (добавлено для работы прототипа): текст «Неверный код», окно «Заказ принят» с напоминанием подтвердить email по письму, выбор магазина одним кликом (только «Авиапарк»)
  - Фото товаров сжаты из экспорта Figma до 408 px по ширине, карта и иконки как в макете
- `ecru-173/` — ECRU, доработка анимации зума при наведении (ссылка `/ecru-173/`)
  - Вкладки «Главная» / «PLP» в плавающей панели внизу; варианты hover переключаются кнопками, длительность и кривая регулируются
  - Главная: вёрстка по Figma «ECRU» (1440 / 768 / 360), 4 плитки категорий, варианты hover + «Сейчас» для сравнения: засветление остальных (как на Bershka), мягкий зум 1.08 (медленно, ease-out), блюр остальных (матовое стекло)
  - PLP: карточки каталога «Джинсы», варианты B кроссфейд, C синхронный микро-зум, D шторка, E сдвиг, F скраббинг + «Сейчас»
  - Фото PLP подгружаются с CDN ecrubrand.com (нужен интернет); остальные ассеты лежат в `assets/`. Текст hero 2 сделан белым ради читаемости на затемнённом фото, в макете он чёрный
  - Старт с нужным вариантом по хэшу: `ecru-173/#dim`, `#plp-D` и т. д.
- `ecru-211/` — ECRU, поп-ап «Распродажа» на главной и анимация его появления (ссылка `/ecru-211/`, Figma «ECRU», фрейм «tile B»)
  - Поп-ап 440 px по макету: фото, «РАСПРОДАЖА», «Скидки до -50%», «Смотреть всё», «Женское» / «Мужское», затемнение 50%; закрывается крестиком, Esc, кликом по затемнению и любой кнопкой
  - Анимация появления: мягкий подъём, 380 мс, ease-out, сдвиг 16 px, затемнение 260 мс; закрытие 200 мс. Анимируются только `opacity` и `transform`; при `prefers-reduced-motion` остаётся быстрый fade
  - Страница собрана как `ecru-173` (+ верхняя полоса и бегущая строка из макета), ассеты в `assets/`. Кнопка «Показать снова» внизу нужна для показа
  - Не из макета: ховеры кнопок поп-апа, автопоказ через 0,7 с (в проде 5–8 с и один раз за сессию)
- `vilet-132/` — VILET home page with expanding menu (1440 / 768 / 360 from Figma «main-menu 18-11-2026»)
  - Menu opens from the burger, «Одежда» expands the submenu (side panel on desktop/tablet, replaces the list on mobile), Esc / overlay / ✕ close it
  - Placeholders (grey blocks) mark photos not yet exported from Figma: «Pants» heroes, «Tops»/«Looks» tiles, #VILETLOOKS grid
- `vilet-181/` — VILET, новогодняя тема 2026-2027: кнопка «В избранное» (ссылка `/vilet-181/`)
  - По клику контур сердца перетекает в серебристую звезду и затем в залитое сердце, 920 мс; снятие из избранного без анимации
  - `favorite-button.js` — веб-компонент без зависимостей, `spec.md` — подключение, тайминги и что проверить
