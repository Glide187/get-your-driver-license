// Etapa final "El examen y la licencia": pasos, documentos, examen escrito y examen práctico.
// Datos comprobados el 2026-12-01 contra el Official Florida Driver License Handbook, rev. 08/2023 (p. 5-8, 14 y 17-21).
// OJO: requisitos, tarifas e idioma del examen cambian. Antes de publicar para el público, confirmar en flhsmv.gov.
// Textos, ejemplos e ilustraciones propias. Se carga al final.

const STAGE_X = [
  {
    id: "x_path", ref: "p. 8 y 17-19",
    t: { es: "Los pasos para sacar la licencia", en: "Steps to get your license" },
    rule: {
      es: "Si nunca has tenido licencia en ningún estado ni país, o no la tienes contigo, primero debes hacer el curso TLSAE (leyes de tránsito, alcohol y drogas). Después presentas tres pruebas: la de vista y oído, el examen escrito (Class E Knowledge Exam) y el examen práctico de manejo (Driving Skills Test). La licencia de aprendiz se puede sacar desde los 15 años y no pide el examen práctico; la licencia completa, desde los 16.",
      en: "If you have never held, or do not have in your possession, a driver license in any state, country or jurisdiction, you must complete a TLSAE course before applying. Persons applying for an original Florida driver license must take a Vision and Hearing Screening, the Class E Knowledge Exam and the Driving Skills Test. For a learner's license you must be at least 15 years old and pass the Vision and Class E Knowledge exams; for a driver license you must be at least 16 years old."
    },
    why: { es: "Cada prueba mide algo distinto: que ves bien, que conoces las reglas y que sabes mover el carro. Saber el orden te evita ir a la oficina dos veces por un papel o un curso que faltaba." },
    sit: { es: "Tienes 30 años, manejaste toda la vida en tu país, pero no trajiste tu licencia. Para Florida es como si nunca hubieras tenido una: primero el curso TLSAE (se hace en línea, en unas horas), y después las tres pruebas." },
    world: "El TLSAE lo dan empresas autorizadas, casi todas en línea y varias en español. La lista oficial está en flhsmv.gov. El curso no es el examen: es un requisito antes del examen.",
    q: [
      Q4("To get a Florida learner's license, you must be at least:", "Para sacar la licencia de aprendiz de Florida, debes tener por lo menos:", [["15 years old", "15 años"], ["14 years old", "14 años"], ["16 years old", "16 años"], ["18 years old", "18 años"]]),
      Q4("If you have never held a driver license in any state or country, before applying you must complete:", "Si nunca has tenido licencia en ningún estado o país, antes de solicitarla debes completar:", [["A TLSAE course", "Un curso TLSAE"], ["A motorcycle course", "Un curso de motos"], ["An advanced driver improvement course", "Un curso avanzado de mejoramiento"], ["Nothing", "Nada"]]),
      Q4("Persons applying for an original Florida driver license must take:", "Quien solicita por primera vez una licencia de Florida debe presentar:", [["A vision and hearing screening, the Class E Knowledge Exam and the Driving Skills Test", "Prueba de vista y oído, el examen escrito Class E y el examen práctico"], ["Only the Class E Knowledge Exam", "Solo el examen escrito"], ["Only the Driving Skills Test", "Solo el examen práctico"], ["Only a vision screening", "Solo la prueba de vista"]])
    ]
  },
  {
    id: "x_docs", ref: "p. 5-8",
    t: { es: "Qué documentos llevar", en: "What to bring" },
    rule: {
      es: "Se llevan tres grupos de documentos, todos originales o copias certificadas (no se aceptan fotocopias ni copias de notaría). Uno: identificación principal, como pasaporte de EE. UU., certificado de nacimiento, tarjeta de residente o permiso de trabajo vigente. Dos: prueba de tu número de Seguro Social, como la tarjeta, un W-2 o un talón de pago con el número completo. Tres: dos documentos con tu dirección en Florida, como contrato de alquiler, factura de servicios, extracto del banco o seguro del carro. Si el nombre no coincide entre documentos, lleva el que explica el cambio (por ejemplo, acta de matrimonio). La lista exacta según tu caso está en flhsmv.gov/WhatToBring.",
      en: "All applicants must present three things, and all documents must be original or certified; photocopies or notarized copies will not be accepted. One: primary identification, such as a valid US passport, a certified birth certificate, a Permanent Resident Card or a valid Employment Authorization Card. Two: proof of social security number, such as your Social Security card, a W-2 form or a paycheck containing your complete number. Three: two documents that show your Florida residential address, such as a rental agreement, a utility bill, a bank statement or an automobile insurance policy. If your name has changed since the primary identification was issued, bring the name change document, such as a marriage certificate. See flhsmv.gov/WhatToBring."
    },
    why: { es: "Es la causa número uno de viajes perdidos: llegar a la cita y que falte un papel o que traigas una fotocopia. Los documentos se pueden ir reuniendo desde ya, mientras estudias." },
    sit: { es: "Vives con tu hermana y los recibos están a nombre de ella. Entonces llevas dos documentos de ella con la dirección y una carta de ella que diga que vives ahí. Lo confirmas antes en la página, para no perder la cita." },
    world: "Quien no es ciudadano lleva además sus papeles de inmigración vigentes (el manual trae la lista por tipo de estatus). Los requisitos de inmigración cambian: revisa la página oficial o llama a la oficina antes de ir.",
    q: [
      Q4("How many documents showing your Florida residential address must you present?", "¿Cuántos documentos con tu dirección en Florida debes presentar?", [["Two", "Dos"], ["One", "Uno"], ["Three", "Tres"], ["None", "Ninguno"]]),
      { en: "True or false: Photocopies of your identification documents are accepted.", es: "Verdadero o falso: se aceptan fotocopias de tus documentos de identificación.", o: TF, a: 1 },
      Q4("Which of these is accepted as proof of your social security number?", "¿Cuál de estos se acepta como prueba de tu número de Seguro Social?", [["Your Social Security card or a W-2 form", "Tu tarjeta de Seguro Social o un formulario W-2"], ["A library card", "Un carné de biblioteca"], ["A gym membership", "Una membresía de gimnasio"], ["A handwritten note", "Una nota escrita a mano"]])
    ]
  },
  {
    id: "x_written", ref: "p. 19-20",
    t: { es: "El examen escrito y la prueba de vista", en: "The knowledge exam and vision screening" },
    rule: {
      es: "El examen escrito tiene 50 preguntas de selección múltiple sobre leyes de tránsito, manejo seguro y señales. Se pasa con 40 correctas (80%). Hoy se presenta solo en inglés. En la prueba de vista, con 20/40 o mejor en cada ojo (con o sin lentes) cumples el requisito sin que te remitan a un especialista; si necesitas anteojos o lentes de contacto para pasarla, quedas obligado a usarlos siempre que manejes. Truco para las preguntas: lee despacio las palabras que lo cambian todo (NOT, EXCEPT, UNLESS, MUST, ALWAYS, NEVER).",
      en: "The Class E Knowledge Exam consists of 50 multiple-choice questions about Florida traffic laws, safe driving practices and identifying traffic controls. You pass with 40 correct answers (80%). Today it is given in English only. For the vision screening, 20/40 or better vision in each eye, with or without corrective lenses, meets state requirements without referral to an eye specialist. You must wear corrective lenses when you drive if you need them to pass the vision test. Tip for the questions: read slowly the words that change everything (NOT, EXCEPT, UNLESS, MUST, ALWAYS, NEVER)."
    },
    why: { es: "Muchas respuestas equivocadas no son por no saber la regla, sino por no ver un «NOT» en la pregunta. Tú ya practicaste en inglés todo lo que entra: el examen es eso mismo, 50 veces." },
    sit: { es: "Pregunta: «You may turn right on red EXCEPT when…». La respuesta que buscas es la excepción (cuando hay un letrero NO TURN ON RED), no la regla general. Vuelve a leer la pregunta antes de marcar." },
    world: "Que el examen sea solo en inglés es reciente (2026). Si te dicen otra cosa, confirma en flhsmv.gov o en la oficina donde vas a presentarlo.",
    q: [
      Q4("How many questions are on the Class E Knowledge Exam?", "¿Cuántas preguntas tiene el examen escrito Class E?", [["50", "50"], ["20", "20"], ["40", "40"], ["100", "100"]]),
      Q4("What vision meets state requirements without referral to an eye specialist?", "¿Qué visión cumple el requisito sin que te remitan a un especialista?", [["20/40 or better in each eye", "20/40 o mejor en cada ojo"], ["20/100 in each eye", "20/100 en cada ojo"], ["20/200 in each eye", "20/200 en cada ojo"], ["Any vision, with glasses", "Cualquiera, con anteojos"]]),
      Q4("If you need glasses or contact lenses to pass the vision test, you must:", "Si necesitas anteojos o lentes de contacto para pasar la prueba de vista, debes:", [["Wear corrective lenses when you drive", "Usar lentes correctivos cuando manejes"], ["Wear them only at night", "Usarlos solo de noche"], ["Wear them only during the exam", "Usarlos solo en el examen"], ["Nothing; it is your choice", "Nada; es tu decisión"]])
    ]
  },
  {
    id: "x_car", ref: "p. 20",
    t: { es: "El carro para el examen práctico", en: "Your vehicle for the driving test" },
    rule: {
      es: "El carro para el examen práctico lo llevas tú, con placa vigente y seguro. Antes de empezar lo revisan, y no hay examen si falla algo de esto: bocina, espejo retrovisor, direccionales, volante, frenos, llantas, luces de freno o luces traseras; si no tiene limpiaparabrisas del lado del conductor; si un vidrio roto no deja ver; o si las puertas de adelante no abren por dentro y por fuera. Durante el examen no puede ir nadie más en el carro, salvo un intérprete si hace falta.",
      en: "You must provide a vehicle, with a valid license plate and insurance, for the driving skills test. Your vehicle will be inspected, and the test will not be given if the horn, rear-view mirror, directional signals, steering wheel, brakes, tires, brake lights or tail lights are defective; if there are no windshield wipers on the driver's side; if cracked or broken glass hinders visibility; or if the front doors do not open from the inside and outside. No other passengers are permitted during the exam, unless a language interpreter is necessary."
    },
    why: { es: "El examinador se va a subir a ese carro con alguien que todavía no tiene licencia. Lo mínimo es que frene, que avise y que tenga seguro. Una luz de freno quemada te cuesta la cita." },
    sit: { es: "La víspera revisas el carro prestado: le pides a alguien que mire las luces de freno mientras pisas el pedal, pruebas las dos direccionales y la bocina, y buscas en la guantera el registro y la tarjeta del seguro vigente." },
    world: "El manual de 2023 permite que vaya un intérprete en el examen práctico. Como las reglas de idioma cambiaron, confirma en tu oficina si todavía se acepta.",
    q: [
      Q4("Who provides the vehicle for the driving skills test?", "¿Quién pone el vehículo para el examen práctico?", [["You do, with a valid license plate and insurance", "Tú, con placa vigente y seguro"], ["The examiner", "El examinador"], ["The state, for a fee", "El estado, por una tarifa"], ["A driving school must provide it", "Tiene que ponerlo una escuela"]]),
      Q4("The driving skills test will not be given if:", "El examen práctico no se hace si:", [["The brake lights are defective", "Las luces de freno no funcionan"], ["The car is more than five years old", "El carro tiene más de cinco años"], ["The car is a dark color", "El carro es de color oscuro"], ["The radio does not work", "El radio no funciona"]]),
      { en: "True or false: A friend may ride in the back seat during your driving skills test to help you stay calm.", es: "Verdadero o falso: un amigo puede ir en el asiento de atrás durante tu examen práctico para que estés tranquilo.", o: TF, a: 1 }
    ]
  },
  {
    id: "x_skills1", ref: "p. 20-21",
    t: { es: "Examen práctico: las maniobras", en: "Driving test: the maneuvers" },
    rule: {
      es: "Te van a pedir estas maniobras. Reversa: retroceder 50 pies, despacio y mirando hacia atrás; no puedes usar el espejo ni la cámara. Giro en tres movimientos: dar la vuelta en un espacio de 20 a 40 pies. Estacionar de frente: centrado en el espacio, sin que ninguna parte quede en el carril. Estacionar en pendiente: en subida y en bajada, con y sin bordillo. Frenada rápida: parar rápido y seguro cuando el examinador te lo indique.",
      en: "You will perform these maneuvers. Backing up: back up a distance of 50 feet at a slow speed while looking to the rear; do not use the rear-view mirror or rear-view camera monitor. Three-point turn: turn the car around in a 20 to 40 foot space. Straight-in parking: the vehicle should be centered inside the space with no part extending into the traffic lane. Parking on a grade: correctly parking uphill and downhill, with and without a curb. Stop quickly: make a quick, safe stop when the examiner instructs you."
    },
    why: { es: "Son las maniobras donde se ve si controlas el carro despacio y si miras antes de moverte. No miden velocidad: miden cuidado. Casi todas las viste ya: la reversa, el giro en tres movimientos y estacionar en loma, en la etapa Manejo seguro; la frenada, en Clima y emergencias. Estacionar de frente es nueva: practícala antes de la cita." },
    sit: { es: "El examinador dice «back up». Apoyas el brazo derecho en el respaldo, volteas a mirar por el vidrio de atrás y retrocedes a paso de persona, sin mirar la pantalla de la cámara ni una sola vez." },
    world: "Mirar la cámara de reversa durante esa maniobra es un error en el examen, aunque en la vida diaria sí se usa como ayuda.",
    q: [
      Q4("On the driving test, how far must you back up?", "En el examen práctico, ¿qué distancia debes retroceder?", [["50 feet", "50 pies"], ["10 feet", "10 pies"], ["100 feet", "100 pies"], ["200 feet", "200 pies"]]),
      Q4("During the backing up maneuver on the driving test, you must not use:", "Durante la maniobra de reversa del examen práctico, no debes usar:", [["The rear-view mirror or rear-view camera monitor", "El espejo retrovisor ni la pantalla de la cámara"], ["The brake pedal", "El pedal del freno"], ["The steering wheel", "El volante"], ["Your safety belt", "El cinturón"]]),
      Q4("For the three-point turn on the driving test, you must turn the car around in a space of:", "Para el giro en tres movimientos del examen, debes dar la vuelta en un espacio de:", [["20 to 40 feet", "20 a 40 pies"], ["5 to 10 feet", "5 a 10 pies"], ["100 feet", "100 pies"], ["Any space you like", "Cualquier espacio"]])
    ]
  },
  {
    id: "x_skills2", ref: "p. 20-21",
    t: { es: "Examen práctico: lo que observan todo el tiempo", en: "Driving test: what the examiner watches" },
    rule: {
      es: "Mientras manejas, el examinador mira que: pares del todo en cada PARE, antes de la línea o del cruce peatonal, y esperes hasta poder avanzar con seguridad; llegues a los semáforos a una velocidad que te permita parar si cambian; pongas la direccional los últimos 100 pies antes de girar y estés en el carril correcto; vayas por el carril derecho (salvo en una calle de un solo sentido) y no cambies de carril hasta que sea seguro; dejes por lo menos de tres a cuatro segundos de distancia con el de adelante (así lo dice la hoja del examen; la regla general del manual son cuatro segundos: quédate con cuatro); respetes el derecho de paso; y lleves las dos manos en el volante, sin apoyar el codo en la ventana.",
      en: "While you drive, the examiner watches that you: obey stop signs by coming to a complete stop before the stop line or crosswalk and remaining stopped until you can move safely; approach traffic signals at a speed that will allow you to stop if the light changes; get into the proper lane and signal your turn for the last 100 feet; drive in the right lane, except on a one-way street, and do not change lanes until you may do so safely; keep a minimum following distance of three to four seconds (the general rule in the handbook is four seconds); observe right-of-way; and use proper posture, with both hands on the steering wheel and your elbow not resting in the window."
    },
    why: { es: "El examinador no puede saber lo que piensas: solo ve lo que haces. Por eso conviene exagerar un poco: girar la cabeza de verdad al mirar, parar un segundo completo, poner la direccional con tiempo." },
    sit: { es: "Manejas muy bien, pero en el segundo PARE apenas bajas la velocidad y sigues. Solo eso puede hacerte perder el examen. En cada PARE: llantas quietas, cuenta «uno», mira a los dos lados moviendo la cabeza y arranca." },
    world: "Quien ya manejaba en otro país suele perder por costumbres, no por falta de habilidad: una mano en el volante, PARE «rodado», direccional tarde.",
    q: [
      Q4("On the driving test, you should signal your turn for the last:", "En el examen práctico, debes poner la direccional durante los últimos:", [["100 feet", "100 pies"], ["10 feet", "10 pies"], ["30 feet", "30 pies"], ["500 feet", "500 pies"]]),
      Q4("“Use proper posture” on the driving test means:", "«Use proper posture» en el examen práctico significa:", [["Keep both hands on the steering wheel and do not rest your elbow in the window", "Las dos manos en el volante y sin apoyar el codo en la ventana"], ["Lean back as far as possible", "Recostarse lo más posible"], ["Drive with one hand to look relaxed", "Manejar con una mano para verse tranquilo"], ["Sit sideways to see the examiner", "Sentarse de lado para ver al examinador"]]),
      Q4("At a stop sign during the driving test, you must:", "En una señal de PARE durante el examen práctico, debes:", [["Come to a complete stop before the stop line or crosswalk and remain stopped until you can move safely", "Hacer un alto completo antes de la línea o del cruce peatonal y esperar hasta poder avanzar con seguridad"], ["Slow down and continue if no one is coming", "Bajar la velocidad y seguir si no viene nadie"], ["Stop after the crosswalk", "Parar después del cruce peatonal"], ["Stop only if the examiner tells you", "Parar solo si el examinador te lo dice"]])
    ]
  },
  {
    id: "x_day", ref: "p. 8, 14 y 21",
    t: { es: "El día del examen", en: "Test day" },
    rule: {
      es: "Lleva tus tres grupos de documentos, el certificado del curso TLSAE, tus anteojos si los usas, y dinero para la tarifa: según el manual, la primera licencia de Florida cuesta 48 dólares. Para el examen práctico, lleva el carro con placa vigente y seguro. Al terminar, el examinador te explica los errores. Si no pasas, te piden estudiar o practicar antes de volver a presentarlo. Si pasas, el examinador cobra la tarifa y te entrega la licencia. Los menores de 18 deben haber tenido la licencia de aprendiz 12 meses, o hasta cumplir 18 (lo que pase primero), antes de la licencia completa.",
      en: "Bring your identification documents, your TLSAE course completion, your corrective lenses if you use them, and the fee: the initial license fee for a first Florida license is $48. For the driving skills test, bring a vehicle with a valid license plate and insurance. The examiner will explain any mistakes after the test is completed. If you fail the driving skills test, you will be asked to study or practice before returning for retesting. If you pass, the examiner will collect the fee and issue your driver license. If you are under age 18, you must hold a learner's license for 12 months or until your 18th birthday, whichever comes first."
    },
    why: { es: "Los nervios vienen de no saber qué va a pasar. Tú ya lo sabes: qué preguntan, qué maniobras piden y qué papeles llevar. Lo demás es dormir bien y llegar con tiempo." },
    sit: { es: "La noche anterior dejas todo en un sobre junto a las llaves: documentos, certificado del curso, anteojos. Llegas veinte minutos antes. Si algo sale mal, no es el fin: te dicen qué practicar y vuelves." },
    world: "Las tarifas y las citas cambian según el condado. Antes de ir, mira la página de la oficina de tu condado (tax collector) o flhsmv.gov/locations.",
    q: [
      Q4("If you fail the driving skills test, you will:", "Si no pasas el examen práctico:", [["Be asked to study or practice before returning for retesting", "Te piden estudiar o practicar antes de volver a presentarlo"], ["Never be allowed to test again", "No podrás volver a presentarlo nunca"], ["Have to wait five years", "Debes esperar cinco años"], ["Get the license anyway", "Te dan la licencia de todos modos"]]),
      Q4("If you pass the driving skills test, the examiner will:", "Si pasas el examen práctico, el examinador:", [["Collect the fee and issue your driver license", "Cobra la tarifa y te entrega la licencia"], ["Mail the license in six months", "Te manda la licencia en seis meses"], ["Ask you to take the test again", "Te pide repetir el examen"], ["Keep your documents", "Se queda con tus documentos"]]),
      Q4("If you are under 18, how long must you hold a learner's license before getting a driver license?", "Si eres menor de 18, ¿cuánto tiempo debes tener la licencia de aprendiz antes de la licencia completa?", [["12 months or until your 18th birthday, whichever comes first", "12 meses o hasta cumplir 18, lo que pase primero"], ["One week", "Una semana"], ["Three months", "Tres meses"], ["Five years", "Cinco años"]])
    ]
  }
];

Object.assign(LESSON, {
  x_path: { hook: { q: "Tienes 30 años y manejaste toda la vida en tu país, pero no trajiste tu licencia. ¿Qué es lo primero que debes hacer en Florida?", o: ["Un curso corto obligatorio (TLSAE), antes de los exámenes", "Ir directo al examen práctico", "Nada: mi experiencia cuenta"] }, tip: "Curso, vista, escrito, práctico. Aprendiz desde los 15; licencia completa desde los 16.", scene: SN([["plate", YEL, "1", ""], ["plate", YEL, "2", ""], ["plate", YEL, "3", ""], ["plate", YEL, "4", ""]]), sceneFull: SN([["plate", YEL, "1", "Curso TLSAE"], ["plate", YEL, "2", "Prueba de vista"], ["plate", YEL, "3", "Examen escrito"], ["plate", YEL, "4", "Examen práctico"]]) },
  x_docs: { hook: { q: "Vas a la cita con fotocopias de tu pasaporte y de un recibo de la luz. ¿Te las reciben?", o: ["No: deben ser originales o copias certificadas", "Sí, si están a color", "Sí, si llevo dos de cada una"] }, tip: "Tres grupos: quién soy, mi Seguro Social, dónde vivo (dos). Originales, no fotocopias.", scene: SN([["plate", YEL, "1", ""], ["plate", YEL, "2", ""], ["plate", YEL, "3", ""]]), sceneFull: SN([["plate", YEL, "1", "Identificación"], ["plate", YEL, "2", "Seguro Social"], ["plate", YEL, "3", "Dos de tu dirección"]]) },
  x_written: { hook: { q: "El examen escrito tiene 50 preguntas. ¿Cuántas puedes fallar y todavía pasar?", o: ["Hasta 10", "Hasta 25", "Ninguna"] }, tip: "50 preguntas, 40 para pasar. Vista: 20/40 en cada ojo; si pasas con lentes, manejas con lentes.", scene: SN([["plate", YEL, "50", ""], ["plate", YEL, "?", ""]]), sceneFull: SN([["plate", YEL, "50", "preguntas"], ["plate", YEL, "40", "para pasar"]]) },
  x_car: { hook: { q: "Vas a presentar el examen práctico en un carro prestado que tiene una luz de freno quemada. ¿Qué pasa?", o: ["No me hacen el examen", "Me quitan unos puntos", "No pasa nada"] }, tip: "El carro lo llevas tú. La víspera: luces, direccionales, bocina, placa y seguro. Amigos en el carro, no.", scene: { t: "curb", items: [["car", 150, 182, 90, "you", "Tú"]] }, sceneFull: { t: "curb", items: [["car", 150, 182, 90, "you", "Tú"], ["cap", 150, 268, "placa vigente y seguro"]] } },
  x_skills1: { hook: { q: "En el examen práctico te piden dar reversa. Tu carro tiene cámara. ¿Hacia dónde miras?", o: ["Volteo y miro por el vidrio de atrás", "Miro la pantalla de la cámara", "Miro el espejo retrovisor"] }, tip: "Reversa: 50 pies mirando atrás, sin espejo ni pantalla. Giro en tres movimientos: en 20 a 40 pies.", scene: { t: "drive", items: [["car", 150, 215, 0, "you", "Tú"]] }, sceneFull: { t: "drive", items: [["car", 150, 190, 0, "you", "Tú"], ["arrow", "M150,234 V288", "you"], ["txt", 224, 262, "50 pies"]] } },
  x_skills2: { hook: { q: "En el examen práctico llegas a un PARE en una calle vacía. ¿Qué haces?", o: ["Paro del todo, miro a los dos lados y sigo", "Bajo la velocidad y sigo: no viene nadie", "Paro solo si el examinador lo pide"] }, tip: "Que se note: llantas quietas en el PARE, direccional 100 pies antes, dos manos en el volante.", scene: { t: "cross", items: [["img", 214, 214, "stop", 34], ["car", 170, 240, 0, "you", "Tú"]] } },
  x_day: { hook: { q: "No pasaste el examen práctico en el primer intento. ¿Qué sigue?", o: ["Me dicen qué practicar y vuelvo a presentarlo", "Pierdo el derecho a la licencia", "Tengo que repetir también el examen escrito y el curso"] }, tip: "Si no pasas, practicas y vuelves. Si pasas, pagas y sales con la licencia. Menor de 18: antes, 12 meses de aprendiz o cumplir 18.", scene: S1("plate", YEL, "$48"), sceneFull: SN([["plate", YEL, "$48", "Primera licencia, según el manual"]]) }
});

GLOSSARY.push(
  { m: "mx", en: "learner's license", es: "licencia de aprendiz (permiso)", d: "Permiso para manejar acompañado mientras aprendes. Desde los 15 años.", x: "You must be at least 15 years old for a learner's license." },
  { m: "mx", en: "driver license", es: "licencia de conducir", d: "El documento que te permite manejar solo.", x: "You must be at least 16 years old for a driver license." },
  { m: "mx", en: "applying", es: "solicitar", d: "Pedir oficialmente la licencia.", x: "Complete the course before applying." },
  { m: "mx", en: "applicants", es: "solicitantes", d: "Las personas que piden la licencia.", x: "All applicants must present identification." },
  { m: "mx", en: "TLSAE course", es: "curso TLSAE", d: "Curso obligatorio de leyes de tránsito, alcohol y drogas para quien nunca ha tenido licencia o no la tiene consigo.", x: "You must complete a TLSAE course." },
  { m: "mx", en: "vision", es: "vista / visión", d: "La prueba de vista se llama «vision screening».", x: "20/40 vision in each eye meets state requirements." },
  { m: "mx", en: "corrective lenses", es: "lentes correctivos", d: "Anteojos (gafas) o lentes de contacto.", x: "You must wear corrective lenses when you drive." },
  { m: "mx", en: "Knowledge Exam", es: "examen escrito (de conocimientos)", d: "El examen de 50 preguntas sobre reglas y señales.", x: "The Class E Knowledge Exam has 50 questions." },
  { m: "mx", en: "multiple-choice", es: "de selección múltiple", d: "Pregunta con varias respuestas para escoger una.", x: "50 multiple-choice questions." },
  { m: "mx", en: "Driving Skills Test", es: "examen práctico de manejo", d: "La prueba en el carro, con un examinador.", x: "You must provide a vehicle for the Driving Skills Test." },
  { m: "mx", en: "examiner", es: "examinador", d: "La persona que califica el examen práctico.", x: "The examiner will explain any mistakes." },
  { m: "mx", en: "primary identification", es: "identificación principal", d: "El documento que prueba quién eres: pasaporte, certificado de nacimiento, tarjeta de residente.", x: "Bring your primary identification." },
  { m: "mx", en: "birth certificate", es: "certificado de nacimiento", d: "Documento oficial de tu nacimiento.", x: "A certified birth certificate is accepted." },
  { m: "mx", en: "social security number", es: "número de Seguro Social", d: "Número de nueve dígitos que da el gobierno federal.", x: "Bring proof of your social security number." },
  { m: "mx", en: "residential address", es: "dirección de residencia", d: "La dirección donde vives.", x: "Two documents that show your Florida residential address." },
  { m: "mx", en: "certified", es: "certificado (copia oficial)", d: "Copia oficial emitida por la entidad que expidió el documento. Una copia autenticada en notaría no sirve.", x: "Documents must be original or certified." },
  { m: "mx", en: "photocopies", es: "fotocopias", d: "Copias simples. No se aceptan.", x: "Photocopies will not be accepted." },
  { m: "mx", en: "utility bill", es: "factura de servicios", d: "Recibo de luz, agua, gas o internet.", x: "A utility bill shows your address." },
  { m: "mx", en: "defective", es: "defectuoso / dañado", d: "Que no funciona bien.", x: "The test is not given if the brake lights are defective." },
  { m: "mx", en: "passengers", es: "pasajeros", d: "Las personas que van en el carro además del conductor.", x: "No other passengers are permitted during the exam." },
  { m: "mx", en: "maneuvers", es: "maniobras", d: "Los movimientos que te piden en el examen práctico.", x: "You will perform these maneuvers." },
  { m: "mx", en: "straight-in parking", es: "estacionar de frente", d: "Entrar de frente a un espacio de estacionamiento.", x: "Straight-in parking: stay centered in the space." },
  { m: "mx", en: "grade", es: "pendiente", d: "Una subida o bajada. «Parking on a grade» = estacionar en pendiente.", x: "Parking on a grade, with and without a curb." },
  { m: "mx", en: "posture", es: "postura", d: "Cómo vas sentado y cómo llevas las manos.", x: "Use proper posture: both hands on the steering wheel." },
  { m: "mx", en: "fee", es: "tarifa", d: "Lo que cuesta el trámite.", x: "The examiner will collect the fee." },
  { m: "mx", en: "retesting", es: "volver a presentar el examen", d: "Un nuevo intento después de no pasar.", x: "Practice before returning for retesting." }
);

CONCEPTS.push(...STAGE_X);
MODULES.push({ id: "mx", t: { es: "El examen y la licencia", en: "The exam and your license" }, intro: "La recta final: los pasos, qué papeles llevar, cómo son el examen escrito y el examen práctico, y qué hacer el día de la cita.", ids: STAGE_X.map(c => c.id), stamp: { icon: "🪪", name: "Listo para el examen", msg: "¡Llegaste a la meta! Ya sabes las reglas y sabes exactamente qué va a pasar el día del examen. Ve por esa licencia." } });
