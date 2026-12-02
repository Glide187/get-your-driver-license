// Ilustraciones vectoriales propias (r2, 2026-12-02) y descripciones accesibles por escena.
// Las señales oficiales siguen siendo las de FHWA (dominio público). Nada de fotos ni recursos con créditos.
// Cada escena tiene dos versiones: la de la pregunta inicial (sin pistas de la respuesta) y la de la explicación.
// Las descripciones (texto alternativo) de la versión inicial tampoco dan la respuesta.

const IL = (() => {
  const C = { road: "#59616d", grass: "#bfe0b0", sky: "#dfe7f1", W: "#fff", Y: "#f2c200", you: "#1f6feb", other: "#d1242f", ink: "#1b2733", gray: "#9aa5b1", walk: "#d9dde3" };
  const T = (x, y, t, o = {}) => `<text x="${x}" y="${y}" font-size="${o.s || 11.5}" font-weight="${o.w || 700}" fill="${o.c || C.ink}" text-anchor="${o.a || "middle"}" font-family="sans-serif">${t}</text>`;
  // Etiqueta con fondo. Si el texto no cabe en 292 de ancho, se achica la letra; y se corre para que no se salga del dibujo.
  const tag = (x, y, t, o = {}) => { let s = o.s || 11, w = t.length * s * .609 + 14; if (w > 292) { s = s * 278 / (w - 14); w = 292; } x = Math.min(Math.max(x, 4 + w / 2), 296 - w / 2); return `<rect x="${(x - w / 2).toFixed(1)}" y="${y - 12}" width="${w.toFixed(1)}" height="18" rx="9" fill="${o.bg || "#fff"}" stroke="${o.st || C.ink}" stroke-width="1"/>` + T(x, y + 1, t, { s: +s.toFixed(1), c: o.c }); };
  const defs = `<defs>${["you", "other", "ink"].map(k => `<marker id="a${k}" viewBox="0 0 10 10" refX="7" refY="5" markerWidth="5" markerHeight="5" orient="auto-start-reverse"><path d="M0,0 L10,5 L0,10 z" fill="${C[k]}"/></marker>`).join("")}<pattern id="hz" width="8" height="8" patternUnits="userSpaceOnUse" patternTransform="rotate(45)"><rect width="8" height="8" fill="#ffb02e" opacity=".45"/><line x1="0" y1="0" x2="0" y2="8" stroke="#b35c00" stroke-width="3"/></pattern></defs>`;
  const arrow = (d, k = "you", o = {}) => `<path d="${d}" fill="none" stroke="${C[k]}" stroke-width="${o.w || 4}" stroke-linecap="round" ${o.dash ? `stroke-dasharray="${o.dash}"` : ""} marker-end="url(#a${k})"/>`;
  // Carro visto desde arriba. h = 0 mira hacia arriba; 90, a la derecha. wheel = ángulo de las llantas delanteras.
  const car = (x, y, h, col, o = {}) => { const w = o.w || 22, l = o.l || 38, wh = o.wheel;
    return `<g transform="translate(${x} ${y}) rotate(${h})" ${o.ghost ? 'opacity=".35"' : ""}>${wh !== undefined ? [-1, 1].map(s => `<rect x="${s * w / 2 - 3}" y="${-l / 2 + 4}" width="6" height="11" rx="2" fill="#111" transform="rotate(${wh} ${s * w / 2} ${-l / 2 + 9.5})"/>`).join("") + [-1, 1].map(s => `<rect x="${s * w / 2 - 3}" y="${l / 2 - 15}" width="6" height="11" rx="2" fill="#111"/>`).join("") : ""}<rect x="${-w / 2}" y="${-l / 2}" width="${w}" height="${l}" rx="5" fill="${col}" stroke="#0008"/><rect x="${-w / 2 + 3}" y="${-l / 2 + 6}" width="${w - 6}" height="8" rx="2" fill="#0f172a" opacity=".55"/></g>`; };
  const svg = (inner) => defs + inner;
  return { C, T, tag, arrow, car, svg };
})();

/* ---------- Escenas nuevas o corregidas ---------- */
const SCN = {};
// Primera lección: hacia dónde mira el conductor y por dónde viene el tráfico de frente.
SCN.z_right = full => { const { C, T, tag, arrow, car, svg } = IL; return svg(`<rect width="300" height="300" fill="${C.grass}"/><rect x="70" width="160" height="300" fill="${C.road}"/>
  <line x1="147" y1="0" x2="147" y2="300" stroke="${C.Y}" stroke-width="3" stroke-dasharray="14 10"/><line x1="74" y1="0" x2="74" y2="300" stroke="#fff" stroke-width="3"/><line x1="226" y1="0" x2="226" y2="300" stroke="#fff" stroke-width="3"/>
  ${car(188, 210, 0, C.you)}${arrow("M188,186 V112")}${car(110, 80, 180, C.other)}${arrow("M110,104 V176", "other")}
  ${tag(188, 252, "Tú")}${full ? tag(188, 96, "hacia donde vas") + tag(110, 200, "viene de frente") + tag(150, 286, "línea amarilla: a tu izquierda") : ""}`); };
SCN.z_belt = full => { const { C, T, tag, svg } = IL; return svg(`<rect width="300" height="300" fill="${C.sky}"/>
  <rect x="88" y="40" width="124" height="230" rx="26" fill="#8a919c"/><circle cx="150" cy="78" r="26" fill="#e0b08a"/><rect x="138" y="100" width="24" height="16" fill="#e0b08a"/>
  <path d="M104,128 Q150,110 196,128 L204,236 H96 Z" fill="#4f7fb5"/><rect x="100" y="236" width="100" height="34" rx="10" fill="#3c5f88"/>
  <path d="M182,116 L112,238" stroke="#2b2b2b" stroke-width="12" stroke-linecap="round"/><path d="M182,116 L112,238" stroke="#f0c14b" stroke-width="6" stroke-linecap="round"/>
  <path d="M96,246 H204" stroke="#2b2b2b" stroke-width="12" stroke-linecap="round"/><path d="M96,246 H204" stroke="#f0c14b" stroke-width="6" stroke-linecap="round"/><rect x="104" y="238" width="18" height="16" rx="3" fill="#6b7480"/>
  ${full ? tag(150, 26, "Arriba: cruza el pecho y el hombro") + tag(236, 150, "lejos del cuello", { s: 10 }) + tag(150, 290, "Abajo: sobre las caderas, no el estómago") : ""}`); };
SCN.z_child = full => { const { C, T, tag, svg } = IL;
  const seat = (x, kind) => `<g transform="translate(${x} 0)">${kind === "rear" ? `<path d="M10,220 Q6,120 60,96 L78,112 Q36,140 40,220 Z" fill="#6b7480"/><circle cx="50" cy="150" r="13" fill="#e0b08a"/><rect x="36" y="160" width="26" height="34" rx="8" fill="#f4a3a8"/><path d="M8,238 L86,214" stroke="#1b2733" stroke-width="4"/><path d="M62,104 l14,-8" stroke="#1b2733" stroke-width="3"/>`
    : kind === "fwd" ? `<rect x="14" y="96" width="62" height="124" rx="14" fill="#6b7480"/><circle cx="45" cy="124" r="13" fill="#e0b08a"/><rect x="30" y="138" width="30" height="50" rx="8" fill="#7cc4a0"/><path d="M36,138 V184 M54,138 V184 M36,170 H54" stroke="#1b2733" stroke-width="3"/>`
    : `<rect x="14" y="196" width="62" height="24" rx="6" fill="#6b7480"/><circle cx="45" cy="108" r="14" fill="#e0b08a"/><rect x="28" y="124" width="34" height="72" rx="9" fill="#f2b84b"/><path d="M64,126 L30,190" stroke="#2b2b2b" stroke-width="6"/><path d="M24,188 H66" stroke="#2b2b2b" stroke-width="6"/>`}</g>`;
  return svg(`<rect width="300" height="300" fill="${C.sky}"/><rect y="220" width="300" height="80" fill="#cfd6df"/>${seat(6, "rear")}${seat(104, "fwd")}${seat(202, "boost")}
  ${full ? tag(50, 252, "bebé: mira atrás", { s: 9.5 }) + tag(150, 252, "silla con arnés", { s: 9.5 }) + tag(248, 252, "asiento elevado", { s: 9.5 }) + T(150, 284, "5 años o menos: siempre en un sistema aprobado", { s: 10.5 }) : ""}`); };
// Puntos ciegos: zonas que se ven en los espejos (azul claro) y zonas que no (rayado naranja). Leyenda con texto, no solo color.
SCN.z_blind = full => { const { C, T, tag, arrow, car, svg } = IL; return svg(`<rect width="300" height="300" fill="${C.grass}"/><rect y="90" width="300" height="130" fill="${C.road}"/>
  <line x1="0" y1="155" x2="300" y2="155" stroke="#fff" stroke-width="3" stroke-dasharray="14 10"/><line x1="0" y1="94" x2="300" y2="94" stroke="${C.Y}" stroke-width="3"/><line x1="0" y1="216" x2="300" y2="216" stroke="#fff" stroke-width="3"/>
  <path d="M170,178 L40,198 L40,214 L168,190 Z" fill="#9ec5ff" opacity=".7"/><path d="M168,176 L40,130 L40,104 Z" fill="#9ec5ff" opacity=".7"/>
  ${full ? `<path d="M104,100 L170,100 L170,152 L118,152 Z" fill="url(#hz)"/><path d="M110,158 L162,158 L162,214 L100,214 Z" fill="url(#hz)"/>` + car(136, 126, 90, C.other) : ""}
  ${car(186, 186, 90, C.you)}${tag(186, 236, "Tú")}${arrow("M214,186 H268", "you", { w: 3 })}
  ${full ? `<rect x="10" y="10" width="14" height="12" fill="#9ec5ff"/>` + T(30, 20, "se ve en los espejos", { a: "start", s: 11 }) + `<rect x="10" y="30" width="14" height="12" fill="url(#hz)"/>` + T(30, 40, "punto ciego: gira la cabeza para verlo", { a: "start", s: 11 }) + `<path d="M196,170 q14,-16 2,-30" fill="none" stroke="${C.ink}" stroke-width="2.5" marker-end="url(#aink)"/>` + tag(230, 268, "mira sobre el hombro") : `<rect x="10" y="10" width="14" height="12" fill="#9ec5ff"/>` + T(30, 20, "lo que ves en los espejos", { a: "start", s: 11 })}`); };
SCN.v_nozone = full => { const { C, T, tag, car, svg } = IL; return svg(`<rect width="300" height="300" fill="${C.grass}"/><rect y="70" width="300" height="160" fill="${C.road}"/>
  <line x1="0" y1="123" x2="300" y2="123" stroke="#fff" stroke-width="3" stroke-dasharray="14 10"/><line x1="0" y1="177" x2="300" y2="177" stroke="#fff" stroke-width="3" stroke-dasharray="14 10"/>
  ${full ? `<rect x="196" y="128" width="64" height="44" fill="url(#hz)"/><rect x="20" y="128" width="62" height="44" fill="url(#hz)"/><path d="M90,124 L190,124 L200,76 L104,76 Z" fill="url(#hz)"/><path d="M90,176 L196,176 L226,228 L80,228 Z" fill="url(#hz)"/>` : ""}
  <g><rect x="86" y="134" width="118" height="32" rx="4" fill="#9aa5b1" stroke="#0008"/><rect x="204" y="136" width="30" height="28" rx="5" fill="#6b7480" stroke="#0008"/></g>
  ${car(150, 202, 90, C.you)}${tag(150, 248, "Tú")}
  ${full ? `<rect x="10" y="10" width="14" height="12" fill="url(#hz)"/>` + T(30, 20, "zonas donde el camionero no te ve", { a: "start", s: 11 }) + T(228, 122, "delante", { s: 10 }) + T(50, 122, "detrás", { s: 10 }) + T(150, 290, "si no ves sus espejos, él no te ve a ti", { s: 11 }) : ""}`); };
// Luces que parpadean: cada caso lleva su palabra (FIJA / PARPADEA) y rayitas alrededor, no solo color o animación.
SCN.s_flash = full => { const { C, T, svg } = IL;
  const head = (x, y, col, kind, flash, word, cap) => { const lamp = kind === "arrow" ? `<path d="M${x + 12},${y} H${x - 8} M${x - 2},${y - 9} L${x - 12},${y} L${x - 2},${y + 9}" stroke="${col}" stroke-width="5" fill="none" stroke-linecap="round" stroke-linejoin="round"/>` : `<circle cx="${x}" cy="${y}" r="15" fill="${col}"/>`;
    const rays = flash ? [0, 45, 90, 135, 180, 225, 270, 315].map(a => { const r = Math.PI * a / 180; return `<line x1="${(x + 22 * Math.cos(r)).toFixed(1)}" y1="${(y + 22 * Math.sin(r)).toFixed(1)}" x2="${(x + 30 * Math.cos(r)).toFixed(1)}" y2="${(y + 30 * Math.sin(r)).toFixed(1)}" stroke="${col}" stroke-width="3" stroke-linecap="round"/>`; }).join("") : "";
    return `<rect x="${x - 24}" y="${y - 24}" width="48" height="48" rx="10" fill="#1b2733"/>${flash ? `<g class="blink">${lamp}</g>` : lamp}${rays}${word.split(" · ").map((w, i) => T(x, y + 44 + i * 12, w, { s: 10, c: C.ink })).join("")}${full ? T(x, y + 72, cap, { s: 9.5, w: 600 }) : ""}`; };
  return svg(`<rect width="300" height="300" fill="${C.sky}"/>${head(75, 60, "#ff4d42", "dot", true, "ROJA · PARPADEA", "= PARE y sigue")}${head(225, 60, "#ffc400", "dot", true, "AMARILLA · PARPADEA", "= sigue con cuidado")}
  ${head(75, 190, "#ffc400", "arrow", true, "FLECHA AMARILLA · PARPADEA", "= gira cediendo el paso")}${head(225, 190, "#ff4d42", "arrow", false, "FLECHA ROJA · FIJA", "= espera, no gires")}`); };
// Carril central de giro compartido: hacia qué calle giras.
SCN.d_lanes = full => { const { C, T, tag, arrow, car, svg } = IL; return svg(`<rect width="300" height="300" fill="${C.grass}"/><rect y="110" width="300" height="130" fill="${C.road}"/><rect x="190" y="0" width="60" height="112" fill="${C.road}"/>
  <line x1="0" y1="114" x2="190" y2="114" stroke="#fff" stroke-width="3"/><line x1="250" y1="114" x2="300" y2="114" stroke="#fff" stroke-width="3"/><line x1="0" y1="236" x2="300" y2="236" stroke="#fff" stroke-width="3"/>
  <line x1="0" y1="157" x2="300" y2="157" stroke="${C.Y}" stroke-width="3"/><line x1="0" y1="163" x2="300" y2="163" stroke="${C.Y}" stroke-width="3" stroke-dasharray="12 9"/><line x1="0" y1="191" x2="300" y2="191" stroke="${C.Y}" stroke-width="3"/><line x1="0" y1="185" x2="300" y2="185" stroke="${C.Y}" stroke-width="3" stroke-dasharray="12 9"/>
  ${car(40, 212, 90, C.you)}${car(110, 134, 270, C.other)}
  ${full ? arrow("M64,212 Q110,212 130,180 Q206,176 216,140 V40") + tag(220, 26, "calle a la que giras") + tag(110, 268, "1. entra al carril central  2. gira a la izquierda", { s: 9.5 }) : tag(40, 252, "Tú")}`); };
// Llantas al estacionar en una pendiente: con y sin bordillo. Carro visto desde arriba, mirando a la derecha.
SCN.d_hill = full => { const { C, T, tag, car, svg } = IL;
  const row = (y, slope, curb, wheel, cap) => `<rect x="0" y="${y - 30}" width="300" height="60" fill="${C.road}"/>${curb ? `<rect x="0" y="${y + 24}" width="300" height="10" fill="${C.walk}"/><line x1="0" y1="${y + 24}" x2="300" y2="${y + 24}" stroke="#6b7480" stroke-width="3"/>` : `<rect x="0" y="${y + 24}" width="300" height="10" fill="${C.grass}"/>`}
    <path d="M18,${y + (slope === "down" ? -4 : 18)} L66,${y + (slope === "down" ? 18 : -4)}" stroke="#fff" stroke-width="3" stroke-linecap="round"/>${T(42, y - 14, slope === "down" ? "bajada" : "subida", { s: 10, c: "#fff" })}
    ${car(170, y + 6, 90, C.you, { wheel })}${full ? T(170, y - 18, cap, { s: 10.5, c: "#fff" }) : ""}`;
  return svg(`<rect width="300" height="300" fill="${C.grass}"/>${row(52, "down", true, 28, "con bordillo: llantas hacia el bordillo")}${row(150, "up", true, -28, "con bordillo: llantas hacia la calle")}${row(248, "down", false, 28, "sin bordillo: llantas hacia la orilla")}
  ${full ? "" : T(150, 296, "¿hacia dónde van las llantas de adelante?", { s: 10 })}`); };
// Vuelta en tres movimientos: los tres, con la reversa marcada aparte (línea discontinua y palabra REVERSA).
SCN.d_3pt = full => { const { C, T, tag, arrow, car, svg } = IL; return svg(`<rect width="300" height="300" fill="${C.grass}"/><rect y="80" width="300" height="150" fill="${C.road}"/>
  <rect y="70" width="300" height="10" fill="${C.walk}"/><rect y="230" width="300" height="10" fill="${C.walk}"/><line x1="0" y1="155" x2="300" y2="155" stroke="${C.Y}" stroke-width="3" stroke-dasharray="14 10"/>
  ${car(60, 205, 90, C.you)}
  ${full ? car(170, 108, 40, C.you, { ghost: true }) + car(140, 196, 70, C.you, { ghost: true }) +
    arrow("M84,205 Q140,205 162,124") + tag(110, 176, "1 · adelante", { s: 10 }) +
    arrow("M182,120 Q196,170 160,190", "other", { dash: "6 6" }) + tag(232, 176, "2 · REVERSA", { s: 10, c: C.other, st: C.other }) +
    arrow("M126,188 Q100,120 40,112") + tag(70, 140, "3 · adelante", { s: 10 }) + T(150, 268, "Mira antes de cada movimiento", { s: 11 }) : tag(60, 252, "Tú")}`); };
// Clima y emergencias: se ve la condición o la acción, sin cambios de carril que nadie pidió.
const WX = (full, extra, capQ, capF, o = {}) => { const { C, T, tag, car, svg } = IL; return svg(`<rect width="300" height="300" fill="${o.bg || C.grass}"/><rect y="100" width="300" height="80" fill="${C.road}"/><rect y="180" width="300" height="34" fill="#8a919c"/>
  <line x1="0" y1="140" x2="300" y2="140" stroke="#fff" stroke-width="3" stroke-dasharray="14 10"/><line x1="0" y1="180" x2="300" y2="180" stroke="#fff" stroke-width="3"/><line x1="0" y1="100" x2="300" y2="100" stroke="${C.Y}" stroke-width="3"/>
  ${extra}${T(292, 232, "orilla (shoulder)", { a: "end", s: 11, c: o.bg ? "#e6ebf5" : "#3d4652" })}${full ? tag(150, 276, capF) : capQ ? tag(150, 276, capQ) : ""}`); };
const beams = (x, y, len, low) => `<path d="M${x},${y - 7} L${x + len},${y - (low ? 4 : 18)} L${x + len},${y + (low ? 14 : 4)} L${x},${y + 7} Z" fill="#fff6b0" opacity=".75"/>`;
SCN.e_rain = full => WX(full, `${[...Array(40)].map((_, i) => `<line x1="${(i * 37) % 300}" y1="${(i * 53) % 260}" x2="${(i * 37) % 300 - 6}" y2="${(i * 53) % 260 + 16}" stroke="#2f6db5" stroke-width="2" opacity=".6"/>`).join("")}${full ? beams(170, 160, 70, true) : ""}${IL.car(150, 160, 90, IL.C.you)}`, "", "luces encendidas, más despacio");
SCN.e_fog = full => WX(full, `${full ? beams(110, 160, 46, true) : ""}${IL.car(90, 160, 90, IL.C.you)}${[60, 120, 180, 240].map(y => `<rect x="0" y="${y - 30}" width="300" height="40" fill="#fff" opacity=".45"/>`).join("")}`, "", "luces bajas, guíate por la línea derecha");
SCN.e_night = full => WX(full, `${full ? beams(94, 160, 60, true) + IL.tag(150, 60, "500 pies: cambia a bajas") : ""}${IL.car(70, 160, 90, IL.C.you)}${IL.car(235, 120, 270, IL.C.other)}${beams(211, 120, -50, false)}`, "", "luces bajas al cruzarse", { bg: "#2b3550" });
SCN.e_animal = full => WX(full, `${IL.car(70, 160, 90, IL.C.you)}<g transform="translate(176 158)"><ellipse rx="16" ry="9" fill="#8a5a2b"/><rect x="10" y="-22" width="6" height="16" fill="#8a5a2b"/><circle cx="16" cy="-24" r="6" fill="#8a5a2b"/><path d="M14,-30 l-4,-8 M18,-30 l4,-8" stroke="#5a3a1b" stroke-width="2"/><path d="M-10,8 v10 M-2,8 v10 M6,8 v10 M12,8 v10" stroke="#8a5a2b" stroke-width="3"/></g>${IL.car(250, 120, 270, IL.C.other)}${full ? IL.arrow("M94,160 H140") : ""}`, "", "frena y sigue en tu carril, sin volantazo");
SCN.e_skid = full => WX(full, `${[0, 1, 2].map(i => `<ellipse cx="${120 + i * 50}" cy="${150 + (i % 2) * 14}" rx="34" ry="10" fill="#7fb2e6" opacity=".7"/>`).join("")}${IL.car(150, 152, 100, IL.C.you)}${full ? IL.arrow("M176,150 H240") : ""}`, "", "suelta el acelerador y mira hacia donde quieres ir");
SCN.e_blowout = full => WX(full, `${IL.car(150, 160, 90, IL.C.you)}<path d="M168,176 l6,8 l4,-6 l5,9 l3,-7 l6,6" fill="none" stroke="#b35c00" stroke-width="2.5"/>${full ? IL.arrow("M176,160 H246") : ""}`, "", "volante firme, sin frenar al principio");
SCN.e_pedal = full => WX(full, `${IL.car(150, 160, 90, IL.C.you)}<g transform="translate(60 40)"><rect x="-16" y="-24" width="32" height="48" rx="8" fill="#1b2733"/>${["P", "R", "N", "D"].map((l, i) => IL.T(0, -12 + i * 12, l, { s: 10, c: l === "N" && full ? "#3ddc84" : "#fff" })).join("")}</g>`, "", "pie fuera del acelerador y palanca a N");
SCN.e_break = full => WX(full, `${IL.car(150, 197, 90, IL.C.you)}${full ? [100, 70].map(x => `<polygon points="${x},206 ${x + 8},190 ${x + 16},206" fill="none" stroke="#d1242f" stroke-width="3"/>`).join("") + `<circle cx="168" cy="186" r="4" fill="#ffb02e"/><circle cx="168" cy="208" r="4" fill="#ffb02e"/>` : ""}`, "", "las cuatro llantas fuera de los carriles");
SCN.e_water = full => { const { C, T, tag, svg } = IL; return svg(`<rect width="300" height="300" fill="${C.sky}"/><rect y="170" width="300" height="130" fill="#5b8fc7"/>
  <g transform="translate(150 168) rotate(-6)"><rect x="-70" y="-34" width="140" height="44" rx="12" fill="${C.you}"/><rect x="-46" y="-62" width="80" height="32" rx="8" fill="${C.you}"/><rect x="-38" y="-56" width="30" height="22" rx="3" fill="${full ? "#dfe7f1" : "#0f172a"}" opacity="${full ? 1 : .55}"/><rect x="0" y="-56" width="28" height="22" rx="3" fill="#0f172a" opacity=".55"/></g>
  ${[0, 1, 2, 3].map(i => `<path d="M${i * 80},190 q20,-10 40,0 t40,0" fill="none" stroke="#fff" stroke-width="3" opacity=".7"/>`).join("")}
  ${full ? tag(150, 40, "1. suelta el cinturón  2. baja la ventana  3. sal") : ""}`); };
SCN.e_crash = full => { const { C, T, tag, car, svg } = IL; return svg(`<rect width="300" height="300" fill="#cfd6df"/>${[40, 100, 160, 220].map(x => `<line x1="${x}" y1="60" x2="${x}" y2="240" stroke="#fff" stroke-width="3"/>`).join("")}
  ${car(130, 150, 0, C.other, { w: 30, l: 52 })}${car(190, 190, 0, C.you, { w: 30, l: 52 })}<path d="M144,168 l8,-6 l-2,10 l8,-4" stroke="#b35c00" stroke-width="2.5" fill="none"/>
  ${full ? `<rect x="116" y="128" width="28" height="20" rx="2" fill="#fff8c4" stroke="${C.ink}"/>` + T(130, 141, "nota", { s: 9 }) + tag(150, 268, "nota con tus datos y aviso a la policía") : tag(190, 236, "Tú")}`); };


// Lecciones de manejo que antes usaban un emoji grande.
const ICONS = (items, full, capF) => { const { C, T, tag, svg } = IL; return svg(`<rect width="300" height="300" fill="${C.sky}"/>${items.map(([x, y, g, lab]) => `<g transform="translate(${x} ${y})"><circle r="38" fill="#fff" stroke="${C.ink}" stroke-width="2"/>${g}</g>${full && lab ? T(x, y + 56, lab, { s: 11 }) : ""}`).join("")}${full && capF ? tag(150, 284, capF) : ""}`); };
const G = {
  seat: `<path d="M-12,22 V-6 Q-12,-24 4,-24 Q10,-24 10,-16 V6 H18 V22 Z" fill="#6b7480"/>`,
  mirror: `<rect x="-22" y="-10" width="44" height="20" rx="8" fill="#a9c7e8" stroke="#1b2733" stroke-width="2"/><rect x="-3" y="10" width="6" height="12" fill="#1b2733"/>`,
  belt: `<path d="M-14,-22 L14,22" stroke="#f0c14b" stroke-width="7"/><path d="M-16,14 H16" stroke="#f0c14b" stroke-width="7"/><rect x="-6" y="8" width="12" height="12" rx="2" fill="#6b7480"/>`,
  lock: `<rect x="-14" y="-4" width="28" height="24" rx="4" fill="#1b2733"/><path d="M-8,-4 V-12 Q0,-22 8,-12 V-4" fill="none" stroke="#1b2733" stroke-width="4"/>`,
  key: `<circle cx="-10" cy="0" r="9" fill="none" stroke="#1b2733" stroke-width="4"/><path d="M-1,0 H22 M14,0 V8 M20,0 V6" stroke="#1b2733" stroke-width="4"/>`,
  glass: `<path d="M-14,-22 H14 L10,22 H-10 Z" fill="#f2c200" stroke="#1b2733" stroke-width="2"/><path d="M-14,-22 H14 L13,-12 H-13 Z" fill="#fff"/>`,
  pill: `<rect x="-20" y="-9" width="40" height="18" rx="9" fill="#fff" stroke="#1b2733" stroke-width="2"/><rect x="0" y="-9" width="20" height="18" rx="0" fill="#d1242f" opacity=".8"/>`,
  phone: `<rect x="-13" y="-24" width="26" height="48" rx="5" fill="#1b2733"/><rect x="-10" y="-18" width="20" height="32" fill="#9ec5ff"/>`,
  no: `<circle r="30" fill="none" stroke="#d1242f" stroke-width="6"/><line x1="-21" y1="-21" x2="21" y2="21" stroke="#d1242f" stroke-width="6"/>`,
  eyes: `<path d="M-22,-2 q8,8 16,0 M6,-2 q8,8 16,0" fill="none" stroke="#1b2733" stroke-width="4" stroke-linecap="round"/><text x="14" y="-12" font-size="13" font-weight="800" fill="#1b2733" font-family="sans-serif">z</text>`,
  park: `<rect x="-20" y="-20" width="40" height="40" rx="6" fill="#1f6feb"/><text y="12" font-size="30" font-weight="800" fill="#fff" text-anchor="middle" font-family="sans-serif">P</text>`
};
SCN.d_ready = full => ICONS([[60, 80, G.seat, "1. asiento"], [150, 80, G.mirror, "2. espejos"], [240, 80, G.lock, "3. seguros"], [100, 200, G.belt, "4. cinturones"], [200, 200, G.key, "5. el motor"]], full, "todo antes de encender");
SCN.d_dui = full => ICONS([[90, 120, G.glass, "alcohol"], [210, 120, G.pill, "medicamentos"]], full, "si te afecta, no manejas");
SCN.d_phone = full => ICONS([[150, 130, G.phone + G.no, "nada de mensajes al manejar"]], full, "lo lees estacionado");
SCN.d_sleep = full => ICONS([[90, 130, G.eyes, "sueño"], [210, 130, G.park, "detente y descansa"]], full, "cada 100 millas o 2 horas");
const ALT2 = {
  d_ready: { q: "Cinco controles del carro en círculos: asiento, espejos, seguros, cinturones y la llave.", full: "Orden antes de manejar: 1 asiento, 2 espejos, 3 seguros de las puertas, 4 cinturones, 5 encender el motor." },
  d_dui: { q: "Un vaso de alcohol y una pastilla de medicamento.", full: "Alcohol y medicamentos que dan sueño: si afectan tu manejo, no manejas." },
  d_phone: { q: "Un teléfono celular.", full: "Teléfono tachado: no se escriben ni se leen mensajes mientras manejas." },
  d_sleep: { q: "Ojos cerrados de sueño y una señal de estacionamiento.", full: "Si te da sueño, te detienes en un lugar seguro y descansas." }
};

/* ---------- Descripción automática de las demás escenas ---------- */
const ROADS = { cross: "cruce de dos calles", round: "rotonda", hwy: "autopista con orilla", road3: "avenida con carril central pintado", drive: "salida de un garaje a la calle, con acera", curb: "calle con bordillo y acera", lines: "calle de dos sentidos", plain: "" };
const SIGNNAME = { stop: "señal de PARE", yield: "señal de CEDA EL PASO", dne: "señal de NO ENTRE", school: "señal de escuela", ped: "señal de peatones", bike: "señal de ciclistas", crossbuck: "cruz de cruce de tren", rradvance: "señal de tren adelante", oneway: "señal de un solo sentido", wrongway: "señal de sentido contrario" };
const DIRW = h => ({ 0: "hacia arriba", 90: "hacia la derecha", 180: "hacia abajo", 270: "hacia la izquierda" })[((Math.round(h / 90) * 90) % 360 + 360) % 360];
const POSW = (x, y) => [y < 110 ? "arriba" : y > 190 ? "abajo" : "", x < 110 ? "a la izquierda" : x > 190 ? "a la derecha" : ""].filter(Boolean).join(" y ") || "en el centro";
const KIND = { you: "tu carro", other: "otro carro", amb: "una ambulancia", pol: "un carro de policía", bus: "un autobús escolar", truck: "un camión" };
function describeScene(sc, full) {
  if (!sc || !sc.items) return "Ilustración de la situación";
  const parts = [], base = ROADS[sc.t];
  if (base) parts.push("Vista desde arriba: " + base + (sc.t === "lines" && sc.c === "yy" ? ", con doble línea amarilla continua" : ""));
  for (const [k, a, b, c, d, e] of sc.items) {
    if (k === "car") parts.push(`${KIND[d] || "un vehículo"} ${POSW(a, b)}, mirando ${DIRW(c)}`);
    else if (k === "stop") parts.push("señal de PARE " + POSW(a, b));
    else if (k === "light") parts.push(`semáforo ${POSW(a, b)}${c === "r" ? " en rojo" : c === "g" ? " en verde" : ""}`);
    else if (k === "ped") parts.push("un peatón " + POSW(a, b));
    else if (k === "bike") parts.push("un ciclista " + POSW(a, b));
    else if (k === "img") parts.push((SIGNNAME[c] || "una señal de tránsito") + " " + POSW(a, b));
    else if (k === "sign") parts.push("una señal de tránsito");
    else if (k === "biglight") parts.push(`semáforo grande con la luz ${a === "r" ? "roja" : a === "y" ? "amarilla" : "verde"} encendida${b ? ", que parpadea" : ", fija"}`);
    else if (k === "cap" && c) parts.push(`texto: «${c}»`);
    else if (k === "txt" && full) parts.push(`texto: «${c}»`);
    else if (k === "arrow" && full) parts.push(b === "you" ? "una flecha muestra tu recorrido" : "una flecha muestra el recorrido del otro");
  }
  return parts.join(". ") + ".";
}

/* ---------- Aplicar a las lecciones ---------- */
const ALT = {
  z_right: { q: "Calle de dos sentidos vista desde arriba. Tu carro azul mira hacia arriba, hacia donde avanza; un carro rojo baja por la otra mitad.", full: "Tu carro va por la mitad derecha de la calle, hacia arriba. El carro rojo viene de frente por la otra mitad. La línea amarilla del centro te queda a la izquierda." },
  z_belt: { q: "Persona sentada en el asiento del conductor con el cinturón puesto.", full: "Cómo va el cinturón: la parte de arriba cruza el pecho y pasa por el hombro, lejos del cuello; la parte de abajo va sobre las caderas, no sobre el estómago." },
  z_child: { q: "Tres asientos para niños: uno de bebé, una silla con arnés y un asiento elevado.", full: "Tres sistemas para niños: silla de bebé mirando hacia atrás, silla con arnés mirando hacia adelante y asiento elevado (booster) con el cinturón del carro. Los niños de 5 años o menos van siempre en un sistema aprobado." },
  z_blind: { q: "Autopista de dos carriles en el mismo sentido. Tu carro va por el carril derecho; las zonas azules muestran lo que ves en los espejos.", full: "Además de lo que ves en los espejos (azul), hay dos zonas rayadas junto a tu carro, atrás a cada lado: los puntos ciegos. Un carro rojo está en el punto ciego de la izquierda. Para verlo, giras la cabeza y miras sobre el hombro." },
  v_nozone: { q: "Autopista con un camión grande y tu carro al lado.", full: "Zonas rayadas alrededor del camión donde el conductor no te ve: delante, detrás y a los dos lados, más grandes a la derecha. Tu carro está en una de ellas." },
  s_flash: { q: "Cuatro semáforos: luz roja que parpadea, luz amarilla que parpadea, flecha amarilla que parpadea y flecha roja fija.", full: "Luz roja que parpadea: alto completo y sigue cuando sea seguro. Amarilla que parpadea: sigue con cuidado. Flecha amarilla que parpadea: puedes girar cediendo el paso. Flecha roja fija: espera, no gires." },
  d_lanes: { q: "Avenida con carril central de giro compartido, marcado con líneas amarillas continuas por fuera y punteadas por dentro. Hay una calle que sale hacia arriba.", full: "Tu carro entra al carril central y desde ahí gira a la izquierda hacia la calle que sale hacia arriba." },
  d_hill: { q: "Tres carros estacionados: en bajada con bordillo, en subida con bordillo y en bajada sin bordillo.", full: "En bajada con bordillo, las llantas de adelante giradas hacia el bordillo. En subida con bordillo, giradas hacia la calle. Sin bordillo, giradas hacia la orilla, a la derecha." },
  d_3pt: { q: "Calle angosta de dos sentidos. Tu carro está junto a la acera de abajo, mirando a la derecha.", full: "Vuelta en tres movimientos: 1, adelante girando a la izquierda hasta la otra acera; 2, en reversa girando a la derecha; 3, adelante hacia la izquierda, ya en sentido contrario." },
  e_rain: { q: "Autopista con lluvia y tu carro en el carril derecho.", full: "Con lluvia, tu carro lleva las luces encendidas y sigue en su carril, más despacio." },
  e_fog: { q: "Autopista con niebla espesa y tu carro en el carril izquierdo.", full: "Con niebla, tu carro usa las luces bajas, que alumbran cerca del suelo." },
  e_night: { q: "Autopista de noche: tu carro va a la derecha y otro carro viene de frente con las luces encendidas.", full: "De noche, al acercarse un carro de frente, tu carro cambia a luces bajas a 500 pies." },
  e_animal: { q: "Un venado cruza delante de tu carro y viene un carro de frente.", full: "Tu carro frena y sigue derecho en su carril, sin girar hacia el otro carril." },
  e_skid: { q: "Autopista con charcos; tu carro está un poco girado sobre el agua.", full: "Sobre el agua, una flecha muestra hacia dónde quieres ir: sueltas el acelerador y diriges hacia allá." },
  e_blowout: { q: "Tu carro en la autopista con una llanta estallada.", full: "Con una llanta estallada, el carro sigue derecho en su carril: volante firme, sin frenar al principio." },
  e_pedal: { q: "Tu carro en la autopista y la palanca de cambios con P, R, N y D.", full: "Acelerador trabado: la N (neutro) de la palanca está resaltada." },
  e_break: { q: "Tu carro detenido en la orilla de la autopista.", full: "Tu carro está con las cuatro llantas fuera de los carriles, con luces de emergencia y triángulos de aviso detrás." },
  e_water: { q: "Un carro azul cae al agua y todavía flota.", full: "El carro flota y la ventana del conductor está abierta: suelta el cinturón, baja la ventana y sal." },
  e_crash: { q: "Estacionamiento: tu carro rozó un carro estacionado sin nadie adentro.", full: "Tu carro rozó un carro vacío; en el parabrisas del otro carro hay una nota con tus datos." }
};
Object.assign(ALT, ALT2);
Object.keys(SCN).forEach(id => { if (!LESSON[id]) return; const f = SCN[id], a = ALT[id] || {}; LESSON[id].scene = { svg: f, alt: a.q }; LESSON[id].sceneFull = { svg: f, alt: a.full }; });
// Las lecciones sin escena propia: descripción hecha a partir de lo que muestra cada dibujo.
CONCEPTS.forEach(c => { const x = LESSON[c.id]; if (!x) return; ALT[c.id] = ALT[c.id] || {};
  if (!ALT[c.id].q && x.scene) ALT[c.id].q = x.scene.alt || describeScene(x.scene, false);
  if (!ALT[c.id].full) ALT[c.id].full = (x.sceneFull || x.scene || {}).alt || describeScene(x.sceneFull || x.scene, true); });
