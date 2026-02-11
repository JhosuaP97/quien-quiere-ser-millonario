// Archivo de preguntas del juego "¿Quién Quiere Ser Millonario?"
// Para agregar más preguntas, simplemente añade objetos al array siguiendo el formato

export interface Question {
  id: number;
  question: string;
  answers: {
    A: string;
    B: string;
    C: string;
    D: string;
  };
  correctAnswer: "A" | "B" | "C" | "D";
  difficulty: "easy" | "medium" | "hard";
  category?: string;
}

export const questions: Question[] = [
  {
    id: 1,
    question: "¿Qué se entiende por desplazamiento forzoso?",
    answers: {
      A: "Cuando las personas se mudan por trabajo",
      B: "Cuando las personas salen de su país voluntariamente",
      C: "Cuando las personas son obligadas a abandonar sus hogares por la violencia",
      D: "Cuando las personas cambian de vivienda por estudio",
    },
    correctAnswer: "C",
    difficulty: "easy",
    category: "Desplazamiento Forzoso",
  },
  {
    id: 2,
    question:
      "¿Cuál fue una de las principales causas del desplazamiento forzoso en Colombia?",
    answers: {
      A: "El turismo",
      B: "La violencia y el control del territorio",
      C: "El clima",
      D: "El comercio internacional",
    },
    correctAnswer: "B",
    difficulty: "medium",
    category: "Desplazamiento Forzoso",
  },
  {
    id: 3,
    question:
      "¿En qué zonas del país ocurrió principalmente el desplazamiento forzoso?",
    answers: {
      A: "Zonas urbanas desarrolladas",
      B: "Zonas rurales",
      C: "Zonas industriales",
      D: "Zonas turísticas",
    },
    correctAnswer: "B",
    difficulty: "hard",
    category: "Desplazamiento Forzoso",
  },
  {
    id: 4,
    question: "¿Cuál fue una consecuencia del desplazamiento forzoso?",
    answers: {
      A: "Aumento de la población rural",
      B: "Mejora económica inmediata",
      C: "Pérdida de tierras y aumento de la pobreza",
      D: "Disminución de la desigualdad",
    },
    correctAnswer: "C",
    difficulty: "easy",
    category: "Desplazamiento Forzoso",
  },
  {
    id: 5,
    question:
      "¿Por qué el desplazamiento forzoso es considerado un problema histórico en Colombia?",
    answers: {
      A: "Porque ocurrió solo una vez",
      B: "Porque afectó a millones de personas durante muchos años",
      C: "Porque fue causado por desastres naturales",
      D: "Porque solo ocurrió en las ciudades",
    },
    correctAnswer: "B",
    difficulty: "medium",
    category: "Desplazamiento Forzoso",
  },
];

export const prizeAmounts = [
  "👑 1 Corona",
  "👑 2 Coronas",
  "👑 3 Coronas",
  "👑 4 Coronas",
  "👑 5 Coronas",
];

// Función para obtener preguntas por dificultad
export const getQuestionsByDifficulty = (
  difficulty: "easy" | "medium" | "hard"
): Question[] => {
  return questions.filter((q) => q.difficulty === difficulty);
};

// Función para mezclar array aleatoriamente
export const shuffleArray = <T>(array: T[]): T[] => {
  const shuffled = [...array];
  for (let i = shuffled.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [shuffled[i], shuffled[j]] = [shuffled[j], shuffled[i]];
  }
  return shuffled;
};
