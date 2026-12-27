/* Spanish text for the Megaminx guide. Same ids as guide-megaminx.js; the sequences live only there. */
(function (root) {
  const es = {
    page: {
      h1: "Resuelve el Megaminx en nueve pasos",
      intro: "Doce lados parecen muchos, pero casi todo funciona como en un 3×3. Empiezas con una estrella blanca y vas subiendo hasta el lado gris. Hace falta más paciencia que ideas nuevas.",
      turns: "Las letras significan lo mismo que en un cubo, pero cada giro es un quinto de vuelta. Una marca, como en R′, indica el sentido contrario. DR es el lado de abajo, entre el frente y la derecha.",
      begin: "Empieza con el Megaminx resuelto, gris arriba y celeste al frente. Mézclalo con estos giros y luego resuélvelo a la vez que este. Es largo, así que descansa entre pasos.",
      facts: "Los mismos tres tipos que en un 3×3, solo que hay más."
    },
    facts: [
      ["12 centros", "Un solo color cada uno. Nunca cambian de sitio, así que cada uno te dice el color de su lado."],
      ["30 aristas", "Dos colores cada una, como en un 3×3."],
      ["20 esquinas", "Tres colores cada una, como en un 3×3."]
    ],
    moves: {
      R: ["Lado derecho hacia arriba", "El lado derecho gira un quinto de vuelta, alejándose de ti."],
      "R'": ["Lado derecho hacia abajo", "El lado derecho gira un quinto de vuelta, hacia ti."],
      L: ["Lado izquierdo hacia abajo", "El lado izquierdo gira un quinto de vuelta, hacia ti."],
      "L'": ["Lado izquierdo hacia arriba", "El lado izquierdo gira un quinto de vuelta, alejándose de ti."],
      U: ["Capa de arriba a la izquierda", "El borde delantero de la capa de arriba se mueve a la izquierda."],
      "U'": ["Capa de arriba a la derecha", "El borde delantero de la capa de arriba se mueve a la derecha."],
      F: ["Frente en sentido horario", "El frente gira como las agujas del reloj."],
      "F'": ["Frente en sentido antihorario", "El frente gira al revés que las agujas del reloj."],
      DR: ["Abajo a la derecha, sentido horario", "El lado que está debajo del frente y del lado derecho."],
      "DR'": ["Abajo a la derecha, sentido antihorario", "El mismo lado, en el otro sentido."],
      U2: ["Capa de arriba a la izquierda, dos pasos", "En este puzle el sentido importa también cuando hay un 2."],
      y: ["Todo el puzle a la izquierda", "No se gira ninguna capa. El lado derecho pasa a ser el frente."]
    },
    steps: {
      star: {
        name: "Estrella blanca", title: "Haz la estrella blanca",
        goal: "Cinco aristas blancas alrededor del centro blanco, cada una del color del lado que toca.",
        hold: "Blanco abajo a la derecha, mirando hacia ti. El lado cuya arista necesitas, al frente.",
        text: ["Es otra vez la cruz blanca, pero con cinco brazos. Busca la arista con blanco y el color del frente. Gira los lados que no tengan aristas blancas terminadas para traerla al frente.",
          "Después gira el frente hasta que la arista llegue junto al blanco. Una de las imágenes muestra cómo."],
        check: "Una estrella blanca, y cada brazo tiene el mismo color que el lado que toca.",
        cases: {
          right: ["A la derecha del frente, blanco a la derecha", "Un giro la baja."],
          top: ["Arriba, con el blanco hacia arriba", "Dos giros en el mismo sentido."],
          flipped: ["Arriba, con el blanco hacia ti", "Primero apártala, para que caiga bien orientada."]
        }
      },
      "white-corners": {
        name: "Esquinas blancas", title: "Coloca las esquinas blancas",
        goal: "El lado blanco está terminado, con la primera fila a su alrededor.",
        hold: "Blanco abajo a la derecha. El hueco está donde se juntan el frente, el lado derecho y el blanco.",
        text: ["Busca la esquina con blanco y los colores del frente y del lado derecho. Llévala a la esquina donde se juntan la capa de arriba, el frente y la derecha, justo encima de su hueco. Puedes girar todos los lados que no tengan piezas terminadas.",
          "Los giros son exactamente los que ya conoces del 3×3."],
        tip: "¿La esquina está atascada en otro hueco? Pon ese hueco en la misma posición, haz R U R' una vez y saldrá.",
        check: "El lado blanco está completo, y cada lado vecino tiene una fila entera de su color.",
        cases: {
          right: ["El blanco apunta a la derecha", "La pegatina blanca está en el lado derecho."],
          front: ["El blanco te mira a ti", "La pegatina blanca está en el frente."],
          up: ["El blanco mira hacia arriba", "La pegatina blanca está arriba."]
        }
      },
      "second-edges": {
        name: "Aristas de abajo", title: "Llena las cinco aristas de abajo",
        goal: "Los cinco lados que rodean el blanco están unidos por sus aristas.",
        hold: "Blanco abajo a la derecha. El hueco está entre el frente y el lado derecho.",
        text: ["Busca la arista con los colores del frente y del lado derecho y llévala a la capa de arriba. Luego usa las mismas secuencias que en la capa central del 3×3."],
        tip: "¿La arista está atascada en otro hueco, o al revés en el suyo? Pon ese hueco en la misma posición y haz una de las secuencias. La arista sale hacia arriba.",
        check: "Entre cada dos lados vecinos del blanco, la arista coincide con ambos.",
        cases: {
          "from-front": ["La arista está encima del frente", "Su pegatina delantera coincide con el frente. Va a la derecha."],
          "from-right": ["La arista está encima del lado derecho", "Su pegatina lateral coincide con el lado derecho. Va al frente."]
        }
      },
      blocks: {
        name: "Bloques de abajo", title: "Arma los cinco bloques de abajo",
        goal: "En cada uno de los cinco lados superiores, la esquina de abajo y sus dos aristas están en su sitio.",
        hold: "Blanco debajo, gris arriba. El lado en el que trabajas, al frente.",
        text: ["El frente sigue libre, así que úsalo como una rueda. Su bloque tiene tres piezas: una arista abajo a la izquierda, una esquina abajo y una arista abajo a la derecha.",
          "Coloca primero la arista de abajo a la izquierda girando el frente. Luego gira el frente un paso en sentido antihorario. El hueco de la esquina y la otra arista queda a la derecha, donde ya sabes qué hacer. Coloca las dos y devuelve el frente a su posición."],
        tip: "Lleva primero las piezas arriba. Las que están en otros lados sin terminar suben girando esos lados, y una secuencia hecha en el hueco de la derecha saca la pieza que esté atascada ahí.",
        check: "Los cinco bloques están terminados. Todo lo que está por debajo de la mitad está listo.",
        cases: {
          edge: ["Primera arista, con el color del frente delante", "Dos giros la llevan abajo a la izquierda."],
          "edge-flipped": ["Primera arista, con el color del frente arriba", "Dale la vuelta mientras baja."],
          corner: ["La esquina", "Gira el frente, coloca la esquina y devuelve el frente."],
          "edge-two": ["La segunda arista", "Gira el frente, coloca la arista y devuelve el frente."]
        }
      },
      sides: {
        name: "Lados de arriba", title: "Termina los lados de arriba",
        goal: "Solo quedan el lado gris y la fila que lo rodea.",
        hold: "Gris arriba. El hueco está entre el frente y el lado derecho.",
        text: ["Ahora la capa de arriba funciona como la última capa de un 3×3 mientras llenas las dos filas de debajo. Coloca primero la esquina y luego la arista que va encima. Gira el puzle y llena el hueco siguiente.",
          "Hazlo cinco veces."],
        tip: "¿Una pieza que necesitas está atascada en otro hueco? Pon ese hueco delante a la derecha. R U R' saca una esquina, y cualquiera de las secuencias de aristas saca una arista.",
        check: "Todos los lados están completos menos su fila superior.",
        cases: {
          "corner-right": ["Esquina, el color de abajo apunta a la derecha", "Tres giros la meten."],
          "corner-front": ["Esquina, el color de abajo te mira a ti", "La posición simétrica."],
          "corner-up": ["Esquina, el color de abajo mira hacia arriba", "El camino largo."],
          "edge-right": ["La arista va a la derecha", "Su pegatina delantera coincide con el frente."],
          "edge-front": ["La arista va al frente", "Su pegatina lateral coincide con el lado derecho."]
        }
      },
      "gray-star": {
        name: "Estrella gris", title: "Haz la estrella gris",
        goal: "Las cinco aristas de arriba muestran el gris hacia arriba.",
        hold: "Gris arriba.",
        text: ["Mira solo las aristas de arriba. O las cinco muestran el gris, o hay dos o cuatro que no. Busca la imagen que corresponde y haz los giros una vez."],
        check: "Una estrella gris arriba. Los colores laterales quizá no coincidan todavía.",
        cases: {
          next: ["Dos mal, una junto a la otra", "Ponlas al frente y a la derecha."],
          apart: ["Dos mal, con una en medio", "Ponlas al frente y atrás a la derecha."],
          four: ["Cuatro mal", "Pon la buena atrás a la izquierda."]
        }
      },
      "gray-edges": {
        name: "Aristas grises", title: "Haz coincidir las aristas grises",
        goal: "Cada brazo de la estrella gris coincide con el lado de debajo.",
        hold: "Estrella gris arriba.",
        text: ["Gira despacio la capa de arriba y busca una posición en la que dos aristas contiguas coincidan con sus lados. Pon esas dos al frente y a la izquierda. Los giros mueven las otras tres en círculo."],
        tip: "¿No hay ninguna posición así? Haz los giros una vez desde cualquier lado y vuelve a mirar.",
        check: "Las cinco aristas coinciden con sus lados.",
        cases: {
          once: ["Dos coinciden, una junto a la otra", "Ponlas al frente y a la izquierda."],
          twice: ["¿No quedan bien tras una ronda?", "Los mismos giros, dos rondas."]
        }
      },
      "gray-corners": {
        name: "Colocar esquinas", title: "Lleva las esquinas grises a su sitio",
        goal: "Cada esquina está en su sitio, aunque puede estar girada.",
        hold: "Estrella gris arriba.",
        text: ["Una esquina está en su sitio cuando tiene los colores de los lados que la rodean, aunque esté girada. Busca dos esquinas contiguas que estén en su sitio y ponlas atrás y atrás a la izquierda.",
          "Los giros mueven las otras tres en círculo."],
        tip: "¿No hay dos contiguas en su sitio? Haz los giros una vez desde cualquier lado y vuelve a mirar. Quizá tengas que repetirlo.",
        check: "Las cinco esquinas tienen los mismos colores que los lados que las rodean.",
        cases: {
          one: ["Dos están en su sitio", "Mantenlas atrás y atrás a la izquierda."],
          two: ["¿No quedan bien tras una ronda?", "Los mismos giros, dos rondas."]
        }
      },
      "gray-twist": {
        name: "Girar esquinas", title: "Gira las últimas esquinas",
        goal: "El Megaminx está resuelto.",
        hold: "Gris arriba. Elige un lado como frente y no vuelvas a girar el puzle entero.",
        text: ["Girando solo la capa de arriba, lleva delante a la derecha una esquina que no tenga el gris hacia arriba. Haz los giros de abajo hasta que el gris mire hacia arriba.",
          "Después gira solo la capa de arriba para traer la siguiente esquina girada a la misma posición, y repite."],
        tip: "A mitad de camino, la parte de abajo parecerá mezclada. Es normal. Haz siempre la última DR, y todo volverá a su sitio al terminar la última esquina.",
        check: "Gira la capa de arriba hasta que los lados coincidan. Resuelto.",
        cases: {
          right: ["El gris apunta a la derecha", "Dos rondas de los cuatro giros."],
          front: ["El gris te mira a ti", "Cuatro rondas de los cuatro giros."]
        }
      }
    },
    help: [
      ["Mis colores están en otros sitios", "Cambia según la marca, y algunas tienen lados negros o beige. Empieza por el lado que quieras. Los giros son los mismos."],
      ["Tardo una eternidad", "Es normal al principio. El Megaminx tiene 50 piezas móviles, pero solo los pasos de los bloques de abajo son realmente nuevos. Descansa al terminar un paso."],
      ["Al final hay una arista volteada", "Eso no puede pasar en un puzle bien montado. Saca una arista, dale la vuelta y ponla de nuevo."]
    ]
  };
  root.CubeGuideText = root.CubeGuideText || {};
  root.CubeGuideText.megaminx = { es };
  if (typeof module !== "undefined") module.exports = es;
})(typeof window !== "undefined" ? window : globalThis);
