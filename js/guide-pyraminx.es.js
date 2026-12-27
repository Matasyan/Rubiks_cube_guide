/* Spanish text for the Pyraminx guide. Same ids as guide-pyraminx.js; the sequences live only there. */
(function (root) {
  const es = {
    page: {
      h1: "Resuelve el Pyraminx en cuatro pasos",
      intro: "La pirámide parece rara, pero es el puzle más fácil de esta página. Solo seis piezas se mueven de verdad. Casi todo el mundo la aprende en una tarde.",
      turns: "Cada letra es una punta de la pirámide. Una mayúscula gira un tercio de vuelta las dos capas de esa punta, y una minúscula gira solo la puntita. Una marca, como en R′, indica el sentido contrario.",
      begin: "Empieza con el Pyraminx resuelto, verde al frente y amarillo debajo. Mézclalo con estos giros y luego resuélvelo a la vez que este.",
      facts: "Si conoces los tres tipos de piezas, ya sabes qué buscar."
    },
    facts: [
      ["4 puntas", "Las piezas pequeñas de los extremos. Giran solas y nunca cambian de sitio."],
      ["4 centros", "Las piezas que están justo detrás de las puntas, con tres colores. Solo giran sobre sí mismas."],
      ["6 aristas", "Dos colores cada una. Son las únicas piezas que se mueven de verdad."]
    ],
    moves: {
      R: ["Esquina derecha hacia arriba", "Las dos capas de la esquina derecha giran del frente hacia arriba."],
      "R'": ["Esquina derecha hacia abajo", "Las dos capas de la esquina derecha giran en el otro sentido."],
      L: ["Esquina izquierda hacia abajo", "Las dos capas de la esquina izquierda giran de arriba hacia el frente."],
      "L'": ["Esquina izquierda hacia arriba", "Las dos capas de la esquina izquierda giran en el otro sentido."],
      U: ["Parte de arriba a la izquierda", "El frente de las dos capas de arriba se mueve a la izquierda."],
      "U'": ["Parte de arriba a la derecha", "El frente de las dos capas de arriba se mueve a la derecha."],
      B: ["Esquina de atrás en sentido horario", "La esquina de atrás, vista desde atrás."],
      "B'": ["Esquina de atrás en sentido antihorario", "La esquina de atrás, en el otro sentido."],
      u: ["Punta de arriba a la izquierda", "Una letra minúscula gira solo la punta."],
      y: ["Todo el puzle a la izquierda", "No se gira ninguna capa. El lado derecho pasa a ser el frente."]
    },
    steps: {
      tips: {
        name: "Puntas", title: "Gira las cuatro puntas",
        goal: "Cada punta coincide con la pieza que tiene detrás.",
        hold: "Como quieras.",
        text: ["Gira cada punta hasta que sus tres colores coincidan con la pieza que tiene justo detrás. Eso es todo, y las puntas quedan listas para siempre."],
        check: "Las cuatro puntas coinciden por todos los lados.",
        cases: {
          one: ["Una punta", "La punta de arriba necesita un giro."],
          all: ["Las cuatro puntas", "Un giro cada una, en cualquiera de los dos sentidos."]
        }
      },
      centers: {
        name: "Centros de abajo", title: "Haz coincidir los centros de abajo",
        goal: "La cara de abajo muestra amarillo en sus tres esquinas.",
        hold: "Busca la única esquina sin amarillo y ponla hacia arriba.",
        text: ["Las otras tres esquinas tienen amarillo. Gira cada una hasta que su lado amarillo mire hacia abajo.",
          "Después gira la esquina de arriba hasta que sus colores coincidan con los lados de abajo."],
        check: "Amarillo en las tres esquinas de abajo y colores iguales alrededor de cada esquina. Las aristas todavía no importan.",
        cases: {
          right: ["Esquina derecha", "Gírala hasta que el amarillo mire hacia abajo."],
          all: ["Todas", "Primero las tres esquinas de abajo y luego la de arriba."]
        }
      },
      "bottom-edges": {
        name: "Aristas de abajo", title: "Coloca las tres aristas de abajo",
        goal: "Toda la capa de abajo está terminada.",
        hold: "Amarillo debajo. El hueco que vas a llenar está en la parte baja del frente.",
        text: ["La arista que necesitas tiene amarillo y el color del frente. Gira la parte de arriba hasta que quede en el borde izquierdo o derecho del frente y busca la imagen que corresponde.",
          "Después gira todo el puzle hasta el lado siguiente y haz lo mismo."],
        tip: "¿La arista ya está abajo, pero en otro hueco o al revés? Pon ese hueco al frente, haz R U' R' para sacarla y vuelve a mirar.",
        check: "La cara de abajo es toda amarilla, y la fila inferior de cada lado tiene un solo color.",
        cases: {
          left: ["A la izquierda, con el color del frente delante", "El amarillo está en el lado izquierdo."],
          right: ["A la derecha, con el color del frente delante", "El amarillo está en el lado derecho."],
          "left-turned": ["A la izquierda, con el amarillo delante", "El color del frente está en el lado izquierdo."],
          "right-turned": ["A la derecha, con el amarillo delante", "El color del frente está en el lado derecho."]
        }
      },
      "top-edges": {
        name: "Últimas tres aristas", title: "Termina las últimas tres aristas",
        goal: "El Pyraminx está resuelto.",
        hold: "Amarillo debajo, con la esquina de arriba coincidiendo con los lados.",
        text: ["Solo quedan las tres aristas de alrededor de la esquina de arriba. O tienen que moverse en círculo, o hay dos volteadas en su sitio, o las dos cosas.",
          "Si dos están en su sitio pero volteadas, voltéalas primero. Si las tres están en el sitio equivocado, muévelas en círculo y vuelve a mirar."],
        check: "Los cuatro lados tienen un solo color.",
        cases: {
          "circle-a": ["Mover en círculo, en un sentido", "La arista delantera izquierda va delante a la derecha."],
          "circle-b": ["Mover en círculo, en el otro sentido", "La arista delantera derecha va delante a la izquierda."],
          flip: ["Dos aristas volteadas", "Pon las dos aristas volteadas a la izquierda y a la derecha del frente."]
        }
      }
    },
    help: [
      ["Mis colores están en otros sitios", "Cambia según la marca. Usa como color de abajo uno que aparezca en tres esquinas. Los giros son los mismos."],
      ["Al final hay una sola arista volteada", "Eso no puede pasar en un Pyraminx bien montado. Saca una arista, dale la vuelta y ponla de nuevo."],
      ["Una punta ya no coincide", "Gírala de vuelta cuando quieras. Las puntas nunca afectan al resto."]
    ]
  };
  root.CubeGuideText = root.CubeGuideText || {};
  root.CubeGuideText.pyraminx = { es };
  if (typeof module !== "undefined") module.exports = es;
})(typeof window !== "undefined" ? window : globalThis);
