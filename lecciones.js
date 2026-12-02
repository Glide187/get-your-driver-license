// Lo que hace que cada lección NO sea el manual: empieza con una situación y una ilustración,
// y termina con un truco para recordar. Se une a CONCEPTS (contenido.js) por id.
//
// Ilustraciones: lienzo de 300 x 300. heading: 0 = arriba, 90 = derecha, 180 = abajo, 270 = izquierda.
// items: ["car",x,y,heading,tipo,etiqueta] tipo: you | other | amb | pol | bus
//        ["arrow",path,"you"|"other"]  ["stop",x,y]  ["light",x,y,"g"|"r"]  ["ped",x,y]  ["bike",x,y]  ["txt",x,y,texto]

const LESSON = {
  row: {
    hook: { q: "Tienes luz verde. El carro rojo se está pasando su luz roja. ¿Qué haces?", o: ["Freno y lo dejo pasar", "Sigo: yo tengo la verde", "Toco la bocina y acelero"] },
    tip: "El derecho de paso se cede, no se exige.",
    scene: { t: "cross", items: [["light", 207, 207, "g"], ["car", 170, 238, 0, "you", "Tú"], ["car", 62, 170, 90, "other"], ["arrow", "M84,170 H236", "other"]] }
  },
  fourway: {
    hook: { q: "Tú y el carro rojo paran al mismo tiempo en un pare de cuatro vías. ¿Quién pasa primero?", o: ["El carro rojo: está a mi derecha", "Yo: voy derecho", "El que arranque más rápido"] },
    tip: "Primero en parar, primero en pasar. ¿Empate? Pasa el de la derecha.",
    scene: { t: "cross", items: [["stop", 207, 207], ["stop", 93, 93], ["stop", 207, 93], ["stop", 93, 207], ["car", 170, 238, 0, "you", "Tú"], ["car", 238, 130, 270, "other"], ["arrow", "M216,130 H66", "other"], ["txt", 238, 106, "1.º"], ["arrow", "M170,214 V66", "you"], ["txt", 194, 208, "2.º"]] }
  },
  left: {
    hook: { q: "Luz verde sin flecha. Quieres girar a la izquierda y viene un carro de frente. ¿Qué haces?", o: ["Espero a que pase y luego giro", "Giro rápido antes de que llegue", "Giro: él debe frenar por mí"] },
    tip: "Si cruzas el camino de otro, tú esperas.",
    scene: { t: "cross", items: [["light", 207, 207, "g"], ["car", 170, 238, 0, "you", "Tú"], ["arrow", "M170,214 Q170,130 66,130", "you"], ["car", 130, 62, 180, "other"], ["arrow", "M130,84 V236", "other"]] }
  },
  ped: {
    hook: { q: "Giras a la derecha con luz verde. Una persona empieza a cruzar la calle a la que vas a entrar. ¿Quién pasa primero?", o: ["La persona", "Yo, porque tengo verde", "El que llegue primero"] },
    tip: "Peatón en el cruce peatonal, marcado o no: cédele el paso. Bastón blanco o perro guía: alto completo.",
    scene: { t: "cross", cw: true, items: [["light", 207, 207, "g"], ["car", 170, 238, 0, "you", "Tú"], ["arrow", "M170,214 Q170,170 190,170", "you"], ["ped", 201, 128], ["arrow", "M201,138 V180", "other"]] }
  },
  round: {
    hook: { q: "Llegas a una rotonda. El carro rojo ya circula dentro de ella. ¿Qué haces?", o: ["Espero y entro cuando haya espacio", "Entro: el que entra pasa primero", "Entro rápido antes de que llegue"] },
    tip: "Cede el paso a quien ya circula en la rotonda: mira a la izquierda y entra cuando haya espacio.",
    scene: { t: "round", items: [["car", 84, 150, 180, "other"], ["arrow", "M84,172 A70,70 0 0 0 150,218", "other"], ["car", 170, 262, 0, "you", "Tú"]] }
  },
  emerg: {
    hook: { q: "Oyes una sirena y ves una ambulancia detrás de ti. ¿Qué haces?", o: ["Me orillo y paro hasta que pase", "Acelero para no estorbar", "Freno en seco en mi carril"] },
    tip: "Sirena o luces: oríllate hacia la orilla más cercana y detente. ¿Estás en una intersección? Primero sal de ella.",
    scene: { t: "hwy", items: [["car", 52, 160, 90, "amb"], ["car", 150, 160, 90, "you", "Tú"], ["arrow", "M174,160 Q215,160 240,192", "you"]] }
  },
  moveover: {
    hook: { q: "Vas por la autopista y ves una patrulla detenida en la orilla de la vía con las luces encendidas. ¿Qué haces?", o: ["Me paso al otro carril para dejarle espacio", "Sigo igual: está fuera de mi carril", "Paro detrás de la patrulla"] },
    tip: "Vehículo detenido en la orilla con luces, bengalas, letreros o personas: si es seguro, deja libre el carril de al lado; si no, baja 20 mph por debajo del límite (a 5 mph si el límite es 20 o menos).",
    scene: { t: "hwy", items: [["car", 228, 197, 90, "pol"], ["car", 56, 160, 90, "you", "Tú"], ["arrow", "M80,160 Q125,160 148,120 H262", "you"]] }
  },
  bus: {
    hook: { q: "Un autobús escolar se detiene en el sentido contrario con la señal de PARE extendida. Entre los dos sentidos solo hay un carril central pintado. ¿Te detienes?", o: ["Sí, me detengo", "No: el autobús va para el otro lado", "Solo bajo la velocidad"] },
    tip: "Señal de PARE del autobús: se detienen los dos sentidos. En sentido contrario solo te exime un espacio sin pavimentar de al menos 5 pies, un separador elevado o una barrera física.",
    scene: { t: "road3", items: [["car", 205, 110, 270, "bus"], ["stop", 160, 80], ["ped", 228, 78], ["ped", 244, 82], ["car", 70, 190, 90, "you", "Tú"], ["txt", 118, 194, "✋"]] }
  },
  redturn: {
    hook: { q: "Semáforo en rojo y quieres girar a la derecha. No hay letrero que lo prohíba. ¿Qué haces?", o: ["Me detengo por completo, miro y giro si está libre", "Espero la luz verde: en rojo nunca se gira", "Giro despacio sin detenerme"] },
    tip: "Derecha con luz roja: alto completo, cede el paso y gira solo si ningún letrero lo prohíbe.",
    scene: { t: "cross", cw: true, items: [["light", 207, 207, "r"], ["car", 170, 238, 0, "you", "Tú"], ["arrow", "M170,214 Q170,170 236,170", "you"], ["car", 62, 170, 90, "other"], ["arrow", "M84,170 H140", "other"]] }
  },
  drive: {
    hook: { q: "Sales de un estacionamiento. Por la acera viene una bicicleta y por la calle, un carro. ¿Quién espera?", o: ["Yo espero a los dos", "La bicicleta me espera a mí", "El carro me deja entrar"] },
    tip: "Quien sale a la calle espera: alto antes de la acera y cede el paso a peatones, ciclistas y vehículos.",
    scene: { t: "drive", items: [["car", 150, 232, 0, "you", "Tú"], ["bike", 92, 145], ["arrow", "M106,145 H196", "other"], ["car", 60, 110, 90, "other"], ["arrow", "M84,110 H250", "other"]] }
  }
};

// Niveles por millas (actividad en la app), no por dominio ni por preparación para el examen.
const LEVELS = [[0, "Nivel 1 · Inicio"], [40, "Nivel 2 · Primeros pasos"], [180, "Nivel 3 · Estudio constante"], [420, "Nivel 4 · Buen avance"], [700, "Nivel 5 · Avance sólido"], [1000, "Nivel 6 · Ruta recorrida"]];

const CHEERS = ["Correcto", "Respuesta correcta", "Correcto, bien respondido"];
