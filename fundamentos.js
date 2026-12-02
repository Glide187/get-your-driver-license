// Fundamentos para quien nunca ha manejado ni ha estudiado en inglés (agregados en r2, 2026-12-02).
// Van al principio de la etapa «Lo básico». Son solo para familiarizarse: a manejar se aprende con un instructor
// o con un adulto con licencia, no en esta aplicación. Textos e ilustraciones propios.
// Se carga después de etapa0.js (necesita CONCEPTS, LESSON, GLOSSARY, MODULES y Q4).

const NEW_R2 = ["f_car", "f_gears", "f_road", "f_words1", "f_words2"];

// Ilustraciones vectoriales propias (vista 300 × 300). Texto siempre dentro del dibujo.
const FX = {
  T: (x, y, t, o = {}) => `<text x="${x}" y="${y}" font-size="${o.s || 12}" font-weight="${o.w || 700}" fill="${o.c || "#1b2733"}" text-anchor="${o.a || "middle"}" font-family="sans-serif">${t}</text>`,
  tag: (x, y, t) => `<rect x="${x - t.length * 3.6 - 8}" y="${y - 13}" width="${t.length * 7.2 + 16}" height="19" rx="9.5" fill="#fff" stroke="#1b2733" stroke-width="1.2"/>` + FX.T(x, y + 1, t, { s: 11.5 })
};
const SC_CAR = full => `<rect width="300" height="300" fill="#eef2f7"/>
  <path d="M20,300 V150 Q20,110 60,104 H240 Q280,110 280,150 V300 Z" fill="#cfd6df"/>
  <rect x="34" y="62" width="232" height="44" rx="10" fill="#a9c7e8" stroke="#6b7480" stroke-width="2"/>
  <rect x="133" y="40" width="34" height="14" rx="4" fill="#6b7480"/>
  <circle cx="110" cy="168" r="46" fill="none" stroke="#1b2733" stroke-width="9"/><circle cx="110" cy="168" r="12" fill="#1b2733"/>
  <path d="M64,168 H98 M122,168 H156 M110,180 V214" stroke="#1b2733" stroke-width="7"/>
  <rect x="160" y="150" width="34" height="8" rx="3" fill="#1b2733"/><path d="M194,154 l10,-6 v12 z" fill="#1b2733"/>
  <rect x="78" y="250" width="44" height="30" rx="5" fill="#59616d"/><rect x="136" y="242" width="22" height="40" rx="4" fill="#59616d"/>
  <rect x="226" y="176" width="20" height="54" rx="6" fill="#59616d"/><text x="236" y="196" font-size="8" fill="#fff" text-anchor="middle" font-family="sans-serif">P</text><text x="236" y="208" font-size="8" fill="#fff" text-anchor="middle" font-family="sans-serif">R</text><text x="236" y="220" font-size="8" fill="#fff" text-anchor="middle" font-family="sans-serif">N D</text>
  <rect x="8" y="90" width="22" height="16" rx="4" fill="#59616d"/><rect x="270" y="90" width="22" height="16" rx="4" fill="#59616d"/>
  ${full ? FX.tag(150, 32, "espejo retrovisor") + FX.tag(110, 128, "volante") + FX.tag(222, 142, "direccional") + FX.tag(100, 296, "freno") + FX.tag(160, 236, "acelerador") + FX.tag(236, 168, "palanca") + FX.tag(38, 84, "espejo") : ""}`;
const SC_GEARS = full => `<rect width="300" height="300" fill="#eef2f7"/>
  <rect x="100" y="30" width="100" height="240" rx="18" fill="#1b2733"/>
  ${[["P", 70, "Park: estacionado"], ["R", 125, "Reverse: reversa"], ["N", 180, "Neutral: neutro"], ["D", 235, "Drive: avanzar"]].map(([l, y, t]) => `<circle cx="150" cy="${y}" r="20" fill="${l === "D" ? "#3ddc84" : "#fff"}"/>${FX.T(150, y + 7, l, { s: 20, c: "#1b2733" })}${full ? `<text x="${l === "R" || l === "D" ? 206 : 94}" y="${y + 5}" font-size="11.5" font-weight="700" fill="#1b2733" text-anchor="${l === "R" || l === "D" ? "start" : "end"}" font-family="sans-serif">${t}</text>` : ""}`).join("")}`;
// Calle de dos sentidos vista desde arriba: tu carro mira hacia arriba (hacia donde vas) y el otro viene de frente.
const SC_ROAD = full => `<rect width="300" height="300" fill="#bfe0b0"/><rect x="60" width="180" height="300" fill="#59616d"/>
  <line x1="148" y1="0" x2="148" y2="300" stroke="#f2c200" stroke-width="3"/><line x1="154" y1="0" x2="154" y2="300" stroke="#f2c200" stroke-width="3"/>
  <line x1="196" y1="0" x2="196" y2="300" stroke="#fff" stroke-width="3" stroke-dasharray="12 10"/><line x1="64" y1="0" x2="64" y2="300" stroke="#fff" stroke-width="3"/><line x1="236" y1="0" x2="236" y2="300" stroke="#fff" stroke-width="3"/>
  <g transform="translate(216 200)"><rect x="-11" y="-19" width="22" height="38" rx="5" fill="#1f6feb"/><rect x="-8" y="-13" width="16" height="8" rx="2" fill="#0f172a" opacity=".55"/></g>
  <path d="M216,176 V120" stroke="#1f6feb" stroke-width="4" stroke-dasharray="2 9" stroke-linecap="round"/><path d="M216,112 l-7,12 h14 z" fill="#1f6feb"/>
  <g transform="translate(104 90) rotate(180)"><rect x="-11" y="-19" width="22" height="38" rx="5" fill="#d1242f"/><rect x="-8" y="-13" width="16" height="8" rx="2" fill="#0f172a" opacity=".55"/></g>
  <path d="M104,114 V170" stroke="#d1242f" stroke-width="4" stroke-linecap="round"/><path d="M104,178 l-7,-12 h14 z" fill="#d1242f"/>
  ${full ? FX.tag(216, 238, "Tú") + FX.tag(104, 52, "viene de frente") + FX.tag(216, 20, "carril derecho") + FX.tag(176, 278, "carril izquierdo") : FX.tag(216, 238, "Tú")}`;
const SC_WORDS = (ws, full) => `<rect width="300" height="300" fill="#eef2f7"/>${ws.map(([en, es, col], i) => { const y = 60 + i * 72; return `<rect x="30" y="${y - 30}" width="240" height="56" rx="12" fill="#fff" stroke="${col}" stroke-width="3"/>${FX.T(150, y + (full ? -4 : 6), en, { s: 22, c: col })}${full ? FX.T(150, y + 16, es, { s: 12 }) : ""}`; }).join("")}`;

const FUND = [
  {
    id: "f_car", ref: "familiarización",
    t: { es: "El carro por dentro", en: "Vehicle controls" },
    rule: {
      es: "Antes de manejar, conviene reconocer los controles. El volante dirige las llantas de adelante. En un carro automático hay dos pedales y los dos se pisan con el pie derecho. El de la derecha es el acelerador. El ancho, a su izquierda, es el freno. Ajusta el asiento para llegar a los pedales con la rodilla un poco doblada. Abróchate el cinturón antes de que el carro se mueva. Ajusta los espejos antes de salir. La palanca junto al volante es la direccional. Esta lección es solo para que reconozcas los controles: a manejar se aprende con un instructor o con un adulto con licencia.",
      en: "The steering wheel turns the front wheels. In a car with an automatic transmission there are two pedals, and you use your right foot for both. The accelerator is on the right; the brake pedal is the wider pedal to its left. Adjust your seat so you can reach the pedals with your knee slightly bent. Fasten your safety belt before the car moves. Adjust your mirrors before you start driving. The lever next to the steering wheel controls the turn signals."
    },
    why: { es: "Si el pie izquierdo también pisa un pedal, es fácil pisar los dos a la vez o confundirlos. Usar solo el pie derecho hace que pases de acelerar a frenar con un solo movimiento." },
    sit: { es: "Te subes al carro de tu prima para practicar con ella al lado. Antes de encenderlo, mueves el asiento, ajustas los espejos y te pones el cinturón. Pones el pie derecho sobre el freno y ubicas el acelerador a su derecha." },
    world: "En algunos países casi todos los carros tienen embrague (tres pedales). En Estados Unidos la mayoría son automáticos, con dos pedales.",
    q: [
      Q4("In a car with an automatic transmission, which foot should you use for the accelerator and the brake?", "En un carro automático, ¿con qué pie debes pisar el acelerador y el freno?", [["Your right foot for both", "El pie derecho para los dos"], ["Your left foot for the brake and your right foot for the accelerator", "El izquierdo para el freno y el derecho para el acelerador"], ["Your left foot for both", "El pie izquierdo para los dos"], ["Either foot, as long as you are comfortable", "Cualquiera, mientras estés cómodo"]]),
      Q4("When should you fasten your safety belt?", "¿Cuándo debes abrocharte el cinturón de seguridad?", [["Before the car moves", "Antes de que el carro se mueva"], ["Only on the highway", "Solo en la autopista"], ["After you reach the speed limit", "Cuando llegas al límite de velocidad"], ["Only if it is raining", "Solo si llueve"]]),
      Q4("Before you start driving, you should adjust:", "Antes de empezar a manejar, debes ajustar:", [["Your seat and your mirrors", "El asiento y los espejos"], ["Only the radio", "Solo el radio"], ["Nothing; you adjust them while driving", "Nada: se ajustan mientras manejas"], ["Only the rear-view mirror, never the seat", "Solo el retrovisor, nunca el asiento"]])
    ]
  },
  {
    id: "f_gears", ref: "familiarización",
    t: { es: "La palanca: P, R, N y D", en: "The gear selector" },
    rule: {
      es: "En un carro automático, la palanca tiene letras. P (Park) es estacionado: el carro queda trabado. R (Reverse) es reversa: el carro va hacia atrás. N (Neutral) es neutro: el motor no mueve las llantas. D (Drive) es para avanzar. Cambia de letra con el carro detenido y el pie en el freno. Al estacionar, pon P y el freno de mano.",
      en: "In a car with an automatic transmission, the gear selector has letters. P (Park) keeps the car from rolling. R (Reverse) moves the car backward. N (Neutral) means the engine does not turn the wheels. D (Drive) moves the car forward. Shift with the car stopped and your foot on the brake. When you park, shift to P and set the parking brake."
    },
    why: { es: "Si cambias de letra con el carro en movimiento o sin pisar el freno, el carro puede saltar hacia adelante o hacia atrás. El freno de mano evita que el carro ruede si la palanca falla, sobre todo en una pendiente." },
    sit: { es: "Terminas de estacionar frente a tu casa. Con el pie en el freno, pasas la palanca a P, pones el freno de mano y después apagas el motor." },
    world: "",
    q: [
      Q4("To move the car forward, put the gear selector in:", "Para que el carro avance, pon la palanca en:", [["D (Drive)", "D (Drive, avanzar)"], ["R (Reverse)", "R (Reverse, reversa)"], ["P (Park)", "P (Park, estacionado)"], ["N (Neutral)", "N (Neutral, neutro)"]]),
      Q4("Which letter on the gear selector means reverse?", "¿Qué letra de la palanca significa reversa?", [["R", "R"], ["D", "D"], ["N", "N"], ["P", "P"]]),
      Q4("When you park, you should shift to P and:", "Al estacionar, debes poner la palanca en P y:", [["Set the parking brake", "Poner el freno de mano"], ["Leave the engine running", "Dejar el motor encendido"], ["Turn on the high beams", "Encender las luces altas"], ["Shift to N before leaving the car", "Pasar a N antes de bajarte"]])
    ]
  },
  {
    id: "f_road", ref: "p. 43",
    t: { es: "Calle, sentido, carril y «derecha»", en: "Road, lane and right" },
    rule: {
      es: "La calle es toda la vía por donde pasan los carros. El sentido es hacia dónde van. Un carril es una fila para un carro, entre dos líneas pintadas. En inglés, «right» aparece en tres ideas distintas. Lado derecho de la calle (right side of the road): por ahí manejas siempre. Carril derecho (right lane): el que queda más a la derecha cuando hay varios carriles en tu sentido. Giro a la derecha (right turn): doblar a la derecha en una esquina.",
      en: "Drive on the right side of the road. When there are two or more lanes in your direction, the right lane is the one farthest to the right. A right turn means turning to the right at a corner or driveway. A lane is the space for one line of vehicles, between painted lines."
    },
    why: { es: "Las preguntas del examen usan estas palabras con precisión. Si confundes «right lane» con «right turn», puedes elegir una respuesta que suena bien pero habla de otra cosa." },
    sit: { es: "Vas por una avenida con dos carriles en tu sentido. Te dicen «use the right lane»: te quedas en el carril de la derecha, sin girar. Más adelante te dicen «make a right turn»: ahí sí doblas a la derecha en la esquina." },
    world: "",
    q: [
      Q4("A lane is:", "Un carril es:", [["The space for one line of vehicles, between painted lines", "El espacio para una fila de carros, entre líneas pintadas"], ["The whole road, from one edge to the other", "Toda la calle, de un borde al otro"], ["The sidewalk next to the road", "La acera junto a la calle"], ["Only the center of the road", "Solo el centro de la calle"]]),
      Q4("On a road with two lanes in your direction, the right lane is:", "En una calle con dos carriles en tu sentido, el carril derecho es:", [["The lane farthest to the right", "El carril que queda más a la derecha"], ["The lane you use to turn left", "El carril para girar a la izquierda"], ["The lane where traffic comes toward you", "El carril por donde vienen carros de frente"], ["Any lane, as long as you are driving correctly", "Cualquier carril, si manejas bien"]]),
      Q4("\"Make a right turn\" means:", "«Make a right turn» significa:", [["Turn to the right", "Gira a la derecha"], ["Stay in the right lane without turning", "Quédate en el carril derecho sin girar"], ["Drive on the right side of the road", "Maneja por el lado derecho de la calle"], ["You have the right-of-way", "Tienes el derecho de paso"]])
    ]
  },
  {
    id: "f_words1", ref: "vocabulario del examen",
    t: { es: "Palabras del examen: must, should, may", en: "Must, should, may" },
    rule: {
      es: "Estas tres palabras cambian por completo una regla. Must quiere decir que es obligatorio. Should es una recomendación: lo más seguro. May quiere decir que está permitido. Must not quiere decir que está prohibido. May not también quiere decir que no está permitido.",
      en: "You must stop at a stop sign. You should keep a following distance of at least four seconds. You may turn right on red after stopping, unless a sign prohibits it. You must not drive faster than the posted speed limit."
    },
    why: { es: "Una respuesta puede tener casi las mismas palabras que la correcta y cambiar solo «must» por «may». Fijarte en esa palabra te dice si la regla es una obligación, un consejo o un permiso." },
    sit: { es: "Lees: «You may turn right on red after stopping». Entiendes que puedes hacerlo, no que debes: si no es seguro, esperas la verde." },
    world: "",
    q: [
      Q4("In a traffic rule, \"must\" means:", "En una regla de tránsito, «must» significa:", [["It is required", "Es obligatorio"], ["It is a suggestion", "Es una sugerencia"], ["It is allowed but not required", "Está permitido, pero no es obligatorio"], ["It is prohibited", "Está prohibido"]]),
      Q4("\"You may turn right on red after stopping\" means:", "«You may turn right on red after stopping» significa:", [["You are allowed to turn after stopping, if it is safe and no sign prohibits it", "Puedes girar después de parar, si es seguro y ningún letrero lo prohíbe"], ["You are required to turn right", "Estás obligado a girar a la derecha"], ["You must never turn on red", "Nunca debes girar en rojo"], ["You may turn without stopping", "Puedes girar sin parar"]]),
      Q4("\"You must not\" means:", "«You must not» significa:", [["It is prohibited", "Está prohibido"], ["It is recommended", "Es recomendable"], ["It is allowed", "Está permitido"], ["It is required", "Es obligatorio"]])
    ]
  },
  {
    id: "f_words2", ref: "vocabulario del examen",
    t: { es: "Palabras del examen: NOT, EXCEPT, UNLESS", en: "Not, except, unless" },
    rule: {
      es: "Estas palabras dan vuelta a la pregunta. NOT: si la pregunta dice «Which is NOT…», buscas la opción falsa. EXCEPT (excepto): «All of the following… EXCEPT» también pide la que no cumple. UNLESS (a menos que): la regla vale siempre, salvo en el caso que se nombra. Lee la pregunta completa antes de mirar las opciones.",
      en: "Unless otherwise posted, the speed limit in a residential area is 30 mph. Which of the following is NOT a safe place to make a three-point turn? All of the following are signs of a drowsy driver EXCEPT…"
    },
    why: { es: "Con nervios, es fácil leer rápido y elegir la primera opción que es verdadera. Si la pregunta dice NOT o EXCEPT, esa opción verdadera es justamente la que no debes elegir." },
    sit: { es: "Lees: «All of the following are true EXCEPT». Tachas mentalmente las tres opciones verdaderas y eliges la que queda." },
    world: "",
    q: [
      Q4("A question says \"All of the following are true EXCEPT.\" You should choose:", "Una pregunta dice «All of the following are true EXCEPT». Debes elegir:", [["The option that is false", "La opción que es falsa"], ["The first option that is true", "La primera opción verdadera"], ["The longest option", "La opción más larga"], ["All of the options", "Todas las opciones"]]),
      Q4("\"Unless otherwise posted, the speed limit is 30 mph\" means:", "«Unless otherwise posted, the speed limit is 30 mph» significa:", [["The limit is 30 mph if no sign shows a different limit", "El límite es 30 mph si ningún letrero indica otro"], ["The limit is always 30 mph", "El límite siempre es 30 mph"], ["The limit is 30 mph only where there is a sign", "El límite es 30 mph solo donde hay letrero"], ["You may ignore the signs", "Puedes no hacer caso a los letreros"]]),
      Q4("When a question asks \"Which of the following is NOT safe?\", you look for:", "Cuando una pregunta dice «Which of the following is NOT safe?», buscas:", [["The unsafe option", "La opción que no es segura"], ["The safest option", "La opción más segura"], ["An option with the word NOT", "Una opción que tenga la palabra NOT"], ["Any true statement", "Cualquier afirmación verdadera"]])
    ]
  }
];

Object.assign(LESSON, {
  f_car: { hook: { q: "Te sientas por primera vez al volante de un carro automático. ¿Con qué pie vas a frenar?", o: ["Con el derecho, el mismo del acelerador", "Con el izquierdo", "Con cualquiera de los dos"] }, tip: "Dos pedales, un solo pie: el derecho. Asiento, espejos y cinturón antes de arrancar.", scene: { svg: SC_CAR, alt: "Vista del puesto del conductor: volante, dos pedales, palanca y espejos, sin nombres." }, sceneFull: { svg: SC_CAR, alt: "Puesto del conductor con nombres: espejo retrovisor arriba, volante al centro, direccional a la derecha del volante, palanca con P R N D, acelerador a la derecha y freno, más ancho, a su izquierda." } },
  f_gears: { hook: { q: "Quieres que el carro vaya hacia atrás para salir del garaje. ¿Qué letra pones?", o: ["R", "D", "N"] }, tip: "P parado, R reversa, N neutro, D avanzar. Cambia con el pie en el freno.", scene: { svg: SC_GEARS, alt: "Palanca de un carro automático con las letras P, R, N y D." }, sceneFull: { svg: SC_GEARS, alt: "Palanca con su significado: P, Park, estacionado; R, Reverse, reversa; N, Neutral, neutro; D, Drive, avanzar." } },
  f_road: { hook: { q: "En una avenida con dos carriles en tu sentido te dicen «use the right lane». ¿Qué haces?", o: ["Me quedo en el carril de la derecha, sin girar", "Giro a la derecha en la próxima esquina", "Me paso al carril de los que vienen de frente"] }, tip: "Right side: manejas por ahí. Right lane: el carril de más a la derecha. Right turn: doblar.", scene: { svg: SC_ROAD, alt: "Calle de dos sentidos vista desde arriba. Tu carro azul mira hacia arriba, hacia donde avanza; por la otra mitad baja un carro rojo de frente." }, sceneFull: { svg: SC_ROAD, alt: "Calle vista desde arriba con nombres: tú vas por el lado derecho, en el carril derecho de tu sentido; a tu izquierda está el carril izquierdo de tu sentido; la doble línea amarilla separa a los que vienen de frente." } },
  f_words1: { hook: { q: "Lees: «You may turn right on red after stopping». ¿Qué te dice?", o: ["Que puedo girar después de parar, si es seguro", "Que estoy obligado a girar", "Que nunca puedo girar en rojo"] }, tip: "Must = obligatorio. Should = recomendado. May = permitido. Must not = prohibido.", scene: { svg: f => SC_WORDS([["MUST", "obligatorio", "#b3261e"], ["SHOULD", "recomendado", "#8a5a00"], ["MAY", "permitido", "#1a7f37"]], f), alt: "Las palabras MUST, SHOULD y MAY en tres tarjetas." }, sceneFull: { svg: f => SC_WORDS([["MUST", "obligatorio", "#b3261e"], ["SHOULD", "recomendado", "#8a5a00"], ["MAY", "permitido", "#1a7f37"]], f), alt: "MUST significa obligatorio, SHOULD significa recomendado y MAY significa permitido." } },
  f_words2: { hook: { q: "Una pregunta dice «All of the following are true EXCEPT». ¿Cuál eliges?", o: ["La opción que es falsa", "La primera que es verdadera", "La más larga"] }, tip: "NOT y EXCEPT: buscas la que NO cumple. UNLESS: la regla vale, salvo ese caso.", scene: { svg: f => SC_WORDS([["NOT", "busca la que no cumple", "#b3261e"], ["EXCEPT", "excepto", "#8a5a00"], ["UNLESS", "a menos que", "#1f6feb"]], f), alt: "Las palabras NOT, EXCEPT y UNLESS en tres tarjetas." }, sceneFull: { svg: f => SC_WORDS([["NOT", "busca la que no cumple", "#b3261e"], ["EXCEPT", "excepto", "#8a5a00"], ["UNLESS", "a menos que", "#1f6feb"]], f), alt: "NOT: busca la opción que no cumple. EXCEPT significa excepto. UNLESS significa a menos que." } }
});

GLOSSARY.push(
  { m: "m0", en: "accelerator", es: "acelerador", d: "Pedal de la derecha. Al pisarlo, el carro avanza más rápido. También se dice «gas pedal».", x: "Take your foot off the accelerator." },
  { m: "m0", en: "brake", es: "freno", d: "Pedal ancho a la izquierda del acelerador, en un carro automático. Se pisa con el pie derecho.", x: "Press the brake gently." },
  { m: "m0", en: "seat", es: "asiento", d: "Ajústalo para llegar a los pedales con la rodilla un poco doblada.", x: "Adjust your seat before you drive." },
  { m: "m0", en: "gear selector", es: "palanca de cambios", d: "Palanca con las letras P, R, N y D en un carro automático. También se dice «gear shift».", x: "Shift the gear selector to Park." },
  { m: "m0", en: "Park", es: "P (estacionado)", d: "Posición de la palanca que deja el carro trabado.", x: "Shift to Park before you turn off the engine." },
  { m: "m0", en: "Reverse", es: "R (reversa)", d: "Posición de la palanca para ir hacia atrás.", x: "Look behind you before you shift into Reverse." },
  { m: "m0", en: "Drive", es: "D (avanzar)", d: "Posición de la palanca para ir hacia adelante. Como verbo, «drive» es manejar.", x: "Shift to Drive to move forward." },
  { m: "m0", en: "right lane", es: "carril derecho", d: "El carril de más a la derecha cuando hay dos o más en tu sentido. No es lo mismo que girar a la derecha.", x: "Slower traffic should use the right lane." },
  { m: "m0", en: "right turn", es: "giro a la derecha", d: "Doblar a la derecha en una esquina o una entrada. No es lo mismo que el carril derecho.", x: "Signal before you make a right turn." },
  { m: "m0", en: "must", es: "debe (obligatorio)", d: "Indica una obligación. «Must not» = está prohibido.", x: "You must stop at a stop sign." },
  { m: "m0", en: "should", es: "debería (recomendado)", d: "Indica lo más seguro o lo recomendado.", x: "You should keep a safe following distance." },
  { m: "m0", en: "may", es: "puede (permitido)", d: "Indica que algo está permitido. «May not» = no está permitido.", x: "You may turn right on red after stopping." },
  { m: "m0", en: "except", es: "excepto", d: "En una pregunta, «All of the following… EXCEPT» pide la opción que no cumple.", x: "All of the following are true except…" },
  { m: "m0", en: "unless", es: "a menos que", d: "La regla vale siempre, salvo en el caso que se nombra.", x: "Unless otherwise posted, the limit is 30 mph." }
);

// Al principio de la etapa «Lo básico», antes de «Por la derecha y dentro de tu carril».
CONCEPTS.unshift(...FUND);
MODULES[0].ids.unshift(...FUND.map(c => c.id));
MODULES[0].intro = "Para quien empieza desde cero. Primero reconoces el carro, la calle y las palabras clave del examen; después, cómo leer la vía (carriles, líneas, semáforo, señales y límites de velocidad) y las reglas del cinturón y de las sillas para niños.";
