import React, { useState } from 'react';

const MYTHS_AND_TRUTHS_GUIDE = [
  {
    id: 1,
    image: '/images/mitos/mito1.svg',
    topic: 'Primera relación sexual',
    myth: '«En la primera relación sexual no hay riesgo de embarazo.»',
    truth: 'Desde la primera ovulación y eyaculación existe posibilidad de embarazo. No importa si es la primera vez; la única forma de prevenirlo es usando un método anticonceptivo eficaz desde el inicio.'
  },
  {
    id: 2,
    image: '/images/mitos/mito2.svg',
    topic: 'Educación Sexual Integral (ESI)',
    myth: '«Hablar de Educación Sexual Integral adelanta el inicio de las relaciones sexuales.»',
    truth: 'La evidencia científica (UNESCO / MINSA) demuestra lo contrario: los adolescentes con ESI retrasan su inicio sexual, se cuidan mejor y toman decisiones más responsables.'
  },
  {
    id: 3,
    image: '/images/mitos/mito3.svg',
    topic: 'Uso del preservativo',
    myth: '«Usar dos preservativos juntos protege el doble.»',
    truth: 'Colocar dos condones al mismo tiempo genera fricción entre el látex, aumentando muchísimo el riesgo de que se rompan o se deslicen. Siempre debe usarse uno solo correctamente.'
  },
  {
    id: 4,
    image: '/images/mitos/mito4.svg',
    topic: 'Método del retiro',
    myth: '«El método del retiro (acabar afuera) es seguro para evitar un embarazo.»',
    truth: 'Es muy poco efectivo. Antes de la eyaculación, el líquido preseminal puede contener espermatozoides capaces de producir un embarazo, y además no protege contra ninguna ITS.'
  },
  {
    id: 5,
    image: '/images/mitos/mito5.svg',
    topic: 'Mitos sobre higiene',
    myth: '«Lavarse con agua o limón después de tener relaciones evita el embarazo.»',
    truth: 'Falso y peligroso. Los espermatozoides llegan al cuello uterino en segundos; los lavados o sustancias ácidas no previenen el embarazo y pueden causar infecciones graves.'
  },
  {
    id: 6,
    image: '/images/mitos/mito6.svg',
    topic: 'Cuidado compartido',
    myth: '«La responsabilidad de cuidarse es solo de la mujer.»',
    truth: 'La prevención y el cuidado de la salud sexual es responsabilidad compartida. Tanto varones como mujeres deben informarse, respetar el consentimiento y participar activamente en el cuidado.'
  }
];

const QUIZ_QUESTIONS = [
  {
    id: 1,
    image: '/images/mitos/mito2.svg',
    statement: '«Hablar de Educación Sexual Integral adelanta el inicio de las relaciones sexuales en adolescentes.»',
    correct: 'mito',
    feedback: '¡Es un MITO! La ESI brinda herramientas para retrasar el inicio sexual y tomar decisiones informadas.'
  },
  {
    id: 2,
    image: '/images/mitos/mito6.svg',
    statement: '«El consentimiento debe ser libre, entusiasta, claro y puede retirarse en cualquier momento.»',
    correct: 'realidad',
    feedback: '¡Es una REALIDAD! El consentimiento siempre es voluntario y reversible en cualquier momento.'
  },
  {
    id: 3,
    image: '/images/mitos/mito3.svg',
    statement: '«Usar doble preservativo al mismo tiempo brinda el doble de protección.»',
    correct: 'mito',
    feedback: '¡Es un MITO! Usar dos condones juntos produce fricción y aumenta el riesgo de ruptura.'
  },
  {
    id: 4,
    image: '/images/metodos/pastillas.jpg',
    statement: '«Las pastillas anticonceptivas previenen embarazos, pero NO protegen contra el VIH ni otras ITS.»',
    correct: 'realidad',
    feedback: '¡Es una REALIDAD! Solo los métodos de barrera (preservativos) protegen contra las ITS.'
  },
  {
    id: 5,
    image: '/images/mitos/escena2.svg',
    statement: '«En los centros de salud de GERESA Loreto los adolescentes tienen derecho a consejería gratuita y confidencial.»',
    correct: 'realidad',
    feedback: '¡Es una REALIDAD! Existen consultorios diferenciados para adolescentes en toda la región.'
  },
  {
    id: 6,
    image: '/images/mitos/mito4.svg',
    statement: '«Si no hubo eyaculación completa adentro, es imposible quedar embarazada.»',
    correct: 'mito',
    feedback: '¡Es un MITO! El líquido preseminal puede contener espermatozoides activos.'
  }
];

const MEMORY_CARDS_BASE = [
  { pairId: 'condon', label: 'Preservativo', image: '/images/metodos/condon.jpg', hint: 'Doble protección' },
  { pairId: 'pastillas', label: 'Pastillas', image: '/images/metodos/pastillas.jpg', hint: 'Toma diaria' },
  { pairId: 'inyeccion', label: 'Inyectable', image: '/images/metodos/inyeccion.svg', hint: 'Cada 1 o 3 meses' },
  { pairId: 'implante', label: 'Implante', image: '/images/metodos/implante.svg', hint: 'Dura 3 años' },
  { pairId: 'diu', label: 'T de Cobre', image: '/images/metodos/diu.svg', hint: 'Sin hormonas' },
  { pairId: 'emergencia', label: 'AOE 72h', image: '/images/metodos/emergencia.svg', hint: 'Uso excepcional' }
];

function createShuffledDeck() {
  const deck = [...MEMORY_CARDS_BASE, ...MEMORY_CARDS_BASE].map((card, idx) => ({
    ...card,
    uid: `${card.pairId}-${idx}`
  }));
  for (let i = deck.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [deck[i], deck[j]] = [deck[j], deck[i]];
  }
  return deck;
}

const SCENARIOS = [
  {
    id: 1,
    image: '/images/mitos/escena1.svg',
    title: 'Presión en la relación',
    situation: 'Tu pareja te dice: "Si de verdad me quieres, no hace falta usar preservativo, confía en mí". ¿Qué decides hacer?',
    options: [
      {
        text: 'Acepto para no discutir ni perder la relación.',
        isBest: false,
        feedback: 'El cariño verdadero nunca exige poner en riesgo tu salud ni tu proyecto de vida. Quien te respeta, respeta tus límites y tu cuidado.'
      },
      {
        text: 'Mantengo mi límite con firmeza: sin preservativo no hay relación sexual.',
        isBest: true,
        feedback: '¡Excelente decisión! Cuidar tu salud y exigir respeto mutuo es un derecho irrenunciable.'
      }
    ]
  },
  {
    id: 2,
    image: '/images/mitos/escena2.svg',
    title: 'Duda médica en Loreto',
    situation: 'Un amigo o amiga tiene una duda urgente sobre métodos anticonceptivos o cree tener síntomas de una ITS, pero tiene miedo de ir a la posta médica porque cree que no lo atenderán sin sus padres.',
    options: [
      {
        text: 'Le recomiendo buscar remedios caseros o preguntar en grupos de Facebook.',
        isBest: false,
        feedback: 'Automedicarse o seguir consejos sin base médica puede empeorar el problema. ¡Evita riesgos innecesarios!'
      },
      {
        text: 'Le informo que en los centros de salud de GERESA Loreto hay atención diferenciada gratuita y confidencial para adolescentes.',
        isBest: true,
        feedback: '¡Muy bien! Acudir a profesionales capacitados garantiza un diagnóstico seguro, gratuito y confidencial.'
      }
    ]
  },
  {
    id: 3,
    image: '/images/mitos/escena3.svg',
    title: 'Rumor en el colegio',
    situation: 'En el recreo escuchas a varios compañeros decir que "lavarse con agua y limón después de tener relaciones evita el embarazo".',
    options: [
      {
        text: 'Aclaro con respeto que es un mito peligroso y comparto información confiable de NEXA.',
        isBest: true,
        feedback: '¡Genial! Derribar mitos entre pares ayuda a prevenir embarazos no planificados e infecciones.'
      },
      {
        text: 'Me quedo callado/a y asumo que tal vez sí funciona.',
        isBest: false,
        feedback: 'Los mitos se propagan por el silencio. Informarse con fuentes científicas protege a toda tu comunidad escolar.'
      }
    ]
  }
];

export default function TabMitosYJuegos() {
  const [activeGame, setActiveGame] = useState('quiz'); // 'quiz' | 'memory' | 'scenarios'

  // Game 1: Step-by-step interactive quiz
  const [quizIndex, setQuizIndex] = useState(0);
  const [quizSelected, setQuizSelected] = useState(null);
  const [quizScore, setQuizScore] = useState(0);
  const [quizStreak, setQuizStreak] = useState(0);
  const [quizFinished, setQuizFinished] = useState(false);

  // Game 2: Memory Flip Cards with Images
  const [deck, setDeck] = useState(() => createShuffledDeck());
  const [flippedUids, setFlippedUids] = useState([]);
  const [matchedPairs, setMatchedPairs] = useState([]);
  const [moves, setMoves] = useState(0);
  const [isChecking, setIsChecking] = useState(false);

  // Game 3: Interactive Story Scenarios
  const [scenarioIndex, setScenarioIndex] = useState(0);
  const [scenarioChoice, setScenarioChoice] = useState(null);
  const [wellbeingPoints, setWellbeingPoints] = useState(0);
  const [scenariosFinished, setScenariosFinished] = useState(false);

  // Handlers Game 1
  const currentQuestion = QUIZ_QUESTIONS[quizIndex];
  const handleQuizSelect = (choice) => {
    if (quizSelected) return;
    const isCorrect = currentQuestion.correct === choice;
    setQuizSelected({ choice, isCorrect });
    if (isCorrect) {
      setQuizScore((s) => s + 1);
      setQuizStreak((st) => st + 1);
    } else {
      setQuizStreak(0);
    }
  };

  const handleNextQuestion = () => {
    if (quizIndex + 1 < QUIZ_QUESTIONS.length) {
      setQuizIndex((i) => i + 1);
      setQuizSelected(null);
    } else {
      setQuizFinished(true);
    }
  };

  const resetQuiz = () => {
    setQuizIndex(0);
    setQuizSelected(null);
    setQuizScore(0);
    setQuizStreak(0);
    setQuizFinished(false);
  };

  // Handlers Game 2 (Memory)
  const handleFlipCard = (card) => {
    if (
      isChecking ||
      flippedUids.includes(card.uid) ||
      matchedPairs.includes(card.pairId)
    ) {
      return;
    }

    const nextFlipped = [...flippedUids, card.uid];
    setFlippedUids(nextFlipped);

    if (nextFlipped.length === 2) {
      setMoves((m) => m + 1);
      setIsChecking(true);
      const [firstUid, secondUid] = nextFlipped;
      const firstCard = deck.find((c) => c.uid === firstUid);
      const secondCard = deck.find((c) => c.uid === secondUid);

      if (firstCard.pairId === secondCard.pairId) {
        setMatchedPairs((prev) => [...prev, firstCard.pairId]);
        setFlippedUids([]);
        setIsChecking(false);
      } else {
        setTimeout(() => {
          setFlippedUids([]);
          setIsChecking(false);
        }, 800);
      }
    }
  };

  const resetMemory = () => {
    setDeck(createShuffledDeck());
    setFlippedUids([]);
    setMatchedPairs([]);
    setMoves(0);
    setIsChecking(false);
  };

  // Handlers Game 3 (Scenarios)
  const currentScenario = SCENARIOS[scenarioIndex];
  const handleScenarioPick = (idx) => {
    if (scenarioChoice !== null) return;
    setScenarioChoice(idx);
    if (currentScenario.options[idx].isBest) {
      setWellbeingPoints((p) => p + 1);
    }
  };

  const handleNextScenario = () => {
    if (scenarioIndex + 1 < SCENARIOS.length) {
      setScenarioIndex((i) => i + 1);
      setScenarioChoice(null);
    } else {
      setScenariosFinished(true);
    }
  };

  const resetScenarios = () => {
    setScenarioIndex(0);
    setScenarioChoice(null);
    setWellbeingPoints(0);
    setScenariosFinished(false);
  };

  return (
    <div className="view-transition">
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-8 pb-16 space-y-16">
        
        {/* ===============================================================
            PARTE 1: MITOS Y VERDADES (EN FORMA VERTICAL CON IMÁGENES)
            =============================================================== */}
        <div className="space-y-8">
          <div className="text-center max-w-3xl mx-auto space-y-3">
            <span className="inline-block px-4 py-1.5 rounded-full bg-olive-100 text-olive-700 font-bold text-xs uppercase tracking-wider">
              Información Basada en Evidencia
            </span>
            <h1 className="font-display font-extrabold text-3xl sm:text-5xl text-olive-800">
              Mitos y Verdades sobre la ESI
            </h1>
            <p className="text-lg text-olive-700/90">
              Revisa uno a uno los mitos más frecuentes en nuestra región y descubre la verdad científica antes de jugar.
            </p>
          </div>

          {/* Lista Vertical Separada */}
          <div className="max-w-4xl mx-auto space-y-6">
            {MYTHS_AND_TRUTHS_GUIDE.map((item) => (
              <article
                key={item.id}
                className="bg-white rounded-[2rem] p-5 sm:p-7 border border-beige-200 shadow-card grid grid-cols-1 md:grid-cols-12 gap-6 items-center hover:shadow-lg transition"
              >
                {/* Imagen acorde a cada mito/verdad */}
                <div className="md:col-span-4 flex flex-col items-center">
                  <img
                    src={item.image}
                    alt={item.topic}
                    className="w-full max-w-[220px] h-40 object-cover rounded-2xl border border-beige-200 shadow-sm"
                  />
                  <span className="mt-2.5 px-3 py-1 rounded-full bg-beige-100 text-olive-700 font-bold text-[11px] uppercase tracking-wide">
                    {item.topic}
                  </span>
                </div>

                {/* Mito y Verdad separados verticalmente */}
                <div className="md:col-span-8 space-y-3.5">
                  {/* Primero: El Mito */}
                  <div className="p-4 rounded-2xl bg-apricot-100/70 border border-apricot-200">
                    <span className="inline-flex items-center gap-1.5 text-xs font-extrabold uppercase tracking-wider text-apricot-700 mb-1">
                      <span>✕</span> Mito común
                    </span>
                    <p className="font-display font-bold text-base sm:text-lg text-olive-900">
                      {item.myth}
                    </p>
                  </div>

                  {/* Segundo: La Verdad */}
                  <div className="p-4 rounded-2xl bg-olive-50 border border-olive-200">
                    <span className="inline-flex items-center gap-1.5 text-xs font-extrabold uppercase tracking-wider text-olive-700 mb-1">
                      <span>✓</span> Verdad científica
                    </span>
                    <p className="text-sm sm:text-base text-olive-800 leading-relaxed">
                      {item.truth}
                    </p>
                  </div>
                </div>
              </article>
            ))}
          </div>
        </div>

        {/* SEPARADOR VISUAL CLARO */}
        <div className="border-t-2 border-dashed border-beige-300"></div>

        {/* ===============================================================
            PARTE 2: ZONA DE JUEGOS INTERACTIVOS DINÁMICOS Y CREATIVOS
            =============================================================== */}
        <div className="space-y-8">
          <div className="text-center max-w-3xl mx-auto space-y-3">
            <span className="inline-block px-4 py-1.5 rounded-full bg-plum-100 text-plum-700 font-bold text-xs uppercase tracking-wider">
              Aprende Jugando
            </span>
            <h2 className="font-display font-extrabold text-3xl sm:text-4xl text-olive-800">
              Zona de Juegos Interactivos
            </h2>
            <p className="text-base text-olive-700/90">
              Pon a prueba tu memoria y criterio con estos 3 minijuegos dinámicos con imágenes.
            </p>
          </div>

          {/* Selector de Juegos */}
          <div className="flex flex-wrap justify-center gap-3">
            <button
              type="button"
              onClick={() => setActiveGame('quiz')}
              className={`px-5 py-3 rounded-2xl font-display font-bold text-sm transition cursor-pointer flex items-center gap-2 border ${
                activeGame === 'quiz'
                  ? 'bg-plum-600 text-white border-plum-600 shadow-md'
                  : 'bg-white text-olive-800 border-beige-200 hover:bg-beige-100'
              }`}
            >
              <span>🎯</span>
              <span>1. Desafío Paso a Paso</span>
            </button>

            <button
              type="button"
              onClick={() => setActiveGame('memory')}
              className={`px-5 py-3 rounded-2xl font-display font-bold text-sm transition cursor-pointer flex items-center gap-2 border ${
                activeGame === 'memory'
                  ? 'bg-olive-600 text-white border-olive-600 shadow-md'
                  : 'bg-white text-olive-800 border-beige-200 hover:bg-beige-100'
              }`}
            >
              <span>🃏</span>
              <span>2. Memoria de Métodos</span>
            </button>

            <button
              type="button"
              onClick={() => setActiveGame('scenarios')}
              className={`px-5 py-3 rounded-2xl font-display font-bold text-sm transition cursor-pointer flex items-center gap-2 border ${
                activeGame === 'scenarios'
                  ? 'bg-apricot-400 text-olive-950 border-apricot-500 shadow-md'
                  : 'bg-white text-olive-800 border-beige-200 hover:bg-beige-100'
              }`}
            >
              <span>🧭</span>
              <span>3. Aventura en Loreto</span>
            </button>
          </div>

          {/* JUEGO 1: DESAFÍO PASO A PASO CON IMÁGENES Y RACHA */}
          {activeGame === 'quiz' && (
            <div className="bg-white rounded-[2.5rem] p-6 sm:p-10 border border-beige-200 shadow-card max-w-3xl mx-auto view-transition">
              {!quizFinished ? (
                <div className="space-y-6">
                  {/* Barra superior de progreso y racha */}
                  <div className="flex flex-wrap items-center justify-between gap-3">
                    <span className="px-3.5 py-1.5 rounded-full bg-plum-100 text-plum-700 font-bold text-xs">
                      Pregunta {quizIndex + 1} de {QUIZ_QUESTIONS.length}
                    </span>
                    <div className="flex items-center gap-2">
                      {quizStreak > 1 && (
                        <span className="px-3 py-1 rounded-full bg-apricot-100 text-apricot-700 font-bold text-xs animate-bounce">
                          🔥 Racha x{quizStreak}
                        </span>
                      )}
                      <span className="px-3.5 py-1.5 rounded-full bg-olive-100 text-olive-800 font-bold text-xs">
                        Puntos: {quizScore}
                      </span>
                    </div>
                  </div>

                  {/* Barra de progreso */}
                  <div className="w-full h-2.5 bg-beige-100 rounded-full overflow-hidden">
                    <div
                      className="h-full bg-plum-500 transition-all duration-300"
                      style={{ width: `${((quizIndex + (quizSelected ? 1 : 0)) / QUIZ_QUESTIONS.length) * 100}%` }}
                    ></div>
                  </div>

                  {/* Tarjeta central con imagen */}
                  <div className="bg-beige-50 rounded-3xl p-6 border border-beige-200 flex flex-col items-center text-center space-y-5">
                    <img
                      src={currentQuestion.image}
                      alt="Ilustración pregunta"
                      className="w-48 h-36 object-cover rounded-2xl border border-beige-200 shadow-sm"
                    />
                    <p className="font-display font-extrabold text-xl sm:text-2xl text-olive-800 leading-snug max-w-xl">
                      {currentQuestion.statement}
                    </p>

                    {!quizSelected ? (
                      <div className="grid grid-cols-2 gap-4 w-full max-w-md pt-2">
                        <button
                          type="button"
                          onClick={() => handleQuizSelect('mito')}
                          className="py-3.5 px-6 rounded-2xl bg-white hover:bg-plum-600 hover:text-white font-display font-bold text-base text-olive-800 border-2 border-beige-300 hover:border-plum-600 transition cursor-pointer shadow-sm"
                        >
                          ✕ Es Mito
                        </button>
                        <button
                          type="button"
                          onClick={() => handleQuizSelect('realidad')}
                          className="py-3.5 px-6 rounded-2xl bg-white hover:bg-olive-600 hover:text-white font-display font-bold text-base text-olive-800 border-2 border-beige-300 hover:border-olive-600 transition cursor-pointer shadow-sm"
                        >
                          ✓ Es Realidad
                        </button>
                      </div>
                    ) : (
                      <div className="w-full space-y-4 view-transition">
                        <div
                          className={`p-4 rounded-2xl text-sm leading-relaxed border ${
                            quizSelected.isCorrect
                              ? 'bg-olive-100 text-olive-900 border-olive-300'
                              : 'bg-apricot-100 text-olive-950 border-apricot-300'
                          }`}
                        >
                          <strong className="block text-base mb-1">
                            {quizSelected.isCorrect ? '🎉 ¡Correcto!' : '💡 ¡Buen intento!'}
                          </strong>
                          {currentQuestion.feedback}
                        </div>
                        <button
                          type="button"
                          onClick={handleNextQuestion}
                          className="px-8 py-3.5 rounded-2xl bg-apricot-400 hover:bg-apricot-500 text-olive-950 font-display font-extrabold text-sm shadow-glow transition cursor-pointer"
                        >
                          {quizIndex + 1 < QUIZ_QUESTIONS.length ? 'Siguiente pregunta →' : 'Ver mi resultado →'}
                        </button>
                      </div>
                    )}
                  </div>
                </div>
              ) : (
                <div className="text-center py-6 space-y-5 view-transition">
                  <div className="w-20 h-20 rounded-full bg-apricot-100 text-4xl flex items-center justify-center mx-auto shadow-sm">
                    🏆
                  </div>
                  <div className="space-y-2">
                    <span className="px-3 py-1 rounded-full bg-plum-100 text-plum-700 font-bold text-xs uppercase">
                      Desafío Completado
                    </span>
                    <h3 className="font-display font-extrabold text-3xl text-olive-800">
                      Obtuviste {quizScore} de {QUIZ_QUESTIONS.length} aciertos
                    </h3>
                    <p className="text-sm text-olive-700 max-w-md mx-auto">
                      {quizScore >= 5
                        ? '¡Nivel Experto/a ESI Loreto! Estás listo/a para derribar mitos y ayudar a tus amigos con información real.'
                        : '¡Buen trabajo! Sigue repasando la guía de Mitos y Verdades para dominar todos los temas.'}
                    </p>
                  </div>
                  <button
                    type="button"
                    onClick={resetQuiz}
                    className="px-7 py-3.5 rounded-2xl bg-olive-600 hover:bg-olive-700 text-white font-display font-bold text-sm transition cursor-pointer shadow-sm"
                  >
                    Volver a jugar
                  </button>
                </div>
              )}
            </div>
          )}

          {/* JUEGO 2: MEMORIA VISUAL DE MÉTODOS (FLIP CARDS CON IMÁGENES) */}
          {activeGame === 'memory' && (
            <div className="bg-white rounded-[2.5rem] p-6 sm:p-10 border border-beige-200 shadow-card view-transition space-y-6">
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                <div>
                  <h3 className="font-display font-extrabold text-2xl text-olive-800">
                    Juego de Memoria: Métodos Anticonceptivos
                  </h3>
                  <p className="text-sm text-olive-700">
                    Voltea dos cartas y encuentra las 6 parejas de métodos anticonceptivos.
                  </p>
                </div>
                <div className="flex flex-wrap items-center gap-2.5">
                  <span className="px-3.5 py-1.5 rounded-full bg-beige-100 text-olive-800 font-bold text-xs">
                    Movimientos: {moves}
                  </span>
                  <span className="px-3.5 py-1.5 rounded-full bg-olive-100 text-olive-800 font-bold text-xs">
                    Parejas: {matchedPairs.length} / {MEMORY_CARDS_BASE.length}
                  </span>
                  <button
                    type="button"
                    onClick={resetMemory}
                    className="px-4 py-1.5 rounded-full bg-plum-100 hover:bg-plum-200 text-plum-700 font-bold text-xs transition cursor-pointer"
                  >
                    Mezclar de nuevo
                  </button>
                </div>
              </div>

              {matchedPairs.length === MEMORY_CARDS_BASE.length && (
                <div className="p-4 rounded-2xl bg-olive-100 border border-olive-300 text-olive-900 text-sm font-bold text-center view-transition">
                  🎉 ¡Felicidades! Encontraste todos los métodos anticonceptivos en {moves} movimientos.
                </div>
              )}

              <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6 gap-4">
                {deck.map((card) => {
                  const isFlipped =
                    flippedUids.includes(card.uid) || matchedPairs.includes(card.pairId);
                  const isMatched = matchedPairs.includes(card.pairId);

                  return (
                    <button
                      key={card.uid}
                      type="button"
                      onClick={() => handleFlipCard(card)}
                      className={`h-44 rounded-3xl border-2 transition-all duration-200 flex flex-col items-center justify-center p-3 cursor-pointer ${
                        isMatched
                          ? 'bg-olive-50 border-olive-400 shadow-sm'
                          : isFlipped
                          ? 'bg-white border-plum-400 shadow-md scale-[1.02]'
                          : 'bg-gradient-to-br from-plum-600 to-olive-700 border-white/30 hover:scale-[1.03] shadow-card'
                      }`}
                    >
                      {isFlipped ? (
                        <div className="flex flex-col items-center justify-between h-full w-full">
                          <img
                            src={card.image}
                            alt={card.label}
                            className="w-full h-24 object-cover rounded-2xl border border-beige-200"
                          />
                          <div className="text-center pt-1">
                            <span className="block font-display font-extrabold text-xs text-olive-900">
                              {card.label}
                            </span>
                            <span className="block text-[10px] font-semibold text-plum-600">
                              {card.hint}
                            </span>
                          </div>
                        </div>
                      ) : (
                        <div className="text-center text-white space-y-1.5">
                          <span className="block text-3xl">✦</span>
                          <span className="block font-display font-bold text-xs tracking-wider uppercase opacity-90">
                            NEXA
                          </span>
                        </div>
                      )}
                    </button>
                  );
                })}
              </div>
            </div>
          )}

          {/* JUEGO 3: AVENTURA INTERACTIVA EN LORETO (CON ESCENAS ILUSTRADAS) */}
          {activeGame === 'scenarios' && (
            <div className="bg-white rounded-[2.5rem] p-6 sm:p-10 border border-beige-200 shadow-card max-w-3xl mx-auto view-transition">
              {!scenariosFinished ? (
                <div className="space-y-6">
                  <div className="flex flex-wrap items-center justify-between gap-3">
                    <span className="px-3.5 py-1.5 rounded-full bg-apricot-100 text-apricot-700 font-bold text-xs">
                      Escena {scenarioIndex + 1} de {SCENARIOS.length} • {currentScenario.title}
                    </span>
                    <span className="px-3.5 py-1.5 rounded-full bg-olive-100 text-olive-800 font-bold text-xs">
                      Bienestar: {wellbeingPoints} / {SCENARIOS.length}
                    </span>
                  </div>

                  <div className="bg-beige-50 rounded-3xl p-6 border border-beige-200 space-y-5">
                    <div className="flex justify-center">
                      <img
                        src={currentScenario.image}
                        alt={currentScenario.title}
                        className="w-full max-w-xs h-40 object-cover rounded-2xl border border-beige-200 shadow-sm"
                      />
                    </div>

                    <p className="text-base sm:text-lg text-olive-900 font-semibold text-center leading-relaxed">
                      {currentScenario.situation}
                    </p>

                    <div className="space-y-3">
                      {currentScenario.options.map((opt, idx) => {
                        const isSelected = scenarioChoice === idx;
                        return (
                          <button
                            key={idx}
                            type="button"
                            disabled={scenarioChoice !== null}
                            onClick={() => handleScenarioPick(idx)}
                            className={`w-full text-left p-4 rounded-2xl border-2 text-sm transition cursor-pointer ${
                              isSelected
                                ? opt.isBest
                                  ? 'bg-olive-600 text-white border-olive-600 font-bold'
                                  : 'bg-apricot-400 text-olive-950 border-apricot-500 font-bold'
                                : 'bg-white border-beige-200 text-olive-800 hover:border-plum-400 hover:bg-plum-50/40'
                            }`}
                          >
                            {opt.text}
                          </button>
                        );
                      })}
                    </div>

                    {scenarioChoice !== null && (
                      <div className="space-y-4 text-center view-transition">
                        <div
                          className={`p-4 rounded-2xl text-sm text-left leading-relaxed border ${
                            currentScenario.options[scenarioChoice].isBest
                              ? 'bg-olive-100 border-olive-300 text-olive-900'
                              : 'bg-apricot-100 border-apricot-300 text-olive-950'
                          }`}
                        >
                          {currentScenario.options[scenarioChoice].feedback}
                        </div>
                        <button
                          type="button"
                          onClick={handleNextScenario}
                          className="px-8 py-3.5 rounded-2xl bg-apricot-400 hover:bg-apricot-500 text-olive-950 font-display font-extrabold text-sm shadow-glow transition cursor-pointer"
                        >
                          {scenarioIndex + 1 < SCENARIOS.length ? 'Siguiente escena →' : 'Finalizar aventura →'}
                        </button>
                      </div>
                    )}
                  </div>
                </div>
              ) : (
                <div className="text-center py-6 space-y-5 view-transition">
                  <div className="w-20 h-20 rounded-full bg-olive-100 text-4xl flex items-center justify-center mx-auto shadow-sm">
                    🧭
                  </div>
                  <div className="space-y-2">
                    <span className="px-3 py-1 rounded-full bg-olive-100 text-olive-700 font-bold text-xs uppercase">
                      Aventura Completada
                    </span>
                    <h3 className="font-display font-extrabold text-3xl text-olive-800">
                      Tomaste {wellbeingPoints} de {SCENARIOS.length} decisiones saludables
                    </h3>
                    <p className="text-sm text-olive-700 max-w-md mx-auto">
                      Cada decisión informada protege tu bienestar, tu futuro y el de toda tu comunidad en Loreto.
                    </p>
                  </div>
                  <button
                    type="button"
                    onClick={resetScenarios}
                    className="px-7 py-3.5 rounded-2xl bg-plum-600 hover:bg-plum-700 text-white font-display font-bold text-sm transition cursor-pointer shadow-sm"
                  >
                    Jugar otra vez
                  </button>
                </div>
              )}
            </div>
          )}
        </div>
      </section>
    </div>
  );
}
