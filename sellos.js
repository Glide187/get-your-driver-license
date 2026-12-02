// Sellos de las 7 etapas, estilo sello de tinta (r2, 2026-12-02): circulares, con borde festoneado, anillos, puntos,
// una ilustración de línea en el centro y una textura de tinta sutil. SVG transparente (sin rectángulo de papel).
// El color de cada etapa sale de variables CSS (--st-<etapa>) que cambian en modo oscuro y al imprimir.
// El estado no depende solo del color: un sello pendiente es gris, con el anillo punteado y la palabra «Pendiente»; uno ganado antes con lecciones nuevas dice «Faltan n».

const STAMP_ICON = {
  // Lo básico: volante
  m0: `<circle r="17" /><circle r="4.5" /><path d="M-17,0 H-4.5 M4.5,0 H17 M0,4.5 V17" />`,
  // Señales y luces: semáforo
  ms: `<rect x="-8" y="-19" width="16" height="38" rx="5" /><circle cy="-10" r="3.6" /><circle r="3.6" /><circle cy="10" r="3.6" />`,
  // Derecho de paso: cruce con flechas
  m1: `<path d="M-6,-20 V20 M6,-20 V20 M-20,-6 H20 M-20,6 H20" /><path d="M0,16 V-12 M-4,-8 L0,-13 L4,-8" />`,
  // Manejo seguro: escudo con un carro de frente
  md: `<path d="M0,-20 L16,-13 V0 Q16,14 0,21 Q-16,14 -16,0 V-13 Z" /><path d="M-8,6 V0 L-5,-6 H5 L8,0 V6 Z M-8,6 V9 M8,6 V9" />`,
  // Compartir la vía: bicicleta
  mv: `<circle cx="-11" cy="6" r="7.5" /><circle cx="11" cy="6" r="7.5" /><path d="M-11,6 L-3,-8 H7 L11,6 M-3,-8 L2,6 H-11 M7,-8 L5,-13 H1" />`,
  // Clima y emergencias: nube con lluvia
  me: `<path d="M-14,4 Q-20,4 -20,-3 Q-20,-10 -12,-10 Q-10,-19 0,-19 Q10,-19 12,-10 Q20,-10 20,-2 Q20,4 14,4 Z" /><path d="M-10,10 l-3,8 M0,10 l-3,8 M10,10 l-3,8" />`,
  // El examen y la licencia: tarjeta de licencia
  mx: `<rect x="-20" y="-13" width="40" height="27" rx="4" /><circle cx="-9" cy="-1" r="5" /><path d="M-15,9 Q-9,2 -3,9 M3,-5 H15 M3,1 H15 M3,7 H11" />`
};
let stampSeq = 0;
function stampSVG(m, cls = "") {
  const done = modDone(m), hist = !done && S.stamps[m.id], big = /\bbig\b/.test(cls), id = "st" + (++stampSeq);
  const left = m.ids.filter(x => !st(x).done).length, name = nombreEtapa(m), sn = m.stamp.name;
  const N = 28, R = 46, bump = 2.6;
  let edge = ""; for (let i = 0; i <= N; i++) { const a = i / N * Math.PI * 2 - Math.PI / 2, x = (R * Math.cos(a)).toFixed(2), y = (R * Math.sin(a)).toFixed(2); edge += i ? ` A${bump},${bump} 0 0 1 ${x},${y}` : `M${x},${y}`; }
  const dots = [...Array(24)].map((_, i) => { const a = i / 24 * Math.PI * 2; return `<circle cx="${(37.5 * Math.cos(a)).toFixed(2)}" cy="${(37.5 * Math.sin(a)).toFixed(2)}" r="0.9" />`; }).join("");
  const state = done ? "on" : hist ? "hist" : "off";
  const label = done ? `Sello ${name}: etapa completada` : hist ? `Sello ${name}: ganado antes; faltan ${left} lecciones nuevas` : `Sello ${name}: pendiente`;
  const ink = `<filter id="${id}f" x="-10%" y="-10%" width="120%" height="120%"><feTurbulence type="fractalNoise" baseFrequency="1.1" numOctaves="2" seed="${m.id.charCodeAt(1)}" result="n"/><feColorMatrix in="n" type="matrix" values="0 0 0 0 0  0 0 0 0 0  0 0 0 0 0  0 0 0 -1.6 1.75" result="m"/><feComposite in="SourceGraphic" in2="m" operator="in"/></filter>`;
  // Texto que nunca se sale: si la estimación pasa del ancho disponible, se ajusta con textLength.
  const fit = (y, t, fs, max, w = 800) => { const est = t.length * fs * .66; return `<text y="${y}" font-size="${fs}" font-weight="${w}" text-anchor="middle" fill="currentColor" stroke="none" font-family="sans-serif"${est > max ? ` textLength="${max}" lengthAdjust="spacingAndGlyphs"` : ""}>${esc(t)}</text>`; };
  // El nombre del sello va en una o dos líneas equilibradas, dentro del anillo interior.
  const words = sn.toUpperCase().split(" "); let l1 = sn.toUpperCase(), l2 = "";
  if (words.length > 1) { let best = 1e9; for (let k = 1; k < words.length; k++) { const a = words.slice(0, k).join(" "), b = words.slice(k).join(" "), d = Math.max(a.length, b.length); if (d < best) { best = d; l1 = a; l2 = b; } } }
  const arc = (id2, r, top) => `<path id="${id2}" d="M${-r},0 A${r},${r} 0 0 ${top ? 1 : 0} ${r},0" fill="none" stroke="none"/>`;
  const arcText = (id2, t, len) => `<text font-size="5.6" font-weight="800" fill="currentColor" stroke="none" font-family="sans-serif"><textPath href="#${id2}" startOffset="50%" text-anchor="middle" textLength="${len}" lengthAdjust="spacingAndGlyphs">${t}</textPath></text>`;
  const inner = big
    ? `${arc(id + "t", 32, true)}${arc(id + "b", 36.2, false)}${arcText(id + "t", "GET YOUR DRIVER LICENSE", 88)}${arcText(id + "b", done ? "ETAPA COMPLETADA" : hist ? "FALTAN LECCIONES" : "PENDIENTE", done ? 68 : hist ? 68 : 40)}
    <circle r="27.5" stroke-width="1.2"/><g transform="translate(0 -9) scale(.52)" stroke-width="3.2" stroke-linecap="round" stroke-linejoin="round">${STAMP_ICON[m.id] || ""}</g>
    ${l2 ? fit(9.5, l1, 5.6, 46) + fit(16.5, l2, 5.6, 38) : fit(13, l1, 5.6, 44)}`
    : `<g fill="currentColor" stroke="none">${dots}</g><circle r="34" stroke-width="0.8"/><g transform="translate(0 -13) scale(.5)" stroke-width="3.4" stroke-linecap="round" stroke-linejoin="round">${STAMP_ICON[m.id] || ""}</g>
    ${l2 ? fit(7, l1, 7.6, 56) + fit(15, l2, 7.6, 54) : fit(11, l1, 7.6, 56)}${state === "on" ? "" : fit(25, hist ? "FALTAN " + left : "PENDIENTE", 6, 40, 700)}`;
  const svg = `<svg viewBox="-50 -50 100 100" role="img" aria-label="${esc(label)}"><defs>${ink}</defs><g filter="${done ? `url(#${id}f)` : ""}" fill="none" stroke="currentColor">
    <path d="${edge} Z" stroke-width="${state === "on" ? 2.4 : state === "hist" ? 1.6 : 1.2}"/>
    <circle r="40.5" stroke-width="1.2" ${state === "on" ? "" : 'stroke-dasharray="2.2 2"'}/>
    ${inner}
  </g></svg>`;
  return `<div class="seal ${state} st-${m.id} ${cls}" style="--rot:${(m.id.charCodeAt(1) % 9) - 4}deg">${svg}</div>`;
}
