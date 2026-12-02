// Simulacros de examen (agregados en r2, 2026-12-02). NO son el examen oficial: usan preguntas propias de esta aplicación.
// Formato tomado de lo que publica el condado de Hillsborough para el examen de conocimientos de Florida:
// 50 preguntas, 60 minutos, se aprueba con 40 correctas. La proporción por temas es propia de la aplicación, no oficial.
// Reglas propias de la aplicación (se explican antes de empezar): se puede volver a preguntas anteriores y cambiar
// la respuesta hasta entregar; no hay ayuda ni traducción; no se muestra si una respuesta es correcta hasta el final.
// El reloj usa la hora del dispositivo: la fecha límite se guarda al empezar, así que recargar o salir de la app no la
// reinicia; si alguien cambia la hora del dispositivo, el reloj cambia con ella (limitación de un reloj local).

const SIM_N = 50, SIM_MIN = 60, SIM_PASS = 40;
// Cuántas preguntas de cada grupo lleva cada intento (propio de la app). Señales incluye reconocimiento sin nombre.
const SIM_MIX = { normas: 20, senales: 15, manejo: 15 }, SIM_SIGNS = 7;
const SIM_CAT = { normas: "Normas y derecho de paso", senales: "Señales, líneas y semáforos", manejo: "Manejo seguro y emergencias" };
const SIGN_IDS = ["z_yellow", "z_broken", "z_light", "z_colors", "z_stop"];
// Reconocimiento de señales oficiales (FHWA, dominio público) sin el nombre escrito al lado.
const SIGNQ = [
  ["stop", "Stop: come to a complete stop", "PARE: alto completo"], ["yield", "Yield: slow down and give the right-of-way", "CEDA EL PASO: baja la velocidad y deja pasar"],
  ["dne", "Do not enter", "No entre"], ["noleftturn", "No left turn", "Prohibido girar a la izquierda"], ["norightturn", "No right turn", "Prohibido girar a la derecha"],
  ["nouturn", "No U-turn", "Prohibido el giro en U"], ["keepright", "Keep right of the median or obstruction", "Mantente a la derecha del separador u obstáculo"],
  ["curve", "Curve ahead", "Curva adelante"], ["turn", "Sharp turn ahead", "Giro cerrado adelante"], ["winding", "Winding road ahead", "Varias curvas adelante"],
  ["merge", "Merging traffic ahead", "Adelante se une tráfico de otro carril"], ["laneends", "Lane ends ahead; merge", "Se acaba un carril: incorpórate"],
  ["twoway", "Two-way traffic ahead", "Adelante, tráfico en dos sentidos"], ["signalahead", "Traffic signal ahead", "Semáforo adelante"],
  ["stopahead", "Stop sign ahead", "Señal de PARE adelante"], ["crossroad", "Crossroad ahead", "Adelante cruza otra vía"],
  ["slippery", "Slippery when wet", "Resbaloso con lluvia"], ["deer", "Deer crossing", "Cruce de venados"], ["ped", "Pedestrian crossing", "Cruce de peatones"],
  ["bike", "Bicycle crossing", "Cruce de ciclistas"], ["school", "School zone or school crossing", "Zona escolar o cruce escolar"],
  ["rradvance", "Railroad crossing ahead", "Cruce de tren adelante"], ["crossbuck", "Railroad crossing: yield to trains", "Cruce de tren: cede el paso al tren"],
  ["dip", "Dip in the road", "Hondonada en la vía"], ["truck", "Truck crossing", "Cruce de camiones"], ["flagger", "Flagger ahead", "Banderero adelante"]
];
const simCat = c => { const m = modOf(c.id); if (!m) return null; if (m.id === "mx" || c.id.startsWith("f_")) return null; if (m.id === "ms" || SIGN_IDS.includes(c.id)) return "senales"; if (m.id === "md" || m.id === "me") return "manejo"; return "normas"; };
// Banco: cada pregunta tiene un id estable «concepto#variante»; las de señales, «sign:<archivo>».
function simBank() {
  const b = [];
  CONCEPTS.forEach(c => { const cat = simCat(c); if (cat) c.q.forEach((q, k) => b.push({ id: c.id + "#" + k, cid: c.id, cat })); });
  SIGNQ.forEach(([img]) => b.push({ id: "sign:" + img, cid: "sign:" + img, cat: "senales", sign: true }));
  return b;
}
function simQ(id) {
  if (id.startsWith("sign:")) {
    const img = id.slice(5), i = SIGNQ.findIndex(s => s[0] === img), right = SIGNQ[i];
    // Tres distractores fijos por señal (los siguientes de la tabla), para que la pregunta sea siempre la misma.
    const ds = [1, 9, 17].map(d => SIGNQ[(i + d) % SIGNQ.length]);
    return { en: "What does this sign mean?", es: "¿Qué significa esta señal?", img, o: [right, ...ds].map(s => ({ en: s[1], es: s[2] })), a: 0 };
  }
  const [cid, k] = id.split("#"); return byId(cid).q[+k];
}
const simSeen = () => S.simSeen || (S.simSeen = {});
// Elige 50 preguntas: sin repetir concepto en un intento y prefiriendo lo que salió menos veces en intentos anteriores.
function simPick() {
  const bank = simBank(), seen = simSeen(), used = new Set(), out = [];
  const score = q => (seen[q.id] || 0) * 10 + (seen["c:" + q.cid] || 0) + Math.random();
  const take = (list, n) => { list.sort((a, b) => score(a) - score(b)); for (const q of list) { if (out.length >= SIM_N || !n) break; if (used.has(q.cid)) continue; used.add(q.cid); out.push(q.id); n--; } };
  take(bank.filter(q => q.sign), SIM_SIGNS);
  take(bank.filter(q => q.cat === "senales" && !q.sign), SIM_MIX.senales - SIM_SIGNS);
  take(bank.filter(q => q.cat === "normas"), SIM_MIX.normas);
  take(bank.filter(q => q.cat === "manejo"), SIM_MIX.manejo);
  return shuffle(out);
}
function simStart() {
  const qs = simPick(), now = Date.now();
  S.simActive = { id: "s" + now, t: now, deadline: now + SIM_MIN * 60e3, qs, ord: qs.map(id => { const q = simQ(id); return q.o === TF ? [0, 1] : shuffle(q.o.map((_, k) => k)); }), ans: {}, i: 0 };
  save(); simShow();
}
const simLeft = () => Math.max(0, S.simActive.deadline - Date.now());
const mmss = ms => { const s = Math.ceil(ms / 1000); return Math.floor(s / 60) + ":" + String(s % 60).padStart(2, "0"); };
let simTimer = 0;
function simShow() {
  const A = S.simActive; if (!A) return simHome();
  if (simLeft() <= 0) return simEnd("tiempo");
  nav.hidden = true; clearInterval(simTimer);
  const id = A.qs[A.i], q = simQ(id), ord = A.ord[A.i], answered = Object.keys(A.ans).length;
  view.innerHTML = `<div class="fade simq">
  <div class="row"><span class="sm mut">Pregunta ${A.i + 1} de ${A.qs.length} · respondidas ${answered}</span><span class="timer" id="tm" role="timer" aria-label="Tiempo restante">${mmss(simLeft())}</span></div>
  <div class="bar"><i style="width:${answered / A.qs.length * 100}%"></i></div>
  ${q.img ? `<div class="signq"><img src="img/${q.img}.svg" alt="Señal de tránsito para identificar" width="150"></div>` : ""}
  <p class="q">${esc(q.en)}</p>
  <div id="opts">${ord.map(k => `<button class="opt ${A.ans[id] === k ? "pick" : ""}" data-k="${k}" aria-pressed="${A.ans[id] === k}">${esc(q.o[k].en)}</button>`).join("")}</div>
  <div class="row" style="margin-top:12px"><button class="btn sec" data-prev ${A.i ? "" : "disabled"}>‹ Anterior</button><button class="btn sec" data-nextq>${A.i < A.qs.length - 1 ? "Siguiente ›" : "Revisar y entregar"}</button></div>
  <details class="card" style="margin-top:14px"><summary>Opciones del simulacro</summary>
    <p class="sm">Puedes dejarlo y seguir después: el reloj sigue corriendo.</p>
    <button class="chip" data-conv>Pasar a práctica con ayuda (no cuenta como aprobado)</button>
    <button class="chip" data-quitsim style="margin-top:8px">Abandonar este simulacro</button></details></div>`;
  simTimer = setInterval(() => { const t = $("#tm"); if (!S.simActive || !t || !document.body.contains(t)) return clearInterval(simTimer); if (simLeft() <= 0) { clearInterval(simTimer); simEnd("tiempo"); } else t.textContent = mmss(simLeft()); }, 1000);
  window.scrollTo(0, 0);
  view.onclick = e => {
    const b = e.target.closest(".opt"); if (b) { A.ans[id] = +b.dataset.k; save(); view.querySelectorAll(".opt").forEach(o => { const on = o === b; o.classList.toggle("pick", on); o.setAttribute("aria-pressed", on); }); return; }
    if (e.target.closest("[data-prev]")) { A.i--; save(); return simShow(); }
    if (e.target.closest("[data-nextq]")) { if (A.i < A.qs.length - 1) { A.i++; save(); return simShow(); } return simReview(); }
    if (e.target.closest("[data-conv]")) return simConvert();
    const qb = e.target.closest("[data-quitsim]"); if (qb) { if (!qb.dataset.sure) { qb.dataset.sure = 1; qb.textContent = "Toca otra vez para abandonarlo. Se guarda como abandonado, sin nota."; return; } return simEnd("abandonado"); }
  };
}
function simReview() {
  const A = S.simActive, miss = A.qs.map((id, i) => A.ans[id] === undefined ? i : -1).filter(i => i >= 0);
  view.innerHTML = `<h1>¿Entregas el simulacro?</h1><p>Respondiste ${A.qs.length - miss.length} de ${A.qs.length}. Te quedan ${mmss(simLeft())}.</p>
  ${miss.length ? `<div class="box warn"><b class="h">Sin responder: ${miss.length}</b>Las que no respondas cuentan como incorrectas.<div class="chips" style="margin-top:8px">${miss.slice(0, 20).map(i => `<button class="chip" data-goq="${i}">${i + 1}</button>`).join("")}</div></div>` : ""}
  <button class="btn" data-sub>Entregar y ver mi resultado</button><div style="height:10px"></div><button class="btn sec" data-back>Seguir revisando</button>`;
  view.onclick = e => { const g = e.target.closest("[data-goq]"); if (g) { A.i = +g.dataset.goq; save(); return simShow(); } if (e.target.closest("[data-sub]")) return simEnd("completo"); if (e.target.closest("[data-back]")) simShow(); };
}
function simGrade(A) { return A.qs.map(id => { const q = simQ(id); return { id, ok: A.ans[id] === q.a, ans: A.ans[id] }; }); }
// Cierra el intento y lo guarda en el historial. Solo «completo» y «tiempo» tienen nota; nunca se reemplaza un intento anterior.
function simEnd(status, quiet) {
  const A = S.simActive; if (!A) return simHome(); clearInterval(simTimer);
  const g = simGrade(A), score = g.filter(x => x.ok).length, end = Math.min(Date.now(), A.deadline), graded = status === "completo" || status === "tiempo";
  const h = { id: A.id, t: A.t, end, dur: end - A.t, status, n: A.qs.length, answered: Object.keys(A.ans).length, score: graded ? score : null, pass: graded ? score >= SIM_PASS : false, qs: A.qs, ans: A.ans };
  const seen = simSeen(); A.qs.forEach(id => { seen[id] = (seen[id] || 0) + 1; const cid = id.split("#")[0]; seen["c:" + cid] = (seen["c:" + cid] || 0) + 1; });
  S.simHist.push(h); S.simActive = null; save();
  if (quiet) return h;
  return status === "abandonado" ? simHome("Simulacro abandonado. Quedó en tu historial sin nota.") : simResult(h);
}
// Pasar a práctica con ayuda: queda registrado como «convertido» (nunca como aprobado sin ayuda) y se practica con traducción.
function simConvert() {
  const A = S.simActive, rest = A.qs.filter(id => !id.startsWith("sign:")).map(id => ({ id: id.split("#")[0], v: +id.split("#")[1], retry: false }));
  simEnd("convertido");
  Q = { list: rest.slice(0, SESSION_N), i: 0, res: {}, ok: 0, n: 0, retried: {} }; nav.hidden = true; quizShow();
}
function simResult(h) {
  nav.hidden = false;
  const g = h.qs.map(id => ({ id, q: simQ(id), ans: h.ans[id] })), wrong = g.filter(x => x.ans !== x.q.a);
  const lesson = id => id.startsWith("sign:") ? null : byId(id.split("#")[0]);
  view.innerHTML = `<div class="cele"><span class="em">${h.pass ? "✅" : "📘"}</span><h1>${h.score} de ${h.n}</h1>
  <p><b>${h.pass ? "Alcanzaste la nota para aprobar (40)" : `Te faltaron ${SIM_PASS - h.score} para llegar a 40`}</b>${h.status === "tiempo" ? " · se acabó el tiempo" : ""}</p>
  <p class="sm mut">Tiempo usado: ${mmss(h.dur)} de ${SIM_MIN}:00. Es un simulacro con preguntas propias de esta aplicación: no es el examen oficial ni predice su resultado.</p></div>
  <div class="row" style="gap:10px">${wrong.length ? `<button class="btn" data-err>Practicar mis errores</button>` : ""}<button class="btn sec" data-new>Nuevo simulacro</button></div>
  <h3>Revisión, pregunta por pregunta</h3>
  ${g.map((x, i) => { const ok = x.ans === x.q.a, c = lesson(x.id), tip = c && LESSON[c.id] ? LESSON[c.id].tip : SIGNQ.find(s => "sign:" + s[0] === x.id)[2]; return `<details class="card rev ${ok ? "okr" : "badr"}" ${ok ? "" : "open"}><summary><span>${ok ? "✓" : "✗"} ${i + 1}. ${esc(x.q.es)}</span></summary>
    ${x.q.img ? `<img src="img/${x.q.img}.svg" alt="La señal de esta pregunta" width="90">` : ""}
    <p class="sm mut" style="margin:6px 0">En inglés: ${esc(x.q.en)}</p>
    <p class="sm" style="margin:4px 0"><b>Tu respuesta:</b> ${x.ans === undefined ? "sin responder" : `${esc(x.q.o[x.ans].es)} <span class="mut">(${esc(x.q.o[x.ans].en)})</span>`}</p>
    ${ok ? "" : `<p class="sm" style="margin:4px 0"><b>Correcta:</b> ${esc(x.q.o[x.q.a].es)} <span class="mut">(${esc(x.q.o[x.q.a].en)})</span></p>`}
    <p class="sm" style="margin:4px 0"><b>Por qué:</b> ${esc(tip)}</p>
    ${c ? `<p class="sm" style="margin:4px 0"><b>Vocabulario:</b> ${keyTerms(c).map(t => `${esc(t.en)} = ${esc(t.es)}`).join(" · ") || "—"}</p><button class="chip" data-les="${c.id}">Ver la lección: ${esc(c.t.es)}</button>` : ""}</details>`; }).join("")}`;
  window.scrollTo(0, 0);
  view.onclick = e => {
    if (e.target.closest("[data-err]")) { const l = wrong.filter(x => !x.id.startsWith("sign:")).map(x => ({ id: x.id.split("#")[0], v: +x.id.split("#")[1], retry: false })); if (!l.length) return go("lesson", MODULES.find(m => m.id === "ms").ids[0]); Q = { list: l, i: 0, res: {}, ok: 0, n: 0, retried: {} }; nav.hidden = true; return quizShow(); }
    if (e.target.closest("[data-new]")) return simIntro();
    const ls = e.target.closest("[data-les]"); if (ls) go("lesson", ls.dataset.les);
  };
}
const SIM_ST = { completo: "Completo", tiempo: "Se acabó el tiempo", abandonado: "Abandonado", convertido: "Pasado a práctica con ayuda" };
function simHome(msg) {
  nav.hidden = false; clearInterval(simTimer);
  const H = S.simHist.slice().reverse(), A = S.simActive, graded = S.simHist.filter(h => h.score !== null);
  view.innerHTML = `<h1>Simulacros de examen</h1>${msg ? `<div class="box ok">${esc(msg)}</div>` : ""}
  <div class="card"><p style="margin:0"><b>50 preguntas · 60 minutos · se aprueba con 40.</b></p><p class="sm mut" style="margin:6px 0 0">No es oficial: usa preguntas propias de esta aplicación sobre normas, señales y manejo seguro. No es necesario para tu certificado.</p></div>
  ${A ? `<div class="box warn"><b class="h">Tienes un simulacro en curso</b>Te quedan ${mmss(simLeft())}. El reloj siguió corriendo mientras no estabas.<div style="height:8px"></div><button class="btn" data-cont>Seguir con el simulacro</button></div>` : `<button class="btn" data-intro>Empezar un simulacro nuevo</button>`}
  <h3>Historial</h3>
  ${H.length ? H.map(h => `<div class="item" style="cursor:default"><span class="tt">${new Date(h.t).toLocaleDateString("es", { day: "numeric", month: "long" })}, ${new Date(h.t).toLocaleTimeString("es", { hour: "numeric", minute: "2-digit" })}<small>${SIM_ST[h.status]}${h.score !== null ? ` · ${h.score} de ${h.n}${h.pass ? " · alcanzó 40" : ""}` : ` · ${h.answered} respondidas, sin nota`}</small></span></div>`).join("") : `<p class="mut">Todavía no has hecho simulacros.</p>`}
  ${graded.length > 1 ? `<p class="sm mut">Cada intento cuenta por separado: no se toma solo el mejor. Promedio de los ${graded.length} intentos con nota: ${Math.round(graded.reduce((a, h) => a + h.score, 0) / graded.length)} de 50.</p>` : ""}`;
  view.onclick = e => { if (e.target.closest("[data-cont]")) return simShow(); if (e.target.closest("[data-intro]")) simIntro(); };
  window.scrollTo(0, 0);
}
function simIntro() {
  const pend = CONCEPTS.filter(c => simCat(c) && !st(c.id).done).length;
  view.innerHTML = `<h1>Antes de empezar</h1>
  <div class="card"><ul class="rule">
    <li>Son ${SIM_N} preguntas en inglés y tienes ${SIM_MIN} minutos. Se aprueba con ${SIM_PASS} correctas.</li>
    <li>No hay traducción, glosario, audio ni pistas, como en el examen oficial, que según el FLHSMV es solo en inglés desde el 6 de febrero de 2026.</li>
    <li>No verás si aciertas hasta el final. Al terminar, revisas cada pregunta en español con su explicación.</li>
    <li>Regla de esta aplicación: puedes volver a preguntas anteriores y cambiar tu respuesta hasta entregar.</li>
    <li>Si sales o recargas la página, tus respuestas se guardan y el reloj sigue corriendo.</li>
    <li>Puedes abandonarlo o pasarlo a práctica con ayuda. Eso queda en tu historial y nunca cuenta como aprobado.</li>
  </ul></div>
  ${pend ? `<div class="box warn"><b class="h">Pueden salir temas que todavía no estudias</b>Te faltan ${pend} lecciones de los temas del simulacro. Puedes hacerlo igual: así sabes qué te falta.</div>` : ""}
  <p class="sm mut">Es un simulacro propio, no el examen oficial: la cantidad de preguntas por tema la decidió esta aplicación.</p>
  <button class="btn" data-go1>Empezar ahora</button><div style="height:10px"></div><button class="btn sec" data-back>Volver</button>`;
  view.onclick = e => { if (e.target.closest("[data-go1]")) return simStart(); if (e.target.closest("[data-back]")) simHome(); };
  window.scrollTo(0, 0);
}
// Al abrir la app con un simulacro vencido, se cierra con la nota de lo que alcanzó a responder.
function simCheckExpired() { return S.simActive && simLeft() <= 0 ? simEnd("tiempo", true) : null; }
