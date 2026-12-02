// Módulo 1 — Derecho de paso (Right-of-Way). Florida, Class E.
// Contenido propio, escrito a partir de las reglas de Florida.
// Revisado el 2026-12-01 contra el Official Florida Driver License Handbook, rev. 08/2023 (fuentes/manual-fl).
// "ref" = página impresa del manual en inglés.

const TF = [{ en: "True", es: "Verdadero" }, { en: "False", es: "Falso" }];

const MODULE = {
  id: "m1",
  t: { es: "Derecho de paso", en: "Right-of-Way" },
  intro: {
    es: "La mayoría de los choques en intersecciones pasan porque dos personas creyeron que les tocaba pasar. Este módulo te enseña quién debe ceder en cada situación y, sobre todo, por qué.",
    en: "Most intersection crashes happen because two people both thought it was their turn. This module teaches who must yield in each situation and, above all, why."
  }
};

const CONCEPTS = [
  {
    id: "row", ref: "p. 68",
    t: { es: "Nadie «tiene» el derecho de paso", en: "Nobody “has” the right-of-way" },
    rule: {
      es: "La ley no le da el derecho de paso a nadie: solo dice quién debe cederlo. Aunque te toque pasar a ti, tienes que hacer todo lo posible para evitar un choque.",
      en: "The law does not give anyone the right-of-way; it only says who must yield it. Even when it is your turn, you must do everything you can to avoid a crash."
    },
    why: {
      es: "Si cada conductor «exige» su turno, basta un distraído para que haya un choque. La regla está pensada para que siempre estés listo para frenar, no para ganar una discusión.",
      en: "If every driver “demands” their turn, one distracted person is enough to cause a crash. The rule is designed so you are always ready to brake, not to win an argument."
    },
    sit: {
      es: "Tienes luz verde. Un carro se pasa la roja por la calle que cruza. Aunque «tienes la razón», debes frenar y dejarlo pasar. Tener la razón no arregla el carro ni a las personas.",
      en: "You have a green light. A car runs the red light on the cross street. Even though you are “in the right,” you must brake and let it go. Being right does not fix the car or the people."
    },
    world: "En muchos países se maneja «el que mete la trompa primero, pasa». Aquí el examen y la policía esperan lo contrario: ceder cuando hay duda.",
    q: [
      { en: "According to Florida law, who has the right-of-way?", es: "Según la ley de Florida, ¿quién tiene el derecho de paso?",
        o: [{ en: "No one; the law only says who must yield", es: "Nadie; la ley solo dice quién debe ceder" }, { en: "The larger vehicle", es: "El vehículo más grande" }, { en: "The driver who arrives fastest", es: "El conductor que llega más rápido" }, { en: "The driver who honks first", es: "El conductor que toca la bocina primero" }], a: 0 },
      { en: "You have a green light, but a car is running the red light on the cross street. What should you do?", es: "Tienes luz verde, pero un carro se está pasando la roja en la calle que cruza. ¿Qué debes hacer?",
        o: [{ en: "Brake and let it pass to avoid a crash", es: "Frenar y dejarlo pasar para evitar un choque" }, { en: "Keep going; you have the green light", es: "Seguir; tienes la luz verde" }, { en: "Honk and speed up", es: "Tocar la bocina y acelerar" }, { en: "Change lanes without looking", es: "Cambiar de carril sin mirar" }], a: 0 },
      { en: "True or false: If it is legally your turn to go, you are not responsible for avoiding a crash.", es: "Verdadero o falso: si legalmente te toca pasar, no eres responsable de evitar un choque.",
        o: TF, a: 1 }
    ]
  },
  {
    id: "fourway", ref: "p. 62, 51 y 79",
    t: { es: "Pare de cuatro vías", en: "Four-way stop" },
    rule: {
      es: "En un pare de cuatro vías todos hacen un alto completo. Pasa primero el que paró primero. Si dos llegan al mismo tiempo, el de la izquierda le cede al de la derecha. Un semáforo apagado se trata igual que un pare de cuatro vías.",
      en: "At a four-way stop everyone comes to a complete stop. The first vehicle to stop goes first. If two arrive at the same time, the driver on the left yields to the driver on the right. A traffic signal that is out is treated like a four-way stop."
    },
    why: {
      es: "Sin una regla fija, todos dudarían o arrancarían a la vez. «Primero en parar, primero en pasar» y «el de la izquierda le cede al de la derecha» hacen que cualquier conductor pueda predecir qué va a hacer el otro.",
      en: "Without a fixed rule, everyone would hesitate or go at once. “First to stop, first to go” and “left yields to right” let every driver predict what the other will do."
    },
    sit: {
      es: "Tú y un carro a tu derecha paran exactamente al mismo tiempo. Tú esperas; él pasa. Si él te hace señas para que pases tú, mira bien y pasa despacio.",
      en: "You and a car on your right stop at exactly the same time. You wait; they go. If they wave you through, look carefully and go slowly."
    },
    world: "En buena parte de Latinoamérica el pare de cuatro vías casi no existe: hay una calle principal y una secundaria. Aquí es muy común y sale mucho en el examen.",
    q: [
      { en: "Two vehicles reach a four-way stop at the same time. Who goes first?", es: "Dos vehículos llegan a un pare de cuatro vías al mismo tiempo. ¿Quién pasa primero?",
        o: [{ en: "The driver on the right", es: "El conductor de la derecha" }, { en: "The driver on the left", es: "El conductor de la izquierda" }, { en: "The faster vehicle", es: "El vehículo más rápido" }, { en: "The larger vehicle", es: "El vehículo más grande" }], a: 0 },
      { en: "The traffic signal at an intersection is completely dark because of a power outage. How should you treat it?", es: "El semáforo de una intersección está totalmente apagado por un corte de luz. ¿Cómo debes tratarlo?",
        o: [{ en: "As a four-way stop", es: "Como un pare de cuatro vías" }, { en: "As a green light", es: "Como una luz verde" }, { en: "As a yield sign", es: "Como una señal de ceda el paso" }, { en: "Drive through without slowing", es: "Pasar sin bajar la velocidad" }], a: 0 },
      { en: "You stop at a four-way stop. A car on the cross street stopped a few seconds before you. What do you do?", es: "Paras en un pare de cuatro vías. Un carro en la calle que cruza paró unos segundos antes que tú. ¿Qué haces?",
        o: [{ en: "Let that car go first", es: "Dejar que ese carro pase primero" }, { en: "Go first because you are going straight", es: "Pasar primero porque vas derecho" }, { en: "Go at the same time", es: "Pasar al mismo tiempo" }, { en: "Honk so they hurry", es: "Tocar la bocina para que se apure" }], a: 0 }
    ]
  },
  {
    id: "left", ref: "p. 51 y 62",
    t: { es: "Giro a la izquierda", en: "Left turns" },
    rule: {
      es: "Quien gira a la izquierda cede el paso a los vehículos que vienen de frente y a los peatones que cruzan la calle a la que va a entrar. Esto vale también con luz verde redonda (sin flecha): esa luz no protege tu giro. Gira solo cuando haya un espacio seguro.",
      en: "A driver turning left must yield to oncoming traffic and to pedestrians crossing the street they are turning onto. This also applies on a round green light (no arrow): that light does not protect your turn. Turn only when there is a safe gap."
    },
    why: {
      es: "Al girar a la izquierda, cruzas el carril de los que vienen de frente. Ellos van derecho y rápido; no pueden adivinar que vas a atravesarte. El que cambia de dirección es quien espera.",
      en: "When you turn left you cross the lane of oncoming traffic. They are going straight and fast and cannot guess you will cut across. The one changing direction is the one who waits."
    },
    sit: {
      es: "Luz verde normal (redonda, sin flecha). Quieres girar a la izquierda y viene un carro de frente. Avanzas un poco, esperas con las llantas derechas y giras cuando el carro haya pasado.",
      en: "A regular green light (round, no arrow). You want to turn left and a car is coming toward you. You pull forward a little, wait with your wheels straight, and turn after the car has passed."
    },
    world: "La flecha verde significa giro protegido: los de frente tienen roja. La luz verde redonda NO protege el giro: debes ceder.",
    q: [
      { en: "You are turning left at a green light with no arrow. Oncoming traffic is approaching. You must:", es: "Vas a girar a la izquierda con luz verde sin flecha. Vienen vehículos de frente. Debes:",
        o: [{ en: "Yield to oncoming traffic", es: "Ceder el paso a los que vienen de frente" }, { en: "Turn quickly before they arrive", es: "Girar rápido antes de que lleguen" }, { en: "Expect them to stop for you", es: "Esperar que ellos paren por ti" }, { en: "Honk and turn", es: "Tocar la bocina y girar" }], a: 0 },
      { en: "Who must yield: a driver going straight or an oncoming driver turning left?", es: "¿Quién debe ceder: el conductor que va derecho o el que viene de frente y gira a la izquierda?",
        o: [{ en: "The driver turning left", es: "El que gira a la izquierda" }, { en: "The driver going straight", es: "El que va derecho" }, { en: "Whoever is slower", es: "El que vaya más despacio" }, { en: "Neither; both go", es: "Ninguno; pasan los dos" }], a: 0 },
      { en: "True or false: A round green light means your left turn is protected from oncoming traffic.", es: "Verdadero o falso: una luz verde redonda significa que tu giro a la izquierda está protegido de los que vienen de frente.",
        o: TF, a: 1 }
    ]
  },
  {
    id: "ped", ref: "p. 88 y 51",
    t: { es: "Peatones", en: "Pedestrians" },
    rule: {
      es: "El conductor debe ceder el paso al peatón en un cruce peatonal, esté pintado o no, incluso cuando gira con luz verde. Si una persona ciega cruza con bastón blanco (con punta roja) o con perro guía, debes hacer un alto completo.",
      en: "Drivers must yield to a pedestrian in a crosswalk, marked or unmarked, even when turning on a green light. If a blind person is crossing with a white cane (with a red tip) or a guide dog, you must come to a complete stop."
    },
    why: {
      es: "Un carro pesa más de una tonelada; una persona no tiene ninguna protección. Y quien no ve no puede calcular tu velocidad ni mirarte a los ojos: por eso con el bastón blanco no basta con frenar un poco, hay que detenerse.",
      en: "A car weighs over a ton; a person has no protection. Someone who cannot see cannot judge your speed or make eye contact, so with a white cane slowing down is not enough: you must stop."
    },
    sit: {
      es: "Vas a girar a la derecha con luz verde. Una señora empieza a cruzar la calle a la que vas a entrar. Esperas a que termine de cruzar, aunque tengas verde.",
      en: "You are turning right on a green light. A woman starts crossing the street you are turning onto. You wait until she finishes crossing, even though your light is green."
    },
    world: "En cada esquina hay un cruce peatonal aunque no esté pintado (unmarked crosswalk). Eso sorprende a quien viene de países donde solo cuenta la «cebra» pintada.",
    q: [
      { en: "A pedestrian with a white cane is crossing the street ahead of you. You must:", es: "Un peatón con bastón blanco está cruzando la calle delante de ti. Debes:",
        o: [{ en: "Come to a complete stop", es: "Hacer un alto completo" }, { en: "Honk to let them know you are there", es: "Tocar la bocina para avisarle que estás ahí" }, { en: "Slow down and drive around them", es: "Bajar la velocidad y pasarle por un lado" }, { en: "Keep your speed", es: "Mantener la velocidad" }], a: 0 },
      { en: "You are turning right on green and a pedestrian is in the crosswalk of the street you are entering. Who goes first?", es: "Giras a la derecha en verde y un peatón está en el cruce peatonal de la calle a la que entras. ¿Quién pasa primero?",
        o: [{ en: "The pedestrian", es: "El peatón" }, { en: "You, because your light is green", es: "Tú, porque tienes luz verde" }, { en: "Whoever moves first", es: "El que se mueva primero" }, { en: "You, if you honk", es: "Tú, si tocas la bocina" }], a: 0 },
      { en: "True or false: You only have to yield to pedestrians when the crosswalk is painted on the road.", es: "Verdadero o falso: solo hay que ceder el paso a los peatones cuando el cruce peatonal está pintado en la calle.",
        o: TF, a: 1 }
    ]
  },
  {
    id: "round", ref: "p. 63",
    t: { es: "Rotondas", en: "Roundabouts" },
    rule: {
      es: "Antes de entrar a una rotonda, baja la velocidad y cede el paso a los vehículos que ya están adentro y a los peatones y ciclistas. Se circula hacia la derecha (en contra de las manecillas del reloj), no se para adentro y se pone la direccional para salir.",
      en: "Before entering a roundabout, slow down and yield to vehicles already inside and to pedestrians and bicyclists. Travel to the right (counterclockwise), do not stop inside, and signal when you exit."
    },
    why: {
      es: "Si los que están adentro tuvieran que parar para dejar entrar a otros, la rotonda se taponaría. Dejando libre el círculo, el tráfico nunca se detiene y los choques son de lado y a baja velocidad, mucho menos graves.",
      en: "If drivers inside had to stop to let others in, the roundabout would jam. Keeping the circle moving means traffic never stops, and crashes are low-speed sideswipes, far less severe."
    },
    sit: {
      es: "Llegas a una rotonda y viene un carro por tu izquierda, ya dentro del círculo. Esperas en la línea de ceda el paso y entras cuando quede un espacio.",
      en: "You reach a roundabout and a car is coming from your left, already in the circle. You wait at the yield line and enter when there is a gap."
    },
    world: "En algunos países pasa primero el que entra, o «el que va por la derecha». En Estados Unidos pasa primero el que ya está en el círculo.",
    q: [
      { en: "When entering a roundabout, you must yield to:", es: "Al entrar a una rotonda, debes ceder el paso a:",
        o: [{ en: "Traffic already in the roundabout", es: "Los vehículos que ya están en la rotonda" }, { en: "Vehicles behind you", es: "Los vehículos que vienen detrás" }, { en: "No one; entering traffic goes first", es: "Nadie; el que entra pasa primero" }, { en: "Only trucks", es: "Solo los camiones" }], a: 0 },
      { en: "In which direction does traffic move in a roundabout?", es: "¿En qué dirección circula el tráfico en una rotonda?",
        o: [{ en: "Counterclockwise", es: "En contra de las manecillas del reloj" }, { en: "Clockwise", es: "En el sentido de las manecillas del reloj" }, { en: "Either direction", es: "En cualquier dirección" }, { en: "It depends on the time of day", es: "Depende de la hora" }], a: 0 },
      { en: "You are inside a roundabout and a car is waiting to enter. What should you do?", es: "Estás dentro de una rotonda y un carro espera para entrar. ¿Qué debes hacer?",
        o: [{ en: "Keep moving; do not stop inside the circle", es: "Seguir; no parar dentro del círculo" }, { en: "Stop and let the car in", es: "Parar y dejarlo entrar" }, { en: "Back up", es: "Dar reversa" }, { en: "Speed up and honk", es: "Acelerar y tocar la bocina" }], a: 0 }
    ]
  },
  {
    id: "emerg", ref: "p. 84 y 61",
    t: { es: "Vehículos de emergencia", en: "Emergency vehicles" },
    rule: {
      es: "Si se acerca una ambulancia, un camión de bomberos o una patrulla con sirena o luces, oríllate a la orilla más cercana de la vía y detente hasta que pase. Si estás en medio de una intersección, sal de ella primero y luego oríllate. Nunca bloquees la intersección. Es ilegal seguir a menos de 500 pies a un camión de bomberos que va a una emergencia.",
      en: "When an ambulance, fire truck or police car approaches with siren or lights, pull over to the closest edge of the road and stop until it passes. If you are in an intersection, clear it first and then pull over. Never block the intersection. It is against the law to follow a fire truck answering an alarm closer than 500 feet."
    },
    why: {
      es: "Cada segundo cuenta para quien espera la ambulancia. Y el conductor de emergencia necesita saber exactamente qué vas a hacer: orillarse y parar es lo único predecible.",
      en: "Every second counts for the person waiting for that ambulance. The emergency driver also needs to know exactly what you will do: pulling over and stopping is the only predictable move."
    },
    sit: {
      es: "Vas por el carril izquierdo de una avenida y oyes una sirena detrás. Pones la direccional, te pasas con cuidado a la orilla de la vía y te detienes. No frenas en seco en medio del carril.",
      en: "You are in the left lane of an avenue and hear a siren behind you. You signal, move carefully to the edge and stop. You do not slam on the brakes in the middle of the lane."
    },
    world: "",
    q: [
      { en: "An ambulance with its siren on is approaching from behind. You should:", es: "Una ambulancia con la sirena encendida se acerca por detrás. Debes:",
        o: [{ en: "Pull over to the closest edge of the road and stop", es: "Orillarte a la orilla más cercana de la vía y detenerte" }, { en: "Speed up to stay ahead of it", es: "Acelerar para ir delante de ella" }, { en: "Stop immediately where you are", es: "Detenerte de inmediato donde estás" }, { en: "Keep driving at the same speed", es: "Seguir a la misma velocidad" }], a: 0 },
      { en: "You are in the middle of an intersection when you hear a fire truck approaching. What do you do?", es: "Estás en medio de una intersección cuando oyes que se acerca un camión de bomberos. ¿Qué haces?",
        o: [{ en: "Drive through the intersection, then pull over and stop", es: "Terminar de pasar la intersección, luego orillarte y parar" }, { en: "Stop in the intersection", es: "Parar en la intersección" }, { en: "Back up out of the intersection", es: "Salir de la intersección en reversa" }, { en: "Turn around", es: "Dar la vuelta" }], a: 0 },
      { en: "True or false: After an emergency vehicle passes, you may follow closely behind it to get through traffic.", es: "Verdadero o falso: después de que pasa un vehículo de emergencia, puedes seguirlo de cerca para avanzar en el tráfico.",
        o: TF, a: 1 }
    ]
  },
  {
    id: "moveover", ref: "p. 65",
    t: { es: "Ley «Move Over»", en: "Move Over law" },
    rule: {
      es: "Si hay un vehículo de emergencia, una grúa, un vehículo de servicios públicos o un carro averiado con luces de emergencia detenido en la orilla de la vía: en una vía de varios carriles, cámbiate de carril y deja libre el de al lado. Si no puedes cambiarte (o la vía es de dos carriles), baja a 20 mph menos que el límite. Si el límite es 20 mph o menos, baja a 5 mph.",
      en: "If an emergency vehicle, tow truck, utility vehicle or a disabled car with hazard lights is stopped on the roadside: on a multi-lane road, move over and leave the lane next to it empty. If you cannot move over (or the road has two lanes), slow to 20 mph below the speed limit. If the limit is 20 mph or less, slow to 5 mph."
    },
    why: {
      es: "Hay una persona de pie a centímetros del tráfico: un policía, un paramédico, alguien cambiando una llanta. A 70 mph, el viento de tu carro o un pequeño error puede matarla. Un carril vacío es su único escudo.",
      en: "A person is standing inches from traffic: an officer, a paramedic, someone changing a tire. At 70 mph, the wind from your car or one small mistake can kill them. An empty lane is their only shield."
    },
    sit: {
      es: "Vas por la autopista a 70 mph por el carril derecho. Adelante, en la orilla de la vía, hay una patrulla con las luces encendidas. Miras el espejo, te pasas al carril izquierdo y sigues. Si hubiera carros y no pudieras pasarte, bajarías a 50 mph.",
      en: "You are on the highway at 70 mph in the right lane. Ahead, on the shoulder, is a patrol car with its lights on. You check your mirror, move to the left lane and continue. If traffic kept you from moving over, you would slow to 50 mph."
    },
    world: "Esta ley no existe en la mayoría de los países de Latinoamérica y la multa en Florida es alta. Es de las preguntas que más falla la gente que ya sabía manejar.",
    q: [
      { en: "On a multi-lane highway, a police car is stopped on the shoulder with its lights flashing. You must:", es: "En una carretera de varios carriles, una patrulla está detenida en la orilla de la vía con las luces encendidas. Debes:",
        o: [{ en: "Move over out of the lane closest to it", es: "Cambiarte de carril y dejar libre el más cercano a ella" }, { en: "Stop behind it", es: "Parar detrás de ella" }, { en: "Keep your lane and your speed", es: "Mantener tu carril y tu velocidad" }, { en: "Speed up to pass quickly", es: "Acelerar para pasar rápido" }], a: 0 },
      { en: "The speed limit is 55 mph. A tow truck is working on the shoulder and you cannot change lanes. What speed must you slow to?", es: "El límite es 55 mph. Una grúa trabaja en la orilla de la vía y no puedes cambiar de carril. ¿A qué velocidad debes bajar?",
        o: [{ en: "35 mph", es: "35 mph" }, { en: "45 mph", es: "45 mph" }, { en: "50 mph", es: "50 mph" }, { en: "20 mph", es: "20 mph" }], a: 0 },
      { en: "The speed limit is 20 mph and you cannot move over for a stopped emergency vehicle. You must slow to:", es: "El límite es 20 mph y no puedes cambiarte de carril ante un vehículo de emergencia detenido. Debes bajar a:",
        o: [{ en: "5 mph", es: "5 mph" }, { en: "10 mph", es: "10 mph" }, { en: "15 mph", es: "15 mph" }, { en: "0 mph (stop)", es: "0 mph (parar)" }], a: 0 }
    ]
  },
  {
    id: "bus", ref: "p. 89",
    t: { es: "Autobús escolar", en: "School buses" },
    rule: {
      es: "Si un autobús escolar se detiene con las luces rojas parpadeando y la señal de PARE extendida, todos los vehículos en ambos sentidos deben parar y esperar hasta que recoja la señal y los niños estén fuera de la vía. Única excepción: si vas en sentido contrario en una vía dividida por una barrera elevada o un separador sin pavimentar de al menos 5 pies de ancho, no tienes que parar (pero ve con cuidado).",
      en: "When a school bus stops with red lights flashing and its STOP arm out, all vehicles in both directions must stop and wait until the arm is withdrawn and the children are clear of the road. The only exception: if you are going the opposite way on a highway divided by a raised barrier or an unpaved median at least 5 feet wide, you do not have to stop (but be careful)."
    },
    why: {
      es: "Los niños cruzan corriendo, sin mirar, y un autobús tapa la vista de todo lo que pasa detrás. Una barrera física o un separador ancho hacen que los niños no crucen hacia tu lado; una simple línea pintada no los detiene.",
      en: "Children run across without looking, and a bus blocks the view of everything behind it. A physical barrier or wide median keeps children from crossing to your side; a painted line does not stop them."
    },
    sit: {
      es: "Avenida de cuatro carriles con un carril central de giro pintado (sin barrera). Un autobús escolar para en el sentido contrario. Tú TAMBIÉN paras: el carril central pintado no cuenta como separador.",
      en: "A four-lane avenue with a painted center turn lane (no barrier). A school bus stops on the opposite side. You stop TOO: a painted center lane does not count as a median."
    },
    world: "En la mayoría de los países nadie para por un autobús escolar. En Florida, pasar a un autobús escolar detenido es una de las infracciones más graves y más vigiladas (hay cámaras en los autobuses).",
    q: [
      { en: "On a two-lane road, a school bus stops ahead of you with its STOP arm extended. Traffic in which direction must stop?", es: "En una vía de dos carriles, un autobús escolar para delante de ti con la señal de PARE extendida. ¿El tráfico de qué sentido debe parar?",
        o: [{ en: "Both directions", es: "Ambos sentidos" }, { en: "Only vehicles behind the bus", es: "Solo los que van detrás del autobús" }, { en: "Only oncoming vehicles", es: "Solo los que vienen de frente" }, { en: "No one, if no children are visible", es: "Nadie, si no se ven niños" }], a: 0 },
      { en: "You are traveling the opposite direction from a stopped school bus. When are you NOT required to stop?", es: "Vas en sentido contrario a un autobús escolar detenido. ¿Cuándo NO estás obligado a parar?",
        o: [{ en: "When the highway is divided by a raised barrier or an unpaved median at least 5 feet wide", es: "Cuando la vía está dividida por una barrera elevada o un separador sin pavimentar de al menos 5 pies de ancho" }, { en: "When there is a painted center turn lane", es: "Cuando hay un carril central de giro pintado" }, { en: "When the road has four lanes", es: "Cuando la vía tiene cuatro carriles" }, { en: "When you are in a hurry", es: "Cuando vas con prisa" }], a: 0 },
      { en: "You stopped for a school bus. When may you move again?", es: "Paraste por un autobús escolar. ¿Cuándo puedes volver a avanzar?",
        o: [{ en: "When the STOP arm is withdrawn and the children are clear of the road", es: "Cuando recoja la señal de PARE y los niños estén fuera de la vía" }, { en: "As soon as the children get off", es: "Apenas se bajen los niños" }, { en: "After 10 seconds", es: "Después de 10 segundos" }, { en: "When the driver behind you honks", es: "Cuando el de atrás toque la bocina" }], a: 0 }
    ]
  },
  {
    id: "redturn", ref: "p. 51-52 y 88",
    t: { es: "Giro a la derecha en rojo", en: "Right turn on red" },
    rule: {
      es: "En Florida se puede girar a la derecha con luz roja, pero solo después de hacer un alto completo, ceder el paso a peatones y vehículos, y siempre que no haya un letrero «NO TURN ON RED». Una flecha roja a la derecha se trata igual.",
      en: "In Florida you may turn right on a red light, but only after a complete stop, after yielding to pedestrians and traffic, and only if there is no “NO TURN ON RED” sign. A red right arrow is treated the same way."
    },
    why: {
      es: "Permite que el tráfico fluya cuando no viene nadie. Pero quien tiene verde es el otro: tú eres el invitado. Por eso primero se para del todo, se mira, y solo entonces se gira.",
      en: "It keeps traffic flowing when nobody is coming. But the other driver has the green: you are the guest. That is why you stop fully, look, and only then turn."
    },
    sit: {
      es: "Semáforo en rojo; quieres girar a la derecha. Paras antes de la línea, miras a la izquierda (carros) y a la derecha (peatones y ciclistas). No viene nadie y no hay letrero que lo prohíba: giras.",
      en: "Red light, you want to turn right. You stop before the stop line, look left (cars) and right (pedestrians and bicyclists). Nobody is coming and no sign prohibits it: you turn."
    },
    world: "En casi toda Latinoamérica y Europa girar en rojo está prohibido. Aquí es lo normal, y el error típico es hacerlo sin parar del todo («rolling stop»), que cuenta como pasarse la roja.",
    q: [
      { en: "Before turning right on a red light in Florida, you must first:", es: "Antes de girar a la derecha con luz roja en Florida, primero debes:",
        o: [{ en: "Come to a complete stop and yield", es: "Hacer un alto completo y ceder el paso" }, { en: "Slow down to 5 mph", es: "Bajar a 5 mph" }, { en: "Honk to warn others", es: "Tocar la bocina para avisar" }, { en: "Wait for the green light; it is never allowed", es: "Esperar la verde; nunca está permitido" }], a: 0 },
      { en: "When is a right turn on red NOT allowed?", es: "¿Cuándo NO está permitido girar a la derecha en rojo?",
        o: [{ en: "When a “NO TURN ON RED” sign is posted", es: "Cuando hay un letrero «NO TURN ON RED»" }, { en: "At night", es: "De noche" }, { en: "When it is raining", es: "Cuando llueve" }, { en: "When you are in the right lane", es: "Cuando vas por el carril derecho" }], a: 0 },
      { en: "True or false: When turning right on red, you have the right-of-way over pedestrians in the crosswalk.", es: "Verdadero o falso: al girar a la derecha en rojo, tienes el derecho de paso sobre los peatones del cruce peatonal.",
        o: TF, a: 1 }
    ]
  },
  {
    id: "drive", ref: "p. 62 y 88",
    t: { es: "Salir de una entrada o callejón", en: "Driveways and alleys" },
    rule: {
      es: "Quien sale de una entrada de garaje, un callejón, un estacionamiento o una vía sin pavimentar debe parar antes de la acera y ceder el paso a los peatones, a los ciclistas y a todos los vehículos que ya van por la calle.",
      en: "A driver leaving a driveway, alley, parking lot or unpaved road must stop before the sidewalk and yield to pedestrians, bicyclists and all vehicles already on the street."
    },
    why: {
      es: "Los que van por la calle no esperan que salga alguien de un lado, y muchas veces ni lo ven. El que entra a la vía es el «nuevo»: le toca esperar su espacio.",
      en: "Drivers on the street do not expect someone to pull out from the side and often cannot even see them. The one entering the road is the “newcomer”: they wait for a gap."
    },
    sit: {
      es: "Sales del estacionamiento de un supermercado. Paras antes de la acera (pasa un niño en bicicleta), luego avanzas hasta ver la calle y esperas a que no venga ningún carro.",
      en: "You are leaving a supermarket parking lot. You stop before the sidewalk (a child on a bicycle goes by), then pull forward until you can see the street and wait until no cars are coming."
    },
    world: "",
    q: [
      { en: "You are pulling out of a driveway onto a street. Who must yield?", es: "Sales de una entrada de garaje a la calle. ¿Quién debe ceder el paso?",
        o: [{ en: "You must yield to pedestrians and to vehicles on the street", es: "Tú, a los peatones y a los vehículos de la calle" }, { en: "Vehicles on the street must let you in", es: "Los vehículos de la calle deben dejarte entrar" }, { en: "Pedestrians must wait for you", es: "Los peatones deben esperarte" }, { en: "Whoever is going slower", es: "El que vaya más despacio" }], a: 0 },
      { en: "When leaving an alley or parking lot, where should you stop first?", es: "Al salir de un callejón o estacionamiento, ¿dónde debes parar primero?",
        o: [{ en: "Before the sidewalk", es: "Antes de la acera" }, { en: "In the middle of the street", es: "En la mitad de la calle" }, { en: "On the sidewalk", es: "Sobre la acera" }, { en: "You do not need to stop", es: "No hace falta parar" }], a: 0 },
      { en: "True or false: A driver entering a paved road from an unpaved road has the right-of-way.", es: "Verdadero o falso: el conductor que entra a una vía pavimentada desde una vía sin pavimentar tiene el derecho de paso.",
        o: TF, a: 1 }
    ]
  }
];

// Glosario: término como sale en el examen, traducción, significado y ejemplo.
const GLOSSARY = [
  { en: "right-of-way", es: "derecho de paso", d: "A quién le toca pasar primero. La ley dice quién debe cederlo, no quién lo «tiene».", x: "You must yield the right-of-way to pedestrians." },
  { en: "yield", es: "ceder el paso", d: "Bajar la velocidad o parar para dejar pasar primero a otro.", x: "Yield to traffic already in the roundabout." },
  { en: "intersection", es: "intersección", d: "Lugar donde se cruzan dos o más calles.", x: "Do not block the intersection." },
  { en: "four-way stop", es: "pare de cuatro vías", d: "Intersección donde las cuatro entradas tienen señal de PARE.", x: "At a four-way stop, the first vehicle to stop goes first." },
  { en: "complete stop", es: "alto completo", d: "Detener el carro del todo: las llantas dejan de girar. Ir muy despacio no cuenta.", x: "Come to a complete stop before turning right on red." },
  { en: "stop line", es: "línea de pare", d: "Línea blanca ancha pintada antes de la intersección; se para antes de ella.", x: "Stop before the stop line." },
  { en: "crosswalk", es: "cruce peatonal", d: "Parte de la calle por donde cruzan los peatones. Existe en cada esquina aunque no esté pintado.", x: "Yield to pedestrians in the crosswalk." },
  { en: "pedestrian", es: "peatón", d: "Persona que va a pie.", x: "A pedestrian is crossing the street." },
  { en: "white cane", es: "bastón blanco", d: "Bastón que usan las personas ciegas. Obliga a hacer un alto completo.", x: "Stop for a pedestrian with a white cane." },
  { en: "oncoming traffic", es: "vehículos que vienen de frente", d: "Los que vienen en sentido contrario, hacia ti.", x: "Yield to oncoming traffic when turning left." },
  { en: "roundabout", es: "rotonda", d: "Intersección circular; se gira en contra de las manecillas del reloj.", x: "Slow down before entering the roundabout." },
  { en: "counterclockwise", es: "en contra de las manecillas del reloj", d: "Dirección opuesta a como giran las agujas del reloj.", x: "Traffic moves counterclockwise." },
  { en: "emergency vehicle", es: "vehículo de emergencia", d: "Ambulancia, bomberos o policía con sirena o luces.", x: "Pull over for an emergency vehicle." },
  { en: "pull over", es: "orillarse", d: "Mover el carro al borde de la vía y detenerse.", x: "Pull over to the closest edge of the road." },
  { en: "move over", es: "cambiarse de carril (dejar libre)", d: "Pasarse a otro carril para dejar vacío el que está junto a un vehículo detenido.", x: "Move over for stopped emergency vehicles." },
  { en: "shoulder", es: "orilla de la vía", d: "Franja al lado de la vía, fuera de los carriles. No es para circular.", x: "A tow truck is stopped on the shoulder." },
  { en: "tow truck", es: "grúa", d: "Camión que remolca carros dañados.", x: "Slow down for a tow truck on the shoulder." },
  { en: "hazard lights", es: "luces de emergencia", d: "Las cuatro direccionales parpadeando a la vez.", x: "The disabled car has its hazard lights on." },
  { en: "speed limit", es: "límite de velocidad", d: "Velocidad máxima permitida, en millas por hora (mph).", x: "Slow to 20 mph below the speed limit." },
  { en: "mph", es: "millas por hora", d: "Unidad de velocidad en EE. UU. 1 milla = 1.6 km. 60 mph ≈ 97 km/h.", x: "The speed limit is 55 mph." },
  { en: "lane", es: "carril", d: "Cada franja de la vía por la que va una fila de carros.", x: "Change lanes only when it is safe." },
  { en: "school bus", es: "autobús escolar", d: "Autobús amarillo que lleva estudiantes.", x: "Stop for a school bus with flashing red lights." },
  { en: "STOP arm", es: "señal de PARE del autobús", d: "Letrero de PARE que el autobús escolar saca por el lado izquierdo.", x: "Wait until the STOP arm is withdrawn." },
  { en: "median", es: "separador", d: "Franja que divide los dos sentidos de una vía.", x: "An unpaved median at least 5 feet wide." },
  { en: "raised barrier", es: "barrera elevada", d: "Muro o separador de concreto que divide los dos sentidos.", x: "The highway is divided by a raised barrier." },
  { en: "unpaved", es: "sin pavimentar", d: "De tierra o pasto, sin asfalto ni concreto.", x: "Entering from an unpaved road, you must yield." },
  { en: "driveway", es: "entrada de garaje", d: "Camino corto y privado que conecta una casa o negocio con la calle.", x: "Yield when leaving a driveway." },
  { en: "alley", es: "callejón", d: "Calle angosta entre o detrás de edificios.", x: "Stop before the sidewalk when leaving an alley." },
  { en: "sidewalk", es: "acera", d: "Camino para peatones al lado de la calle.", x: "Stop before the sidewalk." },
  { en: "traffic signal", es: "semáforo", d: "Luces roja, amarilla y verde que controlan la intersección.", x: "A traffic signal that is out is a four-way stop." },
  { en: "power outage", es: "corte de luz", d: "Cuando se va la electricidad.", x: "The signal is dark because of a power outage." },
  { en: "bicyclist", es: "ciclista", d: "Persona que va en bicicleta. Tiene los mismos derechos que un vehículo.", x: "Yield to pedestrians and bicyclists." },
  { en: "signal", es: "poner la direccional / señalizar", d: "Avisar con la luz direccional que vas a girar o cambiar de carril.", x: "Signal when you exit the roundabout." }
];
