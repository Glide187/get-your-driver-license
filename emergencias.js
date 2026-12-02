// Etapa "Clima y emergencias": lluvia, niebla, noche, animales y qué hacer cuando algo sale mal.
// Datos comprobados el 2026-12-01 contra el Official Florida Driver License Handbook, rev. 08/2023 (p. 71-73 y 77-80).
// Revisado el 2026-12-02 contra los estatutos 316.061, 316.062, 316.063, 316.065 y 316.066 (2025). Notas: revision/notas-compartir-emergencias.md
// Textos, ejemplos e ilustraciones propios. Se carga después de compartir.js.

const STAGE_E = [
  {
    id: "e_rain", ref: "p. 72",
    t: { es: "Lluvia", en: "Driving in rain" },
    rule: {
      es: "Si enciendes los limpiaparabrisas, enciende también las luces. Baja la velocidad: la vía se pone resbalosa, sobre todo cuando hace días que no llueve, y se necesita más distancia para frenar. Hidroplanear es cuando el vehículo se desliza sobre una capa delgada de agua que queda entre las llantas y la vía, y las llantas dejan de tocar el piso; el riesgo aumenta con el exceso de velocidad y con llantas gastadas o desinfladas. Si llegas a una calle inundada, no la cruces: da la vuelta y busca otra ruta.",
      en: "When you turn on your windshield wipers, turn on your headlights. Slow down: roads become slick during rainstorms, especially if it has not rained in a while, and wet roads increase your stopping distance. Hydroplaning happens when your vehicle slides on top of a thin layer of water between your tires and the road; speeding and tires with low air pressure or bad tread increase the risk. If you come to a flooded roadway, turn around and find another route. Do not attempt to drive through the water."
    },
    why: { es: "Cuando llueve después de varios días secos, el aceite acumulado en el asfalto hace la vía más resbalosa. En una calle inundada no se puede saber qué tan profunda está el agua ni si hay corriente, y el carro puede quedar sumergido o ser arrastrado." },
    sit: { es: "Tarde de verano en Florida: en pocos minutos pasa de sol a aguacero. Enciendes los limpiaparabrisas y las luces, sueltas el acelerador y aumentas la distancia con el carro de adelante." },
    world: "",
    q: [
      Q4("When you turn on your windshield wipers, you must also turn on your:", "Cuando enciendes los limpiaparabrisas, también debes encender:", [["Headlights", "Las luces delanteras"], ["Hazard lights", "Las luces de emergencia"], ["High beams", "Las luces altas"], ["Parking lights only", "Solo las luces de estacionamiento"]]),
      Q4("Hydroplaning happens when:", "Hidroplanear ocurre cuando:", [["Your vehicle slides on a thin layer of water between your tires and the road", "El vehículo se desliza sobre una capa de agua entre las llantas y la vía"], ["Your engine gets wet", "El motor se moja"], ["You brake too softly", "Frenas muy suave"], ["Your windshield fogs up", "El parabrisas se empaña"]]),
      Q4("If you come to a flooded roadway, you should:", "Si llegas a una vía inundada, debes:", [["Turn around and find another route", "Dar la vuelta y buscar otra ruta"], ["Drive through quickly", "Cruzarla rápido"], ["Drive through slowly in low gear", "Cruzarla despacio en un cambio bajo"], ["Follow the car ahead", "Seguir al carro de adelante"]])
    ]
  },
  {
    id: "e_fog", ref: "p. 71-72",
    t: { es: "Niebla, humo y poca visibilidad", en: "Low visibility" },
    rule: {
      es: "Con niebla, humo o lluvia fuerte debes encender las luces delanteras; úsalas en bajas, porque las altas se reflejan en la niebla y se ve todavía menos. Las luces de estacionamiento no reemplazan las delanteras. Guíate por el borde derecho de la vía o por las líneas del borde y del centro, usa limpiaparabrisas y desempañador, y quita las distracciones: apaga el radio y deja el teléfono.",
      en: "In fog, smoke or heavy rain you must turn on your headlights; drive with them on low beam, because high beams will reflect off the fog and impair visibility even more. Parking lights are not a substitute. Use the right edge of the road or the edge lines and center lines as visual guides, use wipers and defrosters, and eliminate all distractions: turn off the radio and cell phone."
    },
    why: { es: "La niebla son gotas diminutas que devuelven la luz como un espejo. Las luces bajas alumbran hacia el piso, por debajo de la niebla; las altas la iluminan justo frente a tus ojos." },
    sit: { es: "Madrugada con niebla espesa. Pones las altas para ver más y solo ves una pared blanca. Vuelves a las bajas, bajas la velocidad y te guías por la línea blanca de la derecha." },
    world: "",
    q: [
      Q4("When driving in fog, you should use:", "Al manejar con niebla, debes usar:", [["Low beam headlights", "Luces bajas"], ["High beam headlights", "Luces altas"], ["Parking lights only", "Solo luces de estacionamiento"], ["High beams only when no one is coming", "Luces altas cuando no viene nadie"]]),
      { en: "True or false: Parking lights are an acceptable substitute for headlights in low visibility.", es: "Verdadero o falso: las luces de estacionamiento sirven en vez de las delanteras cuando hay poca visibilidad.", o: TF, a: 1 },
      Q4("In low visibility, what should you use as visual guides?", "Con poca visibilidad, ¿qué debes usar como guía?", [["The right edge of the road, edge lines and center lines", "El borde derecho de la vía y las líneas del borde y del centro"], ["The taillights of the car ahead, followed closely", "Las luces del carro de adelante, yendo pegado"], ["The oncoming headlights", "Las luces de los que vienen de frente"], ["The left edge of the road, close to oncoming traffic", "El borde izquierdo de la vía, cerca de los que vienen de frente"]])
    ]
  },
  {
    id: "e_night", ref: "p. 73",
    t: { es: "Manejar de noche", en: "Night driving" },
    rule: {
      es: "Las luces delanteras son obligatorias entre el atardecer y el amanecer (desde que se pone el sol hasta que sale). Baja de altas a bajas cuando estés a menos de 500 pies de un carro que viene de frente, y a menos de 300 pies del carro que va adelante. No manejes solo con luces de estacionamiento. No vayas más rápido de lo que alcanzan a alumbrar tus luces, y no mires directo a las luces del que viene: guíate por la línea del carril.",
      en: "Florida law says you must use headlights between the hours of sunset and sunrise. Do not use high beam headlights within 500 feet of an oncoming vehicle, or within 300 feet of the vehicle ahead of you; use low beam headlights. Do not drive using only parking lights. Avoid “over driving” your lights (driving too fast for what you can see), and do not look directly at oncoming headlights; use lane lines as visual guides."
    },
    why: { es: "Según el manual, las luces altas alumbran por lo menos 450 pies; a 60 millas por hora esa distancia se recorre en unos cinco segundos. Y si encandilas al que viene de frente, lo dejas sin ver bien justo cuando se cruza contigo." },
    sit: { es: "Carretera oscura, vas con las altas. A lo lejos aparecen dos luces de frente: cambias a bajas enseguida. Cuando el carro pasa, vuelves a las altas. Si alcanzas a otro carro, cambias a bajas otra vez." },
    world: "",
    q: [
      Q4("Florida law says you must use your headlights:", "La ley de Florida dice que debes usar las luces delanteras:", [["Between sunset and sunrise", "Entre el atardecer y el amanecer"], ["Only after midnight", "Solo después de medianoche"], ["Only on highways", "Solo en autopistas"], ["Only when it rains", "Solo cuando llueve"]]),
      Q4("You must switch to low beams when you are within how many feet of an oncoming vehicle?", "¿A menos de cuántos pies de un vehículo que viene de frente debes cambiar a luces bajas?", [["500 feet", "500 pies"], ["100 feet", "100 pies"], ["200 feet", "200 pies"], ["1,000 feet", "1,000 pies"]]),
      Q4("You must switch to low beams when you are within how many feet of the vehicle ahead of you?", "¿A menos de cuántos pies del vehículo que va adelante debes cambiar a luces bajas?", [["300 feet", "300 pies"], ["50 feet", "50 pies"], ["500 feet", "500 pies"], ["800 feet", "800 pies"]])
    ]
  },
  {
    id: "e_animal", ref: "p. 71",
    t: { es: "Un animal en la vía", en: "Animals on the road" },
    rule: {
      es: "Si un animal se atraviesa, no des un volantazo hacia el tráfico que viene de frente ni hacia fuera de la vía para esquivarlo: puede causar un choque más grave que golpear al animal. Si tienes tiempo de evitarlo: baja la velocidad, toca el freno y toca la bocina; si no hay vehículos cerca detrás de ti, frena fuerte sin bloquear las llantas. Si el choque es inevitable, no des un volantazo: mantén el control del carro y sigue en la vía. Si chocas con un animal grande, como un venado, un oso o un animal de granja, repórtalo a la policía. Los animales son más activos al amanecer y al atardecer; ten más cuidado cerca de bosques y agua.",
      en: "If an animal runs in front of your vehicle, do not swerve into oncoming traffic or off the roadway to avoid hitting it: this can result in a more serious crash than if your vehicle collided with the animal. If you have time to avoid hitting an animal: reduce your speed, tap your brakes and sound your horn; if there are no vehicles close behind you, brake hard without locking your wheels. If a collision is inevitable, do not swerve; keep your vehicle under control and on the roadway. Report the crash to law enforcement if it involves a large animal such as a deer, a bear or a farm animal. Animals are most active at dawn and dusk; be extra alert near woods and water."
    },
    why: { es: "El instinto es esquivar. Pero un volantazo a velocidad de carretera puede mandarte contra el que viene de frente o contra un árbol, o hacerte volcar. Por eso el manual indica mantener el control y seguir en la vía." },
    sit: { es: "Sale un venado a poca distancia y no hay nadie cerca detrás de ti. Frenas fuerte sin bloquear las llantas, sujetas el volante y tocas la bocina. No giras hacia la camioneta que viene de frente: si no alcanzas a parar, sigues en tu carril con el control del carro." },
    world: "",
    q: [
      Q4("An animal runs in front of your vehicle and a collision is inevitable. You should:", "Un animal se atraviesa y el choque es inevitable. Debes:", [["Not swerve; keep your vehicle under control and on the roadway", "No dar un volantazo; mantener el control y seguir en la vía"], ["Swerve into the other lane", "Girar hacia el otro carril"], ["Swerve off the road", "Girar hacia fuera de la vía"], ["Release the brake and steer around it", "Soltar el freno y esquivarlo con el volante"]]),
      Q4("Animals are most active:", "Los animales son más activos:", [["At dawn and dusk", "Al amanecer y al atardecer"], ["At noon", "Al mediodía"], ["In the middle of the afternoon", "A media tarde"], ["Only when it rains", "Solo cuando llueve"]]),
      Q4("If you have time to avoid hitting an animal, you should:", "Si tienes tiempo de evitar golpear a un animal, debes:", [["Reduce your speed, tap your brakes and sound your horn", "Bajar la velocidad, tocar el freno y tocar la bocina"], ["Flash your high beams at the animal until it moves", "Hacerle cambio de luces al animal hasta que se mueva"], ["Swerve sharply", "Girar bruscamente"], ["Speed up to pass before it crosses", "Acelerar para pasar antes de que cruce"]])
    ]
  },
  {
    id: "e_skid", ref: "p. 79",
    t: { es: "Si el carro patina", en: "Skidding and hydroplaning" },
    rule: {
      es: "Si el carro patina o hidroplanea: quita el pie del acelerador, no frenes si puedes evitarlo y gira las llantas de adelante hacia donde quieres que vaya el carro (el manual lo llama girar en la dirección del derrape). Si estás a punto de golpear algo, aplica la frenada de emergencia según el tipo de frenos de tu carro. El riesgo de hidroplanear aumenta con el exceso de velocidad y con llantas desinfladas o con poco labrado.",
      en: "If your vehicle skids or hydroplanes: take your foot off the gas pedal, do not use your brakes if possible, and turn the vehicle's front tires in the direction you want to go (steer in the direction of the skid). If you are about to hit something, use emergency braking for the type of brakes your vehicle has. Speeding and tires with low air pressure or bad tread increase the risk of hydroplaning."
    },
    why: { es: "Cuando el carro patina, las llantas perdieron agarre. Frenar puede quitarles el poco agarre que les queda; soltar el acelerador ayuda a que vuelvan a rodar y a agarrar. Cuando recuperan el agarre, el carro va hacia donde apuntan las llantas de adelante." },
    sit: { es: "Autopista mojada: sientes el volante liviano, como si el carro flotara. No frenas. Sueltas el acelerador y mantienes las llantas de adelante apuntando hacia donde quieres ir, con movimientos suaves, hasta que el carro vuelve a agarrar." },
    world: "",
    q: [
      Q4("If your vehicle starts to skid, you should:", "Si tu vehículo empieza a patinar, debes:", [["Take your foot off the gas and steer in the direction you want to go", "Quitar el pie del acelerador y girar hacia donde quieres ir"], ["Brake as hard as you can", "Frenar lo más fuerte posible"], ["Accelerate to regain control", "Acelerar para recuperar el control"], ["Turn the wheel the opposite way and brake", "Girar al lado contrario y frenar"]]),
      { en: "True or false: When your vehicle is skidding, the first thing to do is press the brake pedal hard.", es: "Verdadero o falso: cuando el vehículo patina, lo primero es pisar fuerte el freno.", o: TF, a: 1 },
      Q4("Which of these increases the risk of hydroplaning?", "¿Cuál de estas cosas aumenta el riesgo de hidroplanear?", [["Speeding and tires with low air pressure or bad tread", "El exceso de velocidad y las llantas desinfladas o con poco labrado"], ["Driving slowly", "Manejar despacio"], ["Tires with good tread and correct air pressure", "Llantas con buen labrado y la presión correcta"], ["Increasing your following distance", "Aumentar la distancia con el carro de adelante"]])
    ]
  },
  {
    id: "e_blowout", ref: "p. 80",
    t: { es: "Si estalla una llanta", en: "Tire blowout" },
    rule: {
      es: "Si estalla una llanta, lo primero es quitar el pie del acelerador y no frenar. Concéntrate en sujetar el volante y dirigir el carro. Deja que baje la velocidad poco a poco. Cuando ya tengas el control del carro, frena suave y sal por completo del pavimento, a un lugar seguro.",
      en: "If a tire blows out, first take your foot off the gas and do not use the brakes. Concentrate on steering. Slow down gradually. Brake softly when the car is under control, and pull completely off the pavement to a safe place."
    },
    why: { es: "Una llanta reventada hace que el carro tire hacia ese lado. Si frenas de golpe en ese momento, es más fácil perder el control. Por eso primero se controla la dirección y se deja que el carro pierda velocidad poco a poco." },
    sit: { es: "En la autopista oyes un estallido y el carro tira hacia la derecha. Sujetas el volante con las dos manos, sueltas el acelerador y no frenas. Cuando el carro ya está bajo control y ha perdido velocidad, frenas suave y sales por completo del pavimento, a un lugar seguro." },
    world: "",
    q: [
      Q4("If you have a tire blowout, the first thing to do is:", "Si te estalla una llanta, lo primero es:", [["Take your foot off the gas and do not use the brakes", "Quitar el pie del acelerador y no frenar"], ["Brake hard", "Frenar fuerte"], ["Speed up", "Acelerar"], ["Turn off the engine", "Apagar el motor"]]),
      Q4("After a blowout, when should you brake?", "Después de que estalla una llanta, ¿cuándo debes frenar?", [["Softly, when the car is under control", "Suave, cuando ya tengas el control del carro"], ["Immediately and hard", "De inmediato y fuerte"], ["Never", "Nunca"], ["Only with the parking brake", "Solo con el freno de mano"]]),
      Q4("Once you have slowed down after a blowout, you should:", "Cuando ya bajaste la velocidad después del estallido, debes:", [["Pull completely off the pavement", "Salirte por completo del pavimento"], ["Stop in your lane", "Parar en tu carril"], ["Keep driving on the flat tire to the next exit", "Seguir manejando con la llanta reventada hasta la próxima salida"], ["Stop with your left tires still in the lane", "Parar con las llantas izquierdas todavía en el carril"]])
    ]
  },
  {
    id: "e_offroad", ref: "p. 79",
    t: { es: "Si te sales del pavimento", en: "Wheels off the pavement" },
    rule: {
      es: "Si las llantas de la derecha se salen del pavimento: quita el pie del acelerador, sujeta firme el volante y sigue en línea recta, y frena suave, sin frenar de golpe. Espera a que la vía esté libre, pon la direccional y vuelve al pavimento a baja velocidad. No des un volantazo para regresar: eso se llama sobrecorregir y puede hacerte volcar o mandarte contra el tráfico que viene de frente. Si hace falta, lleva el carro a un lugar seguro y detente.",
      en: "If your right wheels go off the pavement: take your foot off the gas pedal, hold the wheel firmly and steer in a straight line, and brake lightly; do not slam on the brakes. Wait until the road is clear, signal your intention, and turn back onto the pavement at a slow speed. Do not jerk the wheel to get back: overcorrection is excessive steering in reaction to an event or loss of control, and it can result in a rollover crash or steering into oncoming traffic. If necessary, steer the car to a safe place and stop."
    },
    why: { es: "El borde del pavimento puede ser más alto que la orilla. Si giras con fuerza a velocidad alta, la llanta sube de golpe y el carro puede salir disparado hacia el otro lado. A baja velocidad y con un giro pequeño, el carro regresa con más control." },
    sit: { es: "Te distraes un segundo y sientes la vibración de la orilla bajo las llantas derechas. No giras con fuerza: sujetas el volante, sueltas el acelerador y frenas suave. Cuando el carro va a baja velocidad y no viene nadie, pones la direccional y regresas con un giro pequeño." },
    world: "",
    q: [
      Q4("If your right wheels go off the pavement, you should:", "Si las llantas derechas se salen del pavimento, debes:", [["Take your foot off the gas, hold the wheel firmly, brake lightly and return at a slow speed", "Quitar el pie del acelerador, sujetar firme el volante, frenar suave y volver despacio"], ["Turn the wheel sharply back onto the road", "Girar el volante con fuerza para volver"], ["Brake as hard as possible", "Frenar lo más fuerte posible"], ["Speed up to climb back", "Acelerar para volver a subir"]]),
      Q4("Overcorrection is:", "Sobrecorregir es:", [["Excessive steering in reaction to an event or loss of control", "Girar el volante de más al reaccionar a algo o al perder el control"], ["Braking too softly", "Frenar muy suave"], ["Driving below the speed limit", "Manejar por debajo del límite"], ["Small steering adjustments to stay centered in your lane", "Pequeños ajustes del volante para seguir centrado en el carril"]]),
      { en: "True or false: If your wheels drop off the pavement, you should jerk the steering wheel to get back on the road immediately.", es: "Verdadero o falso: si las llantas se salen del pavimento, debes dar un volantazo para volver de inmediato.", o: TF, a: 1 }
    ]
  },
  {
    id: "e_abs", ref: "p. 78",
    t: { es: "Frenar en una emergencia", en: "Emergency braking" },
    rule: {
      es: "Averigua si tu carro tiene frenos ABS (antibloqueo): al encender el motor se ilumina un símbolo ABS en el tablero, o lo dice el manual del dueño. Con ABS, en una emergencia: pisa el freno con fuerza, mantenlo pisado y, si hay un espacio libre y seguro, gira el volante para alejarte del peligro. Si dejas de presionar el pedal de forma constante o lo bombeas, el ABS deja de funcionar. Con frenos convencionales (sin ABS), si el carro pierde agarre y se desliza, debes bombear el freno para detenerte.",
      en: "Find out if your vehicle has anti-lock brakes (ABS): look for a lighted ABS symbol on the dashboard after starting the engine, or check the owner's manual. With ABS, in an emergency: press down hard on the brake pedal, hold it, and steer out of danger if there is a clear, safe path. If you remove steady pressure from the brake pedal or pump the brakes, the ABS will disengage. Drivers with conventional brakes (no ABS) must pump the brakes to stop when traction is lost and the vehicle slides."
    },
    why: { es: "Una llanta bloqueada patina y no responde al volante. El ABS aplica y suelta el freno automáticamente, más rápido de lo que podría hacerlo una persona, para que las llantas sigan rodando; por eso puedes frenar con fuerza y seguir dirigiendo el carro." },
    sit: { es: "El carro de adelante frena en seco. Pisas el freno con fuerza: el pedal vibra y hace ruido, pero no lo sueltas. Ves que el carril de la derecha está libre y llevas el carro hacia allá mientras sigues frenando." },
    world: "",
    q: [
      Q4("In an emergency, a driver with anti-lock brakes (ABS) should:", "En una emergencia, un conductor con frenos ABS debe:", [["Press down hard on the brake pedal, hold it and steer out of danger", "Pisar el freno con fuerza, mantenerlo pisado y alejarse del peligro con el volante"], ["Pump the brakes quickly", "Bombear el freno rápido"], ["Release the brake and use the parking brake", "Soltar el freno y usar el freno de mano"], ["Press the brake gently and release it when the pedal vibrates", "Pisar el freno suave y soltarlo cuando el pedal vibre"]]),
      Q4("When traction is lost, drivers with conventional brakes (no ABS) should:", "Cuando se pierde agarre, los conductores con frenos convencionales (sin ABS) deben:", [["Pump the brakes", "Bombear el freno"], ["Hold the brake pedal down hard", "Mantener el freno pisado a fondo"], ["Accelerate", "Acelerar"], ["Release the brake and steer sharply", "Soltar el freno y girar bruscamente"]]),
      { en: "True or false: If your vehicle has ABS, you should pump the brake pedal in an emergency.", es: "Verdadero o falso: si tu vehículo tiene ABS, debes bombear el pedal del freno en una emergencia.", o: TF, a: 1 }
    ]
  },
  {
    id: "e_pedal", ref: "p. 72, 79-80",
    t: { es: "Frenos mojados y acelerador trabado", en: "Wet brakes and a jammed gas pedal" },
    rule: {
      es: "Frenos mojados: después de manejar con lluvia fuerte, los frenos pueden mojarse; pueden jalar hacia un lado o no frenar. Pruébalos con suavidad; si fallan, baja la velocidad y pisa el freno suavemente hasta que vuelvan a funcionar (también se secan manejando despacio en un cambio bajo mientras frenas). Acelerador trabado: quita el pie del acelerador, pon el carro en neutro (o pisa el embrague si es de cambios manuales), frena sin pisar de golpe si hace falta y lleva el carro con cuidado a un lugar seguro para detenerte. No apagues el motor, salvo que los dos primeros pasos no basten para bajar la velocidad: si lo apagas, pierdes la capacidad de dirigir el carro.",
      en: "Wet brakes: brakes often become wet after driving in heavy rain; they may pull to one side or may not hold at all. Test your brakes lightly; if this happens, slow down and gently push on the brake pedal until your brakes are working again (you can also dry them by driving slowly in low gear and applying the brakes). If your gas pedal jams: take your foot off the gas pedal, press the clutch (manual transmission) or shift into neutral (automatic transmission), press (don't slam) the brakes if necessary to slow the vehicle, and carefully steer to a safe place to stop. Do not shut off the engine unless the first two steps do not slow the vehicle: if you shut off your engine, you will lose the ability to steer the car."
    },
    why: { es: "El agua en los frenos reduce su fuerza hasta que se secan. Con el acelerador trabado, el neutro separa el motor de las ruedas: el carro deja de recibir fuerza, pero sigues teniendo dirección y frenos." },
    sit: { es: "Vas por la autopista y el acelerador se queda trabado. Quitas el pie, pasas la palanca a neutro, frenas sin pisar de golpe, pones la direccional y llevas el carro a la orilla. Ahí lo detienes y enciendes las luces de emergencia." },
    world: "",
    q: [
      Q4("Your gas pedal jams in a car with automatic transmission. After taking your foot off the gas pedal, you should:", "Se traba el acelerador de un carro automático. Después de quitar el pie del acelerador, debes:", [["Shift into neutral", "Poner el carro en neutro"], ["Shut off the engine right away", "Apagar el motor de inmediato"], ["Shift into park while moving", "Poner la palanca en P (parqueo) en movimiento"], ["Slam on the brakes", "Frenar de golpe"]]),
      Q4("After driving in heavy rain, your brakes pull to one side. You should:", "Después de manejar con lluvia fuerte, los frenos jalan hacia un lado. Debes:", [["Slow down and gently push on the brake pedal until the brakes work again", "Bajar la velocidad y pisar el freno suavemente hasta que vuelvan a funcionar"], ["Brake hard to dry them faster", "Frenar fuerte para secarlos más rápido"], ["Speed up so the air dries them", "Acelerar para que el aire los seque"], ["Keep driving normally; it will go away", "Seguir manejando normal; ya se pasará"]]),
      { en: "True or false: If your gas pedal jams, the first thing to do is shut off the engine.", es: "Verdadero o falso: si el acelerador se traba, lo primero es apagar el motor.", o: TF, a: 1 }
    ]
  },
  {
    id: "e_break", ref: "p. 78",
    t: { es: "Si el carro se avería", en: "Breakdowns" },
    rule: {
      es: "Si el carro se avería, debes moverlo lo antes posible para que las cuatro llantas queden fuera de los carriles; si no puedes moverlo, debes hacer que lo muevan lo antes posible. Si se puede, déjalo donde se vea desde 200 pies en cada dirección. Enciende las luces de emergencia. Si hay un lugar seguro para esperar lejos de los carriles, haz que los pasajeros se bajen por el lado contrario al tráfico y esperen ahí. Pide ayuda llamando a *FHP (*347) o a la policía; si hay heridos o peligro inmediato, llama al 911.",
      en: "If your vehicle breaks down, you must move it so all four wheels are out of traffic lanes as soon as possible; if you cannot move it, you must have it moved as soon as possible. If possible, park where the disabled vehicle can be seen for 200 feet in each direction. Turn on your hazard lights. If there is a safe place to wait away from the travel lanes, get passengers out of the car on the side away from traffic and have them wait there. Call *FHP (*347) or law enforcement for assistance; if anyone is hurt or in immediate danger, call 911."
    },
    why: { es: "Quien viene rápido puede tardar en notar que un carro está detenido en un carril, y el lado del carro que da a los carriles es el más expuesto. Por eso se saca el carro de los carriles y nadie se baja ni espera del lado del tráfico." },
    sit: { es: "En la autopista se enciende el testigo de temperatura y el carro pierde fuerza. No esperas a que se apague: con el impulso que le queda, pones la direccional y te pasas a la orilla, lo más lejos posible de los carriles. Enciendes las luces de emergencia; tus pasajeros se bajan por la derecha y esperan detrás de la baranda, lejos del tráfico, mientras llamas a *FHP." },
    world: "",
    q: [
      Q4("If your vehicle breaks down, you must:", "Si tu vehículo se avería, debes:", [["Move it so all four wheels are out of traffic lanes as soon as possible", "Moverlo para que las cuatro llantas queden fuera de los carriles lo antes posible"], ["Leave it in the lane with the hood open", "Dejarlo en el carril con el capó abierto"], ["Stand behind it and wave", "Pararte detrás y hacer señas"], ["Keep trying to start it in the lane", "Seguir intentando encenderlo en el carril"]]),
      Q4("When passengers get out of a disabled vehicle, they should exit:", "Cuando los pasajeros se bajan de un vehículo averiado, deben salir:", [["On the side away from traffic", "Por el lado contrario al tráfico"], ["On the side next to traffic", "Por el lado del tráfico"], ["Through the driver's door, whichever side it faces", "Por la puerta del conductor, dé al lado que dé"], ["Only after walking behind the car to warn traffic", "Solo después de caminar detrás del carro para avisar al tráfico"]]),
      Q4("If possible, park a disabled vehicle where it can be seen for how many feet in each direction?", "Si es posible, ¿desde cuántos pies en cada dirección debe poder verse el vehículo averiado?", [["200 feet", "200 pies"], ["20 feet", "20 pies"], ["50 feet", "50 pies"], ["1 mile", "1 milla"]])
    ]
  },
  {
    id: "e_crash", ref: "p. 77",
    t: { es: "Si tienes un choque", en: "After a crash" },
    rule: {
      es: "Si tienes un choque con muertos, heridos o daños, la ley te obliga a parar, dar tus datos y prestar ayuda a los heridos. Para y llama al 911, a *FHP (*347) o a la policía local; si hay heridos, muertos o daños aparentes de $2,000 o más, debes avisar a la policía de inmediato. Enciende las luces de emergencia y, si hay heridos, pide ayuda de inmediato. Si el choque es leve y tu carro bloquea el tráfico, debes moverlo o hacer que lo muevan. Intercambia nombre, dirección, teléfono, placa, licencia y seguro, y toma fotos. Irte del lugar es delito. Si golpeas un carro estacionado sin nadie o una propiedad, debes intentar encontrar al dueño y avisar a la policía; si no encuentras al dueño, deja una nota visible con tu nombre, tus datos de contacto y tu número de placa. Si hubo daños y el choque no requiere un reporte de la policía, debes enviar un reporte escrito a FLHSMV dentro de 10 días.",
      en: "If you are in a crash that results in death, injury or property damage, the law requires you to stop, give information and render aid to anyone injured. Stop and call 911, *FHP (*347) or local law enforcement; if there is injury, death or apparent damage of $2,000 or more, you must notify law enforcement immediately. Turn on hazard lights, and if anyone is hurt, get help immediately. If the crash is minor and your vehicle is blocking traffic, you must move it or have it moved. Exchange name, address, phone number, license plate number, driver license and insurance, and take photos. It is against the law to leave the scene. If you crash into an unattended vehicle or other property, you must make every attempt to locate the owner and notify law enforcement; if you cannot locate the owner, leave a note in a visible place with your name, contact information and license plate number. If the crash results in vehicle or property damage and does not require a law enforcement report, you must make a written report to FLHSMV within 10 days."
    },
    why: { es: "Irte del lugar convierte el choque en un delito, aunque no haya sido tu culpa. Si hubo heridos o muertos, es un delito grave y la licencia se revoca por 3 años como mínimo." },
    sit: { es: "En un estacionamiento rayas la puerta de un carro vacío y nadie te vio. Buscas al dueño en la tienda; como no aparece, dejas una nota visible en el parabrisas con tu nombre, teléfono y placa, avisas a la policía y tomas fotos de la nota y del daño." },
    world: "",
    q: [
      Q4("If you are in a crash that causes injury or property damage, the law requires you to:", "Si tienes un choque con heridos o daños, la ley te obliga a:", [["Stop, give information and render aid", "Parar, dar tus datos y prestar ayuda"], ["Leave quickly before traffic builds up", "Irte rápido antes de que se forme tráfico"], ["Leave if no one is hurt and call your insurance company later", "Irte si no hay heridos y llamar después a tu seguro"], ["Move every injured person into your car right away", "Pasar de inmediato a todos los heridos a tu carro"]]),
      Q4("If a crash causes vehicle or property damage and does not require a law enforcement report, you must make a written report to FLHSMV within:", "Si un choque causa daños y no requiere un reporte de la policía, debes enviar un reporte escrito a FLHSMV dentro de:", [["10 days", "10 días"], ["24 hours", "24 horas"], ["30 days", "30 días"], ["One year", "Un año"]]),
      Q4("You hit an unattended parked car and cannot find the owner. You must:", "Golpeas un carro estacionado sin nadie adentro y no encuentras al dueño. Debes:", [["Leave a note with your name, contact information and license plate number, and notify law enforcement", "Dejar una nota con tu nombre, tus datos de contacto y tu placa, y avisar a la policía"], ["Leave; no one was hurt", "Irte; no hubo heridos"], ["Leave a note, without notifying law enforcement", "Dejar una nota, sin avisar a la policía"], ["Notify law enforcement only if the damage is over $1,000", "Avisar a la policía solo si el daño pasa de $1,000"]])
    ]
  },
  {
    id: "e_water", ref: "p. 80",
    t: { es: "Si el carro cae al agua", en: "Submerged vehicle" },
    rule: {
      es: "Si el carro cae a un estanque, río u otra masa de agua, flota en la superficie apenas entre 30 y 60 segundos. Sal de inmediato y no llames al 911 hasta estar afuera: suéltate el cinturón y baja la ventana antes de que el carro se hunda. Si logras abrir la puerta, el carro se llenará de agua de inmediato. Si no puedes bajar la ventana, intenta romper una ventana lateral a patadas. Si llevas una herramienta de escape para romper vidrios, tenla al alcance.",
      en: "If you crash into a pond, river or other body of water, your vehicle will only float on the surface for 30 to 60 seconds. Get out of the vehicle immediately, and do NOT call 911 until you are out: unbuckle your safety belt and roll the window down before the car sinks. If you are able to open the door, be aware that the car will immediately fill with water. If you are unable to roll the window down, try to kick out a side window. If you keep an escape tool to break a window, be sure it is within reach."
    },
    why: { es: "Cuando el carro empieza a hundirse, la presión del agua dificulta abrir la puerta y los vidrios eléctricos pueden dejar de funcionar. Los segundos que gastes llamando son los que tienes para salir." },
    sit: { es: "Con lluvia fuerte, el carro patina y cae a un canal junto a la vía. No buscas el teléfono: te sueltas el cinturón, bajas la ventana y sales por ella mientras el carro todavía flota. Ya en la orilla, llamas al 911." },
    world: "",
    q: [
      Q4("A vehicle that goes into water will float on the surface for only about:", "Un vehículo que cae al agua flota en la superficie apenas unos:", [["30 to 60 seconds", "30 a 60 segundos"], ["10 minutes", "10 minutos"], ["30 minutes", "30 minutos"], ["It will not float at all", "No flota nada"]]),
      Q4("If your vehicle goes into water, the first thing you should do is:", "Si tu vehículo cae al agua, lo primero que debes hacer es:", [["Unbuckle your safety belt and roll the window down", "Soltarte el cinturón y bajar la ventana"], ["Call 911 from inside the vehicle", "Llamar al 911 desde adentro"], ["Wait for the car to fill with water", "Esperar a que el carro se llene de agua"], ["Turn on the hazard lights and wait", "Encender las luces de emergencia y esperar"]]),
      { en: "True or false: If your vehicle is sinking, you should call 911 before you get out.", es: "Verdadero o falso: si tu vehículo se está hundiendo, debes llamar al 911 antes de salir.", o: TF, a: 1 }
    ]
  }
];

Object.assign(LESSON, {
  e_rain: { hook: { q: "Empieza a llover fuerte y enciendes los limpiaparabrisas. ¿Qué más debes encender?", o: ["Las luces delanteras", "Las luces altas", "Nada más"] }, tip: "Limpiaparabrisas encendidos, luces encendidas. Vía mojada: más despacio. Vía inundada: da la vuelta.", scene: { t: "hwy", items: [["emoji", 150, 62, "🌧️", 64], ["car", 150, 160, 90, "you", "Tú"]] } },
  e_fog: { hook: { q: "Madrugada con niebla espesa: casi no ves la vía. ¿Qué luces pones?", o: ["Las bajas", "Las altas, para ver más lejos", "Solo las de estacionamiento"] }, tip: "Niebla: luces bajas (las de estacionamiento no bastan) y guíate por el borde derecho y las líneas.", scene: { t: "hwy", items: [["emoji", 150, 62, "🌫️", 64], ["car", 90, 160, 90, "you", "Tú"]] } },
  e_night: { hook: { q: "Vas de noche con las luces altas y aparece un carro de frente. ¿Qué haces?", o: ["Cambio a bajas mientras nos cruzamos", "Sigo con las altas: necesito ver", "Le hago cambio de luces para que baje las suyas"] }, tip: "De noche, luces delanteras siempre. Cambia a bajas a 500 pies del que viene y a 300 del de adelante.", scene: { t: "lines", c: "yb", items: [["emoji", 150, 56, "🌙", 54], ["car", 70, 180, 90, "you", "Tú"], ["car", 235, 120, 270, "other"]] }, sceneFull: { t: "lines", c: "yb", items: [["emoji", 60, 56, "🌙", 46], ["car", 70, 180, 90, "you", "Tú"], ["car", 235, 120, 270, "other"], ["txt", 160, 142, "500 pies: bajas"]] } },
  e_animal: { hook: { q: "Un venado salta a la vía a pocos metros y viene una camioneta de frente. ¿Qué haces?", o: ["Freno fuerte y sigo derecho en mi carril", "Giro al otro carril para esquivarlo", "Giro hacia fuera de la vía"] }, tip: "Animal en la vía: si hay tiempo, baja la velocidad, toca el freno y la bocina. Si el choque es inevitable, no des un volantazo: mantén el control y sigue en la vía.", scene: { t: "lines", c: "yb", items: [["car", 60, 180, 90, "you", "Tú"], ["emoji", 170, 192, "🦌", 40], ["car", 245, 120, 270, "other"]] } },
  e_skid: { hook: { q: "Autopista mojada. Sientes el volante liviano y el carro como flotando. ¿Qué haces?", o: ["Suelto el acelerador y mantengo el volante hacia donde quiero ir", "Freno fuerte", "Acelero para salir del agua"] }, tip: "Si patina: quita el pie del acelerador, no frenes si puedes evitarlo y gira las llantas de adelante hacia donde quieres ir.", scene: { t: "hwy", items: [["emoji", 150, 62, "💦", 56], ["car", 150, 152, 108, "you", "Tú"]] } },
  e_blowout: { hook: { q: "A 65 millas por hora oyes un estallido y el carro tira hacia un lado. ¿Qué haces primero?", o: ["Sujeto el volante, suelto el acelerador y no freno", "Freno a fondo", "Me orillo de inmediato con un giro"] }, tip: "Llanta estallada: manos firmes y sin freno al principio. Con el carro bajo control, frena suave y sal del pavimento.", scene: { t: "hwy", items: [["car", 150, 160, 90, "you", "Tú"], ["emoji", 176, 184, "💥", 30]] } },
  e_offroad: { hook: { q: "Te distraes un segundo y las llantas de la derecha se salen del pavimento. ¿Qué haces?", o: ["Suelto el acelerador, sigo derecho y vuelvo despacio", "Giro fuerte a la izquierda para volver ya", "Freno a fondo"] }, tip: "Fuera del pavimento: suelta el acelerador, sigue derecho y frena suave. Vuelve a baja velocidad, con la direccional, cuando la vía esté libre. Sin volantazo.", scene: { t: "hwy", items: [["car", 150, 184, 90, "you", "Tú"]] }, sceneFull: { t: "hwy", items: [["car", 90, 184, 90, "you", "Tú"], ["arrow", "M114,184 H200 Q226,184 246,166", "you"], ["txt", 160, 152, "despacio"]] } },
  e_abs: { hook: { q: "El carro de adelante frena en seco. Tu carro tiene frenos ABS. ¿Cómo frenas?", o: ["Piso con fuerza, no suelto, y giro solo si hay un espacio libre", "Bombeo el freno rápido", "Piso suave para no patinar"] }, tip: "Con ABS: pisa con fuerza y mantén el pedal; gira solo hacia un espacio libre y seguro. Sin ABS, si el carro se desliza: bombea.", scene: { t: "hwy", items: [["car", 80, 160, 90, "you", "Tú"], ["car", 215, 160, 90, "other"]] }, sceneFull: { t: "hwy", items: [["car", 80, 160, 90, "you", "Tú"], ["car", 215, 160, 90, "other"], ["arrow", "M104,160 Q150,160 176,120 H256", "you"], ["txt", 96, 128, "freno con fuerza"]] } },
  e_pedal: { hook: { q: "Vas por la autopista y el acelerador se queda trabado: el carro sigue acelerando. ¿Qué haces primero?", o: ["Quito el pie del acelerador y pongo el carro en neutro", "Apago el motor de inmediato", "Pongo la palanca en P (parqueo)"] }, tip: "Acelerador trabado: pie fuera, neutro, frena sin golpe y lleva el carro a un lugar seguro. Frenos mojados: baja la velocidad y frena suave hasta que respondan.", scene: { t: "hwy", items: [["car", 150, 160, 90, "you", "Tú"], ["emoji", 196, 168, "⚠️", 24]] } },
  e_break: { hook: { q: "En la autopista el carro empieza a fallar, pero todavía rueda. ¿Qué haces?", o: ["Me salgo a la orilla mientras aún tengo impulso", "Sigo en mi carril hasta que se apague", "Paro en el carril y pongo las luces de emergencia"] }, tip: "Carro averiado: cuatro llantas fuera de los carriles y luces de emergencia. Si hay dónde esperar seguros, los pasajeros se bajan por el lado contrario al tráfico.", scene: { t: "hwy", items: [["car", 150, 197, 90, "you", "Tú"], ["emoji", 196, 205, "⚠️", 24]] } },
  e_crash: { hook: { q: "En un estacionamiento rayas un carro vacío. Nadie te vio y no encuentras al dueño. ¿Qué haces?", o: ["Dejo una nota con mi nombre, teléfono y placa, y aviso a la policía", "Me voy: fue un rayón pequeño", "Espero cinco minutos y me voy"] }, tip: "Chocaste: para, ayuda y da tus datos. Si golpeas un carro sin nadie y no encuentras al dueño, deja una nota y avisa a la policía. Sin reporte policial: reporte a FLHSMV en 10 días.", scene: { t: "cross", items: [["car", 170, 196, 0, "you", "Tú"], ["car", 190, 170, 90, "other"], ["emoji", 176, 172, "💥", 30]] } },
  e_water: { hook: { q: "Tu carro cae a un canal y todavía flota. ¿Qué haces primero?", o: ["Me suelto el cinturón y bajo la ventana para salir", "Llamo al 911", "Espero a que se llene de agua para abrir la puerta"] }, tip: "Cinturón, ventana y afuera mientras el carro flota. Al 911 llamas cuando ya estés afuera.", scene: { t: "plain", items: [["emoji", 150, 130, "🚗", 80], ["emoji", 150, 210, "🌊", 90]] } }
});

GLOSSARY.push(
  { m: "me", en: "windshield wipers", es: "limpiaparabrisas", d: "Las plumillas que limpian el vidrio de adelante.", x: "When you turn on your windshield wipers, turn on your headlights." },
  { m: "me", en: "headlights", es: "luces delanteras", d: "Las luces principales del carro, para ver y que te vean.", x: "Use headlights between sunset and sunrise." },
  { m: "me", en: "low beam", es: "luces bajas", d: "Las luces delanteras normales, que alumbran hacia el piso.", x: "Use low beam headlights in fog." },
  { m: "me", en: "parking lights", es: "luces de estacionamiento", d: "Luces pequeñas. No reemplazan las delanteras.", x: "Parking lights are not a substitute for headlights." },
  { m: "me", en: "hydroplaning", es: "hidroplanear", d: "Cuando las llantas flotan sobre el agua y pierden contacto con el piso.", x: "Speeding increases the risk of hydroplaning." },
  { m: "me", en: "tread", es: "labrado de la llanta", d: "Los surcos de la llanta, que sacan el agua.", x: "Tires with bad tread hydroplane more easily." },
  { m: "me", en: "flooded", es: "inundado", d: "Cubierto de agua.", x: "Do not drive through a flooded roadway." },
  { m: "me", en: "fog", es: "niebla", d: "Nube a ras del suelo que no deja ver.", x: "Use low beams in fog." },
  { m: "me", en: "low visibility", es: "poca visibilidad", d: "Cuando se ve poco por niebla, humo o lluvia.", x: "Turn on your headlights in low visibility." },
  { m: "me", en: "sunset", es: "atardecer / puesta del sol", d: "Cuando el sol se oculta.", x: "Headlights are required from sunset to sunrise." },
  { m: "me", en: "sunrise", es: "amanecer / salida del sol", d: "Cuando sale el sol.", x: "Headlights are required from sunset to sunrise." },
  { m: "me", en: "dawn and dusk", es: "amanecer y atardecer", d: "Las horas de poca luz al empezar y al terminar el día.", x: "Animals are most active at dawn and dusk." },
  { m: "me", en: "swerve", es: "dar un volantazo", d: "Girar bruscamente para esquivar algo.", x: "Do not swerve to avoid an animal." },
  { m: "me", en: "collision", es: "choque / colisión", d: "Golpe entre un vehículo y otra cosa.", x: "If a collision is inevitable, do not swerve." },
  { m: "me", en: "skid", es: "patinar / derrapar", d: "Cuando las llantas resbalan y el carro no obedece.", x: "Steer in the direction of the skid." },
  { m: "me", en: "gas pedal", es: "acelerador", d: "El pedal de la derecha.", x: "Take your foot off the gas pedal." },
  { m: "me", en: "brake pedal", es: "pedal del freno", d: "El pedal para frenar.", x: "Press down hard on the brake pedal." },
  { m: "me", en: "pull to one side", es: "jalar hacia un lado", d: "Cuando el carro se desvía solo hacia la izquierda o la derecha, por ejemplo al frenar.", x: "Wet brakes may pull to one side." },
  { m: "me", en: "blowout", es: "estallido de una llanta", d: "Cuando una llanta se revienta de repente.", x: "After a blowout, do not use the brakes." },
  { m: "me", en: "gradually", es: "poco a poco", d: "Sin brusquedad.", x: "Slow down gradually." },
  { m: "me", en: "overcorrection", es: "sobrecorregir", d: "Girar el volante de más al reaccionar.", x: "Overcorrection can cause a rollover crash." },
  { m: "me", en: "anti-lock brakes", es: "frenos antibloqueo (ABS)", d: "Frenos que no dejan que las llantas se bloqueen.", x: "With anti-lock brakes, press hard and hold." },
  { m: "me", en: "pump the brakes", es: "bombear el freno", d: "Pisar y soltar el freno varias veces. Solo en carros sin ABS.", x: "Do not pump the brakes if you have ABS." },
  { m: "me", en: "traction", es: "agarre", d: "Lo que hace que las llantas se sujeten al piso.", x: "When traction is lost, do not brake hard." },
  { m: "me", en: "wet brakes", es: "frenos mojados", d: "Frenos que perdieron fuerza por el agua, por ejemplo después de manejar con lluvia fuerte. Pueden jalar hacia un lado o no frenar.", x: "Wet brakes may pull to one side or may not hold at all." },
  { m: "me", en: "jams", es: "se traba", d: "Cuando una pieza, como el acelerador, se queda atascada y no vuelve a su lugar.", x: "If your gas pedal jams, shift into neutral." },
  { m: "me", en: "neutral", es: "neutro", d: "La posición de la palanca (N) en la que el motor no mueve las ruedas.", x: "Shift into neutral if the gas pedal jams." },
  { m: "me", en: "escape tool", es: "herramienta de escape", d: "Herramienta pequeña para romper un vidrio lateral o cortar el cinturón en una emergencia.", x: "Keep an escape tool within reach." },
  { m: "me", en: "breaks down", es: "se avería / se daña", d: "Cuando el carro deja de funcionar en la vía.", x: "If your vehicle breaks down, move it out of traffic." },
  { m: "me", en: "disabled vehicle", es: "vehículo averiado", d: "Un carro que no puede andar.", x: "Turn on the hazard lights of a disabled vehicle." },
  { m: "me", en: "crash", es: "choque", d: "Accidente de tránsito.", x: "Stay at the scene of a crash." },
  { m: "me", en: "injury", es: "herida / lesión", d: "Daño al cuerpo de una persona.", x: "A crash that results in injury." },
  { m: "me", en: "property damage", es: "daños materiales", d: "Daños a un carro u otra cosa, no a personas.", x: "A crash with property damage must be reported." },
  { m: "me", en: "render aid", es: "prestar ayuda", d: "Ayudar a quien lo necesite.", x: "You must give information and render aid." },
  { m: "me", en: "unattended", es: "sin nadie adentro", d: "Un carro estacionado sin su dueño.", x: "If you hit an unattended vehicle, leave a note." },
  { m: "me", en: "license plate", es: "placa", d: "La matrícula del carro.", x: "Write down the license plate number." },
  { m: "me", en: "leave the scene", es: "irse del lugar del choque", d: "Marcharse sin parar ni dar los datos. Es delito (hit and run).", x: "It is against the law to leave the scene of a crash." },
  { m: "me", en: "unbuckle", es: "soltar el cinturón", d: "Desabrochar el cinturón de seguridad.", x: "Unbuckle your safety belt and get out." },
  { m: "me", en: "sinks", es: "se hunde", d: "Baja hacia el fondo del agua.", x: "Roll the window down before the car sinks." }
);

CONCEPTS.push(...STAGE_E);
MODULES.push({ id: "me", t: { es: "Clima y emergencias", en: "Weather and emergencies" }, intro: "Lluvia, niebla, noche y animales en la vía, y lo que indica el manual cuando algo sale mal: si el carro patina, si estalla una llanta, si se traba el acelerador, si se avería, si chocas o si cae al agua.", ids: STAGE_E.map(c => c.id), stamp: { icon: "⛈️", name: "Mantienes la calma", msg: "Completaste la etapa Clima y emergencias. Repasaste cómo manejar con lluvia, niebla y de noche, y lo que indica el manual ante un derrape, un reventón, un acelerador trabado, una avería, un choque o un vehículo en el agua. Complementa este repaso con el manual oficial vigente." } });
