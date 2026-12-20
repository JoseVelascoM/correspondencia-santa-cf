export const MAX_CARTA_LENGTH = 500;

export const ESTILOS_SANTA = ["Familiar", "Sarcástico", "Emo"] as const;
export type EstiloSanta = (typeof ESTILOS_SANTA)[number];

/**
 * Normaliza un valor de estilo recibido en texto libre o desde Firestore.
 * Devuelve null si el valor no corresponde a un estilo válido.
 */
export function normalizarEstiloSanta(valor: unknown): EstiloSanta | null {
  if (typeof valor !== "string") return null;
  const limpio = valor.trim().toLowerCase();
  if (limpio === "familiar") return "Familiar";
  if (limpio === "sarcástico" || limpio === "sarcastico") return "Sarcástico";
  if (limpio === "emo") return "Emo";
  return null;
}

export interface CartaInput {
  nombre: string;
  ciudad: string;
  carta: string;
  estilo?: EstiloSanta;
}

export interface CartaRecord {
  id: string;
  nombre: string;
  ciudad: string;
  carta?: string;
  estilo?: EstiloSanta;
  respuesta: string;
  createdAt: string;
}

type PlantillaSanta = (input: CartaInput) => string;

const PLANTILLAS_SANTA: PlantillaSanta[] = [
  ({ nombre, ciudad, carta }) =>
    `Querido/a ${nombre},

¡Jo, jo, jo! Tu carta llegó esta mañana al taller del Polo Norte cubierta de escarcha y buenos deseos desde ${ciudad}. Los elfos de la sala de correo la leyeron con una gran sonrisa y enseguida la pusieron en mi escritorio junto a una taza de chocolate caliente.

Muchas gracias por tomarte el tiempo de escribirme y compartir tus palabras ("${resumirExtracto(carta)}"). Mientras Rodolfo ilumina la pista nevada con su nariz brillante y revisamos las riendas del trineo, guardaré tu mensaje en mi libro especial de Nochebuena.

Con todo mi cariño desde el Polo Norte,`,

  ({ nombre, ciudad }) =>
    `Estimado/a ${nombre},

¡Qué alegría recibir noticias tuyas desde ${ciudad}! Aquí en el Polo Norte la nieve cae suavemente sobre los tejados del taller y los elfos trabajan entre villancicos y olor a canela.

Agradezco de corazón tu carta y el cariño que pusiste en cada línea. Ya le conté a Rodolfo sobre tu mensaje mientras ensayamos el vuelo del trineo sobre los cielos de invierno, y ambos coincidimos en que personas como tú mantienen viva la magia de la Navidad.

Que la calidez y la alegría iluminen tu hogar en ${ciudad}.

Con afecto invernal,`,

  ({ nombre, ciudad }) =>
    `Mi querido/a ${nombre},

Acabo de abrir tu sobre llegado por correo aéreo directo hasta el Polo Norte desde ${ciudad}, y no sabes cuánto me emocionó leerte. Muchas gracias por escribirme con tanta sinceridad.

Los elfos encuadernadores ya anotaron tu nombre en el pergamino dorado de este año, y Rodolfo —que hoy estuvo practicando giros veloces con el trineo— asintió contento cuando le leí tus líneas. Sigue cultivando esa bondad y entusiasmo que hacen brillar cada rincón de ${ciudad}.

Nos vemos muy pronto bajo las estrellas de Nochebuena.

Un abrazo gigante,`,

  ({ nombre, ciudad, carta }) =>
    `Hola, ${nombre}:

¡Jo, jo, jo! Tu carta viajó por vientos del norte desde ${ciudad} hasta llegar intacta a nuestro buzón central. Gracias por confiarme tus deseos y contarme lo que llevas en el corazón ("${resumirExtracto(carta)}").

En el taller, los elfos carpinteros y empaquetadores hicieron una pausa para celebrar tu mensaje, mientras yo terminaba de pulir los cascabeles del trineo. Prometo que en nuestra ruta nocturna junto a Rodolfo miraremos con especial cariño hacia las luces de ${ciudad}.

Felices fiestas y un abrazo cálido,`,

  ({ nombre, ciudad }) =>
    `Querido/a ${nombre} de ${ciudad},

Gracias por enviarme esta hermosa carta. Cada palabra que llega desde ${ciudad} nos recuerda por qué el trabajo en el taller del Polo Norte es el más bonito del mundo.

Hoy los elfos me ayudaron a ordenar el correo especial y tu carta quedó en lo más alto de la pila de respuestas urgentes. Rodolfo ya está descansando junto al trineo para el gran viaje, y yo me aseguro de que nunca falten buenos deseos, esperanza y motivos para sonreír en tu hogar.

Con la magia de la Navidad,`,
];

function resumirExtracto(texto: string): string {
  const limpio = texto.replace(/\s+/g, " ").trim();
  if (limpio.length <= 72) {
    return limpio;
  }
  return `${limpio.slice(0, 69).trimEnd()}...`;
}

/**
 * Genera una respuesta cálida y festiva de Santa Claus en español.
 *
 * Diseñada como función pura y desacoplada para poder reemplazarse en el futuro
 * por una llamada asíncrona a un modelo de IA sin alterar la API ni la UI.
 */
export function generarRespuesta({ nombre, ciudad, carta }: CartaInput): string {
  const semilla = `${nombre.trim()}:${ciudad.trim()}:${carta.trim()}`;
  let hash = 0;
  for (let i = 0; i < semilla.length; i += 1) {
    hash = (hash * 31 + semilla.charCodeAt(i)) >>> 0;
  }

  const indice = hash % PLANTILLAS_SANTA.length;
  return PLANTILLAS_SANTA[indice]({
    nombre: nombre.trim(),
    ciudad: ciudad.trim(),
    carta: carta.trim(),
  });
}
