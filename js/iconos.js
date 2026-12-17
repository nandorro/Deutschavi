// Iconos vectoriales propios de cada juego (en lugar de emojis): glifo blanco sobre una ficha con degradado.
const Iconos = (() => {
  const S = 'fill="none" stroke="#fff" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round"';
  const T = 'fill="#fff" font-family="Segoe UI,Arial,sans-serif" font-weight="800" text-anchor="middle"';
  // [color claro, color oscuro, dibujo en un lienzo de 48×48]
  const D = {
    weihnachten: ["#d8404a", "#8d1522", `<path d="M24 7l3 7h-6zM24 11l9 12H15zM24 19l11 13H13zM24 28l13 14H11z" fill="#fff" stroke="none"/><rect x="22" y="40" width="4" height="4" fill="#ffd84d"/><circle cx="24" cy="9" r="3" fill="#ffd84d"/>`],
    numeros: ["#2aa6b0", "#0a5c64", `<text x="24" y="31" font-size="19" ${T}>123</text>`],
    verbos: ["#7a6bd8", "#4535a8", `<path d="M8 17h13v-3a4 4 0 118 0v3h11v10h-3a4 4 0 100 8h3v5H8z" fill="#fff" stroke="none" opacity=".95"/>`],
    frases: ["#f09a3e", "#b35a0a", `<rect x="7" y="9" width="20" height="8" rx="4" fill="#fff"/><rect x="21" y="20" width="20" height="8" rx="4" fill="#fff" opacity=".85"/><rect x="7" y="31" width="26" height="8" rx="4" fill="#fff" opacity=".7"/>`],
    mayusculas: ["#3f8fe0", "#164d94", `<text x="24" y="33" font-size="25" ${T}>Aa</text>`],
    auxiliar: ["#2ea67a", "#0f6a47", `<path d="M24 8v30M14 38h20M10 15h28" ${S}/><path d="M10 15l-5 11h10zM38 15l-5 11h10z" fill="#fff" stroke="none"/><path d="M5 26a5 3 0 0010 0M33 26a5 3 0 0010 0" ${S} stroke-width="2"/>`],
    perfekt: ["#8a5ad0", "#512b94", `<path d="M10 24a14 14 0 105-10.6" ${S}/><path d="M7 7v9h9" ${S}/><path d="M24 16v9l6 4" ${S} stroke-width="2.4"/>`],
    hora: ["#e8556a", "#a01d33", `<circle cx="24" cy="24" r="16" ${S}/><path d="M24 14v10l7 4" ${S}/>`],
    conjugar: ["#1fa0a8", "#0b6b73", `<path d="M8 10h32a2 2 0 012 2v18a2 2 0 01-2 2H22l-9 8v-8H8a2 2 0 01-2-2V12a2 2 0 012-2z" fill="#fff"/><path d="M13 17h22M13 24h14" stroke="#0b6b73" stroke-width="2.6" stroke-linecap="round"/>`],
    modales: ["#d9822b", "#8f4a05", `<rect x="7" y="16" width="34" height="22" rx="4" fill="#fff"/><path d="M17 16v-4a3 3 0 013-3h8a3 3 0 013 3v4" ${S}/><rect x="21" y="23" width="6" height="6" rx="1.5" fill="#8f4a05"/>`],
    frecuencia: ["#3fa3d8", "#14639a", `<path d="M38 18a14 14 0 00-24-4" ${S}/><path d="M14 7v8h8" ${S}/><path d="M10 30a14 14 0 0024 4" ${S}/><path d="M34 41v-8h-8" ${S}/>`],
    seinhaben: ["#d65a9b", "#8f1f5e", `<path d="M8 17h28M30 9l8 8-8 8M40 33H12M18 25l-8 8 8 8" ${S}/>`],
    participios: ["#52a84a", "#2a6b24", `<path d="M24 40V24M24 24l-11-9M24 24l11-9M24 32l-8-5" ${S}/><circle cx="24" cy="40" r="3.5" fill="#fff"/><circle cx="13" cy="14" r="4" fill="#fff"/><circle cx="35" cy="14" r="4" fill="#fff"/><circle cx="15" cy="26" r="3" fill="#fff"/>`],
    modalinf: ["#c9674a", "#84311b", `<rect x="6" y="28" width="16" height="9" rx="2" fill="#fff"/><rect x="24" y="28" width="18" height="9" rx="2" fill="#fff" opacity=".85"/><rect x="14" y="18" width="18" height="9" rx="2" fill="#fff" opacity=".9"/><rect x="22" y="8" width="14" height="9" rx="2" fill="#fff" opacity=".7"/>`],
    comosedice: ["#e0a028", "#9a6606", `<path d="M15 7v12a4 4 0 004 4v18M11 7v10M19 7v10M33 41V7c-5 3-6 9-6 15h6" ${S}/>`],
    aduso: ["#d6384a", "#8c1020", `<circle cx="24" cy="24" r="16" ${S}/><circle cx="24" cy="24" r="9" ${S}/><circle cx="24" cy="24" r="3" fill="#fff"/>`],
    tekamolo: ["#7a58c8", "#43268f", `<rect x="7" y="7" width="15" height="15" rx="3.5" fill="#ffe27a"/><rect x="26" y="7" width="15" height="15" rx="3.5" fill="#ff9b9b"/><rect x="7" y="26" width="15" height="15" rx="3.5" fill="#8fc8ff"/><rect x="26" y="26" width="15" height="15" rx="3.5" fill="#8fe39a"/>`],
    vocabulario: ["#2f9b86", "#0d5f50", `<path d="M7 9h13a4 4 0 014 4v27a3 3 0 00-3-3H7zM41 9H28a4 4 0 00-4 4v27a3 3 0 013-3h14z" fill="#fff"/><path d="M12 16h8M12 22h8M30 16h6M30 22h6" stroke="#0d5f50" stroke-width="2" stroke-linecap="round"/>`],
  };
  function ficha(id, emoji) {
    const d = D[id];
    if (!d) return `<span class="icono">${emoji || ""}</span>`;
    const g = "g" + id;
    return `<span class="icono ficha-svg"><svg viewBox="0 0 48 48" aria-hidden="true"><defs><linearGradient id="${g}" x1="0" y1="0" x2="1" y2="1">` +
      `<stop offset="0" stop-color="${d[0]}"/><stop offset="1" stop-color="${d[1]}"/></linearGradient>` +
      `<radialGradient id="${g}b" cx=".3" cy=".2" r=".8"><stop offset="0" stop-color="#fff" stop-opacity=".38"/><stop offset="1" stop-color="#fff" stop-opacity="0"/></radialGradient></defs>` +
      `<rect width="48" height="48" rx="12" fill="url(#${g})"/><rect width="48" height="48" rx="12" fill="url(#${g}b)"/>${d[2]}</svg></span>`;
  }
  return { ficha, ids: Object.keys(D) };
})();
