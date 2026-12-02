// Módulo 1 — Derecho de paso (Right-of-Way). Florida, Class E.
// Contenido propio, escrito a partir de las reglas de Florida.
// Revisado el 2026-12-01 contra el Official Florida Driver License Handbook, rev. 08/2023 (fuentes/manual-fl).
// Revisado de nuevo el 2026-12-02 contra los Estatutos de Florida 2025 (confirmados idénticos en la edición 2026 el 2026-12-02) (316.075, 316.1235, 316.125, 316.126,
// 316.130, 316.1301, 316.172, 316.2025) y flhsmv.gov. Detalle en revision/notas-derecho-de-paso.md.
// "ref" = página impresa del manual en inglés.

const TF = [{ en: "True", es: "Verdadero" }, { en: "False", es: "Falso" }];

const MODULE = {
  id: "m1",
  t: { es: "Derecho de paso", en: "Right-of-Way" },
  intro: {
    es: "En intersecciones, rotondas, cruces peatonales y frente a vehículos de emergencia o autobuses escolares, la ley indica quién debe ceder el paso. En esta etapa verás quién debe ceder en cada situación y por qué.",
    en: "At intersections, roundabouts and crosswalks, and around emergency vehicles and school buses, the law says who must yield. In this stage you will learn who must yield in each situation and why."
  }
};

const CONCEPTS = [
  {
    id: "row", ref: "p. 68",
    t: { es: "Nadie «tiene» el derecho de paso", en: "Nobody “has” the right-of-way" },
    rule: {
      es: "La ley no le da el derecho de paso a nadie: solo dice quién debe cederlo. Aunque te toque pasar a ti, debes hacer todo lo posible para evitar un choque.",
      en: "The law does not give anyone the right-of-way; it only says who must yield it. Even when it is your turn, you must do everything you can to avoid a crash."
    },
    why: {
      es: "Basta con que un conductor se distraiga o calcule mal para que haya un choque. La regla busca que siempre estés listo para frenar, no que ganes una discusión.",
      en: "It only takes one driver who is distracted or misjudges a situation to cause a crash. The rule is meant to keep you ready to brake, not to help you win an argument."
    },
    sit: {
      es: "Tienes luz verde. Un carro se pasa la luz roja por la calle que cruza. Aunque te toque pasar, debes frenar y dejarlo pasar. Evitar el choque es más importante que tener la razón.",
      en: "You have a green light. A car runs the red light on the cross street. Even though it is your turn, you must brake and let it go. Avoiding the crash matters more than being right."
    },
    world: "",
    q: [
      { en: "According to Florida law, who has the right-of-way?", es: "Según la ley de Florida, ¿quién tiene el derecho de paso?",
        o: [{ en: "No one; the law only says who must yield", es: "Nadie; la ley solo dice quién debe ceder" }, { en: "The larger vehicle", es: "El vehículo más grande" }, { en: "The driver going straight, in every case", es: "El conductor que va derecho, en todos los casos" }, { en: "The driver on the wider street", es: "El conductor que va por la calle más ancha" }], a: 0 },
      { en: "You have a green light, but a car is running the red light on the cross street. What should you do?", es: "Tienes luz verde, pero un carro se está pasando la luz roja en la calle que cruza. ¿Qué debes hacer?",
        o: [{ en: "Brake and let it pass to avoid a crash", es: "Frenar y dejarlo pasar para evitar un choque" }, { en: "Keep going; you have the green light", es: "Seguir; tienes la luz verde" }, { en: "Speed up to get through the intersection first", es: "Acelerar para cruzar la intersección primero" }, { en: "Keep going and honk to warn the other driver", es: "Seguir y tocar la bocina para avisarle al otro conductor" }], a: 0 },
      { en: "True or false: If it is legally your turn to go, you are not responsible for avoiding a crash.", es: "Verdadero o falso: si legalmente te toca pasar, no eres responsable de evitar un choque.",
        o: TF, a: 1 }
    ]
  },
  {
    id: "fourway", ref: "p. 62, 51 y 79",
    t: { es: "Pare de cuatro vías", en: "Four-way stop" },
    rule: {
      es: "En un pare de cuatro vías, todos hacen un alto completo. Pasa primero el que llegó y paró primero. Si dos llegan casi al mismo tiempo, cada conductor cede el paso al que está a su derecha. Si un semáforo no funciona y no hay un policía dirigiendo el tráfico, trata la intersección como un pare de cuatro vías.",
      en: "At a four-way stop, everyone comes to a complete stop. The first vehicle to arrive and stop goes first. If two arrive at about the same time, each driver yields to the driver on their right. If a traffic signal is out and no officer is directing traffic, treat the intersection as a four-way stop."
    },
    why: {
      es: "Sin una regla fija, todos dudarían o arrancarían a la vez. «Primero en parar, primero en pasar» y «cede al de la derecha» permiten que cada conductor sepa qué va a hacer el otro.",
      en: "Without a fixed rule, everyone would hesitate or go at once. “First to stop, first to go” and “yield to the right” let every driver know what the other will do."
    },
    sit: {
      es: "Tú y un carro a tu derecha paran al mismo tiempo. Tú esperas; él pasa. Si él te hace señas para que pases tú, mira bien antes de avanzar y pasa despacio.",
      en: "You and a car on your right stop at the same time. You wait; they go. If they wave you through, look carefully before moving and go slowly."
    },
    world: "Las reglas pueden variar entre países. En Florida, debes detenerte completamente ante una señal de PARE, aunque no haya otros vehículos.",
    q: [
      { en: "Two vehicles reach a four-way stop at the same time. Who goes first?", es: "Dos vehículos llegan a un pare de cuatro vías al mismo tiempo. ¿Quién pasa primero?",
        o: [{ en: "The driver on the right", es: "El conductor de la derecha" }, { en: "The driver on the left", es: "El conductor de la izquierda" }, { en: "The driver who is going straight", es: "El conductor que va derecho" }, { en: "The larger vehicle", es: "El vehículo más grande" }], a: 0 },
      { en: "The traffic signal at an intersection is completely dark because of a power outage, and no officer is directing traffic. How should you treat it?", es: "El semáforo de una intersección está totalmente apagado por un corte de luz y no hay un policía dirigiendo el tráfico. ¿Cómo debes tratarlo?",
        o: [{ en: "As a four-way stop", es: "Como un pare de cuatro vías" }, { en: "As a green light", es: "Como una luz verde" }, { en: "As a yield sign", es: "Como una señal de ceda el paso" }, { en: "As a flashing yellow light: slow down and go through", es: "Como una luz amarilla intermitente: bajar la velocidad y pasar" }], a: 0 },
      { en: "You stop at a four-way stop. A car on the cross street stopped a few seconds before you. What do you do?", es: "Paras en un pare de cuatro vías. Un carro en la calle que cruza paró unos segundos antes que tú. ¿Qué haces?",
        o: [{ en: "Let that car go first", es: "Dejar que ese carro pase primero" }, { en: "Go first because you are going straight", es: "Pasar primero porque vas derecho" }, { en: "Go first if you are on the right", es: "Pasar primero si estás a la derecha" }, { en: "Go first because you are on the larger street", es: "Pasar primero porque vas por la calle más grande" }], a: 0 }
    ]
  },
  {
    id: "left", ref: "p. 51-52 y 62",
    t: { es: "Giro a la izquierda", en: "Left turns" },
    rule: {
      es: "Quien gira a la izquierda debe ceder el paso a los vehículos que vienen de frente y a los peatones. Esto vale también con luz verde redonda (sin flecha): esa luz te permite girar, pero no te da prioridad. Gira solo cuando haya un espacio seguro. La flecha verde te permite girar en la dirección de la flecha; aun así, cede a los peatones y vehículos que sigan en la intersección.",
      en: "A driver turning left must yield to oncoming traffic and to pedestrians. This also applies on a round green light (no arrow): that light allows you to turn but does not give you priority. Turn only when there is a safe gap. A green arrow allows you to turn in the direction of the arrow; even then, yield to pedestrians and vehicles still in the intersection."
    },
    why: {
      es: "Al girar a la izquierda, cruzas el carril de los que vienen de frente. Ellos van derecho y no esperan que te atravieses. Por eso espera quien cambia de dirección.",
      en: "When you turn left, you cross the lane of oncoming traffic. They are going straight and do not expect you to cut across. That is why the driver changing direction waits."
    },
    sit: {
      es: "Luz verde redonda, sin flecha. Quieres girar a la izquierda y viene un carro de frente. Avanzas un poco, esperas con las llantas derechas y giras cuando el carro haya pasado.",
      en: "A round green light, no arrow. You want to turn left and a car is coming toward you. You pull forward a little, wait with your wheels straight, and turn after the car has passed."
    },
    world: "",
    q: [
      { en: "You are turning left at a green light with no arrow. Oncoming traffic is approaching. You must:", es: "Vas a girar a la izquierda con luz verde sin flecha. Vienen vehículos de frente. Debes:",
        o: [{ en: "Yield to oncoming traffic", es: "Ceder el paso a los que vienen de frente" }, { en: "Turn quickly before they arrive", es: "Girar rápido antes de que lleguen" }, { en: "Expect them to stop for you", es: "Esperar que ellos paren por ti" }, { en: "Turn, as long as you signaled first", es: "Girar, siempre que hayas puesto la direccional primero" }], a: 0 },
      { en: "Who must yield: a driver going straight or an oncoming driver turning left?", es: "¿Quién debe ceder: el conductor que va derecho o el que viene de frente y gira a la izquierda?",
        o: [{ en: "The driver turning left", es: "El que gira a la izquierda" }, { en: "The driver going straight", es: "El que va derecho" }, { en: "Whoever is slower", es: "El que vaya más despacio" }, { en: "Whoever reached the intersection first", es: "El que llegó primero a la intersección" }], a: 0 },
      { en: "True or false: A round green light means oncoming traffic must stop for your left turn.", es: "Verdadero o falso: una luz verde redonda significa que los que vienen de frente deben parar para que gires a la izquierda.",
        o: TF, a: 1 }
    ]
  },
  {
    id: "ped", ref: "p. 45, 51 y 88",
    t: { es: "Peatones", en: "Pedestrians" },
    rule: {
      es: "Debes ceder el paso a los peatones que cruzan en un cruce peatonal, esté marcado o no, aunque estés girando con luz verde; baja la velocidad o detente si hace falta. En una intersección hay un cruce peatonal aunque no esté pintado. No pases a un vehículo que se detuvo ante un cruce peatonal. Si una persona cruza con bastón blanco (o blanco con punta roja) o con perro guía, debes detenerte por completo antes de llegar al cruce.",
      en: "You must yield to pedestrians crossing in a crosswalk, marked or unmarked, even when you are turning on a green light; slow down or stop if needed. An intersection has a crosswalk even if it is not painted. Do not pass a vehicle that is stopped at a crosswalk. If a person is crossing with a white cane (or a white cane with a red tip) or a guide dog, you must come to a full stop before you reach the crossing."
    },
    why: {
      es: "Un carro pesa más de una tonelada; una persona a pie no tiene ninguna protección. Quien no ve no puede calcular tu velocidad ni mirarte a los ojos: por eso, ante un bastón blanco o un perro guía, no basta con frenar un poco; hay que detenerse.",
      en: "A car weighs over a ton; a person on foot has no protection. Someone who cannot see cannot judge your speed or make eye contact, so with a white cane or a guide dog, slowing down is not enough: you must stop."
    },
    sit: {
      es: "Vas a girar a la derecha con luz verde. Una señora empieza a cruzar la calle a la que vas a entrar. Esperas a que termine de cruzar, aunque tengas luz verde.",
      en: "You are turning right on a green light. A woman starts crossing the street you are turning onto. You wait until she finishes crossing, even though your light is green."
    },
    world: "",
    q: [
      { en: "A pedestrian with a white cane is crossing the street ahead of you. You must:", es: "Un peatón con bastón blanco está cruzando la calle delante de ti. Debes:",
        o: [{ en: "Come to a complete stop", es: "Hacer un alto completo" }, { en: "Honk to let them know you are there", es: "Tocar la bocina para avisarle que estás ahí" }, { en: "Slow down and drive around them", es: "Bajar la velocidad y pasarle por un lado" }, { en: "Stop only if they are in your lane", es: "Parar solo si está en tu carril" }], a: 0 },
      { en: "You are turning right on green and a pedestrian is in the crosswalk of the street you are entering. Who goes first?", es: "Giras a la derecha con luz verde y un peatón está en el cruce peatonal de la calle a la que entras. ¿Quién pasa primero?",
        o: [{ en: "The pedestrian", es: "El peatón" }, { en: "You, because your light is green", es: "Tú, porque tienes luz verde" }, { en: "Whoever moves first", es: "El que se mueva primero" }, { en: "You, if you entered the intersection first", es: "Tú, si entraste primero a la intersección" }], a: 0 },
      { en: "True or false: You only have to yield to pedestrians when the crosswalk is painted on the road.", es: "Verdadero o falso: solo hay que ceder el paso a los peatones cuando el cruce peatonal está pintado en la calle.",
        o: TF, a: 1 }
    ]
  },
  {
    id: "round", ref: "p. 63",
    t: { es: "Rotondas", en: "Roundabouts" },
    rule: {
      es: "Antes de entrar a una rotonda, baja la velocidad y cede el paso a los vehículos que ya circulan en ella y a los peatones del cruce peatonal. Si no viene nadie, puedes entrar sin detenerte. Adentro se circula en un solo sentido, en contra de las manecillas del reloj; no te detengas ni cambies de carril dentro de la rotonda, y pon la direccional antes de salir.",
      en: "Before entering a roundabout, slow down and yield to vehicles already in it and to pedestrians in the crosswalk. If there is no traffic, you may enter without stopping. Traffic moves in one direction, counterclockwise; do not stop or change lanes inside the roundabout, and signal before you exit."
    },
    why: {
      es: "Si los que están adentro tuvieran que parar para dejar entrar a otros, la rotonda se taponaría. Al ceder el paso antes de entrar, el tráfico sigue avanzando y a menor velocidad.",
      en: "If drivers inside had to stop to let others in, the roundabout would jam. When drivers yield before entering, traffic keeps moving, and at lower speeds."
    },
    sit: {
      es: "Llegas a una rotonda y viene un carro por tu izquierda, ya dentro de la rotonda. Esperas en la línea de ceda el paso y entras cuando haya un espacio.",
      en: "You reach a roundabout and a car is coming from your left, already in the roundabout. You wait at the yield line and enter when there is a gap."
    },
    world: "Las reglas pueden variar entre países. En Florida, quien entra a la rotonda cede el paso a los vehículos que ya circulan en ella.",
    q: [
      { en: "When entering a roundabout, you must yield to:", es: "Al entrar a una rotonda, debes ceder el paso a:",
        o: [{ en: "Traffic already in the roundabout", es: "Los vehículos que ya están en la rotonda" }, { en: "Vehicles behind you", es: "Los vehículos que vienen detrás" }, { en: "No one; entering traffic goes first", es: "Nadie; el que entra pasa primero" }, { en: "Only vehicles waiting at the next entrance", es: "Solo a los vehículos que esperan en la siguiente entrada" }], a: 0 },
      { en: "In which direction does traffic move in a roundabout?", es: "¿En qué dirección circula el tráfico en una rotonda?",
        o: [{ en: "Counterclockwise", es: "En contra de las manecillas del reloj" }, { en: "Clockwise", es: "En el sentido de las manecillas del reloj" }, { en: "Either direction", es: "En cualquier dirección" }, { en: "It depends on the size of the roundabout", es: "Depende del tamaño de la rotonda" }], a: 0 },
      { en: "You are inside a roundabout and a car is waiting to enter. What should you do?", es: "Estás dentro de una rotonda y un carro espera para entrar. ¿Qué debes hacer?",
        o: [{ en: "Keep moving; do not stop inside the roundabout", es: "Seguir; no detenerte dentro de la rotonda" }, { en: "Stop and let the car in", es: "Parar y dejarlo entrar" }, { en: "Change lanes to make room for it", es: "Cambiarte de carril para dejarle espacio" }, { en: "Slow down and wave the car in", es: "Bajar la velocidad y hacerle señas para que entre" }], a: 0 }
    ]
  },
  {
    id: "emerg", ref: "p. 84 y 62",
    t: { es: "Vehículos de emergencia", en: "Emergency vehicles" },
    rule: {
      es: "Si se acerca una ambulancia, un camión de bomberos, una patrulla u otro vehículo de emergencia con sirena o luces, oríllate hacia la orilla más cercana de la vía, detente y quédate ahí hasta que pase, salvo que un policía te indique otra cosa. Si estás en medio de una intersección, sal de ella primero y luego oríllate. No bloquees la intersección. Es ilegal seguir a menos de 500 pies a un camión de bomberos que va a atender una emergencia.",
      en: "When an ambulance, fire truck, police car or other emergency vehicle approaches with a siren or flashing lights, pull over to the closest edge of the road, stop and stay there until it passes, unless a police officer tells you otherwise. If you are in an intersection, clear it first and then pull over. Do not block the intersection. It is against the law to follow a fire truck responding to an emergency closer than 500 feet."
    },
    why: {
      es: "Cada segundo cuenta para quien espera la ambulancia. Además, el conductor del vehículo de emergencia necesita saber qué vas a hacer: orillarte y detenerte es lo más predecible.",
      en: "Every second counts for the person waiting for that ambulance. The emergency driver also needs to know what you will do: pulling over and stopping is the most predictable move."
    },
    sit: {
      es: "Vas por una avenida y oyes una sirena detrás. Pones la direccional, te orillas con cuidado hacia la orilla más cercana y te detienes. No frenas en seco en medio del carril.",
      en: "You are driving on an avenue and hear a siren behind you. You signal, move carefully to the closest edge of the road and stop. You do not slam on the brakes in the middle of the lane."
    },
    world: "",
    q: [
      { en: "An ambulance with its siren on is approaching from behind. You must:", es: "Una ambulancia con la sirena encendida se acerca por detrás. Debes:",
        o: [{ en: "Pull over to the closest edge of the road and stop", es: "Orillarte hacia la orilla más cercana de la vía y detenerte" }, { en: "Speed up to stay ahead of it", es: "Acelerar para ir delante de ella" }, { en: "Stop immediately in your lane", es: "Detenerte de inmediato en tu carril" }, { en: "Slow down but keep driving in your lane", es: "Bajar la velocidad, pero seguir por tu carril" }], a: 0 },
      { en: "You are in the middle of an intersection when you hear a fire truck approaching. What do you do?", es: "Estás en medio de una intersección cuando oyes que se acerca un camión de bomberos. ¿Qué haces?",
        o: [{ en: "Drive through the intersection, then pull over and stop", es: "Terminar de pasar la intersección, luego orillarte y detenerte" }, { en: "Stop where you are in the intersection", es: "Detenerte donde estás, en la intersección" }, { en: "Back up out of the intersection", es: "Salir de la intersección en reversa" }, { en: "Pull to the side, but stay inside the intersection", es: "Orillarte, pero quedarte dentro de la intersección" }], a: 0 },
      { en: "True or false: After a fire truck responding to an emergency passes, you may follow it 300 feet behind to get through traffic.", es: "Verdadero o falso: después de que pasa un camión de bomberos que va a una emergencia, puedes seguirlo a 300 pies para avanzar en el tráfico.",
        o: TF, a: 1 }
    ]
  },
  {
    id: "moveover", ref: "p. 65",
    t: { es: "Ley «Move Over»", en: "Move Over law" },
    rule: {
      es: "La ley Move Over protege a los vehículos detenidos en la orilla de la vía: vehículos de emergencia con las luces encendidas; vehículos de saneamiento o de servicios públicos que están trabajando; grúas que recogen un vehículo; vehículos de mantenimiento o construcción de vías; y cualquier vehículo averiado que tenga las luces de emergencia encendidas, use bengalas o letreros de emergencia, o tenga personas visibles junto a él. En cuanto sea seguro: si hay dos o más carriles en tu sentido, desocupa el carril más cercano al vehículo detenido. Si no puedes cambiarte con seguridad, o si hay un solo carril en tu sentido, baja a 20 mph menos que el límite de velocidad señalizado. Si el límite es 20 mph o menos, baja a 5 mph. Sigue siempre las indicaciones de la policía.",
      en: "The Move Over law protects vehicles stopped on the roadside: emergency vehicles with their lights on; sanitation or utility vehicles doing their work; tow trucks recovering a vehicle; road or bridge maintenance or construction vehicles; and any disabled vehicle that has its hazard lights on, is using emergency flares or signage, or has one or more people visibly present. As soon as it is safe: if there are two or more lanes in your direction, vacate the lane closest to the stopped vehicle. If you cannot move over safely, or if there is only one lane in your direction, slow to 20 mph below the posted speed limit. If the limit is 20 mph or less, slow to 5 mph. Always follow the directions of a police officer."
    },
    why: {
      es: "Hay personas trabajando o esperando a pocos pies del tráfico: policías, paramédicos, operadores de grúa o alguien con una llanta pinchada. Un carril libre o una velocidad menor les da más espacio y a ti más tiempo para reaccionar.",
      en: "People are working or waiting a few feet from traffic: officers, paramedics, tow truck operators or someone with a flat tire. An empty lane or a lower speed gives them more room and gives you more time to react."
    },
    sit: {
      es: "Vas por el carril derecho de una autopista con límite señalizado de 70 mph. Adelante, en la orilla de la vía, hay una patrulla con las luces encendidas. Miras el espejo, pones la direccional, te pasas al carril izquierdo y sigues. Si no pudieras cambiarte de carril con seguridad, bajarías a 50 mph.",
      en: "You are in the right lane of a highway with a posted limit of 70 mph. Ahead, on the shoulder, is a patrol car with its lights on. You check your mirror, signal, move to the left lane and continue. If you could not move over safely, you would slow to 50 mph."
    },
    world: "Las reglas pueden variar entre países. En Florida, desde el 1 de enero de 2024 (ley HB 425 de 2023) la ley Move Over también protege a cualquier vehículo averiado con luces de emergencia, bengalas o letreros de emergencia, o con personas visibles junto a él.",
    q: [
      { en: "On a multi-lane highway, a police car is stopped on the shoulder with its lights flashing. You must:", es: "En una carretera con varios carriles en tu sentido, una patrulla está detenida en la orilla de la vía con las luces encendidas. Debes:",
        o: [{ en: "Move out of the lane closest to it, if it is safe", es: "Desocupar el carril más cercano a ella, si es seguro" }, { en: "Stop behind it", es: "Parar detrás de ella" }, { en: "Keep your lane and your speed", es: "Mantener tu carril y tu velocidad" }, { en: "Slow down by 5 mph and stay in your lane", es: "Bajar 5 mph y seguir en tu carril" }], a: 0 },
      { en: "The speed limit is 55 mph. A disabled car with its hazard lights on is stopped on the shoulder, and you cannot change lanes safely. What speed must you slow to?", es: "El límite es 55 mph. Un carro averiado con las luces de emergencia encendidas está detenido en la orilla de la vía y no puedes cambiar de carril con seguridad. ¿A qué velocidad debes bajar?",
        o: [{ en: "35 mph", es: "35 mph" }, { en: "45 mph", es: "45 mph" }, { en: "50 mph", es: "50 mph" }, { en: "You do not have to slow down for a disabled car", es: "No tienes que bajar la velocidad por un carro averiado" }], a: 0 },
      { en: "The speed limit is 20 mph and you cannot move over for a stopped emergency vehicle. You must slow to:", es: "El límite es 20 mph y no puedes cambiarte de carril ante un vehículo de emergencia detenido. Debes bajar a:",
        o: [{ en: "5 mph", es: "5 mph" }, { en: "10 mph", es: "10 mph" }, { en: "15 mph", es: "15 mph" }, { en: "0 mph (stop)", es: "0 mph (parar)" }], a: 0 }
    ]
  },
  {
    id: "bus", ref: "p. 89",
    t: { es: "Autobús escolar", en: "School buses" },
    rule: {
      es: "Si un autobús escolar se detiene con las luces rojas intermitentes y la señal de PARE extendida, los vehículos de ambos sentidos deben detenerse y esperar hasta que el autobús recoja la señal y los niños estén fuera de la vía. Única excepción: si vas en sentido contrario al autobús en una vía dividida por un espacio sin pavimentar de al menos 5 pies de ancho, un separador elevado o una barrera física, no tienes que detenerte (pero ve con cuidado). Las líneas o marcas pintadas no cuentan como separación. Si vas en el mismo sentido que el autobús, siempre debes detenerte.",
      en: "When a school bus stops with its red lights flashing and its STOP arm out, vehicles in both directions must stop and wait until the bus withdraws the arm and the children are clear of the road. The only exception: if you are traveling in the opposite direction on a highway divided by an unpaved space at least 5 feet wide, a raised median or a physical barrier, you do not have to stop (but be careful). Painted lines or pavement markings do not count as a division. If you are traveling in the same direction as the bus, you must always stop."
    },
    why: {
      es: "Los niños pueden cruzar de repente, y un autobús tapa la vista de lo que pasa detrás. Una barrera física o un espacio ancho sin pavimentar separan a los niños de tu lado de la vía; una línea pintada no.",
      en: "Children may cross suddenly, and a bus blocks the view of what is behind it. A physical barrier or a wide unpaved space separates the children from your side of the road; a painted line does not."
    },
    sit: {
      es: "Avenida de cuatro carriles con un carril central de giro pintado (sin barrera). Un autobús escolar se detiene en el sentido contrario. Tú también te detienes: el carril central pintado no cuenta como separación.",
      en: "A four-lane avenue with a painted center turn lane (no barrier). A school bus stops on the opposite side. You stop too: a painted center lane does not count as a division."
    },
    world: "",
    q: [
      { en: "On a two-lane road, a school bus stops ahead of you with its STOP arm extended. Traffic in which direction must stop?", es: "En una vía de dos carriles, un autobús escolar se detiene delante de ti con la señal de PARE extendida. ¿El tráfico de qué sentido debe detenerse?",
        o: [{ en: "Both directions", es: "Ambos sentidos" }, { en: "Only vehicles behind the bus", es: "Solo los que van detrás del autobús" }, { en: "Only oncoming vehicles", es: "Solo los que vienen de frente" }, { en: "No one, if no children are visible", es: "Nadie, si no se ven niños" }], a: 0 },
      { en: "You are traveling in the opposite direction from a stopped school bus. When are you NOT required to stop?", es: "Vas en sentido contrario a un autobús escolar detenido. ¿Cuándo NO estás obligado a detenerte?",
        o: [{ en: "When the highway is divided by an unpaved space at least 5 feet wide, a raised median or a physical barrier", es: "Cuando la vía está dividida por un espacio sin pavimentar de al menos 5 pies de ancho, un separador elevado o una barrera física" }, { en: "When there is a painted center turn lane", es: "Cuando hay un carril central de giro pintado" }, { en: "When the road has four lanes", es: "Cuando la vía tiene cuatro carriles" }, { en: "When a double yellow line separates you from the bus", es: "Cuando una doble línea amarilla te separa del autobús" }], a: 0 },
      { en: "You stopped for a school bus. When may you move again?", es: "Te detuviste por un autobús escolar. ¿Cuándo puedes volver a avanzar?",
        o: [{ en: "When the STOP arm is withdrawn and the children are clear of the road", es: "Cuando el autobús recoja la señal de PARE y los niños estén fuera de la vía" }, { en: "As soon as the children get off the bus", es: "Apenas los niños se bajen del autobús" }, { en: "As soon as the bus door closes, even if the STOP arm is still out", es: "Apenas se cierre la puerta del autobús, aunque la señal de PARE siga extendida" }, { en: "When the children have reached the sidewalk, even if the STOP arm is still out", es: "Cuando los niños lleguen a la acera, aunque la señal de PARE siga extendida" }], a: 0 }
    ]
  },
  {
    id: "redturn", ref: "p. 51-52 y 88",
    t: { es: "Giro a la derecha en rojo", en: "Right turn on red" },
    rule: {
      es: "En Florida puedes girar a la derecha con luz roja, pero solo después de hacer un alto completo en la línea de pare (o antes del cruce peatonal), ceder el paso a los peatones y a los vehículos, y siempre que no haya un letrero que lo prohíba («NO TURN ON RED»). Según el manual de Florida, con una flecha roja hacia la derecha se aplican las mismas condiciones.",
      en: "In Florida you may turn right on a red light, but only after a complete stop at the stop line (or before the crosswalk), after yielding to pedestrians and traffic, and only if no sign prohibits it (“NO TURN ON RED”). According to the Florida handbook, the same conditions apply to a red right arrow."
    },
    why: {
      es: "Permite que el tráfico avance cuando no viene nadie. Pero quien tiene luz verde es el otro conductor; tú debes esperar tu espacio. Por eso primero te detienes por completo, miras y solo entonces giras.",
      en: "It keeps traffic moving when nobody is coming. But the other driver has the green light; you must wait for a gap. That is why you stop fully, look, and only then turn."
    },
    sit: {
      es: "Semáforo en rojo; quieres girar a la derecha. Te detienes antes de la línea, miras a la izquierda (carros) y a la derecha (peatones y ciclistas). No viene nadie y no hay letrero que lo prohíba: giras.",
      en: "Red light, you want to turn right. You stop before the stop line, look left (cars) and right (pedestrians and bicyclists). Nobody is coming and no sign prohibits it: you turn."
    },
    world: "Las reglas pueden variar entre países. En Florida, puedes girar a la derecha con luz roja, pero solo después de detenerte por completo y ceder el paso; pasar despacio sin detenerte no está permitido.",
    q: [
      { en: "Before turning right on a red light in Florida, you must first:", es: "Antes de girar a la derecha con luz roja en Florida, primero debes:",
        o: [{ en: "Come to a complete stop and yield", es: "Hacer un alto completo y ceder el paso" }, { en: "Slow down to 5 mph", es: "Bajar a 5 mph" }, { en: "Signal and turn if no cars are coming, without stopping", es: "Poner la direccional y girar sin detenerte si no vienen carros" }, { en: "Wait for the green light; it is never allowed", es: "Esperar la luz verde; nunca está permitido" }], a: 0 },
      { en: "When is a right turn on red NOT allowed?", es: "¿Cuándo NO está permitido girar a la derecha con luz roja?",
        o: [{ en: "When a “NO TURN ON RED” sign is posted", es: "Cuando hay un letrero «NO TURN ON RED»" }, { en: "At night", es: "De noche" }, { en: "When it is raining", es: "Cuando llueve" }, { en: "When the cross street has more than two lanes", es: "Cuando la calle que cruza tiene más de dos carriles" }], a: 0 },
      { en: "True or false: When turning right on red, you have the right-of-way over pedestrians in the crosswalk.", es: "Verdadero o falso: al girar a la derecha con luz roja, tienes el derecho de paso sobre los peatones del cruce peatonal.",
        o: TF, a: 1 }
    ]
  },
  {
    id: "drive", ref: "p. 62 y 88",
    t: { es: "Salir de una entrada o callejón", en: "Driveways and alleys" },
    rule: {
      es: "Quien sale de una entrada de garaje, un callejón, un estacionamiento o una vía privada debe detenerse antes de pasar por la acera y ceder el paso a los peatones, a los ciclistas y a los vehículos que ya van por la calle. Si no hay acera, detente en el punto más cercano a la calle desde donde puedas ver el tráfico. También cede el paso si entras a una vía pavimentada desde una vía sin pavimentar.",
      en: "A driver leaving a driveway, alley, parking lot or private road must stop before crossing the sidewalk and yield to pedestrians, bicyclists and vehicles already on the street. If there is no sidewalk, stop at the point closest to the street where you can see traffic. Also yield when you enter a paved road from an unpaved road."
    },
    why: {
      es: "Los que van por la calle no esperan que salga alguien de un lado, y a veces ni lo ven. Quien entra a la vía es el que debe esperar un espacio.",
      en: "Drivers on the street do not expect someone to pull out from the side and sometimes cannot even see them. The driver entering the road is the one who must wait for a gap."
    },
    sit: {
      es: "Sales del estacionamiento de un supermercado. Te detienes antes de la acera (pasa un niño en bicicleta), luego avanzas hasta ver la calle y esperas a que no venga ningún carro.",
      en: "You are leaving a supermarket parking lot. You stop before the sidewalk (a child on a bicycle goes by), then pull forward until you can see the street and wait until no cars are coming."
    },
    world: "",
    q: [
      { en: "You are pulling out of a driveway onto a street. Who must yield?", es: "Sales de una entrada de garaje a la calle. ¿Quién debe ceder el paso?",
        o: [{ en: "You must yield to pedestrians and to vehicles on the street", es: "Tú, a los peatones y a los vehículos de la calle" }, { en: "Vehicles on the street must let you in", es: "Los vehículos de la calle deben dejarte entrar" }, { en: "Pedestrians must wait for you", es: "Los peatones deben esperarte" }, { en: "Vehicles on the street, if you signaled first", es: "Los vehículos de la calle, si pusiste la direccional primero" }], a: 0 },
      { en: "When leaving an alley or parking lot where there is a sidewalk, where must you stop first?", es: "Al salir de un callejón o estacionamiento donde hay acera, ¿dónde debes detenerte primero?",
        o: [{ en: "Before the sidewalk", es: "Antes de la acera" }, { en: "At the edge of the street, after crossing the sidewalk", es: "En el borde de la calle, después de cruzar la acera" }, { en: "On the sidewalk", es: "Sobre la acera" }, { en: "Only where there is a stop sign", es: "Solo donde haya una señal de PARE" }], a: 0 },
      { en: "True or false: A driver entering a paved road from an unpaved road has the right-of-way.", es: "Verdadero o falso: el conductor que entra a una vía pavimentada desde una vía sin pavimentar tiene el derecho de paso.",
        o: TF, a: 1 }
    ]
  }
];

// Glosario: término como sale en el examen, traducción, significado y ejemplo.
const GLOSSARY = [
  { en: "right-of-way", es: "derecho de paso", d: "La prioridad para pasar primero. La ley no se la da a nadie: indica quién debe cederla.", x: "You must yield the right-of-way to pedestrians." },
  { en: "yield", es: "ceder el paso", d: "Bajar la velocidad o detenerte, si hace falta, para dejar pasar primero a otros vehículos o peatones.", x: "Yield to traffic already in the roundabout." },
  { en: "intersection", es: "intersección", d: "Lugar donde se encuentran o se cruzan dos o más calles.", x: "Do not block the intersection." },
  { en: "four-way stop", es: "pare de cuatro vías", d: "Intersección donde las cuatro entradas tienen señal de PARE.", x: "At a four-way stop, the first vehicle to stop goes first." },
  { en: "complete stop", es: "alto completo", d: "Detener el carro del todo: las llantas dejan de girar. Ir muy despacio no cuenta.", x: "Come to a complete stop before turning right on red." },
  { en: "stop line", es: "línea de pare", d: "Línea blanca ancha pintada antes de la intersección o del cruce peatonal; debes detenerte antes de ella.", x: "Stop before the stop line." },
  { en: "crosswalk", es: "cruce peatonal", d: "Parte de la vía por donde cruzan los peatones. Puede estar marcado con líneas blancas o no estar marcado: en una intersección, la continuación de las aceras a través de la calle también es un cruce peatonal.", x: "Yield to pedestrians in the crosswalk." },
  { en: "unmarked crosswalk", es: "cruce peatonal no marcado", d: "Cruce peatonal sin líneas pintadas, en una intersección. Debes ceder el paso a los peatones igual que en uno marcado.", x: "Yield to pedestrians in marked and unmarked crosswalks." },
  { en: "pedestrian", es: "peatón", d: "Persona que va a pie.", x: "A pedestrian is crossing the street." },
  { en: "white cane", es: "bastón blanco", d: "Bastón blanco (o blanco con punta roja) que usan personas ciegas o con baja visión. Si una persona cruza con él, debes detenerte por completo.", x: "Stop for a pedestrian with a white cane." },
  { en: "guide dog", es: "perro guía", d: "Perro entrenado que guía a una persona ciega o con baja visión. Si una persona cruza con él, debes detenerte por completo.", x: "Stop for a pedestrian with a guide dog." },
  { en: "oncoming traffic", es: "vehículos que vienen de frente", d: "Los vehículos que vienen en sentido contrario, hacia ti.", x: "Yield to oncoming traffic when turning left." },
  { en: "roundabout", es: "rotonda", d: "Intersección circular sin semáforo, donde se circula en un solo sentido, en contra de las manecillas del reloj.", x: "Slow down before entering the roundabout." },
  { en: "counterclockwise", es: "en contra de las manecillas del reloj", d: "Dirección opuesta a la de las agujas del reloj.", x: "Traffic moves counterclockwise." },
  { en: "emergency vehicle", es: "vehículo de emergencia", d: "Ambulancia, camión de bomberos, patrulla u otro vehículo autorizado que usa sirena o luces de emergencia.", x: "Pull over for an emergency vehicle." },
  { en: "pull over", es: "orillarse", d: "Mover el carro hacia el borde de la vía y detenerse.", x: "Pull over to the closest edge of the road." },
  { en: "move over", es: "cambiarse de carril (dejar libre)", d: "En la ley Move Over: desocupar el carril más cercano a un vehículo detenido en la orilla de la vía, cuando sea seguro.", x: "Move over for stopped emergency vehicles." },
  { en: "shoulder", es: "orilla de la vía", d: "Franja al lado de los carriles. No es un carril para circular.", x: "A tow truck is stopped on the shoulder." },
  { en: "tow truck", es: "grúa", d: "Camión que remolca o carga vehículos averiados o chocados.", x: "Slow down for a tow truck on the shoulder." },
  { en: "hazard lights", es: "luces de emergencia", d: "Todas las direccionales parpadeando a la vez. Avisan de un peligro o de un vehículo detenido.", x: "The disabled car has its hazard lights on." },
  { en: "speed limit", es: "límite de velocidad", d: "Velocidad máxima permitida, en millas por hora (mph). Si las condiciones lo exigen, debes ir más despacio.", x: "Slow to 20 mph below the speed limit." },
  { en: "mph", es: "millas por hora", d: "Unidad de velocidad en EE. UU. 1 milla ≈ 1.6 km. 60 mph ≈ 97 km/h.", x: "The speed limit is 55 mph." },
  { en: "lane", es: "carril", d: "Cada franja de la vía por la que circula una fila de vehículos.", x: "Change lanes only when it is safe." },
  { en: "school bus", es: "autobús escolar", d: "Autobús, normalmente amarillo, que transporta estudiantes.", x: "Stop for a school bus with flashing red lights." },
  { en: "STOP arm", es: "señal de PARE del autobús", d: "Letrero de PARE que el autobús escolar extiende por el lado izquierdo cuando se detiene.", x: "Wait until the STOP arm is withdrawn." },
  { en: "median", es: "separador", d: "Franja o espacio que separa los dos sentidos de una vía. Puede ser de pasto, de concreto elevado o solo pintado.", x: "An unpaved median at least 5 feet wide." },
  { en: "raised barrier", es: "barrera elevada", d: "Barrera física, como un muro o un separador de concreto elevado, que divide los dos sentidos de la vía.", x: "The highway is divided by a raised barrier." },
  { en: "unpaved", es: "sin pavimentar", d: "De tierra, pasto o grava, sin asfalto ni concreto.", x: "Entering from an unpaved road, you must yield." },
  { en: "driveway", es: "entrada de garaje", d: "Camino corto y privado que conecta una casa o un negocio con la calle.", x: "Yield when leaving a driveway." },
  { en: "alley", es: "callejón", d: "Calle angosta entre edificios o detrás de ellos.", x: "Stop before the sidewalk when leaving an alley." },
  { en: "sidewalk", es: "acera", d: "Camino para peatones al lado de la calle.", x: "Stop before the sidewalk." },
  { en: "traffic signal", es: "semáforo", d: "Luces roja, amarilla y verde (y a veces flechas) que controlan el tráfico en una intersección.", x: "If a traffic signal is out, treat the intersection as a four-way stop." },
  { en: "power outage", es: "corte de luz", d: "Cuando se va la electricidad.", x: "The signal is dark because of a power outage." },
  { en: "bicyclist", es: "ciclista", d: "Persona que va en bicicleta. En la vía, en general tiene los mismos derechos y deberes que el conductor de un vehículo.", x: "Yield to pedestrians and bicyclists." },
  { en: "signal", es: "poner la direccional / señalizar", d: "Avisar con la direccional que vas a girar, cambiar de carril u orillarte.", x: "Signal before you exit the roundabout." }
];
