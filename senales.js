// Etapa de señales — cada señal con su ilustración.
// Datos comprobados el 2026-12-01 contra el Official Florida Driver License Handbook, rev. 08/2023 (p. 46 a 57).
// Textos, ejemplos e ilustraciones propias. Se carga después de etapa0.js y queda entre la etapa cero y derecho de paso.

const YEL = "#f2c200", ORA = "#f08a00", WHT = "#ffffff", RED = "#d1242f", SCH = "#c6e000";
const S1 = (shape, fill, label, k = 2) => ({ t: "plain", items: [["sign", 150, 145, shape, fill, label, null, k]] });
// Fila(s) de señales con su nombre debajo: [shape, fill, label, nombre]
const SN = list => ({ t: "plain", items: list.flatMap(([shape, fill, label, cap], i) => {
  const n = list.length, cols = n <= 3 ? n : Math.ceil(n / 2), row = Math.floor(i / cols), col = i % cols, inRow = row === 0 ? Math.min(cols, n) : n - cols;
  const x = 300 * (col + 1) / (inRow + 1), y = n <= 3 ? 125 : row === 0 ? 75 : 205;
  return [["sign", x, y, shape, fill, label, null, n === 2 ? 1.7 : n === 3 ? 1.25 : 1.05], ["cap", x, y + (n === 2 ? 74 : n === 3 ? 58 : 48), cap]];
}) });

const STAGE_S = [
  {
    id: "s_noentry", ref: "p. 47-48",
    t: { es: "No entre, sentido contrario y un solo sentido", en: "Do Not Enter, Wrong Way, One Way" },
    rule: {
      es: "DO NOT ENTER (círculo rojo con una barra blanca): por ahí no puedes entrar. WRONG WAY (letrero rojo): ya vas en sentido contrario; da la vuelta de inmediato. ONE WAY (flecha): por esa calle solo se circula en la dirección de la flecha.",
      en: "Do Not Enter (red circle with a white bar): you may not enter that roadway. Wrong Way (red sign): you are going the wrong way; turn around immediately. One Way (arrow): you must travel only in the direction of the arrow."
    },
    why: { es: "Estas señales están en las salidas de autopista y en calles de un sentido. Quien las ignora queda de frente contra carros a toda velocidad: es el tipo de choque más grave que existe." },
    sit: { es: "De noche, buscando la entrada a la autopista, giras y ves un círculo rojo con barra blanca y, más adelante, WRONG WAY. Es una rampa de salida. Paras, te orillas y das la vuelta cuando sea seguro." },
    world: "",
    q: [
      Q4("You see a WRONG WAY sign ahead of you. What should you do?", "Ves una señal WRONG WAY delante de ti. ¿Qué debes hacer?", [["Turn around immediately; you are going the wrong way", "Dar la vuelta de inmediato; vas en sentido contrario"], ["Speed up to get through", "Acelerar para pasar rápido"], ["Continue slowly with hazard lights on", "Seguir despacio con las luces de emergencia"], ["Ignore it if the road looks empty", "Ignorarla si la vía se ve vacía"]]),
      Q4("A ONE WAY sign means:", "Una señal ONE WAY significa:", [["You must travel only in the direction of the arrow", "Solo puedes circular en la dirección de la flecha"], ["Only one car may pass at a time", "Solo puede pasar un carro a la vez"], ["There is one lane ahead", "Hay un solo carril adelante"], ["You may turn only one time", "Solo puedes girar una vez"]]),
      { en: "True or false: A DO NOT ENTER sign means you may enter if no cars are coming.", es: "Verdadero o falso: una señal DO NOT ENTER significa que puedes entrar si no viene ningún carro.", o: TF, a: 1 }
    ]
  },
  {
    id: "s_no", ref: "p. 47-48",
    t: { es: "El círculo rojo con raya: prohibido", en: "The NO symbol" },
    rule: {
      es: "Un círculo rojo con una raya roja atravesada significa «prohibido»: la ilustración de adentro muestra lo que no se puede hacer (girar en U, girar a la derecha, girar a la izquierda). NO TURN ON RED: en Florida normalmente se puede girar a la derecha en rojo después de parar del todo; donde está este letrero, no: con la luz roja no se gira ni a la derecha ni a la izquierda, y hay que esperar la verde.",
      en: "A red circle with a red slash means NO: the symbol inside shows what you are not allowed to do (no U-turn, no right turn, no left turn). No Turn on Red: in Florida you may normally turn right on red after a complete stop; where this sign is posted you must not turn right or left during the red light; you must wait for the green signal."
    },
    why: { es: "Sirve para cualquier persona, sepa o no inglés: basta ver la raya roja para saber que eso no se hace ahí. Casi siempre es porque en ese punto el giro tapa la vista o se cruza con peatones." },
    sit: { es: "Semáforo en rojo, quieres girar a la derecha y no viene nadie. Pero al lado del semáforo dice NO TURN ON RED. Esperas la verde, aunque el de atrás toque la bocina." },
    world: "",
    q: [
      Q4("A red circle with a red slash over a symbol means:", "Un círculo rojo con una raya roja sobre una ilustración significa:", [["What the symbol shows is not allowed", "Lo que muestra la ilustración no está permitido"], ["What the symbol shows is recommended", "Lo que muestra la ilustración es recomendado"], ["Construction ahead", "Obras adelante"], ["A hospital is near", "Hay un hospital cerca"]]),
      Q4("A NO TURN ON RED sign means:", "Una señal NO TURN ON RED significa:", [["You must wait for the green signal before turning", "Debes esperar la luz verde para girar"], ["You may turn right after stopping", "Puedes girar a la derecha después de parar"], ["You may never turn at this intersection", "Nunca puedes girar en esta intersección"], ["Only left turns are allowed on red", "Solo se puede girar a la izquierda en rojo"]]),
      Q4("A sign shows a U-shaped arrow inside a red circle with a slash. It means:", "Una señal muestra una flecha en forma de U dentro de un círculo rojo con raya. Significa:", [["No U-turn", "Prohibido girar en U"], ["U-turn only", "Solo giro en U"], ["Sharp curve ahead", "Curva cerrada adelante"], ["Roundabout ahead", "Rotonda adelante"]])
    ]
  },
  {
    id: "s_lanes", ref: "p. 47-48",
    t: { es: "Letreros blancos: órdenes sobre tu carril", en: "Regulatory lane signs" },
    rule: {
      es: "Los letreros blancos con letras negras son órdenes. KEEP RIGHT: mantente a la derecha del separador. SLOWER TRAFFIC KEEP RIGHT: si vas más despacio que los demás, ve por el carril derecho, salvo para pasar. DO NOT PASS: no puedes pasar a otro vehículo. LEFT LANE MUST TURN LEFT: si vas por el carril izquierdo, tienes que girar a la izquierda en la próxima intersección.",
      en: "White signs with black letters are regulatory. Keep Right: stay to the right of the divider. Slower Traffic Keep Right: slower traffic must stay in the right lane unless passing. Do Not Pass: you may not pass another vehicle. Left Lane Must Turn Left: traffic in the left lane must turn left at the intersection ahead."
    },
    why: { es: "No son consejos: si no los cumples, te pueden multar. Están para que cada carro esté en el carril correcto antes de la intersección y nadie tenga que atravesarse a última hora." },
    sit: { es: "Vas por el carril izquierdo y ves LEFT LANE MUST TURN LEFT, pero quieres seguir derecho. Con tiempo pones la direccional, revisas el punto ciego y te pasas al carril de la derecha antes de la intersección." },
    world: "",
    q: [
      Q4("A KEEP RIGHT sign means:", "Una señal KEEP RIGHT significa:", [["Stay to the right of the divider", "Mantente a la derecha del separador"], ["Turn right at the next street", "Gira a la derecha en la próxima calle"], ["Only right turns are allowed", "Solo se permite girar a la derecha"], ["Park on the right side", "Estaciona al lado derecho"]]),
      Q4("SLOWER TRAFFIC KEEP RIGHT means:", "SLOWER TRAFFIC KEEP RIGHT significa:", [["Slower traffic must stay in the right lane unless passing", "El tráfico lento debe ir por el carril derecho, salvo para pasar"], ["All traffic must slow down", "Todo el tráfico debe bajar la velocidad"], ["Trucks may not use this road", "Los camiones no pueden usar esta vía"], ["The right lane is closed", "El carril derecho está cerrado"]]),
      Q4("You are in the left lane and see LEFT LANE MUST TURN LEFT. You must:", "Vas por el carril izquierdo y ves LEFT LANE MUST TURN LEFT. Debes:", [["Turn left at the intersection ahead", "Girar a la izquierda en la próxima intersección"], ["Go straight if the way is clear", "Seguir derecho si está libre"], ["Stop and wait for directions", "Parar y esperar indicaciones"], ["Make a U-turn", "Girar en U"]])
    ]
  },
  {
    id: "s_curves", ref: "p. 49",
    t: { es: "Rombos amarillos: curvas", en: "Warning signs: curves" },
    rule: {
      es: "Un rombo amarillo con una flecha avisa cómo cambia la vía. Flecha curva: la vía hace una curva. Flecha en ángulo: giro cerrado. Flecha en zigzag: varias curvas seguidas. En los tres casos, baja la velocidad y no pases a otros carros. Si debajo hay una placa con un número, es la velocidad más alta a la que es seguro tomar esa curva.",
      en: "An arrow on a yellow diamond warns how the road changes. A curved arrow means the road will curve. A bent arrow means a sharp turn. A winding arrow means several curves ahead. In all three cases, slow your speed and do not pass other vehicles. An advisory speed sign below it shows the fastest safe speed you should travel around the curve."
    },
    why: { es: "La curva se ve cuando ya está encima. El rombo te lo dice antes, para que frenes en la recta, donde las llantas agarran bien, y no a mitad de la curva, donde el carro se puede salir." },
    sit: { es: "Carretera a 55 mph. Ves un rombo con una flecha en ángulo y, debajo, «25 MPH». Sueltas el acelerador y frenas antes de llegar; entras a la curva ya a 25." },
    world: "",
    q: [
      Q4("A yellow diamond sign with a curved arrow means:", "Un rombo amarillo con una flecha curva significa:", [["The road curves ahead; slow down and do not pass", "La vía hace una curva; baja la velocidad y no pases a otros"], ["You must turn at the next street", "Debes girar en la próxima calle"], ["A detour is ahead", "Hay un desvío adelante"], ["Passing is allowed", "Se puede pasar"]]),
      Q4("An advisory speed sign posted with a curve sign shows:", "Una placa de velocidad debajo de una señal de curva muestra:", [["The fastest safe speed you should travel around the curve", "La velocidad más alta a la que es seguro tomar la curva"], ["The minimum speed allowed", "La velocidad mínima permitida"], ["The speed limit for trucks only", "El límite solo para camiones"], ["The distance to the curve", "La distancia hasta la curva"]]),
      Q4("A winding road sign means:", "Una señal de vía sinuosa significa:", [["There are several curves ahead; drive slowly and do not pass", "Hay varias curvas adelante; maneja despacio y no pases a otros"], ["The road is slippery", "La vía está resbalosa"], ["The road ends ahead", "La vía se acaba adelante"], ["There is one sharp turn to the right", "Hay un solo giro cerrado a la derecha"]])
    ]
  },
  {
    id: "s_merge", ref: "p. 49",
    t: { es: "Rombos amarillos: carriles que se unen o se acaban", en: "Warning signs: merging and lane changes" },
    rule: {
      es: "MERGING TRAFFIC: más adelante otro carril se une al tuyo; mantente atento a los otros carros y cede el paso cuando haga falta. LANE REDUCTION (se acaba un carril): el carril derecho se acaba y esos carros deben pasarse al izquierdo; si vas por el izquierdo, déjalos entrar con suavidad. TWO-WAY TRAFFIC: la vía pasa a ser de dos sentidos; van a venir carros de frente.",
      en: "Merging Traffic: ahead, another traffic lane joins the one you are on; watch for other traffic and yield the right-of-way when necessary. Lane reduction: the right lane ends and traffic must merge left; drivers in the left lane should allow others to merge smoothly. Two-Way Traffic Ahead: the roadway is about to change to two-way traffic; there will be oncoming traffic."
    },
    why: { es: "Dos filas de carros van a caber en una. Si todos lo saben con tiempo, se van intercalando uno y uno sin frenar; si alguien se entera tarde, frena en seco o se mete a la fuerza." },
    sit: { es: "Vas por el carril izquierdo y ves la señal de que el derecho se acaba. Un carro a tu derecha pone la direccional. Sueltas un poco el acelerador y le abres espacio: él entra y nadie frena." },
    world: "En muchos sitios «el que se deja meter, pierde». Aquí el manual le pide lo contrario al que va por el carril que sigue: dejar entrar.",
    q: [
      Q4("A MERGING TRAFFIC sign means:", "Una señal MERGING TRAFFIC significa:", [["Ahead, another traffic lane joins the one you are on", "Adelante, otro carril se une al tuyo"], ["The road divides into two roads", "La vía se divide en dos"], ["Traffic signal ahead", "Semáforo adelante"], ["No trucks allowed", "Prohibidos los camiones"]]),
      Q4("A sign shows that the right lane ends ahead. You are in the left lane. You should:", "Una señal muestra que el carril derecho se acaba. Vas por el izquierdo. Debes:", [["Allow others to merge smoothly", "Dejar que los otros entren con suavidad"], ["Speed up so no one gets in front of you", "Acelerar para que nadie se te meta"], ["Move to the right lane", "Pasarse al carril derecho"], ["Stop and wait", "Parar y esperar"]]),
      Q4("A TWO-WAY TRAFFIC AHEAD sign warns you that:", "Una señal TWO-WAY TRAFFIC AHEAD te advierte que:", [["The road is about to change to two-way traffic; there will be oncoming traffic", "La vía va a pasar a dos sentidos; vendrán carros de frente"], ["Two lanes are closed", "Hay dos carriles cerrados"], ["You may pass on either side", "Puedes pasar por cualquier lado"], ["A two-lane bridge is ahead", "Hay un puente de dos carriles adelante"]])
    ]
  },
  {
    id: "s_cross", ref: "p. 49-50",
    t: { es: "Rombos amarillos: alguien puede cruzar", en: "Warning signs: crossings" },
    rule: {
      es: "Un rombo con una persona: cruce peatonal; baja la velocidad o detente para cederles el paso a los peatones. Con una bicicleta: adelante una vía para bicicletas cruza la tuya; atento a los ciclistas. Con un animal: ese animal es común en la zona; ojo sobre todo al amanecer, al atardecer y de noche. Con un camión: entran o cruzan camiones. Con una cruz (+): adelante otra vía cruza la tuya; mira a los dos lados.",
      en: "A diamond with a person: pedestrian crossing; slow down or stop to yield for pedestrians. With a bicycle: a bikeway crosses the roadway ahead; watch for bicyclists. With an animal: that animal is common in the area; watch particularly during twilight and at nighttime. With a truck: watch for trucks entering or crossing. With a cross (+): a road crosses the main highway ahead; look to the left and right for other traffic."
    },
    why: { es: "La ilustración te dice qué buscar con la mirada antes de que aparezca. Quien ya está buscando un venado o un niño lo ve un segundo antes, y ese segundo es la diferencia." },
    sit: { es: "Carretera rural al atardecer, rombo con un venado. Bajas un poco la velocidad y miras las orillas de la vía, no solo el asfalto. Si ves uno, espera más: casi nunca andan solos." },
    world: "",
    q: [
      Q4("A pedestrian crossing sign means:", "Una señal de cruce peatonal significa:", [["Watch for people crossing; slow down or stop to yield", "Atención a personas cruzando; baja la velocidad o detente para cederles el paso"], ["Pedestrians are not allowed", "Los peatones están prohibidos"], ["A school is closed", "Una escuela está cerrada"], ["You have the right-of-way over pedestrians", "Tienes el derecho de paso sobre los peatones"]]),
      Q4("An animal crossing sign means you should watch for animals, particularly:", "Una señal de cruce de animales significa que debes estar atento, sobre todo:", [["During twilight and at nighttime", "Al amanecer, al atardecer y de noche"], ["At noon", "Al mediodía"], ["Only in winter", "Solo en invierno"], ["Only on highways", "Solo en autopistas"]]),
      Q4("A yellow diamond sign with a cross (+) means:", "Un rombo amarillo con una cruz (+) significa:", [["A road crosses the main highway ahead; look left and right", "Otra vía cruza la tuya adelante; mira a los dos lados"], ["Hospital ahead", "Hospital adelante"], ["Railroad crossing", "Cruce de tren"], ["Four lanes ahead", "Cuatro carriles adelante"]])
    ]
  },
  {
    id: "s_cond", ref: "p. 50",
    t: { es: "Rombos amarillos: cómo está la vía", en: "Warning signs: road conditions" },
    rule: {
      es: "SLIPPERY WHEN WET: con la vía mojada, maneja despacio; no aceleres ni frenes de golpe y gira a baja velocidad. SOFT SHOULDER: la orilla de la vía es blanda; no te salgas del pavimento salvo en una emergencia. LOW CLEARANCE: no entres si tu vehículo es más alto que la medida del letrero. PAVEMENT ENDS: adelante la vía pasa a ser de grava o tierra. DIP: hay un bajón; ve despacio y prepárate para parar si está lleno de agua.",
      en: "Slippery When Wet: in wet weather, drive slowly; do not speed up or brake quickly, and make turns at slow speeds. Soft Shoulder: the ground on the side of the road is soft; do not leave the pavement except in an emergency. Low Clearance: do not enter if your vehicle is taller than the height listed on the sign. Pavement Ends: the paved surface ahead changes to a gravel or earth road. Dip: there is a low place in the road; go slowly and be ready to stop if the dip is filled with water."
    },
    why: { es: "Son cosas que no se ven desde el volante: que el asfalto resbala, que la orilla de la vía se hunde, que el puente es más bajo que tu camioneta con carga. La señal es la única forma de saberlo antes." },
    sit: { es: "Empieza a llover y ves SLIPPERY WHEN WET antes de una curva. Sueltas el acelerador con suavidad, sin pisar el freno de golpe, y tomas la curva despacio." },
    world: "",
    q: [
      Q4("A SLIPPERY WHEN WET sign means that in wet weather you should:", "Una señal SLIPPERY WHEN WET significa que con la vía mojada debes:", [["Drive slowly and not speed up or brake quickly", "Manejar despacio, sin acelerar ni frenar de golpe"], ["Brake hard before every curve", "Frenar fuerte antes de cada curva"], ["Speed up to get through quickly", "Acelerar para pasar rápido"], ["Drive on the shoulder", "Manejar por la orilla de la vía"]]),
      Q4("A SOFT SHOULDER sign means:", "Una señal SOFT SHOULDER significa:", [["The ground beside the road is soft; do not leave the pavement except in an emergency", "La orilla de la vía es blanda; no te salgas del pavimento salvo en una emergencia"], ["The shoulder is a good place to park", "La orilla de la vía es buen lugar para estacionar"], ["The road surface is new", "El pavimento es nuevo"], ["Bicycles must use the shoulder", "Las bicicletas deben ir por la orilla de la vía"]]),
      Q4("A LOW CLEARANCE sign means:", "Una señal LOW CLEARANCE significa:", [["Do not enter if your vehicle is taller than the height on the sign", "No entres si tu vehículo es más alto que la medida del letrero"], ["The road is narrow", "La vía es angosta"], ["Your tires need more air", "A tus llantas les falta aire"], ["Low speed limit ahead", "Límite de velocidad bajo adelante"]])
    ]
  },
  {
    id: "s_flash", ref: "p. 52",
    t: { es: "Luces que parpadean y flechas", en: "Flashing lights and arrows" },
    rule: {
      es: "Luz roja que parpadea: trátala como una señal de PARE; haz un alto completo y sigue cuando sea seguro. Luz amarilla que parpadea: sigue con precaución. Flecha roja: alto completo; no hagas ese giro hasta que aparezca la verde. Única excepción: después de parar, puedes girar a la derecha con flecha roja si no hay letrero NO TURN ON RED y la vía está libre. Flecha verde: puedes girar en la dirección de la flecha.",
      en: "Flashing red light: treat it like a stop sign; stop and proceed when it is safe. Flashing yellow light: proceed with caution. Red arrow: come to a complete stop and do not make the movement shown by the arrow until the green light appears. The exception: after stopping, you may turn right if there is not a NO TURN ON RED sign and the way is clear. Green arrow: you may make a turn in the direction of the arrow."
    },
    why: { es: "A ciertas horas hay tan poco tráfico que no vale la pena un semáforo completo. La luz que parpadea te deja el control a ti, pero te dice cuánto cuidado tener: rojo, detente siempre; amarillo, mira y sigue." },
    sit: { es: "Dos de la mañana, una intersección con el semáforo parpadeando en rojo. No hay un alma. Igual paras del todo, miras a los dos lados y sigues." },
    world: "En algunos países el amarillo que parpadea de noche se toma como «pasa sin mirar». Aquí significa lo contrario: baja la velocidad y mira.",
    q: [
      Q4("How should you treat a flashing red light?", "¿Cómo debes tratar una luz roja que parpadea?", [["Like a stop sign: stop and proceed when it is safe", "Como una señal de PARE: alto completo y seguir cuando sea seguro"], ["Like a yield sign", "Como una señal de CEDA EL PASO"], ["Like a green light", "Como una luz verde"], ["Wait until it stops flashing", "Esperar a que deje de parpadear"]]),
      Q4("A flashing yellow light means:", "Una luz amarilla que parpadea significa:", [["Proceed with caution", "Sigue con precaución"], ["Stop completely", "Detente del todo"], ["The signal is about to turn red", "La luz va a cambiar a rojo"], ["Speed up", "Acelera"]]),
      Q4("A green arrow means:", "Una flecha verde significa:", [["You may make a turn in the direction of the arrow", "Puedes girar en la dirección de la flecha"], ["You must stop before turning", "Debes parar antes de girar"], ["Only buses may turn", "Solo los autobuses pueden girar"], ["The lane is closed", "El carril está cerrado"]])
    ]
  },
  {
    id: "s_work", ref: "p. 47 y 54",
    t: { es: "Anaranjado: zona de obras", en: "Work zones" },
    rule: {
      es: "Las señales de obras casi siempre son anaranjadas y con forma de rombo. Baja la velocidad y sigue las indicaciones de las señales, de los policías y de los banderilleros (flaggers), que son los trabajadores que paran, frenan o guían el tráfico con una bandera roja o una paleta. Conos, barriles y barreras te marcan por dónde pasar. En zonas de obras y zonas escolares activas, las multas por exceso de velocidad se duplican.",
      en: "Construction and maintenance signs are usually orange and diamond-shaped. Reduce your speed and follow the directions of signs, law enforcement officers and flaggers: people who work in construction zones to stop, slow or guide traffic, using red flags or signs. Cones, drums and barricades show you where to drive. Speeding fines are doubled in active school zones and work zones."
    },
    why: { es: "Hay personas trabajando a un paso de tu carro, carriles más angostos y cambios que ayer no estaban. Por eso el límite baja y la multa sube justo ahí." },
    sit: { es: "Ves ROAD WORK AHEAD y, más adelante, un trabajador con una paleta que dice STOP. Aunque el semáforo de más allá esté en verde, paras: manda el banderillero." },
    world: "",
    q: [
      Q4("In a work zone, flaggers are:", "En una zona de obras, los flaggers son:", [["People who stop, slow or guide traffic through the area", "Personas que paran, frenan o guían el tráfico"], ["Flags that mark the edge of the road", "Banderas que marcan el borde de la vía"], ["Police cars with lights on", "Patrullas con las luces encendidas"], ["Signs that show the speed limit", "Señales con el límite de velocidad"]]),
      Q4("Speeding fines are doubled in:", "Las multas por exceso de velocidad se duplican en:", [["Active school zones and work zones", "Zonas escolares y zonas de obras activas"], ["All residential areas", "Todas las zonas residenciales"], ["Parking lots", "Estacionamientos"], ["Highways at night", "Autopistas de noche"]]),
      Q4("Construction and maintenance signs are usually:", "Las señales de obras y mantenimiento casi siempre son:", [["Orange and diamond-shaped", "Anaranjadas y en forma de diamante (rombo)"], ["Blue and round", "Azules y redondas"], ["Green and rectangular", "Verdes y rectangulares"], ["White and square", "Blancas y cuadradas"]])
    ]
  },
  {
    id: "s_rail", ref: "p. 56-57",
    t: { es: "Cruce de tren", en: "Railroad crossings" },
    rule: {
      es: "Señal redonda amarilla con una X y dos R: adelante hay vías de tren; baja la velocidad y prepárate para parar. La X blanca (crossbuck) junto a las vías es una señal de CEDA EL PASO: debes cederle el paso al tren. Debes parar si las luces rojas parpadean, si la barrera está abajo, si un banderillero te avisa que viene un tren o si ves venir un tren. No te detengas sobre las vías ni a menos de 15 pies del cruce. Es ilegal rodear o pasar por debajo de una barrera.",
      en: "A round yellow sign with an X and two R's is the advance warning: there is a railroad crossing ahead; slow down and be ready to stop. The white X (crossbuck) at the tracks is a yield sign: you must yield the right-of-way to trains. You must stop if the warning lights are flashing, the crossing gate is lowered, a flagger is warning you, or an approaching train is clearly visible. Do not stop on the railroad tracks or within 15 feet of the crossing. It is against the law to drive around or under a crossing gate."
    },
    why: { es: "Un tren a velocidad normal necesita más de un kilómetro para frenar y no puede esquivarte. Además, se ve más lento y más lejos de lo que está. Aquí el único que puede evitar el choque eres tú." },
    sit: { es: "Hay fila después de las vías. No cruzas hasta que haya espacio para tu carro completo al otro lado: si la fila se detiene, no quieres quedar parado encima de los rieles." },
    world: "",
    q: [
      Q4("A crossbuck sign at a railroad crossing means:", "Una señal crossbuck (X blanca) en un cruce de tren significa:", [["Yield the right-of-way to trains", "Cede el paso a los trenes"], ["Trains must stop for cars", "Los trenes deben parar por los carros"], ["No trains use this track", "Por esta vía no pasan trenes"], ["Speed up to cross quickly", "Acelera para cruzar rápido"]]),
      Q4("You must not stop on railroad tracks or within how many feet of the crossing?", "¿A menos de cuántos pies de un cruce de tren no debes detenerte?", [["15 feet", "15 pies"], ["5 feet", "5 pies"], ["50 feet", "50 pies"], ["100 feet", "100 pies"]]),
      { en: "True or false: If the crossing gate is down but you do not see a train, you may drive around the gate.", es: "Verdadero o falso: si la barrera está abajo pero no ves ningún tren, puedes rodear la barrera.", o: TF, a: 1 }
    ]
  },
  {
    id: "s_school", ref: "p. 46 y 57",
    t: { es: "Zona escolar", en: "School zones" },
    rule: {
      es: "La señal de escuela tiene cinco lados (como una casita) y es de color amarillo verdoso brillante: hay una escuela cerca; atento a los niños a toda hora, no solo en horario de clases. En la zona escolar no pases del límite indicado durante las horas señaladas o cuando la luz parpadea. En un cruce escolar, baja la velocidad, detente si hace falta y obedece a los guardias de cruce.",
      en: "The school sign has five sides and is fluorescent yellow-green: you are near a school; watch for children at all times, not just during school hours. In a school zone, do not exceed the school zone speed limit during the indicated times or when the light is flashing. At a school crossing, slow down, stop if necessary and obey signals from any crossing guards."
    },
    why: { es: "Un niño no calcula la velocidad de un carro y puede salir corriendo detrás de una pelota. A 20 mph alcanzas a frenar; a 40, no." },
    sit: { es: "Tres de la tarde, luces amarillas parpadeando sobre el letrero SCHOOL SPEED LIMIT 20. Bajas a 20 aunque no veas niños. Más adelante, una guardia levanta su paleta de STOP: paras hasta que ella baje la paleta y salga de la calle." },
    world: "",
    q: [
      Q4("When you see a school sign, you should watch for children:", "Cuando ves una señal de escuela, debes estar atento a los niños:", [["At all times, not just during school hours", "A toda hora, no solo en horario de clases"], ["Only in the morning", "Solo por la mañana"], ["Only when the light is flashing", "Solo cuando la luz parpadea"], ["Only on weekdays at noon", "Solo entre semana al mediodía"]]),
      Q4("The school zone speed limit applies:", "El límite de velocidad de la zona escolar aplica:", [["During the indicated times or when the light is flashing", "Durante las horas indicadas o cuando la luz parpadea"], ["Only when you see children", "Solo cuando ves niños"], ["Only at night", "Solo de noche"], ["Only to school buses", "Solo a los autobuses escolares"]]),
      Q4("At a school crossing, you must obey signals from:", "En un cruce escolar, debes obedecer las señales de:", [["Crossing guards", "Los guardias de cruce"], ["Other drivers", "Los otros conductores"], ["Students", "Los estudiantes"], ["No one; only traffic lights count", "Nadie; solo cuentan los semáforos"]])
    ]
  }
];

Object.assign(LESSON, {
  s_noentry: { hook: { q: "Vas a entrar a una calle y ves esta señal: un círculo rojo con una barra blanca. ¿Qué significa?", o: ["No puedo entrar por ahí", "Tengo que parar y después seguir", "Calle cerrada solo para camiones"] }, tip: "Barra blanca en rojo: por ahí no. WRONG WAY: da la vuelta ya. ONE WAY: solo hacia donde apunta la flecha.", scene: S1("dne", RED, ""), sceneFull: SN([["dne", RED, "", "No entre"], ["wide", RED, "WRONG|WAY", "Sentido contrario"], ["wide", "#111111", "ONE WAY →", "Un solo sentido"]]) },
  s_no: { hook: { q: "Ves esta señal: una flecha en U dentro de un círculo rojo con una raya. ¿Qué te dice?", o: ["Aquí no se puede girar en U", "Aquí hay que girar en U", "Adelante hay una rotonda"] }, tip: "Raya roja encima = eso no se hace aquí. NO TURN ON RED: espera la luz verde para girar.", scene: S1("no", WHT, "@uturn"), sceneFull: SN([["no", WHT, "@uturn", "No girar en U"], ["no", WHT, "@right", "No girar a la derecha"], ["reg", WHT, "NO|TURN|ON|RED", "En rojo no se gira"]]) },
  s_lanes: { hook: { q: "Vas por el carril izquierdo y quieres seguir derecho. Ves un letrero blanco: LEFT LANE MUST TURN LEFT. ¿Qué haces?", o: ["Me cambio de carril con tiempo, porque ese carril obliga a girar", "Sigo derecho: es solo una sugerencia", "Paro en la intersección a esperar"] }, tip: "Letrero blanco con letras negras = orden, no consejo. KEEP RIGHT: a la derecha del separador; los lentos, por el carril derecho.", scene: S1("reg", WHT, "LEFT LANE|MUST|TURN LEFT", 1.9), sceneFull: SN([["reg", WHT, "KEEP|RIGHT", "Derecha del separador"], ["reg", WHT, "SLOWER|TRAFFIC|KEEP|RIGHT", "Lentos: carril derecho"], ["reg", WHT, "DO|NOT|PASS", "No pasar"], ["reg", WHT, "LEFT LANE|MUST|TURN LEFT", "Carril izquierdo: gira"]]) },
  s_curves: { hook: { q: "Ves un rombo amarillo con una flecha curva y, debajo, una placa que dice 35 MPH. El límite de la carretera es 55. ¿A cuánto tomas la curva?", o: ["A 35 o menos: es la velocidad segura para esa curva", "A 55: ese es el límite", "A 45: un punto medio"] }, tip: "Curva: frena antes de entrar y no pases a nadie. El número de la placa es la velocidad segura.", scene: SN([["dia", YEL, "@curve", ""], ["plate", YEL, "35|MPH", ""]]), sceneFull: SN([["dia", YEL, "@curve", "Curva"], ["dia", YEL, "@sharp", "Giro cerrado"], ["dia", YEL, "@winding", "Varias curvas"], ["plate", YEL, "35|MPH", "Velocidad segura"]]) },
  s_merge: { hook: { q: "Vas por el carril izquierdo. Una señal avisa que el carril derecho se acaba, y un carro a tu derecha pone la direccional. ¿Qué haces?", o: ["Le abro espacio para que entre", "Acelero para que no se me meta", "Me quedo al lado para que frene él"] }, tip: "Carril que se une o se acaba: deja entrar, uno y uno. TWO-WAY TRAFFIC: vienen carros de frente.", scene: S1("dia", YEL, "@laneends"), sceneFull: SN([["dia", YEL, "@merge", "Otro carril se une"], ["dia", YEL, "@laneends", "Se acaba un carril"], ["dia", YEL, "@2way", "Dos sentidos adelante"]]) },
  s_cross: { hook: { q: "Carretera rural al atardecer. Ves un rombo amarillo con un venado. ¿Qué haces?", o: ["Bajo un poco la velocidad y miro las orillas de la vía", "Nada: es solo información turística", "Toco la bocina todo el camino para espantarlos"] }, tip: "La ilustración del rombo te dice qué puede cruzar: baja la velocidad y búscalo con los ojos.", scene: S1("dia", YEL, "🦌"), sceneFull: SN([["dia", YEL, "🚶", "Peatones"], ["dia", YEL, "🚲", "Ciclistas"], ["dia", YEL, "🦌", "Animales"], ["dia", YEL, "🚚", "Camiones"], ["dia", YEL, "@cross", "Otra vía cruza"]]) },
  s_cond: { hook: { q: "Empieza a llover y ves este rombo antes de una curva: un carro que deja huellas en zigzag. ¿Qué haces?", o: ["Suelto el acelerador con suavidad y tomo la curva despacio", "Freno de golpe para bajar rápido la velocidad", "Acelero para salir pronto de la zona"] }, tip: "Mojado: todo suave, sin frenazo ni acelerón. Orilla blanda: no te salgas del pavimento. Altura: si tu vehículo es más alto, no entres.", scene: S1("dia", YEL, "SLIPPERY|WHEN|WET"), sceneFull: SN([["dia", YEL, "SLIPPERY|WHEN|WET", "Resbala si está mojado"], ["dia", YEL, "SOFT|SHOULDER", "Orilla blanda"], ["dia", YEL, "LOW|CLEARANCE|12 FT", "Altura máxima"], ["dia", YEL, "PAVEMENT|ENDS", "Se acaba el pavimento"], ["dia", YEL, "DIP", "Bajón en la vía"]]) },
  s_flash: { hook: { q: "Dos de la mañana. Llegas a una intersección donde el semáforo parpadea en rojo y no hay nadie. ¿Qué haces?", o: ["Paro del todo, miro y sigo", "Sigo con cuidado sin parar", "Espero a que deje de parpadear"] }, tip: "Rojo que parpadea = PARE. Amarillo que parpadea = sigue con cuidado. Flecha verde = gira hacia donde apunta.", scene: { t: "plain", items: [["biglight", "r", true]] }, sceneFull: { t: "plain", items: [["biglight", "r", true], ["cap", 150, 290, "rojo que parpadea = señal de PARE"]] } },
  s_work: { hook: { q: "En una zona de obras, un trabajador te muestra una paleta que dice STOP, pero el semáforo de más adelante está en verde. ¿A quién le haces caso?", o: ["Al trabajador: paro", "Al semáforo: sigo", "A ninguno: paso despacio"] }, tip: "Anaranjado y en rombo: obras. Ve despacio, obedece al banderillero, y la multa por exceso de velocidad es doble.", scene: S1("dia", ORA, "ROAD|WORK|AHEAD"), sceneFull: SN([["dia", ORA, "ROAD|WORK|AHEAD", "Obras adelante"], ["dia", ORA, "FLAGGER|AHEAD", "Banderillero adelante"], ["reg", WHT, "SPEEDING|FINES|DOUBLED", "Multa doble"]]) },
  s_rail: { hook: { q: "Llegas a un cruce de tren. La barrera está abajo y las luces parpadean, pero no ves ningún tren. ¿Qué haces?", o: ["Espero a que suba la barrera", "Rodeo la barrera con cuidado", "Toco la bocina y cruzo rápido"] }, tip: "El tren siempre gana: cédele el paso, no rodees la barrera y no te detengas a menos de 15 pies del cruce.", scene: S1("rr", YEL, ""), sceneFull: SN([["rr", YEL, "", "Aviso: vías adelante"], ["xbuck", WHT, "", "Cede el paso al tren"]]) },
  s_school: { hook: { q: "Tres de la tarde. Ves SCHOOL SPEED LIMIT 20 con las luces amarillas parpadeando, pero no ves ningún niño. ¿A qué velocidad vas?", o: ["A 20 o menos, aunque no vea niños", "A 30, que es el límite del barrio", "A la que iba: no hay niños"] }, tip: "Escuela: atento a los niños a toda hora. El límite escolar aplica en las horas del letrero o cuando la luz parpadea. Obedece al guardia de cruce.", scene: S1("pent", SCH, "🚶"), sceneFull: SN([["pent", SCH, "🚶", "Escuela cerca"], ["reg", WHT, "SCHOOL|SPEED|LIMIT 20|WHEN|FLASHING", "20 cuando parpadea"]]) }
});

GLOSSARY.push(
  { m: "ms", en: "do not enter", es: "no entre", d: "Señal de círculo rojo con barra blanca: prohibido entrar por ahí.", x: "A DO NOT ENTER sign is posted on one-way streets." },
  { m: "ms", en: "wrong way", es: "sentido contrario", d: "Vas en la dirección equivocada.", x: "WRONG WAY: turn around immediately." },
  { m: "ms", en: "one way", es: "un solo sentido", d: "Solo se circula en la dirección de la flecha.", x: "A ONE WAY sign shows the direction of travel." },
  { m: "ms", en: "turn around", es: "dar la vuelta", d: "Girar para regresar por donde venías.", x: "Turn around when it is safe." },
  { m: "ms", en: "U-turn", es: "giro en U", d: "Dar la vuelta completa para ir en el sentido contrario.", x: "No U-turn." },
  { m: "ms", en: "slash", es: "raya diagonal", d: "La raya roja que atraviesa un círculo para decir «prohibido».", x: "A red circle with a red slash means NO." },
  { m: "ms", en: "allowed", es: "permitido", d: "Lo que sí se puede hacer. «Not allowed» = prohibido.", x: "Passing is not allowed here." },
  { m: "ms", en: "keep right", es: "ve por el carril derecho", d: "Ir por el carril de la derecha. En el letrero KEEP RIGHT junto a un separador: pasar por la derecha del separador.", x: "Keep right of the divider." },
  { m: "ms", en: "divider", es: "separador", d: "Isla o barrera que divide la vía.", x: "Stay to the right of the divider." },
  { m: "ms", en: "curve", es: "curva", d: "Tramo donde la vía dobla.", x: "Slow down before the curve." },
  { m: "ms", en: "sharp turn", es: "giro cerrado", d: "Curva muy cerrada, casi en ángulo.", x: "A sharp turn is ahead." },
  { m: "ms", en: "winding road", es: "vía sinuosa", d: "Vía con varias curvas seguidas.", x: "Do not pass on a winding road." },
  { m: "ms", en: "advisory speed", es: "velocidad recomendada", d: "La velocidad más alta a la que es seguro tomar una curva o rampa.", x: "The advisory speed for this curve is 35 mph." },
  { m: "ms", en: "merge", es: "incorporarse / unirse", d: "Entrar a un carril donde ya van otros carros.", x: "Traffic in the right lane must merge left." },
  { m: "ms", en: "merging traffic", es: "tráfico que se incorpora", d: "Carros de otro carril que se unen al tuyo.", x: "Watch for merging traffic." },
  { m: "ms", en: "lane ends", es: "se acaba el carril", d: "El carril desaparece más adelante.", x: "Right lane ends: merge left." },
  { m: "ms", en: "two-way traffic", es: "tráfico en dos sentidos", d: "Carros que van y vienen por la misma vía.", x: "Two-way traffic ahead." },
  { m: "ms", en: "crossing", es: "cruce / paso", d: "Lugar por donde algo o alguien atraviesa la vía.", x: "Pedestrian crossing ahead." },
  { m: "ms", en: "twilight", es: "amanecer y atardecer", d: "Los momentos de poca luz al empezar y al terminar el día.", x: "Watch for animals during twilight." },
  { m: "ms", en: "slippery", es: "resbaloso", d: "Que hace patinar las llantas.", x: "The road is slippery when wet." },
  { m: "ms", en: "wet", es: "mojado", d: "Con agua encima.", x: "Drive slowly on wet roads." },
  { m: "ms", en: "soft shoulder", es: "orilla blanda", d: "El borde de la vía es de tierra suelta y el carro se puede hundir.", x: "Soft shoulder: stay on the pavement." },
  { m: "ms", en: "pavement", es: "pavimento", d: "La superficie dura de la vía (asfalto o concreto).", x: "Do not leave the pavement." },
  { m: "ms", en: "low clearance", es: "altura limitada", d: "Puente o techo bajo; los vehículos altos no caben.", x: "Low clearance: 12 feet." },
  { m: "ms", en: "dip", es: "bajón / hondonada", d: "Parte baja de la vía, donde se puede acumular agua.", x: "Slow down for the dip." },
  { m: "ms", en: "flashing", es: "que parpadea / intermitente", d: "Luz que se enciende y se apaga. Lo contrario de «steady».", x: "A flashing red light means stop." },
  { m: "ms", en: "proceed with caution", es: "sigue con precaución", d: "Avanza despacio y atento.", x: "At a flashing yellow light, proceed with caution." },
  { m: "ms", en: "green arrow", es: "flecha verde", d: "Puedes girar en la dirección de la flecha.", x: "Turn left on the green arrow." },
  { m: "ms", en: "work zone", es: "zona de obras", d: "Tramo donde hay trabajos en la vía.", x: "Slow down in a work zone." },
  { m: "ms", en: "flagger", es: "banderillero", d: "Trabajador que para o guía el tráfico en una obra.", x: "Obey the flagger." },
  { m: "ms", en: "fines", es: "multas", d: "Dinero que se paga por una infracción.", x: "Speeding fines are doubled in work zones." },
  { m: "ms", en: "doubled", es: "duplicado / el doble", d: "Dos veces el valor normal.", x: "Fines are doubled." },
  { m: "ms", en: "railroad crossing", es: "cruce de tren", d: "Lugar donde las vías del tren atraviesan la calle.", x: "Slow down at a railroad crossing." },
  { m: "ms", en: "crossbuck", es: "X del cruce de tren", d: "Señal blanca en forma de X junto a las vías. Es un «ceda el paso» al tren.", x: "A crossbuck sign means yield to trains." },
  { m: "ms", en: "tracks", es: "vías / rieles", d: "Los rieles por donde va el tren.", x: "Never stop on the tracks." },
  { m: "ms", en: "crossing gate", es: "barrera del cruce", d: "Brazo que baja para cerrar el paso cuando viene el tren.", x: "Do not drive around a crossing gate." },
  { m: "ms", en: "train", es: "tren", d: "No puede frenar rápido ni esquivar.", x: "Yield to trains." },
  { m: "ms", en: "crossing guard", es: "guardia de cruce escolar", d: "Persona que ayuda a los niños a cruzar la calle.", x: "Obey the crossing guard." },
  { m: "ms", en: "school hours", es: "horario de clases", d: "Las horas en que la escuela está funcionando.", x: "Watch for children, not just during school hours." }
);

CONCEPTS.splice(STAGE0.length, 0, ...STAGE_S);
MODULES.splice(1, 0, { id: "ms", t: { es: "Señales y luces", en: "Signs and signals" }, intro: "Cada señal con su ilustración. Aprende a reconocerlas por el color y la forma, antes de alcanzar a leerlas.", ids: STAGE_S.map(c => c.id), stamp: { icon: "🚦", name: "Lee las señales", msg: "¡Ya nada te toma por sorpresa! Reconoces las señales por color y forma antes de leerlas." } });

// ---- Señales oficiales (archivos del gobierno federal en img/) en lugar de ilustraciones propias ----
const IM = (name, size = 190) => ({ t: "plain", items: [["img", 150, 145, name, size]] });
const IMN = list => ({ t: "plain", items: list.flatMap(([name, cap], i) => {
  const n = list.length, cols = n <= 3 ? n : Math.ceil(n / 2), row = Math.floor(i / cols), col = i % cols, inRow = row === 0 ? Math.min(cols, n) : n - cols;
  const slot = 300 / inRow, x = slot * (col + 0.5), y = n <= 3 ? 125 : row === 0 ? 75 : 205, size = Math.min(n === 2 ? 104 : n === 3 ? 82 : 74, slot - 16);
  return [["img", x, y, name, size], ["cap", x, y + size / 2 + 16, cap]];
}) });
const OFFICIAL = {
  s_noentry: ["dne", [["dne", "No entre"], ["wrongway", "Sentido contrario"], ["oneway", "Un solo sentido"]]],
  s_no: ["nouturn", [["nouturn", "No girar en U"], ["norightturn", "No girar a la derecha"], ["noturnonred", "En rojo no se gira"]]],
  s_lanes: ["leftlanemustturn", [["keepright", "Derecha del separador"], ["slowerkeepright", "Lentos: carril derecho"], ["donotpass", "No pasar"], ["leftlanemustturn", "Carril izquierdo: gira"]]],
  s_curves: [[["curve", ""], ["advisory", ""]], [["curve", "Curva"], ["turn", "Giro cerrado"], ["winding", "Varias curvas"], ["advisory", "Velocidad segura"]]],
  s_merge: ["laneends", [["merge", "Otro carril se une"], ["laneends", "Se acaba un carril"], ["twoway", "Dos sentidos adelante"]]],
  s_cross: ["deer", [["ped", "Peatones"], ["bike", "Ciclistas"], ["deer", "Animales"], ["truck", "Camiones"], ["crossroad", "Otra vía cruza"]]],
  s_cond: ["slippery", [["slippery", "Resbala si está mojado"], ["softshoulder", "Orilla blanda"], ["lowclearance", "Altura máxima"], ["pavementends", "Se acaba el pavimento"], ["dip", "Bajón en la vía"]]],
  s_work: ["roadwork", [["roadwork", "Obras adelante"], ["flagger", "Banderillero adelante"], ["finesdouble", "Multa doble"]]],
  s_rail: ["rradvance", [["rradvance", "Aviso: vías adelante"], ["crossbuck", "Cede el paso al tren"]]],
  s_school: ["school", [["school", "Escuela cerca"], ["schoolspeed", "20 cuando parpadea"]]],
  z_stop: [[["stop", ""], ["yield", ""]], [["stop", "PARE: alto completo"], ["yield", "CEDA: cede el paso"]]]
};
for (const [id, [one, many]] of Object.entries(OFFICIAL)) { LESSON[id].scene = typeof one === "string" ? IM(one) : IMN(one); LESSON[id].sceneFull = IMN(many); }
