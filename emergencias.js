// Etapa "Clima y emergencias": lluvia, niebla, noche, animales y qué hacer cuando algo sale mal.
// Datos comprobados el 2026-12-01 contra el Official Florida Driver License Handbook, rev. 08/2023 (p. 71-73 y 77-80).
// Textos, ejemplos e ilustraciones propios. Se carga después de compartir.js.

const STAGE_E = [
  {
    id: "e_rain", ref: "p. 72",
    t: { es: "Lluvia", en: "Driving in rain" },
    rule: {
      es: "Si enciendes los limpiaparabrisas, enciende también las luces. Baja la velocidad: la vía se pone resbalosa, sobre todo cuando hace días que no llueve, y se necesita más distancia para frenar. Hidroplanear es cuando el vehículo se desliza sobre una capa delgada de agua que queda entre las llantas y la vía, y las llantas dejan de tocar el piso; el riesgo aumenta con el exceso de velocidad y con llantas gastadas o desinfladas. Si llegas a una calle inundada, no la cruces: da la vuelta y busca otra ruta.",
      en: "When you turn on your windshield wipers, turn on your headlights. Slow down: roads become slick during rainstorms, especially if it has not rained in a while, and wet roads increase your stopping distance. Hydroplaning happens when your vehicle slides on top of a thin layer of water between your tires and the road; speeding and tires with low air pressure or bad tread increase the risk. If you come to a flooded roadway, turn around and find another route. Do not attempt to drive through the water."
    },
    why: { es: "Las primeras lluvias sacan a flote el aceite acumulado en el asfalto. Y en una calle inundada no se sabe qué tan hondo está ni si hay corriente: treinta centímetros de agua en movimiento se llevan un carro." },
    sit: { es: "Tarde de verano en Florida: en dos minutos pasa de sol a aguacero. Limpiaparabrisas, luces, sueltas el acelerador y duplicas la distancia con el de adelante." },
    world: "En Florida llueve fuerte casi todas las tardes de verano. La regla «limpiaparabrisas encendidos, luces encendidas» es ley y sale en el examen.",
    q: [
      Q4("When you turn on your windshield wipers, you must also turn on your:", "Cuando enciendes los limpiaparabrisas, también debes encender:", [["Headlights", "Las luces delanteras"], ["Hazard lights", "Las luces de emergencia"], ["High beams", "Las luces altas"], ["Radio", "El radio"]]),
      Q4("Hydroplaning happens when:", "Hidroplanear ocurre cuando:", [["Your vehicle slides on a thin layer of water between your tires and the road", "El vehículo se desliza sobre una capa de agua entre las llantas y la vía"], ["Your engine gets wet", "El motor se moja"], ["You brake too softly", "Frenas muy suave"], ["Your windshield fogs up", "El parabrisas se empaña"]]),
      Q4("If you come to a flooded roadway, you should:", "Si llegas a una vía inundada, debes:", [["Turn around and find another route", "Dar la vuelta y buscar otra ruta"], ["Drive through quickly", "Cruzarla rápido"], ["Drive through slowly in low gear", "Cruzarla despacio en un cambio bajo"], ["Follow the car ahead", "Seguir al carro de adelante"]])
    ]
  },
  {
    id: "e_fog", ref: "p. 71-72",
    t: { es: "Niebla, humo y poca visibilidad", en: "Low visibility" },
    rule: {
      es: "Con niebla, humo o lluvia fuerte debes encender las luces delanteras, en bajas. Las luces altas rebotan en la niebla y se ve menos. Las luces de estacionamiento no reemplazan las delanteras. Guíate por el borde derecho de la vía o por las líneas del borde y del centro, usa limpiaparabrisas y desempañador, y quita distracciones: apaga el radio y deja el teléfono.",
      en: "In fog, smoke or heavy rain you must turn on your headlights, on low beam. High beams will reflect off the fog and impair visibility even more. Parking lights are not a substitute. Use the right edge of the road or the edge lines and center lines as visual guides, use wipers and defrosters, and eliminate all distractions: turn off the radio and cell phone."
    },
    why: { es: "La niebla son gotas diminutas que devuelven la luz como un espejo. Las luces bajas alumbran hacia el piso, por debajo de la niebla; las altas la iluminan justo frente a tus ojos." },
    sit: { es: "Madrugada con niebla espesa. Tu reflejo es poner las altas «para ver más»: lo que ves es una pared blanca. Vuelves a bajas, bajas la velocidad y sigues la línea blanca de la derecha." },
    world: "",
    q: [
      Q4("When driving in fog, you should use:", "Al manejar con niebla, debes usar:", [["Low beam headlights", "Luces bajas"], ["High beam headlights", "Luces altas"], ["Parking lights only", "Solo luces de estacionamiento"], ["No lights", "Ninguna luz"]]),
      { en: "True or false: Parking lights are an acceptable substitute for headlights in low visibility.", es: "Verdadero o falso: las luces de estacionamiento sirven en vez de las delanteras cuando hay poca visibilidad.", o: TF, a: 1 },
      Q4("In low visibility, what should you use as visual guides?", "Con poca visibilidad, ¿qué debes usar como guía?", [["The right edge of the road, edge lines and center lines", "El borde derecho de la vía y las líneas del borde y del centro"], ["The taillights of the car ahead, followed closely", "Las luces del carro de adelante, yendo pegado"], ["The oncoming headlights", "Las luces de los que vienen de frente"], ["Your phone's map only", "Solo el mapa del teléfono"]])
    ]
  },
  {
    id: "e_night", ref: "p. 73",
    t: { es: "Manejar de noche", en: "Night driving" },
    rule: {
      es: "Las luces delanteras son obligatorias entre el atardecer y el amanecer (desde que se pone el sol hasta que sale). Baja de altas a bajas cuando estés a menos de 500 pies de un carro que viene de frente, y a menos de 300 pies del carro que va adelante. No manejes solo con luces de estacionamiento. No vayas más rápido de lo que alcanzan a alumbrar tus luces, y no mires directo a las luces del que viene: guíate por la línea del carril.",
      en: "Florida law says you must use headlights between the hours of sunset and sunrise. Do not use high beam headlights within 500 feet of an oncoming vehicle, or within 300 feet of the vehicle ahead of you; use low beam headlights. Do not drive using only parking lights. Avoid “over driving” your lights (driving too fast for what you can see), and do not look directly at oncoming headlights; use lane lines as visual guides."
    },
    why: { es: "Las luces altas alumbran unos 450 pies; a 60 millas por hora eso se recorre en cinco segundos. Y encandilar al que viene lo deja a ciegas justo cuando se cruza contigo." },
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
      es: "Si un animal se atraviesa, no des un volantazo hacia el otro carril ni hacia fuera de la vía: eso suele causar un choque peor que golpear al animal. Si tienes tiempo: baja la velocidad, toca el freno y toca la bocina. Si el choque es inevitable, tampoco des un volantazo: mantén el control del carro y sigue en la vía. Los animales salen más al amanecer y al atardecer, y cerca de bosques y agua.",
      en: "If an animal runs in front of your vehicle, do not swerve into oncoming traffic or off the roadway to avoid hitting it: this can result in a more serious crash than a collision with the animal. If you have time: reduce your speed, tap your brakes and sound your horn. If a collision is inevitable, do not swerve; keep your vehicle under control and on the roadway. Animals are most active at dawn and dusk, and near woods and water."
    },
    why: { es: "El instinto es esquivar. Pero un volantazo a velocidad de carretera te manda contra el que viene de frente, contra un árbol o te hace volcar. Un golpe de frente contra un animal, con cinturón, casi siempre se sobrevive." },
    sit: { es: "Sale un venado a veinte metros. Frenas fuerte, sujetas el volante derecho y tocas la bocina. Si lo golpeas, lo golpeas en tu carril. No te vas contra la camioneta que viene de frente." },
    world: "",
    q: [
      Q4("An animal runs in front of your vehicle and a collision is inevitable. You should:", "Un animal se atraviesa y el choque es inevitable. Debes:", [["Not swerve; keep your vehicle under control and on the roadway", "No dar un volantazo; mantener el control y seguir en la vía"], ["Swerve into the other lane", "Girar hacia el otro carril"], ["Swerve off the road", "Girar hacia fuera de la vía"], ["Speed up", "Acelerar"]]),
      Q4("Animals are most active:", "Los animales son más activos:", [["At dawn and dusk", "Al amanecer y al atardecer"], ["At noon", "Al mediodía"], ["Only in summer", "Solo en verano"], ["Only when it rains", "Solo cuando llueve"]]),
      Q4("If you have time to avoid hitting an animal, you should:", "Si tienes tiempo de evitar golpear a un animal, debes:", [["Reduce your speed, tap your brakes and sound your horn", "Bajar la velocidad, tocar el freno y tocar la bocina"], ["Turn off your headlights", "Apagar las luces"], ["Swerve sharply", "Girar bruscamente"], ["Close your eyes and brake", "Cerrar los ojos y frenar"]])
    ]
  },
  {
    id: "e_skid", ref: "p. 79",
    t: { es: "Si el carro patina", en: "Skidding and hydroplaning" },
    rule: {
      es: "Si el carro patina o empieza a flotar sobre el agua: quita el pie del acelerador, no frenes si puedes evitarlo, y gira las llantas de adelante hacia donde quieres que vaya el carro (el manual lo llama girar en la dirección en que patina). Todo suave. Cuando las llantas vuelvan a agarrar, endereza. El riesgo de hidroplanear aumenta con el exceso de velocidad y con llantas gastadas o desinfladas.",
      en: "If your vehicle skids or hydroplanes: take your foot off the gas pedal, do not use your brakes if possible, and turn the vehicle's front tires in the direction you want to go (steer in the direction of the skid). When the tires grip again, straighten out. Speeding and tires with low air pressure or bad tread increase the risk of hydroplaning."
    },
    why: { es: "Patinar es que las llantas perdieron agarre. Frenar les quita el poco que queda; soltar el acelerador deja que vuelvan a rodar y a agarrar. Y el carro va hacia donde apuntan las llantas en cuanto recuperan el piso." },
    sit: { es: "Autopista mojada: sientes el volante liviano, como flotando. No frenas. Sueltas el acelerador, mantienes el volante firme apuntando al frente y esperas un segundo: el carro vuelve a «asentarse»." },
    world: "",
    q: [
      Q4("If your vehicle starts to skid, you should:", "Si tu vehículo empieza a patinar, debes:", [["Take your foot off the gas and steer in the direction you want to go", "Quitar el pie del acelerador y girar hacia donde quieres ir"], ["Brake as hard as you can", "Frenar lo más fuerte posible"], ["Accelerate to regain control", "Acelerar para recuperar el control"], ["Turn the wheel the opposite way and brake", "Girar al lado contrario y frenar"]]),
      { en: "True or false: When your vehicle is skidding, the first thing to do is press the brake pedal hard.", es: "Verdadero o falso: cuando el vehículo patina, lo primero es pisar fuerte el freno.", o: TF, a: 1 },
      Q4("Which of these increases the risk of hydroplaning?", "¿Cuál de estas cosas aumenta el riesgo de hidroplanear?", [["Speeding and tires with low air pressure or bad tread", "El exceso de velocidad y las llantas gastadas o desinfladas"], ["Driving slowly", "Manejar despacio"], ["New tires", "Llantas nuevas"], ["Using your headlights", "Usar las luces"]])
    ]
  },
  {
    id: "e_blowout", ref: "p. 80",
    t: { es: "Si estalla una llanta", en: "Tire blowout" },
    rule: {
      es: "Si estalla una llanta, lo primero es quitar el pie del acelerador y no frenar. Concéntrate en sujetar el volante y mantener el carro derecho. Deja que baje la velocidad poco a poco. Después, cuando ya tengas el control del carro, frena suave y sal por completo del pavimento.",
      en: "If a tire blows out, first take your foot off the gas and do not use the brakes. Concentrate on steering. Slow down gradually. Then brake softly when the car is under control, and pull completely off the pavement."
    },
    why: { es: "Una llanta reventada frena ese lado del carro y lo jala. Si además frenas, lo jala más fuerte y puede hacerlo girar. Dejarlo rodar hasta perder velocidad lo mantiene derecho." },
    sit: { es: "A 65 millas por hora oyes un estallido y el carro tira hacia la derecha. Aprietas el volante con las dos manos, sueltas el acelerador, no tocas el freno. Cuando vas a 30, frenas suave y te sales del todo a la orilla." },
    world: "",
    q: [
      Q4("If you have a tire blowout, the first thing to do is:", "Si te estalla una llanta, lo primero es:", [["Take your foot off the gas and do not use the brakes", "Quitar el pie del acelerador y no frenar"], ["Brake hard", "Frenar fuerte"], ["Speed up", "Acelerar"], ["Turn off the engine", "Apagar el motor"]]),
      Q4("After a blowout, when should you brake?", "Después de que estalla una llanta, ¿cuándo debes frenar?", [["Softly, when the car is under control", "Suave, cuando ya tengas el control del carro"], ["Immediately and hard", "De inmediato y fuerte"], ["Never", "Nunca"], ["Only with the parking brake", "Solo con el freno de mano"]]),
      Q4("Once you have slowed down after a blowout, you should:", "Cuando ya bajaste la velocidad después del estallido, debes:", [["Pull completely off the pavement", "Salirte por completo del pavimento"], ["Stop in your lane", "Parar en tu carril"], ["Keep driving to the next city", "Seguir hasta la próxima ciudad"], ["Stop on a bridge", "Parar en un puente"]])
    ]
  },
  {
    id: "e_offroad", ref: "p. 79",
    t: { es: "Si te sales del pavimento", en: "Wheels off the pavement" },
    rule: {
      es: "Si las llantas de la derecha se salen del pavimento: quita el pie del acelerador, sujeta firme el volante y sigue derecho, frena suave, y vuelve al pavimento despacio cuando la vía esté libre. No des un volantazo para regresar: eso se llama sobrecorregir y puede hacerte volcar o mandarte contra los que vienen de frente.",
      en: "If your right wheels go off the pavement: take your foot off the gas pedal, hold the wheel firmly and steer in a straight line, brake lightly, wait until the road is clear, and turn back onto the pavement at a slow speed. Do not jerk the wheel to get back: overcorrection is excessive steering in reaction to an event, and it can result in a rollover crash or steering into oncoming traffic."
    },
    why: { es: "El borde del pavimento hace de escalón. Si giras fuerte a alta velocidad, la llanta «muerde» el escalón de golpe y el carro sale disparado hacia el otro lado. Despacio, sube sin sobresalto." },
    sit: { es: "Te distraes un segundo y sientes la vibración de la orilla bajo las llantas derechas. No giras el volante. Lo sujetas, sueltas el acelerador, dejas que el carro baje a 30 y entonces regresas con un giro pequeño." },
    world: "",
    q: [
      Q4("If your right wheels go off the pavement, you should:", "Si las llantas derechas se salen del pavimento, debes:", [["Take your foot off the gas, hold the wheel firmly, brake lightly and return at a slow speed", "Quitar el pie del acelerador, sujetar firme el volante, frenar suave y volver despacio"], ["Turn the wheel sharply back onto the road", "Girar el volante con fuerza para volver"], ["Brake as hard as possible", "Frenar lo más fuerte posible"], ["Speed up to climb back", "Acelerar para volver a subir"]]),
      Q4("Overcorrection is:", "Sobrecorregir es:", [["Excessive steering in reaction to an event or loss of control", "Girar el volante de más al reaccionar a algo o al perder el control"], ["Braking too softly", "Frenar muy suave"], ["Driving below the speed limit", "Manejar por debajo del límite"], ["Using both hands on the wheel", "Usar las dos manos en el volante"]]),
      { en: "True or false: If your wheels drop off the pavement, you should jerk the steering wheel to get back on the road immediately.", es: "Verdadero o falso: si las llantas se salen del pavimento, debes dar un volantazo para volver de inmediato.", o: TF, a: 1 }
    ]
  },
  {
    id: "e_abs", ref: "p. 78",
    t: { es: "Frenar en una emergencia", en: "Emergency braking" },
    rule: {
      es: "Casi todos los carros de hoy tienen frenos ABS (antibloqueo). Con ABS, en una emergencia: pisa el freno a fondo, mantenlo pisado y gira el volante para esquivar. Vas a sentir que el pedal vibra: es normal, no lo sueltes. Si sueltas o bombeas el pedal, el ABS deja de funcionar. Solo con frenos convencionales (sin ABS) se bombea el freno cuando se pierde agarre.",
      en: "Most vehicles today have anti-lock brakes (ABS). With ABS, in an emergency: press down hard on the brake pedal, hold it and steer out of danger. If you remove steady pressure from the brake pedal or pump the brakes, the ABS will disengage. Only drivers with conventional brakes should pump the brakes when traction is lost."
    },
    why: { es: "Una llanta bloqueada patina y no obedece al volante. El ABS suelta y aprieta el freno muchas veces por segundo para que las llantas sigan rodando: por eso puedes frenar a fondo y esquivar al mismo tiempo." },
    sit: { es: "El carro de adelante frena en seco. Pisas el freno con todo: el pedal tiembla y hace ruido. No lo sueltas. Miras el espacio libre a la derecha y llevas el carro hacia allá mientras frenas." },
    world: "Quien aprendió en carros sin ABS tiene la costumbre de bombear el freno. Con ABS esa costumbre alarga la frenada.",
    q: [
      Q4("In an emergency, a driver with anti-lock brakes (ABS) should:", "En una emergencia, un conductor con frenos ABS debe:", [["Press down hard on the brake pedal, hold it and steer out of danger", "Pisar el freno a fondo, mantenerlo pisado y esquivar con el volante"], ["Pump the brakes quickly", "Bombear el freno rápido"], ["Release the brake and use the parking brake", "Soltar el freno y usar el freno de mano"], ["Turn off the engine", "Apagar el motor"]]),
      Q4("When traction is lost, drivers with conventional brakes (no ABS) should:", "Cuando se pierde agarre, los conductores con frenos convencionales (sin ABS) deben:", [["Pump the brakes", "Bombear el freno"], ["Hold the brake pedal down hard", "Mantener el freno pisado a fondo"], ["Accelerate", "Acelerar"], ["Shift to reverse", "Poner reversa"]]),
      { en: "True or false: If your vehicle has ABS, you should pump the brake pedal in an emergency.", es: "Verdadero o falso: si tu vehículo tiene ABS, debes bombear el pedal del freno en una emergencia.", o: TF, a: 1 }
    ]
  },
  {
    id: "e_break", ref: "p. 78",
    t: { es: "Si el carro se avería", en: "Breakdowns" },
    rule: {
      es: "Si el carro se avería, muévelo lo antes posible para que las cuatro llantas queden fuera de los carriles. Si se puede, déjalo donde se vea desde 200 pies en cada dirección. Enciende las luces de emergencia. Baja a los pasajeros por el lado contrario al tráfico. Pide ayuda llamando a *FHP (*347) o a la policía.",
      en: "If your vehicle breaks down, you must move it so all four wheels are out of traffic lanes as soon as possible. If possible, park where the disabled vehicle can be seen for 200 feet in each direction. Turn on your hazard lights. Get all passengers out of the car on the side away from traffic. Call *FHP (*347) or law enforcement for assistance."
    },
    why: { es: "Un carro quieto en un carril es invisible para quien viene a 70 millas por hora hasta que ya es tarde. Y la puerta que da a los carriles es la más peligrosa del carro." },
    sit: { es: "En la autopista se enciende el testigo de temperatura y el carro pierde fuerza. No esperas a que se apague: con lo que le queda de impulso te pasas a la orilla, bien adentro. Luces de emergencia, y todos se bajan por la derecha, lejos de los carriles." },
    world: "*FHP (*347) es el número gratuito de la Patrulla de Carreteras de Florida desde el celular. Para emergencias con heridos, 911.",
    q: [
      Q4("If your vehicle breaks down, you must:", "Si tu vehículo se avería, debes:", [["Move it so all four wheels are out of traffic lanes as soon as possible", "Moverlo para que las cuatro llantas queden fuera de los carriles lo antes posible"], ["Leave it in the lane with the hood open", "Dejarlo en el carril con el capó abierto"], ["Stand behind it and wave", "Pararte detrás y hacer señas"], ["Keep trying to start it in the lane", "Seguir intentando encenderlo en el carril"]]),
      Q4("When your vehicle is disabled, passengers should get out:", "Cuando tu vehículo está averiado, los pasajeros deben bajarse:", [["On the side away from traffic", "Por el lado contrario al tráfico"], ["On the side next to traffic", "Por el lado del tráfico"], ["Through the trunk", "Por el baúl"], ["They must stay inside with seat belts off", "Deben quedarse adentro sin cinturón"]]),
      Q4("If possible, park a disabled vehicle where it can be seen for how many feet in each direction?", "Si es posible, ¿desde cuántos pies en cada dirección debe poder verse el vehículo averiado?", [["200 feet", "200 pies"], ["20 feet", "20 pies"], ["50 feet", "50 pies"], ["1 mile", "1 milla"]])
    ]
  },
  {
    id: "e_crash", ref: "p. 77",
    t: { es: "Si tienes un choque", en: "After a crash" },
    rule: {
      es: "Si chocas y hay muertos, heridos o daños, la ley te obliga a parar, dar tus datos y ayudar. Para y llama al 911 o a *FHP (*347), enciende las luces de emergencia y pide ayuda de inmediato si hay heridos. Si el choque es leve y tu carro estorba, muévelo. Intercambia nombre, dirección, teléfono, placa, licencia y seguro, y toma fotos. Irse del lugar es delito. Si golpeas un carro estacionado y no encuentras al dueño, deja una nota con tu nombre, contacto y placa, y avisa a la policía. Si hubo daños y la policía no hizo reporte, debes reportarlo por escrito a FLHSMV dentro de 10 días.",
      en: "If you are in a crash that results in death, injury or property damage, the law requires you to stop, give information and render aid. Stop and call 911 or *FHP (*347), turn on hazard lights, and get help immediately if anyone is hurt. If the crash is minor and your vehicle is blocking traffic, you must move it. Exchange name, address, phone number, license plate number, driver license and insurance, and take photos. It is against the law to leave the scene. If you hit an unattended vehicle and cannot locate the owner, leave a note with your name, contact information and license plate number, and notify law enforcement. If there was damage and no law enforcement report, you must make a written report to FLHSMV within 10 days."
    },
    why: { es: "Un choque sin heridos es un problema de seguros. Irse lo convierte en un delito, aunque el choque no haya sido tu culpa. Y si hubo heridos o muertos, es un delito grave: puedes perder la licencia por 3 años como mínimo." },
    sit: { es: "En un estacionamiento rayas la puerta de un carro vacío. Nadie te vio. Buscas al dueño en la tienda; como no aparece, dejas una nota en el parabrisas con tu nombre, teléfono y placa, avisas a la policía y tomas una foto de la nota y del daño." },
    world: "En muchos países, si no hay heridos, cada uno se va y «se arregla después». Aquí irse sin dejar tus datos se llama hit and run y es delito.",
    q: [
      Q4("If you are in a crash that causes injury or property damage, the law requires you to:", "Si tienes un choque con heridos o daños, la ley te obliga a:", [["Stop, give information and render aid", "Parar, dar tus datos y ayudar"], ["Leave quickly before traffic builds up", "Irte rápido antes de que se forme tráfico"], ["Wait at home for a call", "Esperar en casa a que te llamen"], ["Move the injured person to your car", "Pasar al herido a tu carro"]]),
      Q4("If a crash causes property damage and no law enforcement report is made, you must make a written report to FLHSMV within:", "Si un choque causa daños y la policía no hace reporte, debes reportarlo por escrito a FLHSMV dentro de:", [["10 days", "10 días"], ["24 hours", "24 horas"], ["30 days", "30 días"], ["One year", "Un año"]]),
      Q4("You hit an unattended parked car and cannot find the owner. You must:", "Golpeas un carro estacionado sin nadie adentro y no encuentras al dueño. Debes:", [["Leave a note with your name, contact information and license plate number, and notify law enforcement", "Dejar una nota con tu nombre, contacto y placa, y avisar a la policía"], ["Leave; no one was hurt", "Irte; no hubo heridos"], ["Wait one minute and then leave", "Esperar un minuto e irte"], ["Move the other car", "Mover el otro carro"]])
    ]
  },
  {
    id: "e_water", ref: "p. 80",
    t: { es: "Si el carro cae al agua", en: "Submerged vehicle" },
    rule: {
      es: "Si el carro cae a un canal, lago o río, flota apenas entre 30 y 60 segundos. Sal de inmediato: suéltate el cinturón, baja la ventana antes de que el carro se hunda y sal por ahí. Si la ventana no baja, rompe una ventana de los lados (no el parabrisas). No llames al 911 hasta estar afuera.",
      en: "If you crash into a pond, river or other body of water, your vehicle will only float on the surface for 30 to 60 seconds. Get out of the vehicle immediately: unbuckle your safety belt and roll the window down before the car sinks. If you are unable to roll the window down, try to kick out a side window. Do NOT call 911 until you are out of the vehicle."
    },
    why: { es: "Con el carro medio hundido, la presión del agua no deja abrir la puerta y los vidrios eléctricos dejan de funcionar. Los segundos que gastes llamando son los que tenías para salir." },
    sit: { es: "Lluvia fuerte, patinas y caes a un canal al lado de la vía. No buscas el teléfono. Cinturón, botón de la ventana, y sales por la ventana mientras el carro todavía flota. Desde la orilla llamas al 911." },
    world: "Florida está llena de canales y lagunas pegados a las vías. Por eso esta lección sale en el manual y en el examen.",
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
  e_animal: { hook: { q: "Un venado salta a la vía a pocos metros y viene una camioneta de frente. ¿Qué haces?", o: ["Freno fuerte y sigo derecho en mi carril", "Giro al otro carril para esquivarlo", "Giro hacia fuera de la vía"] }, tip: "Frena y sigue derecho: el volantazo es peor que el golpe. Salen más al amanecer y al atardecer.", scene: { t: "lines", c: "yb", items: [["car", 60, 180, 90, "you", "Tú"], ["emoji", 170, 192, "🦌", 40], ["car", 245, 120, 270, "other"]] } },
  e_skid: { hook: { q: "Autopista mojada. Sientes el volante liviano y el carro como flotando. ¿Qué haces?", o: ["Suelto el acelerador y mantengo el volante hacia donde quiero ir", "Freno fuerte", "Acelero para salir del agua"] }, tip: "Si patina: quita el pie del acelerador, no frenes y gira hacia donde quieres ir.", scene: { t: "hwy", items: [["emoji", 150, 62, "💦", 56], ["car", 150, 152, 108, "you", "Tú"]] } },
  e_blowout: { hook: { q: "A 65 millas por hora oyes un estallido y el carro tira hacia un lado. ¿Qué haces primero?", o: ["Sujeto el volante, suelto el acelerador y no freno", "Freno a fondo", "Me orillo de inmediato con un giro"] }, tip: "Llanta estallada: manos firmes y sin freno al principio. Con el carro bajo control, frena suave y sal del pavimento.", scene: { t: "hwy", items: [["car", 150, 160, 90, "you", "Tú"], ["emoji", 176, 184, "💥", 30]] } },
  e_offroad: { hook: { q: "Te distraes un segundo y las llantas de la derecha se salen del pavimento. ¿Qué haces?", o: ["Suelto el acelerador, sigo derecho y vuelvo despacio", "Giro fuerte a la izquierda para volver ya", "Freno a fondo"] }, tip: "Fuera del pavimento: sigue derecho, frena suave y vuelve despacio. Sin volantazo.", scene: { t: "hwy", items: [["car", 150, 184, 90, "you", "Tú"]] }, sceneFull: { t: "hwy", items: [["car", 90, 184, 90, "you", "Tú"], ["arrow", "M114,184 H200 Q226,184 246,166", "you"], ["txt", 160, 152, "despacio"]] } },
  e_abs: { hook: { q: "El carro de adelante frena en seco. Tu carro tiene frenos ABS. ¿Cómo frenas?", o: ["Piso a fondo, no suelto, y esquivo con el volante", "Bombeo el freno rápido", "Piso suave para no patinar"] }, tip: "Con ABS: pisa a fondo, mantén y esquiva. Sin ABS: bombea.", scene: { t: "hwy", items: [["car", 80, 160, 90, "you", "Tú"], ["car", 215, 160, 90, "other"]] }, sceneFull: { t: "hwy", items: [["car", 80, 160, 90, "you", "Tú"], ["car", 215, 160, 90, "other"], ["arrow", "M104,160 Q150,160 176,120 H256", "you"], ["txt", 96, 128, "freno a fondo"]] } },
  e_break: { hook: { q: "En la autopista el carro empieza a fallar, pero todavía rueda. ¿Qué haces?", o: ["Me salgo a la orilla mientras aún tengo impulso", "Sigo en mi carril hasta que se apague", "Paro en el carril y pongo las luces de emergencia"] }, tip: "Carro averiado: cuatro llantas fuera de los carriles, luces de emergencia y todos se bajan por el lado contrario al tráfico.", scene: { t: "hwy", items: [["car", 150, 197, 90, "you", "Tú"], ["emoji", 196, 205, "⚠️", 24]] } },
  e_crash: { hook: { q: "En un estacionamiento rayas un carro vacío. Nadie te vio y no encuentras al dueño. ¿Qué haces?", o: ["Dejo una nota con mi nombre, teléfono y placa, y aviso a la policía", "Me voy: fue un rayón pequeño", "Espero cinco minutos y me voy"] }, tip: "Chocaste: para, ayuda y da tus datos. No te vayas sin dejarlos: si no encuentras al dueño, deja una nota y avisa a la policía.", scene: { t: "cross", items: [["car", 170, 196, 0, "you", "Tú"], ["car", 190, 170, 90, "other"], ["emoji", 176, 172, "💥", 30]] } },
  e_water: { hook: { q: "Tu carro cae a un canal y todavía flota. ¿Qué haces primero?", o: ["Me suelto el cinturón y bajo la ventana para salir", "Llamo al 911", "Espero a que se llene de agua para abrir la puerta"] }, tip: "Cinturón, ventana, afuera. El teléfono, después.", scene: { t: "plain", items: [["emoji", 150, 130, "🚗", 80], ["emoji", 150, 210, "🌊", 90]] } }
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
  { m: "me", en: "blowout", es: "estallido de una llanta", d: "Cuando una llanta se revienta de repente.", x: "After a blowout, do not use the brakes." },
  { m: "me", en: "gradually", es: "poco a poco", d: "Sin brusquedad.", x: "Slow down gradually." },
  { m: "me", en: "overcorrection", es: "sobrecorregir", d: "Girar el volante de más al reaccionar.", x: "Overcorrection can cause a rollover crash." },
  { m: "me", en: "anti-lock brakes", es: "frenos antibloqueo (ABS)", d: "Frenos que no dejan que las llantas se bloqueen.", x: "With anti-lock brakes, press hard and hold." },
  { m: "me", en: "pump the brakes", es: "bombear el freno", d: "Pisar y soltar el freno varias veces. Solo en carros sin ABS.", x: "Do not pump the brakes if you have ABS." },
  { m: "me", en: "traction", es: "agarre", d: "Lo que hace que las llantas se sujeten al piso.", x: "When traction is lost, do not brake hard." },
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
MODULES.push({ id: "me", t: { es: "Clima y emergencias", en: "Weather and emergencies" }, intro: "Lluvia, niebla, noche, y qué hacer cuando algo sale mal: patina, estalla una llanta, se avería o choca. Saberlo antes es lo que te deja la cabeza fría.", ids: STAGE_E.map(c => c.id), stamp: { icon: "⛈️", name: "Mantienes la calma", msg: "¡Excelente! Ya sabes qué hacer cuando llueve, cuando no se ve y cuando algo falla. Eso es lo que distingue a un conductor seguro." } });
