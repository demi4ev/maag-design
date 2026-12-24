/**
 * <favorite-button> — кнопка «В избранное»: сердце → серебряная звезда → залитое сердце.
 * Без зависимостей. Подключение: <script src="favorite-button.js" defer></script>
 *
 * Атрибуты:  pressed — уже в избранном (без анимации);  label — подпись для скринридера
 *            slow — замедление в N раз, только для просмотра фаз
 * Событие:   favorite-change, detail: { pressed: boolean } — только по клику
 * Стили:     --fav-size (иконка, 20px), --fav-hit (зона клика, 44px), color
 */
(() => {
const HEART = "M16.4922 10.2382L10.0008 16.6667L3.50935 10.2382C2.86308 9.59817 2.5 8.73014 2.5 7.82503C2.5 6.91992 2.86308 6.05188 3.50935 5.41188L3.75744 5.16623C4.40341 4.52654 5.27943 4.16701 6.19296 4.16667C7.10649 4.16633 7.98278 4.52521 8.62923 5.16442L9.99668 6.54327L11.3706 5.16623C11.6906 4.84933 12.0705 4.59794 12.4887 4.42644C12.9068 4.25493 13.3549 4.16666 13.8075 4.16666C14.26 4.16666 14.7081 4.25493 15.1263 4.42644C15.5444 4.59794 15.9243 4.84933 16.2443 5.16623L16.4923 5.41184C17.1376 6.05238 17.5 6.92024 17.5 7.82504C17.5 8.72984 17.1375 9.59768 16.4922 10.2382Z";
// H и S: сердце и звезда с одинаковым набором точек, поэтому их можно смешивать
const H = "M9.997 6.543C10.455 6.084 10.913 5.625 11.371 5.166C11.691 4.849 12.070 4.598 12.489 4.426C12.907 4.255 13.355 4.167 13.807 4.167C14.260 4.167 14.708 4.255 15.126 4.426C15.544 4.598 15.924 4.849 16.244 5.166C16.327 5.248 16.410 5.330 16.492 5.412C17.138 6.052 17.500 6.920 17.500 7.825C17.500 8.730 17.137 9.598 16.492 10.238C14.328 12.381 12.165 14.524 10.001 16.667C7.837 14.524 5.673 12.381 3.509 10.238C2.863 9.598 2.500 8.730 2.500 7.825C2.500 6.920 2.863 6.052 3.509 5.412C3.592 5.330 3.675 5.248 3.757 5.166C4.403 4.527 5.279 4.167 6.193 4.167C7.106 4.166 7.983 4.525 8.629 5.164C9.085 5.624 9.541 6.084 9.997 6.543Z";
const S = "M10.000 0.833C10.104 1.874 10.296 2.827 10.575 3.693C10.769 4.293 11.005 4.851 11.284 5.367C11.563 5.884 11.884 6.359 12.248 6.791C12.612 7.223 13.019 7.613 13.468 7.960C13.915 8.307 14.405 8.611 14.937 8.873C15.075 8.941 15.215 9.006 15.359 9.068C16.461 9.546 17.730 9.856 19.166 10.000C17.905 10.126 16.772 10.381 15.768 10.765C12.352 12.072 10.429 14.873 10.000 19.167C9.570 14.873 7.648 12.073 4.232 10.766C3.228 10.381 2.095 10.126 0.833 10.000C2.270 9.856 3.541 9.545 4.643 9.067C4.787 9.004 4.927 8.939 5.065 8.872C6.130 8.346 7.026 7.652 7.753 6.789C8.480 5.925 9.037 4.892 9.425 3.690C9.704 2.825 9.896 1.873 10.000 0.833Z";
const NUM = /-?\d+(\.\d+)?/g;
const A = H.match(NUM).map(Number), B = S.match(NUM).map(Number);
const mix = t => { let i = 0; return H.replace(NUM, () => (A[i] + (B[i] - A[i++]) * t).toFixed(3)); };
const inOut = t => t < .5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2;
const back = t => 1 + 2.7 * Math.pow(t - 1, 3) + 1.7 * Math.pow(t - 1, 2);
const clamp = t => Math.min(1, Math.max(0, t));
const SILVER = [[120,123,130], [208,211,218], [142,145,153]];

class FavoriteButton extends HTMLElement {
  static observedAttributes = ["pressed", "label"];

  constructor() {
    super();
    this.attachShadow({ mode: "open" }).innerHTML = `
      <style>
        :host { display:inline-block; color:#000 }
        button { all:unset; display:grid; place-items:center; cursor:pointer; border-radius:50%;
                 width:var(--fav-hit,44px); height:var(--fav-hit,44px); -webkit-tap-highlight-color:transparent }
        button:focus-visible { outline:2px solid currentColor }
        svg { width:var(--fav-size,20px); height:var(--fav-size,20px); overflow:visible }
        path { fill:currentColor; stroke:currentColor; stroke-width:1; stroke-linejoin:round }
      </style>
      <button type="button" part="button">
        <svg viewBox="0 0 20 20" aria-hidden="true">
          <linearGradient id="silver" gradientUnits="userSpaceOnUse" x1="0" y1="0" x2="12" y2="12" spreadMethod="reflect">
            <stop offset="0"/><stop offset=".5"/><stop offset="1"/>
          </linearGradient>
          <path d="${HEART}" fill-opacity="0"/>
        </svg>
      </button>`;
    const $ = s => this.shadowRoot.querySelector(s);
    this._btn = $("button"); this._svg = $("svg"); this._path = $("path"); this._grad = $("linearGradient");
    this._btn.addEventListener("click", () => this._toggle());
  }

  connectedCallback() { this._sync(); }
  disconnectedCallback() { cancelAnimationFrame(this._raf); }
  attributeChangedCallback() { if (!this._clicking) this._sync(); }

  get pressed() { return this.hasAttribute("pressed"); }
  set pressed(v) { this.toggleAttribute("pressed", Boolean(v)); }

  // показать состояние сразу, без анимации
  _sync() {
    cancelAnimationFrame(this._raf);
    this._btn.setAttribute("aria-pressed", this.pressed);
    this._btn.setAttribute("aria-label", this.getAttribute("label") || "В избранное");
    this._frame(HEART, 1, 0, this.pressed ? 1 : 0);
    this._shine(0, 0);
  }

  _frame(d, scale, rotate, fill) {
    this._path.setAttribute("d", d);
    this._path.setAttribute("fill-opacity", fill);
    this._svg.style.transform = `rotate(${rotate}deg) scale(${scale})`;
  }

  // w: сила серебра (0 = обычный цвет), m: положение блика
  _shine(w, m) {
    this._path.style.stroke = w > 0 ? "url(#silver)" : "";
    this._grad.querySelectorAll("stop").forEach((s, i) =>
      s.setAttribute("stop-color", `rgb(${SILVER[i].map(c => Math.round(c * w))})`));
    this._grad.setAttribute("gradientTransform", `translate(${m} ${m})`);
  }

  _toggle() {
    const on = !this.pressed;
    this._clicking = true; this.pressed = on; this._clicking = false;
    this._sync();
    this.dispatchEvent(new CustomEvent("favorite-change", { bubbles: true, composed: true, detail: { pressed: on } }));
    // снятие из избранного и «уменьшить движение»: без анимации
    if (!on || matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    // обработчик события мог сразу вернуть прежнее состояние
    if (!this.pressed) return;

    const start = performance.now();
    const step = now => {
      const t = Math.max(0, now - start) / (Number(this.getAttribute("slow")) || 1);
      const m = -12 + 24 * clamp((t - 100) / 600);
      if (t < 100) this._frame(mix(0), 1 - .15 * inOut(t / 100), 0, 0);
      else if (t < 360) { const u = inOut((t - 100) / 260); this._frame(mix(u), .85 + .3 * u, 90 * u, 0); this._shine(u, m); }
      else if (t < 620) { this._frame(mix(1), 1.15, 90, 0); this._shine(1, m); }
      else if (t < 920) {
        const u = (t - 620) / 300;
        // звезда симметрична на 90°, поэтому поворот можно сбросить в 0
        this._frame(mix(1 - inOut(clamp(u * 1.25))), 1.15 - .15 * back(u), 0, clamp((u - .25) / .45));
        this._shine(Math.max(0, 1 - u * 1.8), m);
      }
      else { this._frame(HEART, 1, 0, 1); this._shine(0, 0); return; }
      this._raf = requestAnimationFrame(step);
    };
    this._raf = requestAnimationFrame(step);
  }
}
customElements.define("favorite-button", FavoriteButton);
})();
