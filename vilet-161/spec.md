# VILET-161: кнопка «В избранное»: сердце → звезда → сердце

Задача: https://jira.awg.ru/browse/VILET-161  
Прототип: https://demi4ev.github.io/maag-design/vilet-161/

## Подключение
```html
<script src="favorite-button.js" defer></script>
<favorite-button label="В избранное"></favorite-button>
<favorite-button pressed></favorite-button>  <!-- товар уже в избранном -->
```
```js
document.addEventListener("favorite-change", async (e) => {
  const button = e.target;
  try {
    await saveFavorite(e.detail.pressed);        // ваш запрос к серверу
  } catch {
    button.pressed = !e.detail.pressed;          // откат без анимации
  }
});
```

## Анимация при добавлении (920 мс)
| Время, мс | Форма | Масштаб | Поворот | Цвет |
|---|---|---|---|---|
| 0–100 | сердце | 1 → 0,85 | 0° | контур чёрный |
| 100–360 | сердце → звезда | 0,85 → 1,15 | 0 → 90° | чёрный → серебро |
| 360–620 | звезда | 1,15 | 90° | серебро, идёт блик |
| 620–920 | звезда → сердце | пружинка к 1 | 0° | серебро → чёрный, проявляется заливка |

Серебро: #787B82, #D0D3DA, #8E9199.

## Поведение
- Снятие из избранного: сразу пустой контур, без анимации.
- prefers-reduced-motion: сразу залитое сердце.
- Начальное состояние с сервера (атрибут pressed): без анимации.
- Иконка 20 px, зона клика 44 px: переменные --fav-size и --fav-hit.

## Проверить
- Chrome, Firefox, Safari, iOS Safari.
- Быстрые повторные клики.
- Клавиатура (Tab, Space, Enter) и подпись в скринридере.
- Кнопка внутри карточки-ссылки: клик не должен открывать товар.
