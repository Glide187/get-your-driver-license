// Etapa "Compartir la vía": ciclistas, motos, camiones, cortejos y la policía.
// Datos comprobados el 2026-12-01 contra el Official Florida Driver License Handbook, rev. 08/2023 (p. 75-76 y 81-87).
// Revisado el 2026-12-02 contra los estatutos 316.083, 316.1974 y 316.209 (2025). Notas: revision/notas-compartir-emergencias.md
// Textos, ejemplos e ilustraciones propios. Se carga después de maniobras.js.

const STAGE_V = [
  {
    id: "v_bike3", ref: "p. 81",
    t: { es: "Ciclistas: tres pies de distancia", en: "Passing bicyclists" },
    rule: {
      es: "En Florida la bicicleta es legalmente un vehículo y, en las vías públicas (salvo las autopistas de acceso limitado), tiene los mismos derechos y deberes que un vehículo de motor. Al pasar a un ciclista, la ley te exige dejarle por lo menos tres pies de espacio (casi un metro); también debes tener precaución y bajar la velocidad cuando vas a su lado o lo pasas. En una vía de dos carriles, pásalo como pasarías a un vehículo lento, y solo cuando sea seguro. No lo sigas de cerca y evita tocarle la bocina, porque lo puedes asustar.",
      en: "In Florida the bicycle is legally defined as a vehicle and, on public roads (except limited access highways), it has the same rights and responsibilities as a motor vehicle. When passing a bicyclist, Florida law requires a minimum of three feet of clearance; use caution and slow speed when driving next to or passing them. On a two-lane road, pass a bicyclist as you would a slow-moving vehicle, and only when it is safe to do so. Do not follow a bicyclist too closely, and avoid honking your horn and startling a bicyclist."
    },
    why: { es: "Un ciclista puede moverse hacia un lado sin aviso, por ejemplo para esquivar un hueco o por una ráfaga de viento. Por eso la ley fija un espacio mínimo de tres pies, y más espacio siempre es mejor." },
    sit: { es: "Vas por una calle de dos sentidos detrás de un ciclista y viene un carro de frente. No intentas pasarlo con poco espacio: bajas la velocidad, esperas a que pase el otro carro y entonces lo pasas dejándole por lo menos tres pies." },
    world: "",
    q: [
      Q4("When passing a bicyclist, Florida law requires a minimum clearance of:", "Al pasar a un ciclista, la ley de Florida exige un espacio mínimo de:", [["Three feet", "Tres pies"], ["One foot", "Un pie"], ["Two feet", "Dos pies"], ["Ten feet", "Diez pies"]]),
      Q4("In Florida, a bicycle is legally defined as:", "En Florida, una bicicleta se define legalmente como:", [["A vehicle", "Un vehículo"], ["A pedestrian", "Un peatón"], ["A recreational device that must stay on the sidewalk", "Un aparato recreativo que debe ir por la acera"], ["A motorcycle", "Una motocicleta"]]),
      { en: "True or false: You should honk your horn when you pass close to a bicyclist to warn them.", es: "Verdadero o falso: debes tocar la bocina al pasar cerca de un ciclista para avisarle.", o: TF, a: 1 }
    ]
  },
  {
    id: "v_bikelane", ref: "p. 81",
    t: { es: "El carril de bicicletas", en: "Bike lanes" },
    rule: {
      es: "Si tienes que cruzar un carril de bicicletas para girar, cede el paso al ciclista y gira detrás de él, sin cerrarle el paso. En las intersecciones, supón que el ciclista sigue derecho, a menos que haga una señal. El ciclista puede usar todo el carril cuando es muy angosto para compartirlo con un carro de forma segura, para girar a la izquierda, para pasar o para esquivar un obstáculo. Antes de abrir la puerta del carro, mira que no venga un ciclista por detrás.",
      en: "When you must cross into a bike lane to make a turn, yield to any bicyclist and make your turn behind the bicyclist. At intersections, assume bicyclists are traveling straight unless they signal otherwise. A bicyclist may use the full lane when the lane is too narrow for a car and a bicycle to share safely, when making a left turn, when passing, or to avoid hazards. Before opening a car door, check for bicyclists who may be approaching from behind."
    },
    why: { es: "Un choque típico con ciclistas es el «gancho a la derecha»: el carro pasa al ciclista y enseguida gira a la derecha frente a él, y el ciclista no alcanza a frenar. Otro es abrir la puerta del carro justo cuando pasa un ciclista." },
    sit: { es: "Vas a girar a la derecha en la esquina. Por el carril de bicicletas, a tu derecha, viene un ciclista un poco más atrás. Pones la direccional, lo dejas pasar y giras detrás de él." },
    world: "",
    q: [
      Q4("When you must cross a bike lane to make a turn, you should:", "Cuando tienes que cruzar un carril de bicicletas para girar, debes:", [["Yield to any bicyclist and make your turn behind the bicyclist", "Cederle el paso al ciclista y girar detrás de él"], ["Speed up and turn in front of the bicyclist", "Acelerar y girar delante del ciclista"], ["Honk so the bicyclist stops", "Tocar la bocina para que el ciclista pare"], ["Drive in the bike lane for one block", "Manejar una cuadra por el carril de bicicletas"]]),
      Q4("A bicyclist may use the full lane when:", "Un ciclista puede usar todo el carril cuando:", [["The lane is too narrow for a car and a bicycle to share safely", "El carril es muy angosto para compartirlo con un carro"], ["Never; bicycles must stay on the sidewalk", "Nunca; las bicicletas van por la acera"], ["Only at night", "Solo de noche"], ["Only on limited access highways", "Solo en autopistas"]]),
      Q4("At an intersection, you should assume a bicyclist is:", "En una intersección, debes suponer que un ciclista:", [["Traveling straight unless they signal otherwise", "Sigue derecho, a menos que haga una señal"], ["Going to turn right", "Va a girar a la derecha"], ["Going to stop for you", "Va a parar por ti"], ["Going to turn left", "Va a girar a la izquierda"]])
    ]
  },
  {
    id: "v_moto", ref: "p. 85-87",
    t: { es: "Motos", en: "Motorcycles" },
    rule: {
      es: "La moto tiene derecho a todo el carril: no debes intentar compartirlo con ella ni pasarla dentro del mismo carril. Déjale más de cuatro segundos de distancia, y más con lluvia, viento o mal pavimento, porque puede frenar más rápido que un carro y muchas veces baja la velocidad sin que se encienda la luz de freno. Una moto puede parecer mucho más lejos de lo que realmente está: mira con cuidado antes de entrar a una intersección o cambiar de carril, y pon la direccional antes de cambiar de carril.",
      en: "A motorcyclist is entitled to the entire lane: you must not attempt to share a lane with a motorcycle. Maintain more than a four-second buffer behind a motorcyclist, and more in bad weather, gusty winds or poor road conditions, because motorcycles can stop more quickly than other vehicles and often slow down without activating the brake light. Motorcycles may appear to be much farther away than they really are: look carefully before pulling into an intersection or changing lanes, and use your turn signals before changing lanes."
    },
    why: { es: "Una moto ocupa poco espacio en tu campo visual, y eso hace difícil calcular a qué distancia está y qué tan rápido viene. Por eso un choque frecuente es el de un carro que gira a la izquierda frente a una moto que viene de frente." },
    sit: { es: "Vas a girar a la izquierda. Ves una moto de frente y te parece que alcanzas a girar. Esperas: la moto llega antes de lo que parecía. Si no estás seguro de tener espacio, no gires." },
    world: "Las reglas pueden variar entre países. En Florida, una moto no puede circular entre dos filas de carros, y ningún carro puede quitarle a una moto el uso de todo su carril (s. 316.209).",
    q: [
      Q4("A motorcyclist is entitled to:", "Un motociclista tiene derecho a:", [["The entire lane", "Todo el carril"], ["Half of the lane", "La mitad del carril"], ["Only the shoulder", "Solo la orilla de la vía"], ["The space between lanes", "El espacio entre carriles"]]),
      Q4("How much following distance should you keep behind a motorcycle?", "¿Cuánta distancia debes dejar detrás de una moto?", [["More than four seconds", "Más de cuatro segundos"], ["One second", "Un segundo"], ["Two seconds", "Dos segundos"], ["One car length", "El largo de un carro"]]),
      { en: "True or false: A motorcycle may appear to be much farther away than it really is.", es: "Verdadero o falso: una moto puede parecer mucho más lejos de lo que realmente está.", o: TF, a: 0 }
    ]
  },
  {
    id: "v_nozone", ref: "p. 82",
    t: { es: "Camiones: los puntos ciegos", en: "Trucks and the No Zone" },
    rule: {
      es: "Los camiones y autobuses grandes tienen puntos ciegos grandes adelante, atrás y a los dos lados: se llaman «No Zone». Si estás ahí, el conductor no te ve, aunque el camión tenga varios espejos. No lo sigas de cerca. Si te detienes detrás de uno en una subida, deja espacio, porque puede irse hacia atrás al arrancar, y mantente a la izquierda de tu carril para que el conductor te vea. De noche, si vas detrás de un camión, no uses las luces altas: se reflejan en sus espejos y encandilan al conductor.",
      en: "Commercial motor vehicles such as semi-trucks and buses have large blind spots in front, behind and on both sides: the No Zone. Even though they have several mirrors, other vehicles are hidden from view if they are in the No Zone. Do not tailgate. If you are stopped behind a truck on an upgrade, leave space in case it drifts back when it starts to move, and keep to the left in your lane so the driver can see your vehicle. Do not use high beam headlights when following a truck at night; bright lights will blind the driver when they reflect off the large side mirrors."
    },
    why: { es: "Una referencia útil: si no ves al conductor en el espejo lateral del camión, supón que él tampoco te ve. Además, un camión grande no puede frenar tan rápido como un carro." },
    sit: { es: "Vas por la autopista al lado de un camión, a la altura de su remolque. Ahí el conductor no te ve. Terminas de pasarlo sin exceder el límite de velocidad, o te quedas atrás, a una distancia desde donde veas sus espejos. No te quedas a su lado." },
    world: "",
    q: [
      Q4("The No Zone of a commercial motor vehicle is:", "La «No Zone» de un vehículo comercial es:", [["Its large blind spots in front, behind and on both sides", "Sus puntos ciegos grandes adelante, atrás y a los dos lados"], ["A lane where trucks cannot drive", "Un carril donde no pueden ir camiones"], ["Only the area directly behind the trailer", "Solo el área justo detrás del remolque"], ["The area where trucks must stop for inspection", "El área donde los camiones deben parar para inspección"]]),
      Q4("When following a truck at night, you should:", "Al ir detrás de un camión de noche, debes:", [["Not use your high beam headlights", "No usar las luces altas"], ["Use high beams so the driver sees you", "Usar luces altas para que te vea"], ["Flash your high beams so the driver knows you are behind", "Hacerle cambio de luces para que sepa que vas detrás"], ["Follow closely so the driver can see your headlights", "Ir cerca para que vea tus luces"]]),
      Q4("You are stopped behind a truck on an upgrade. You should:", "Estás detenido detrás de un camión en una subida. Debes:", [["Leave space in case the truck drifts back when it starts to move", "Dejar espacio por si el camión se va hacia atrás al arrancar"], ["Stop as close as possible", "Parar lo más cerca posible"], ["Honk so the driver knows you are there", "Tocar la bocina para que sepa que estás ahí"], ["Keep to the right in your lane so you can see around it", "Mantenerte a la derecha de tu carril para ver más allá del camión"]])
    ]
  },
  {
    id: "v_truckturn", ref: "p. 84",
    t: { es: "Camiones: cuando giran y cuando los pasas", en: "Trucks: wide turns and passing" },
    rule: {
      es: "Un camión muchas veces tiene que abrirse hacia la izquierda para poder girar a la derecha. No te metas entre el camión y el bordillo: el conductor no te puede ver. Pasa a los camiones por la izquierda, donde el conductor te ve mejor, y termina de pasarlo lo antes posible y de forma segura, para no quedarte en su punto ciego. No vuelvas a su carril hasta ver la cabina en tu espejo retrovisor. Nunca cruces por detrás de un camión que se prepara para dar reversa o que está dando reversa.",
      en: "Trucks often need to swing wide to the left in order to make a right turn. Do not drive between the truck and the curb: the driver will not be able to see you. Pass trucks on the left side for maximum visibility, and complete your pass as quickly as is safely possible so you do not remain in the blind spot. Be sure you can see the cab in your rear-view mirror before completing your pass. Never cross behind a truck that is preparing to back up or is backing up."
    },
    why: { es: "El remolque corta la esquina por dentro: las llantas de atrás pasan mucho más cerca del bordillo que la cabina. El hueco que ves a la derecha desaparece en segundos." },
    sit: { es: "Semáforo. Un camión con la direccional derecha está corrido hacia la izquierda y deja un hueco junto al bordillo. No te metes ahí: ese hueco es por donde va a pasar el remolque." },
    world: "",
    q: [
      Q4("A large truck signaling a right turn swings wide to the left. You should:", "Un camión grande con la direccional derecha se abre hacia la izquierda. Debes:", [["Not drive between the truck and the curb", "No meterte entre el camión y el bordillo"], ["Pass on the right before it turns", "Pasarlo por la derecha antes de que gire"], ["Honk and move into the gap", "Tocar la bocina y meterte en el hueco"], ["Stay right next to its trailer", "Quedarte al lado de su remolque"]]),
      Q4("After passing a truck, before returning to your lane be sure you can see:", "Después de pasar a un camión, antes de volver a tu carril, asegúrate de ver:", [["The cab in your rear-view mirror", "La cabina en tu espejo retrovisor"], ["The truck's side mirror next to your window", "El espejo lateral del camión junto a tu ventana"], ["The end of its trailer next to your rear door", "El final de su remolque junto a tu puerta de atrás"], ["Nothing; return immediately", "Nada; vuelve de inmediato"]]),
      Q4("On which side should you pass a commercial motor vehicle?", "¿Por cuál lado debes pasar a un vehículo comercial?", [["On the left side", "Por la izquierda"], ["On the right side", "Por la derecha"], ["On the shoulder", "Por la orilla de la vía"], ["Either side is the same", "Da igual"]])
    ]
  },
  {
    id: "v_funeral", ref: "p. 84",
    t: { es: "Cortejos fúnebres", en: "Funeral processions" },
    rule: {
      es: "Conductores, ciclistas y peatones deben cederles el paso a los vehículos de un cortejo fúnebre, aunque el semáforo o las señales les den el paso a ellos. Cuando el vehículo guía del cortejo entra legalmente a una intersección, los demás vehículos del cortejo pueden seguirlo sin importar el semáforo o las señales. Aun así, el cortejo debe cederles el paso a los vehículos de emergencia que se acercan con sirena o luces, y obedecer a un agente que dirija el tráfico. Los vehículos del cortejo llevan encendidas las luces delanteras y traseras, y pueden usar también las luces de emergencia. No te metas en la fila ni la cortes, salvo que un agente te lo indique.",
      en: "Motorists, bicyclists and pedestrians must yield the right-of-way to vehicles in a funeral procession, even if traffic signals or signs would otherwise give them the right-of-way. When the funeral lead vehicle lawfully enters an intersection, the remaining vehicles in the procession may follow through the intersection regardless of any traffic control devices. However, the procession must yield to approaching emergency vehicles using a siren or flashing lights, and must obey a law enforcement officer directing traffic. Vehicles in the procession have their headlights and tail lights on and may also use flashing hazard lights. Do not drive between the vehicles of a funeral procession or cut through it unless an officer directs you to."
    },
    why: { es: "El cortejo necesita avanzar junto: muchos conductores no conocen el camino y siguen al vehículo de adelante. Por eso, en Florida, ceder el paso al cortejo es una regla de derecho de paso, no solo una cortesía." },
    sit: { es: "Tu semáforo cambia a verde, pero por la otra calle sigue pasando una fila de carros con las luces encendidas detrás de un vehículo guía. Esperas a que pase el último, aunque tengas verde." },
    world: "",
    q: [
      Q4("When the lead vehicle of a funeral procession lawfully enters an intersection, the other vehicles in the procession:", "Cuando el vehículo guía de un cortejo fúnebre entra legalmente a una intersección, los demás vehículos del cortejo:", [["May follow through the intersection regardless of traffic control devices", "Pueden seguirlo sin importar el semáforo o las señales"], ["Must stop at every red light", "Deben parar en cada luz roja"], ["May follow only if their own light is green", "Pueden seguirlo solo si su propio semáforo está en verde"], ["Must wait for all cross traffic to pass first", "Deben esperar a que pase todo el tráfico de la otra calle"]]),
      { en: "True or false: If your light turns green, you may drive between the vehicles of a funeral procession.", es: "Verdadero o falso: si tu semáforo cambia a verde, puedes pasar entre los vehículos de un cortejo fúnebre.", o: TF, a: 1 },
      Q4("Vehicles in a funeral procession show they are part of it by:", "Los vehículos de un cortejo fúnebre muestran que forman parte de él:", [["Having their headlights and tail lights on; they may also use hazard lights", "Llevando encendidas las luces delanteras y traseras; también pueden usar las luces de emergencia"], ["Honking continuously", "Tocando la bocina todo el tiempo"], ["Driving in the left lane only", "Yendo solo por el carril izquierdo"], ["Using only their parking lights", "Llevando solo las luces de estacionamiento"]])
    ]
  },
  {
    id: "v_police", ref: "p. 75-76",
    t: { es: "Si te para la policía", en: "Being stopped by law enforcement" },
    rule: {
      es: "Si ves luces de emergencia de la policía detrás, pon la direccional y oríllate apenas sea seguro. Apaga el motor y cualquier equipo de audio. Quédate dentro del carro, salvo que el agente te indique salir, con las manos sobre el volante o a la vista. De noche, enciende la luz interior. Cuando se acerque el agente, baja la ventana de ese lado, avísale si llevas un arma en el carro y espera sus instrucciones antes de buscar la licencia, la prueba de seguro y el registro. Si no estás de acuerdo, no discutas; puedes impugnar la decisión en la corte. Firmar la multa no es aceptar la culpa, pero negarte a firmarla puede llevar a tu arresto.",
      en: "When you see emergency lights behind you: activate your turn signal and pull off to the side of the roadway as soon as it is safe. Turn off your engine and any audio devices. Stay in your vehicle unless the officer directs you to exit, with your hands on the steering wheel or in a visible location. At night, turn on your interior lights. When the officer approaches, lower the corresponding window, let the officer know if you have a weapon in the vehicle, and wait for the officer's instructions before reaching for your driver license, proof of insurance and vehicle registration. If you disagree, do not argue; you may contest the decision in court. Your signature on a traffic ticket is not an admission of guilt; however, refusing to sign may result in your arrest."
    },
    why: { es: "El agente se acerca a un carro sin saber quién va adentro. Las manos a la vista y los movimientos lentos y anunciados hacen que la parada sea más segura para ti, para tus pasajeros y para el agente." },
    sit: { es: "De noche ves luces de policía detrás. Pones la direccional, te orillas en un lugar seguro, apagas el motor, enciendes la luz interior y dejas las manos en el volante. Cuando el agente pide la licencia, le dices «está en la guantera», esperas a que te autorice y entonces la sacas." },
    world: "",
    q: [
      Q4("When you see emergency lights behind you for a traffic stop, you should:", "Cuando ves las luces de la policía detrás para una parada de tránsito, debes:", [["Signal and pull off to the side of the road as soon as it is safe", "Poner la direccional y orillarte apenas sea seguro"], ["Speed up to find a better place", "Acelerar para buscar un mejor sitio"], ["Stop immediately in your lane", "Parar de inmediato en tu carril"], ["Get out and walk to the officer", "Bajarte y caminar hacia el agente"]]),
      Q4("During a traffic stop, you should keep your hands:", "Durante una parada de tránsito, debes mantener las manos:", [["On the steering wheel or in a visible location", "Sobre el volante o a la vista"], ["In your pockets", "En los bolsillos"], ["Under the seat looking for your documents", "Debajo del asiento buscando los documentos"], ["Outside the window", "Fuera de la ventana"]]),
      { en: "True or false: Signing a traffic ticket means you admit you are guilty.", es: "Verdadero o falso: firmar una multa de tránsito significa que aceptas que eres culpable.", o: TF, a: 1 }
    ]
  },
  // Agregadas el 2026-12-14 (manual rev. 08/2023, p. 84 y 88-89). Pendiente: revisión externa como las demás.
  {
    id: "v_golf", ref: "p. 84",
    t: { es: "Carritos de golf y vehículos de baja velocidad", en: "Golf carts and low-speed vehicles" },
    rule: {
      es: "Un carrito de golf solo puede andar en campos de golf o en vías marcadas con señales para carritos de golf, y solo si el condado o la ciudad lo permite. En la vía pública, quien tenga menos de 18 años necesita permiso de aprendiz o licencia; quien tenga 18 o más necesita una identificación oficial con foto. Se maneja solo entre la salida y la puesta del sol, salvo que el gobierno local lo permita y el carrito tenga el equipo para la noche. Puede cruzar una vía estatal solo si el límite es de 45 millas por hora o menos, y solo en una intersección con semáforo o señal. Por la acera solo si mide por lo menos 5 pies de ancho, cediendo el paso a los peatones. Los vehículos de baja velocidad (LSV) son de cuatro llantas y llegan a 21-25 millas por hora: piden licencia de conducir, registro y seguro, y solo pueden andar en calles con límite de 35 millas por hora o menos.",
      en: "You may only drive a golf cart on golf courses or roadways designated for golf carts, marked with signs, and only if the county or city allows it. On a public road, anyone under 18 must have a valid learner's license or driver license; drivers 18 or older must have a valid government-issued photo ID. Golf carts may only be operated between sunrise and sunset unless the local government permits otherwise (extra equipment is required at night). You may cross state roads only if the posted speed limit is 45 MPH or less and only at an intersection with a traffic control device. You may drive on a sidewalk only if it is at least 5 feet wide, yielding to pedestrians. Low-speed vehicles (LSV) are four-wheeled vehicles with top speeds of 21-25 MPH: you need a valid driver license, the LSV must be registered and insured, and it may only be operated on streets with a posted speed limit of 35 MPH or less."
    },
    why: { es: "Un carrito de golf o un LSV es lento, pequeño y casi no protege a quien va adentro. Por eso solo puede andar donde el tráfico va despacio, y de día. El manual también advierte que las sillas de niños no están probadas para estos vehículos." },
    sit: { es: "Vives en una comunidad donde se permiten carritos de golf. Quieres ir a la tienda en el carrito, pero hay que cruzar una vía estatal con límite de 55 millas por hora. No la cruzas en el carrito: el límite pasa de 45." },
    world: "En muchos países los carritos de golf no pueden andar por calles públicas. En Florida depende del condado o la ciudad: revisa las reglas de donde vives.",
    q: [
      Q4("A golf cart may cross a state road only if the posted speed limit is:", "Un carrito de golf puede cruzar una vía estatal solo si el límite de velocidad es de:", [["45 MPH or less, at an intersection with a traffic control device", "45 millas por hora o menos, en una intersección con semáforo o señal"], ["55 MPH or less, anywhere", "55 millas por hora o menos, por cualquier parte"], ["65 MPH or less", "65 millas por hora o menos"], ["Any speed, if traffic is light", "Cualquiera, si hay poco tráfico"]]),
      Q4("Unless local rules allow otherwise, golf carts may be operated:", "Salvo que las reglas locales digan otra cosa, los carritos de golf pueden andar:", [["Only between sunrise and sunset", "Solo entre la salida y la puesta del sol"], ["Only at night", "Solo de noche"], ["At any hour", "A cualquier hora"], ["Only on weekends", "Solo los fines de semana"]]),
      Q4("A low-speed vehicle (LSV) may only be operated on streets with a posted speed limit of:", "Un vehículo de baja velocidad (LSV) solo puede andar en calles con un límite de:", [["35 MPH or less", "35 millas por hora o menos"], ["45 MPH or less", "45 millas por hora o menos"], ["25 MPH or less", "25 millas por hora o menos"], ["55 MPH or less", "55 millas por hora o menos"]])
    ]
  },
  {
    id: "v_slowbus", ref: "p. 88-89",
    t: { es: "Vehículos lentos y autobuses de transporte público", en: "Slow-moving vehicles and transit buses" },
    rule: {
      es: "Los vehículos de granja hechos para andar a menos de 25 millas por hora deben llevar atrás el triángulo naranja de vehículo lento cuando usan vías públicas (no autopistas de acceso limitado ni interestatales), y solo pueden andar de día, salvo que tengan las luces y reflectores para la noche. Cuando veas ese triángulo, baja la velocidad desde lejos. Además, debes ceder el paso a un autobús de transporte público que va en tu mismo sentido, puso la direccional y está volviendo al tráfico desde una bahía de parada.",
      en: "Farm vehicles designed for operation at speeds less than 25 MPH must display the slow-moving vehicle sign on the rear when using public highways (not limited access highways or interstates), and must only be operated during daylight hours unless equipped with the proper lights and reflectors for night driving. All drivers shall yield the right-of-way to public transit buses traveling in the same direction that have signaled and are reentering the traffic flow from a specifically designated pullout bay."
    },
    why: { es: "Un tractor a 20 millas por hora se alcanza muy rápido: si vas a 55, te acercas a él como si estuviera casi parado. El triángulo naranja te avisa con tiempo. Y dejar salir al autobús evita que quede atrapado en la bahía con los pasajeros adentro." },
    sit: { es: "Vas por la avenida y un autobús de la ciudad pone la direccional izquierda para salir de la bahía donde dejó pasajeros. Bajas la velocidad y lo dejas entrar delante de ti." },
    world: "",
    q: [
      Q4("You must yield the right-of-way to a public transit bus that:", "Debes ceder el paso a un autobús de transporte público que:", [["Is traveling in your direction, has signaled and is reentering traffic from a pullout bay", "Va en tu sentido, puso la direccional y está volviendo al tráfico desde una bahía de parada"], ["Is parked with its doors closed", "Está estacionado con las puertas cerradas"], ["Is traveling in the opposite direction", "Va en sentido contrario"], ["Is behind you in the same lane", "Va detrás de ti en el mismo carril"]]),
      Q4("Farm vehicles designed to travel at less than 25 MPH must display on the rear:", "Los vehículos de granja hechos para andar a menos de 25 millas por hora deben llevar atrás:", [["A slow-moving vehicle sign", "La señal de vehículo lento"], ["A red flag only", "Solo una bandera roja"], ["Flashing blue lights", "Luces azules intermitentes"], ["Nothing, if they drive on the shoulder", "Nada, si van por la orilla de la vía"]]),
      { en: "True or false: Slow-moving farm vehicles may use interstate highways if they display the slow-moving vehicle sign.", es: "Verdadero o falso: los vehículos de granja lentos pueden usar las interestatales si llevan la señal de vehículo lento.", o: TF, a: 1 }
    ]
  },
  {
    id: "v_bridge", ref: "p. 54-55",
    t: { es: "Puentes levadizos", en: "Drawbridges" },
    rule: {
      es: "Algunos puentes se levantan para dejar pasar barcos, y tienen su propio semáforo. Rojo: detente por completo en la línea de pare; el puente está en operación y la vía está cerrada. Amarillo: el rojo está por llegar; detente si puedes hacerlo con seguridad. Verde: sigue con precaución. Amarillo intermitente: el puente está en operación; baja la velocidad y prepárate para parar. Muchos tienen barreras con luces rojas intermitentes y campanas: detente cuando las luces empiecen a destellar, antes de que baje la barrera. Es ilegal rodear o pasar por debajo de una barrera, esté abajo, bajando o subiendo.",
      en: "Drawbridge signal: Red, come to a complete stop at the marked stop line; the bridge is in operation and the roadway is closed. Yellow, the light is about to turn red; stop if you can safely do so. Green, proceed with caution. Flashing yellow, the drawbridge is in operation; slow down and prepare to stop. Many drawbridges have gates with flashing red lights and bells. Stop when the lights begin to flash and before the gate lowers. It's against the law to drive around or under a gate, either down or while being opened or closed."
    },
    why: { es: "Cuando el puente empieza a levantarse, la vía literalmente se abre. Pasar por debajo de una barrera que está subiendo o bajando puede terminar con el carro atrapado o cayendo al agua." },
    sit: { es: "Llegas a un puente y empiezan a sonar las campanas y a destellar las luces rojas, pero la barrera todavía está arriba. Te detienes en la línea de pare y esperas a que el puente baje y la barrera suba del todo." },
    world: "",
    q: [
      Q4("At a drawbridge, a steady red signal means:", "En un puente levadizo, el semáforo en rojo fijo significa:", [["Stop at the marked stop line; the bridge is in operation", "Detente en la línea de pare; el puente está en operación"], ["Slow down and proceed with caution", "Baja la velocidad y sigue con precaución"], ["The bridge is closed only to pedestrians", "El puente está cerrado solo para peatones"], ["Proceed if no boat is visible", "Sigue si no ves ningún barco"]]),
      Q4("A flashing yellow signal at a drawbridge means:", "El amarillo intermitente en un puente levadizo significa:", [["The drawbridge is in operation; slow down and prepare to stop", "El puente está en operación; baja la velocidad y prepárate para parar"], ["The bridge is out of service; go ahead", "El puente está fuera de servicio; sigue"], ["You have the right-of-way", "Tienes el derecho de paso"], ["Only trucks must stop", "Solo los camiones deben parar"]]),
      { en: "True or false: You may drive around a drawbridge gate while it is being raised if no boat is passing.", es: "Verdadero o falso: puedes rodear la barrera de un puente levadizo mientras sube si no está pasando ningún barco.", o: TF, a: 1 }
    ]
  }
];

Object.assign(LESSON, {
  v_bike3: { hook: { q: "Vas detrás de un ciclista en una calle de dos sentidos y viene un carro de frente. ¿Qué haces?", o: ["Espero detrás y lo paso cuando pueda abrirme bien", "Lo paso ya, rozándolo: es angosto", "Le toco la bocina para que se orille"] }, tip: "Ciclista: por lo menos tres pies de espacio, baja la velocidad y pasa solo cuando sea seguro.", scene: { t: "lines", c: "yb", items: [["car", 60, 180, 90, "you", "Tú"], ["bike", 150, 192], ["car", 240, 120, 270, "other"]] }, sceneFull: { t: "lines", c: "yb", items: [["car", 60, 180, 90, "you", "Tú"], ["bike", 150, 194], ["arrow", "M84,180 Q110,180 122,150 H190 Q214,150 236,176", "you"], ["txt", 150, 172, "3 pies"]] } },
  v_bikelane: { hook: { q: "Vas a girar a la derecha. Por el carril de bicicletas viene un ciclista un poco más atrás. ¿Qué haces?", o: ["Lo dejo pasar y giro detrás de él", "Giro rápido antes de que llegue", "Giro: él tiene que frenar"] }, tip: "Primero la bici, después mi giro.", scene: { t: "cross", items: [["car", 164, 232, 0, "you", "Tú"], ["bike", 186, 262]] }, sceneFull: { t: "cross", items: [["car", 164, 244, 0, "you", "Tú"], ["bike", 186, 214], ["arrow", "M186,202 V70", "other"], ["txt", 238, 218, "él primero"]] } },
  v_moto: { hook: { q: "Vas a girar a la izquierda. Viene una moto de frente y te parece que está lejos. ¿Qué haces?", o: ["Espero: las motos están más cerca de lo que parecen", "Giro: alcanzo de sobra", "Giro despacio para que ella frene"] }, tip: "Moto: todo el carril es suyo, déjale más de 4 segundos y mira con cuidado antes de girar o cambiar de carril.", scene: { t: "cross", items: [["light", 207, 207, "g"], ["car", 170, 238, 0, "you", "Tú"], ["bike", 130, 60]] }, sceneFull: { t: "cross", items: [["light", 207, 207, "g"], ["car", 170, 238, 0, "you", "Tú"], ["bike", 130, 60], ["arrow", "M130,74 V236", "other"], ["txt", 82, 60, "moto"]] } },
  v_nozone: { hook: { q: "Vas por la autopista al lado de un camión, a la altura del remolque. ¿El conductor te ve?", o: ["No: estoy en su punto ciego", "Sí: tiene espejos grandes", "Sí, si llevo las luces encendidas"] }, tip: "Si no veo al conductor en su espejo, supongo que él no me ve. No me quedo a su lado.", scene: { t: "hwy", items: [["car", 190, 120, 90, "truck"], ["car", 150, 160, 90, "you", "Tú"]] }, sceneFull: { t: "hwy", items: [["car", 190, 120, 90, "truck"], ["car", 150, 160, 90, "you", "Tú"], ["txt", 226, 164, "No Zone"]] } },
  v_truckturn: { hook: { q: "En el semáforo, un camión con la direccional derecha está corrido hacia la izquierda y deja un hueco junto al bordillo. ¿Te metes en el hueco?", o: ["No: por ahí va a pasar el remolque", "Sí: me lo está dejando", "Sí, si lo hago rápido"] }, tip: "No te metas entre un camión que gira y el bordillo. Pásalo por la izquierda y vuelve cuando veas su cabina en el retrovisor.", scene: { t: "cross", items: [["car", 152, 236, 0, "truck"]] }, sceneFull: { t: "cross", items: [["car", 152, 236, 0, "truck"], ["arrow", "M152,200 Q146,150 238,170", "other"], ["txt", 230, 232, "aquí no"]] } },
  v_funeral: { hook: { q: "Tu semáforo cambia a verde, pero por la otra calle sigue pasando una fila de carros con las luces encendidas. ¿Qué haces?", o: ["Espero a que pase toda la fila", "Paso: tengo verde", "Me meto entre dos carros con cuidado"] }, tip: "Cortejo fúnebre: cédele el paso y no cortes la fila, aunque tengas verde, salvo que un agente te lo indique.", scene: { t: "cross", items: [["light", 207, 207, "g"], ["car", 170, 240, 0, "you", "Tú"], ["car", 60, 170, 90, "other"], ["car", 130, 170, 90, "other"], ["car", 240, 170, 90, "other"]] } },
  v_golf: { hook: { q: "En tu comunidad se permiten carritos de golf. Para llegar a la tienda tienes que cruzar una vía estatal con límite de 55 millas por hora. ¿La cruzas en el carrito?", o: ["No: solo se cruza si el límite es de 45 o menos", "Sí, si no viene nadie", "Sí, por la orilla de la vía"] }, tip: "Carrito de golf: solo donde lo permitan, de día, y cruza vías estatales solo con límite de 45 o menos y en una intersección con semáforo o señal. LSV: calles de 35 o menos.", scene: { t: "plain", items: [["emoji", 150, 70, "⛳", 56], ["txt", 150, 150, "45 mph o menos"], ["txt", 150, 182, "LSV: 35 mph o menos"]] } },
  v_slowbus: { hook: { q: "Un autobús de la ciudad pone la direccional para salir de la bahía donde dejó pasajeros, justo delante de ti. ¿Qué haces?", o: ["Bajo la velocidad y lo dejo entrar", "Acelero para pasar antes que él", "Le toco la bocina para que espere"] }, tip: "Autobús de transporte público saliendo de su bahía con la direccional puesta: cédele el paso. Triángulo naranja: vehículo lento, baja la velocidad desde lejos.", scene: { t: "hwy", items: [["car", 205, 197, 90, "bus"], ["car", 70, 160, 90, "you", "Tú"], ["arrow", "M228,197 Q250,197 262,165", "other"]] } },
  v_bridge: { hook: { q: "Llegas a un puente levadizo. Suenan las campanas y destellan las luces rojas, pero la barrera sigue arriba. ¿Qué haces?", o: ["Me detengo en la línea de pare", "Paso rápido antes de que baje", "Paso con cuidado si no veo barcos"] }, tip: "Puente levadizo: luces rojas destellando = detente antes de la barrera. Nunca la rodees ni pases por debajo.", scene: { t: "plain", items: [["emoji", 150, 70, "🌉", 60], ["txt", 150, 150, "Luces rojas = detente"]] } },
  v_police: { hook: { q: "De noche ves luces de policía detrás. Te orillas y paras. ¿Qué haces mientras llega el agente?", o: ["Me quedo adentro con las manos en el volante", "Me bajo y camino hacia la patrulla", "Busco rápido los documentos en la guantera"] }, tip: "Direccional, me orillo, apago, luz interior y manos a la vista. Busco los documentos solo cuando el agente lo indique.", scene: { t: "hwy", items: [["car", 70, 197, 90, "pol"], ["car", 170, 197, 90, "you", "Tú"]] } }
});

GLOSSARY.push(
  { m: "mv", en: "golf cart", es: "carrito de golf", d: "Vehículo pequeño y lento; en la vía pública solo donde el condado o la ciudad lo permitan.", x: "Golf carts may only be operated between sunrise and sunset." },
  { m: "mv", en: "low-speed vehicle (LSV)", es: "vehículo de baja velocidad", d: "Vehículo de cuatro llantas que llega a 21-25 millas por hora; pide licencia, registro y seguro.", x: "An LSV may only be operated on streets with a speed limit of 35 MPH or less." },
  { m: "mv", en: "slow-moving vehicle", es: "vehículo lento", d: "Vehículo que anda a menos de 25 millas por hora; lleva atrás un triángulo naranja.", x: "Slow down when you see a slow-moving vehicle sign." },
  { m: "mv", en: "pullout bay", es: "bahía de parada", d: "Espacio al lado de la vía donde para el autobús a recoger o dejar pasajeros.", x: "Yield to a bus reentering traffic from a pullout bay." },
  { m: "mv", en: "drawbridge", es: "puente levadizo", d: "Puente que se levanta para dejar pasar barcos.", x: "Stop when the drawbridge lights begin to flash." },
  { m: "mv", en: "gate", es: "barrera", d: "Brazo que baja para cerrar el paso, como en un puente o en el tren.", x: "Never drive around or under a gate." },
  { m: "mv", en: "clearance", es: "espacio libre / distancia", d: "El espacio que se deja entre tu carro y otra cosa.", x: "Give bicyclists three feet of clearance." },
  { m: "mv", en: "bike lane", es: "carril de bicicletas", d: "Carril reservado para bicicletas, marcado con línea blanca.", x: "Yield before crossing a bike lane." },
  { m: "mv", en: "startling", es: "asustar", d: "Dar un susto repentino.", x: "Avoid startling a bicyclist with your horn." },
  { m: "mv", en: "horn", es: "bocina", d: "El aparato del carro que hace ruido para avisar.", x: "Avoid honking your horn at a bicyclist." },
  { m: "mv", en: "motorcycle", es: "motocicleta", d: "Vehículo de dos ruedas con motor.", x: "A motorcycle is entitled to the entire lane." },
  { m: "mv", en: "entitled", es: "tener derecho a", d: "Que algo te corresponde por ley.", x: "The motorcyclist is entitled to the entire lane." },
  { m: "mv", en: "brake light", es: "luz de freno", d: "Luz roja de atrás que se enciende al frenar.", x: "Motorcycles often slow down without the brake light." },
  { m: "mv", en: "commercial motor vehicle", es: "vehículo comercial (camión o autobús grande)", d: "Camiones de carga y autobuses. En el manual se abrevia CMV.", x: "Stay out of the No Zone of a commercial motor vehicle." },
  { m: "mv", en: "No Zone", es: "punto ciego de un camión", d: "Las zonas alrededor de un camión donde el conductor no ve.", x: "Stay out of the No Zone." },
  { m: "mv", en: "tailgate", es: "ir pegado", d: "Manejar demasiado cerca del vehículo de adelante.", x: "Do not tailgate a truck." },
  { m: "mv", en: "upgrade", es: "subida", d: "Tramo de la vía que va hacia arriba.", x: "Leave space behind a truck on an upgrade." },
  { m: "mv", en: "high beam", es: "luces altas", d: "Las luces delanteras fuertes, para ver lejos.", x: "Do not use high beam headlights behind a truck." },
  { m: "mv", en: "swing wide", es: "abrirse para girar", d: "Tomar el giro por fuera, ocupando otro carril.", x: "Trucks swing wide to the left to turn right." },
  { m: "mv", en: "cab", es: "cabina", d: "La parte delantera del camión, donde va el conductor.", x: "Be sure you can see the cab in your mirror." },
  { m: "mv", en: "funeral procession", es: "cortejo fúnebre", d: "Dos o más vehículos que acompañan el cuerpo de una persona fallecida, normalmente detrás de un vehículo guía.", x: "Yield to a funeral procession." },
  { m: "mv", en: "lead vehicle", es: "vehículo guía", d: "El vehículo que encabeza un cortejo fúnebre (puede ser la carroza fúnebre o un vehículo de escolta). Cuando entra legalmente a una intersección, el resto del cortejo puede seguirlo.", x: "When the funeral lead vehicle enters an intersection, the procession may follow." },
  { m: "mv", en: "traffic control devices", es: "semáforos y señales", d: "Todo lo que controla el tráfico: semáforos, señales, marcas.", x: "Regardless of any traffic control devices." },
  { m: "mv", en: "law enforcement", es: "la policía / las autoridades", d: "Agentes de policía, sheriff o patrulla de carreteras.", x: "Cooperate with law enforcement." },
  { m: "mv", en: "traffic stop", es: "parada de tránsito", d: "Cuando un agente hace detener un vehículo.", x: "Stay calm during a traffic stop." },
  { m: "mv", en: "officer", es: "agente / oficial", d: "El policía.", x: "Wait for the officer's instructions." },
  { m: "mv", en: "proof of insurance", es: "prueba de seguro", d: "El documento que muestra que el carro está asegurado.", x: "The officer will ask for proof of insurance." },
  { m: "mv", en: "vehicle registration", es: "registro del vehículo", d: "El documento que muestra a nombre de quién está el carro.", x: "Keep your vehicle registration in the car." },
  { m: "mv", en: "traffic ticket", es: "multa / citación de tránsito", d: "El documento que entrega el agente por una infracción. Firmarlo no es aceptar la culpa.", x: "Signing a traffic ticket is not an admission of guilt." },
  { m: "mv", en: "contest", es: "impugnar / disputar", d: "Pedir que un juez revise una decisión, como una multa, por los canales legales.", x: "You may contest the decision in court." },
  { m: "mv", en: "admission of guilt", es: "aceptar la culpa", d: "Reconocer que uno cometió la falta.", x: "Your signature is not an admission of guilt." }
);

CONCEPTS.push(...STAGE_V);
MODULES.push({ id: "mv", t: { es: "Compartir la vía", en: "Sharing the road" }, intro: "En la vía también circulan ciclistas, motos, camiones, cortejos fúnebres, carritos de golf, vehículos lentos y autobuses, hay puentes levadizos, y a veces la policía te pide detenerte. En esta etapa repasas qué exige la ley y qué recomienda el manual en cada caso.", ids: STAGE_V.map(c => c.id), stamp: { icon: "🚲", name: "Comparte la vía", msg: "Completaste la etapa Compartir la vía. Repasaste cómo pasar a ciclistas, cómo manejar cerca de motos y camiones, cuándo ceder el paso a un cortejo fúnebre o a un autobús, las reglas de los carritos de golf, qué hacer ante un puente levadizo y en una parada de tránsito." } });
