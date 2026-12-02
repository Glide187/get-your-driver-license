// Etapa de señales — cada señal con su ilustración.
// Datos comprobados el 2026-12-01 contra el Official Florida Driver License Handbook, rev. 08/2023 (p. 46 a 57).
// Revisado el 2026-12-02 contra estatutos de Florida 2025 (316.075, 316.126, 316.1575, 316.1576, 316.1895, 318.18), FDOT y MUTCD. Notas en revision/notas-senales.md.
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
    id: "s_noentry", ref: "p. 47-48 y 65",
    t: { es: "No entre, sentido contrario y un solo sentido", en: "Do Not Enter, Wrong Way, One Way" },
    rule: {
      es: "DO NOT ENTER (círculo rojo con una barra blanca): por ahí no puedes entrar. WRONG WAY (letrero rojo): vas en sentido contrario; detente, oríllate en cuanto puedas hacerlo con seguridad y da la vuelta cuando sea seguro. ONE WAY (flecha): por esa calle solo se circula en la dirección de la flecha.",
      en: "Do Not Enter (red circle with a white bar): you may not enter that roadway. Wrong Way (red sign): you are going the wrong way; stop, pull over as soon as you can do so safely, and turn around when it is safe. One Way (arrow): you must travel only in the direction of the arrow."
    },
    why: { es: "Estas señales están en las rampas de salida de las autopistas y en las calles de un solo sentido. Quien entra en sentido contrario queda de frente contra el tráfico y puede provocar un choque de frente." },
    sit: { es: "De noche, buscando la entrada a la autopista, giras y ves un círculo rojo con barra blanca y, más adelante, WRONG WAY. Es una rampa de salida. Te detienes, te orillas con las luces de emergencia encendidas y das la vuelta cuando no viene nadie." },
    world: "",
    q: [
      Q4("You see a WRONG WAY sign ahead of you. What should you do?", "Ves una señal WRONG WAY delante de ti. ¿Qué debes hacer?", [["Stop, pull over safely and turn around when it is safe", "Detenerte, orillarte con seguridad y dar la vuelta cuando sea seguro"], ["Keep going until the next exit", "Seguir hasta la próxima salida"], ["Continue slowly with hazard lights on", "Seguir despacio con las luces de emergencia"], ["Keep going if no cars are coming toward you", "Seguir si no vienen carros de frente"]]),
      Q4("A ONE WAY sign means:", "Una señal ONE WAY significa:", [["You must travel only in the direction of the arrow", "Solo puedes circular en la dirección de la flecha"], ["Only one car may pass at a time", "Solo puede pasar un carro a la vez"], ["There is one lane ahead", "Hay un solo carril adelante"], ["Each direction of travel has one lane", "Hay un carril para cada sentido"]]),
      { en: "True or false: A DO NOT ENTER sign means you may enter if no cars are coming.", es: "Verdadero o falso: una señal DO NOT ENTER significa que puedes entrar si no viene ningún carro.", o: TF, a: 1 }
    ]
  },
  {
    id: "s_no", ref: "p. 47-48",
    t: { es: "El círculo rojo con raya: prohibido", en: "The NO symbol" },
    rule: {
      es: "Un círculo rojo con una raya roja atravesada significa «prohibido»: la ilustración de adentro muestra lo que no se puede hacer (girar en U, girar a la derecha, girar a la izquierda). NO TURN ON RED: en Florida normalmente puedes girar a la derecha con luz roja después de hacer un alto completo y ceder el paso; donde está este letrero, no: con la luz roja no se gira ni a la derecha ni a la izquierda, y debes esperar la luz verde.",
      en: "A red circle with a red slash means NO: the symbol inside shows what you are not allowed to do (no U-turn, no right turn, no left turn). No Turn on Red: in Florida you may normally turn right on red after a complete stop and after yielding; where this sign is posted you must not turn right or left during the red light; you must wait for the green signal."
    },
    why: { es: "El símbolo se entiende aunque no sepas inglés: la raya roja indica que eso no se permite en ese lugar. El letrero NO TURN ON RED se pone donde las autoridades decidieron que girar en rojo no es seguro." },
    sit: { es: "Semáforo en rojo, quieres girar a la derecha y no viene nadie. Pero al lado del semáforo dice NO TURN ON RED. Esperas la luz verde, aunque el conductor de atrás toque la bocina." },
    world: "",
    q: [
      Q4("A red circle with a red slash over a symbol means:", "Un círculo rojo con una raya roja sobre una ilustración significa:", [["What the symbol shows is not allowed", "Lo que muestra la ilustración no está permitido"], ["What the symbol shows is recommended", "Lo que muestra la ilustración es recomendado"], ["What the symbol shows is allowed only with caution", "Lo que muestra la ilustración se permite solo con precaución"], ["What the symbol shows is required", "Lo que muestra la ilustración es obligatorio"]]),
      Q4("A NO TURN ON RED sign means:", "Una señal NO TURN ON RED significa:", [["You must wait for the green signal before turning", "Debes esperar la luz verde para girar"], ["You may turn right after stopping", "Puedes girar a la derecha después de parar"], ["You may never turn at this intersection", "Nunca puedes girar en esta intersección"], ["Only left turns are allowed on red", "Solo se puede girar a la izquierda en rojo"]]),
      Q4("A sign shows a U-shaped arrow inside a red circle with a slash. It means:", "Una señal muestra una flecha en forma de U dentro de un círculo rojo con raya. Significa:", [["No U-turn", "Prohibido girar en U"], ["U-turn only", "Solo giro en U"], ["Sharp curve ahead", "Curva cerrada adelante"], ["Roundabout ahead", "Rotonda adelante"]])
    ]
  },
  {
    id: "s_lanes", ref: "p. 47-48",
    t: { es: "Letreros blancos: órdenes sobre tu carril", en: "Regulatory lane signs" },
    rule: {
      es: "Los letreros blancos con letras negras son órdenes. KEEP RIGHT: mantente a la derecha del separador. SLOWER TRAFFIC KEEP RIGHT: si vas más despacio que los demás, ve por el carril derecho, salvo para pasar, y sal del carril izquierdo cuando un vehículo más rápido quiera pasarte. DO NOT PASS: no puedes pasar a otro vehículo. LEFT LANE MUST TURN LEFT: si vas por el carril izquierdo, tienes que girar a la izquierda en la próxima intersección.",
      en: "White signs with black letters are regulatory. Keep Right: stay to the right of the divider. Slower Traffic Keep Right: slower traffic must stay in the right lane unless passing and must move out of the left lane when being overtaken by a faster vehicle. Do Not Pass: you may not pass another vehicle. Left Lane Must Turn Left: traffic in the left lane must turn left at the intersection ahead."
    },
    why: { es: "No son consejos: si no los cumples, te pueden multar. Sirven para que cada vehículo esté en el carril correcto antes de la intersección y nadie tenga que cambiarse de carril a última hora." },
    sit: { es: "Vas por el carril izquierdo y ves LEFT LANE MUST TURN LEFT, pero quieres seguir derecho. Con tiempo pones la direccional, revisas el punto ciego y te pasas al carril de la derecha antes de la intersección." },
    world: "",
    q: [
      Q4("A KEEP RIGHT sign means:", "Una señal KEEP RIGHT significa:", [["Stay to the right of the divider", "Mantente a la derecha del separador"], ["Turn right at the next street", "Gira a la derecha en la próxima calle"], ["Only right turns are allowed", "Solo se permite girar a la derecha"], ["Park on the right side", "Estaciona al lado derecho"]]),
      Q4("SLOWER TRAFFIC KEEP RIGHT means:", "SLOWER TRAFFIC KEEP RIGHT significa:", [["Slower traffic must stay in the right lane unless passing", "El tráfico lento debe ir por el carril derecho, salvo para pasar"], ["All traffic must slow down", "Todo el tráfico debe bajar la velocidad"], ["Slower traffic may drive on the shoulder", "El tráfico lento puede ir por la orilla de la vía"], ["The right lane is closed", "El carril derecho está cerrado"]]),
      Q4("You are in the left lane and see LEFT LANE MUST TURN LEFT. You must:", "Vas por el carril izquierdo y ves LEFT LANE MUST TURN LEFT. Debes:", [["Turn left at the intersection ahead", "Girar a la izquierda en la próxima intersección"], ["Go straight if the way is clear", "Seguir derecho si está libre"], ["Turn left or go straight, as you choose", "Girar a la izquierda o seguir derecho, como prefieras"], ["Make a U-turn", "Girar en U"]])
    ]
  },
  {
    id: "s_curves", ref: "p. 49",
    t: { es: "Rombos amarillos: curvas", en: "Warning signs: curves" },
    rule: {
      es: "Un rombo amarillo con una flecha avisa cómo cambia la vía. Flecha curva: la vía hace una curva. Flecha en ángulo: giro cerrado. Flecha en zigzag: varias curvas seguidas. En los tres casos, baja la velocidad y no pases a otros vehículos. Si debajo hay una placa amarilla con un número (advisory speed), es la velocidad recomendada: la más alta a la que deberías tomar esa curva con seguridad. No es el límite de velocidad legal; con lluvia, de noche o con poca visibilidad, ve más despacio.",
      en: "An arrow on a yellow diamond warns how the road changes. A curved arrow means the road will curve. A bent arrow means a sharp turn. A winding arrow means several curves ahead. In all three cases, slow your speed and do not pass other vehicles. An advisory speed sign below it shows the recommended speed: the fastest safe speed you should travel around the curve. It is not the legal speed limit; in rain, at night or with poor visibility, drive slower."
    },
    why: { es: "Muchas veces la curva no se ve hasta que estás cerca. El rombo te avisa antes, para que bajes la velocidad en la recta y no a mitad de la curva, donde frenar de golpe puede hacerte perder el control." },
    sit: { es: "Carretera con límite de 55 mph. Ves un rombo con una flecha en ángulo y, debajo, «25 MPH». Sueltas el acelerador y frenas antes de llegar; entras a la curva a 25 mph o menos." },
    world: "",
    q: [
      Q4("A yellow diamond sign with a curved arrow means:", "Un rombo amarillo con una flecha curva significa:", [["The road curves ahead; slow down and do not pass", "La vía hace una curva; baja la velocidad y no pases a otros"], ["You must turn at the next street", "Debes girar en la próxima calle"], ["A detour is ahead", "Hay un desvío adelante"], ["The road ends ahead", "La vía se acaba adelante"]]),
      Q4("An advisory speed sign posted with a curve sign shows:", "Una placa de velocidad recomendada (advisory speed) debajo de una señal de curva muestra:", [["The recommended, fastest safe speed for the curve", "La velocidad recomendada, la más alta a la que es seguro tomar la curva"], ["The minimum speed allowed", "La velocidad mínima permitida"], ["The new legal speed limit for the rest of the road", "El nuevo límite legal para el resto de la vía"], ["The distance to the curve", "La distancia hasta la curva"]]),
      Q4("A winding road sign means:", "Una señal de vía sinuosa significa:", [["There are several curves ahead; drive slowly and do not pass", "Hay varias curvas adelante; maneja despacio y no pases a otros"], ["The road is slippery", "La vía está resbalosa"], ["The road goes downhill ahead", "La vía baja una pendiente adelante"], ["There is one sharp turn to the right", "Hay un solo giro cerrado a la derecha"]])
    ]
  },
  {
    id: "s_merge", ref: "p. 49",
    t: { es: "Rombos amarillos: carriles que se unen o se acaban", en: "Warning signs: merging and lane changes" },
    rule: {
      es: "MERGING TRAFFIC: más adelante otro carril se une al tuyo; mantente atento a los otros vehículos y cede el paso cuando haga falta. LANE REDUCTION (se acaba un carril): el carril derecho se acaba y esos vehículos deben pasarse al izquierdo; si vas por el izquierdo, deberías dejarlos entrar con suavidad. TWO-WAY TRAFFIC AHEAD: la vía pasa a ser de dos sentidos; van a venir vehículos de frente.",
      en: "Merging Traffic: ahead, another traffic lane joins the one you are on; watch for other traffic and yield the right-of-way when necessary. Lane reduction: the right lane ends and traffic must merge left; drivers in the left lane should allow others to merge smoothly. Two-Way Traffic Ahead: the roadway is about to change to two-way traffic; there will be oncoming traffic."
    },
    why: { es: "Dos filas de vehículos van a quedar en una sola. Si todos lo saben con tiempo, pueden intercalarse sin frenar; si alguien se da cuenta tarde, tiene que frenar de golpe o cambiarse de carril sin espacio." },
    sit: { es: "Vas por el carril izquierdo y ves la señal de que el derecho se acaba. Un carro a tu derecha pone la direccional. Sueltas un poco el acelerador y le dejas espacio: entra sin que nadie tenga que frenar." },
    world: "",
    q: [
      Q4("A MERGING TRAFFIC sign means:", "Una señal MERGING TRAFFIC significa:", [["Ahead, another traffic lane joins the one you are on", "Adelante, otro carril se une al tuyo"], ["The road divides into two roads", "La vía se divide en dos"], ["Traffic signal ahead", "Semáforo adelante"], ["Your lane ends and you must exit", "Tu carril se acaba y debes salir de la vía"]]),
      Q4("A sign shows that the right lane ends ahead. You are in the left lane. You should:", "Una señal muestra que el carril derecho se acaba. Vas por el izquierdo. Deberías:", [["Allow others to merge smoothly", "Dejar que los otros entren con suavidad"], ["Speed up so no one gets in front of you", "Acelerar para que nadie se te meta"], ["Stay beside the merging car so it has to brake", "Quedarte al lado del carro que entra para que él frene"], ["Stop in your lane until the right lane is empty", "Parar en tu carril hasta que el derecho quede vacío"]]),
      Q4("A TWO-WAY TRAFFIC AHEAD sign warns you that:", "Una señal TWO-WAY TRAFFIC AHEAD te advierte que:", [["The road is about to change to two-way traffic; there will be oncoming traffic", "La vía va a pasar a dos sentidos; vendrán vehículos de frente"], ["Two lanes are closed", "Hay dos carriles cerrados"], ["You may pass on either side", "Puedes pasar por cualquier lado"], ["A two-lane bridge is ahead", "Hay un puente de dos carriles adelante"]])
    ]
  },
  {
    id: "s_cross", ref: "p. 49-50",
    t: { es: "Rombos amarillos: alguien puede cruzar", en: "Warning signs: crossings" },
    rule: {
      es: "Un rombo con una persona: cruce peatonal; baja la velocidad o detente para cederles el paso a los peatones. Con una bicicleta: adelante una vía para bicicletas cruza la tuya; atento a los ciclistas. Con un animal: ese animal es común en la zona; atento sobre todo al amanecer, al atardecer y de noche. Con un camión: pueden entrar o cruzar camiones. Con una cruz (+): adelante otra vía cruza la tuya; mira a la izquierda y a la derecha.",
      en: "A diamond with a person: pedestrian crossing; slow down or stop to yield for pedestrians. With a bicycle: a bikeway crosses the roadway ahead; watch for bicyclists. With an animal: that animal is common in the area; watch particularly during twilight and at nighttime. With a truck: watch for trucks entering or crossing. With a cross (+): a road crosses the main highway ahead; look to the left and right for other traffic."
    },
    why: { es: "La ilustración te dice qué buscar con la mirada antes de que aparezca. Si ya sabes qué puede cruzar, lo ves antes y tienes más tiempo para frenar." },
    sit: { es: "Carretera rural al atardecer, rombo con un venado. Bajas un poco la velocidad y miras las orillas de la vía, no solo el pavimento. Si ves un venado, ten en cuenta que puede haber otros cerca." },
    world: "",
    q: [
      Q4("A pedestrian crossing sign means:", "Una señal de cruce peatonal significa:", [["Watch for people crossing; slow down or stop to yield", "Atención a personas cruzando; baja la velocidad o detente para cederles el paso"], ["Pedestrians are not allowed", "Los peatones están prohibidos"], ["Pedestrians must wait for all cars to pass", "Los peatones deben esperar a que pasen todos los carros"], ["You have the right-of-way over pedestrians", "Tienes el derecho de paso sobre los peatones"]]),
      Q4("An animal crossing sign means you should watch for animals, particularly:", "Una señal de cruce de animales significa que debes estar atento, sobre todo:", [["During twilight and at nighttime", "Al amanecer, al atardecer y de noche"], ["At noon", "Al mediodía"], ["Only in winter", "Solo en invierno"], ["Only on highways", "Solo en autopistas"]]),
      Q4("A yellow diamond sign with a cross (+) means:", "Un rombo amarillo con una cruz (+) significa:", [["A road crosses the main highway ahead; look left and right", "Otra vía cruza la tuya adelante; mira a la izquierda y a la derecha"], ["Hospital ahead", "Hospital adelante"], ["Railroad crossing", "Cruce de tren"], ["The road ends; you must turn left or right", "La vía se acaba; debes girar a la izquierda o a la derecha"]])
    ]
  },
  {
    id: "s_cond", ref: "p. 50",
    t: { es: "Rombos amarillos: cómo está la vía", en: "Warning signs: road conditions" },
    rule: {
      es: "SLIPPERY WHEN WET: con la vía mojada, maneja despacio; no aceleres ni frenes de golpe y gira a baja velocidad. SOFT SHOULDER: la orilla de la vía es blanda; no te salgas del pavimento salvo en una emergencia. LOW CLEARANCE: no entres si tu vehículo es más alto que la medida del letrero. PAVEMENT ENDS: adelante la vía pasa a ser de grava o tierra. DIP: hay un bajón en la vía; ve despacio y prepárate para parar y dar la vuelta si está lleno de agua.",
      en: "Slippery When Wet: in wet weather, drive slowly; do not speed up or brake quickly, and make turns at slow speeds. Soft Shoulder: the ground on the side of the road is soft; do not leave the pavement except in an emergency. Low Clearance: do not enter if your vehicle is taller than the height listed on the sign. Pavement Ends: the paved surface ahead changes to a gravel or earth road. Dip: there is a low place in the road; go slowly and be ready to stop and turn around if the dip is filled with water."
    },
    why: { es: "Son condiciones que no siempre se ven desde el volante: que el pavimento resbala, que la orilla de la vía es blanda o que un puente es más bajo que tu vehículo con carga. La señal te avisa antes de llegar." },
    sit: { es: "Empieza a llover y ves SLIPPERY WHEN WET antes de una curva. Sueltas el acelerador con suavidad, sin frenar de golpe, y tomas la curva despacio." },
    world: "",
    q: [
      Q4("A SLIPPERY WHEN WET sign means that in wet weather you should:", "Una señal SLIPPERY WHEN WET significa que con la vía mojada debes:", [["Drive slowly and not speed up or brake quickly", "Manejar despacio, sin acelerar ni frenar de golpe"], ["Brake hard before every curve", "Frenar fuerte antes de cada curva"], ["Keep your speed and brake firmly in the curves", "Mantener la velocidad y frenar con fuerza en las curvas"], ["Drive on the shoulder", "Manejar por la orilla de la vía"]]),
      Q4("A SOFT SHOULDER sign means:", "Una señal SOFT SHOULDER significa:", [["The ground beside the road is soft; do not leave the pavement except in an emergency", "La orilla de la vía es blanda; no te salgas del pavimento salvo en una emergencia"], ["The shoulder is a good place to park", "La orilla de la vía es buen lugar para estacionar"], ["The road surface is new", "El pavimento es nuevo"], ["Bicycles must use the shoulder", "Las bicicletas deben ir por la orilla de la vía"]]),
      Q4("A LOW CLEARANCE sign means:", "Una señal LOW CLEARANCE significa:", [["Do not enter if your vehicle is taller than the height on the sign", "No entres si tu vehículo es más alto que la medida del letrero"], ["The road is narrow", "La vía es angosta"], ["There is a low place in the road ahead", "Hay un bajón en la vía adelante"], ["Low speed limit ahead", "Límite de velocidad bajo adelante"]])
    ]
  },
  {
    id: "s_flash", ref: "p. 51-52",
    t: { es: "Luces que parpadean y flechas", en: "Flashing lights and arrows" },
    rule: {
      es: "Luz roja que parpadea: trátala como una señal de PARE; haz un alto completo y sigue cuando sea seguro. Luz amarilla que parpadea: sigue con precaución; se usa en intersecciones peligrosas o para reforzar una advertencia, como un cruce escolar o una curva cerrada. Flecha roja: detente y no hagas el giro de la flecha hasta que aparezca la luz verde. Después de parar del todo, puedes girar a la derecha si no hay letrero NO TURN ON RED y la vía está libre, o a la izquierda desde una calle de un solo sentido hacia otra de un solo sentido; en ambos casos cede el paso a los peatones y al tráfico. Flecha amarilla que parpadea: puedes girar en la dirección de la flecha, pero el tráfico de frente tiene luz verde: cede el paso a ese tráfico y a los peatones. Flecha verde: puedes girar en la dirección de la flecha, cediendo el paso a los vehículos y peatones que estén en la intersección.",
      en: "Flashing red light: treat it like a stop sign; stop and proceed when it is safe. Flashing yellow light: proceed with caution; it is used at dangerous intersections or to alert you to a warning, such as a school crossing or a sharp curve. Red arrow: stop and do not make the movement shown by the arrow until the green light appears. After stopping, you may turn right if there is not a NO TURN ON RED sign and the way is clear, or turn left from a one-way street onto a one-way street; in both cases yield to pedestrians and traffic. Flashing yellow arrow: turns are allowed in the direction of the arrow, but oncoming traffic has a green light: yield to oncoming traffic and pedestrians. Green arrow: you may make a turn in the direction of the arrow, yielding to vehicles and pedestrians in the intersection."
    },
    why: { es: "Las luces que parpadean te dejan decidir cuándo avanzar, pero te indican cuánto cuidado tener: con rojo, siempre un alto completo; con amarillo, baja la velocidad y mira. En las flechas, el color y si parpadea o no te dicen si tu giro está protegido o si debes ceder el paso." },
    sit: { es: "Dos de la mañana, una intersección con el semáforo parpadeando en rojo. No hay nadie. Igual haces un alto completo, miras a los dos lados y sigues." },
    world: "",
    q: [
      Q4("How should you treat a flashing red light?", "¿Cómo debes tratar una luz roja que parpadea?", [["Like a stop sign: stop and proceed when it is safe", "Como una señal de PARE: alto completo y seguir cuando sea seguro"], ["Like a yield sign", "Como una señal de CEDA EL PASO"], ["Like a green light", "Como una luz verde"], ["Wait until it stops flashing", "Esperar a que deje de parpadear"]]),
      Q4("A flashing yellow light means:", "Una luz amarilla que parpadea significa:", [["Proceed with caution", "Sigue con precaución"], ["Stop completely", "Detente del todo"], ["The signal is about to turn red", "La luz va a cambiar a rojo"], ["You have the right-of-way over all other traffic", "Tienes el derecho de paso sobre todo el tráfico"]]),
      Q4("You want to turn left and the left-turn signal shows a flashing yellow arrow. You may turn, but you must:", "Quieres girar a la izquierda y la luz de giro muestra una flecha amarilla que parpadea. Puedes girar, pero debes:", [["Yield to oncoming traffic and pedestrians", "Ceder el paso al tráfico que viene de frente y a los peatones"], ["Turn quickly, because oncoming traffic must stop", "Girar rápido, porque el tráfico de frente debe parar"], ["Wait for the arrow to turn red first", "Esperar primero a que la flecha se ponga roja"], ["Turn only from the right lane", "Girar solo desde el carril derecho"]])
    ]
  },
  {
    id: "s_work", ref: "p. 29, 47 y 54",
    t: { es: "Anaranjado: zona de obras", en: "Work zones" },
    rule: {
      es: "Las señales de obras suelen ser anaranjadas, con forma de rombo o ambas cosas. Baja la velocidad y sigue las indicaciones de las señales, de los policías y de los banderilleros (flaggers): los trabajadores que paran, frenan o guían el tráfico con una bandera roja o una paleta. Conos, barriles y barreras te marcan por dónde pasar. La multa por exceso de velocidad se duplica en zonas escolares y en zonas de obras señalizadas cuando hay trabajadores presentes. Si un vehículo de mantenimiento o construcción de la vía está detenido en la orilla con luces de advertencia, sin señales ni conos que cierren el carril, aplica la ley Move Over: en una vía con dos o más carriles en tu sentido, deja libre el carril de al lado cuando sea seguro; si no puedes, o en una vía de dos carriles, baja a 20 mph menos que el límite (a 5 mph si el límite es de 20 mph o menos).",
      en: "Construction and maintenance signs are usually orange and/or diamond-shaped. Reduce your speed and follow the directions of signs, law enforcement officers and flaggers: people who work in construction zones to stop, slow or guide traffic, using red flags or signs. Cones, drums and barricades show you where to drive. Speeding fines are doubled in school zones and in posted work zones when workers are present. If a road maintenance or construction vehicle with warning lights is on the roadside without advance signs and channelizing devices, the Move Over law applies: on a road with two or more lanes in your direction, vacate the lane next to it when it is safe; if you cannot, or on a two-lane road, slow to 20 mph below the speed limit (5 mph if the limit is 20 mph or less)."
    },
    why: { es: "En una obra puede haber personas trabajando muy cerca de tu carro, carriles más angostos y cambios que antes no estaban. Por eso el límite puede bajar y la multa es mayor." },
    sit: { es: "Ves ROAD WORK AHEAD y, más adelante, un trabajador con una paleta que dice STOP. Aunque el semáforo de más adelante esté en verde, paras: debes obedecer al banderillero." },
    world: "",
    q: [
      Q4("In a work zone, flaggers are:", "En una zona de obras, los flaggers son:", [["People who stop, slow or guide traffic through the area", "Personas que paran, frenan o guían el tráfico"], ["Flags that mark the edge of the road", "Banderas que marcan el borde de la vía"], ["Police cars with lights on", "Patrullas con las luces encendidas"], ["Signs that show the speed limit", "Señales con el límite de velocidad"]]),
      Q4("Speeding fines are doubled in:", "Las multas por exceso de velocidad se duplican en:", [["School zones and posted work zones when workers are present", "Zonas escolares y zonas de obras señalizadas cuando hay trabajadores presentes"], ["All residential areas", "Todas las zonas residenciales"], ["Parking lots", "Estacionamientos"], ["Highways at night", "Autopistas de noche"]]),
      Q4("Construction and maintenance signs are usually:", "Las señales de obras y mantenimiento suelen ser:", [["Orange and diamond-shaped", "Anaranjadas y en forma de diamante (rombo)"], ["Blue and round", "Azules y redondas"], ["Green and rectangular", "Verdes y rectangulares"], ["White and square", "Blancas y cuadradas"]])
    ]
  },
  {
    id: "s_rail", ref: "p. 56-57",
    t: { es: "Cruce de tren", en: "Railroad crossings" },
    rule: {
      es: "Señal redonda amarilla con una X y dos R: adelante hay vías de tren; baja la velocidad y prepárate para parar. La X blanca (crossbuck) junto a las vías es una señal de CEDA EL PASO: debes cederle el paso al tren. Debes parar si las luces de advertencia parpadean, si la barrera está abajo, si un banderillero o un policía te avisa que viene un tren o si ves un tren cerca. Cuando debas parar, detente a no menos de 15 pies ni a más de 50 pies del riel más cercano, y no sigas hasta que las vías estén libres y puedas cruzar con seguridad. No te detengas sobre las vías ni cruces si no hay espacio para tu vehículo al otro lado. Es ilegal rodear o pasar por debajo de una barrera que está abajo o que está subiendo o bajando.",
      en: "A round yellow sign with an X and two R's is the advance warning: there is a railroad crossing ahead; slow down and be ready to stop. The white X (crossbuck) at the tracks is a yield sign: you must yield the right-of-way to trains. You must stop if the warning lights are flashing, the crossing gate is lowered, a flagger or officer is warning you of a train, or a train is clearly visible and close. When you must stop, stop within 50 feet but not less than 15 feet from the nearest rail, and do not proceed until the tracks are clear and you can cross safely. Do not stop on the tracks, and do not cross unless there is room for your vehicle on the other side. It is against the law to drive around or under a crossing gate that is down or is being opened or closed."
    },
    why: { es: "Los trenes suelen ir más rápido de lo que parece y no pueden frenar rápido: un tren de carga a 55 mph puede necesitar una milla o más para detenerse. Tampoco puede desviarse para esquivarte." },
    sit: { es: "Hay fila después de las vías. No cruzas hasta que haya espacio para tu carro completo al otro lado: si la fila se detiene, no quieres quedar parado sobre los rieles." },
    world: "",
    q: [
      Q4("A crossbuck sign at a railroad crossing means:", "Una señal crossbuck (X blanca) en un cruce de tren significa:", [["Yield the right-of-way to trains", "Cede el paso a los trenes"], ["Trains must stop for cars", "Los trenes deben parar por los carros"], ["The crossing has no train traffic at night", "Por el cruce no pasan trenes de noche"], ["Stop only if a gate is present", "Para solo si hay barrera"]]),
      Q4("When you must stop at a railroad crossing, where should you stop?", "Cuando debes parar en un cruce de tren, ¿dónde debes detenerte?", [["Within 50 feet but not less than 15 feet from the nearest rail", "A no menos de 15 pies ni a más de 50 pies del riel más cercano"], ["Within 5 feet of the nearest rail", "A menos de 5 pies del riel más cercano"], ["At least 100 feet from the nearest rail", "A por lo menos 100 pies del riel más cercano"], ["Anywhere, as long as you are not on the tracks", "En cualquier lugar, mientras no estés sobre las vías"]]),
      { en: "True or false: If the crossing gate is down but you do not see a train, you may drive around the gate.", es: "Verdadero o falso: si la barrera está abajo pero no ves ningún tren, puedes rodear la barrera.", o: TF, a: 1 }
    ]
  },
  {
    id: "s_school", ref: "p. 46 y 57",
    t: { es: "Zona escolar", en: "School zones" },
    rule: {
      es: "La señal de escuela tiene cinco lados (como una casita) y es de color amarillo verdoso brillante: hay una escuela cerca; atento a los niños a toda hora, no solo en horario de clases. En la zona escolar no pases del límite indicado durante las horas señaladas o cuando la luz parpadea. En un cruce escolar, baja la velocidad, detente si hace falta y obedece las señales de los guardias de cruce.",
      en: "The school sign has five sides and is fluorescent yellow-green: you are near a school; watch for children at all times, not just during school hours. In a school zone, do not exceed the school zone speed limit during the indicated times or when the light is flashing. At a school crossing, slow down, stop if necessary and obey signals from any crossing guards."
    },
    why: { es: "Los niños pueden cruzar sin calcular bien la velocidad de un carro o salir de repente detrás de un vehículo estacionado. A menor velocidad, necesitas menos distancia para detenerte." },
    sit: { es: "Tres de la tarde, luces amarillas parpadeando sobre el letrero SCHOOL SPEED LIMIT 20. Bajas a 20 mph aunque no veas niños. Más adelante, una guardia de cruce levanta su paleta de STOP: paras hasta que ella te indique que puedes seguir." },
    world: "",
    q: [
      Q4("When you see a school sign, you should watch for children:", "Cuando ves una señal de escuela, debes estar atento a los niños:", [["At all times, not just during school hours", "A toda hora, no solo en horario de clases"], ["Only in the morning", "Solo por la mañana"], ["Only when the light is flashing", "Solo cuando la luz parpadea"], ["Only on weekdays", "Solo entre semana"]]),
      Q4("The school zone speed limit applies:", "El límite de velocidad de la zona escolar aplica:", [["During the indicated times or when the light is flashing", "Durante las horas indicadas o cuando la luz parpadea"], ["Only when you see children", "Solo cuando ves niños"], ["At all hours, every day of the year", "A toda hora, todos los días del año"], ["Only to school buses", "Solo a los autobuses escolares"]]),
      Q4("At a school crossing, you must obey signals from:", "En un cruce escolar, debes obedecer las señales de:", [["Crossing guards", "Los guardias de cruce"], ["Other drivers", "Los otros conductores"], ["Parents waiting at the curb", "Los padres que esperan en la acera"], ["No one; only traffic lights count", "Nadie; solo cuentan los semáforos"]])
    ]
  }
];

Object.assign(LESSON, {
  s_noentry: { hook: { q: "Vas a entrar a una calle y ves esta señal: un círculo rojo con una barra blanca. ¿Qué significa?", o: ["No puedo entrar por ahí", "Tengo que parar y después seguir", "Calle cerrada solo para camiones"] }, tip: "Barra blanca en rojo: por ahí no entres. WRONG WAY: detente, oríllate y da la vuelta cuando sea seguro. ONE WAY: solo hacia donde apunta la flecha.", scene: S1("dne", RED, ""), sceneFull: SN([["dne", RED, "", "No entre"], ["wide", RED, "WRONG|WAY", "Sentido contrario"], ["wide", "#111111", "ONE WAY →", "Un solo sentido"]]) },
  s_no: { hook: { q: "Ves esta señal: una flecha en U dentro de un círculo rojo con una raya. ¿Qué te dice?", o: ["Aquí no se puede girar en U", "Aquí hay que girar en U", "Adelante hay una rotonda"] }, tip: "Raya roja encima = eso no se permite aquí. NO TURN ON RED: con luz roja no gires; espera la verde.", scene: S1("no", WHT, "@uturn"), sceneFull: SN([["no", WHT, "@uturn", "No girar en U"], ["no", WHT, "@right", "No girar a la derecha"], ["reg", WHT, "NO|TURN|ON|RED", "En rojo no se gira"]]) },
  s_lanes: { hook: { q: "Vas por el carril izquierdo y quieres seguir derecho. Ves un letrero blanco: LEFT LANE MUST TURN LEFT. ¿Qué haces?", o: ["Me cambio de carril con tiempo, porque ese carril obliga a girar", "Sigo derecho: es solo una sugerencia", "Paro en la intersección a esperar"] }, tip: "Letrero blanco con letras negras = orden, no consejo. KEEP RIGHT: a la derecha del separador. Si vas más lento, ve por el carril derecho, salvo para pasar.", scene: S1("reg", WHT, "LEFT LANE|MUST|TURN LEFT", 1.9), sceneFull: SN([["reg", WHT, "KEEP|RIGHT", "Derecha del separador"], ["reg", WHT, "SLOWER|TRAFFIC|KEEP|RIGHT", "Lentos: carril derecho"], ["reg", WHT, "DO|NOT|PASS", "No pasar"], ["reg", WHT, "LEFT LANE|MUST|TURN LEFT", "Carril izquierdo: gira"]]) },
  s_curves: { hook: { q: "Ves un rombo amarillo con una flecha curva y, debajo, una placa que dice 35 MPH. El límite de la carretera es 55. ¿A cuánto tomas la curva?", o: ["A 35 o menos: es la velocidad recomendada para esa curva", "A 55: ese es el límite", "A 45: un punto medio"] }, tip: "Curva: baja la velocidad antes de entrar y no pases a nadie. El número de la placa es la velocidad recomendada, no el límite legal; con lluvia o de noche, ve más despacio.", scene: SN([["dia", YEL, "@curve", ""], ["plate", YEL, "35|MPH", ""]]), sceneFull: SN([["dia", YEL, "@curve", "Curva"], ["dia", YEL, "@sharp", "Giro cerrado"], ["dia", YEL, "@winding", "Varias curvas"], ["plate", YEL, "35|MPH", "Velocidad recomendada"]]) },
  s_merge: { hook: { q: "Vas por el carril izquierdo. Una señal avisa que el carril derecho se acaba, y un carro a tu derecha pone la direccional. ¿Qué haces?", o: ["Le dejo espacio para que entre", "Acelero para que no se me meta", "Me quedo a su lado para que frene él"] }, tip: "Carril que se une o se acaba: deja que los otros entren con suavidad. TWO-WAY TRAFFIC AHEAD: vendrán vehículos de frente.", scene: S1("dia", YEL, "@laneends"), sceneFull: SN([["dia", YEL, "@merge", "Otro carril se une"], ["dia", YEL, "@laneends", "Se acaba un carril"], ["dia", YEL, "@2way", "Dos sentidos adelante"]]) },
  s_cross: { hook: { q: "Carretera rural al atardecer. Ves un rombo amarillo con un venado. ¿Qué haces?", o: ["Bajo un poco la velocidad y miro las orillas de la vía", "Nada: es solo información turística", "Mantengo la velocidad y miro solo mi carril"] }, tip: "La ilustración del rombo te dice qué puede cruzar: baja la velocidad y búscalo con la mirada.", scene: S1("dia", YEL, "🦌"), sceneFull: SN([["dia", YEL, "🚶", "Peatones"], ["dia", YEL, "🚲", "Ciclistas"], ["dia", YEL, "🦌", "Animales"], ["dia", YEL, "🚚", "Camiones"], ["dia", YEL, "@cross", "Otra vía cruza"]]) },
  s_cond: { hook: { q: "Empieza a llover y ves este rombo antes de una curva: un carro que deja huellas en zigzag. ¿Qué haces?", o: ["Suelto el acelerador con suavidad y tomo la curva despacio", "Freno de golpe para bajar rápido la velocidad", "Mantengo la velocidad para no perder el impulso"] }, tip: "Mojado: maneja despacio, sin acelerar ni frenar de golpe. Orilla blanda: no te salgas del pavimento salvo en una emergencia. Altura: si tu vehículo es más alto, no entres.", scene: S1("dia", YEL, "SLIPPERY|WHEN|WET"), sceneFull: SN([["dia", YEL, "SLIPPERY|WHEN|WET", "Resbala si está mojado"], ["dia", YEL, "SOFT|SHOULDER", "Orilla blanda"], ["dia", YEL, "LOW|CLEARANCE|12 FT", "Altura máxima"], ["dia", YEL, "PAVEMENT|ENDS", "Se acaba el pavimento"], ["dia", YEL, "DIP", "Bajón en la vía"]]) },
  s_flash: { hook: { q: "Dos de la mañana. Llegas a una intersección donde el semáforo parpadea en rojo y no hay nadie. ¿Qué haces?", o: ["Hago un alto completo, miro y sigo", "Sigo con cuidado sin parar", "Espero a que deje de parpadear"] }, tip: "Rojo que parpadea = PARE. Amarillo que parpadea = sigue con precaución. Flecha amarilla que parpadea = puedes girar, pero cede el paso. Flecha roja = espera la verde, salvo los giros permitidos después de parar.", scene: { t: "plain", items: [["biglight", "r", true]] }, sceneFull: { t: "plain", items: [["biglight", "r", true], ["cap", 150, 290, "rojo que parpadea = señal de PARE"]] } },
  s_work: { hook: { q: "En una zona de obras, un trabajador te muestra una paleta que dice STOP, pero el semáforo de más adelante está en verde. ¿A quién le haces caso?", o: ["Al trabajador: paro", "Al semáforo: sigo", "A ninguno: paso despacio"] }, tip: "Anaranjado: obras. Baja la velocidad y obedece al banderillero. Con trabajadores presentes, la multa por exceso de velocidad es el doble.", scene: S1("dia", ORA, "ROAD|WORK|AHEAD"), sceneFull: SN([["dia", ORA, "ROAD|WORK|AHEAD", "Obras adelante"], ["dia", ORA, "FLAGGER|AHEAD", "Banderillero adelante"], ["reg", WHT, "SPEEDING|FINES|DOUBLED", "Multa doble"]]) },
  s_rail: { hook: { q: "Llegas a un cruce de tren. La barrera está abajo y las luces parpadean, pero no ves ningún tren. ¿Qué haces?", o: ["Espero a que suba la barrera", "Rodeo la barrera con cuidado", "Toco la bocina y cruzo rápido"] }, tip: "Cede el paso al tren y no rodees la barrera. Si debes parar, hazlo entre 15 y 50 pies del riel más cercano, y cruza solo si hay espacio al otro lado.", scene: S1("rr", YEL, ""), sceneFull: SN([["rr", YEL, "", "Aviso: vías adelante"], ["xbuck", WHT, "", "Cede el paso al tren"]]) },
  s_school: { hook: { q: "Tres de la tarde. Ves SCHOOL SPEED LIMIT 20 con las luces amarillas parpadeando, pero no ves ningún niño. ¿A qué velocidad vas?", o: ["A 20 o menos, aunque no vea niños", "A 30, que es el límite del barrio", "A la que iba: no hay niños"] }, tip: "Escuela: atento a los niños a toda hora. El límite escolar aplica en las horas del letrero o cuando la luz parpadea. Obedece al guardia de cruce.", scene: S1("pent", SCH, "🚶"), sceneFull: SN([["pent", SCH, "🚶", "Escuela cerca"], ["reg", WHT, "SCHOOL|SPEED|LIMIT 20|WHEN|FLASHING", "20 cuando parpadea"]]) }
});

GLOSSARY.push(
  { m: "ms", en: "do not enter", es: "no entre", d: "Señal de círculo rojo con barra blanca: prohibido entrar por ahí.", x: "A DO NOT ENTER sign is posted on one-way streets." },
  { m: "ms", en: "wrong way", es: "sentido contrario", d: "Vas en la dirección equivocada. Detente, oríllate y da la vuelta cuando sea seguro.", x: "WRONG WAY: pull over and turn around when it is safe." },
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
  { m: "ms", en: "advisory speed", es: "velocidad recomendada", d: "Número en una placa amarilla debajo de una señal de advertencia: la velocidad más alta recomendada para tomar con seguridad una curva o una rampa en buenas condiciones. No es el límite de velocidad legal; con mal tiempo, ve más despacio.", x: "The advisory speed for this curve is 35 mph." },
  { m: "ms", en: "merge", es: "incorporarse / unirse", d: "Entrar a un carril donde ya van otros vehículos.", x: "Traffic in the right lane must merge left." },
  { m: "ms", en: "merging traffic", es: "tráfico que se incorpora", d: "Vehículos de otro carril que se unen al tuyo.", x: "Watch for merging traffic." },
  { m: "ms", en: "lane ends", es: "se acaba el carril", d: "El carril desaparece más adelante.", x: "Right lane ends: merge left." },
  { m: "ms", en: "two-way traffic", es: "tráfico en dos sentidos", d: "Vehículos que van y vienen por la misma vía.", x: "Two-way traffic ahead." },
  { m: "ms", en: "crossing", es: "cruce / paso", d: "Lugar por donde algo o alguien atraviesa la vía.", x: "Pedestrian crossing ahead." },
  { m: "ms", en: "twilight", es: "crepúsculo (amanecer y atardecer)", d: "Los momentos de poca luz al empezar y al terminar el día.", x: "Watch for animals during twilight." },
  { m: "ms", en: "slippery", es: "resbaloso", d: "Que hace patinar las llantas.", x: "The road is slippery when wet." },
  { m: "ms", en: "wet", es: "mojado", d: "Con agua encima.", x: "Drive slowly on wet roads." },
  { m: "ms", en: "soft shoulder", es: "orilla blanda", d: "El borde de la vía es de tierra blanda y el vehículo se puede hundir o desviar.", x: "Soft shoulder: stay on the pavement." },
  { m: "ms", en: "pavement", es: "pavimento", d: "La superficie dura de la vía (asfalto o concreto).", x: "Do not leave the pavement." },
  { m: "ms", en: "low clearance", es: "altura limitada", d: "Puente o techo bajo; los vehículos más altos que la medida del letrero no caben.", x: "Low clearance: 12 feet." },
  { m: "ms", en: "dip", es: "bajón / hondonada", d: "Parte baja de la vía, donde se puede acumular agua.", x: "Slow down for the dip." },
  { m: "ms", en: "flashing", es: "que parpadea / intermitente", d: "Luz que se enciende y se apaga. Lo contrario de «steady» (fija).", x: "A flashing red light means stop." },
  { m: "ms", en: "proceed with caution", es: "sigue con precaución", d: "Avanza despacio y atento.", x: "At a flashing yellow light, proceed with caution." },
  { m: "ms", en: "green arrow", es: "flecha verde", d: "Puedes girar en la dirección de la flecha, cediendo el paso a los vehículos y peatones que ya estén en la intersección.", x: "Turn left on the green arrow." },
  { m: "ms", en: "red arrow", es: "flecha roja", d: "No hagas el giro de la flecha hasta que aparezca la verde. Después de parar puede permitirse girar a la derecha (si no hay letrero NO TURN ON RED) o a la izquierda entre calles de un solo sentido, cediendo el paso.", x: "Do not turn on a red arrow until the green light appears." },
  { m: "ms", en: "flashing yellow arrow", es: "flecha amarilla que parpadea", d: "Puedes girar en la dirección de la flecha, pero el tráfico de frente tiene luz verde: cédele el paso a ese tráfico y a los peatones.", x: "On a flashing yellow arrow, yield to oncoming traffic." },
  { m: "ms", en: "work zone", es: "zona de obras", d: "Tramo donde hay trabajos en la vía.", x: "Slow down in a work zone." },
  { m: "ms", en: "flagger", es: "banderillero", d: "Trabajador que para, frena o guía el tráfico en una obra con una bandera roja o una paleta.", x: "Obey the flagger." },
  { m: "ms", en: "fines", es: "multas", d: "Dinero que se paga por una infracción.", x: "Speeding fines are doubled in work zones when workers are present." },
  { m: "ms", en: "doubled", es: "duplicado / el doble", d: "Dos veces el valor normal.", x: "Fines are doubled." },
  { m: "ms", en: "railroad crossing", es: "cruce de tren", d: "Lugar donde las vías del tren atraviesan la calle.", x: "Slow down at a railroad crossing." },
  { m: "ms", en: "crossbuck", es: "X del cruce de tren", d: "Señal blanca en forma de X junto a las vías. Es un «ceda el paso» al tren.", x: "A crossbuck sign means yield to trains." },
  { m: "ms", en: "tracks", es: "vías / rieles", d: "Los rieles por donde va el tren.", x: "Never stop on the tracks." },
  { m: "ms", en: "nearest rail", es: "riel más cercano", d: "El riel de la vía del tren que está más cerca de tu vehículo. Desde ahí se miden las distancias en un cruce de tren.", x: "Stop within 50 feet but not less than 15 feet from the nearest rail." },
  { m: "ms", en: "crossing gate", es: "barrera del cruce", d: "Brazo que baja para cerrar el paso cuando viene el tren.", x: "Do not drive around a crossing gate." },
  { m: "ms", en: "train", es: "tren", d: "Vehículo que va sobre rieles. No puede frenar rápido ni desviarse para esquivarte.", x: "Yield to trains." },
  { m: "ms", en: "crossing guard", es: "guardia de cruce escolar", d: "Persona que ayuda a los niños a cruzar la calle y dirige el tráfico en el cruce escolar.", x: "Obey the crossing guard." },
  { m: "ms", en: "school hours", es: "horario de clases", d: "Las horas en que la escuela está funcionando.", x: "Watch for children, not just during school hours." }
);

CONCEPTS.splice(STAGE0.length, 0, ...STAGE_S);
MODULES.splice(1, 0, { id: "ms", t: { es: "Señales y luces", en: "Signs and signals" }, intro: "Cada señal con su ilustración. Aprende a reconocerlas por su color y su forma, incluso antes de poder leerlas.", ids: STAGE_S.map(c => c.id), stamp: { icon: "🚦", name: "Lee las señales", msg: "Completaste la etapa de Señales y luces. Repasaste cómo reconocer las señales por su color y su forma, y qué indican las luces y flechas del semáforo." } });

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
  s_curves: [[["curve", ""], ["advisory", ""]], [["curve", "Curva"], ["turn", "Giro cerrado"], ["winding", "Varias curvas"], ["advisory", "Velocidad recomendada"]]],
  s_merge: ["laneends", [["merge", "Otro carril se une"], ["laneends", "Se acaba un carril"], ["twoway", "Dos sentidos adelante"]]],
  s_cross: ["deer", [["ped", "Peatones"], ["bike", "Ciclistas"], ["deer", "Animales"], ["truck", "Camiones"], ["crossroad", "Otra vía cruza"]]],
  s_cond: ["slippery", [["slippery", "Resbala si está mojado"], ["softshoulder", "Orilla blanda"], ["lowclearance", "Altura máxima"], ["pavementends", "Se acaba el pavimento"], ["dip", "Bajón en la vía"]]],
  s_work: ["roadwork", [["roadwork", "Obras adelante"], ["flagger", "Banderillero adelante"], ["finesdouble", "Multa doble"]]],
  s_rail: ["rradvance", [["rradvance", "Aviso: vías adelante"], ["crossbuck", "Cede el paso al tren"]]],
  s_school: ["school", [["school", "Escuela cerca"], ["schoolspeed", "20 cuando parpadea"]]],
  z_stop: [[["stop", ""], ["yield", ""]], [["stop", "PARE: alto completo"], ["yield", "CEDA: cede el paso"]]]
};
for (const [id, [one, many]] of Object.entries(OFFICIAL)) { LESSON[id].scene = typeof one === "string" ? IM(one) : IMN(one); LESSON[id].sceneFull = IMN(many); }
