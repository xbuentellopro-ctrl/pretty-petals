// ─────────────────────────────────────────────────────────────
//  Pretty Petals — seasonal theme switch
//
//  To change the look of the customer site, edit ONE line:
//
//      ACTIVE_THEME = "winter-poinsettia" → December Christmas: red background, evergreen, gold, wreaths, snow
//      ACTIVE_THEME = "november-harvest" → November fall: oranges, browns, dark reds
//      ACTIVE_THEME = "harvest-marigold" → Thanksgiving + Día de Muertos
//                                          (marigolds, papel picado, candlelight)
//      ACTIVE_THEME = "fall-dark"        → dark fall / Halloween look
//      ACTIVE_THEME = null               → normal pink Pretty Petals look
//
//  Then commit + push. Netlify rebuilds and the site switches.
//  Your source files (App.jsx, BouquetBuilder.jsx, CustomerPortal.jsx)
//  are never edited — colors are swapped only in the built site.
//  The admin dashboard is not affected.
// ─────────────────────────────────────────────────────────────

export const ACTIVE_THEME = "winter-poinsettia";

// Files that get re-colored (customer-facing pages only)
const THEMED_FILES = /src\/(App|BouquetBuilder|CustomerPortal)\.jsx$/;

const THEMES = {
  "fall-dark": {
    themeColor: "#1D1418",
    logo: "/logo-fall-dark.svg",

    // Whole-value swaps (page backgrounds) — checked before per-color swaps
    literals: {
      "linear-gradient(160deg, #fff0f6 0%, #fce4ec 50%, #f8d7e8 100%)":
        "radial-gradient(ellipse at top, #2c1a21 0%, #1d1418 65%)",
      "linear-gradient(135deg, #fff0f6 0%, #fce4ec 40%, #f8bbd0 100%)":
        "radial-gradient(ellipse at top, #2c1a21 0%, #1d1418 65%)",
      "drop-shadow(0 4px 16px rgba(180,80,120,0.18))": "none",
    },

    // Backgrounds: cards, chips, buttons, panels
    bg: {
      "#ffffff": "#2a1d22",
      "#fafafa": "#241a1e",
      "#fff0f6": "#34232a", "#fff8fb": "#34232a", "#fdf8f5": "#34232a", "#fdf6f9": "#34232a",
      "#fce4ec": "#3d2830", "#f8e0eb": "#3d2830", "#f8d7e8": "#3d2830",
      "#f8bbd0": "#4a2e36",
      "#d4547a": "#b9581f",   // main accent → burnt orange
      "#c0396a": "#9e4316",
      "#8b3a5e": "#5e2a3a",
      "#2a0d1e": "#120b0e",
      "#e8b4c8": "#5a3e44",
      "#ffebee": "#3a1e22", "#e8f5e9": "#1f2e22", "#e0f2f1": "#1c2e2c",
      "#f3e5f5": "#2e2236", "#fff8e1": "#33291a", "#e3f2fd": "#1a2633",
      "#f4a7b9": "#e08a3c",   // current step in progress bars
      "#f0d0de": "#4a3238",   // empty step in progress bars
      "#e8a0b8": "#7a4a30",   // button while loading
    },

    // Text colors
    text: {
      "#8b3a5e": "#fbf1e8",   // headings / labels → cream
      "#b06080": "#e9c3ae",   // secondary text → soft peach
      "#d4547a": "#f0a35e",   // accent text → pumpkin orange
      "#c49aae": "#b0958c",   // muted
      "#5a2a3e": "#f3e6dc", "#3a1a2e": "#fbf1e8", "#2d3436": "#f3e6dc",
      "#f4a7b9": "#f0c9b5",
      "#c0392b": "#ff8a80", "#c62828": "#ff8a80",
      "#2e7d32": "#8bd69a", "#00695c": "#7fd6c8", "#6a1b9a": "#d7a6f0", "#1565c0": "#90c2ff",
    },

    // Borders and divider lines
    border: {
      "#f0d0de": "#4a3238",
      "#f4a7b9": "#6a4a4c",
      "#d4547a": "#e08a3c",
      "#f8e8f0": "#3a2a30",
      "#e8b4c8": "#5a3e44",
    },

    // rgba(...) swaps per role: [r,g,b] → [r,g,b, alphaMultiplier]
    rgba: {
      bg:     { "255,255,255": [42, 29, 34, 1], "58,26,46": [8, 5, 6, 1.3] },
      shadow: { "180,80,120": [0, 0, 0, 2], "212,84,122": [224, 138, 60, 1], "58,26,46": [0, 0, 0, 1.4] },
    },

    // Added to <head>: page base colors + form fields
    // (scoped to html.pp-themed, which is only set on customer pages, never /admin)
    css: `
      html.pp-themed, html.pp-themed body { background: #1D1418; color-scheme: dark; }
      html.pp-themed body { color: #FBF1E8; }
      html.pp-themed input, html.pp-themed textarea, html.pp-themed select { color: #FBF1E8; }
      html.pp-themed input::placeholder, html.pp-themed textarea::placeholder { color: #8C7570; opacity: 1; }
      html.pp-themed button { border-bottom: 1.5px solid #4A3238; }
      html.pp-themed #root { position: relative; z-index: 1; }
      .pp-leaves { display: none; }
      html.pp-themed .pp-leaves { display: block; position: fixed; inset: 0; pointer-events: none; z-index: 0; overflow: hidden; }
      .pp-leaves svg { position: absolute; top: -60px; opacity: .55; animation: pp-fall linear infinite; }
      @keyframes pp-fall {
        0%   { transform: translate3d(0, -60px, 0) rotate(0deg); }
        100% { transform: translate3d(60px, 110vh, 0) rotate(300deg); }
      }
      @media (prefers-reduced-motion: reduce) {
        .pp-leaves svg { animation: none; opacity: .35; }
        .pp-leaves svg:nth-child(odd)  { top: 30%; }
        .pp-leaves svg:nth-child(even) { top: 70%; }
      }
    `,

    // Added at the top of <body>: a few slow falling leaves behind the page
    bodyHtml: (() => {
      const leaf = (color) =>
        `<path d="M0,-14 L3,-6 L10,-9 L7,-2 L13,1 L5,3 L6,11 L0,6 L-6,11 L-5,3 L-13,1 L-7,-2 L-10,-9 L-3,-6 Z" fill="${color}"/>` +
        `<path d="M0,6 L0,16" stroke="${color}" stroke-width="1.6" stroke-linecap="round"/>`;
      const leaves = [
        ["4%", 34, "#C9652B", 19, 0], ["14%", 22, "#D9A441", 24, 6], ["26%", 28, "#A8432A", 21, 13],
        ["72%", 26, "#E08A3C", 23, 3], ["84%", 36, "#A8432A", 18, 10], ["94%", 22, "#D9A441", 26, 16],
      ];
      return `<div class="pp-leaves" aria-hidden="true">` +
        leaves.map(([left, size, color, dur, delay]) =>
          `<svg width="${size}" height="${size}" viewBox="-16 -16 32 34" style="left:${left};animation-duration:${dur}s;animation-delay:-${delay}s">${leaf(color)}</svg>`
        ).join("") + `</div>`;
    })(),
  },
  // ── November: Thanksgiving harvest × Día de Muertos marigolds ──
  "harvest-marigold": {
    themeColor: "#1A0F17",
    logo: "/logo-harvest-marigold.svg",

    // Page backgrounds go see-through so the candlelight glow, papel picado
    // and falling petals (drawn on <body>) show behind the cards.
    literals: {
      "linear-gradient(160deg, #fff0f6 0%, #fce4ec 50%, #f8d7e8 100%)": "transparent",
      "linear-gradient(135deg, #fff0f6 0%, #fce4ec 40%, #f8bbd0 100%)": "transparent",
      "drop-shadow(0 4px 16px rgba(180,80,120,0.18))": "drop-shadow(0 0 22px rgba(242,159,5,0.22))",
    },

    bg: {
      "#ffffff": "#2A1823",
      "#fafafa": "#24141E",
      "#fff0f6": "#33202B", "#fff8fb": "#33202B", "#fdf8f5": "#33202B", "#fdf6f9": "#33202B",
      "#fce4ec": "#3D2532", "#f8e0eb": "#3D2532", "#f8d7e8": "#3D2532",
      "#f8bbd0": "#4C2D3C",
      "#d4547a": "#C8580E",   // main accent → marigold / burnt orange
      "#c0396a": "#A8440A",
      "#8b3a5e": "#6B2A4A",   // deep plum (Día de Muertos night)
      "#2a0d1e": "#12090F",
      "#e8b4c8": "#5E3B4A",
      "#ffebee": "#3A1E24", "#e8f5e9": "#1F2E22", "#e0f2f1": "#1C2E2C",
      "#f3e5f5": "#2E2236", "#fff8e1": "#33291A", "#e3f2fd": "#1A2633",
      "#f4a7b9": "#F29F05",   // current step in progress bars → marigold
      "#f0d0de": "#4A2E3B",   // empty step in progress bars
      "#e8a0b8": "#7A4A2A",   // button while loading
    },

    text: {
      "#8b3a5e": "#FFF4E2",   // headings / labels → candle cream
      "#b06080": "#F2C9A0",   // secondary text → soft apricot
      "#d4547a": "#F6A623",   // accent text → marigold
      "#c49aae": "#B59A93",   // muted
      "#5a2a3e": "#F7EADB", "#3a1a2e": "#FFF4E2", "#2d3436": "#F7EADB",
      "#f4a7b9": "#F5A9C4",   // keeps a touch of Pretty Petals pink
      "#c0392b": "#FF8A80", "#c62828": "#FF8A80",
      "#2e7d32": "#8BD69A", "#00695c": "#7FD6C8", "#6a1b9a": "#D7A6F0", "#1565c0": "#90C2FF",
    },

    border: {
      "#f0d0de": "#4A2E3B",
      "#f4a7b9": "#6E4452",
      "#d4547a": "#F29F05",
      "#f8e8f0": "#3A2430",
      "#e8b4c8": "#5E3B4A",
    },

    rgba: {
      bg:     { "255,255,255": [42, 24, 35, 1], "58,26,46": [10, 5, 8, 1.3] },
      shadow: { "180,80,120": [0, 0, 0, 2], "212,84,122": [242, 159, 5, 1], "58,26,46": [0, 0, 0, 1.4] },
    },

    css: `
      html.pp-themed, html.pp-themed body { background: #1A0F17; color-scheme: dark; }
      html.pp-themed body { color: #FFF4E2; margin: 0; }
      html.pp-themed input, html.pp-themed textarea, html.pp-themed select { color: #FFF4E2; }
      html.pp-themed input::placeholder, html.pp-themed textarea::placeholder { color: #8F7680; opacity: 1; }
      html.pp-themed button { border-bottom: 1.5px solid #4A2E3B; }
      html.pp-themed #root { position: relative; z-index: 1; }

      .pp-glow, .pp-picado, .pp-petals { display: none; }

      /* candlelight glow behind everything */
      html.pp-themed .pp-glow { display: block; position: fixed; inset: 0; z-index: 0; pointer-events: none;
        background:
          radial-gradient(ellipse 70% 45% at 50% -8%, rgba(242,159,5,.20), transparent 70%),
          radial-gradient(ellipse 60% 40% at 0% 105%, rgba(224,69,123,.13), transparent 70%),
          radial-gradient(ellipse 60% 40% at 100% 105%, rgba(123,63,160,.16), transparent 70%); }

      /* papel picado banner across the top */
      html.pp-themed .pp-picado { display: block; position: relative; z-index: 2; pointer-events: none; line-height: 0; }
      .pp-picado svg { width: 100%; max-width: 1400px; margin: 0 auto; height: auto; display: block; filter: drop-shadow(0 3px 4px rgba(0,0,0,.35)); }
      .pp-picado .pp-flag { transform-origin: 50% 0; animation: pp-sway 5s ease-in-out infinite; }
      .pp-picado .pp-wide { display: block; } .pp-picado .pp-narrow { display: none; }
      @media (max-width: 640px) { .pp-picado .pp-wide { display: none; } .pp-picado .pp-narrow { display: block; } }
      @keyframes pp-sway { 0%,100% { transform: rotate(-2deg); } 50% { transform: rotate(2deg); } }

      /* falling marigold petals */
      html.pp-themed .pp-petals { display: block; position: fixed; inset: 0; z-index: 0; pointer-events: none; overflow: hidden; }
      .pp-petals svg { position: absolute; top: -40px; opacity: .8; animation: pp-drift linear infinite; }
      @keyframes pp-drift {
        0%   { transform: translate3d(0, -40px, 0) rotate(0deg); }
        50%  { transform: translate3d(-30px, 55vh, 0) rotate(160deg); }
        100% { transform: translate3d(40px, 110vh, 0) rotate(340deg); }
      }
      @media (prefers-reduced-motion: reduce) {
        .pp-picado .pp-flag { animation: none; }
        .pp-petals svg { animation: none; opacity: .45; }
        .pp-petals svg:nth-child(odd)  { top: 35%; }
        .pp-petals svg:nth-child(even) { top: 72%; }
      }
    `,

    bodyHtml: (() => {
      // Papel picado: cut-paper flags on a string. Center flags spell GRACIAS.
      const COLORS = ["#E0457B", "#F29F05", "#7B3FA0", "#17A398", "#E85D04"];
      const W = 56, H = 66, GAP = 8;
      const cutouts = (k) => {
        // little cut patterns: flower, diamonds, dots
        const flower = Array.from({ length: 6 }, (_, i) =>
          `<ellipse cx="28" cy="28" rx="4" ry="8" transform="rotate(${i * 60} 28 36) translate(0 0)" fill="black"/>`).join("") +
          `<circle cx="28" cy="36" r="4" fill="white"/>`;
        const diamonds = `<path d="M28 20 L36 34 L28 48 L20 34 Z" fill="black"/><path d="M28 27 L32 34 L28 41 L24 34 Z" fill="white"/>`;
        const dots = [12, 22, 34, 44].map((x, i) => `<circle cx="${x}" cy="${i % 2 ? 26 : 40}" r="3.6" fill="black"/>`).join("");
        return [flower, diamonds, dots][k % 3];
      };
      const border = `<g fill="black">${[10, 18, 26, 34, 42].map(x => `<circle cx="${x + 2}" cy="12" r="1.8"/>`).join("")}</g>`;
      const flag = (i, x, letter, id) => {
        const c = COLORS[i % COLORS.length];
        const zig = Array.from({ length: 8 }, (_, j) => `L${W - j * 7 - 3.5},${H} L${W - (j + 1) * 7},${H - 6}`).join(" ");
        const cut = letter
          ? `<text x="28" y="47" text-anchor="middle" font-family="Georgia, 'Times New Roman', serif" font-weight="700" font-size="30" fill="black">${letter}</text>`
          : cutouts(i);
        return `<g transform="translate(${x},12)"><g class="pp-flag" style="animation-delay:-${(i * 0.37) % 5}s">` +
          `<mask id="${id}"><rect width="${W}" height="${H}" fill="white"/>${border}${cut}</mask>` +
          `<path d="M0,0 L${W},0 L${W},${H - 6} ${zig} L0,${H - 6} Z" fill="${c}" mask="url(#${id})"/>` +
          `</g></g>`;
      };
      const banner = (cls, letters, pad) => {
        const n = letters.length + pad * 2;
        const width = n * (W + GAP) + GAP;
        const flags = Array.from({ length: n }, (_, i) => {
          const L = i >= pad && i < pad + letters.length ? letters[i - pad] : null;
          return flag(i, GAP + i * (W + GAP), L, `pp-${cls}-${i}`);
        }).join("");
        return `<svg class="${cls}" viewBox="0 0 ${width} ${H + 20}" preserveAspectRatio="xMidYMin meet" role="img" aria-label="Gracias">` +
          `<path d="M0,12 Q${width / 2},17 ${width},12" stroke="#C9A27A" stroke-width="1.6" fill="none"/>${flags}</svg>`;
      };

      // Falling petals + a few whole marigolds
      const petal = (c) => `<ellipse cx="0" cy="0" rx="4.5" ry="8" fill="${c}"/><path d="M0,-6 L0,6" stroke="rgba(0,0,0,.18)" stroke-width="1"/>`;
      const bloom = () => [["#D9620B", 10, 4.6], ["#EE8410", 7.5, 4], ["#FFC53D", 4, 3]]
        .map(([c, r, w]) => Array.from({ length: 12 }, (_, i) =>
          `<ellipse cx="0" cy="-${r}" rx="${w * 0.6}" ry="${w}" fill="${c}" transform="rotate(${i * 30 + r * 3})"/>`).join("")).join("") +
        `<circle r="2.4" fill="#B04A08"/>`;
      const items = [
        ["3%", 16, "p", "#F29F05", 17, 0], ["9%", 30, "b", "", 24, 9], ["17%", 14, "p", "#E0457B", 20, 4],
        ["24%", 18, "p", "#EE8410", 26, 14], ["78%", 16, "p", "#F7A21B", 19, 2], ["85%", 28, "b", "", 27, 12],
        ["91%", 14, "p", "#E0457B", 22, 7], ["97%", 18, "p", "#F29F05", 18, 16], ["50%", 12, "p", "#FFC53D", 30, 20],
      ];
      const petals = items.map(([left, size, kind, c, dur, delay]) =>
        `<svg width="${size}" height="${size}" viewBox="-14 -14 28 28" style="left:${left};animation-duration:${dur}s;animation-delay:-${delay}s">${kind === "b" ? bloom() : petal(c)}</svg>`
      ).join("");

      return `<div class="pp-glow" aria-hidden="true"></div>` +
        `<div class="pp-petals" aria-hidden="true">${petals}</div>` +
        `<div class="pp-picado">${banner("pp-wide", "GRACIAS", 5)}${banner("pp-narrow", "GRACIAS", 0)}</div>`;
    })(),
  },
  // ── November fall: burnt orange, browns, dark reds ──
  "november-harvest": {
    themeColor: "#1C120D",
    logo: "/logo-november-harvest.svg",

    // Page backgrounds go see-through so the warm glow, leaf garland
    // and falling leaves (drawn on <body>) show behind the cards.
    literals: {
      "linear-gradient(160deg, #fff0f6 0%, #fce4ec 50%, #f8d7e8 100%)": "transparent",
      "linear-gradient(135deg, #fff0f6 0%, #fce4ec 40%, #f8bbd0 100%)": "transparent",
      "drop-shadow(0 4px 16px rgba(180,80,120,0.18))": "drop-shadow(0 0 22px rgba(217,142,43,0.18))",
    },

    bg: {
      "#ffffff": "#2A1C15",
      "#fafafa": "#241811",
      "#fff0f6": "#33231A", "#fff8fb": "#33231A", "#fdf8f5": "#33231A", "#fdf6f9": "#33231A",
      "#fce4ec": "#3D2A1F", "#f8e0eb": "#3D2A1F", "#f8d7e8": "#3D2A1F",
      "#f8bbd0": "#4C3324",
      "#d4547a": "#B8501A",   // main accent → burnt orange
      "#c0396a": "#93391A",
      "#8b3a5e": "#7A2A1E",   // deep cranberry red
      "#2a0d1e": "#120B07",
      "#e8b4c8": "#5E4030",
      "#ffebee": "#3A1E1A", "#e8f5e9": "#232B1C", "#e0f2f1": "#1F2A24",
      "#f3e5f5": "#2E2228", "#fff8e1": "#33291A", "#e3f2fd": "#1E2630",
      "#f4a7b9": "#D98E2B",   // current step in progress bars → amber
      "#f0d0de": "#4A3326",   // empty step in progress bars
      "#e8a0b8": "#7A4A2A",   // button while loading
    },

    text: {
      "#8b3a5e": "#FBEBD7",   // headings / labels → cream
      "#b06080": "#E6B98C",   // secondary text → wheat
      "#d4547a": "#E8913A",   // accent text → pumpkin orange
      "#c49aae": "#A89080",   // muted
      "#5a2a3e": "#F3E2CE", "#3a1a2e": "#FBEBD7", "#2d3436": "#F3E2CE",
      "#f4a7b9": "#E8A86A",
      "#c0392b": "#FF8A70", "#c62828": "#FF8A70",
      "#2e7d32": "#A8C77A", "#00695c": "#8CC7B0", "#6a1b9a": "#D9A6C0", "#1565c0": "#9CC0E8",
    },

    border: {
      "#f0d0de": "#4A3326",
      "#f4a7b9": "#6E4A36",
      "#d4547a": "#D98E2B",
      "#f8e8f0": "#3A2A20",
      "#e8b4c8": "#5E4030",
    },

    rgba: {
      bg:     { "255,255,255": [42, 28, 21, 1], "58,26,46": [10, 6, 4, 1.3] },
      shadow: { "180,80,120": [0, 0, 0, 2], "212,84,122": [217, 142, 43, 1], "58,26,46": [0, 0, 0, 1.4] },
    },

    css: `
      html.pp-themed, html.pp-themed body { background: #1C120D; color-scheme: dark; }
      html.pp-themed body { color: #FBEBD7; margin: 0; }
      html.pp-themed input, html.pp-themed textarea, html.pp-themed select { color: #FBEBD7; }
      html.pp-themed input::placeholder, html.pp-themed textarea::placeholder { color: #8C7566; opacity: 1; }
      html.pp-themed button { border-bottom: 1.5px solid #4A3326; }
      html.pp-themed #root { position: relative; z-index: 1; }

      .pp-glow, .pp-garland, .pp-leaves { display: none; }

      /* warm harvest glow behind everything */
      html.pp-themed .pp-glow { display: block; position: fixed; inset: 0; z-index: 0; pointer-events: none;
        background:
          radial-gradient(ellipse 70% 45% at 50% -8%, rgba(217,142,43,.18), transparent 70%),
          radial-gradient(ellipse 60% 40% at 0% 105%, rgba(142,42,30,.20), transparent 70%),
          radial-gradient(ellipse 60% 40% at 100% 105%, rgba(184,80,26,.16), transparent 70%); }

      /* leaf garland across the top */
      html.pp-themed .pp-garland { display: block; position: relative; z-index: 2; pointer-events: none; line-height: 0; }
      .pp-garland svg { width: 100%; max-width: 1400px; margin: 0 auto; height: auto; display: block; filter: drop-shadow(0 3px 4px rgba(0,0,0,.35)); }
      .pp-garland .pp-sway { transform-box: fill-box; transform-origin: 50% 0; animation: pp-sway 6s ease-in-out infinite; }
      .pp-garland .pp-wide { display: block; } .pp-garland .pp-narrow { display: none; }
      @media (max-width: 640px) { .pp-garland .pp-wide { display: none; } .pp-garland .pp-narrow { display: block; } }
      @keyframes pp-sway { 0%,100% { transform: rotate(-4deg); } 50% { transform: rotate(4deg); } }

      /* falling leaves */
      html.pp-themed .pp-leaves { display: block; position: fixed; inset: 0; z-index: 0; pointer-events: none; overflow: hidden; }
      .pp-leaves svg { position: absolute; top: -50px; opacity: .75; animation: pp-drift linear infinite; }
      @keyframes pp-drift {
        0%   { transform: translate3d(0, -50px, 0) rotate(0deg); }
        50%  { transform: translate3d(-35px, 55vh, 0) rotate(170deg); }
        100% { transform: translate3d(45px, 110vh, 0) rotate(340deg); }
      }
      @media (prefers-reduced-motion: reduce) {
        .pp-garland .pp-sway { animation: none; }
        .pp-leaves svg { animation: none; opacity: .4; }
        .pp-leaves svg:nth-child(odd)  { top: 35%; }
        .pp-leaves svg:nth-child(even) { top: 72%; }
      }
    `,

    bodyHtml: (() => {
      const LEAF_COLORS = ["#B8501A", "#8E2A1E", "#D98E2B", "#7A4A2A", "#A3271C", "#C9652B"];
      const maple = (c) =>
        `<path d="M0,-14 L3,-6 L10,-9 L7,-2 L13,1 L5,3 L6,11 L0,6 L-6,11 L-5,3 L-13,1 L-7,-2 L-10,-9 L-3,-6 Z" fill="${c}"/>` +
        `<path d="M0,6 L0,16" stroke="${c}" stroke-width="1.6" stroke-linecap="round"/>`;
      const oak = (c) =>
        `<path d="M0,-15 C4,-13 2,-9 6,-8 C10,-7 7,-3 9,-1 C12,2 7,4 7,7 C7,11 2,10 0,14 C-2,10 -7,11 -7,7 C-7,4 -12,2 -9,-1 C-7,-3 -10,-7 -6,-8 C-2,-9 -4,-13 0,-15 Z" fill="${c}"/>` +
        `<path d="M0,-10 L0,18" stroke="rgba(0,0,0,.25)" stroke-width="1.2"/>`;
      const mum = () => [["#B8481A", 9, 4.2], ["#D4682A", 6.5, 3.6], ["#F2B45C", 3.5, 2.6]]
        .map(([c, r, w]) => Array.from({ length: 12 }, (_, i) =>
          `<ellipse cx="0" cy="-${r}" rx="${w * 0.6}" ry="${w}" fill="${c}" transform="rotate(${i * 30 + r * 3})"/>`).join("")).join("") +
        `<circle r="2.2" fill="#7A3410"/>`;

      // Garland: a twine line with leaves (and a few mums) hanging off it
      const garland = (cls, n) => {
        const step = 46, width = n * step + 20, sag = Math.min(18, width * 0.015);
        const yAt = (x) => 10 + sag * Math.sin(Math.PI * x / width);
        const items = Array.from({ length: n }, (_, i) => {
          const x = 20 + i * step + (i % 2 ? 6 : 0), y = yAt(x);
          const c = LEAF_COLORS[(i * 5) % LEAF_COLORS.length];
          const isMum = i % 5 === 2;
          const shape = isMum ? mum() : (i % 2 ? oak(c) : maple(c));
          const rot = ((i * 37) % 50) - 25;
          const s = isMum ? 1.15 : 1.25 + ((i * 13) % 5) / 20;
          return `<g transform="translate(${x},${y + (isMum ? 10 : 16)})"><g class="pp-sway" style="animation-delay:-${(i * 0.53) % 6}s">` +
            `<g transform="rotate(${isMum ? 0 : rot + 180}) scale(${s})">${shape}</g></g></g>`;
        }).join("");
        return `<svg class="${cls}" viewBox="0 0 ${width} ${sag + 46}" preserveAspectRatio="xMidYMin meet" aria-hidden="true">` +
          `<path d="M0,10 Q${width / 2},${10 + sag * 2} ${width},10" stroke="#9C7A55" stroke-width="2" fill="none"/>${items}</svg>`;
      };

      const fall = [
        ["3%", 26, "m", 0, 18, 0], ["9%", 30, "o", 1, 24, 9], ["17%", 22, "m", 4, 20, 4], ["24%", 24, "u", 0, 27, 14],
        ["76%", 24, "o", 2, 19, 2], ["84%", 30, "m", 1, 26, 12], ["91%", 22, "o", 4, 22, 7], ["97%", 26, "m", 3, 18, 16],
        ["50%", 20, "m", 5, 30, 20],
      ];
      const leaves = fall.map(([left, size, kind, ci, dur, delay]) => {
        const c = LEAF_COLORS[ci];
        const body = kind === "u" ? mum() : kind === "o" ? oak(c) : maple(c);
        return `<svg width="${size}" height="${size}" viewBox="-16 -16 32 34" style="left:${left};animation-duration:${dur}s;animation-delay:-${delay}s">${body}</svg>`;
      }).join("");

      return `<div class="pp-glow" aria-hidden="true"></div>` +
        `<div class="pp-leaves" aria-hidden="true">${leaves}</div>` +
        `<div class="pp-garland" aria-hidden="true">${garland("pp-wide", 28)}${garland("pp-narrow", 9)}</div>`;
    })(),
  },
  // ── December: Christmas — red background, wreaths, live snow, Santa silhouette crossing the moon ──
  "winter-poinsettia": {
    themeColor: "#5E0B15",
    logo: "/logo-winter-poinsettia.svg",

    // Page backgrounds go see-through so the candle glow, evergreen garland
    // and falling snow (drawn on <body>) show behind the cards.
    literals: {
      "linear-gradient(160deg, #fff0f6 0%, #fce4ec 50%, #f8d7e8 100%)": "transparent",
      "linear-gradient(135deg, #fff0f6 0%, #fce4ec 40%, #f8bbd0 100%)": "transparent",
      "drop-shadow(0 4px 16px rgba(180,80,120,0.18))": "drop-shadow(0 0 22px rgba(242,210,122,0.25))",
    },

    bg: {
      "#ffffff": "#741621",   // cards → rich Christmas red
      "#fafafa": "#6A1220",
      "#fff0f6": "#7E1B27", "#fff8fb": "#7E1B27", "#fdf8f5": "#7E1B27", "#fdf6f9": "#7E1B27",
      "#fce4ec": "#882231", "#f8e0eb": "#882231", "#f8d7e8": "#882231",
      "#f8bbd0": "#94293A",
      "#d4547a": "#1F6B3F",   // main accent (buttons) → evergreen
      "#c0396a": "#17532F",
      "#8b3a5e": "#14472A",
      "#2a0d1e": "#2A0509",
      "#e8b4c8": "#A8424F",
      "#ffebee": "#4A0A12", "#e8f5e9": "#1D3A26", "#e0f2f1": "#1A3530",
      "#f3e5f5": "#3A1A33", "#fff8e1": "#4A3A14", "#e3f2fd": "#1A2A3A",
      "#f4a7b9": "#E8C15A",   // current step in progress bars → gold
      "#f0d0de": "#9A3442",   // empty step in progress bars
      "#e8a0b8": "#3E7A55",   // button while loading
    },

    text: {
      "#8b3a5e": "#FFF6E8",   // headings / labels → snow cream
      "#b06080": "#F3D9A8",   // secondary text → champagne
      "#d4547a": "#F5CF68",   // accent text → gold
      "#c49aae": "#E0A8A8",   // muted → soft rose
      "#5a2a3e": "#FBEFE2", "#3a1a2e": "#FFF6E8", "#2d3436": "#FBEFE2",
      "#f4a7b9": "#FFD1D1",
      "#c0392b": "#FFB4A8", "#c62828": "#FFB4A8",
      "#2e7d32": "#A8E6A0", "#00695c": "#9EE0CE", "#6a1b9a": "#E8C0F0", "#1565c0": "#B4D6FA",
    },

    border: {
      "#f0d0de": "#9A3442",
      "#f4a7b9": "#B85563",
      "#d4547a": "#E8C15A",
      "#f8e8f0": "#862030",
      "#e8b4c8": "#A8424F",
    },

    rgba: {
      bg:     { "255,255,255": [116, 22, 33, 1], "58,26,46": [30, 3, 7, 1.3] },
      shadow: { "180,80,120": [40, 0, 6, 2], "212,84,122": [232, 193, 90, 1], "58,26,46": [30, 0, 5, 1.4] },
    },

    css: `
      html.pp-themed, html.pp-themed body { background: #5E0B15; color-scheme: dark; }
      html.pp-themed body { color: #FFF6E8; margin: 0; }
      html.pp-themed input, html.pp-themed textarea, html.pp-themed select { color: #FFF6E8; }
      html.pp-themed input::placeholder, html.pp-themed textarea::placeholder { color: #D99A9F; opacity: 1; }
      html.pp-themed button { border-bottom: 1.5px solid #9A3442; }
      html.pp-themed #root { position: relative; z-index: 1; }

      .pp-glow, .pp-garland, .pp-snow, .pp-santa { display: none; }

      /* warm candle glow + red/green corners behind everything */
      html.pp-themed .pp-glow { display: block; position: fixed; inset: 0; z-index: 0; pointer-events: none;
        background:
          radial-gradient(ellipse 70% 45% at 50% -8%, rgba(242,210,122,.18), transparent 70%),
          radial-gradient(ellipse 60% 40% at 0% 105%, rgba(31,107,63,.30), transparent 70%),
          radial-gradient(ellipse 60% 40% at 100% 105%, rgba(31,107,63,.30), transparent 70%),
          radial-gradient(ellipse 120% 90% at 50% 40%, transparent 55%, rgba(40,2,8,.55) 100%); }

      /* evergreen garland with ornaments, poinsettias and twinkle lights */
      html.pp-themed .pp-garland { display: block; position: relative; z-index: 2; pointer-events: none; line-height: 0; }
      .pp-garland svg { width: 100%; max-width: 1400px; margin: 0 auto; height: auto; display: block; filter: drop-shadow(0 3px 4px rgba(0,0,0,.4)); }
      .pp-garland .pp-sway { transform-box: fill-box; transform-origin: 50% 0; animation: pp-sway 5s ease-in-out infinite; }
      .pp-garland .pp-light { animation: pp-twinkle 2.4s ease-in-out infinite; }
      .pp-garland .pp-wide { display: block; } .pp-garland .pp-narrow { display: none; }
      @media (max-width: 640px) { .pp-garland .pp-wide { display: none; } .pp-garland .pp-narrow { display: block; } }
      @keyframes pp-sway { 0%,100% { transform: rotate(-5deg); } 50% { transform: rotate(5deg); } }
      @keyframes pp-twinkle { 0%,100% { opacity: 1; } 50% { opacity: .35; } }

      /* falling snow */
      html.pp-themed .pp-snow { display: block; position: fixed; inset: 0; z-index: 0; pointer-events: none; overflow: hidden; }
      .pp-snow svg { position: absolute; top: -30px; animation: pp-snowfall linear infinite; filter: drop-shadow(0 0 2px rgba(255,255,255,.5)); }
      .pp-snow svg:nth-child(3n) { animation-name: pp-snowfall-b; }
      @keyframes pp-snowfall {
        0%   { transform: translate3d(0, -30px, 0) rotate(0deg); }
        50%  { transform: translate3d(-20px, 55vh, 0) rotate(90deg); }
        100% { transform: translate3d(25px, 110vh, 0) rotate(180deg); }
      }
      @keyframes pp-snowfall-b {
        0%   { transform: translate3d(0, -30px, 0) rotate(0deg); }
        35%  { transform: translate3d(30px, 38vh, 0) rotate(-70deg); }
        70%  { transform: translate3d(-15px, 76vh, 0) rotate(-140deg); }
        100% { transform: translate3d(20px, 110vh, 0) rotate(-200deg); }
      }

      /* Santa + reindeer flying across the sky */
      .pp-santa { display: none; }
      html.pp-themed .pp-santa { display: block; position: fixed; top: 13vh; left: 0; z-index: 0; pointer-events: none;
        width: 300px; animation: pp-fly 55s linear infinite; animation-delay: -4s; }
      .pp-santa svg { width: 100%; height: auto; display: block; animation: pp-bob 3.2s ease-in-out infinite alternate;
        filter: drop-shadow(0 0 1.2px rgba(255,226,160,.85)) drop-shadow(0 0 14px rgba(255,226,160,.25)); }
      /* full moon the sleigh crosses in front of */
      .pp-moon { display: none; }
      html.pp-themed .pp-moon { display: block; position: fixed; z-index: 0; pointer-events: none;
        top: calc(13vh - 36px); right: 22vw; width: 150px; height: 150px; border-radius: 50%;
        background: radial-gradient(circle at 40% 38%, #FFF8E4 0%, #F6E7BE 55%, #E9D29A 100%);
        box-shadow: 0 0 40px 12px rgba(255,236,180,.28), 0 0 120px 40px rgba(255,236,180,.12); opacity: .92; }
      @media (max-width: 640px) { html.pp-themed .pp-moon { width: 74px; height: 74px; right: auto; left: 5vw; top: 128px; } }
      .pp-santa .pp-spark { animation: pp-twinkle 1.2s ease-in-out infinite; }
      .pp-santa .pp-nose { animation: pp-glow-nose 1s ease-in-out infinite alternate; }
      @media (max-width: 640px) { html.pp-themed .pp-santa { width: 200px; top: 11vh; animation-duration: 40s; } }
      @keyframes pp-fly {
        0%   { transform: translate3d(-300px, 30px, 0) rotate(-3deg); }
        80%  { transform: translate3d(calc(100vw + 30px), -30px, 0) rotate(-5deg); }
        100% { transform: translate3d(calc(100vw + 30px), -30px, 0) rotate(-5deg); }
      }
      @keyframes pp-bob { from { transform: translateY(-5px); } to { transform: translateY(5px); } }
      @keyframes pp-glow-nose { from { opacity: .7; } to { opacity: 1; } }
      @media (prefers-reduced-motion: reduce) {
        .pp-garland .pp-sway, .pp-garland .pp-light { animation: none; }
        html.pp-themed .pp-santa { display: none; }
        .pp-snow svg { animation: none; opacity: .4; }
        .pp-snow svg:nth-child(odd)  { top: 35%; }
        .pp-snow svg:nth-child(even) { top: 72%; }
      }
    `,

    bodyHtml: (() => {
      const PINES = ["#1F5A35", "#2E7044", "#174A2B", "#3C8150", "#245F3C"];
      const ORNAMENTS = ["#D4A845", "#F4F4F4", "#2E7044", "#E8C15A", "#C0C7CC"];
      const LIGHTS = ["#FFD66B", "#FF5A5F", "#8FDCFF", "#A8E08A", "#FFB3C7"];

      const ornament = (c, len) =>
        `<path d="M0,0 L0,${len}" stroke="#C9A063" stroke-width="1"/>` +
        `<rect x="-2.6" y="${len}" width="5.2" height="3.6" rx="1" fill="#C9A063"/>` +
        `<circle cx="0" cy="${len + 10}" r="7.5" fill="${c}"/>` +
        `<ellipse cx="-2.6" cy="${len + 7}" rx="2" ry="3" fill="rgba(255,255,255,.45)" transform="rotate(-25 -2.6 ${len + 7})"/>`;
      const wreath = () => {
        let ring = "";
        for (let k = 0; k < 22; k++) {
          const a = k * Math.PI * 2 / 22, r = 9;
          const x = Math.cos(a) * r, y = Math.sin(a) * r, t = a * 180 / Math.PI + 90;
          ring += `<ellipse cx="${x.toFixed(1)}" cy="${y.toFixed(1)}" rx="2.4" ry="5" fill="${PINES[k % PINES.length]}" transform="rotate(${(t + (k % 2 ? 25 : -25)).toFixed(0)} ${x.toFixed(1)} ${y.toFixed(1)})"/>`;
        }
        const berries = [[-7, -6], [8, -4], [6, 7], [-8, 5], [0, -10]].map(([x, y]) => `<circle cx="${x}" cy="${y}" r="1.6" fill="#E0303F"/>`).join("");
        const bow = `<path d="M0,9 C-6,4 -10,6 -9,11 C-8,15 -3,13 0,9 Z M0,9 C6,4 10,6 9,11 C8,15 3,13 0,9 Z" fill="#B3202F"/>` +
          `<path d="M-1,10 L-4,19 M1,10 L4,19" stroke="#B3202F" stroke-width="2.2" stroke-linecap="round"/><circle cx="0" cy="9.5" r="2" fill="#8E1824"/>`;
        return ring + berries + bow;
      };
      const flake = (s) =>
        `<g stroke="#FFFFFF" stroke-width="1.4" stroke-linecap="round">` +
        [0, 60, 120].map(r => `<path d="M0,-${s} L0,${s} M-2.5,-${s - 3} L0,-${s - 5} L2.5,-${s - 3} M-2.5,${s - 3} L0,${s - 5} L2.5,${s - 3}" transform="rotate(${r})"/>`).join("") +
        `</g>`;

      // Garland: a sagging evergreen bough with ornaments, poinsettias and lights
      const garland = (cls, n) => {
        const step = 46, width = n * step + 20, sag = Math.min(18, width * 0.015);
        const yAt = (x) => 12 + sag * Math.sin(Math.PI * x / width);
        let needles = "";
        for (let x = 0, k = 0; x <= width; x += 8, k++) {
          const y = yAt(x);
          for (let j = 0; j < 5; j++) {
            const a = (-150 + ((k * 53 + j * 71) % 300)) * Math.PI / 180;
            const L = 8 + ((k * 7 + j * 11) % 7);
            needles += `<path d="M${x.toFixed(1)},${y.toFixed(1)} L${(x + Math.cos(a) * L).toFixed(1)},${(y + Math.sin(a) * L * 0.7).toFixed(1)}" stroke="${PINES[(k + j) % PINES.length]}" stroke-width="2.2" stroke-linecap="round"/>`;
          }
        }
        const hangs = Array.from({ length: n }, (_, i) => {
          const x = 20 + i * step + (i % 2 ? 6 : 0), y = yAt(x);
          if (i % 4 === 1) return `<g transform="translate(${x},${y + 3})"><g class="pp-sway" style="animation-delay:-${(i * 0.61) % 5}s"><path d="M0,0 L0,8" stroke="#C9A063" stroke-width="1"/><g transform="translate(0,18) scale(1.1)">${wreath()}</g></g></g>`;
          const len = 10 + ((i * 7) % 4) * 4;
          return `<g transform="translate(${x},${y + 3})"><g class="pp-sway" style="animation-delay:-${(i * 0.61) % 5}s">${ornament(ORNAMENTS[(i * 3) % ORNAMENTS.length], len)}</g></g>`;
        }).join("");
        const lights = Array.from({ length: n * 2 }, (_, i) => {
          const x = 8 + i * (step / 2) + 11, y = yAt(x) + (i % 2 ? 5 : -4);
          return `<circle class="pp-light" cx="${x.toFixed(1)}" cy="${y.toFixed(1)}" r="2.6" fill="${LIGHTS[i % LIGHTS.length]}" style="animation-delay:-${(i * 0.37) % 2.4}s"/>`;
        }).join("");
        return `<svg class="${cls}" viewBox="0 0 ${width} ${sag + 62}" preserveAspectRatio="xMidYMin meet" aria-hidden="true">` +
          `${needles}${lights}${hangs}</svg>`;
      };

      // Live snow: 70 flakes at different sizes, speeds and depths
      const flakes = Array.from({ length: 70 }, (_, i) => {
        const left = ((i * 37) % 100) + ((i * 13) % 10) / 10;
        const big = i % 4 === 0;
        const size = big ? 14 + (i % 3) * 4 : 5 + ((i * 7) % 7);
        const dur = big ? 11 + (i % 6) : 7 + ((i * 11) % 8);
        const delay = (i * 1.3) % dur;
        const op = big ? .95 : .65 + ((i * 3) % 4) / 10;
        return `<svg width="${size}" height="${size}" viewBox="-10 -10 20 20" style="left:${left.toFixed(1)}%;opacity:${op.toFixed(2)};animation-duration:${dur}s;animation-delay:-${delay.toFixed(1)}s">` +
          (big ? flake(8) : `<circle r="7" fill="#FFFFFF"/>`) + `</svg>`;
      }).join("");


      // Santa in his sleigh, pulled by three reindeer (Rudolph in front)
      // Santa's sleigh + reindeer as a moonlit silhouette (classic Christmas-card look).
      // Each leg swings at the hip and bends at the knee/hock on a gallop cycle.
      const SIL = "#1E0307";
      const CYCLE = 0.8;   // seconds per stride
      const rot = (vals, px, py, begin) =>
        `<animateTransform attributeName="transform" type="rotate" dur="${CYCLE}s" begin="-${begin.toFixed(2)}s" repeatCount="indefinite" ` +
        `calcMode="spline" keyTimes="0;0.25;0.5;0.75;1" keySplines="${Array(4).fill(".45 0 .55 1").join(";")}" ` +
        `values="${vals.map(v => `${v} ${px} ${py}`).join(";")}"/>`;
      const leg = (hx, hy, hip, knee, phase, front) => {
        const up = front ? 10 : 11, low = front ? 13 : 12;
        return `<g>${rot(hip, hx, hy, phase)}` +
          `<path d="M${hx},${hy - 2} L${hx},${hy + up}" stroke="${SIL}" stroke-width="${front ? 3.2 : 4.2}" stroke-linecap="round"/>` +
          `<g>${rot(knee, hx, hy + up, phase)}` +
            `<path d="M${hx},${hy + up} L${hx},${hy + up + low}" stroke="${SIL}" stroke-width="1.7" stroke-linecap="round"/>` +
            `<path d="M${hx - 1.4},${hy + up + low} L${hx + 1.6},${hy + up + low} L${hx + 1.2},${hy + up + low + 2.2} L${hx - 1.2},${hy + up + low + 2.2} Z" fill="${SIL}"/>` +
          `</g></g>`;
      };
      const F_HIP = [-60, -20, 35, 15, -60], F_KNEE = [-5, 5, 25, 105, -5];
      const H_HIP = [50, 60, -5, -40, 50],  H_KNEE = [15, 10, 75, 40, 15];
      const reindeer = (x, y, lead, offset) => {
        const t = (k) => (offset + k) % CYCLE;
        return `<g transform="translate(${x},${y})"><g>` +
          `<animateTransform attributeName="transform" type="translate" dur="${CYCLE}s" begin="-${offset.toFixed(2)}s" repeatCount="indefinite" values="0 0;0 -2;0 0;0 1.3;0 0"/>` +
          leg(-12, 2, H_HIP, H_KNEE, t(0.07), false) + leg(12, 3, F_HIP, F_KNEE, t(0.07), true) +
          `<path d="M-21,-6 C-25,-10 -27,-8 -24,-3 Z" fill="${SIL}"/>` +
          `<path d="M-22,-3 C-21,-8 -14,-10 -6,-9 C2,-8 8,-11 14,-11 C19,-11 22,-7 22,-1 C22,4 18,6 13,6 C6,7 -4,6 -12,6 C-18,6 -23,3 -22,-3 Z" fill="${SIL}"/>` +
          `<g>` +
            `<animateTransform attributeName="transform" type="rotate" dur="${CYCLE}s" begin="-${offset.toFixed(2)}s" repeatCount="indefinite" values="0 16 -9;-4 16 -9;0 16 -9;3 16 -9;0 16 -9"/>` +
            `<path d="M13,-10 C16,-16 20,-23 25,-28 L30,-26 C26,-20 23,-12 21,-3 Z" fill="${SIL}"/>` +
            `<path d="M24,-30 C27,-33 31,-32 34,-30 L39,-27 C40,-25 38,-24 36,-24 L31,-24 C28,-24 25,-26 24,-28 Z" fill="${SIL}"/>` +
            `<path d="M26,-31 L21,-35 L25,-28 Z" fill="${SIL}"/>` +
            `<path d="M27,-32 C25,-38 21,-43 16,-48 M22,-41 L24,-48 M19,-45 L16.5,-52 M28,-32 C30,-39 28,-46 24,-52 M29,-41 L34,-46 M26.5,-47 L30,-53" stroke="${SIL}" stroke-width="1.5" stroke-linecap="round" fill="none"/>` +
            (lead ? `<circle cx="39.5" cy="-26" r="7" fill="rgba(255,50,50,.35)"/><circle class="pp-nose" cx="39.5" cy="-26" r="2.6" fill="#FF3B3B"/>` : "") +
          `</g>` +
          leg(-15, 2, H_HIP, H_KNEE, t(0), false) + leg(15, 3, F_HIP, F_KNEE, t(0), true) +
        `</g></g>`;
      };
      const sleigh =
        `<g transform="translate(52,50)" fill="${SIL}">` +
          `<path d="M-44,-9 C-49,-21 -41,-32 -33,-30 C-27,-29 -26,-21 -28,-9 Z"/>` +             // toy sack
          `<ellipse cx="-36" cy="-31" rx="3" ry="2"/>` +                                            // sack tie
          `<path d="M-29,-8 C-30,-16 -27,-23 -20,-25.5 C-14,-27.5 -8,-25 -6,-19 C-4.5,-15 -4.5,-11 -5,-8 Z"/>` + // Santa's body
          `<circle cx="-12" cy="-29.5" r="5.4"/>` +                                                   // head
          `<circle cx="-6.8" cy="-30" r="1.5"/>` +                                                    // nose
          `<path d="M-9.5,-29 C-5,-28 -3.8,-24 -5.5,-20.5 C-7,-17.5 -10.5,-18.5 -12.5,-21 C-14,-23 -13.5,-26 -12.5,-27 Z"/>` + // fluffy beard
          `<path d="M-6.5,-32 C-6,-38.5 -8.5,-43.5 -13,-43.8 C-18,-44 -21.8,-40.5 -24.2,-34.5 L-21.6,-33.8 C-20.2,-36.6 -18.6,-37.6 -17.8,-34.6 L-18.2,-31.5 Z"/>` + // hat drooping back
          `<circle cx="-23.6" cy="-32.6" r="2.7"/>` +                                                 // pom-pom
          `<path d="M-19.6,-31.4 C-19.6,-33.6 -18.6,-34.4 -17,-34.6 C-13,-35.4 -9,-35.2 -6.2,-34 C-4.8,-33.4 -4.6,-30.8 -6,-30.2 C-9.5,-31.4 -14,-31.4 -18,-29.6 C-19.2,-29.2 -19.8,-30.2 -19.6,-31.4 Z"/>` + // fur brim
          `<path d="M-11,-21 L-3.5,-15 L4,-17" stroke="${SIL}" stroke-width="3.6" stroke-linecap="round" stroke-linejoin="round" fill="none"/>` + // arm
          `<circle cx="5" cy="-17.2" r="2.3"/>` +                                                    // mitten
          `<path d="M-42,-12 C-42,-19 -37,-21 -33,-17 L-29,-8 L8,-8 C14,-8 16,-16 22,-19 C27,-21 30,-16 26,-13 C22,-11 21,-4 19,2 C17,8 11,10 5,10 L-31,10 C-39,10 -43,3 -42,-12 Z"/>` +
          `<path d="M-30,10 L-30,16 M8,10 L8,16" stroke="${SIL}" stroke-width="2.2"/>` +
          `<path d="M-40,16 L22,16 C31,16 33,8 27,6" stroke="${SIL}" stroke-width="2.4" fill="none" stroke-linecap="round"/>` +
        `</g>`;
      const reins = `<path d="M57,33 Q100,38 130,35 Q160,32 186,30 Q214,28 242,26" stroke="${SIL}" stroke-width="1" fill="none"/>`;
      const sparks = [[0, 64, 1.8], [-12, 70, 1.3], [-24, 66, 1.6], [-36, 72, 1.1], [-48, 68, 1.4]]
        .map(([x, y, r], k) => `<circle class="pp-spark" cx="${x + 14}" cy="${y}" r="${r}" fill="#FFE9A8" style="animation-delay:-${k * 0.25}s"/>`).join("");
      const santa = `<div class="pp-santa" aria-hidden="true"><svg viewBox="-40 -30 340 120">` +
        sparks + reins + sleigh + reindeer(124, 52, false, 0.27) + reindeer(180, 48, false, 0.53) + reindeer(236, 44, true, 0) + `</svg></div>`;
      const moon = `<div class="pp-moon" aria-hidden="true"></div>`;

      return `<div class="pp-glow" aria-hidden="true"></div>` + moon + santa +
        `<div class="pp-snow" aria-hidden="true">${flakes}</div>` +
        `<div class="pp-garland" aria-hidden="true">${garland("pp-wide", 28)}${garland("pp-narrow", 9)}</div>`;
    })(),
  },
};

// ── plugin internals (no need to touch) ──────────────────────

const ROLE_KEYS = {
  bg: /^(background|backgroundColor|backgroundImage)$/,
  text: /^(color|fill|stroke|caretColor|accentColor|textDecorationColor)$/,
  border: /^(border|borderTop|borderBottom|borderLeft|borderRight|borderColor|outline|outlineColor)$/,
  shadow: /^(boxShadow|textShadow|filter)$/,
};

const LOGO_DATA_URI = /data:image\/png;base64,iVBORw0KGgoAAAANSUhEUgAACeoAAAOr[A-Za-z0-9+/=]+/;

function normHex(h) {
  h = h.toLowerCase();
  return h.length === 4 ? "#" + h[1] + h[1] + h[2] + h[2] + h[3] + h[3] : h;
}

// Find which style property a string literal belongs to by looking back
// from its opening quote for the nearest `key:` in the same expression.
function roleFor(code, start) {
  const before = code.slice(Math.max(0, start - 400), start);
  const stripped = before.replace(/"[^"\n]*"/g, '""');
  const re = /([A-Za-z]+)\s*:(?!:)/g;
  let m, last = null;
  while ((m = re.exec(stripped))) last = m;
  if (!last) return null;
  const between = stripped.slice(last.index + last[0].length).replace(/\$\{/g, "");
  if (/[,;{}]/.test(between)) return null;
  // Skip data lists like { name: "Blush Pink", color: "#f4a7b9" } (ribbon swatches etc.)
  const objStart = stripped.lastIndexOf("{");
  if (objStart !== -1 && /\bname\s*:/.test(stripped.slice(objStart))) return null;
  for (const [role, keyRe] of Object.entries(ROLE_KEYS)) if (keyRe.test(last[1])) return role;
  return null;
}

function recolor(value, role, t) {
  if (t.literals[value] !== undefined) return t.literals[value];
  let out = value;
  if (role === "bg" && /^\s*white\s*$/.test(out)) return t.bg["#ffffff"];
  const map = role === "border" ? t.border : role === "text" ? t.text : role === "bg" ? t.bg : null;
  if (map) {
    out = out.replace(/#[0-9a-fA-F]{6}\b|#[0-9a-fA-F]{3}\b/g, (h) => map[normHex(h)] ?? h);
    if (role === "bg") out = out.replace(/\bwhite\b/g, t.bg["#ffffff"]);
  }
  const rmap = t.rgba[role];
  if (rmap) {
    out = out.replace(/rgba\(\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*,\s*([\d.]+)\s*\)/g, (all, r, g, b, a) => {
      const hit = rmap[`${r},${g},${b}`];
      if (!hit) return all;
      const alpha = Math.min(1, +a * hit[3]);
      return `rgba(${hit[0]},${hit[1]},${hit[2]},${+alpha.toFixed(3)})`;
    });
  }
  return out;
}

function themeSource(code, t) {
  code = code.replace(LOGO_DATA_URI, t.logo);

  // Template literals first (they can hold ternaries with inner "strings")
  const tplRanges = [];
  code = code.replace(/`[^`]*`/g, (lit, offset) => {
    tplRanges.push([offset, offset + lit.length]);
    const role = roleFor(code, offset);
    if (!role) return lit;
    return lit.replace(/"([^"\n]*)"/g, (s, v) => `"${recolor(v, role, t)}"`)
              .replace(/^`([^$`]*)/, (s, v) => "`" + recolor(v, role, t));
  });

  // Then ordinary "double-quoted" values
  return code.replace(/"([^"\n]*)"/g, (lit, value, offset) => {
    if (tplRanges.some(([a, b]) => offset > a && offset < b)) return lit;
    if (!/#[0-9a-fA-F]{3,6}\b|rgba\(|\bwhite\b|gradient|drop-shadow/.test(value)) return lit;
    const role = roleFor(code, offset);
    if (!role) return lit;
    return `"${recolor(value, role, t)}"`;
  });
}

export default function seasonalTheme() {
  const t = ACTIVE_THEME ? THEMES[ACTIVE_THEME] : null;
  return {
    name: "pretty-petals-seasonal-theme",
    enforce: "pre",
    transform(code, id) {
      if (!t || !THEMED_FILES.test(id.split("?")[0])) return null;
      return { code: themeSource(code, t), map: null };
    },
    transformIndexHtml(html, ctx) {
      if (!t) return html;
      return html
        .replace(/<meta name="theme-color" content="[^"]*"\s*\/?>/, `<meta name="theme-color" content="${t.themeColor}" />`)
        .replace("</head>",
          `<style id="seasonal-theme">${t.css}</style>\n` +
          `<script>if(!window.__PRETTY_PETALS_ADMIN__&&location.hash.indexOf("#admin")!==0)document.documentElement.classList.add("pp-themed");</script>\n</head>`)
        .replace(/<body>/, `<body>\n${t.bodyHtml}`);
    },
  };
}
