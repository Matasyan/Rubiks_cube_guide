/* Spanish text for the faster method. Same ids as guide-cfop.js. */
(function (root) {
  const es = {
    page: {
      h1: "Resuelve el 3×3 más rápido",
      intro: "Cuando ya resuelvas el cubo sin mirar los pasos para principiantes, esta es la siguiente etapa. Se llama CFOP y es el que usa la mayoría de quienes resuelven a gran velocidad. Haces la cruz directamente, llenas dos capas a la vez y terminas la de arriba con secuencias cortas, una por paso.",
      turns: "Las letras minúsculas mueven dos capas juntas. M mueve solo la capa central. M2 significa girarla dos veces.",
      begin: "Es la misma mezcla que en el método para principiantes, para que puedas comparar. Parte del cubo resuelto, amarillo arriba y verde al frente, mézclalo y ve haciendo los mismos giros.",
      plan: "Apréndelo en este orden: la cruz directa, después las parejas y por último los cuatro pasos finales. Hay 16 secuencias para la capa de arriba. El método completo tiene 78, así que esta es la versión corta, y más adelante puedes ir añadiendo otras. Mientras un paso no te salga con facilidad, usa el del método para principiantes."
    },
    moves: {
      r: ["Dos capas derechas hacia arriba", "Como R, pero la capa del medio va con ella."],
      "r'": ["Dos capas derechas hacia abajo", "Como R′, pero la capa del medio va con ella."],
      f: ["Dos capas del frente en sentido horario", "Como F, pero la capa de detrás va con ella."],
      "f'": ["Dos capas del frente en sentido antihorario", "Como F′, pero la capa de detrás va con ella."],
      M: ["Capa central hacia abajo", "Solo gira hacia ti la capa que está entre la izquierda y la derecha."],
      "M'": ["Capa central hacia arriba", "La misma capa gira alejándose de ti."]
    },
    steps: {
      "fast-cross": {
        name: "Cruz directa", title: "Haz la cruz blanca sin la margarita",
        goal: "La misma cruz blanca de antes, con menos giros.",
        hold: "Centro amarillo arriba, así la cruz se forma abajo.",
        text: ["Lleva cada arista blanca directamente a la capa de abajo. Cualquier cruz se puede hacer en ocho giros o menos, así que localiza las cuatro aristas antes de empezar y planea al menos las dos primeras.",
          "Las aristas solo tienen que estar bien unas respecto a otras. Colócalas en el orden correcto alrededor del centro blanco y, al final, gira una vez la capa de abajo para alinearlas todas."],
        tip: "En este cubo, con el amarillo arriba, el orden visto desde arriba en sentido horario es verde, rojo, azul y naranja. El rojo va a la izquierda del verde y el naranja, a la derecha.",
        check: "Hay una cruz blanca abajo y cada brazo coincide con su centro.",
        cases: {
          right: ["Arista blanca en el medio, a la derecha", "La pegatina blanca está en el lado derecho. Un solo giro la baja."],
          left: ["Arista blanca en el medio, a la izquierda", "La pegatina blanca está en el lado izquierdo."],
          top: ["Arriba, con el blanco hacia ti", "Apártala primero para que caiga bien orientada."],
          bottom: ["En su sitio, pero volteada", "La pegatina blanca te mira desde la fila de abajo."]
        }
      },
      "fast-pairs": {
        name: "Parejas", title: "Coloca una esquina y una arista a la vez",
        goal: "Las dos capas de abajo quedan completas en un solo paso.",
        hold: "Amarillo arriba, cruz blanca abajo y el hueco que vas a llenar delante a la derecha.",
        text: ["Este es el paso que más tiempo ahorra. Cada hueco necesita una esquina blanca y la arista con sus otros dos colores. Lleva las dos piezas a la capa de arriba, júntalas ahí y bájalas como pareja.",
          "Empieza por las cuatro primeras imágenes, que son los giros finales. En las demás, los primeros giros forman la pareja y los últimos la bajan. Intenta entender qué hacen las piezas en vez de memorizar letras."],
        tip: "¿Ninguna imagen se parece, o una pieza está atrapada en otro hueco? Pon el hueco de la pieza atrapada delante a la derecha, haz R U R' para sacarla y vuelve a mirar. Casi siempre basta con una vez.",
        check: "Dos filas completas del mismo color en los cuatro lados.",
        cases: {
          "joined-right": ["Pareja unida a la derecha", "El blanco te mira y la pareja está junta, con el mismo color arriba."],
          "joined-front": ["Pareja unida al frente", "El blanco mira a la derecha y la pareja está junta, con el mismo color arriba."],
          "apart-right": ["Separadas, el blanco mira a la derecha", "La arista está detrás y su color de arriba es distinto al de la esquina."],
          "apart-front": ["Separadas, el blanco te mira", "La arista está a la izquierda y su color de arriba es distinto al de la esquina."],
          "up-right": ["Blanco arriba, arista a la derecha", "La arista tiene arriba el color del frente."],
          "up-front": ["Blanco arriba, arista al frente", "La arista tiene arriba el color del lado derecho."],
          "wrong-right": ["Juntas pero sin coincidir, a la derecha", "El blanco mira a la derecha. Separa las dos piezas y júntalas bien."],
          "wrong-front": ["Juntas pero sin coincidir, al frente", "El blanco te mira. Es la imagen reflejada de la anterior."],
          "corner-in-front": ["Esquina colocada, arista al frente", "La esquina ya está bien. La arista tiene arriba el color del lado derecho."],
          "corner-in-right": ["Esquina colocada, arista a la derecha", "La esquina ya está bien. La arista tiene arriba el color del frente."]
        }
      },
      "fast-top-cross": {
        name: "Cruz amarilla", title: "Haz la cruz amarilla de una vez",
        goal: "Una cruz amarilla arriba.",
        hold: "Amarillo arriba.",
        text: ["La línea ya la conoces. Ahora la L tiene su propia secuencia corta, así que nunca repites una ronda. Si solo ves el centro, haz una después de la otra."],
        check: "Hay una cruz amarilla arriba. Las esquinas pueden estar de cualquier manera.",
        cases: {
          line: ["Una línea", "Pon la línea de izquierda a derecha."],
          corner: ["Una L", "Pon la L delante y a la derecha. El primer giro y el último mueven dos capas."],
          dot: ["Solo el centro", "La secuencia de la línea y, justo después, la de la L."]
        }
      },
      "fast-top": {
        name: "Cara amarilla", title: "Pon toda la cara de arriba amarilla",
        goal: "Las nueve pegatinas de arriba son amarillas.",
        hold: "Cruz amarilla arriba.",
        text: ["Cuenta las esquinas amarillas de arriba: ninguna, una o dos. Luego mira hacia dónde apuntan las demás pegatinas amarillas. Gira la capa de arriba hasta que tu cubo se parezca a una imagen y haz la secuencia una vez.",
          "Son siete imágenes. Aprende primero las dos primeras, porque repitiéndolas puedes resolver todas las demás."],
        check: "Toda la cara de arriba es amarilla. Los lados aún pueden estar mezclados.",
        cases: {
          "one-a": ["Una esquina, el amarillo te mira a la derecha", "Pon la esquina amarilla delante a la izquierda."],
          "one-b": ["Una esquina, el amarillo te mira a la izquierda", "Pon la esquina amarilla atrás a la derecha."],
          "none-pairs": ["Ninguna esquina, dos pares enfrentados", "Pon los pares amarillos en los lados izquierdo y derecho."],
          "none-side": ["Ninguna esquina, un par", "Pon a la izquierda el lado con dos pegatinas amarillas."],
          "two-front": ["Dos esquinas, las otras te miran", "Pon las dos esquinas amarillas atrás."],
          "two-side": ["Dos esquinas, las otras apuntan delante y atrás", "Pon las dos esquinas amarillas a la derecha."],
          "two-cross": ["Dos esquinas en diagonal", "Sujétalo de modo que el amarillo te mire delante a la derecha."]
        }
      },
      "fast-corners": {
        name: "Últimas esquinas", title: "Coloca las últimas esquinas",
        goal: "Todas las esquinas están en su sitio. Solo quedan aristas.",
        hold: "Cara amarilla arriba.",
        text: ["Mira la fila de arriba de cada lado. Busca un lado cuyas dos esquinas tengan el mismo color. La arista que hay entre ellas no importa.",
          "¿Coinciden las esquinas en los cuatro lados? Entonces este paso ya está hecho."],
        check: "En cada lado, las dos esquinas de arriba tienen el mismo color. Gira la capa de arriba hasta que coincidan con los centros.",
        cases: {
          "one-side": ["Un lado tiene las esquinas iguales", "Pon ese lado a la izquierda."],
          "no-side": ["Ningún lado tiene las esquinas iguales", "Sujétalo como quieras."]
        }
      },
      "fast-edges": {
        name: "Últimas aristas", title: "Coloca las últimas aristas",
        goal: "El cubo está resuelto.",
        hold: "Amarillo arriba, con las esquinas alineadas con sus centros.",
        text: ["O bien hay una arista correcta, o no hay ninguna. Si hay una, ponla atrás y mira adónde quiere ir la arista del frente.",
          "Si no hay ninguna, compara la arista del frente con los otros lados. Su sitio está enfrente o justo al lado."],
        check: "Si hace falta, gira la capa de arriba. Resuelto.",
        cases: {
          right: ["Una correcta, la del frente va a la derecha", "La arista del frente tiene el color del lado derecho."],
          left: ["Una correcta, la del frente va a la izquierda", "La arista del frente tiene el color del lado izquierdo."],
          opposite: ["Ninguna correcta, van al lado opuesto", "La arista del frente tiene el color de atrás."],
          next: ["Ninguna correcta, van al lado contiguo", "Sujétalo de modo que la arista del frente tenga el color del lado izquierdo."]
        }
      }
    }
  };
  root.CubeGuideText = root.CubeGuideText || {};
  root.CubeGuideText.cfop = { es };
  if (typeof module !== "undefined") module.exports = es;
})(typeof window !== "undefined" ? window : globalThis);
