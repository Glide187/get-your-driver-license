// Etapa "Compartir la vía": ciclistas, motos, camiones, cortejos y la policía.
// Datos comprobados el 2026-12-01 contra el Official Florida Driver License Handbook, rev. 08/2023 (p. 75-76 y 81-87).
// Textos, ejemplos y dibujos propios. Se carga después de maniobras.js.

const STAGE_V = [
  {
    id: "v_bike3", ref: "p. 81",
    t: { es: "Ciclistas: tres pies de distancia", en: "Passing bicyclists" },
    rule: {
      es: "En Florida la bicicleta es legalmente un vehículo, con los mismos derechos y deberes que un carro. Para pasar a un ciclista debe dejarle por lo menos tres pies de espacio (casi un metro) y bajar la velocidad. En una vía de dos carriles, páselo como pasaría a un vehículo lento: solo cuando sea seguro. No lo siga pegado y evite pitarle: lo puede asustar y hacerlo caer.",
      en: "In Florida the bicycle is legally defined as a vehicle, with the same rights and responsibilities as a motor vehicle. Florida law requires that you give bicyclists a minimum of three feet of clearance and use caution and slow speed when passing them. On a two-lane road, pass a bicyclist as you would a slow-moving vehicle, and only when it is safe. Do not follow a bicyclist too closely, and avoid honking your horn and startling a bicyclist."
    },
    why: { es: "Un ciclista se mueve de lado sin avisar: esquiva un hueco, lo empuja el viento de su carro. Tres pies es el espacio que necesita para tambalearse sin que usted lo toque." },
    sit: { es: "Va por una calle de dos sentidos detrás de un ciclista. Viene un carro de frente. No se mete a pasarlo rozándolo: baja la velocidad, espera a que el otro carro pase y entonces lo pasa abriéndose bien." },
    world: "En muchos países la bicicleta «va por donde pueda» y el carro manda. Aquí el ciclista tiene los mismos derechos que usted sobre el carril.",
    q: [
      Q4("When passing a bicyclist, Florida law requires a minimum clearance of:", "Al pasar a un ciclista, la ley de Florida exige un espacio mínimo de:", [["Three feet", "Tres pies"], ["One foot", "Un pie"], ["Six inches", "Seis pulgadas"], ["Ten feet", "Diez pies"]]),
      Q4("In Florida, a bicycle is legally defined as:", "En Florida, una bicicleta se define legalmente como:", [["A vehicle", "Un vehículo"], ["A pedestrian", "Un peatón"], ["A toy", "Un juguete"], ["A motorcycle", "Una motocicleta"]]),
      { en: "True or false: You should honk your horn when you pass close to a bicyclist to warn them.", es: "Verdadero o falso: debe tocar la bocina al pasar cerca de un ciclista para avisarle.", o: TF, a: 1 }
    ]
  },
  {
    id: "v_bikelane", ref: "p. 81",
    t: { es: "El carril de bicicletas", en: "Bike lanes" },
    rule: {
      es: "Si tiene que cruzar un carril de bicicletas para girar, ceda el paso al ciclista y gire detrás de él, nunca cerrándole el paso. En los cruces, suponga que el ciclista sigue derecho, a menos que haga una señal. El ciclista puede usar todo el carril cuando es muy angosto para compartirlo con un carro, para girar a la izquierda o para esquivar un obstáculo. Antes de abrir la puerta, mire que no venga uno por detrás.",
      en: "When you must cross into a bike lane to make a turn, yield to any bicyclist and make your turn behind the bicyclist. At intersections, assume bicyclists are traveling straight unless they signal otherwise. A bicyclist may use the full lane when the lane is too narrow for a car and a bicycle to share, when making a left turn, or to avoid hazards. Before opening a car door, check for bicyclists who may be approaching from behind."
    },
    why: { es: "El choque más común con ciclistas es el «gancho a la derecha»: el carro lo pasa y enseguida gira frente a él. El ciclista no puede frenar a tiempo y se estrella contra la puerta." },
    sit: { es: "Va a girar a la derecha en la esquina. Por el carril de bicicletas, a su derecha, viene un ciclista un poco más atrás. Pone la direccional, lo deja pasar y gira detrás de él." },
    world: "",
    q: [
      Q4("When you must cross a bike lane to make a turn, you should:", "Cuando tiene que cruzar un carril de bicicletas para girar, debe:", [["Yield to any bicyclist and make your turn behind the bicyclist", "Ceder al ciclista y girar detrás de él"], ["Speed up and turn in front of the bicyclist", "Acelerar y girar delante del ciclista"], ["Honk so the bicyclist stops", "Pitar para que el ciclista pare"], ["Drive in the bike lane for one block", "Manejar una cuadra por el carril de bicicletas"]]),
      Q4("A bicyclist may use the full lane when:", "Un ciclista puede usar todo el carril cuando:", [["The lane is too narrow for a car and a bicycle to share safely", "El carril es muy angosto para compartirlo con un carro"], ["Never; bicycles must stay on the sidewalk", "Nunca; las bicicletas van por la acera"], ["Only at night", "Solo de noche"], ["Only on limited access highways", "Solo en autopistas"]]),
      Q4("At an intersection, you should assume a bicyclist is:", "En un cruce, debe suponer que un ciclista:", [["Traveling straight unless they signal otherwise", "Sigue derecho, a menos que haga una señal"], ["Going to turn right", "Va a girar a la derecha"], ["Going to stop for you", "Va a parar por usted"], ["Going to turn left", "Va a girar a la izquierda"]])
    ]
  },
  {
    id: "v_moto", ref: "p. 85-87",
    t: { es: "Motos", en: "Motorcycles" },
    rule: {
      es: "La moto tiene derecho a todo el carril: no intente compartirlo con ella ni pasarla dentro del mismo carril. Déjele más de cuatro segundos de distancia, porque puede frenar más rápido que un carro y muchas veces baja la velocidad sin que se le encienda la luz de freno. Una moto parece más lejos y más lenta de lo que está: mire dos veces antes de girar o cambiar de carril, y ponga siempre la direccional.",
      en: "A motorcyclist is entitled to the entire lane: you must not attempt to share a lane with a motorcycle. Maintain more than a four-second buffer behind a motorcyclist, because motorcycles can stop more quickly than other vehicles and often slow down without activating the brake light. Motorcycles may appear to be much farther away than they really are: look carefully before pulling into an intersection or changing lanes, and use your turn signals."
    },
    why: { es: "Una moto ocupa poco en su vista, y por eso el cerebro la calcula lejos. La mayoría de los choques entre carro y moto son de un carro que giró a la izquierda frente a una moto que «no vio» o que «venía lejos»." },
    sit: { es: "Va a girar a la izquierda. Ve una moto de frente y le parece que alcanza. Espera igual: llega mucho antes de lo que parecía. Con las motos, si duda, no gire." },
    world: "Aquí las motos no pueden pasar entre los carros ni compartir carril, y usted tampoco puede meterse al carril de una moto «porque cabe».",
    q: [
      Q4("A motorcyclist is entitled to:", "Un motociclista tiene derecho a:", [["The entire lane", "Todo el carril"], ["Half of the lane", "La mitad del carril"], ["Only the shoulder", "Solo la orilla"], ["The space between lanes", "El espacio entre carriles"]]),
      Q4("How much following distance should you keep behind a motorcycle?", "¿Cuánta distancia debe dejar detrás de una moto?", [["More than four seconds", "Más de cuatro segundos"], ["One second", "Un segundo"], ["Two seconds", "Dos segundos"], ["One car length", "El largo de un carro"]]),
      { en: "True or false: A motorcycle may appear to be much farther away than it really is.", es: "Verdadero o falso: una moto puede parecer mucho más lejos de lo que realmente está.", o: TF, a: 0 }
    ]
  },
  {
    id: "v_nozone", ref: "p. 82",
    t: { es: "Camiones: los puntos ciegos", en: "Trucks and the No Zone" },
    rule: {
      es: "Los camiones y buses grandes tienen puntos ciegos enormes adelante, atrás y a los dos lados: se llaman «No Zone». Si usted está ahí, el conductor no lo ve. No vaya pegado detrás. Si para detrás de uno en una subida, deje espacio: puede irse hacia atrás al arrancar. De noche, no le ponga luces altas: rebotan en sus espejos y lo encandilan.",
      en: "Commercial motor vehicles such as semi-trucks and buses have large blind spots in front, behind and on both sides: the No Zone. Other vehicles are hidden from view if they are in the No Zone. Do not tailgate. If you are stopped behind a truck on an upgrade, leave space in case it drifts back when it starts to move. Do not use high beam headlights when following a truck at night; bright lights will blind the driver when they reflect off the large side mirrors."
    },
    why: { es: "La regla práctica: si usted no puede ver los espejos del camión, él no puede verlo a usted. Y un camión cargado necesita mucha más distancia que un carro para frenar." },
    sit: { es: "Va por la autopista al lado de un camión, justo a la altura de su remolque. Ahí él no lo ve. O acelera para pasarlo del todo, o se queda atrás donde vea sus espejos. Al lado, nunca." },
    world: "",
    q: [
      Q4("The No Zone of a commercial motor vehicle is:", "La «No Zone» de un vehículo comercial es:", [["Its large blind spots in front, behind and on both sides", "Sus puntos ciegos grandes adelante, atrás y a los dos lados"], ["A lane where trucks cannot drive", "Un carril donde no pueden ir camiones"], ["A parking area for trucks", "Un estacionamiento para camiones"], ["The space inside the cab", "El espacio dentro de la cabina"]]),
      Q4("When following a truck at night, you should:", "Al ir detrás de un camión de noche, debe:", [["Not use your high beam headlights", "No usar las luces altas"], ["Use high beams so the driver sees you", "Usar luces altas para que lo vea"], ["Turn your headlights off", "Apagar las luces"], ["Follow closely to see better", "Ir pegado para ver mejor"]]),
      Q4("You are stopped behind a truck on an upgrade. You should:", "Está detenido detrás de un camión en una subida. Debe:", [["Leave space in case the truck drifts back when it starts to move", "Dejar espacio por si el camión se va hacia atrás al arrancar"], ["Stop as close as possible", "Parar lo más cerca posible"], ["Honk so the driver knows you are there", "Pitar para que sepa que está ahí"], ["Pass on the shoulder", "Pasarlo por la orilla"]])
    ]
  },
  {
    id: "v_truckturn", ref: "p. 84",
    t: { es: "Camiones: cuando giran y cuando los pasa", en: "Trucks: wide turns and passing" },
    rule: {
      es: "Un camión muchas veces tiene que abrirse hacia la izquierda para poder girar a la derecha. Nunca se meta entre el camión y el bordillo: no lo ve. Para pasar un camión, hágalo por la izquierda y rápido, para no quedarse en su punto ciego, y no vuelva a su carril hasta ver la cabina completa en su espejo. No cruce por detrás de un camión que está dando reversa.",
      en: "Trucks often need to swing wide to the left in order to make a right turn. Do not drive between the truck and the curb: the driver will not be able to see you. Pass trucks on the left side for maximum visibility and complete your pass as quickly as possible so you do not remain in the blind spot. Be sure you can see the cab in your rear-view mirror before completing your pass. Never cross behind a truck that is backing up."
    },
    why: { es: "El remolque corta la esquina por dentro: las ruedas de atrás pasan mucho más cerca del bordillo que la cabina. El hueco que usted ve a la derecha desaparece en segundos." },
    sit: { es: "Semáforo. Un camión con la direccional derecha está corrido hacia la izquierda y deja un hueco junto al bordillo. No se mete ahí: ese hueco es por donde va a pasar el remolque." },
    world: "",
    q: [
      Q4("A large truck signaling a right turn swings wide to the left. You should:", "Un camión grande con la direccional derecha se abre hacia la izquierda. Usted debe:", [["Not drive between the truck and the curb", "No meterse entre el camión y el bordillo"], ["Pass on the right before it turns", "Pasarlo por la derecha antes de que gire"], ["Honk and move into the gap", "Pitar y meterse en el hueco"], ["Stay right next to its trailer", "Quedarse al lado de su remolque"]]),
      Q4("After passing a truck, before returning to your lane be sure you can see:", "Después de pasar un camión, antes de volver a su carril asegúrese de ver:", [["The cab in your rear-view mirror", "La cabina en su espejo retrovisor"], ["Only its headlights", "Solo sus luces"], ["The driver waving", "Al conductor saludando"], ["Nothing; return immediately", "Nada; vuelva de inmediato"]]),
      Q4("On which side should you pass a commercial motor vehicle?", "¿Por cuál lado debe pasar a un vehículo comercial?", [["On the left side", "Por la izquierda"], ["On the right side", "Por la derecha"], ["On the shoulder", "Por la orilla"], ["Either side is the same", "Da igual"]])
    ]
  },
  {
    id: "v_funeral", ref: "p. 84",
    t: { es: "Cortejos fúnebres", en: "Funeral processions" },
    rule: {
      es: "Conductores, ciclistas y peatones deben ceder el paso a un cortejo fúnebre. Cuando el primer carro del cortejo entra a un cruce, los demás pueden seguirlo aunque el semáforo cambie a rojo para ellos. Se reconocen porque van en fila con las luces encendidas o con las luces de emergencia parpadeando. No se meta en medio de la fila ni la corte.",
      en: "Motorists, bicyclists and pedestrians must yield the right-of-way to funeral processions. When the funeral lead vehicle enters an intersection, the remaining vehicles in the procession may follow through the intersection regardless of any traffic control devices. Vehicles in the procession have their headlights on or use flashing hazard lights as a signal to others not to drive between the funeral procession."
    },
    why: { es: "La fila tiene que llegar junta: muchos no conocen el camino y siguen al de adelante. Además es una norma de respeto que aquí es ley." },
    sit: { es: "Su semáforo cambia a verde, pero por la otra calle sigue pasando una fila de carros con las luces encendidas. Espera a que pase el último, aunque tenga verde." },
    world: "En muchos países esto es solo cortesía. En Florida es una regla de derecho de paso y sale en el examen.",
    q: [
      Q4("When the lead vehicle of a funeral procession enters an intersection, the other vehicles in the procession:", "Cuando el primer vehículo de un cortejo fúnebre entra a un cruce, los demás vehículos del cortejo:", [["May follow through the intersection regardless of traffic control devices", "Pueden seguirlo sin importar el semáforo o las señales"], ["Must stop at every red light", "Deben parar en cada luz roja"], ["Must pull over", "Deben orillarse"], ["Must turn around", "Deben devolverse"]]),
      { en: "True or false: If your light turns green, you may drive between the vehicles of a funeral procession.", es: "Verdadero o falso: si su semáforo cambia a verde, puede pasar entre los vehículos de un cortejo fúnebre.", o: TF, a: 1 },
      Q4("Vehicles in a funeral procession show they are part of it by:", "Los vehículos de un cortejo fúnebre muestran que hacen parte de él:", [["Having their headlights on or using flashing hazard lights", "Con las luces encendidas o las luces de emergencia parpadeando"], ["Honking continuously", "Pitando todo el tiempo"], ["Driving in the left lane only", "Yendo solo por el carril izquierdo"], ["Driving with the doors open", "Yendo con las puertas abiertas"]])
    ]
  },
  {
    id: "v_police", ref: "p. 75-76",
    t: { es: "Si lo para la policía", en: "Being stopped by law enforcement" },
    rule: {
      es: "Si ve luces de policía detrás: ponga la direccional y oríllese apenas sea seguro. Apague el motor y la música. Quédese dentro del carro, con las manos sobre el volante o a la vista. De noche, encienda la luz interior. Baje la ventana y espere a que el agente le pida los documentos antes de buscarlos: licencia, seguro y registro. Si no está de acuerdo, no discuta ahí; se reclama después en la corte. Firmar la multa no es aceptar la culpa, pero negarse a firmarla puede terminar en arresto.",
      en: "When you see emergency lights behind you: activate your turn signal and pull off to the side of the roadway as soon as it is safe. Turn off your engine and any audio devices. Stay in your vehicle, with your hands on the steering wheel or in a visible location. At night, turn on your interior lights. Lower the window and wait for the officer's instructions before reaching for your driver license, proof of insurance and vehicle registration. If you disagree, do not argue; you may contest the decision in court. Your signature on a traffic ticket is not an admission of guilt; however, refusing to sign may result in your arrest."
    },
    why: { es: "El agente se acerca a un carro sin saber quién va adentro. Manos a la vista y movimientos lentos y avisados le quitan el susto a los dos, y la parada dura dos minutos." },
    sit: { es: "De noche ve las luces azules detrás. Direccional, se orilla en un sitio iluminado, apaga, enciende la luz de adentro y deja las manos en el volante. Cuando el agente pide la licencia, dice «está en la guantera, la voy a sacar» y entonces la busca." },
    world: "En muchos países lo normal es bajarse del carro y caminar hacia el policía. Aquí es al revés: bajarse sin que se lo pidan se ve como una amenaza.",
    q: [
      Q4("When you see emergency lights behind you for a traffic stop, you should:", "Cuando ve luces de emergencia detrás para una parada de tránsito, debe:", [["Signal and pull off to the side of the road as soon as it is safe", "Poner la direccional y orillarse apenas sea seguro"], ["Speed up to find a better place", "Acelerar para buscar un mejor sitio"], ["Stop immediately in your lane", "Parar de inmediato en su carril"], ["Get out and walk to the officer", "Bajarse y caminar hacia el agente"]]),
      Q4("During a traffic stop, you should keep your hands:", "Durante una parada de tránsito, debe mantener las manos:", [["On the steering wheel or in a visible location", "Sobre el volante o a la vista"], ["In your pockets", "En los bolsillos"], ["Under the seat looking for your documents", "Debajo del asiento buscando los documentos"], ["Outside the window", "Fuera de la ventana"]]),
      { en: "True or false: Signing a traffic ticket means you admit you are guilty.", es: "Verdadero o falso: firmar una multa de tránsito significa que usted acepta que es culpable.", o: TF, a: 1 }
    ]
  }
];

Object.assign(LESSON, {
  v_bike3: { hook: { q: "Va detrás de un ciclista en una calle de dos sentidos y viene un carro de frente. ¿Qué hace?", o: ["Espero detrás y lo paso cuando pueda abrirme bien", "Lo paso ya, rozándolo: es angosto", "Le pito para que se orille"] }, tip: "Tres pies: que le quepa un brazo estirado, y más.", scene: { t: "lines", c: "yb", items: [["car", 60, 180, 90, "you", "Usted"], ["bike", 150, 192], ["car", 240, 120, 270, "other"]] }, sceneFull: { t: "lines", c: "yb", items: [["car", 60, 180, 90, "you", "Usted"], ["bike", 150, 194], ["arrow", "M84,180 Q110,180 122,150 H190 Q214,150 236,176", "you"], ["txt", 150, 172, "3 pies"]] } },
  v_bikelane: { hook: { q: "Va a girar a la derecha. Por el carril de bicicletas viene un ciclista un poco más atrás. ¿Qué hace?", o: ["Lo dejo pasar y giro detrás de él", "Giro rápido antes de que llegue", "Giro: él tiene que frenar"] }, tip: "Primero la bici, después mi giro.", scene: { t: "cross", items: [["car", 164, 232, 0, "you", "Usted"], ["bike", 186, 262]] }, sceneFull: { t: "cross", items: [["car", 164, 244, 0, "you", "Usted"], ["bike", 186, 214], ["arrow", "M186,202 V70", "other"], ["txt", 238, 218, "él primero"]] } },
  v_moto: { hook: { q: "Va a girar a la izquierda. Viene una moto de frente y le parece que está lejos. ¿Qué hace?", o: ["Espero: las motos están más cerca de lo que parecen", "Giro: alcanzo de sobra", "Giro despacio para que ella frene"] }, tip: "Con una moto, mire dos veces. Si duda, espere.", scene: { t: "cross", items: [["light", 207, 207, "g"], ["car", 170, 238, 0, "you", "Usted"], ["bike", 130, 60]] }, sceneFull: { t: "cross", items: [["light", 207, 207, "g"], ["car", 170, 238, 0, "you", "Usted"], ["bike", 130, 60], ["arrow", "M130,74 V236", "other"], ["txt", 82, 60, "moto"]] } },
  v_nozone: { hook: { q: "Va por la autopista al lado de un camión, a la altura del remolque. ¿El conductor lo ve?", o: ["No: estoy en su punto ciego", "Sí: tiene espejos grandes", "Sí, si llevo las luces encendidas"] }, tip: "Si no veo sus espejos, él no me ve.", scene: { t: "hwy", items: [["car", 190, 120, 90, "truck"], ["car", 150, 160, 90, "you", "Usted"]] }, sceneFull: { t: "hwy", items: [["car", 190, 120, 90, "truck"], ["car", 150, 160, 90, "you", "Usted"], ["txt", 226, 164, "No Zone"]] } },
  v_truckturn: { hook: { q: "En el semáforo, un camión con la direccional derecha está corrido hacia la izquierda y deja un hueco junto al bordillo. ¿Se mete en el hueco?", o: ["No: por ahí va a pasar el remolque", "Sí: me lo está dejando", "Sí, si es rápido"] }, tip: "Hueco junto a un camión que gira = trampa.", scene: { t: "cross", items: [["car", 152, 236, 0, "truck"]] }, sceneFull: { t: "cross", items: [["car", 152, 236, 0, "truck"], ["arrow", "M152,200 Q146,150 238,170", "other"], ["txt", 230, 232, "aquí no"]] } },
  v_funeral: { hook: { q: "Su semáforo cambia a verde, pero por la otra calle sigue pasando una fila de carros con las luces encendidas. ¿Qué hace?", o: ["Espero a que pase toda la fila", "Paso: tengo verde", "Me meto entre dos carros con cuidado"] }, tip: "Fila con luces encendidas: no se corta.", scene: { t: "cross", items: [["light", 207, 207, "g"], ["car", 170, 240, 0, "you", "Usted"], ["car", 60, 170, 90, "other"], ["car", 130, 170, 90, "other"], ["car", 240, 170, 90, "other"]] } },
  v_police: { hook: { q: "De noche ve luces de policía detrás. Se orilla y para. ¿Qué hace mientras llega el agente?", o: ["Me quedo adentro con las manos en el volante", "Me bajo y camino hacia la patrulla", "Busco rápido los papeles en la guantera"] }, tip: "Orillo, apago, luz adentro, manos al volante.", scene: { t: "hwy", items: [["car", 70, 197, 90, "pol"], ["car", 170, 197, 90, "you", "Usted"]] } }
});

GLOSSARY.push(
  { m: "mv", en: "clearance", es: "espacio libre / distancia", d: "El espacio que se deja entre su carro y otra cosa.", x: "Give bicyclists three feet of clearance." },
  { m: "mv", en: "bike lane", es: "carril de bicicletas", d: "Carril reservado para bicicletas, marcado con línea blanca.", x: "Yield before crossing a bike lane." },
  { m: "mv", en: "startling", es: "asustar", d: "Dar un susto repentino.", x: "Avoid startling a bicyclist with your horn." },
  { m: "mv", en: "horn", es: "bocina / pito", d: "El aparato del carro que hace ruido para avisar.", x: "Avoid honking your horn at a bicyclist." },
  { m: "mv", en: "motorcycle", es: "motocicleta", d: "Vehículo de dos ruedas con motor.", x: "A motorcycle is entitled to the entire lane." },
  { m: "mv", en: "entitled", es: "tener derecho a", d: "Que algo le corresponde por ley.", x: "The motorcyclist is entitled to the entire lane." },
  { m: "mv", en: "brake light", es: "luz de freno", d: "Luz roja de atrás que se enciende al frenar.", x: "Motorcycles often slow down without the brake light." },
  { m: "mv", en: "commercial motor vehicle", es: "vehículo comercial (camión o bus grande)", d: "Camiones de carga y buses. En el manual se abrevia CMV.", x: "Stay out of the No Zone of a commercial motor vehicle." },
  { m: "mv", en: "No Zone", es: "punto ciego de un camión", d: "Las zonas alrededor de un camión donde el conductor no ve.", x: "Stay out of the No Zone." },
  { m: "mv", en: "tailgate", es: "ir pegado", d: "Manejar demasiado cerca del vehículo de adelante.", x: "Do not tailgate a truck." },
  { m: "mv", en: "upgrade", es: "subida", d: "Tramo de la vía que va hacia arriba.", x: "Leave space behind a truck on an upgrade." },
  { m: "mv", en: "high beam", es: "luces altas", d: "Las luces delanteras fuertes, para ver lejos.", x: "Do not use high beam headlights behind a truck." },
  { m: "mv", en: "swing wide", es: "abrirse para girar", d: "Tomar el giro por fuera, ocupando otro carril.", x: "Trucks swing wide to the left to turn right." },
  { m: "mv", en: "cab", es: "cabina", d: "La parte delantera del camión, donde va el conductor.", x: "Be sure you can see the cab in your mirror." },
  { m: "mv", en: "funeral procession", es: "cortejo fúnebre", d: "Fila de carros que acompaña un entierro.", x: "Yield to a funeral procession." },
  { m: "mv", en: "traffic control devices", es: "semáforos y señales", d: "Todo lo que controla el tráfico: semáforos, señales, marcas.", x: "Regardless of any traffic control devices." },
  { m: "mv", en: "law enforcement", es: "la policía / las autoridades", d: "Agentes de policía, sheriff o patrulla de carreteras.", x: "Cooperate with law enforcement." },
  { m: "mv", en: "traffic stop", es: "parada de tránsito", d: "Cuando un agente hace detener un vehículo.", x: "Stay calm during a traffic stop." },
  { m: "mv", en: "officer", es: "agente / oficial", d: "El policía.", x: "Wait for the officer's instructions." },
  { m: "mv", en: "proof of insurance", es: "prueba de seguro", d: "El documento que muestra que el carro está asegurado.", x: "The officer will ask for proof of insurance." },
  { m: "mv", en: "vehicle registration", es: "registro del vehículo", d: "El documento que muestra a nombre de quién está el carro.", x: "Keep your vehicle registration in the car." },
  { m: "mv", en: "traffic ticket", es: "multa / citación de tránsito", d: "El papel que entrega el agente por una infracción.", x: "Signing a traffic ticket is not an admission of guilt." },
  { m: "mv", en: "admission of guilt", es: "aceptar la culpa", d: "Reconocer que uno cometió la falta.", x: "Your signature is not an admission of guilt." }
);

CONCEPTS.push(...STAGE_V);
MODULES.push({ id: "mv", t: { es: "Compartir la vía", en: "Sharing the road" }, intro: "La calle no es solo de los carros: ciclistas, motos, camiones, cortejos y la policía. Cómo portarse con cada uno.", ids: STAGE_V.map(c => c.id), stamp: { icon: "🚲", name: "Comparte la vía", msg: "¡Qué bien! Ya sabe convivir con ciclistas, motos y camiones. Eso lo hace mejor conductor que muchos con años de licencia." } });
