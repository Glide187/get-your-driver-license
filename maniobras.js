// Etapa de manejo seguro — las maniobras: girar, pasar, autopista, estacionar.
// Datos comprobados el 2026-12-01 contra el Official Florida Driver License Handbook, rev. 08/2023 (p. 59 a 70).
// Textos, ejemplos e ilustraciones propios. Se carga después de senales.js y queda después de derecho de paso.

const STAGE_D = [
  {
    id: "d_ready", ref: "p. 59",
    t: { es: "Antes de arrancar", en: "Before you start your engine" },
    rule: {
      es: "Antes de encender el carro: palanca en Park o neutro, acomoda el asiento para alcanzar todos los controles, ajusta los espejos de modo que los puedas usar sin inclinarte, quita lo que te tape la vista, pon seguro a las puertas, ponte el cinturón y revisa que todos los pasajeros se lo pongan.",
      en: "Before you start your engine: be sure the vehicle is in park or neutral, adjust the seat so you can reach all controls, adjust all rear-view mirrors so that you can use them without having to lean forward or backward, move anything that blocks your view, lock all car doors, fasten your safety belt and make sure all passengers do the same."
    },
    why: { es: "Todo lo que no acomodes quieto lo vas a acomodar manejando, con una mano y sin mirar la calle. Treinta segundos antes de arrancar te quitan la distracción más común de los primeros minutos." },
    sit: { es: "Te prestan un carro. El asiento está muy atrás y el espejo apunta al techo. No arrancas «y en el camino lo arreglo»: acomodas asiento y espejos, te pones el cinturón, y entonces enciendes." },
    world: "En el examen práctico esto cuenta desde antes de mover el carro: el examinador mira si te pones el cinturón y revisas los espejos.",
    q: [
      Q4("You should adjust your rear-view mirrors so that:", "Debes ajustar los espejos de modo que:", [["You can use them without leaning forward or backward", "Puedas usarlos sin inclinarte hacia adelante ni hacia atrás"], ["You can see your own face", "Puedas verte la cara"], ["They point at the back seat", "Apunten al asiento de atrás"], ["They are folded in", "Queden cerrados"]]),
      Q4("Before you start your engine, be sure the vehicle is in:", "Antes de encender el motor, asegúrate de que el vehículo esté en:", [["Park or neutral", "Park o neutro"], ["Drive", "Drive"], ["Reverse", "Reversa"], ["Any gear", "Cualquier cambio"]]),
      Q4("Before driving, fasten your safety belt and:", "Antes de manejar, ponte el cinturón y:", [["Make sure all passengers do the same", "Revisa que todos los pasajeros se lo pongan"], ["Unlock all the doors", "Quita el seguro de todas las puertas"], ["Turn on the hazard lights", "Enciende las luces de emergencia"], ["Lower all the windows", "Baja todas las ventanas"]])
    ]
  },
  {
    id: "d_back", ref: "p. 59",
    t: { es: "Dar reversa", en: "Backing up" },
    rule: {
      es: "Antes de subirte, mira detrás del carro: los niños y los objetos pequeños no se ven desde el asiento. Para retroceder, apoya el brazo derecho en el respaldo del pasajero y voltea a mirar directo por el vidrio de atrás. No dependas de los espejos ni confíes del todo en la cámara. Retrocede despacio: en reversa el carro es más difícil de dirigir.",
      en: "Check behind your vehicle before you get in: children and small objects cannot be seen from the driver's seat. To back up, place your right arm on the back of the passenger seat and turn around so that you can look directly through the rear window. Do not depend on your mirrors and do not completely rely on cameras. Back up slowly; your vehicle is harder to steer while you are backing."
    },
    why: { es: "Justo detrás del carro hay una zona que no muestra ningún espejo, y un niño de dos años cabe entero ahí. La cámara ayuda, pero no siempre detecta a un niño o a un animal." },
    sit: { es: "Vas a salir en reversa del garaje. Antes de subirte le das la vuelta al carro: hay un triciclo detrás. Lo quitas, te subes, volteas a mirar por el vidrio de atrás y sales a paso de persona." },
    world: "",
    q: [
      Q4("When backing up, you should:", "Al dar reversa, debes:", [["Turn around and look directly through the rear window", "Voltear y mirar directo por el vidrio de atrás"], ["Use only your side mirrors", "Usar solo los espejos laterales"], ["Look only at the backup camera", "Mirar solo la cámara de reversa"], ["Back up quickly to clear the area", "Retroceder rápido para despejar"]]),
      { en: "True or false: You can rely completely on a backup camera to see everything behind your vehicle.", es: "Verdadero o falso: puedes confiar del todo en la cámara de reversa para ver todo lo que hay detrás.", o: TF, a: 1 },
      Q4("Before you get in your vehicle to back up, you should:", "Antes de subirte al vehículo para dar reversa, debes:", [["Check behind your vehicle", "Mirar detrás del vehículo"], ["Honk the horn twice", "Tocar la bocina dos veces"], ["Turn on the high beams", "Poner las luces altas"], ["Open all the doors", "Abrir todas las puertas"]])
    ]
  },
  {
    id: "d_turn", ref: "p. 69-70",
    t: { es: "Girar bien", en: "Making turns" },
    rule: {
      es: "Para girar: baja la velocidad, ponte con tiempo en el carril correcto, pon la direccional al menos 100 pies antes, cede el paso a peatones y ciclistas, y termina el giro en el carril correcto: a la derecha se entra al carril derecho. Nunca gires a última hora: si no estás en el carril que es, sigue hasta la próxima intersección y gira allá desde el carril correcto. Es ilegal usar la direccional para decirle al de atrás que puede pasar.",
      en: "To turn: slow down to a safe turning speed, move into the correct lane as you near the intersection, give a turn signal at least 100 feet before, yield to pedestrians and bicyclists, and finish your turn in the proper lane: turn right into the right lane of the roadway entered. Never make last-minute turns: if you are not in the proper lane, drive to the next intersection and make the turn from the proper lane. It is against the law to use your turn signals to tell drivers behind you that they can pass."
    },
    why: { es: "Los choques al girar casi siempre son por abrirse demasiado o por cruzarse de carril a última hora. Si cada quien termina en «su» carril, dos carros pueden girar a la vez sin tocarse." },
    sit: { es: "Querías girar a la izquierda, pero vas por el carril derecho y ya estás en la intersección. No te atraviesas: sigues derecho, y en la próxima intersección giras desde el carril correcto. Pierdes un minuto, no el carro." },
    world: "",
    q: [
      Q4("When you turn right, you should finish your turn in:", "Al girar a la derecha, debes terminar el giro en:", [["The right lane of the road you are entering", "El carril derecho de la vía a la que entras"], ["The left lane of the road you are entering", "El carril izquierdo de la vía a la que entras"], ["Any lane", "Cualquier carril"], ["The center of the road", "El centro de la vía"]]),
      Q4("You reach an intersection where you want to turn, but you are not in the proper lane. You should:", "Llegas a una intersección donde quieres girar, pero no estás en el carril correcto. Debes:", [["Drive to the next intersection and turn from the proper lane", "Seguir hasta la próxima intersección y girar desde el carril correcto"], ["Turn anyway from the lane you are in", "Girar de todos modos desde donde estás"], ["Stop and back up", "Parar y dar reversa"], ["Cut across the other lanes quickly", "Atravesar rápido los otros carriles"]]),
      { en: "True or false: It is legal to use your turn signals to tell drivers behind you that they can pass.", es: "Verdadero o falso: es legal usar la direccional para decirles a los de atrás que pueden pasar.", o: TF, a: 1 }
    ]
  },
  {
    id: "d_lanes", ref: "p. 68-69",
    t: { es: "Por cuál carril ir", en: "Traffic lanes" },
    rule: {
      es: "En una vía de dos carriles debes ir por el derecho; solo lo dejas para pasar, donde esté permitido. En vías de cuatro carriles o más y doble sentido, se va por los de la derecha y se pasa por la izquierda. El carril central de una vía de tres o cinco carriles es solo para girar a la izquierda. Si ves reflectores rojos de frente en las líneas, vas en sentido contrario: da la vuelta de inmediato.",
      en: "On a two-lane highway you must always drive in the right lane unless you are overtaking and passing where permitted. If the road has four or more lanes with two-way traffic, drive in the right lanes except when overtaking and passing. The center lane of a three-lane or five-lane highway is used only for turning left. Red reflectors facing you on the lane lines mean you are facing traffic the wrong way: turn around immediately."
    },
    why: { es: "El carril izquierdo es para pasar; el del centro, para esperar a girar sin frenar a los de atrás. Si cada carril se usa para lo que es, nadie tiene que adivinar qué va a hacer el de adelante." },
    sit: { es: "Avenida de cinco carriles. Quieres entrar a una tienda al otro lado. Te pasas al carril del centro, esperas ahí a que no venga nadie y giras. No usas ese carril para pasar a nadie." },
    world: "",
    q: [
      Q4("On a two-lane highway, you must drive in the right lane unless:", "En una vía de dos carriles, debes ir por el carril derecho a menos que:", [["You are overtaking and passing where permitted", "Estés pasando a otro donde esté permitido"], ["You are in a hurry", "Vayas con prisa"], ["The left lane is empty", "El carril izquierdo esté vacío"], ["You are driving a truck", "Vayas en un camión"]]),
      Q4("The center lane of a three-lane or five-lane highway is used only for:", "El carril central de una vía de tres o cinco carriles se usa solo para:", [["Turning left", "Girar a la izquierda"], ["Passing", "Pasar a otros"], ["Parking", "Estacionar"], ["Driving faster", "Ir más rápido"]]),
      Q4("You see red reflectors facing you on the lane lines. This means:", "Ves reflectores rojos de frente en las líneas del carril. Eso significa:", [["You are facing traffic the wrong way", "Vas en sentido contrario"], ["A red light is ahead", "Hay un semáforo en rojo adelante"], ["The lane is for buses", "El carril es para autobuses"], ["You are in a school zone", "Estás en una zona escolar"]])
    ]
  },
  {
    id: "d_pass", ref: "p. 67",
    t: { es: "Cómo pasar a otro carro", en: "Passing" },
    rule: {
      es: "Para pasar: pon la direccional, quédate a distancia segura del carro que vas a pasar (entre más cerca, menos ves), revisa el punto ciego y asegúrate de tener tiempo y espacio. No vuelvas a tu carril hasta ver por el espejo retrovisor las llantas del carro que pasaste. Debes estar de vuelta en tu lado antes de quedar a menos de 200 pies de un carro que venga de frente. Es ilegal pasarse del límite de velocidad para pasar.",
      en: "To pass: activate your signal, stay a safe distance behind the vehicle you want to pass (the closer you get, the less you can see ahead), check blind spots and make sure you have plenty of time and room. Do not return to the right side of the road until you can see the tires of the vehicle you passed in your rear-view mirror. You must return to the right side of the road before coming within 200 feet of any approaching vehicle. It is illegal to exceed the speed limit while passing."
    },
    why: { es: "Mientras pasas, vas por el carril de los que vienen de frente. Las reglas son para que ese rato sea lo más corto posible y para que no te cierres encima del carro que acabas de pasar." },
    sit: { es: "Pasas a un carro lento en una carretera de dos sentidos. Ya lo dejaste atrás, pero esperas a ver sus dos llantas delanteras en el espejo retrovisor. Entonces pones la direccional y vuelves a tu carril." },
    world: "",
    q: [
      Q4("After passing a vehicle, do not return to the right side of the road until:", "Después de pasar a un vehículo, no vuelvas al lado derecho hasta que:", [["You can see the tires of the vehicle you passed in your rear-view mirror", "Veas por el espejo las llantas del vehículo que pasaste"], ["The other driver honks", "El otro conductor toque la bocina"], ["You have passed two more vehicles", "Hayas pasado dos vehículos más"], ["You count to three", "Cuentes hasta tres"]]),
      Q4("When passing, you must return to the right side of the road before coming within how many feet of an approaching vehicle?", "Al pasar, ¿antes de quedar a cuántos pies de un vehículo que viene de frente debes volver al lado derecho?", [["200 feet", "200 pies"], ["50 feet", "50 pies"], ["100 feet", "100 pies"], ["500 feet", "500 pies"]]),
      { en: "True or false: You may exceed the speed limit while you are passing another vehicle.", es: "Verdadero o falso: puedes pasarte del límite de velocidad mientras pasas a otro vehículo.", o: TF, a: 1 }
    ]
  },
  {
    id: "d_nopass", ref: "p. 67",
    t: { es: "Dónde no se pasa", en: "When you must not pass" },
    rule: {
      es: "No se pasa: donde la línea de tu lado es continua; en lomas o curvas donde no se alcance a ver por lo menos 500 pies adelante; a menos de 100 pies de una intersección, un puente, un túnel o un cruce de tren; ni a un carro que paró en un cruce peatonal para dejar pasar a alguien. Por la derecha solo se puede pasar si hay dos o más carriles en tu mismo sentido, o si el carro de adelante está girando a la izquierda. Si te pasan, no aceleres.",
      en: "You must not pass: where there is a solid line on your side; on hills or curves where you cannot see at least 500 feet ahead; within 100 feet of an intersection, bridge, tunnel or railroad crossing; or at crosswalks where a vehicle has stopped to allow a pedestrian to cross. Passing on the right is only legal when there are two or more traffic lanes moving in the same direction or the vehicle you are passing is making a left turn. Do not increase your speed when you are being passed."
    },
    why: { es: "Todos son sitios donde no se ve lo que viene o donde alguien puede aparecer de un lado. Y el carro que paró frente a un cruce peatonal te está tapando justo a la persona que cruza." },
    sit: { es: "El carro de adelante para de repente frente a un cruce peatonal. No lo esquivas por el otro carril: paras detrás. Un segundo después sale una señora con un cochecito de bebé de delante de ese carro." },
    world: "",
    q: [
      Q4("You must not pass on hills or curves where you cannot see at least how far ahead?", "Para pasar en una loma o una curva, ¿qué distancia adelante debes alcanzar a ver, como mínimo?", [["500 feet", "500 pies"], ["100 feet", "100 pies"], ["200 feet", "200 pies"], ["50 feet", "50 pies"]]),
      Q4("You must not pass within how many feet of an intersection, bridge, tunnel or railroad crossing?", "¿A menos de cuántos pies de una intersección, un puente, un túnel o un cruce de tren no debes pasar?", [["100 feet", "100 pies"], ["15 feet", "15 pies"], ["30 feet", "30 pies"], ["500 feet", "500 pies"]]),
      Q4("Passing on the right is legal only when:", "Pasar por la derecha es legal solo cuando:", [["There are two or more lanes moving in the same direction, or the vehicle ahead is making a left turn", "Hay dos o más carriles en el mismo sentido, o el vehículo de adelante gira a la izquierda"], ["The vehicle ahead is going slowly", "El vehículo de adelante va despacio"], ["You use the shoulder", "Usas la orilla de la vía"], ["There is no police nearby", "No hay policía cerca"]])
    ]
  },
  {
    id: "d_enter", ref: "p. 63",
    t: { es: "Entrar a la autopista", en: "Entering a limited access highway" },
    rule: {
      es: "La entrada tiene tres partes: la rampa, el carril de aceleración y la zona para unirse. En la rampa, busca un espacio y pon la direccional. En el carril de aceleración, sube la velocidad hasta igualar la del tráfico. Únete cuando puedas hacerlo con seguridad: debes ceder el paso a los que ya van por la autopista. No te detengas en el carril de aceleración, salvo que el tráfico esté tan pesado que no haya espacio.",
      en: "Every entrance has three parts: an entrance ramp, an acceleration lane and a merging area. On the entrance ramp, begin checking for an opening in traffic and signal. In the acceleration lane, increase your speed to match traffic. Merge into traffic when you can do so safely: you must yield the right-of-way to traffic on the highway. Do not stop in the acceleration lane unless traffic is too heavy and there is no space for you to enter safely."
    },
    why: { es: "Los de la autopista van a 70. Si entras a 40, ellos tienen que frenar de golpe; si paras en el carril de aceleración, después tienes que salir desde cero. El carril existe para que llegues a su misma velocidad y entres como una ficha más." },
    sit: { es: "En la rampa miras por el espejo y ves un hueco detrás de un camión. Direccional, aceleras a fondo en el carril de aceleración, vuelves a mirar por encima del hombro y entras detrás del camión, ya a 65." },
    world: "A quien no ha manejado en autopista le da miedo acelerar en la rampa y entra despacio. Es al revés: lo peligroso es entrar lento.",
    q: [
      Q4("When entering a limited access highway, you must yield the right-of-way to:", "Al entrar a una autopista, debes ceder el paso a:", [["Traffic already on the highway", "Los vehículos que ya van por la autopista"], ["No one; entering traffic goes first", "Nadie; el que entra pasa primero"], ["Vehicles behind you on the ramp", "Los vehículos que vienen detrás en la rampa"], ["Only trucks", "Solo los camiones"]]),
      Q4("The acceleration lane is used to:", "El carril de aceleración se usa para:", [["Increase your speed so you can merge safely", "Subir la velocidad para unirse con seguridad"], ["Stop and wait for traffic to clear", "Parar y esperar a que no venga nadie"], ["Park in an emergency", "Estacionar en una emergencia"], ["Pass slower vehicles", "Pasar a los más lentos"]]),
      Q4("You should not stop in the acceleration lane unless:", "No debes detenerte en el carril de aceleración a menos que:", [["Traffic is too heavy and there is no space to enter safely", "El tráfico esté muy pesado y no haya espacio para entrar"], ["You want to check your phone", "Quieras revisar el teléfono"], ["You are not sure where to go", "No sepas por dónde ir"], ["The car behind you is too close", "El carro de atrás venga muy cerca"]])
    ]
  },
  {
    id: "d_exit", ref: "p. 64-65",
    t: { es: "Ir por la autopista y salir", en: "Leaving a limited access highway" },
    rule: {
      es: "Ve por el carril derecho y pasa por el izquierdo. Para salir: ponte con tiempo en el carril de salida (casi siempre el derecho), pon la direccional y frena ya dentro del carril de desaceleración, no antes. Si te pasaste de tu salida, sigue hasta la próxima: no hagas un giro de última hora. No retrocedas en una rampa de entrada ni de salida; la única excepción: si ves un letrero WRONG WAY o DO NOT ENTER, o reflectores rojos en las líneas, debes retroceder o dar la vuelta. No te detengas en el pavimento, en la orilla de la vía ni en la rampa, salvo en una emergencia.",
      en: "Drive in the right lane and pass on the left. To leave: get into the exit lane (most exits are from the right lane), activate your turn signal, and slow down in the deceleration lane. Do not make last-minute turns into an exit: if you pass your exit, you must go to the next one. Never back up on an entrance or exit ramp; the only exception is if you see a WRONG WAY or DO NOT ENTER sign or red reflectors on the lane lines: then you must back up or turn around. Never stop on the pavement, shoulder or connecting ramp except in an emergency."
    },
    why: { es: "Todo en la autopista está pensado para que nadie tenga que frenar. Frenar en el carril normal, retroceder o parar en la orilla es poner un obstáculo quieto delante de carros a 70 millas por hora." },
    sit: { es: "Ibas distraído y ves tu salida cuando ya la estás pasando. No frenas ni te atraviesas: sigues, tomas la siguiente salida y regresas. En Florida las salidas van numeradas con la milla, así que sabes cuánto te falta." },
    world: "",
    q: [
      Q4("If you miss your exit on a limited access highway, you should:", "Si te pasas de tu salida en una autopista, debes:", [["Go to the next exit", "Seguir hasta la próxima salida"], ["Back up on the shoulder", "Retroceder por la orilla de la vía"], ["Stop and wait for a gap", "Parar y esperar un espacio"], ["Make a U-turn across the median", "Girar en U por el separador"]]),
      Q4("When leaving a limited access highway, where should you slow down?", "Al salir de una autopista, ¿dónde debes bajar la velocidad?", [["In the deceleration lane", "En el carril de desaceleración"], ["In the left lane, well before the exit", "En el carril izquierdo, mucho antes de la salida"], ["On the shoulder", "En la orilla de la vía"], ["You should not slow down", "No debes bajar la velocidad"]]),
      { en: "True or false: You may stop on the shoulder of a limited access highway to rest or make a phone call.", es: "Verdadero o falso: puedes parar en la orilla de una autopista para descansar o hacer una llamada.", o: TF, a: 1 }
    ]
  },
  {
    id: "d_park", ref: "p. 65",
    t: { es: "Estacionar en la calle", en: "Parking" },
    rule: {
      es: "Estaciona al lado derecho de la calle (salvo en calles de un solo sentido), en la dirección del tráfico, paralelo al bordillo y con las llantas del lado derecho a no más de 12 pulgadas de él (unos 30 cm). Pon el freno de mano y la palanca en Park, apaga el motor y cierra con seguro. La ley de Florida exige sacar las llaves. Antes de abrir la puerta, mira que no venga un ciclista o un carro.",
      en: "Park on the right side of the road (unless it is a one-way street), in the direction of traffic, parallel to the curb, with your right-hand wheels within 12 inches of the curb. Set the parking brake and shift to Park, turn off the engine and lock the vehicle. Florida law requires that you take the keys out of your vehicle before leaving it. Always check traffic before getting out so you do not open your door into a bicyclist or another vehicle."
    },
    why: { es: "Un carro lejos del bordillo les quita medio carril a los demás. Y abrir la puerta sin mirar es una de las formas más comunes de tumbar a un ciclista." },
    sit: { es: "Estacionas frente a la panadería. Quedas a un palmo del bordillo, freno de mano, Park, apagas. Antes de abrir miras por el espejo de tu lado: viene una bicicleta. Esperas a que pase y entonces abres." },
    world: "Aquí estacionar en sentido contrario (mirando hacia los carros que vienen) es infracción, aunque el espacio esté libre al otro lado.",
    q: [
      Q4("When parallel parking, your wheels must be within how many inches of the curb?", "Al estacionar en paralelo, ¿a cuántas pulgadas del bordillo, como máximo, deben quedar las llantas?", [["12 inches", "12 pulgadas"], ["24 inches", "24 pulgadas"], ["36 inches", "36 pulgadas"], ["6 feet", "6 pies"]]),
      Q4("Florida law requires that before leaving your vehicle, you:", "La ley de Florida exige que, antes de dejar tu vehículo:", [["Take the keys out of the vehicle", "Saques las llaves del vehículo"], ["Leave the windows open", "Dejes las ventanas abiertas"], ["Leave the engine running", "Dejes el motor encendido"], ["Turn on the hazard lights", "Enciendas las luces de emergencia"]]),
      Q4("After parking, before you open your door you should:", "Después de estacionar, antes de abrir la puerta debes:", [["Check traffic so you do not open your door into a bicyclist or vehicle", "Mirar el tráfico para no abrirle la puerta a un ciclista o a un vehículo"], ["Honk the horn", "Tocar la bocina"], ["Open it quickly", "Abrirla rápido"], ["Flash your headlights", "Hacer cambio de luces"]])
    ]
  },
  {
    id: "d_hill", ref: "p. 65-66",
    t: { es: "Estacionar en una loma", en: "Parking on hills" },
    rule: {
      es: "En una loma, gira las llantas de modo que, si el carro se suelta, ruede hacia el bordillo o lejos del tráfico. Bajando: llantas hacia el bordillo. Subiendo, con bordillo: llantas hacia afuera, lejos del bordillo. Subiendo, sin bordillo: llantas hacia la derecha. Siempre con freno de mano y la palanca en Park.",
      en: "On a hill, turn your wheels so that if your car starts to move, it will roll away from traffic or into the curb. Downhill: turn wheels to the curb. Uphill with a curb: turn wheels away from the curb. Uphill without a curb: turn wheels to the right. Always set the parking brake and put the gear shift in Park."
    },
    why: { es: "Si el freno falla, el bordillo hace de cuña. Bajando, la llanta choca de frente contra él. Subiendo, el carro se va hacia atrás y la llanta, girada hacia afuera, se recuesta de espaldas contra el bordillo. Sin bordillo, a la derecha, para que ruede hacia fuera de la calle." },
    sit: { es: "Estacionas en una calle en bajada. Antes de apagar, giras el volante hacia el bordillo hasta que la llanta casi lo toque. Freno de mano, Park, y te bajas tranquilo." },
    world: "Florida es plana y casi nadie lo practica, pero sale en el examen escrito casi siempre.",
    q: [
      Q4("When parking downhill, turn your wheels:", "Al estacionar en bajada, gira las llantas:", [["Toward the curb", "Hacia el bordillo"], ["Away from the curb", "Lejos del bordillo"], ["Straight ahead", "Derechas"], ["It does not matter", "No importa"]]),
      Q4("When parking uphill with a curb, turn your wheels:", "Al estacionar en subida, con bordillo, gira las llantas:", [["Away from the curb", "Lejos del bordillo"], ["Toward the curb", "Hacia el bordillo"], ["Straight ahead", "Derechas"], ["To the right", "Hacia la derecha"]]),
      Q4("When parking uphill without a curb, turn your wheels:", "Al estacionar en subida, sin bordillo, gira las llantas:", [["To the right", "Hacia la derecha"], ["To the left", "Hacia la izquierda"], ["Straight ahead", "Derechas"], ["Toward the center of the road", "Hacia el centro de la vía"]])
    ]
  },
  {
    id: "d_nopark", ref: "p. 66",
    t: { es: "Dónde no se puede estacionar", en: "Where you must not park" },
    rule: {
      es: "Es ilegal estacionar en cruces peatonales, aceras, carriles de bicicletas, intersecciones, puentes, túneles, frente a entradas de garaje, junto a un bordillo pintado de amarillo, o en doble fila. Tampoco a menos de: 15 pies de un hidrante, 20 pies de una intersección, 30 pies de una señal de PARE o un semáforo, y 50 pies de un cruce de tren.",
      en: "It is against the law to park on crosswalks, on sidewalks, in bicycle lanes, in intersections, on bridges, in tunnels, in front of driveways, by yellow painted curbs, or on the roadway side of another parked vehicle (double parking). Also within: 15 feet of a fire hydrant, 20 feet of an intersection, 30 feet of a stop sign or traffic signal, and 50 feet of a railroad crossing."
    },
    why: { es: "Cada distancia protege algo: los bomberos necesitan llegar al hidrante; cerca de la intersección, tu carro tapa a los que vienen; cerca del PARE tapa la señal; cerca del tren no deja ver ni oír. No son caprichos." },
    sit: { es: "Encuentras un espacio perfecto, pero hay un hidrante a un carro de distancia. Un carro mide unos 15 pies: estás justo en el límite. Sigues y buscas otro; la multa y la grúa no valen la pena." },
    world: "Los números del examen: 15 hidrante, 20 intersección, 30 PARE o semáforo, 50 tren. Van de menor a mayor.",
    q: [
      Q4("You may not park within how many feet of a fire hydrant?", "¿A menos de cuántos pies de un hidrante no puedes estacionar?", [["15 feet", "15 pies"], ["5 feet", "5 pies"], ["30 feet", "30 pies"], ["50 feet", "50 pies"]]),
      Q4("You may not park within how many feet of a railroad crossing?", "¿A menos de cuántos pies de un cruce de tren no puedes estacionar?", [["50 feet", "50 pies"], ["15 feet", "15 pies"], ["20 feet", "20 pies"], ["30 feet", "30 pies"]]),
      Q4("You may not park within how many feet of a stop sign or traffic signal?", "¿A menos de cuántos pies de una señal de PARE o de un semáforo no puedes estacionar?", [["30 feet", "30 pies"], ["10 feet", "10 pies"], ["15 feet", "15 pies"], ["100 feet", "100 pies"]])
    ]
  },
  {
    id: "d_3pt", ref: "p. 70",
    t: { es: "Dar la vuelta en tres movimientos", en: "Three-point turns" },
    rule: {
      es: "Se usa solo si la calle es muy angosta para un giro en U y no puedes dar la vuelta a la manzana. Uno: oríllate lo más a la derecha posible, mira el tráfico, pon la direccional izquierda, gira el volante del todo a la izquierda y avanza despacio hasta el otro bordillo. Dos: reversa, volante del todo a la derecha, mira, y retrocede hasta el bordillo. Tres: Drive y sal. Nunca hagas este giro ni un giro en U en una curva, una loma, una carretera o donde un letrero prohíba girar en U.",
      en: "Use a three-point turn only if the road is too narrow for a U-turn and you cannot go around the block. One: move as far right as possible, check traffic, signal a left turn, turn the steering wheel sharply to the left and move forward slowly to the curb. Two: shift to reverse, turn your wheels sharply to the right, check traffic and back up to the curb. Three: shift into drive and pull forward. Never make a three-point turn or a U-turn on a curve, a hill, the highway, or where a sign prohibits U-turns."
    },
    why: { es: "Durante la maniobra tu carro queda atravesado, tapando los dos carriles. Por eso solo se hace donde quien venga te vea desde lejos: nunca tras una curva o una loma." },
    sit: { es: "Te metiste a una calle sin salida, angosta. Te orillas a la derecha, miras que no venga nadie, y haces los tres movimientos despacio, mirando antes de cada uno. En el examen práctico te la van a pedir." },
    world: "",
    q: [
      Q4("You should use a three-point turn only if:", "Debes usar el giro en tres movimientos solo si:", [["The road is too narrow for a U-turn and you cannot go around the block", "La calle es muy angosta para un giro en U y no puedes dar la vuelta a la manzana"], ["You are in a hurry", "Vas con prisa"], ["You are on a highway", "Estás en una carretera"], ["Traffic is heavy", "Hay mucho tráfico"]]),
      { en: "True or false: You may make a three-point turn on a hill or a curve if you do it quickly.", es: "Verdadero o falso: puedes hacer un giro en tres movimientos en una loma o una curva si lo haces rápido.", o: TF, a: 1 },
      Q4("What is the first step of a three-point turn?", "¿Cuál es el primer paso del giro en tres movimientos?", [["Move as far right as possible, check traffic and signal a left turn", "Orillarse lo más a la derecha posible, mirar el tráfico y poner la direccional izquierda"], ["Shift to reverse", "Poner reversa"], ["Turn the wheel sharply to the right and accelerate", "Girar el volante del todo a la derecha y acelerar"], ["Stop in the middle of the road", "Parar en la mitad de la calle"]])
    ]
  }
];

Object.assign(LESSON, {
  d_ready: { hook: { q: "Te prestan un carro. El asiento está muy atrás y los espejos mal puestos. ¿Cuándo los acomodas?", o: ["Antes de encender el motor", "En el primer semáforo en rojo", "Mientras manejo, poco a poco"] }, tip: "Park o neutro, asiento, espejos, seguro, cinturón… y ahí sí, motor.", scene: { t: "plain", items: [["emoji", 150, 140, "🚗", 120]] }, sceneFull: { t: "plain", items: [["emoji", 50, 120, "💺", 52], ["cap", 50, 172, "1. Asiento"], ["emoji", 117, 120, "🪞", 52], ["cap", 117, 172, "2. Espejos"], ["emoji", 184, 120, "🔒", 52], ["cap", 184, 172, "3. Seguro y cinturón"], ["emoji", 251, 120, "🔑", 52], ["cap", 251, 172, "4. Motor"]] } },
  d_back: { hook: { q: "Vas a salir en reversa del garaje. Tu carro tiene cámara de reversa. ¿Qué haces antes de subirte?", o: ["Miro detrás del carro", "Nada: la cámara lo muestra todo", "Toco la bocina para avisar"] }, tip: "Miro detrás antes de subirme, volteo a mirar por el vidrio de atrás y no me fío solo de la cámara.", scene: { t: "drive", items: [["car", 150, 215, 0, "you", "Tú"]] }, sceneFull: { t: "drive", items: [["car", 150, 215, 0, "you", "Tú"], ["ped", 150, 278], ["txt", 222, 282, "no se ve"], ["arrow", "M150,238 V262", "you"]] } },
  d_turn: { hook: { q: "Vas a girar a la derecha hacia una avenida de dos carriles por sentido. ¿En cuál carril terminas el giro?", o: ["En el derecho, el más cercano", "En el izquierdo, que es más rápido", "En cualquiera"] }, tip: "A la derecha, termino en el carril derecho. Si no estoy en mi carril, giro en la próxima intersección.", scene: { t: "cross", items: [["car", 170, 238, 0, "you", "Tú"]] }, sceneFull: { t: "cross", items: [["car", 170, 238, 0, "you", "Tú"], ["arrow", "M170,214 Q170,170 240,170", "you"], ["txt", 232, 208, "carril derecho"]] } },
  d_lanes: { hook: { q: "Avenida con un carril en el centro marcado con líneas amarillas. ¿Para qué es ese carril?", o: ["Solo para girar a la izquierda", "Para pasar a los lentos", "Para ir más rápido"] }, tip: "Derecha para ir, izquierda para pasar, centro solo para girar a la izquierda. Reflectores rojos de frente: vas en sentido contrario.", scene: { t: "road3", items: [["car", 60, 190, 90, "you", "Tú"]] }, sceneFull: { t: "road3", items: [["car", 60, 150, 90, "you", "Tú"], ["arrow", "M84,150 Q130,150 140,100", "you"]] } },
  d_pass: { hook: { q: "Acabas de pasar a un carro lento. ¿Cuándo vuelves a tu carril?", o: ["Cuando veo sus llantas en mi espejo retrovisor", "Apenas lo dejo atrás", "Cuando él me hace cambio de luces"] }, tip: "Veo sus llantas en el espejo y vuelvo: 200 pies antes del que viene de frente y sin pasarme del límite.", scene: { t: "lines", c: "yb", items: [["car", 190, 120, 90, "you", "Tú"], ["car", 110, 180, 90, "other"]] }, sceneFull: { t: "lines", c: "yb", items: [["car", 60, 180, 90, "you", "Tú"], ["car", 150, 180, 90, "other"], ["arrow", "M84,180 Q108,180 118,124 H196 Q222,124 240,176", "you"]] } },
  d_nopass: { hook: { q: "El carro de adelante para de repente frente a un cruce peatonal. El otro carril está libre. ¿Qué haces?", o: ["Paro detrás: puede estar cruzando alguien que no veo", "Lo paso por el otro carril", "Toco la bocina para que avance"] }, tip: "No paso si no veo 500 pies adelante, ni a 100 pies de una intersección, ni al que paró en un cruce peatonal. Por la derecha, solo con dos carriles o si el otro gira a la izquierda.", scene: { t: "lines", c: "yy", items: [["car", 70, 180, 90, "you", "Tú"], ["car", 150, 180, 90, "other"]] }, sceneFull: { t: "lines", c: "yy", items: [["car", 70, 180, 90, "you", "Tú"], ["car", 150, 180, 90, "other"], ["ped", 196, 176], ["txt", 222, 230, "no se veía"]] } },
  d_enter: { hook: { q: "Vas por la rampa para entrar a la autopista. Los carros van a 70 millas por hora. ¿Qué haces?", o: ["Acelero en el carril de aceleración y entro a la velocidad de ellos", "Entro despacio y con cuidado", "Paro al final de la rampa y espero a que no venga nadie"] }, tip: "Acelero en el carril de aceleración, cedo el paso a los que ya van por la autopista y solo paro si no hay espacio.", scene: { t: "hwy", lbl: "carril de aceleración", items: [["car", 56, 197, 90, "you", "Tú"], ["car", 120, 160, 90, "other"], ["arrow", "M144,160 H250", "other"]] }, sceneFull: { t: "hwy", lbl: "carril de aceleración", items: [["car", 56, 197, 90, "you", "Tú"], ["car", 200, 160, 90, "other"], ["arrow", "M80,197 Q120,197 150,166", "you"]] } },
  d_exit: { hook: { q: "Ibas distraído y ves tu salida cuando ya la estás pasando. ¿Qué haces?", o: ["Sigo hasta la próxima salida", "Freno y me meto como pueda", "Paro en la orilla de la vía y retrocedo"] }, tip: "Salida perdida, salida siguiente: no retrocedo. Freno en el carril de desaceleración y solo paro por emergencia.", scene: { t: "hwy", lbl: "carril de salida", items: [["car", 150, 160, 90, "you", "Tú"]] }, sceneFull: { t: "hwy", lbl: "carril de salida: aquí se frena", items: [["car", 56, 160, 90, "you", "Tú"], ["arrow", "M80,160 Q130,160 190,196", "you"]] } },
  d_park: { hook: { q: "Estacionaste junto al bordillo. Vas a abrir la puerta para bajarte. ¿Qué haces primero?", o: ["Miro por el espejo que no venga una bicicleta o un carro", "Abro rápido y me bajo", "Toco la bocina para avisar"] }, tip: "A 12 pulgadas del bordillo como máximo, saco las llaves y miro antes de abrir la puerta.", scene: { t: "curb", items: [["car", 150, 182, 90, "you", "Tú"]] }, sceneFull: { t: "curb", items: [["car", 150, 182, 90, "you", "Tú"], ["bike", 60, 150], ["arrow", "M76,150 H116", "other"], ["cap", 150, 268, "máximo 12 pulgadas del bordillo"]] } },
  d_hill: { hook: { q: "Estacionas en una calle en bajada, junto al bordillo. ¿Hacia dónde dejas giradas las llantas?", o: ["Hacia el bordillo", "Hacia la calle", "Derechas"] }, tip: "Bajando, al bordillo. Subiendo, afuera. Sin bordillo, a la derecha.", scene: { t: "curb", items: [["car", 150, 182, 90, "you", "Tú"], ["cap", 150, 268, "calle en bajada →"]] }, sceneFull: { t: "curb", items: [["car", 150, 182, 90, "you", "Tú"], ["arrow", "M174,184 L196,197", "you"], ["cap", 150, 268, "en bajada: llantas hacia el bordillo"]] } },
  d_nopark: { hook: { q: "Encuentras un espacio libre, pero hay un hidrante a unos pasos. ¿A qué distancia mínima debes quedar?", o: ["A 15 pies, más o menos el largo de un carro", "A 5 pies", "Da igual si no lo tapo del todo"] }, tip: "15 hidrante · 20 intersección · 30 PARE o semáforo · 50 tren.", scene: S1("plate", YEL, "? FT"), sceneFull: SN([["plate", YEL, "15|FT", "Hidrante"], ["plate", YEL, "20|FT", "Intersección"], ["plate", YEL, "30|FT", "PARE o semáforo"], ["plate", YEL, "50|FT", "Cruce de tren"]]) },
  d_3pt: { hook: { q: "Te metiste en una calle angosta y sin salida. ¿Dónde NO debes dar la vuelta en tres movimientos?", o: ["Justo después de una curva o una loma", "En una recta donde se ve lejos", "En una calle tranquila de barrio"] }, tip: "Solo si la calle es muy angosta para un giro en U. Miro antes de cada movimiento. Nunca en una curva ni en una loma.", scene: { t: "lines", c: "yb", items: [["car", 70, 182, 90, "you", "Tú"]] }, sceneFull: { t: "lines", c: "yb", items: [["car", 70, 182, 90, "you", "Tú"], ["arrow", "M94,182 Q150,182 168,108", "you"], ["txt", 120, 150, "1"], ["arrow", "M186,112 Q200,150 226,190", "other"], ["txt", 232, 150, "2"], ["txt", 170, 252, "3: sales hacia la izquierda"]] } }
});

GLOSSARY.push(
  { m: "md", en: "engine", es: "motor", d: "Lo que mueve el carro. «Start your engine» = encender.", x: "Before you start your engine, adjust your mirrors." },
  { m: "md", en: "rear-view mirror", es: "espejo retrovisor", d: "El espejo del centro (y los de los lados) para ver hacia atrás.", x: "Check your rear-view mirror." },
  { m: "md", en: "backing up", es: "dar reversa / retroceder", d: "Mover el carro hacia atrás.", x: "Look through the rear window when backing up." },
  { m: "md", en: "rear window", es: "vidrio de atrás", d: "La ventana trasera del carro.", x: "Look directly through the rear window." },
  { m: "md", en: "steer", es: "dirigir / maniobrar", d: "Guiar el carro con el volante.", x: "Your vehicle is harder to steer while backing." },
  { m: "md", en: "steering wheel", es: "volante / timón", d: "La rueda con la que se dirige el carro.", x: "Turn the steering wheel sharply to the left." },
  { m: "md", en: "proper lane", es: "carril correcto", d: "El carril que corresponde para lo que vas a hacer.", x: "Finish your turn in the proper lane." },
  { m: "md", en: "overtaking", es: "pasar / adelantar", d: "Alcanzar y pasar a otro vehículo. También se dice «rebasar».", x: "Drive in the right lane unless you are overtaking and passing." },
  { m: "md", en: "center lane", es: "carril central", d: "El carril del medio, para girar a la izquierda.", x: "The center lane is used only for turning left." },
  { m: "md", en: "red reflectors", es: "reflectores rojos", d: "Luces reflectivas rojas en el piso: si las ves de frente, vas en sentido contrario.", x: "Red reflectors mean you are going the wrong way." },
  { m: "md", en: "approaching vehicle", es: "vehículo que se acerca", d: "Un carro que viene hacia ti.", x: "Return to your lane before an approaching vehicle is within 200 feet." },
  { m: "md", en: "tires", es: "llantas", d: "Las ruedas de caucho del carro.", x: "Wait until you can see the tires of the vehicle you passed." },
  { m: "md", en: "exceed", es: "exceder / pasarse de", d: "Ir por encima de un límite.", x: "It is illegal to exceed the speed limit." },
  { m: "md", en: "hill", es: "loma / cuesta", d: "Subida o bajada en la vía.", x: "Do not pass on a hill." },
  { m: "md", en: "bridge", es: "puente", d: "Estructura que pasa sobre agua u otra vía.", x: "Do not pass within 100 feet of a bridge." },
  { m: "md", en: "tunnel", es: "túnel", d: "Paso cubierto bajo tierra o bajo agua.", x: "It is against the law to park in a tunnel." },
  { m: "md", en: "entrance ramp", es: "rampa de entrada", d: "Vía corta para subir a la autopista.", x: "Check for traffic on the entrance ramp." },
  { m: "md", en: "acceleration lane", es: "carril de aceleración", d: "Carril para subir la velocidad antes de unirse a la autopista.", x: "Increase your speed in the acceleration lane." },
  { m: "md", en: "deceleration lane", es: "carril de desaceleración", d: "Carril para bajar la velocidad al salir de la autopista.", x: "Slow down in the deceleration lane." },
  { m: "md", en: "exit", es: "salida", d: "Punto por donde se sale de la autopista.", x: "If you pass your exit, go to the next one." },
  { m: "md", en: "curb", es: "bordillo / borde de la acera", d: "El borde elevado entre la calle y la acera.", x: "Park within 12 inches of the curb." },
  { m: "md", en: "parallel", es: "paralelo", d: "Alineado al lado de algo, en la misma dirección.", x: "Park parallel to the curb." },
  { m: "md", en: "inches", es: "pulgadas", d: "Medida corta. 1 pulgada = 2.5 cm. 12 pulgadas = 1 pie = 30 cm.", x: "Within 12 inches of the curb." },
  { m: "md", en: "parking brake", es: "freno de mano", d: "Freno que deja el carro quieto cuando está estacionado.", x: "Set the parking brake." },
  { m: "md", en: "downhill", es: "en bajada", d: "Cuando la calle va hacia abajo.", x: "Parking downhill: turn wheels to the curb." },
  { m: "md", en: "uphill", es: "en subida", d: "Cuando la calle va hacia arriba.", x: "Parking uphill with a curb: turn wheels away from the curb." },
  { m: "md", en: "wheels", es: "ruedas / llantas", d: "En las preguntas de estacionar se refiere a las llantas de adelante.", x: "Turn your wheels to the right." },
  { m: "md", en: "fire hydrant", es: "hidrante", d: "Toma de agua de los bomberos, en la acera.", x: "Do not park within 15 feet of a fire hydrant." },
  { m: "md", en: "double parking", es: "estacionar en doble fila", d: "Parar al lado de un carro ya estacionado.", x: "Double parking is against the law." },
  { m: "md", en: "against the law", es: "contra la ley / ilegal", d: "Prohibido por ley. También se dice «illegal».", x: "It is against the law to park on a sidewalk." },
  { m: "md", en: "three-point turn", es: "giro en tres movimientos", d: "Dar la vuelta en una calle angosta: adelante, reversa, adelante.", x: "Never make a three-point turn on a hill." },
  { m: "md", en: "narrow", es: "angosto", d: "De poco ancho.", x: "The road is too narrow for a U-turn." },
  { m: "md", en: "sharply", es: "del todo / bruscamente", d: "Girar el volante hasta el tope.", x: "Turn your wheels sharply to the right." }
);

CONCEPTS.push(...STAGE_D);
MODULES.push({ id: "md", t: { es: "Manejo seguro", en: "Driving safely" }, intro: "Las maniobras de todos los días: girar, pasar, entrar y salir de la autopista, estacionar. Varias te las piden en el examen práctico.", ids: STAGE_D.map(c => c.id), stamp: { icon: "🚗", name: "Maneja con calma", msg: "¡Esto ya es manejar de verdad! Sabes girar, pasar, entrar a la autopista y estacionar sin sustos." } });
