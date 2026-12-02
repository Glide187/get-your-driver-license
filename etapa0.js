// Etapa cero — Lo básico, para quien nunca ha manejado.
// Datos comprobados el 2026-12-01 contra el Official Florida Driver License Handbook, rev. 08/2023,
// y revisados el 2026-12-02 contra los Estatutos de Florida 2025 (316.183, 316.187, 316.1895, 316.613, 316.614)
// y el MUTCD (secciones 3B.04 y 3B.06). Notas y fuentes: revision/notas-etapa0.md.
// "ref" = página impresa del manual en inglés. Textos, ejemplos e ilustraciones son propios.
// Se carga después de contenido.js y lecciones.js y se pone ANTES del módulo de derecho de paso.

const Q4 = (en, es, opts, a = 0) => ({ en, es, o: opts.map(([e, s]) => ({ en: e, es: s })), a });

const STAGE0 = [
  {
    id: "z_right", ref: "p. 43 y 68",
    t: { es: "Por la derecha y dentro de tu carril", en: "Keep right" },
    rule: {
      es: "En Estados Unidos se maneja por el lado derecho de la calle. Cada fila de carros va por su carril, entre las líneas pintadas. Solo sales de tu carril para girar, salir de la vía o cambiar de carril. Cuando sea seguro, puedes pasar brevemente a la izquierda del centro para adelantar a un ciclista o a un peatón. Si vas más despacio que el resto del tráfico, ve por el carril derecho para que los demás puedan pasarte.",
      en: "In the United States you drive on the right side of the road. Each line of cars stays in its lane, between the painted lines. You leave your lane only to turn, exit or change lanes. When it is safe, you may briefly drive to the left of center to pass a bicyclist or a pedestrian. If you are driving slower than the flow of traffic, keep right so others may safely pass."
    },
    why: { es: "Si todos van por el mismo lado y dentro de su carril, cada conductor puede prever por dónde va a pasar el otro. Salirse del carril sin motivo pone tu carro en el camino de alguien que no te espera." },
    sit: { es: "Sales de un estacionamiento a una calle de dos sentidos. Giras y te quedas en la mitad de la derecha: a tu izquierda queda la línea amarilla y, del otro lado, los carros que vienen de frente." },
    world: "En algunos países (por ejemplo, el Reino Unido, Jamaica, Guyana y Japón) se maneja por la izquierda. Si vienes de uno de ellos, presta especial atención en los giros: al terminar de girar, quédate en el lado derecho.",
    q: [
      Q4("On a two-way road, you must drive:", "En una calle de dos sentidos, debes manejar:", [["On the right side of the road", "Por el lado derecho de la calle"], ["On the left side of the road", "Por el lado izquierdo de la calle"], ["In the center of the road", "Por el centro de la calle"], ["On whichever side has less traffic", "Por el lado que tenga menos tráfico"]]),
      Q4("Unless you are turning, exiting, or changing lanes, you must:", "A menos que vayas a girar, salir de la vía o cambiar de carril, debes:", [["Stay between the lines marking your lane", "Mantenerte entre las líneas que marcan tu carril"], ["Drive on top of the lane line", "Manejar encima de la línea del carril"], ["Use two lanes for more room", "Usar dos carriles para tener más espacio"], ["Drive partly on the shoulder so others can pass", "Manejar en parte por la orilla de la vía para que otros pasen"]]),
      { en: "True or false: When you drive slower than the flow of traffic, you should stay in the left lane.", es: "Verdadero o falso: si vas más despacio que el resto del tráfico, debes ir por el carril izquierdo.", o: TF, a: 1 }
    ]
  },
  {
    id: "z_yellow", ref: "p. 43",
    t: { es: "Línea amarilla o blanca: qué carriles separa", en: "Yellow lines and white lines" },
    rule: {
      es: "Las líneas amarillas entre carriles separan el tráfico que va en sentidos contrarios: del otro lado vienen carros de frente. En vías divididas (con separador) y en calles de un solo sentido, una línea amarilla continua en el lado izquierdo marca el borde izquierdo de la vía. Las líneas blancas entre carriles separan el tráfico que va en el mismo sentido, y la línea blanca continua de la orilla marca el borde derecho de la vía.",
      en: "Yellow lane lines separate lanes moving in opposite directions: on the other side, oncoming traffic is coming toward you. On divided highways and one-way streets, a single solid yellow line marks the left edge of the roadway. White lane lines separate lanes moving in the same direction, and a solid white line along the side marks the right edge of the roadway."
    },
    why: { es: "El color te dice qué hay al otro lado de la línea antes de ver un carro. Una línea amarilla siempre debe quedarte a la izquierda: si separa carriles, del otro lado viene tráfico de frente; si está en la orilla izquierda, ahí termina la vía. Una línea blanca separa carriles que van en tu mismo sentido o marca la orilla derecha." },
    sit: { es: "De noche y con lluvia, en una avenida ancha, no sabes si el carril de al lado va en tu mismo sentido. Miras la línea: es blanca. Ese carril va contigo. La amarilla, más a la izquierda, separa tu sentido del contrario y no la cruzas para pasar a otro carro." },
    world: "En muchos países de Europa las líneas del centro son blancas. En Estados Unidos, el color amarillo indica sentidos contrarios o el borde izquierdo de la vía. Si una línea amarilla te queda a la derecha, vas en sentido contrario.",
    q: [
      Q4("Yellow lane lines separate:", "Las líneas amarillas entre carriles separan:", [["Lanes moving in opposite directions", "Carriles que van en sentidos contrarios"], ["Lanes moving in the same direction", "Carriles que van en el mismo sentido"], ["The road from the sidewalk", "La calle de la acera"], ["Parking spaces", "Espacios de estacionamiento"]]),
      Q4("White lane lines separate:", "Las líneas blancas entre carriles separan:", [["Lanes moving in the same direction", "Carriles que van en el mismo sentido"], ["Lanes moving in opposite directions", "Carriles que van en sentidos contrarios"], ["Bicycle lanes from sidewalks", "Los carriles de bicicletas de las aceras"], ["Through lanes from turning lanes only", "Solo los carriles que siguen derecho de los de giro"]]),
      Q4("On a divided highway or a one-way street, a single solid yellow line along the left side marks:", "En una vía dividida o en una calle de un solo sentido, una línea amarilla continua en el lado izquierdo marca:", [["The left edge of the roadway", "El borde izquierdo de la vía"], ["A lane for passing", "Un carril para pasar a otros carros"], ["A lane where oncoming traffic may enter", "Un carril por el que puede entrar tráfico de frente"], ["A place where you may park", "Un lugar donde puedes estacionar"]])
    ]
  },
  {
    id: "z_broken", ref: "p. 43-44",
    t: { es: "Línea punteada o continua: cuándo puedes cruzarla", en: "Broken lines and solid lines" },
    rule: {
      es: "Línea punteada: puedes cruzarla cuando sea seguro (blanca punteada, para cambiar de carril; amarilla punteada, para pasar a otro carro). Una línea continua limita el cruce, y lo que significa depende del color y de si es sencilla o doble. Línea blanca continua sencilla: a los dos lados se va en el mismo sentido, pero desalienta cruzarla; no la cruces salvo que debas hacerlo para evitar un peligro. Se usa, por ejemplo, cerca de las intersecciones. Doble línea blanca continua: está prohibido cruzarla para cambiar de carril. Doble amarilla continua: nadie puede pasar a otro carro, en ninguno de los dos sentidos; cuando sea seguro, puedes cruzarla para girar a la izquierda (por ejemplo, para entrar a una casa o a un negocio) o para pasar a un ciclista. Si la doble amarilla es continua de tu lado y punteada del otro, tú no puedes pasar; si es punteada de tu lado, puedes pasar cuando sea seguro.",
      en: "A broken line may be crossed when it is safe (a broken white line to change lanes; a broken yellow line to pass a car ahead). A solid line restricts crossing, and its meaning depends on its color and on whether it is single or double. A single solid white line has traffic moving in the same direction on both sides, but it discourages crossing: do not cross it unless you must do so to avoid a hazard. It is used, for example, near intersections. Double solid white lines: crossing them to change lanes is not allowed. Double solid yellow lines: no passing in either direction; when it is safe, you may cross them to turn left or to pass a bicyclist. If the double yellow line is solid on your side and broken on the other, you may not pass; if it is broken on your side, you may pass when it is safe."
    },
    why: { es: "Las líneas amarillas continuas de no pasar se pintan donde no hay distancia de visibilidad suficiente para adelantar con seguridad, como en curvas y lomas. Las blancas continuas marcan tramos donde cambiar de carril es riesgoso, como la llegada a una intersección; la doble blanca lo prohíbe del todo." },
    sit: { es: "Vas detrás de un camión lento por una carretera de dos sentidos. La línea del centro es doble amarilla continua. Aunque no veas venir a nadie, no lo pasas: esperas a que la línea de tu lado sea punteada." },
    world: "",
    q: [
      Q4("A single broken white line means:", "Una línea blanca punteada significa:", [["You may cross it to change lanes when it is safe", "Puedes cruzarla para cambiar de carril cuando sea seguro"], ["You must never cross it", "Nunca debes cruzarla"], ["Oncoming traffic is on the other side", "Del otro lado vienen carros de frente"], ["The lane is for buses only", "El carril es solo para autobuses"]]),
      Q4("What is the difference between a single solid white line and double solid white lines?", "¿Qué diferencia hay entre una línea blanca continua sencilla y una doble línea blanca continua?", [["A single solid white line discourages crossing; double solid white lines prohibit it", "La sencilla desalienta cruzarla; la doble prohíbe cruzarla"], ["There is no difference: you may never cross either one", "No hay diferencia: nunca puedes cruzar ninguna de las dos"], ["A single solid white line prohibits crossing; double lines only discourage it", "La sencilla prohíbe cruzarla; la doble solo lo desalienta"], ["Both may be crossed whenever traffic is light", "Las dos se pueden cruzar cuando hay poco tráfico"]]),
      Q4("Double solid yellow lines mean:", "La doble línea amarilla continua significa:", [["No passing in either direction, but you may cross them to turn left when it is safe", "Prohibido pasar en los dos sentidos, pero puedes cruzarla para girar a la izquierda cuando sea seguro"], ["You may pass if no traffic is coming", "Puedes pasar si no viene nadie"], ["You may never cross them, not even to turn left", "Nunca puedes cruzarla, ni siquiera para girar a la izquierda"], ["Only drivers on one side may pass", "Solo pueden pasar los conductores de uno de los lados"]])
    ]
  },
  {
    id: "z_light", ref: "p. 51",
    t: { es: "El semáforo", en: "Traffic signals" },
    rule: {
      es: "Rojo: alto completo en la línea de pare (si no hay línea, antes del cruce peatonal; si tampoco hay, antes de la intersección) y espera hasta que cambie a verde. (Después de parar, puedes girar a la derecha en rojo si ningún letrero NO TURN ON RED lo prohíbe y la vía está libre: lo verás en la etapa Derecho de paso.) Amarillo: aviso de que va a cambiar a rojo; detente si puedes hacerlo con seguridad. Verde: avanza, pero solo si la intersección está libre.",
      en: "Red light: come to a complete stop at the stop line (if there is no stop line, before the crosswalk; if there is neither, before entering the intersection) and remain stopped until the light turns green. (After stopping, you may turn right on red if there is not a NO TURN ON RED sign and the way is clear; you will study this later.) Yellow light: a warning that the light is changing to red; stop if you can safely do so. Green light: go, but only if the intersection is clear."
    },
    why: { es: "El amarillo existe para que nadie quede en medio de la intersección cuando los otros arrancan. Y el verde no te garantiza nada: solo dice que la luz de los demás está en rojo, no que todos la respetaron." },
    sit: { es: "Te acercas a una intersección y la luz cambia a amarillo. Estás lejos y puedes frenar con suavidad: frenas. Si ya estuvieras encima de la intersección y frenar fuera peligroso, seguirías." },
    world: "En algunos países el verde parpadea antes de cambiar, o el rojo y el amarillo se encienden juntos antes del verde. En Florida, el semáforo pasa de verde a amarillo, de amarillo a rojo y de rojo a verde.",
    q: [
      Q4("A steady yellow light means:", "Una luz amarilla fija significa:", [["The light is changing to red; stop if you can safely do so", "La luz va a cambiar a rojo; detente si puedes hacerlo con seguridad"], ["Speed up to clear the intersection", "Acelera para pasar la intersección"], ["Go; it is the same as green", "Avanza; es igual que la verde"], ["Stop immediately, even if you are already in the intersection", "Detente de inmediato, aunque ya estés dentro de la intersección"]]),
      Q4("A green light means:", "Una luz verde significa:", [["Go, but only if the intersection is clear", "Avanza, pero solo si la intersección está libre"], ["Go immediately; you always have the right-of-way", "Avanza de inmediato: siempre tienes el derecho de paso"], ["Stop and then go", "Detente y luego avanza"], ["Only turning vehicles may go", "Solo pueden avanzar los que giran"]]),
      Q4("At a red light with a marked stop line, where must you stop?", "En una luz roja con línea de pare pintada, ¿dónde debes detenerte?", [["At the stop line", "En la línea de pare"], ["In the middle of the crosswalk", "En la mitad del cruce peatonal"], ["Inside the intersection", "Dentro de la intersección"], ["Past the crosswalk, at the edge of the intersection", "Después del cruce peatonal, al borde de la intersección"]])
    ]
  },
  {
    id: "z_colors", ref: "p. 46 y 49",
    t: { es: "Los colores de las señales", en: "Traffic sign colors" },
    rule: {
      es: "El color de una señal te dice de qué se trata antes de poder leerla. Rojo: pare, ceda, no entre. Amarillo: advertencia. Anaranjado: obras en la vía. Blanco con negro: una regla (por ejemplo, el límite de velocidad). Verde: direcciones y distancias. Azul: servicios. Café: parques, miradores y sitios de interés. Las señales de advertencia normalmente son amarillas y con forma de diamante (rombo).",
      en: "A sign's color tells you what it is about before you can read it. Red: stop, yield, do not enter. Yellow: general warning. Orange: construction and maintenance. White and black: regulatory (for example, the speed limit). Green: guide and directional information. Blue: services. Brown: recreation areas. Warning signs are normally yellow and diamond-shaped."
    },
    why: { es: "El color y la forma de una señal se reconocen de lejos, antes de poder leer las letras. Eso te da más tiempo para reaccionar, sobre todo si todavía estás aprendiendo inglés." },
    sit: { es: "Vas por una carretera y ves a lo lejos un rombo anaranjado. Todavía no puedes leerlo, pero ya sabes qué es: hay obras adelante. Bajas la velocidad y buscas trabajadores." },
    world: "En Europa y en otros países que siguen la Convención de Viena, las señales de advertencia suelen ser triángulos con borde rojo. En Florida, las señales de advertencia son, normalmente, rombos amarillos.",
    q: [
      Q4("An orange traffic sign warns you about:", "Una señal de tránsito anaranjada te advierte sobre:", [["Construction and maintenance", "Obras y mantenimiento"], ["A hospital nearby", "Un hospital cerca"], ["A school zone", "Una zona escolar"], ["A scenic area", "Un mirador"]]),
      Q4("What color are general warning signs?", "¿De qué color son las señales de advertencia general?", [["Yellow", "Amarillo"], ["Blue", "Azul"], ["Green", "Verde"], ["Brown", "Café"]]),
      Q4("Green signs give you:", "Las señales verdes te dan:", [["Guide or directional information", "Información de direcciones y distancias"], ["A command you must obey", "Una orden que debes obedecer"], ["A warning of danger", "Una advertencia de peligro"], ["Construction information", "Información de obras"]])
    ]
  },
  {
    id: "z_stop", ref: "p. 47",
    t: { es: "PARE y CEDA EL PASO", en: "Stop signs and yield signs" },
    rule: {
      es: "Señal de PARE (STOP, octágono rojo): alto completo siempre, aunque no venga nadie. Se para antes de la línea de pare; si no hay línea, antes del cruce peatonal; si tampoco hay, antes de la intersección, donde puedas ver bien. Señal de CEDA EL PASO (YIELD, triángulo): baja la velocidad y deja pasar a los que cruzan; si no viene nadie, puedes seguir despacio sin parar.",
      en: "Stop sign (red octagon): always come to a complete stop, even if nobody is coming. Stop before the stop line; if there is no stop line, before the crosswalk; if there is neither, before the intersection where you have a clear view. Yield sign (triangle): slow down and give the right-of-way to vehicles crossing your path; if the way is clear, you may move forward slowly without stopping."
    },
    why: { es: "El PARE se pone donde hace falta detenerse para mirar bien lo que viene: por eso no depende de si «crees» que está libre. En el CEDA, en cambio, basta con bajar la velocidad, mirar y dar el paso." },
    sit: { es: "Llegas a un PARE en un barrio, de noche, sin un solo carro. Igual te detienes por completo, miras a los dos lados y arrancas cuando la vía está libre. Pasar despacio sin detenerte es una infracción." },
    world: "Las reglas pueden variar entre países. En Florida, debes detenerte completamente ante una señal de STOP, aunque no haya otros vehículos.",
    q: [
      Q4("At a stop sign you must:", "En una señal de PARE debes:", [["Come to a complete stop", "Hacer un alto completo"], ["Slow down and continue if clear", "Bajar la velocidad y seguir si está libre"], ["Stop only if other cars are present", "Parar solo si hay otros carros"], ["Stop only if pedestrians are in the crosswalk", "Parar solo si hay peatones en el cruce peatonal"]]),
      Q4("A yield sign means:", "Una señal de CEDA EL PASO significa:", [["Slow down and give the right-of-way to vehicles crossing your path", "Bajar la velocidad y dar el paso a los vehículos que cruzan"], ["Always come to a complete stop", "Hacer siempre un alto completo"], ["You have the right-of-way", "Tienes el derecho de paso"], ["Speed up to merge", "Acelerar para incorporarte"]]),
      Q4("At a stop sign there is no stop line and no crosswalk. Where do you stop?", "En una señal de PARE no hay línea de pare ni cruce peatonal. ¿Dónde te detienes?", [["Before the intersection, where you have a clear view of approaching traffic", "Antes de la intersección, donde veas bien el tráfico que viene"], ["In the middle of the intersection", "En la mitad de la intersección"], ["You do not have to stop", "No tienes que parar"], ["Next to the sign post, wherever it is", "Junto al poste de la señal, donde esté"]])
    ]
  },
  {
    id: "z_speed", ref: "p. 68",
    t: { es: "Los límites de velocidad", en: "Speed limits" },
    rule: {
      es: "La velocidad se mide en millas por hora (mph). Obedece siempre el límite que indica el letrero. Si no hay letrero, en Florida el máximo es 30 mph en zonas de negocios, residenciales y dentro de la ciudad, y 55 mph en las demás calles y carreteras. En una zona escolar, el límite normal es 20 mph y rige en el horario que indica el letrero o mientras las luces parpadean. En las autopistas de acceso limitado, la ley permite un máximo de 70 mph, pero solo puedes ir a 70 donde el letrero lo indique; en Florida el límite nunca pasa de 70. El límite es la velocidad más alta con buenas condiciones: con lluvia, niebla o mucho tráfico, debes ir más despacio. No existe un «margen» de 10 mph por encima. Tampoco puedes ir tan despacio que bloquees el tráfico normal, salvo que la seguridad o la ley lo exijan. En las interestatales de cuatro carriles o más, la velocidad mínima es 40 mph, y 50 mph donde el límite señalizado es 70.",
      en: "Speed is measured in miles per hour (mph). Always obey the posted speed limit. Unless otherwise posted, Florida's maximum speeds are 30 mph in municipal, business or residential areas and 55 mph on other streets and highways. In a school zone, the standard limit is 20 mph, in effect during the times shown on the sign or while the beacons are flashing. On limited access highways the law allows a maximum of 70 mph, but you may drive 70 only where it is posted; in Florida the speed limit will never be higher than 70 mph. The speed limit is the fastest speed you may drive under favorable conditions: in rain, fog or heavy traffic, you must drive slower. There is no 10 mph “buffer.” You must not drive so slowly that you impede the normal flow of traffic, unless a lower speed is necessary for safety or to obey the law. On interstate highways with at least four lanes, the minimum speed is 40 mph, and 50 mph where the posted speed limit is 70 mph."
    },
    why: { es: "Cuando duplicas la velocidad, la fuerza del impacto en un choque se multiplica por cuatro. Por eso los límites son más bajos en barrios y zonas escolares, donde hay más peatones." },
    sit: { es: "Entras a un barrio y no ves ningún letrero de velocidad. No es «libre»: el máximo es 30 mph. Más adelante ves una escuela con el letrero de zona escolar de 20 mph y las luces amarillas parpadeando: bajas a 20." },
    world: "Aquí todo es en millas: 30 mph son unos 48 km/h, 55 mph son unos 88 km/h y 70 mph son unos 113 km/h. Si estás acostumbrado a pensar en kilómetros, convierte antes de juzgar si una velocidad es alta o baja.",
    q: [
      Q4("Unless otherwise posted, what is the speed limit in a residential area?", "Si no hay letrero, ¿cuál es el límite de velocidad en una zona residencial?", [["30 mph", "30 mph"], ["20 mph", "20 mph"], ["45 mph", "45 mph"], ["55 mph", "55 mph"]]),
      Q4("What is the standard speed limit in a school zone while it is in effect?", "¿Cuál es el límite estándar en una zona escolar mientras está en vigor?", [["20 mph", "20 mph"], ["15 mph", "15 mph"], ["30 mph", "30 mph"], ["35 mph", "35 mph"]]),
      Q4("On an interstate highway with four or more lanes where the posted speed limit is 70 mph, the minimum speed is:", "En una interestatal de cuatro carriles o más donde el límite señalizado es 70 mph, la velocidad mínima es:", [["50 mph", "50 mph"], ["40 mph", "40 mph"], ["55 mph", "55 mph"], ["There is no minimum", "No hay mínimo"]])
    ]
  },
  {
    id: "z_signal", ref: "p. 69",
    t: { es: "La direccional: avisa antes de moverte", en: "Turn signals" },
    rule: {
      es: "Pon la direccional por lo menos 100 pies antes de girar (unos 30 metros, cerca de seis carros). También es obligatoria por ley para cambiar de carril o pasar a otro carro. Si no funciona, avisa con el brazo, desde el lado izquierdo del vehículo (por la ventana del conductor): recto hacia afuera, giro a la izquierda; hacia arriba, giro a la derecha; hacia abajo, frenar o parar.",
      en: "Before turning, give a turn signal at least 100 feet before your turn. Turn signals are also required by law when changing lanes or passing a vehicle. If they do not work, use hand signals from the left side of the vehicle: arm straight out for a left turn, arm up for a right turn, arm down to slow or stop."
    },
    why: { es: "Los demás no pueden saber qué vas a hacer. La direccional es la forma de decirle al de atrás «voy a frenar para girar» con tiempo para que él también frene." },
    sit: { es: "Vas a girar a la derecha en la próxima esquina. Media cuadra antes pones la direccional, y solo después empiezas a frenar. Si frenaras primero, el de atrás no sabría por qué." },
    world: "",
    q: [
      Q4("You must give a turn signal at least how far before making your turn?", "¿Con cuánta distancia mínima debes poner la direccional antes de girar?", [["100 feet", "100 pies"], ["10 feet", "10 pies"], ["50 feet", "50 pies"], ["500 feet", "500 pies"]]),
      { en: "True or false: Turn signals are required by law when changing lanes.", es: "Verdadero o falso: la direccional es obligatoria por ley al cambiar de carril.", o: TF, a: 0 },
      Q4("Hand signals must be given from:", "Las señales de mano se hacen desde:", [["The left side of the vehicle", "El lado izquierdo del vehículo"], ["The right side of the vehicle", "El lado derecho del vehículo"], ["Either side", "Cualquiera de los dos lados"], ["The rear window", "La ventana de atrás"]])
    ]
  },
  {
    id: "z_blind", ref: "p. 60",
    t: { es: "Espejos y puntos ciegos", en: "Blind spots" },
    rule: {
      es: "Los puntos ciegos son las zonas junto a las esquinas traseras del carro que no se ven en los espejos. Antes de cambiar de carril o pasar a otro carro: mira los espejos y además voltea la cabeza para ver esa zona. Tampoco te quedes manejando en el punto ciego de otro: avanza o quédate atrás para que te pueda ver. Entre más grande el vehículo, más grandes sus puntos ciegos.",
      en: "Blind spots are areas near the left and right rear corners of your vehicle that you cannot see in your mirrors. Before you change lanes or pass: check your mirrors and also turn your head to make sure these areas are clear. Do not drive in someone else's blind spot: move forward or drop back so the other driver can see you. The larger the vehicle, the larger the blind spots."
    },
    why: { es: "Un carro entero, y más una moto, cabe en el punto ciego. El espejo puede mostrarte el carril libre justo cuando hay alguien al lado. Para verlo, tienes que voltear la cabeza." },
    sit: { es: "Quieres pasarte al carril izquierdo. Espejo: nadie. Volteas la cabeza un segundo sobre el hombro izquierdo: hay una moto justo al lado. Esperas a que pase y entonces cambias." },
    world: "",
    q: [
      Q4("Blind spots are:", "Los puntos ciegos son:", [["Areas near the rear corners of your vehicle that you cannot see in your mirrors", "Zonas cerca de las esquinas traseras del vehículo que no se ven en los espejos"], ["Spots on a dirty windshield", "Manchas en un parabrisas sucio"], ["Dark areas with no street lights", "Zonas oscuras sin alumbrado"], ["The area directly in front of your car", "La zona justo delante de tu carro"]]),
      Q4("Before changing lanes, you should check your mirrors and:", "Antes de cambiar de carril, debes mirar los espejos y:", [["Turn your head to check your blind spot", "Voltear la cabeza para revisar el punto ciego"], ["Speed up quickly", "Acelerar rápido"], ["Honk your horn", "Tocar la bocina"], ["Turn on your hazard lights", "Poner las luces de emergencia"]]),
      { en: "True or false: It is safe to stay in another driver's blind spot as long as you keep the same speed.", es: "Verdadero o falso: es seguro quedarte en el punto ciego de otro conductor mientras mantengas la misma velocidad.", o: TF, a: 1 }
    ]
  },
  {
    id: "z_follow", ref: "p. 61",
    t: { es: "La distancia con el de adelante", en: "Following distance" },
    rule: {
      es: "Deja por lo menos cuatro segundos entre tú y el carro de adelante: los choques por detrás casi siempre se deben a ir demasiado cerca. Cómo medirlo: cuando el carro de adelante pase un poste, cuenta «mil uno, mil dos, mil tres, mil cuatro»; si llegas al poste antes de terminar, vas muy cerca. Con lluvia, de noche, con niebla o con carga, deja más.",
      en: "Keep a minimum following distance of four seconds between you and the vehicle in front of you: rear-end collisions are almost always caused by following too closely. To measure it: when the vehicle ahead passes a fixed marker such as a pole, count “one-thousand-one” to “one-thousand-four”; if you reach the marker before you finish, you are following too closely. Increase your following distance in rain, at night, in fog or with a heavy load."
    },
    why: { es: "Desde que ves el peligro hasta que pisas el freno pasan entre tres cuartos de segundo y un segundo, y en ese tiempo el carro sigue avanzando a la misma velocidad. Los cuatro segundos te dan espacio para reaccionar y frenar sin chocar con el de adelante." },
    sit: { es: "Empieza a llover en la autopista. El de adelante pasa bajo un puente; cuentas y llegas al puente en «mil dos». Sueltas el acelerador hasta que puedas contar más de cuatro segundos." },
    world: "",
    q: [
      Q4("In good weather, what is the minimum following distance you should keep?", "Con buen clima, ¿cuál es la distancia mínima que debes dejar con el de adelante?", [["Four seconds", "Cuatro segundos"], ["One second", "Un segundo"], ["One car length", "El largo de un carro"], ["Two seconds", "Dos segundos"]]),
      Q4("You should increase your following distance when:", "Debes aumentar la distancia con el de adelante cuando:", [["It is raining or the road is wet", "Llueve o la vía está mojada"], ["The road is dry and clear", "La vía está seca y despejada"], ["You are late", "Vas tarde"], ["The car ahead is small", "El carro de adelante es pequeño"]]),
      Q4("Rear-end collisions are almost always caused by:", "Los choques por detrás casi siempre son causados por:", [["Following too closely", "Ir demasiado cerca del de adelante"], ["Driving too slowly", "Manejar muy despacio"], ["Using turn signals", "Usar la direccional"], ["Bright headlights", "Las luces altas"]])
    ]
  },
  {
    id: "z_belt", ref: "p. 27-28",
    t: { es: "El cinturón de seguridad", en: "Safety belts" },
    rule: {
      es: "Ponte el cinturón cada vez que manejes, aunque el viaje sea corto. La ley de Florida exige el cinturón al conductor, a los pasajeros del asiento delantero y a todos los pasajeros menores de 18 años, en cualquier asiento. Si un pasajero menor de 18 años no va bien asegurado, la infracción es del conductor; un pasajero de 18 años o más responde por su propia infracción. Aunque la ley no lo exija a los adultos del asiento trasero, lo más seguro es que todos lo usen. Úsalo bien: la parte de abajo sobre las caderas y la de arriba cruzando el pecho, nunca detrás de la espalda. Las bolsas de aire no reemplazan el cinturón.",
      en: "Wear your safety belt every time you drive, even on short trips. Florida law requires the driver, front-seat passengers and all passengers under 18 to wear safety belts. Drivers will be charged with a violation if any passenger under 18 is not properly restrained; passengers 18 or older are charged with their own violation. Even where the law does not require it for adults in the rear seat, everyone should buckle up. Wear both parts: the lap belt around your hips and the shoulder belt across your chest, never tucked behind you. Airbags are not a substitute for safety belts."
    },
    why: { es: "En un choque el carro se detiene, pero tu cuerpo sigue a la misma velocidad. El cinturón te mantiene en el asiento, donde todavía puedes controlar el carro, y evita que salgas despedido o que golpees el volante, el parabrisas o a otros pasajeros. La bolsa de aire está diseñada para funcionar junto con el cinturón, no en lugar de él." },
    sit: { es: "Vas a la tienda, a dos cuadras, con tu hermano de 16 años en el asiento de atrás. Te pones el cinturón y le pides que se lo ponga: por ser menor de 18 años, la ley se lo exige en cualquier asiento, y si no lo lleva, la infracción es tuya." },
    world: "",
    q: [
      Q4("Airbags are:", "Las bolsas de aire:", [["Not a substitute for safety belts", "No reemplazan el cinturón de seguridad"], ["A replacement for safety belts", "Reemplazan el cinturón de seguridad"], ["Only useful on highways", "Solo sirven en autopistas"], ["More effective when you sit close to the wheel", "Funcionan mejor si te sientas cerca del volante"]]),
      Q4("How should you wear the lap belt?", "¿Cómo se usa la parte de abajo del cinturón?", [["Around your hips", "Sobre las caderas"], ["Across your stomach", "Sobre el estómago"], ["Behind your back", "Detrás de la espalda"], ["Loose, for comfort", "Suelta, para ir más cómodo"]]),
      Q4("If a passenger under 18 is not wearing a safety belt, who will be charged with the violation?", "Si un pasajero menor de 18 años no lleva puesto el cinturón, ¿a quién se le aplica la infracción?", [["The driver", "Al conductor"], ["The passenger", "Al pasajero"], ["The owner of the vehicle, even if not in it", "Al dueño del vehículo, aunque no vaya en él"], ["No one, if the passenger is in the rear seat", "A nadie, si el pasajero va en el asiento de atrás"]])
    ]
  },
  {
    id: "z_child", ref: "p. 27-28",
    t: { es: "Sillas para niños", en: "Child restraints" },
    rule: {
      es: "En Florida, quien maneja debe llevar a todo niño de 5 años o menos en un sistema de retención infantil aprobado por el gobierno federal y probado en choques. Hasta los 3 años: una silla para niños separada o la silla integrada del vehículo. De 4 a 5 años: una silla separada, una silla integrada o un asiento elevado (booster seat). Para niños de 4 y 5 años, la ley permite usar solo el cinturón en casos limitados, por ejemplo, si los lleva como favor alguien que no es de su familia inmediata o en una emergencia médica. Desde los 6 años y hasta los 17, la ley exige por lo menos el cinturón de seguridad. Recomendación de seguridad del manual, no requisito de la ley: los menores de 13 años deberían ir en el asiento de atrás, porque las bolsas de aire pueden herir o matar a niños pequeños en el asiento delantero, y nunca se debe poner una silla mirando hacia atrás frente a una bolsa de aire.",
      en: "In Florida, the driver must secure every child 5 years of age or younger in a crash-tested, federally approved child restraint device. Through age 3: a separate carrier or the vehicle's integrated child seat. Ages 4 and 5: a separate carrier, an integrated child seat or a booster seat. For children ages 4 and 5, the law allows a safety belt alone only in limited cases, for example when the driver is not a member of the child's immediate family and is transporting the child as a favor, or in a medical emergency. From age 6 through 17, the law requires at least a safety belt. Safety advice from the handbook, not a legal requirement: children under 13 should ride in the rear seat, because airbags can injure or kill young children in the front seat, and a rear-facing car seat should never be placed in front of an airbag."
    },
    why: { es: "El cinturón del carro está diseñado para un adulto. La silla o el asiento elevado lo adapta al tamaño del niño para que lo proteja en un choque. La bolsa de aire, que protege a un adulto, se abre con una fuerza que puede herir gravemente a un niño pequeño." },
    sit: { es: "Llevas a tu hijo de 2 años y a tu sobrina de 5 al parque. El niño va en su silla y la niña en su asiento elevado, con el cinturón bien ajustado. Los dos van atrás: la ley no lo exige, pero es lo que recomienda el manual." },
    world: "",
    q: [
      Q4("Under Florida law, a child aged 3 or younger must ride in:", "Según la ley de Florida, un niño de 3 años o menos debe ir en:", [["A separate child carrier or the vehicle's integrated child seat", "Una silla para niños separada o la silla integrada del vehículo"], ["A booster seat or a safety belt", "Un asiento elevado o con el cinturón"], ["A safety belt, if the child rides in the rear seat", "Con el cinturón, si va en el asiento de atrás"], ["An adult's lap, if the trip is short", "En las piernas de un adulto, si el viaje es corto"]]),
      Q4("A 5-year-old is riding with a parent. Which of these meets Florida law?", "Un niño de 5 años va con su papá o su mamá. ¿Cuál de estas opciones cumple la ley de Florida?", [["A booster seat", "Un asiento elevado (booster seat)"], ["An adult safety belt alone, in any seat", "Solo el cinturón de adulto, en cualquier asiento"], ["An adult's lap", "Las piernas de un adulto"], ["No restraint, because child seats are required only through age 4", "Nada, porque la silla solo se exige hasta los 4 años"]]),
      { en: "True or false: Florida law specifically requires every child under 13 to ride in the rear seat.", es: "Verdadero o falso: la ley de Florida exige expresamente que todo niño menor de 13 años vaya en el asiento de atrás.", o: TF, a: 1 }
    ]
  }
];

Object.assign(LESSON, {
  z_right: { hook: { q: "Sales a una calle de dos sentidos. ¿Por cuál lado manejas?", o: ["Por la derecha", "Por la izquierda", "Por el centro, que hay más espacio"] }, tip: "Siempre a la derecha: en una calle de dos sentidos, la línea amarilla queda a tu izquierda.", scene: { t: "lines", c: "yb", items: [["car", 215, 120, 270, "other"], ["arrow", "M193,120 H110", "other"]] }, sceneFull: { t: "lines", c: "yb", items: [["car", 215, 120, 270, "other"], ["arrow", "M193,120 H110", "other"], ["car", 80, 180, 90, "you", "Tú"], ["arrow", "M104,180 H200", "you"]] } },
  z_yellow: { hook: { q: "Ves una línea amarilla pintada en el centro de la calle. ¿Qué te está diciendo?", o: ["Del otro lado vienen carros de frente", "Del otro lado van carros en mi mismo sentido", "Que ahí se puede estacionar"] }, tip: "Amarilla: sentidos contrarios o borde izquierdo. Blanca: mismo sentido o borde derecho.", scene: { t: "lines", c: "yy", items: [["car", 80, 180, 90, "you", "Tú"]] }, sceneFull: { t: "lines", c: "yy", items: [["car", 80, 180, 90, "you", "Tú"], ["car", 215, 120, 270, "other"], ["arrow", "M193,120 H110", "other"], ["txt", 150, 84, "amarilla = sentidos contrarios"]] } },
  z_broken: { hook: { q: "Vas detrás de un carro lento. La línea del centro es doble amarilla continua y no ves venir a nadie. ¿Puedes pasarlo?", o: ["No: con doble amarilla continua no se pasa", "Sí, si no viene nadie", "Sí, pero solo si toco la bocina primero"] }, tip: "Punteada: la cruzo si es seguro. Blanca continua: no la cruzo salvo para evitar un peligro. Doble blanca: prohibido cruzarla. Doble amarilla: no paso a otro carro, pero sí la cruzo para girar a la izquierda.", scene: { t: "lines", c: "yy", items: [["car", 70, 180, 90, "you", "Tú"], ["car", 150, 180, 90, "other"]] } },
  z_light: { hook: { q: "Te acercas a una intersección y la luz cambia a amarillo. Puedes frenar sin problema. ¿Qué haces?", o: ["Freno y paro", "Acelero para alcanzar a pasar", "Sigo igual: amarillo es como verde"] }, tip: "Rojo: paro en la línea. Amarillo no es «apúrate»: es «detente si puedes hacerlo con seguridad». Verde: avanzo solo si está libre.", scene: { t: "plain", items: [["biglight", "y"]] } },
  z_colors: { hook: { q: "A lo lejos ves una señal anaranjada con forma de diamante (rombo). Todavía no alcanzas a leerla. ¿Qué te avisa?", o: ["Obras en la vía", "Un hospital", "El límite de velocidad"] }, tip: "Rojo: pare o no entre. Amarillo: advertencia. Anaranjado: obras. Verde: direcciones.", scene: { t: "plain", items: [["sign", 150, 145, "dia", "#f08a00", "?", "#111", 2.2]] }, sceneFull: { t: "plain", items: [["sign", 60, 70, "oct", "#d1242f", "STOP", "#fff"], ["cap", 60, 118, "rojo"], ["sign", 150, 70, "dia", "#f2c200", "!", "#111"], ["cap", 150, 118, "amarillo"], ["sign", 240, 70, "dia", "#f08a00", "!", "#111"], ["cap", 240, 118, "anaranjado"], ["sign", 60, 200, "rect", "#ffffff", "30", "#111"], ["cap", 60, 248, "blanco"], ["sign", 150, 200, "wide", "#0a7d3b", "MIAMI", "#fff"], ["cap", 150, 248, "verde"], ["sign", 240, 200, "wide", "#1259c3", "H", "#fff"], ["cap", 240, 248, "azul"]] } },
  z_stop: { hook: { q: "¿Cuál es la diferencia entre PARE (STOP) y CEDA EL PASO (YIELD)?", o: ["En PARE me detengo siempre; en CEDA, solo si hace falta para dar el paso", "Son lo mismo: bajo la velocidad y sigo", "En CEDA me detengo siempre; en PARE, solo si viene alguien"] }, tip: "PARE: las llantas quietas, siempre. CEDA: bajo la velocidad, miro y doy el paso.", scene: { t: "plain", items: [["sign", 90, 140, "oct", "#d1242f", "STOP", "#fff", 1.7], ["sign", 210, 140, "tri", "#ffffff", "YIELD", "#d1242f", 1.7]] } },
  z_speed: { hook: { q: "Entras a un barrio residencial y no ves ningún letrero de velocidad. ¿Cuál es el máximo?", o: ["30 millas por hora", "45 millas por hora", "No hay límite si no hay letrero"] }, tip: "Manda el letrero. Sin letrero: barrio 30 y carretera 55. Escuela: 20 mientras rige. Autopista: 70 solo si está señalizado. Mínimo en interestatales: 40 (50 si el límite es 70).", scene: { t: "plain", items: [["sign", 150, 140, "rect", "#ffffff", "?", "#111", 2]] }, sceneFull: { t: "plain", items: [["sign", 45, 140, "rect", "#ffffff", "20", "#111"], ["cap", 45, 196, "escuela"], ["sign", 115, 140, "rect", "#ffffff", "30", "#111"], ["cap", 115, 196, "barrio"], ["sign", 185, 140, "rect", "#ffffff", "55", "#111"], ["cap", 185, 196, "carretera"], ["sign", 255, 140, "rect", "#ffffff", "70", "#111"], ["cap", 255, 196, "autopista"]] } },
  z_signal: { hook: { q: "Vas a girar a la derecha en la próxima esquina. ¿Cuándo pones la direccional?", o: ["Por lo menos 100 pies antes de la esquina", "Cuando ya estoy girando", "Solo si hay carros detrás"] }, tip: "100 pies antes: primero aviso, después freno, después giro.", scene: { t: "cross", items: [["car", 170, 252, 0, "you", "Tú"], ["arrow", "M170,228 Q170,170 236,170", "you"], ["txt", 216, 236, "100 ft"]] } },
  z_blind: { hook: { q: "Quieres pasarte al carril izquierdo. Miras el espejo y no ves a nadie. ¿Ya puedes cambiarte?", o: ["No: primero volteo la cabeza para ver el punto ciego", "Sí: el espejo lo muestra todo", "Sí, si pongo la direccional"] }, tip: "Espejo, direccional, cabeza… y entonces cambio.", scene: { t: "hwy", items: [["car", 160, 160, 90, "you", "Tú"]] }, sceneFull: { t: "hwy", items: [["car", 160, 160, 90, "you", "Tú"], ["car", 122, 120, 90, "other"], ["txt", 122, 92, "punto ciego"]] } },
  z_follow: { hook: { q: "Vas por la autopista detrás de otro carro. ¿Qué distancia debes dejar?", o: ["Por lo menos cuatro segundos", "Un carro de distancia", "Muy poca, para que nadie se meta"] }, tip: "Mil uno, mil dos, mil tres, mil cuatro: cuatro segundos, y más si llueve.", scene: { t: "hwy", items: [["car", 60, 160, 90, "you", "Tú"], ["car", 235, 160, 90, "other"]] }, sceneFull: { t: "hwy", items: [["car", 60, 160, 90, "you", "Tú"], ["car", 235, 160, 90, "other"], ["txt", 148, 150, "← 4 segundos →"]] } },
  z_belt: { hook: { q: "Vas a la tienda, a dos cuadras. Tu carro tiene bolsas de aire. ¿Te pones el cinturón?", o: ["Sí, siempre", "No hace falta: es muy cerca", "No: para eso están las bolsas de aire"] }, tip: "Cinturón siempre. La ley lo exige al conductor, a quien va adelante y a todo menor de 18; la bolsa de aire no lo reemplaza.", scene: { t: "plain", items: [["emoji", 150, 140, "🚗", 120]] }, sceneFull: { t: "plain", items: [["emoji", 150, 105, "🚗", 96], ["cap", 150, 190, "Cinturón siempre"], ["cap", 150, 222, "Aunque sea muy cerca"]] } },
  z_child: { hook: { q: "Vas a llevar en tu carro a un niño de 3 años. ¿Qué exige la ley de Florida?", o: ["Una silla para niños aprobada", "Basta con el cinturón si va atrás", "Puede ir en las piernas de un adulto"] }, tip: "Hasta 3 años: silla. 4 y 5: silla o asiento elevado. Hasta los 17: por lo menos el cinturón. Menores de 13: atrás (recomendación, no ley).", scene: { t: "plain", items: [["emoji", 150, 140, "🧒", 120]] } }
});

GLOSSARY.push(
  { m: "m0", en: "two-way road", es: "calle de dos sentidos", d: "Calle por la que van carros en las dos direcciones.", x: "On a two-way road, drive on the right side." },
  { m: "m0", en: "one-way street", es: "calle de un solo sentido", d: "Calle por la que todos los carros van en la misma dirección.", x: "Do not enter a one-way street the wrong way." },
  { m: "m0", en: "flow of traffic", es: "ritmo del tráfico", d: "La velocidad a la que van los demás carros.", x: "Drive with the flow of traffic, within the speed limit." },
  { m: "m0", en: "lane line", es: "línea de carril", d: "Línea pintada que separa un carril de otro. Blanca: mismo sentido. Amarilla: sentidos contrarios.", x: "White lane lines separate lanes moving in the same direction." },
  { m: "m0", en: "broken line", es: "línea punteada", d: "Línea pintada a trazos. Se puede cruzar cuando sea seguro.", x: "You may cross a broken line when it is safe." },
  { m: "m0", en: "solid line", es: "línea continua", d: "Línea pintada sin cortes. Su significado depende del color y de si es sencilla o doble: la blanca continua sencilla desalienta cruzarla (solo se cruza para evitar un peligro); la doble blanca continua prohíbe cruzarla; con línea amarilla continua de tu lado, no puedes pasar a otro carro.", x: "A single solid white line discourages lane changes; double solid white lines prohibit them." },
  { m: "m0", en: "edge", es: "borde", d: "El límite de la vía. La línea blanca continua marca el borde derecho; en vías divididas y calles de un solo sentido, la amarilla continua marca el borde izquierdo.", x: "A solid white line marks the right edge of the roadway." },
  { m: "m0", en: "divided highway", es: "vía dividida", d: "Vía en la que los dos sentidos van separados por un separador, una franja o una barrera.", x: "On divided highways, a solid yellow line marks the left edge of the roadway." },
  { m: "m0", en: "roadway", es: "vía / calzada", d: "La parte de la calle por donde van los carros.", x: "Stay on the roadway." },
  { m: "m0", en: "pass", es: "pasar / rebasar", d: "Adelantar a otro carro que va más despacio.", x: "Do not pass when there are double solid yellow lines." },
  { m: "m0", en: "change lanes", es: "cambiar de carril", d: "Moverse de un carril a otro.", x: "Signal before you change lanes." },
  { m: "m0", en: "red light", es: "luz roja", d: "Alto completo hasta que cambie a verde. Después de parar, puedes girar a la derecha si no hay un letrero que lo prohíba y la vía está libre.", x: "Stop at the stop line for a red light." },
  { m: "m0", en: "yellow light", es: "luz amarilla", d: "Aviso de que la luz va a cambiar a roja.", x: "A yellow light means stop if you can safely do so." },
  { m: "m0", en: "green light", es: "luz verde", d: "Avanza, pero solo si la intersección está libre.", x: "On a green light, go only if the intersection is clear." },
  { m: "m0", en: "steady", es: "fija (que no parpadea)", d: "Luz que se queda encendida, sin parpadear. Lo contrario es «flashing».", x: "A steady yellow light." },
  { m: "m0", en: "stop sign", es: "señal de PARE", d: "Octágono rojo. Alto completo siempre.", x: "Come to a complete stop at a stop sign." },
  { m: "m0", en: "yield sign", es: "señal de CEDA EL PASO", d: "Triángulo con la punta hacia abajo. Baja la velocidad y da el paso; si no viene nadie, puedes seguir sin detenerte.", x: "Slow down at a yield sign." },
  { m: "m0", en: "warning sign", es: "señal de advertencia", d: "Señal que avisa de algo adelante. Normalmente es amarilla y con forma de diamante (rombo).", x: "Warning signs are normally yellow and diamond-shaped." },
  { m: "m0", en: "regulatory", es: "reglamentaria", d: "Señal que da una orden o pone un límite. Es obligatoria por ley.", x: "Regulatory signs control traffic." },
  { m: "m0", en: "construction", es: "obras en la vía", d: "Trabajos de reparación o construcción en la calle.", x: "Orange signs warn of construction." },
  { m: "m0", en: "diamond-shaped", es: "diamante (rombo)", d: "Un cuadrado apoyado en una punta: la forma de las señales amarillas de advertencia.", x: "A diamond-shaped yellow sign is a warning." },
  { m: "m0", en: "school zone", es: "zona escolar", d: "Tramo de calle junto a una escuela, con un límite de velocidad más bajo durante el horario indicado en el letrero o mientras las luces parpadean.", x: "The speed limit in a school zone is 20 mph." },
  { m: "m0", en: "residential area", es: "zona residencial / barrio", d: "Zona de casas y apartamentos.", x: "Unless otherwise posted, the speed limit in a residential area is 30 mph." },
  { m: "m0", en: "posted", es: "indicado en un letrero", d: "Lo que dice la señal. «Unless otherwise posted» = a menos que un letrero diga otra cosa.", x: "Obey the posted speed limit." },
  { m: "m0", en: "limited access highway", es: "autopista de acceso limitado", d: "Vía rápida a la que solo se entra y se sale por rampas. Su límite máximo legal es 70 mph, pero vale el límite que indique el letrero.", x: "On limited access highways, the speed limit is never higher than 70 mph." },
  { m: "m0", en: "highway", es: "carretera", d: "En la ley, cualquier vía pública. En la práctica, vía principal entre ciudades o zonas.", x: "The speed limit on highways is 55 mph unless otherwise posted." },
  { m: "m0", en: "minimum speed", es: "velocidad mínima", d: "La velocidad más baja permitida en ciertas vías. En las interestatales de cuatro carriles o más es 40 mph, y 50 mph donde el límite es 70. Se puede ir más despacio si la seguridad lo exige.", x: "Where the posted speed limit is 70 mph, the minimum speed is 50 mph." },
  { m: "m0", en: "impede", es: "entorpecer / bloquear", d: "Estorbar el paso normal del tráfico, por ejemplo, manejando demasiado despacio sin un motivo de seguridad.", x: "You must not drive so slowly that you impede traffic." },
  { m: "m0", en: "turn signal", es: "direccional", d: "Luz que parpadea para avisar que vas a girar o cambiar de carril.", x: "Give a turn signal at least 100 feet before turning." },
  { m: "m0", en: "hand signal", es: "señal de mano", d: "Aviso con el brazo izquierdo por la ventana cuando no hay direccional.", x: "Hand signals must be given from the left side." },
  { m: "m0", en: "feet", es: "pies", d: "Medida de distancia. 1 pie = 30 cm. 100 pies = unos 30 metros.", x: "Signal 100 feet before your turn." },
  { m: "m0", en: "blind spot", es: "punto ciego", d: "Zona junto al carro que no se ve en los espejos.", x: "Turn your head to check your blind spot." },
  { m: "m0", en: "mirror", es: "espejo", d: "Los espejos retrovisores: el del centro y los dos de los lados.", x: "Check your mirrors before changing lanes." },
  { m: "m0", en: "following distance", es: "distancia de seguimiento", d: "El espacio entre tú y el carro de adelante, medido en segundos.", x: "Keep a following distance of four seconds." },
  { m: "m0", en: "following too closely", es: "ir demasiado cerca (ir pegado)", d: "Manejar muy cerca del carro de adelante. También se dice «tailgating».", x: "Following too closely causes rear-end collisions." },
  { m: "m0", en: "rear-end collision", es: "choque por detrás", d: "Cuando un carro golpea por atrás al que va adelante.", x: "Most rear-end collisions can be avoided." },
  { m: "m0", en: "safety belt", es: "cinturón de seguridad", d: "También se dice «seat belt». En Florida es obligatorio para el conductor, los pasajeros de adelante y todos los menores de 18 años.", x: "Wear your safety belt every time." },
  { m: "m0", en: "lap belt", es: "parte de abajo del cinturón", d: "La banda que va sobre las caderas.", x: "Wear the lap belt around your hips." },
  { m: "m0", en: "shoulder belt", es: "parte de arriba del cinturón", d: "La banda que cruza el pecho.", x: "Wear the shoulder belt across your chest." },
  { m: "m0", en: "airbag", es: "bolsa de aire", d: "Bolsa que se infla en un choque para proteger a los ocupantes. Funciona junto con el cinturón, no en su lugar.", x: "Airbags are not a substitute for safety belts." },
  { m: "m0", en: "rear seat", es: "asiento de atrás", d: "Los puestos traseros del carro. El manual recomienda que los menores de 13 años vayan ahí; no es un requisito de la ley.", x: "Children under 13 should ride in the rear seat." },
  { m: "m0", en: "child restraint device", es: "sistema de retención infantil", d: "Silla para niños o asiento elevado aprobado para llevar a un niño en el carro. En Florida es obligatorio para los niños de 5 años o menos.", x: "Children 5 years of age or younger must be secured in a child restraint device." },
  { m: "m0", en: "booster seat", es: "asiento elevado (booster)", d: "Asiento que eleva al niño para que el cinturón del carro le quede bien: sobre las caderas y cruzando el pecho. En Florida se puede usar para niños de 4 y 5 años.", x: "Children ages 4 and 5 may ride in a booster seat." },
  { m: "m0", en: "rear-facing car seat", es: "silla mirando hacia atrás", d: "Silla para bebés o niños pequeños que se instala mirando hacia la parte trasera del carro. Nunca debe ir frente a una bolsa de aire.", x: "Never place a rear-facing car seat in front of an airbag." },
  { m: "m0", en: "crash-tested", es: "probado en choques", d: "Que pasó pruebas de choque. La ley de Florida exige que las sillas para niños sean probadas en choques y aprobadas por el gobierno federal.", x: "Use a crash-tested, federally approved child restraint device." },
  { m: "m0", en: "immediate family", es: "familia inmediata", d: "Los parientes más cercanos del niño. La excepción que permite usar solo el cinturón con niños de 4 y 5 años aplica a quien no es de su familia inmediata y los lleva como favor.", x: "The exception applies when the driver is not a member of the child's immediate family." }
);

CONCEPTS.unshift(...STAGE0);

const MODULES = [
  { id: "m0", t: { es: "Etapa cero: lo básico", en: "The basics" }, intro: "Para quien empieza desde cero. En esta etapa repasas cómo leer la vía (carriles, líneas, semáforo, señales y límites de velocidad) y las reglas del cinturón y de las sillas para niños.", ids: STAGE0.map(c => c.id), stamp: { icon: "🛣️", name: "Lee la calle", msg: "Completaste la etapa Lo básico. Repasaste los carriles, las líneas, el semáforo, las señales, los límites de velocidad, el cinturón y las sillas para niños." } },
  { id: "m1", t: MODULE.t, intro: "En esta etapa repasas quién debe ceder el paso en cada situación (intersecciones, giros, rotondas, cruces peatonales, vehículos de emergencia y autobuses escolares) y por qué.", ids: CONCEPTS.filter(c => !STAGE0.includes(c)).map(c => c.id), stamp: { icon: "🤝", name: "Sabes ceder", msg: "Completaste la etapa Derecho de paso. Repasaste quién debe ceder el paso en intersecciones, giros, rotondas, cruces peatonales y ante vehículos de emergencia y autobuses escolares." } }
];
