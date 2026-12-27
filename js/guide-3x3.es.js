/* Spanish text for the 3x3 guide. Same ids as guide-3x3.js; the sequences live only there. */
(function (root) {
  const es = {
    page: {
      h1: "Resuelve el cubo 3×3 en ocho pasos",
      intro: "No necesitas matemáticas ni buena memoria. Aprende unos pocos giros y arma el cubo capa por capa. En cada paso hay un cubo en movimiento que puedes pausar y seguir.",
      turns: "Cada letra es un cuarto de vuelta de un lado. La flecha indica hacia dónde se mueve esa capa si miras el frente. Las letras vienen del inglés y son las mismas en todo el mundo. Una marca, como en R′, indica el sentido contrario. Se lee «R prima».",
      begin: "Empieza con el cubo resuelto, amarillo arriba y verde al frente. Mézclalo con estos giros y luego resuélvelo a la vez que este cubo.",
      facts: "Mueves piezas, no pegatinas. Cada pieza conserva siempre sus colores, por eso el cubo se resuelve por capas y no cara por cara."
    },
    facts: [["6 centros", "Un solo color. Nunca cambian de sitio, así que el centro te dice de qué color será su cara."], ["12 aristas", "Dos colores. Cada arista va entre los dos centros de sus colores."], ["8 esquinas", "Tres colores. Cada esquina va donde se juntan sus tres centros."]],
    moves: {
      R: ["Lado derecho hacia arriba", "El lado derecho gira alejándose de ti por arriba."],
      "R'": ["Lado derecho hacia abajo", "El lado derecho gira hacia ti."],
      L: ["Lado izquierdo hacia abajo", "El lado izquierdo gira hacia ti."],
      "L'": ["Lado izquierdo hacia arriba", "El lado izquierdo gira alejándose de ti por arriba."],
      U: ["Capa de arriba a la izquierda", "El borde delantero de la capa de arriba se mueve a la izquierda."],
      "U'": ["Capa de arriba a la derecha", "El borde delantero de la capa de arriba se mueve a la derecha."],
      D: ["Capa de abajo a la derecha", "El borde delantero de la capa de abajo se mueve a la derecha."],
      "D'": ["Capa de abajo a la izquierda", "El borde delantero de la capa de abajo se mueve a la izquierda."],
      F: ["Frente en sentido horario", "El frente gira como las agujas del reloj."],
      "F'": ["Frente en sentido antihorario", "El frente gira al revés que las agujas del reloj."],
      F2: ["Media vuelta del frente", "El 2 significa girar dos veces. Da igual hacia qué lado."],
      y: ["Cubo entero a la izquierda", "No se gira ninguna capa. El lado derecho pasa a ser el frente."]
    },
    steps: {
      daisy: {
        name: "Margarita blanca", title: "Forma una margarita blanca",
        goal: "Cuatro aristas blancas rodean el centro amarillo, como pétalos.",
        hold: "Centro amarillo arriba. Mantenlo así durante toda la guía.",
        text: ["Busca una arista con una pegatina blanca. Mira a cuál de las imágenes de abajo se parece y haz los giros. Repite hasta que las cuatro pegatinas blancas miren hacia arriba.",
          "Antes de subir un lado, mira el hueco donde caerá el pétalo. Si ya hay un pétalo ahí, gira la capa de arriba hasta que ese hueco quede libre."],
        check: "Cuatro pegatinas blancas alrededor del centro amarillo. Las esquinas todavía no importan.",
        cases: {
          "mid-right": ["Blanco en la fila del medio, a la derecha", "La pegatina blanca te mira desde el borde derecho."],
          "mid-left": ["Blanco en la fila del medio, a la izquierda", "La pegatina blanca te mira desde el borde izquierdo."],
          bottom: ["Blanco en la cara de abajo", "Gira el cubo hasta que la pieza quede delante, por debajo."],
          "side-low": ["Blanco de frente, fila de abajo", "Antes, deja libre el hueco delantero de arriba."],
          "side-top": ["Blanco de frente, fila de arriba", "La pieza está arriba, pero su pegatina blanca te mira a ti."]
        }
      },
      cross: {
        name: "Cruz blanca", title: "Convierte la margarita en una cruz blanca",
        goal: "Una cruz blanca abajo, con cada brazo a juego con el centro de al lado.",
        hold: "Centro amarillo arriba, con la margarita hacia arriba.",
        text: ["Fíjate en la pegatina lateral de un pétalo. Gira la capa de arriba hasta que esa pegatina quede junto al centro de su mismo color. Pon ese lado frente a ti y da media vuelta al frente.",
          "El pétalo baja a la cara inferior. Haz lo mismo con los otros tres."],
        check: "Mira por debajo: hay una cruz blanca. En los cuatro lados, la pegatina central de la fila de abajo coincide con su centro.",
        cases: {
          one: ["Un pétalo", "La pegatina lateral ya coincide con el centro del frente."],
          turn: ["Primero hazlo coincidir", "El pétalo verde está a la derecha, así que tráelo al frente."],
          all: ["Los cuatro pétalos seguidos", "Haz coincidir, da media vuelta y gira el cubo al lado siguiente."]
        }
      },
      corners: {
        name: "Esquinas blancas", title: "Coloca las esquinas blancas",
        goal: "La capa de abajo está completa.",
        hold: "Amarillo arriba, cruz blanca abajo.",
        text: ["Busca en la capa de arriba una esquina que tenga blanco. Mira sus otros dos colores: su sitio está entre los centros de esos colores.",
          "Gira la capa de arriba hasta que la esquina quede justo encima de ese hueco, y sujeta el cubo con el hueco delante a la derecha. Después mira hacia dónde apunta la pegatina blanca."],
        tip: "¿Prefieres aprender una sola secuencia? Repite R U R' U' hasta que la esquina encaje con el blanco abajo. Bastan cinco rondas como máximo.",
        check: "La cara blanca de abajo está completa y cada lado tiene una fila entera de su color en la base.",
        cases: {
          right: ["El blanco apunta a la derecha", "La pegatina blanca está en el lado derecho."],
          front: ["El blanco te mira a ti", "La pegatina blanca está en el frente."],
          up: ["El blanco apunta hacia arriba", "La pegatina blanca está en la cara de arriba."],
          trapped: ["Esquina atrapada abajo", "Está en un hueco que no es el suyo o está girada. Sácala y luego usa una de las otras imágenes."]
        }
      },
      middle: {
        name: "Capa del medio", title: "Completa la capa del medio",
        goal: "Las dos capas de abajo están completas.",
        hold: "Amarillo arriba, capa blanca abajo.",
        text: ["Busca en la capa de arriba una arista sin amarillo. Gira la capa de arriba hasta que su pegatina lateral quede junto al centro del mismo color, y pon ese lado frente a ti.",
          "Ahora mira la pegatina de arriba de esa arista. Coincide con el centro de la derecha o con el de la izquierda: hacia ese lado tiene que ir."],
        tip: "¿Todas las aristas de arriba tienen amarillo, pero la capa del medio no está completa? Hay una arista atrapada en un hueco equivocado. Pon ese hueco delante a la derecha, haz una vez los giros de “La arista va a la derecha” y la arista saldrá arriba.",
        check: "Dos filas completas del mismo color en los cuatro lados.",
        cases: {
          right: ["La arista va a la derecha", "La pegatina de arriba coincide con el centro de la derecha."],
          left: ["La arista va a la izquierda", "La pegatina de arriba coincide con el centro de la izquierda."]
        }
      },
      "yellow-cross": {
        name: "Cruz amarilla", title: "Forma la cruz amarilla",
        goal: "Una cruz amarilla arriba. Puede que los colores laterales aún no coincidan.",
        hold: "Amarillo arriba.",
        text: ["Mira solo las pegatinas amarillas de las aristas de arriba y olvida las esquinas. Verás una cruz ya hecha, una línea, una L o solo el centro.",
          "Las tres imágenes usan los mismos seis giros. Solo cambia el número de rondas."],
        check: "Hay una cruz amarilla arriba. Si ves una o tres aristas amarillas, alguna pieza está mal montada en el cubo. Consulta la sección de ayuda.",
        cases: {
          line: ["Una línea", "Pon la línea de izquierda a derecha. Una ronda."],
          corner: ["Una L", "Pon la L atrás y a la izquierda. Dos rondas."],
          dot: ["Solo el centro", "Tras una ronda aparece una L delante a la derecha. Gira dos veces la capa de arriba para llevarla atrás a la izquierda y haz dos rondas más."]
        }
      },
      "yellow-edges": {
        name: "Aristas amarillas", title: "Haz coincidir las aristas amarillas",
        goal: "Cada brazo de la cruz amarilla coincide con el centro que tiene debajo.",
        hold: "Cruz amarilla arriba.",
        text: ["Gira despacio la capa de arriba y mira las pegatinas laterales de la cruz. Para cuando al menos dos coincidan con sus centros. Si coinciden las cuatro, pasa al paso siguiente."],
        check: "Los cuatro centros laterales coinciden con la arista que tienen encima.",
        cases: {
          neighbors: ["Coinciden dos lados contiguos", "Pon los lados que coinciden atrás y a la derecha."],
          opposite: ["Coinciden dos lados opuestos", "Ponlos delante y detrás y haz los giros una vez. Luego vuelve a girar la capa de arriba: encontrarás dos lados contiguos."]
        }
      },
      "yellow-corners": {
        name: "Colocar esquinas", title: "Lleva las esquinas amarillas a su sitio",
        goal: "Cada esquina está en su sitio, aunque puede estar girada.",
        hold: "Cruz amarilla arriba.",
        text: ["Una esquina está en su sitio cuando sus tres colores son los de los tres centros que la rodean, aunque esté girada.",
          "Busca una esquina que esté en su sitio y ponla delante a la derecha. Estos giros mueven las otras tres. ¿No quedan bien tras una ronda? Haz otra."],
        tip: "¿Ninguna esquina está en su sitio? Haz los giros una vez desde cualquier lado. Después habrá una.",
        check: "Las cuatro esquinas tienen los mismos colores que los centros que las rodean.",
        cases: {
          one: ["Una esquina está en su sitio", "Mantenla delante a la derecha."],
          two: ["Las esquinas deben ir en el otro sentido", "Los mismos giros, dos rondas."]
        }
      },
      twist: {
        name: "Girar esquinas", title: "Gira las últimas esquinas",
        goal: "El cubo está resuelto.",
        hold: "Amarillo arriba. Elige un lado como frente y no vuelvas a girar el cubo entero.",
        text: ["Girando solo la capa de arriba, lleva delante a la derecha una esquina que no tenga el amarillo hacia arriba. Haz los giros de abajo hasta que su pegatina amarilla mire hacia arriba.",
          "Después gira solo la capa de arriba para traer la siguiente esquina girada a la misma posición, y repite."],
        tip: "A mitad de camino, las capas de abajo parecerán mezcladas. Es normal. Haz siempre la última D, y todo volverá a su sitio al terminar la última esquina.",
        check: "Gira la capa de arriba hasta que los lados coincidan. Resuelto.",
        cases: {
          right: ["El amarillo apunta a la derecha", "Dos rondas de los cuatro giros. Las capas de abajo seguirán mezcladas hasta terminar la última esquina."],
          front: ["El amarillo te mira a ti", "Cuatro rondas de los cuatro giros. Tampoco aquí te preocupes por las capas de abajo."],
          pair: ["Dos esquinas, de principio a fin", "Arregla la primera, gira la capa de arriba, arregla la segunda y deshaz el giro de arriba."]
        }
      }
    },
    help: [
      ["Los colores de mi cubo son distintos", "En la mayoría de los cubos, el amarillo está frente al blanco, el verde frente al azul y el naranja frente al rojo, pero algunas marcas cambian. Guíate por los centros de tu cubo. Los giros son los mismos."],
      ["Me perdí a mitad de una secuencia", "Vuelve al último paso en el que la comprobación era correcta y sigue desde ahí. Casi nunca hay que empezar de cero."],
      ["En el paso 5 veo una o tres aristas amarillas", "Eso no puede pasar en un cubo bien montado. Hay una arista volteada, normalmente porque el cubo se desmontó. Saca una arista, dale la vuelta y vuelve a ponerla."],
      ["Al final solo queda una esquina girada", "Es el mismo tipo de problema: una sola esquina no puede girarse con movimientos normales. Gírala a mano hasta que encaje."],
      ["Todo coincide menos dos piezas", "Si solo hay dos piezas intercambiadas, el cubo se montó en el orden equivocado. Desmóntalo y vuelve a montarlo resuelto."]
    ]
  };
  root.CubeGuideText = root.CubeGuideText || {};
  root.CubeGuideText["3x3"] = { es };
  if (typeof module !== "undefined") module.exports = es;
})(typeof window !== "undefined" ? window : globalThis);
