/* Spanish text for the 4x4 guide. Same ids as guide-4x4.js; the sequences live only there. */
(function (root) {
  const es = {
    page: {
      h1: "Resuelve el cubo 4×4 en cinco pasos",
      intro: "Primero lo conviertes en un 3×3 grande: reúnes los centros y juntas las aristas por parejas. Después lo resuelves con el método para principiantes que ya conoces.",
      turns: "Las letras mayúsculas giran una capa, como en el 3×3. Las minúsculas giran esa capa junto con la de al lado. Una marca, como en R′, indica el sentido contrario.",
      begin: "Empieza con el cubo resuelto, amarillo arriba y verde al frente. Mézclalo con estos giros y luego resuélvelo a la vez que este cubo. Es largo, así que ve paso a paso.",
      facts: "El 4×4 no tiene centros fijos, y cada arista larga se compone de dos pequeñas. Para eso sirven los tres primeros pasos."
    },
    facts: [
      ["24 centros", "Cuatro en cada lado, de un solo color. Se mueven, así que ningún lado tiene un color fijo hasta que tú lo armas."],
      ["24 aristas", "Dos colores cada una. Van por parejas, y tú juntarás cada pareja para formar una arista larga."],
      ["8 esquinas", "Tres colores cada una, igual que en el 3×3."]
    ],
    moves: {
      R: ["Lado derecho hacia arriba", "El lado derecho gira alejándose de ti por arriba."],
      "R'": ["Lado derecho hacia abajo", "El lado derecho gira hacia ti."],
      L: ["Lado izquierdo hacia abajo", "El lado izquierdo gira hacia ti."],
      "L'": ["Lado izquierdo hacia arriba", "El lado izquierdo gira alejándose de ti por arriba."],
      r: ["Dos capas de la derecha hacia arriba", "Una letra minúscula mueve dos capas juntas. Algunas guías lo escriben Rw."],
      "r'": ["Dos capas de la derecha hacia abajo", "Las dos capas de la derecha giran hacia ti."],
      l: ["Dos capas de la izquierda hacia abajo", "Las dos capas de la izquierda giran hacia ti."],
      u: ["Dos capas de arriba a la izquierda", "La parte delantera de las dos capas de arriba se mueve a la izquierda."],
      "u'": ["Dos capas de arriba a la derecha", "La parte delantera de las dos capas de arriba se mueve a la derecha."],
      U: ["Capa de arriba a la izquierda", "El borde delantero de la capa de arriba se mueve a la izquierda."],
      "U'": ["Capa de arriba a la derecha", "El borde delantero de la capa de arriba se mueve a la derecha."],
      F: ["Frente en sentido horario", "El frente gira como las agujas del reloj."],
      "F'": ["Frente en sentido antihorario", "El frente gira al revés que las agujas del reloj."],
      x: ["Cubo entero hacia arriba", "No se gira ninguna capa. El frente pasa a ser la cara de arriba."]
    },
    steps: {
      "first-center": {
        name: "Centro blanco", title: "Arma el centro blanco",
        goal: "Cuatro centros blancos juntos en un lado.",
        hold: "El lado que estás armando, arriba.",
        text: ["Reúne los centros blancos arriba, de a pocos. El truco es siempre el mismo: sube el blanco con las dos capas de la derecha, aparta la capa de arriba y vuelve a bajar las capas.",
          "Primero haz una barra de dos, luego otra barra y después júntalas. Gira el frente o la capa de arriba hasta que tu cubo se parezca a una de las imágenes."],
        check: "Un lado tiene cuatro centros blancos. Las aristas y las esquinas todavía no importan.",
        cases: {
          bar: ["Una barra en el frente", "Hay dos centros blancos en la parte derecha del frente. La mitad libre de arriba queda a la izquierda."],
          "single-a": ["Un centro en el frente, arriba a la derecha", "Ya hay tres arriba."],
          "single-b": ["Un centro en el frente, abajo a la derecha", "Ya hay tres arriba."],
          under: ["El blanco está en la cara de abajo", "Las medias vueltas llegan hasta el lado de abajo."]
        }
      },
      "other-centers": {
        name: "Los otros centros", title: "Arma los otros cinco centros",
        goal: "Cada lado tiene cuatro centros iguales.",
        hold: "Primero, el amarillo arriba y el blanco debajo. Después gira el cubo para que el blanco y el amarillo queden a la izquierda y a la derecha.",
        text: ["El amarillo va enfrente del blanco. Ármalo con los mismos giros, ahora con el blanco debajo.",
          "Luego pon el blanco a la izquierda y el amarillo a la derecha. Los otros cuatro lados forman un anillo. Ármalos uno tras otro, siempre con el lado que estás armando arriba. El truco solo cambia la cara de arriba y el frente, así que el blanco y el amarillo están a salvo."],
        tip: "El orden del anillo importa. Con el amarillo arriba y dando la vuelta al cubo hacia la derecha, va verde, naranja, azul, rojo. Si dudas, mira una esquina: muestra cómo se juntan tres lados.",
        check: "Los seis lados tienen cuatro centros iguales, con el blanco frente al amarillo, el verde frente al azul y el naranja frente al rojo.",
        cases: {
          "last-bar": ["Faltan dos lados, una barra en cada uno", "Intercambia las barras entre la cara de arriba y el frente."],
          "last-single": ["Faltan dos lados, un centro en cada uno", "Intercambia un solo centro entre la cara de arriba y el frente."]
        }
      },
      pairs: {
        name: "Juntar aristas", title: "Junta las aristas por parejas",
        goal: "Las doce aristas son parejas del mismo color.",
        hold: "Cualquier lado arriba.",
        text: ["Busca dos aristas con los mismos colores. Girando solo los lados exteriores, lleva una delante a la izquierda y la otra delante a la derecha, a distinta altura.",
          "Los dos giros de letra minúscula las juntan, y los giros de en medio se llevan la pareja terminada y ponen en su lugar una arista sin terminar. Por eso la arista de arriba, entre la cara de arriba y el lado de la pareja terminada, no debe estar terminada todavía."],
        tip: "El giro de letra minúscula del final repara los centros. Si parecen rotos, se te olvidó.",
        check: "Doce aristas largas, cada una con solo dos colores. Todos los centros siguen completos.",
        cases: {
          "join-right": ["Listas para juntar", "Las dos iguales están arriba a la izquierda y abajo a la derecha, y los dos colores del frente son distintos."],
          "join-other": ["Listas para juntar, alturas al revés", "Las dos iguales están abajo a la izquierda y arriba a la derecha, y los dos colores del frente son distintos."],
          flip: ["Los colores miran al lado equivocado", "Si el color del frente es el mismo en las dos, voltea primero la arista de la derecha y luego júntalas."],
          last: ["Solo quedan dos aristas", "Llévalas delante a la izquierda y delante a la derecha. Voltea entre los dos giros de letra minúscula."]
        }
      },
      "like-3x3": {
        name: "Como un 3×3", title: "Resuélvelo como un 3×3",
        goal: "El cubo está resuelto, o se detiene en una de las dos posiciones del paso siguiente.",
        hold: "Amarillo arriba.",
        text: ["Trata cada bloque de cuatro centros como un solo centro y cada pareja como una sola arista. A partir de ahora gira solo los lados exteriores y sigue la guía del 3×3 para principiantes desde la margarita hasta el final.",
          "Pueden aparecer dos posiciones que un 3×3 nunca tiene. No son errores. El paso siguiente las arregla."],
        check: "Resuelto. Si la cruz amarilla o las últimas esquinas no salen, ve al paso siguiente.",
        cases: {
          corner: ["Ejemplo: una esquina blanca", "Los mismos tres giros que en el 3×3."],
          edge: ["Ejemplo: una arista del medio", "La pareja se mueve como una sola arista."]
        }
      },
      special: {
        name: "Dos casos especiales", title: "Arregla los dos casos especiales",
        goal: "El cubo vuelve a comportarse como un 3×3.",
        hold: "Amarillo arriba.",
        text: ["El primero puede aparecer en la cruz amarilla: una o tres aristas amarillas miran hacia arriba. Pon al frente una pareja que no mire hacia arriba, haz la primera secuencia y arma la cruz amarilla como siempre.",
          "El segundo puede aparecer al colocar las últimas esquinas: hay exactamente dos en su sitio y las otras dos tendrían que intercambiarse. Haz la segunda secuencia, vuelve a hacer coincidir las aristas amarillas y continúa."],
        check: "Vuelve al paso del 3×3 en el que estabas y termina el cubo.",
        cases: {
          flip: ["Una pareja está al revés", "Ponla al frente. En el tercer giro el cubo entero se inclina hacia atrás y el frente pasa a estar arriba."],
          swap: ["Dos parejas tienen que intercambiarse", "Esto intercambia las parejas de arriba de delante y de atrás."]
        }
      }
    },
    help: [
      ["Dos centros tienen los vecinos equivocados", "Es posible armar los centros en el orden equivocado. Compáralos con una esquina e intercambia los dos centros completos armándolos de nuevo."],
      ["Se me desarmaron los centros al juntar aristas", "Cada giro de letra minúscula necesita su contrario al final. Deshaz los últimos giros o repara los centros antes de seguir. Las parejas que ya hiciste siguen juntas si usas los giros de los centros con cuidado."],
      ["¿Debo aprender primero el 3×3?", "Sí. Más de la mitad de esta resolución es la de un 3×3, así que el 4×4 es mucho más fácil cuando ya lo conoces."]
    ]
  };
  root.CubeGuideText = root.CubeGuideText || {};
  root.CubeGuideText["4x4"] = { es };
  if (typeof module !== "undefined") module.exports = es;
})(typeof window !== "undefined" ? window : globalThis);
