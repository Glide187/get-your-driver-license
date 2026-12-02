// Etapa cero — Lo básico, para quien nunca ha manejado.
// Datos comprobados el 2026-12-01 contra el Official Florida Driver License Handbook, rev. 08/2023.
// "ref" = página impresa del manual en inglés. Textos, ejemplos y dibujos son propios.
// Se carga después de contenido.js y lecciones.js y se pone ANTES del módulo de derecho de paso.

const Q4 = (en, es, opts, a = 0) => ({ en, es, o: opts.map(([e, s]) => ({ en: e, es: s })), a });

const STAGE0 = [
  {
    id: "z_right", ref: "p. 43 y 68",
    t: { es: "Se maneja por la derecha", en: "Keep right" },
    rule: {
      es: "En Estados Unidos se maneja por el lado derecho de la calle. Cada fila de carros va por su carril, entre las líneas pintadas. Solo se sale del carril para girar, salir de la vía o cambiar de carril. Si va más despacio que los demás, vaya por el carril de la derecha.",
      en: "In the United States you drive on the right side of the road. Each line of cars stays in its lane, between the painted lines. You leave your lane only to turn, exit or change lanes. If you are driving slower than the flow of traffic, keep right."
    },
    why: { es: "Si todos van por el mismo lado y dentro de su carril, cualquiera puede adivinar por dónde va a pasar el otro. Casi todos los choques de frente pasan cuando alguien se sale de su lado." },
    sit: { es: "Sale de un estacionamiento a una calle de dos sentidos. Gira y se queda en la mitad de la derecha: a su izquierda queda la línea amarilla y, del otro lado, los carros que vienen de frente." },
    world: "En algunos países (Reino Unido, Jamaica, Guyana, Japón) se maneja por la izquierda. Si usted viene de uno de ellos, lo más difícil son los giros: al girar, termine siempre en el lado derecho.",
    q: [
      Q4("On a two-way road, you must drive:", "En una calle de dos sentidos, usted debe manejar:", [["On the right side of the road", "Por el lado derecho de la calle"], ["On the left side of the road", "Por el lado izquierdo de la calle"], ["In the center of the road", "Por el centro de la calle"], ["On whichever side has less traffic", "Por el lado que tenga menos tráfico"]]),
      Q4("Unless you are turning, exiting, or changing lanes, you should:", "A menos que vaya a girar, salir de la vía o cambiar de carril, usted debe:", [["Stay between the lines marking your lane", "Mantenerse entre las líneas que marcan su carril"], ["Drive on top of the lane line", "Manejar encima de la línea del carril"], ["Use two lanes for more room", "Usar dos carriles para tener más espacio"], ["Follow the car ahead wherever it goes", "Seguir al carro de adelante a donde vaya"]]),
      { en: "True or false: When you drive slower than the flow of traffic, you should stay in the left lane.", es: "Verdadero o falso: si usted va más despacio que el resto del tráfico, debe ir por el carril izquierdo.", o: TF, a: 1 }
    ]
  },
  {
    id: "z_yellow", ref: "p. 43",
    t: { es: "Amarilla o blanca: qué separa cada línea", en: "Yellow lines and white lines" },
    rule: {
      es: "Las líneas amarillas separan carriles que van en sentidos contrarios: del otro lado vienen carros de frente. Las líneas blancas separan carriles que van en el mismo sentido. La línea blanca continua de la orilla marca el borde derecho de la vía.",
      en: "Yellow lane lines separate lanes moving in opposite directions: on the other side, oncoming traffic is coming toward you. White lane lines separate lanes moving in the same direction. A solid white line along the side marks the right edge of the roadway."
    },
    why: { es: "Con solo ver el color, usted sabe qué hay al otro lado de la línea sin tener que ver un carro: amarilla quiere decir peligro de frente; blanca, carros que van con usted." },
    sit: { es: "De noche y con lluvia, en una avenida ancha, no sabe si el carril de al lado va en su mismo sentido. Mira la línea: es blanca. Ese carril va con usted. La amarilla, más a la izquierda, es el límite que no debe pasar." },
    world: "En muchos países todas las líneas son blancas y el centro se distingue solo por ser doble. Aquí el color es la clave: si la amarilla le queda a la derecha, usted va en contravía.",
    q: [
      Q4("Yellow lane lines separate:", "Las líneas amarillas separan:", [["Lanes moving in opposite directions", "Carriles que van en sentidos contrarios"], ["Lanes moving in the same direction", "Carriles que van en el mismo sentido"], ["The road from the sidewalk", "La calle de la acera"], ["Parking spaces", "Espacios de estacionamiento"]]),
      Q4("White lane lines separate:", "Las líneas blancas separan:", [["Lanes moving in the same direction", "Carriles que van en el mismo sentido"], ["Lanes moving in opposite directions", "Carriles que van en sentidos contrarios"], ["Bicycles from pedestrians", "Bicicletas de peatones"], ["Fast vehicles from trucks only", "Solo carros rápidos de camiones"]]),
      Q4("A single solid white line along the side of the road marks:", "Una línea blanca continua a lo largo del lado de la vía marca:", [["The right edge of the roadway", "El borde derecho de la vía"], ["The center of the roadway", "El centro de la vía"], ["A bicycle lane only", "Solo un carril de bicicletas"], ["A place where you may park", "Un lugar donde puede estacionar"]])
    ]
  },
  {
    id: "z_broken", ref: "p. 43-44",
    t: { es: "Punteada o continua: cuándo se puede cruzar", en: "Broken lines and solid lines" },
    rule: {
      es: "Línea punteada: se puede cruzar cuando sea seguro (blanca punteada, para cambiar de carril; amarilla punteada, para pasar a otro carro). Línea continua: no se cruza. Doble amarilla continua: nadie puede pasar a otro carro, en ninguno de los dos sentidos; solo se puede cruzar para girar a la izquierda cuando sea seguro.",
      en: "A broken line may be crossed when it is safe (a broken white line to change lanes; a broken yellow line to pass a car ahead). A solid line should not be crossed. Double solid yellow lines: no passing in either direction; you may cross them only to turn left when it is safe."
    },
    why: { es: "Las líneas continuas se pintan donde no se alcanza a ver lo que viene: curvas, lomas, cruces. Quien diseñó la vía ya sabe que ahí no hay espacio para pasar; la línea se lo avisa a usted." },
    sit: { es: "Va detrás de un camión lento por una carretera de dos sentidos. La línea del centro es doble amarilla continua. Aunque no vea venir a nadie, no lo pasa: espera a que la línea de su lado sea punteada." },
    world: "",
    q: [
      Q4("A single broken white line means:", "Una línea blanca punteada significa:", [["You may cross it to change lanes when it is safe", "Puede cruzarla para cambiar de carril cuando sea seguro"], ["You must never cross it", "Nunca debe cruzarla"], ["Oncoming traffic is on the other side", "Del otro lado vienen carros de frente"], ["The lane is for buses only", "El carril es solo para buses"]]),
      Q4("Double solid yellow lines mean:", "La doble línea amarilla continua significa:", [["No passing in either direction", "Prohibido pasar en los dos sentidos"], ["Passing is allowed in both directions", "Se puede pasar en los dos sentidos"], ["The road is one-way", "La vía es de un solo sentido"], ["Only trucks may pass", "Solo los camiones pueden pasar"]]),
      { en: "True or false: You may cross double solid yellow lines to make a left turn when it is safe.", es: "Verdadero o falso: usted puede cruzar la doble línea amarilla continua para girar a la izquierda cuando sea seguro.", o: TF, a: 0 }
    ]
  },
  {
    id: "z_light", ref: "p. 51",
    t: { es: "El semáforo", en: "Traffic signals" },
    rule: {
      es: "Rojo: alto completo en la línea de pare, hasta que cambie a verde. Amarillo: aviso de que va a cambiar a rojo; pare si puede hacerlo con seguridad. Verde: avance, pero solo si el cruce está libre.",
      en: "Red light: come to a complete stop at the stop line and remain stopped until the light turns green. Yellow light: a warning that the light is changing to red; stop if you can safely do so. Green light: go, but only if the intersection is clear."
    },
    why: { es: "El amarillo existe para que nadie quede en medio del cruce cuando los otros arrancan. Y el verde no le garantiza nada: solo dice que la luz de los demás está en rojo, no que todos la respetaron." },
    sit: { es: "Se acerca a un cruce y la luz cambia a amarillo. Está lejos y puede frenar suave: frena. Si ya estuviera encima del cruce y frenar fuera peligroso, seguiría." },
    world: "En algunos países el verde parpadea antes de cambiar, o el amarillo se enciende junto con el rojo para avisar que viene el verde. Aquí no: después del rojo viene directo el verde.",
    q: [
      Q4("A steady yellow light means:", "Una luz amarilla fija significa:", [["The light is changing to red; stop if you can safely do so", "La luz va a cambiar a rojo; pare si puede hacerlo con seguridad"], ["Speed up to clear the intersection", "Acelere para pasar el cruce"], ["Go; it is the same as green", "Avance; es igual que la verde"], ["The signal is broken", "El semáforo está dañado"]]),
      Q4("A green light means:", "Una luz verde significa:", [["Go, but only if the intersection is clear", "Avance, pero solo si el cruce está libre"], ["Go; you never need to look", "Avance; nunca hace falta mirar"], ["Stop and then go", "Pare y luego avance"], ["Only turning vehicles may go", "Solo pueden avanzar los que giran"]]),
      Q4("At a red light, where must you stop?", "En una luz roja, ¿dónde debe detenerse?", [["At the stop line", "En la línea de pare"], ["In the middle of the crosswalk", "En la mitad del cruce peatonal"], ["Inside the intersection", "Dentro del cruce"], ["Anywhere, as long as you slow down", "En cualquier parte, con tal de bajar la velocidad"]])
    ]
  },
  {
    id: "z_colors", ref: "p. 46 y 49",
    t: { es: "Los colores de las señales", en: "Traffic sign colors" },
    rule: {
      es: "El color de una señal le dice de qué se trata antes de poder leerla. Rojo: pare, ceda, no entre. Amarillo: advertencia. Anaranjado: obras en la vía. Blanco con negro: una regla (por ejemplo, el límite de velocidad). Verde: direcciones y distancias. Azul: servicios. Café: parques y sitios de interés. Las señales de advertencia casi siempre son amarillas y con forma de rombo.",
      en: "A sign's color tells you what it is about before you can read it. Red: stop, yield, do not enter. Yellow: general warning. Orange: construction and maintenance. White and black: regulatory (for example, the speed limit). Green: guide and directional information. Blue: services. Brown: recreation areas. Warning signs are normally yellow and diamond-shaped."
    },
    why: { es: "A 55 millas por hora usted tiene uno o dos segundos para entender una señal. El color y la forma se reconocen de lejos, mucho antes que las letras, y más si las letras están en un idioma que apenas está aprendiendo." },
    sit: { es: "Va por una carretera y ve a lo lejos un rombo anaranjado. Todavía no puede leerlo, pero ya sabe qué es: hay obras adelante. Baja la velocidad y busca trabajadores." },
    world: "En Latinoamérica y Europa muchas señales de advertencia son triángulos con borde rojo. Aquí la advertencia es un rombo amarillo, y casi todo va escrito en palabras en vez de dibujos.",
    q: [
      Q4("An orange traffic sign warns you about:", "Una señal de tránsito anaranjada le advierte sobre:", [["Construction and maintenance", "Obras y mantenimiento"], ["A hospital nearby", "Un hospital cerca"], ["A school zone", "Una zona escolar"], ["A scenic area", "Un sitio turístico"]]),
      Q4("What color are general warning signs?", "¿De qué color son las señales de advertencia general?", [["Yellow", "Amarillo"], ["Blue", "Azul"], ["Green", "Verde"], ["Brown", "Café"]]),
      Q4("Green signs give you:", "Las señales verdes le dan:", [["Guide or directional information", "Información de direcciones y distancias"], ["A command you must obey", "Una orden que debe obedecer"], ["A warning of danger", "Una advertencia de peligro"], ["Construction information", "Información de obras"]])
    ]
  },
  {
    id: "z_stop", ref: "p. 47",
    t: { es: "PARE y CEDA EL PASO", en: "Stop signs and yield signs" },
    rule: {
      es: "Señal de PARE (STOP, octágono rojo): alto completo siempre, aunque no venga nadie. Se para antes de la línea de pare; si no hay línea, antes del cruce peatonal; si tampoco hay, antes del cruce, donde pueda ver bien. Señal de CEDA (YIELD, triángulo): baje la velocidad y deje pasar a los que cruzan; si no viene nadie, puede seguir despacio sin parar.",
      en: "Stop sign (red octagon): always come to a complete stop, even if nobody is coming. Stop before the stop line; if there is no stop line, before the crosswalk; if there is neither, before the intersection where you have a clear view. Yield sign (triangle): slow down and give the right-of-way to vehicles crossing your path; if the way is clear, you may move forward slowly without stopping."
    },
    why: { es: "El PARE se pone donde no se alcanza a ver bien lo que viene: por eso no depende de si usted «cree» que está libre. El CEDA se pone donde sí se ve; ahí basta con mirar y dar el paso." },
    sit: { es: "Llega a un PARE en un barrio, de noche, sin un solo carro. Igual se detiene del todo, cuenta «uno», mira a los dos lados y arranca. Pasar despacio sin parar es una infracción y un motivo frecuente para perder el examen práctico." },
    world: "En muchos países el PARE se trata como un «ceda»: se baja la velocidad y se sigue. Aquí no: si las ruedas no dejan de girar, no paró.",
    q: [
      Q4("At a stop sign you must:", "En una señal de PARE usted debe:", [["Come to a complete stop", "Hacer un alto completo"], ["Slow down and continue if clear", "Bajar la velocidad y seguir si está libre"], ["Stop only if other cars are present", "Parar solo si hay otros carros"], ["Honk and continue", "Pitar y seguir"]]),
      Q4("A yield sign means:", "Una señal de CEDA EL PASO significa:", [["Slow down and give the right-of-way to vehicles crossing your path", "Bajar la velocidad y dar el paso a los vehículos que cruzan"], ["Always come to a complete stop", "Hacer siempre un alto completo"], ["You have the right-of-way", "Usted tiene el derecho de paso"], ["Speed up to merge", "Acelerar para incorporarse"]]),
      Q4("At a stop sign there is no stop line and no crosswalk. Where do you stop?", "En una señal de PARE no hay línea de pare ni cruce peatonal. ¿Dónde se detiene?", [["Before the intersection, where you have a clear view of approaching traffic", "Antes del cruce, donde vea bien el tráfico que viene"], ["In the middle of the intersection", "En la mitad del cruce"], ["You do not have to stop", "No tiene que parar"], ["Next to the sign post, wherever it is", "Junto al poste de la señal, donde esté"]])
    ]
  },
  {
    id: "z_speed", ref: "p. 68",
    t: { es: "Los límites de velocidad", en: "Speed limits" },
    rule: {
      es: "La velocidad se mide en millas por hora (mph). Si no hay letrero, en Florida el máximo es: 20 mph en zona escolar, 30 mph en barrios, zonas de negocios y dentro de la ciudad, 55 mph en calles y carreteras, y 70 mph en autopistas. No existe un «margen» de 10 mph por encima. Ir demasiado despacio también es infracción: donde el límite es 70, el mínimo es 50.",
      en: "Speed is measured in miles per hour (mph). Unless otherwise posted, Florida's maximum speeds are: 20 mph in school zones, 30 mph in municipal, business or residential areas, 55 mph on streets and highways, and 70 mph on limited access highways. There is no 10 mph “buffer.” Driving too slowly is also against the law: where the posted limit is 70 mph, the minimum speed is 50 mph."
    },
    why: { es: "Al doble de velocidad, el carro necesita cuatro veces más distancia para frenar y golpea cuatro veces más fuerte. Por eso el límite baja justo donde hay gente a pie: barrios y escuelas." },
    sit: { es: "Entra a un barrio y no ve ningún letrero de velocidad. No es «libre»: el máximo es 30 mph. Más adelante ve una escuela con luces amarillas parpadeando: baja a 20." },
    world: "Aquí todo es en millas: 30 mph son unos 48 km/h, 55 mph son 88 km/h y 70 mph son 113 km/h. Si su cabeza piensa en kilómetros, «30» le va a parecer muy lento: no lo es.",
    q: [
      Q4("Unless otherwise posted, what is the speed limit in a residential area?", "Si no hay letrero, ¿cuál es el límite de velocidad en una zona residencial?", [["30 mph", "30 mph"], ["20 mph", "20 mph"], ["45 mph", "45 mph"], ["55 mph", "55 mph"]]),
      Q4("What is the standard speed limit in a school zone?", "¿Cuál es el límite estándar en una zona escolar?", [["20 mph", "20 mph"], ["15 mph", "15 mph"], ["30 mph", "30 mph"], ["35 mph", "35 mph"]]),
      Q4("On a highway where the posted speed limit is 70 mph, the minimum speed is:", "En una autopista donde el límite es 70 mph, la velocidad mínima es:", [["50 mph", "50 mph"], ["40 mph", "40 mph"], ["55 mph", "55 mph"], ["There is no minimum", "No hay mínimo"]])
    ]
  },
  {
    id: "z_signal", ref: "p. 69",
    t: { es: "La direccional: avise antes de moverse", en: "Turn signals" },
    rule: {
      es: "Antes de girar, ponga la direccional por lo menos 100 pies antes (unos 30 metros, cerca de seis carros). También es obligatoria para cambiar de carril o pasar a otro carro. Si no funcionan, se avisa con el brazo izquierdo por la ventana: recto hacia afuera, giro a la izquierda; hacia arriba, giro a la derecha; hacia abajo, frenar o parar.",
      en: "Before turning, give a turn signal at least 100 feet before your turn. Turn signals are also required by law when changing lanes or passing a vehicle. If they do not work, use hand signals from the left side of the vehicle: arm straight out for a left turn, arm up for a right turn, arm down to slow or stop."
    },
    why: { es: "Los demás no pueden leerle la mente. La direccional es la única forma de decirle al de atrás «voy a frenar para girar» con tiempo para que él también frene." },
    sit: { es: "Va a girar a la derecha en la próxima esquina. Media cuadra antes pone la direccional, y solo después empieza a frenar. Si frenara primero, el de atrás no sabría por qué." },
    world: "En muchos lugares la direccional casi no se usa, o se pone ya girando. Aquí cuenta en el examen práctico: no ponerla, o ponerla tarde, quita puntos en cada giro.",
    q: [
      Q4("You must give a turn signal at least how far before making your turn?", "¿Con cuánta distancia mínima debe poner la direccional antes de girar?", [["100 feet", "100 pies"], ["10 feet", "10 pies"], ["50 feet", "50 pies"], ["500 feet", "500 pies"]]),
      { en: "True or false: Turn signals are required by law when changing lanes.", es: "Verdadero o falso: la direccional es obligatoria por ley al cambiar de carril.", o: TF, a: 0 },
      Q4("Hand signals must be given from:", "Las señales de mano se hacen desde:", [["The left side of the vehicle", "El lado izquierdo del vehículo"], ["The right side of the vehicle", "El lado derecho del vehículo"], ["Either side", "Cualquiera de los dos lados"], ["The sunroof", "El techo corredizo"]])
    ]
  },
  {
    id: "z_blind", ref: "p. 60",
    t: { es: "Espejos y puntos ciegos", en: "Blind spots" },
    rule: {
      es: "Los puntos ciegos son las zonas junto a las esquinas traseras del carro que no se ven en los espejos. Antes de cambiar de carril o pasar a otro carro: mire los espejos y además voltee la cabeza para ver esa zona. Tampoco se quede manejando en el punto ciego de otro: avance o quédese atrás para que lo pueda ver. Entre más grande el vehículo, más grandes sus puntos ciegos.",
      en: "Blind spots are areas near the left and right rear corners of your vehicle that you cannot see in your mirrors. Before you change lanes or pass: check your mirrors and also turn your head to make sure these areas are clear. Do not drive in someone else's blind spot: move forward or drop back so the other driver can see you. The larger the vehicle, the larger the blind spots."
    },
    why: { es: "Un carro entero, y más una moto, cabe en el punto ciego. El espejo le dice «libre» justo cuando hay alguien al lado. El único que lo ve es su ojo cuando voltea la cabeza." },
    sit: { es: "Quiere pasarse al carril izquierdo. Espejo: nadie. Voltea la cabeza un segundo sobre el hombro izquierdo: hay una moto justo al lado. Espera a que pase y entonces cambia." },
    world: "",
    q: [
      Q4("Blind spots are:", "Los puntos ciegos son:", [["Areas near the rear corners of your vehicle that you cannot see in your mirrors", "Zonas cerca de las esquinas traseras del vehículo que no se ven en los espejos"], ["Spots on a dirty windshield", "Manchas en un parabrisas sucio"], ["Dark areas with no street lights", "Zonas oscuras sin alumbrado"], ["The area directly in front of your car", "La zona justo delante de su carro"]]),
      Q4("Before changing lanes, you should check your mirrors and:", "Antes de cambiar de carril, debe mirar los espejos y:", [["Turn your head to check your blind spot", "Voltear la cabeza para revisar el punto ciego"], ["Speed up quickly", "Acelerar rápido"], ["Honk your horn", "Tocar la bocina"], ["Turn on your hazard lights", "Poner las luces de emergencia"]]),
      { en: "True or false: It is safe to stay in another driver's blind spot as long as you keep the same speed.", es: "Verdadero o falso: es seguro quedarse en el punto ciego de otro conductor mientras mantenga la misma velocidad.", o: TF, a: 1 }
    ]
  },
  {
    id: "z_follow", ref: "p. 61",
    t: { es: "La distancia con el de adelante", en: "Following distance" },
    rule: {
      es: "Deje por lo menos cuatro segundos entre usted y el carro de adelante. Cómo medirlo: cuando el carro de adelante pase un poste, cuente «mil uno, mil dos, mil tres, mil cuatro»; si usted llega al poste antes de terminar, va muy cerca. Con lluvia, de noche, con niebla o con carga, deje más.",
      en: "Keep a minimum following distance of four seconds between you and the vehicle in front of you. To measure it: when the vehicle ahead passes a fixed marker such as a pole, count “one-thousand-one” to “one-thousand-four”; if you reach the marker before you finish, you are following too closely. Increase your following distance in rain, at night, in fog or with a heavy load."
    },
    why: { es: "Desde que usted ve el peligro hasta que pisa el freno pasa cerca de un segundo, y en ese segundo el carro sigue avanzando a toda velocidad. Los cuatro segundos son su espacio para reaccionar y frenar sin tocar al de adelante." },
    sit: { es: "Empieza a llover en la autopista. El de adelante pasa bajo un puente; usted cuenta y llega al puente en «mil dos». Suelta el acelerador hasta que le dé para contar más de cuatro." },
    world: "En ciudades con mucho tráfico uno se acostumbra a ir pegado «para que no se le metan». Aquí ir pegado (tailgating) es infracción, y casi todos los choques por detrás son culpa del que venía atrás.",
    q: [
      Q4("In good weather, what is the minimum following distance you should keep?", "Con buen clima, ¿cuál es la distancia mínima que debe dejar con el de adelante?", [["Four seconds", "Cuatro segundos"], ["One second", "Un segundo"], ["One car length", "El largo de un carro"], ["Ten seconds", "Diez segundos"]]),
      Q4("You should increase your following distance when:", "Debe aumentar la distancia con el de adelante cuando:", [["It is raining or the road is wet", "Llueve o la vía está mojada"], ["The road is dry and clear", "La vía está seca y despejada"], ["You are late", "Va tarde"], ["The car ahead is small", "El carro de adelante es pequeño"]]),
      Q4("Rear-end collisions are almost always caused by:", "Los choques por detrás casi siempre son causados por:", [["Following too closely", "Ir demasiado cerca del de adelante"], ["Driving too slowly", "Manejar muy despacio"], ["Using turn signals", "Usar la direccional"], ["Bright headlights", "Las luces altas"]])
    ]
  },
  {
    id: "z_belt", ref: "p. 27-28",
    t: { es: "El cinturón de seguridad", en: "Safety belts" },
    rule: {
      es: "Póngase el cinturón siempre, aunque el viaje sea corto. Se usan las dos partes: la de abajo sobre las caderas y la de arriba cruzando el pecho, nunca detrás de la espalda. Las bolsas de aire no reemplazan el cinturón. Los menores de 13 años deben ir en el asiento de atrás.",
      en: "Wear your safety belt every time, even on short trips. Wear both parts: the lap belt around your hips and the shoulder belt across your chest, never tucked behind you. Airbags are not a substitute for safety belts. Children under 13 should ride in the rear seat."
    },
    why: { es: "En un choque el carro se detiene, pero su cuerpo sigue a la misma velocidad. El cinturón lo mantiene en el asiento, donde todavía puede controlar el carro, y evita que salga despedido. La bolsa de aire se abre con tanta fuerza que, sin cinturón, puede herirlo más." },
    sit: { es: "Va a la tienda, a dos cuadras. «Para tan cerca no hace falta». Se lo pone igual: la mayoría de los choques pasan cerca de la casa y a baja velocidad." },
    world: "",
    q: [
      Q4("Airbags are:", "Las bolsas de aire:", [["Not a substitute for safety belts", "No reemplazan el cinturón de seguridad"], ["A replacement for safety belts", "Reemplazan el cinturón de seguridad"], ["Only useful on highways", "Solo sirven en autopistas"], ["More effective when you sit close to the wheel", "Funcionan mejor si se sienta cerca del volante"]]),
      Q4("How should you wear the lap belt?", "¿Cómo se usa la parte de abajo del cinturón?", [["Around your hips", "Sobre las caderas"], ["Across your stomach", "Sobre el estómago"], ["Behind your back", "Detrás de la espalda"], ["Loose, for comfort", "Suelta, para ir cómodo"]]),
      Q4("Children under 13 should ride:", "Los menores de 13 años deben ir:", [["In the rear seat", "En el asiento de atrás"], ["In the front seat", "En el asiento de adelante"], ["On an adult's lap", "En las piernas de un adulto"], ["Anywhere, if the trip is short", "En cualquier lugar, si el viaje es corto"]])
    ]
  }
];

Object.assign(LESSON, {
  z_right: { hook: { q: "Sale a una calle de dos sentidos. ¿Por cuál lado maneja?", o: ["Por la derecha", "Por la izquierda", "Por el centro, que hay más espacio"] }, tip: "Siempre a la derecha: la línea amarilla queda a su izquierda.", scene: { t: "lines", c: "yb", items: [["car", 215, 120, 270, "other"], ["arrow", "M193,120 H110", "other"]] }, sceneFull: { t: "lines", c: "yb", items: [["car", 215, 120, 270, "other"], ["arrow", "M193,120 H110", "other"], ["car", 80, 180, 90, "you", "Usted"], ["arrow", "M104,180 H200", "you"]] } },
  z_yellow: { hook: { q: "Ve una línea amarilla pintada en el centro de la calle. ¿Qué le está diciendo?", o: ["Del otro lado vienen carros de frente", "Del otro lado van carros en mi mismo sentido", "Que ahí se puede estacionar"] }, tip: "Amarilla: vienen de frente. Blanca: van conmigo.", scene: { t: "lines", c: "yy", items: [["car", 80, 180, 90, "you", "Usted"]] }, sceneFull: { t: "lines", c: "yy", items: [["car", 80, 180, 90, "you", "Usted"], ["car", 215, 120, 270, "other"], ["arrow", "M193,120 H110", "other"], ["txt", 150, 84, "amarilla = sentidos contrarios"]] } },
  z_broken: { hook: { q: "Va detrás de un carro lento. La línea del centro es doble amarilla continua y no ve venir a nadie. ¿Puede pasarlo?", o: ["No: con doble continua no se pasa", "Sí, si no viene nadie", "Sí, pero solo si pito primero"] }, tip: "Punteada: puedo. Continua: no paso.", scene: { t: "lines", c: "yy", items: [["car", 70, 180, 90, "you", "Usted"], ["car", 150, 180, 90, "other"]] } },
  z_light: { hook: { q: "Se acerca a un cruce y la luz cambia a amarillo. Puede frenar sin problema. ¿Qué hace?", o: ["Freno y paro", "Acelero para alcanzar a pasar", "Sigo igual: amarillo es como verde"] }, tip: "Amarillo no es «apúrese»: es «pare si puede».", scene: { t: "plain", items: [["biglight", "y"]] } },
  z_colors: { hook: { q: "A lo lejos ve una señal anaranjada con forma de rombo. Todavía no alcanza a leerla. ¿Qué le avisa?", o: ["Obras en la vía", "Un hospital", "El límite de velocidad"] }, tip: "Rojo prohíbe, amarillo advierte, anaranjado: obras.", scene: { t: "plain", items: [["sign", 150, 145, "dia", "#f08a00", "?", "#111", 2.2]] }, sceneFull: { t: "plain", items: [["sign", 60, 70, "oct", "#d1242f", "STOP", "#fff"], ["cap", 60, 118, "rojo"], ["sign", 150, 70, "dia", "#f2c200", "!", "#111"], ["cap", 150, 118, "amarillo"], ["sign", 240, 70, "dia", "#f08a00", "!", "#111"], ["cap", 240, 118, "anaranjado"], ["sign", 60, 200, "rect", "#ffffff", "30", "#111"], ["cap", 60, 248, "blanco"], ["sign", 150, 200, "wide", "#0a7d3b", "MIAMI", "#fff"], ["cap", 150, 248, "verde"], ["sign", 240, 200, "wide", "#1259c3", "H", "#fff"], ["cap", 240, 248, "azul"]] } },
  z_stop: { hook: { q: "¿Cuál es la diferencia entre PARE (STOP) y CEDA EL PASO (YIELD)?", o: ["En PARE me detengo siempre; en CEDA, solo si viene alguien", "Son lo mismo: bajo la velocidad y sigo", "En CEDA me detengo siempre; en PARE, solo si viene alguien"] }, tip: "PARE: las ruedas quietas, siempre. CEDA: miro y doy el paso.", scene: { t: "plain", items: [["sign", 90, 140, "oct", "#d1242f", "STOP", "#fff", 1.7], ["sign", 210, 140, "tri", "#ffffff", "YIELD", "#d1242f", 1.7]] } },
  z_speed: { hook: { q: "Entra a un barrio residencial y no ve ningún letrero de velocidad. ¿Cuál es el máximo?", o: ["30 millas por hora", "45 millas por hora", "No hay límite si no hay letrero"] }, tip: "Escuela 20 · barrio 30 · carretera 55 · autopista 70.", scene: { t: "plain", items: [["sign", 150, 140, "rect", "#ffffff", "?", "#111", 2]] }, sceneFull: { t: "plain", items: [["sign", 45, 140, "rect", "#ffffff", "20", "#111"], ["cap", 45, 196, "escuela"], ["sign", 115, 140, "rect", "#ffffff", "30", "#111"], ["cap", 115, 196, "barrio"], ["sign", 185, 140, "rect", "#ffffff", "55", "#111"], ["cap", 185, 196, "carretera"], ["sign", 255, 140, "rect", "#ffffff", "70", "#111"], ["cap", 255, 196, "autopista"]] } },
  z_signal: { hook: { q: "Va a girar a la derecha en la próxima esquina. ¿Cuándo pone la direccional?", o: ["Unos 100 pies antes de la esquina", "Cuando ya estoy girando", "Solo si hay carros detrás"] }, tip: "Primero aviso, después freno, después giro.", scene: { t: "cross", items: [["car", 170, 252, 0, "you", "Usted"], ["arrow", "M170,228 Q170,170 236,170", "you"], ["txt", 216, 236, "100 ft"]] } },
  z_blind: { hook: { q: "Quiere pasarse al carril izquierdo. Mira el espejo y no ve a nadie. ¿Ya puede cambiarse?", o: ["No: primero volteo la cabeza para ver el punto ciego", "Sí: el espejo lo muestra todo", "Sí, si pongo la direccional"] }, tip: "Espejo, direccional, cabeza… y entonces cambio.", scene: { t: "hwy", items: [["car", 160, 160, 90, "you", "Usted"]] }, sceneFull: { t: "hwy", items: [["car", 160, 160, 90, "you", "Usted"], ["car", 122, 120, 90, "other"], ["txt", 122, 92, "punto ciego"]] } },
  z_follow: { hook: { q: "Va por la autopista detrás de otro carro. ¿Qué tan cerca puede ir?", o: ["A cuatro segundos de distancia", "A un carro de distancia", "Bien pegado, para que nadie se meta"] }, tip: "Mil uno, mil dos, mil tres, mil cuatro.", scene: { t: "hwy", items: [["car", 60, 160, 90, "you", "Usted"], ["car", 235, 160, 90, "other"]] }, sceneFull: { t: "hwy", items: [["car", 60, 160, 90, "you", "Usted"], ["car", 235, 160, 90, "other"], ["txt", 148, 150, "← 4 segundos →"]] } },
  z_belt: { hook: { q: "Va a la tienda, a dos cuadras. Su carro tiene bolsas de aire. ¿Se pone el cinturón?", o: ["Sí, siempre", "No hace falta: es muy cerca", "No: para eso están las bolsas de aire"] }, tip: "Sin clic, no arranco.", scene: { t: "plain", items: [["emoji", 150, 140, "🚗", 120]] }, sceneFull: { t: "plain", items: [["emoji", 150, 105, "🚗", 96], ["cap", 150, 190, "Cinturón siempre"], ["cap", 150, 222, "Aunque sea muy cerca"]] } }
});

GLOSSARY.push(
  { m: "m0", en: "two-way road", es: "calle de dos sentidos", d: "Calle por la que van carros en las dos direcciones.", x: "On a two-way road, drive on the right side." },
  { m: "m0", en: "one-way street", es: "calle de un solo sentido", d: "Calle por la que todos los carros van en la misma dirección.", x: "Do not enter a one-way street the wrong way." },
  { m: "m0", en: "flow of traffic", es: "ritmo del tráfico", d: "La velocidad a la que van los demás carros.", x: "Drive with the flow of traffic, within the speed limit." },
  { m: "m0", en: "lane line", es: "línea de carril", d: "Línea pintada que separa un carril de otro.", x: "White lane lines separate lanes moving in the same direction." },
  { m: "m0", en: "broken line", es: "línea punteada", d: "Línea pintada a trazos. Se puede cruzar cuando sea seguro.", x: "You may cross a broken line when it is safe." },
  { m: "m0", en: "solid line", es: "línea continua", d: "Línea pintada sin cortes. No se debe cruzar.", x: "Do not cross a solid line." },
  { m: "m0", en: "edge", es: "borde", d: "El límite de la vía, donde termina el pavimento.", x: "A solid white line marks the right edge of the roadway." },
  { m: "m0", en: "roadway", es: "vía / calzada", d: "La parte de la calle por donde van los carros.", x: "Stay on the roadway." },
  { m: "m0", en: "pass", es: "pasar / rebasar", d: "Adelantar a otro carro que va más despacio.", x: "Do not pass when there are double solid yellow lines." },
  { m: "m0", en: "change lanes", es: "cambiar de carril", d: "Moverse de un carril a otro.", x: "Signal before you change lanes." },
  { m: "m0", en: "red light", es: "luz roja", d: "Alto completo hasta que cambie a verde.", x: "Stop at the stop line for a red light." },
  { m: "m0", en: "yellow light", es: "luz amarilla", d: "Aviso de que la luz va a cambiar a roja.", x: "A yellow light means stop if you can safely do so." },
  { m: "m0", en: "green light", es: "luz verde", d: "Avance, pero solo si el cruce está libre.", x: "On a green light, go only if the intersection is clear." },
  { m: "m0", en: "steady", es: "fija (que no parpadea)", d: "Luz que se queda encendida, sin parpadear. Lo contrario es «flashing».", x: "A steady yellow light." },
  { m: "m0", en: "stop sign", es: "señal de PARE", d: "Octágono rojo. Alto completo siempre.", x: "Come to a complete stop at a stop sign." },
  { m: "m0", en: "yield sign", es: "señal de CEDA EL PASO", d: "Triángulo con la punta hacia abajo. Baje la velocidad y dé el paso.", x: "Slow down at a yield sign." },
  { m: "m0", en: "warning sign", es: "señal de advertencia", d: "Señal amarilla, casi siempre en forma de rombo, que avisa de algo adelante.", x: "Warning signs are normally yellow and diamond-shaped." },
  { m: "m0", en: "regulatory", es: "reglamentaria", d: "Señal que da una orden o pone un límite. Es obligatoria por ley.", x: "Regulatory signs control traffic." },
  { m: "m0", en: "construction", es: "obras en la vía", d: "Trabajos de reparación o construcción en la calle.", x: "Orange signs warn of construction." },
  { m: "m0", en: "diamond-shaped", es: "en forma de rombo", d: "Cuadrado apoyado en una punta.", x: "A diamond-shaped yellow sign is a warning." },
  { m: "m0", en: "school zone", es: "zona escolar", d: "Tramo de calle junto a una escuela, con límite de velocidad más bajo.", x: "The speed limit in a school zone is 20 mph." },
  { m: "m0", en: "residential area", es: "zona residencial / barrio", d: "Zona de casas y apartamentos.", x: "The speed limit in a residential area is 30 mph." },
  { m: "m0", en: "posted", es: "indicado en un letrero", d: "Lo que dice la señal. «Unless otherwise posted» = a menos que un letrero diga otra cosa.", x: "Obey the posted speed limit." },
  { m: "m0", en: "limited access highway", es: "autopista", d: "Vía rápida a la que solo se entra y se sale por rampas.", x: "The limit on limited access highways is 70 mph." },
  { m: "m0", en: "highway", es: "carretera", d: "Vía principal entre ciudades o zonas.", x: "The speed limit on highways is 55 mph unless otherwise posted." },
  { m: "m0", en: "turn signal", es: "direccional", d: "Luz que parpadea para avisar que va a girar o cambiar de carril.", x: "Give a turn signal at least 100 feet before turning." },
  { m: "m0", en: "hand signal", es: "señal de mano", d: "Aviso con el brazo izquierdo por la ventana cuando no hay direccional.", x: "Hand signals must be given from the left side." },
  { m: "m0", en: "feet", es: "pies", d: "Medida de distancia. 1 pie = 30 cm. 100 pies = unos 30 metros.", x: "Signal 100 feet before your turn." },
  { m: "m0", en: "blind spot", es: "punto ciego", d: "Zona junto al carro que no se ve en los espejos.", x: "Turn your head to check your blind spot." },
  { m: "m0", en: "mirror", es: "espejo", d: "Los espejos retrovisores: el del centro y los dos de los lados.", x: "Check your mirrors before changing lanes." },
  { m: "m0", en: "following distance", es: "distancia de seguimiento", d: "El espacio entre usted y el carro de adelante.", x: "Keep a following distance of four seconds." },
  { m: "m0", en: "following too closely", es: "ir demasiado cerca (ir pegado)", d: "Manejar muy cerca del carro de adelante. También se dice «tailgating».", x: "Following too closely causes rear-end collisions." },
  { m: "m0", en: "rear-end collision", es: "choque por detrás", d: "Cuando un carro golpea por atrás al que va adelante.", x: "Most rear-end collisions can be avoided." },
  { m: "m0", en: "safety belt", es: "cinturón de seguridad", d: "También se dice «seat belt».", x: "Wear your safety belt every time." },
  { m: "m0", en: "lap belt", es: "parte de abajo del cinturón", d: "La banda que va sobre las caderas.", x: "Wear the lap belt around your hips." },
  { m: "m0", en: "shoulder belt", es: "parte de arriba del cinturón", d: "La banda que cruza el pecho.", x: "Wear the shoulder belt across your chest." },
  { m: "m0", en: "airbag", es: "bolsa de aire", d: "Bolsa que se infla en un choque para proteger a los ocupantes.", x: "Airbags are not a substitute for safety belts." },
  { m: "m0", en: "rear seat", es: "asiento de atrás", d: "Los puestos traseros del carro.", x: "Children under 13 should ride in the rear seat." }
);

CONCEPTS.unshift(...STAGE0);

const MODULES = [
  { id: "m0", t: { es: "Etapa cero: lo básico", en: "The basics" }, intro: "Para quien nunca ha manejado. Aquí aprende a leer la calle: los carriles, las líneas, el semáforo y las señales.", ids: STAGE0.map(c => c.id), stamp: { icon: "🛣️", name: "Lee la calle", msg: "¡Empezamos bien! Ya sabe leer la calle: carriles, líneas, semáforo y señales." } },
  { id: "m1", t: MODULE.t, intro: MODULE.intro.es, ids: CONCEPTS.filter(c => !STAGE0.includes(c)).map(c => c.id), stamp: { icon: "🤝", name: "Sabe ceder", msg: "¡Va muy bien! Ya sabe quién pasa primero, que es donde más se equivoca la gente en el examen." } }
];
