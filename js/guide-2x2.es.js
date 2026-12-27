/* Spanish text for the 2x2 guide. Same ids as guide-2x2.js; the sequences live only there. */
(function (root) {
  const es = {
    page: {
      h1: "Resuelve el cubo 2×2 en tres pasos",
      intro: "El cubo pequeño es todo esquinas. Si conoces el método para principiantes del 3×3, ya sabes casi todo lo que hay aquí. Si no, es un buen primer puzle.",
      turns: "Las letras son las mismas que en todos los cubos. La flecha indica hacia dónde se mueve esa mitad si miras el frente. Una marca, como en R′, indica el sentido contrario.",
      begin: "Empieza con el cubo resuelto, amarillo arriba y verde al frente. Mézclalo con estos giros y luego resuélvelo a la vez que este cubo.",
      facts: "Un 2×2 es un 3×3 sin centros ni aristas."
    },
    facts: [["8 esquinas", "No hay nada más. Sin centros ni aristas, todas las piezas tienen tres colores."]],
    moves: {
      R: ["Lado derecho hacia arriba", "El lado derecho gira alejándose de ti por arriba."],
      "R'": ["Lado derecho hacia abajo", "El lado derecho gira hacia ti."],
      L: ["Lado izquierdo hacia abajo", "El lado izquierdo gira hacia ti."],
      "L'": ["Lado izquierdo hacia arriba", "El lado izquierdo gira alejándose de ti por arriba."],
      U: ["Capa de arriba a la izquierda", "El borde delantero de la capa de arriba se mueve a la izquierda."],
      "U'": ["Capa de arriba a la derecha", "El borde delantero de la capa de arriba se mueve a la derecha."],
      D: ["Capa de abajo a la derecha", "El borde delantero de la capa de abajo se mueve a la derecha."],
      "D'": ["Capa de abajo a la izquierda", "El borde delantero de la capa de abajo se mueve a la izquierda."]
    },
    steps: {
      "first-layer": {
        name: "Capa blanca", title: "Arma la capa blanca",
        goal: "La mitad de abajo está terminada.",
        hold: "Elige cualquier esquina que tenga blanco. Gira el cubo hasta que su pegatina blanca quede debajo y deja ahí esa esquina.",
        text: ["No hay centros que te guíen, así que esa primera esquina decide los colores. La siguiente debe tener blanco y compartir con ella otro color, en el lado donde se tocan.",
          "Busca la esquina que corresponde en la mitad de arriba. Gira la capa de arriba hasta que quede justo encima de su hueco, pon el hueco delante a la derecha y mira hacia dónde apunta el blanco."],
        tip: "¿Prefieres aprender una sola secuencia? Repite R U R' U' hasta que la esquina baje con el blanco hacia abajo. Hacen falta cinco rondas como mucho.",
        check: "El blanco está completo debajo y las dos pegatinas inferiores de cada lado coinciden.",
        cases: {
          right: ["El blanco apunta a la derecha", "La pegatina blanca está en el lado derecho."],
          front: ["El blanco te mira a ti", "La pegatina blanca está en el frente."],
          up: ["El blanco mira hacia arriba", "La pegatina blanca está arriba."],
          trapped: ["Esquina atascada abajo", "Está en el hueco equivocado o girada. Sácala y luego usa una de las otras imágenes."]
        }
      },
      "place-top": {
        name: "Colocar esquinas", title: "Lleva las esquinas de arriba a su sitio",
        goal: "Cada esquina está en su sitio, aunque puede estar girada.",
        hold: "Blanco debajo.",
        text: ["Una esquina está en su sitio cuando sus colores, sin contar el amarillo, son los de los dos lados que tiene debajo. No importa si está girada.",
          "Gira la capa de arriba y cuenta cuántas esquinas están en su sitio en cada posición. Si son las cuatro, ve al paso siguiente. Si encuentras una posición con exactamente una, pon esa esquina delante a la derecha y haz los giros de abajo."],
        tip: "¿Ninguna posición tiene exactamente una o las cuatro? Haz los giros una vez desde cualquier lado y vuelve a contar.",
        check: "Las cuatro esquinas de arriba tienen los mismos colores que los lados que hay debajo.",
        cases: {
          one: ["Una esquina está en su sitio", "Mantenla delante a la derecha."],
          two: ["Las esquinas deben ir en el otro sentido", "Los mismos giros, dos rondas."]
        }
      },
      "twist-top": {
        name: "Girar esquinas", title: "Gira las últimas esquinas",
        goal: "El cubo está resuelto.",
        hold: "Blanco debajo. No vuelvas a girar el cubo entero hasta el final.",
        text: ["Girando solo la capa de arriba, lleva delante a la derecha una esquina que no tenga el amarillo hacia arriba. Haz los giros de abajo hasta que su pegatina amarilla mire hacia arriba.",
          "Después gira solo la capa de arriba para traer la siguiente esquina girada a la misma posición, y repite."],
        tip: "A mitad de camino, la mitad de abajo parecerá mezclada. Es normal. Haz siempre la última D, y todo volverá a su sitio al terminar la última esquina.",
        check: "Gira la capa de arriba hasta que los lados coincidan. Resuelto.",
        cases: {
          right: ["El amarillo apunta a la derecha", "Dos rondas de los cuatro giros."],
          front: ["El amarillo te mira a ti", "Cuatro rondas de los cuatro giros."],
          pair: ["Dos esquinas, de principio a fin", "Arregla la primera, gira la capa de arriba, arregla la segunda y deshaz el giro de arriba."]
        }
      }
    },
    help: [
      ["Los colores de mi cubo son distintos", "Guíate por las esquinas de tu propio cubo. Los giros son los mismos sean cuales sean los colores."],
      ["La última esquina no queda bien girada", "Si solo hay una esquina girada, alguien la giró a la fuerza o el cubo se cayó. Gírala a mano hasta que encaje."],
      ["Me perdí a mitad de una secuencia", "Vuelve al último paso en el que la comprobación era correcta y sigue desde ahí."]
    ]
  };
  root.CubeGuideText = root.CubeGuideText || {};
  root.CubeGuideText["2x2"] = { es };
  if (typeof module !== "undefined") module.exports = es;
})(typeof window !== "undefined" ? window : globalThis);
