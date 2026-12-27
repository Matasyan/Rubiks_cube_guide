/* Words outside the guides themselves. To add a language, add a block here, a
   guide-<name>.<code>.js file for each guide and a button in index.html. */
(function (root) {
  root.UiText = {
    en: {
      title: "Rubik’s cube guide", skip: "Skip to the guide", choose: "Choose a puzzle", method: "Choose a method", parts: "Parts of this guide",
      puzzles: { "3x3": "3×3", "2x2": "2×2", "4x4": "4×4", pyraminx: "Pyraminx", megaminx: "Megaminx" },
      beginner: "Beginner method", faster: "Faster method", steps: n => `${n} steps`, easy: "Start here",
      overview: "Overview", turnsTab: "Pieces and turns", fastTurnsTab: "New turns", solve: "Full solve", summary: "Summary", help: "Help", startStep: "Start with step 1", learnTurns: "Learn the turns",
      facts: "The pieces", turnsTitle: "The turns you’ll use", fastTurns: "Three new kinds of turns", stepsTitle: "All the steps", stepsLead: "This is how your puzzle should look after each one. Dull brown stickers can be any color, so ignore them.",
      tryTitle: "Try it here", tryText: "Press a turn, then do the same on your own puzzle. When both look alike, you can read any sequence in this guide.", tryLabel: "Practice puzzle", undo: "Undo", reset: "Start again", none: "No turns yet",
      solveTitle: "Follow one full solve", summaryTitle: "All the sequences in one place", summaryLead: "Keep this open once you know the steps.", helpTitle: "When something looks wrong", compare: "The same mixed cube, solved both ways",
      hold: "Hold it like this:", which: "Find the picture that matches your puzzle", watch: "Watch the whole step", step: n => `Step ${n}`, back: "Back", next1: "Next", to3x3: "Open the 3×3 beginner steps",
      again: "Back to the start", prev: "One turn back", play: "Play", pause: "Pause", next: "Next turn", slow: "Slow", done: "Done", solved: "Solved", mixed: "Mixed up", prime: " prime", drag: "Drag to look around.", clip: (i, n, t) => `${i} of ${n}: ${t}`,
      turns: n => `${n} turns`, moving: "Moving puzzle", heroLabel: "A mixed-up puzzle being solved.", no3d: "The moving puzzle needs WebGL, which is off in this browser. The turns are written out here.", loadFailed: "This guide didn’t load. Check your connection.", retry: "Try again",
      foot: "All pictures and animations on this page are computer-generated. This is an independent guide, not connected with the makers of the Rubik’s Cube, Pyraminx or Megaminx.",
      half: { M: "Middle layer, half turn", R: "Right side, half turn", L: "Left side, half turn", U: "Top, half turn", D: "Bottom, half turn", F: "Front, half turn", r: "Right two layers, half turn", l: "Left two layers, half turn", u: "Top two layers, half turn", d: "Bottom two layers, half turn", f: "Front two layers, half turn", x: "Whole cube, half turn up", y: "Whole cube, half turn", z: "Whole cube, half turn sideways" },
      two: t => `${t}, two steps`,
      // Names for turns that a guide's own list leaves out.
      moves: {
        cube: { L: "Left side down", "L'": "Left side up", D: "Bottom to the right", "D'": "Bottom to the left", F: "Front clockwise", "F'": "Front counterclockwise", "l'": "Left two layers up", d: "Bottom two layers to the right", "d'": "Bottom two layers to the left", x: "Whole cube up", "x'": "Whole cube down", y: "Whole cube to the left", "y'": "Whole cube to the right", z: "Whole cube clockwise", "z'": "Whole cube counterclockwise" },
        pyraminx: { "u'": "Top tip to the right", l: "Left tip down", "l'": "Left tip up", r: "Right tip up", "r'": "Right tip down", b: "Back tip clockwise", "b'": "Back tip counterclockwise", "y'": "Whole puzzle to the right" },
        megaminx: { DL: "Lower left clockwise", "DL'": "Lower left counterclockwise", "y'": "Whole puzzle to the right", w: "Whole puzzle, turned around the lower right side", "w'": "Whole puzzle, turned back around the lower right side" }
      }
    },
    es: {
      title: "Guía del cubo de Rubik", skip: "Ir a la guía", choose: "Elige un puzle", method: "Elige un método", parts: "Partes de esta guía",
      puzzles: { "3x3": "3×3", "2x2": "2×2", "4x4": "4×4", pyraminx: "Pyraminx", megaminx: "Megaminx" },
      beginner: "Para principiantes", faster: "Método rápido", steps: n => `${n} pasos`, easy: "Empieza aquí",
      overview: "Resumen", turnsTab: "Piezas y giros", fastTurnsTab: "Giros nuevos", solve: "Resolución completa", summary: "Secuencias", help: "Ayuda", startStep: "Empezar por el paso 1", learnTurns: "Aprender los giros",
      facts: "Las piezas", turnsTitle: "Los giros que vas a usar", fastTurns: "Tres tipos de giros nuevos", stepsTitle: "Todos los pasos", stepsLead: "Así debe quedar tu puzle después de cada uno. Las pegatinas de color marrón apagado pueden ser de cualquier color: no les hagas caso.",
      tryTitle: "Pruébalo aquí", tryText: "Pulsa un giro y hazlo también en tu puzle. Cuando los dos se vean iguales, ya puedes leer cualquier secuencia de esta guía.", tryLabel: "Puzle de práctica", undo: "Deshacer", reset: "Empezar de nuevo", none: "Aún no hay giros",
      solveTitle: "Sigue una resolución completa", summaryTitle: "Todas las secuencias en un solo lugar", summaryLead: "Tenlo a mano cuando ya conozcas los pasos.", helpTitle: "Cuando algo no cuadra", compare: "El mismo cubo mezclado, resuelto de las dos formas",
      hold: "Sujétalo así:", which: "Busca la imagen que se parece a tu puzle", watch: "Mira el paso completo", step: n => `Paso ${n}`, back: "Anterior", next1: "Siguiente", to3x3: "Abrir los pasos del 3×3 para principiantes",
      again: "Volver al inicio", prev: "Un giro atrás", play: "Reproducir", pause: "Pausa", next: "Giro siguiente", slow: "Lento", done: "Listo", solved: "Resuelto", mixed: "Mezclado", prime: " prima", drag: "Arrastra para verlo desde otro ángulo.", clip: (i, n, t) => `${i} de ${n}: ${t}`,
      turns: n => `${n} giros`, moving: "Puzle en movimiento", heroLabel: "Un puzle mezclado que se va resolviendo.", no3d: "El puzle en movimiento necesita WebGL, que está desactivado en este navegador. Aquí tienes los giros por escrito.", loadFailed: "Esta guía no se pudo cargar. Revisa tu conexión.", retry: "Intentar de nuevo",
      foot: "Todas las imágenes y animaciones de esta página se generaron con código. Es una guía independiente, sin relación con los fabricantes del Rubik’s Cube, el Pyraminx o el Megaminx.",
      half: { M: "Capa central, media vuelta", R: "Lado derecho, media vuelta", L: "Lado izquierdo, media vuelta", U: "Capa de arriba, media vuelta", D: "Capa de abajo, media vuelta", F: "Frente, media vuelta", r: "Dos capas de la derecha, media vuelta", l: "Dos capas de la izquierda, media vuelta", u: "Dos capas de arriba, media vuelta", d: "Dos capas de abajo, media vuelta", f: "Dos capas del frente, media vuelta", x: "Cubo entero, media vuelta hacia arriba", y: "Cubo entero, media vuelta", z: "Cubo entero, media vuelta de lado" },
      two: t => `${t}, dos pasos`,
      moves: {
        cube: { L: "Lado izquierdo hacia abajo", "L'": "Lado izquierdo hacia arriba", D: "Capa de abajo a la derecha", "D'": "Capa de abajo a la izquierda", F: "Frente en sentido horario", "F'": "Frente en sentido antihorario", "l'": "Dos capas de la izquierda hacia arriba", d: "Dos capas de abajo a la derecha", "d'": "Dos capas de abajo a la izquierda", x: "Cubo entero hacia arriba", "x'": "Cubo entero hacia abajo", y: "Cubo entero a la izquierda", "y'": "Cubo entero a la derecha", z: "Cubo entero en sentido horario", "z'": "Cubo entero en sentido antihorario" },
        pyraminx: { "u'": "Punta de arriba a la derecha", l: "Punta izquierda hacia abajo", "l'": "Punta izquierda hacia arriba", r: "Punta derecha hacia arriba", "r'": "Punta derecha hacia abajo", b: "Punta de atrás en sentido horario", "b'": "Punta de atrás en sentido antihorario", "y'": "Todo el puzle a la derecha" },
        megaminx: { DL: "Abajo a la izquierda, sentido horario", "DL'": "Abajo a la izquierda, sentido antihorario", "y'": "Todo el puzle a la derecha", w: "Todo el puzle, girado alrededor del lado de abajo a la derecha", "w'": "Todo el puzle, girado de vuelta alrededor del lado de abajo a la derecha" }
      }
    }
  };
  if (typeof module !== "undefined") module.exports = root.UiText;
})(typeof window !== "undefined" ? window : globalThis);
