// Escuchar instrucciones del examen práctico (agregado en r2, 2026-12-02).
// Son EJEMPLOS escritos por esta aplicación de frases que un examinador podría usar; no son el guion oficial del FLHSMV.
// Según el FLHSMV, desde el 6 de febrero de 2026 los exámenes son solo en inglés, sin intérpretes ni traducción.
// El audio usa la voz en inglés del dispositivo (normal y lenta). Si no hay voz, se puede leer el texto.

const LISTEN = [
  ["Please turn left at the next intersection.", "Gira a la izquierda en la próxima intersección.", ["Gira a la derecha en la próxima intersección.", "Detente en la próxima intersección."]],
  ["Turn right at the stop sign.", "Gira a la derecha en la señal de PARE.", ["Sigue derecho en la señal de PARE.", "Gira a la izquierda en el semáforo."]],
  ["Pull over to the right and stop.", "Oríllate a la derecha y detente.", ["Cámbiate al carril izquierdo.", "Sigue hasta la próxima calle."]],
  ["Back up slowly for about fifty feet.", "Da reversa despacio unos cincuenta pies.", ["Avanza despacio unos cincuenta pies.", "Da la vuelta en tres movimientos."]],
  ["Make a three-point turn.", "Da la vuelta en tres movimientos.", ["Gira tres veces a la derecha.", "Estaciónate en tres intentos."]],
  ["Change to the left lane when it is safe.", "Cámbiate al carril izquierdo cuando sea seguro.", ["Gira a la izquierda ahora.", "Quédate en el carril derecho."]],
  ["Stay in this lane.", "Quédate en este carril.", ["Cámbiate de carril.", "Estaciónate en este lugar."]],
  ["Go straight through the intersection.", "Sigue derecho por la intersección.", ["Gira en la intersección.", "Detente antes de la intersección."]],
  ["Show me your hand signal for a left turn.", "Muéstrame la señal de mano para girar a la izquierda.", ["Pon la direccional izquierda.", "Toca la bocina dos veces."]],
  ["Turn on your headlights, please.", "Enciende las luces delanteras, por favor.", ["Enciende las luces de emergencia.", "Apaga el motor, por favor."]],
  ["Park on the right, next to the curb.", "Estaciónate a la derecha, junto al bordillo.", ["Estaciónate a la izquierda, lejos del bordillo.", "Detente en medio de la calle."]],
  ["When you are ready, pull out into traffic.", "Cuando estés listo, sal hacia el tráfico.", ["Espera a que yo te diga que pares.", "Quédate estacionado."]]
];
// Frases para pedir que repitan, decirlas con calma está bien.
const ASK = [
  ["Could you repeat that, please?", "¿Podría repetirlo, por favor?"],
  ["Could you say that more slowly, please?", "¿Podría decirlo más despacio, por favor?"],
  ["Left or right?", "¿A la izquierda o a la derecha?"],
  ["Do you mean the next street?", "¿Se refiere a la próxima calle?"]
];
let LS = null;
function listenHome() {
  nav.hidden = false;
  view.innerHTML = `<h1>Escuchar instrucciones</h1>
  <div class="card"><p style="margin:0">En el examen práctico, el examinador te da instrucciones en inglés mientras manejas. Aquí practicas a entenderlas de oído.</p>
  <p class="sm mut" style="margin:8px 0 0">Son ejemplos escritos por esta aplicación, no el guion oficial. El examen es solo en inglés: no cuentes con que te traduzcan. Sí puedes pedir que te repitan una instrucción.</p></div>
  ${hasVoice() ? "" : `<div class="box warn"><b class="h">Este dispositivo no tiene audio en inglés</b>Puedes practicar leyendo las frases. Prueba en otro navegador si quieres escucharlas.</div>`}
  <button class="btn" data-start>Empezar (${LISTEN.length} frases)</button>
  <h3>Cómo pedir que te repitan</h3>
  ${ASK.map(([en, es]) => `<div class="card" style="margin:8px 0;padding:12px 14px"><div class="row"><div><b>${esc(en)}</b><br><span class="sm mut">${esc(es)}</span></div>${sayBtns(en)}</div></div>`).join("")}`;
  view.onclick = e => { if (e.target.closest("[data-start]")) { LS = { list: shuffle(LISTEN.map((_, i) => i)), i: 0, ok: 0 }; listenShow(); } };
  window.scrollTo(0, 0);
}
function listenShow() {
  if (LS.i >= LS.list.length) return listenDone();
  const [en, es, wrong] = LISTEN[LS.list[LS.i]], opts = shuffle([es, ...wrong]);
  nav.hidden = true;
  view.innerHTML = `<div class="fade"><div class="row"><span class="sm mut">Frase ${LS.i + 1} de ${LS.list.length}</span><button class="chip" data-quit>Salir</button></div>
  <div class="bar"><i style="width:${LS.i / LS.list.length * 100}%"></i></div>
  <h2>Escucha la instrucción</h2><div class="row" style="justify-content:flex-start;gap:10px"><button class="btn" style="width:auto" data-say="${esc(en)}">🔊 Escuchar</button><button class="btn sec" style="width:auto" data-say="${esc(en)}" data-slow="1">🐢 Más despacio</button></div>
  <p class="sm mut">Puedes escucharla las veces que quieras. ¿Qué te pidieron?</p>
  <div id="opts">${opts.map(o => `<button class="opt" data-o="${esc(o)}">${esc(o)}</button>`).join("")}</div>
  <details class="tr"><summary>Leer la frase en inglés</summary><p><b>${esc(en)}</b></p></details><div id="fb"></div></div>`;
  window.scrollTo(0, 0);
  view.onclick = e => {
    if (e.target.closest("[data-quit]")) return listenHome();
    if (e.target.closest("[data-next]")) { LS.i++; return listenShow(); }
    const b = e.target.closest(".opt"); if (!b || b.disabled) return;
    const right = b.dataset.o === es; if (right) LS.ok++;
    view.querySelectorAll(".opt").forEach(o => { o.disabled = true; if (o.dataset.o === es) o.classList.add("ok"); else if (o === b) o.classList.add("bad"); });
    $("#fb").innerHTML = `<div class="box ${right ? "ok" : "bad"}"><b class="h">${right ? "Bien entendido" : "Escúchala otra vez"}</b>«${esc(en)}» = ${esc(es)}</div><button class="btn" data-next>Siguiente</button>`;
  };
}
function listenDone() {
  nav.hidden = false;
  view.innerHTML = `<div class="cele"><span class="em">👂</span><h1>${LS.ok} de ${LS.list.length}</h1><p>Si alguna te costó, repítela en voz alta. En el examen, si no entiendes, pide: <b>«Could you repeat that, please?»</b></p></div>
  <button class="btn" data-again>Otra vez</button><div style="height:10px"></div><button class="btn sec" data-h>Volver a mi ruta</button>`;
  view.onclick = e => { if (e.target.closest("[data-again]")) return listenHome(); if (e.target.closest("[data-h]")) go("home"); };
}
