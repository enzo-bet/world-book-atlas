/* World Book Atlas: drawings for entries with no free picture, picked from what the entry is. */
(function () {
  "use strict";
  const esc = s => String(s == null ? "" : s).replace(/[&<>"]/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]));
  const hueOf = s => { let h = 0; for (const ch of String(s)) h = (h * 31 + ch.charCodeAt(0)) % 360; return h; };
  const E = {
    book: h => `<path d="M110 44q-22-12-46-8v72q24-4 46 8q22-12 46-8V36q-24-4-46 8z" fill="#fbf6ec" stroke="hsl(${h} 50% 35%)" stroke-width="3" stroke-linejoin="round"/><path d="M110 44v72" stroke="hsl(${h} 50% 35%)" stroke-width="3"/>${[56, 66, 76, 86].map(y => `<path d="M72 ${y}q16-2 30 3M118 ${y + 3}q14-5 30-3" stroke="hsl(${h} 50% 55%)" stroke-width="2.5" fill="none"/>`).join("")}`,
    shelf: h => `${[0, 1, 2, 3, 4].map(i => `<rect x="${66 + i * 18}" y="${44 + (i % 2) * 8}" width="15" height="${70 - (i % 2) * 8}" rx="2" fill="hsl(${(h + i * 40) % 360} 55% 50%)" stroke="#1a1205" stroke-width="2"/>`).join("")}<rect x="58" y="114" width="104" height="6" fill="hsl(${h} 30% 40%)"/>`,
    quill: h => `<path d="M140 30q-50 20-56 80l8-4q10-50 48-76z" fill="hsl(${h} 40% 85%)" stroke="hsl(${h} 50% 40%)" stroke-width="3"/><path d="M84 110l-8 14" stroke="#1a1205" stroke-width="4" stroke-linecap="round"/><rect x="118" y="100" width="26" height="20" rx="4" fill="#1a1205"/>`,
    masks: h => `<path d="M64 46q24-10 44 0q0 34-22 46q-22-12-22-46z" fill="hsl(${h} 70% 60%)" stroke="#1a1205" stroke-width="3"/><path d="M112 58q24-10 44 0q0 34-22 46q-22-12-22-46z" fill="hsl(${(h + 180) % 360} 60% 55%)" stroke="#1a1205" stroke-width="3"/><path d="M76 74q10 8 20 0M124 92q10-8 20 0" stroke="#1a1205" stroke-width="3" fill="none"/>`,
    scroll: h => `<rect x="72" y="40" width="76" height="74" fill="#f3e6c4" stroke="#7a5a2a" stroke-width="3"/><rect x="64" y="34" width="92" height="12" rx="6" fill="hsl(${h} 40% 45%)"/><rect x="64" y="108" width="92" height="12" rx="6" fill="hsl(${h} 40% 45%)"/>${[58, 70, 82, 94].map(y => `<path d="M82 ${y}h56" stroke="#7a5a2a" stroke-width="2.5"/>`).join("")}`,
    hat: h => `<path d="M74 98q36-12 72 0l-8 12H82z" fill="hsl(${h} 50% 35%)"/><path d="M110 30l26 62q-26 10-52 0z" fill="hsl(${h} 50% 45%)" stroke="#1a1205" stroke-width="3" stroke-linejoin="round"/>${[[104, 54], [118, 70], [100, 78]].map(([x, y]) => `<circle cx="${x}" cy="${y}" r="3" fill="#f3d98b"/>`).join("")}`,
    trophy: h => `<path d="M84 30h52v24q0 26-26 30q-26-4-26-30z" fill="#e8b04a" stroke="#8a6a10" stroke-width="3"/><rect x="104" y="84" width="12" height="18" fill="#8a6a10"/><rect x="88" y="102" width="44" height="14" rx="3" fill="hsl(${h} 50% 40%)"/>`,
    press: h => `<rect x="62" y="56" width="96" height="62" fill="hsl(${h} 25% 30%)" stroke="hsl(${h} 40% 65%)" stroke-width="3"/><path d="M62 56l48-26 48 26z" fill="hsl(${h} 35% 40%)" stroke="hsl(${h} 40% 65%)" stroke-width="3"/><path d="M96 72h28v34H96z" fill="#fbf6ec"/>`,
    pen: h => `<path d="M80 120l8-30 50-50 22 22-50 50z" fill="hsl(${h} 60% 55%)" stroke="#1a1205" stroke-width="3" stroke-linejoin="round"/><path d="M80 120l8-30 22 22z" fill="#fbf6ec" stroke="#1a1205" stroke-width="3" stroke-linejoin="round"/>`,
    teddy: h => `<circle cx="88" cy="44" r="12" fill="hsl(${h % 40 + 20} 50% 45%)"/><circle cx="132" cy="44" r="12" fill="hsl(${h % 40 + 20} 50% 45%)"/><circle cx="110" cy="64" r="28" fill="hsl(${h % 40 + 20} 50% 50%)"/><ellipse cx="110" cy="74" rx="12" ry="9" fill="#f3e0c4"/><circle cx="100" cy="58" r="3.5" fill="#1d1d2c"/><circle cx="120" cy="58" r="3.5" fill="#1d1d2c"/><ellipse cx="110" cy="108" rx="26" ry="18" fill="hsl(${h % 40 + 20} 50% 50%)"/>`
  };
  function pick(k) { return ({ novel: "book", series: "shelf", poem: "quill", play: "masks", story: "scroll", character: "hat", genre: "shelf", award: "trophy", publisher: "press", novelist: "pen", poet: "quill", playwright: "masks", kids: "teddy" })[k] || "book"; }
  function draw(k, x) {
    const name = String(x[0] || ""), h = hueOf(name);
    return `<svg class="cardsvg" viewBox="0 0 220 160" preserveAspectRatio="xMidYMid meet" role="img"><circle cx="110" cy="74" r="62" fill="hsl(${h} 50% 35%)" opacity=".28"/>${E[pick(k)](h)}<text x="110" y="148" text-anchor="middle" font-size="${name.length > 28 ? 7.5 : 9}" font-weight="700" fill="#fbf6ec" font-family="Inter, sans-serif">${esc(name.length > 40 ? name.slice(0, 39) + "…" : name)}</text></svg>`;
  }
  window.BookArt = { draw, E };
})();