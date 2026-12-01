// Lo que hace que cada lección NO sea el manual: empieza con una situación y un dibujo,
// y termina con un truco para recordar. Se une a CONCEPTS (contenido.js) por id.
//
// Dibujos: lienzo de 300 x 300. heading: 0 = arriba, 90 = derecha, 180 = abajo, 270 = izquierda.
// items: ["car",x,y,heading,tipo,etiqueta] tipo: you | other | amb | pol | bus
//        ["arrow",path,"you"|"other"]  ["stop",x,y]  ["light",x,y,"g"|"r"]  ["ped",x,y]  ["bike",x,y]  ["txt",x,y,texto]

const LESSON = {
  row: {
    hook: { q: "Usted tiene luz verde. El carro rojo se está pasando su luz roja. ¿Qué hace?", o: ["Freno y lo dejo pasar", "Sigo: yo tengo la verde", "Pito y acelero"] },
    tip: "El derecho de paso se da, no se toma.",
    scene: { t: "cross", items: [["light", 207, 207, "g"], ["car", 170, 238, 0, "you", "Usted"], ["car", 62, 170, 90, "other"], ["arrow", "M84,170 H236", "other"]] }
  },
  fourway: {
    hook: { q: "Usted y el carro rojo paran al mismo tiempo en un pare de cuatro vías. ¿Quién pasa primero?", o: ["El carro rojo: está a mi derecha", "Yo: voy derecho", "El que arranque más rápido"] },
    tip: "Primero en parar, primero en pasar. ¿Empate? Pasa el de la derecha.",
    scene: { t: "cross", items: [["stop", 207, 207], ["stop", 93, 93], ["stop", 207, 93], ["stop", 93, 207], ["car", 170, 238, 0, "you", "Usted"], ["car", 238, 130, 270, "other"], ["arrow", "M216,130 H66", "other"], ["txt", 238, 106, "1.º"], ["arrow", "M170,214 V66", "you"], ["txt", 194, 208, "2.º"]] }
  },
  left: {
    hook: { q: "Luz verde sin flecha. Usted quiere girar a la izquierda y viene un carro de frente. ¿Qué hace?", o: ["Espero a que pase y luego giro", "Giro rápido antes de que llegue", "Giro: él debe frenar por mí"] },
    tip: "Si usted cruza el camino de otro, usted espera.",
    scene: { t: "cross", items: [["light", 207, 207, "g"], ["car", 170, 238, 0, "you", "Usted"], ["arrow", "M170,214 Q170,130 66,130", "you"], ["car", 130, 62, 180, "other"], ["arrow", "M130,84 V236", "other"]] }
  },
  ped: {
    hook: { q: "Usted gira a la derecha con luz verde. Una persona empieza a cruzar la calle a la que usted va a entrar. ¿Quién pasa primero?", o: ["La persona", "Yo, porque tengo verde", "El que llegue primero"] },
    tip: "Peatón en el cruce: él primero. Bastón blanco: alto total.",
    scene: { t: "cross", cw: true, items: [["light", 207, 207, "g"], ["car", 170, 238, 0, "you", "Usted"], ["arrow", "M170,214 Q170,170 190,170", "you"], ["ped", 201, 128], ["arrow", "M201,138 V180", "other"]] }
  },
  round: {
    hook: { q: "Llega a una rotonda. El carro rojo ya viene dando la vuelta. ¿Qué hace?", o: ["Espero y entro cuando haya espacio", "Entro: el que entra tiene prioridad", "Entro rápido para ganarle"] },
    tip: "El que ya está girando, manda. Mire a la izquierda y entre.",
    scene: { t: "round", items: [["car", 84, 150, 180, "other"], ["arrow", "M84,172 A70,70 0 0 0 150,218", "other"], ["car", 170, 262, 0, "you", "Usted"]] }
  },
  emerg: {
    hook: { q: "Oye una sirena y ve una ambulancia detrás de usted. ¿Qué hace?", o: ["Me orillo y paro hasta que pase", "Acelero para no estorbar", "Freno en seco en mi carril"] },
    tip: "Sirena = a la orilla y quieto.",
    scene: { t: "hwy", items: [["car", 52, 160, 90, "amb"], ["car", 150, 160, 90, "you", "Usted"], ["arrow", "M174,160 Q215,160 240,192", "you"]] }
  },
  moveover: {
    hook: { q: "Va por la autopista y ve una patrulla detenida en la orilla con las luces encendidas. ¿Qué hace?", o: ["Me paso al otro carril para dejarle espacio", "Sigo igual: está fuera de mi carril", "Paro detrás de la patrulla"] },
    tip: "Luces en la orilla: un carril de distancia, o 20 millas menos.",
    scene: { t: "hwy", items: [["car", 228, 197, 90, "pol"], ["car", 56, 160, 90, "you", "Usted"], ["arrow", "M80,160 Q125,160 148,120 H262", "you"]] }
  },
  bus: {
    hook: { q: "Un bus escolar para en el sentido contrario con la señal de PARE afuera. Entre los dos sentidos solo hay un carril central pintado. ¿Usted para?", o: ["Sí, paro", "No: el bus va para el otro lado", "Solo bajo la velocidad"] },
    tip: "PARE del bus: paran todos. Solo un muro o un separador ancho lo exime.",
    scene: { t: "road3", items: [["car", 205, 110, 270, "bus"], ["stop", 160, 80], ["ped", 228, 78], ["ped", 244, 82], ["car", 70, 190, 90, "you", "Usted"], ["txt", 118, 194, "✋"]] }
  },
  redturn: {
    hook: { q: "Semáforo en rojo y usted quiere girar a la derecha. No hay letrero que lo prohíba. ¿Qué hace?", o: ["Paro del todo, miro y giro si está libre", "Espero la verde: en rojo nunca se gira", "Giro despacio sin parar"] },
    tip: "En rojo a la derecha: primero cero, luego miro, luego giro.",
    scene: { t: "cross", cw: true, items: [["light", 207, 207, "r"], ["car", 170, 238, 0, "you", "Usted"], ["arrow", "M170,214 Q170,170 236,170", "you"], ["car", 62, 170, 90, "other"], ["arrow", "M84,170 H140", "other"]] }
  },
  drive: {
    hook: { q: "Sale de un estacionamiento. Por la acera viene una bicicleta y por la calle un carro. ¿Quién espera?", o: ["Yo espero a los dos", "La bicicleta me espera a mí", "El carro me deja entrar"] },
    tip: "El que entra a la calle es el invitado: espera.",
    scene: { t: "drive", items: [["car", 150, 232, 0, "you", "Usted"], ["bike", 92, 145], ["arrow", "M106,145 H196", "other"], ["car", 60, 110, 90, "other"], ["arrow", "M84,110 H250", "other"]] }
  }
};

const LEVELS = [[0, "Pasajero"], [40, "Aprendiz"], [180, "Conductor en práctica"], [420, "Conductor seguro"], [700, "Casi listo para el examen"], [1000, "Listo para la calle"]];

const CHEERS = ["¡Muy bien!", "¡Eso es!", "¡Así se hace!", "¡Va por buen camino!", "¡Una menos!"];
