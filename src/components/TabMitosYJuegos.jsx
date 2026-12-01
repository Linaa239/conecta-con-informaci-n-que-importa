import React, { useState } from 'react';
import MobileCarousel from './MobileCarousel';
import MobilePopup from './MobilePopup';

const MYTHS_AND_TRUTHS_GUIDE = [
  {
    id: 1,
    image: '/images/mitos/mito1.svg',
    topic: 'Inicio Sexual y Embarazo',
    myth: '«En la primera relación sexual no hay riesgo de embarazo.»',
    truth: 'Desde la primera ovulación y eyaculación existe posibilidad de embarazo. No importa si es la primera vez; la única forma de prevenirlo es usando un método anticonceptivo eficaz desde el inicio.'
  },
  {
    id: 2,
    image: '/images/mitos/mito2.svg',
    topic: 'Educación Sexual Integral',
    myth: '«Hablar de Educación Sexual Integral adelanta el inicio de las relaciones sexuales.»',
    truth: 'La evidencia científica (UNESCO / MINSA) demuestra lo contrario: los adolescentes con ESI retrasan su inicio sexual, se cuidan mejor y toman decisiones más responsables.'
  },
  {
    id: 3,
    image: '/images/mitos/mito3.svg',
    topic: 'Uso del Preservativo',
    myth: '«Usar dos preservativos juntos protege el doble.»',
    truth: 'Colocar dos condones al mismo tiempo genera fricción entre el látex, aumentando muchísimo el riesgo de que se rompan o se deslicen. Siempre debe usarse uno solo correctamente.'
  },
  {
    id: 4,
    image: '/images/mitos/mito4.svg',
    topic: 'Método del Retiro',
    myth: '«El método del retiro (acabar afuera) es seguro para evitar un embarazo.»',
    truth: 'Es muy poco efectivo. Antes de la eyaculación, el líquido preseminal puede contener espermatozoides capaces de producir un embarazo, y además no protege contra ninguna ITS.'
  },
  {
    id: 5,
    image: '/images/mitos/mito5.svg',
    topic: 'Remedios Caseros',
    myth: '«Lavarse con agua o limón después de tener relaciones evita el embarazo.»',
    truth: 'Falso y peligroso. Los espermatozoides llegan al cuello uterino en segundos; los lavados o sustancias ácidas no previenen el embarazo y pueden causar infecciones graves.'
  },
  {
    id: 6,
    image: '/images/mitos/mito6.svg',
    topic: 'Responsabilidad Compartida',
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
    image: '/images/juegos/escena1.svg',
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
    image: '/images/juegos/escena2.svg',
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
  { pairId: 'condon', label: 'Preservativo', image: '/images/metodos/condon.jpg' },
  { pairId: 'pastillas', label: 'Pastillas', image: '/images/metodos/pastillas.jpg' },
  { pairId: 'implante', label: 'Implante', image: '/images/metodos/implante.svg' },
  { pairId: 'diu', label: 'DIU T de Cobre', image: '/images/metodos/diu.svg' }
];

function createShuffledDeck() {
  const deck = [...MEMORY_CARDS_BASE, ...MEMORY_CARDS_BASE].map((card, index) => ({
    ...card,
    uid: index + '-' + card.pairId
  }));
  for (let i = deck.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [deck[i], deck[j]] = [deck[j], deck[i]];
  }
  return deck;
}

const MATCH_PAIRS = [
  {
    id: 'condon',
    left: 'Preservativo (Condón)',
    image: '/images/metodos/condon.jpg',
    right: 'Único método que brinda doble protección: embarazo e ITS'
  },
  {
    id: 'implante',
    left: 'Implante Subdérmico',
    image: '/images/metodos/implante.svg',
    right: 'Varilla discreta en el brazo con duración de hasta 3 años'
  },
  {
    id: 'aoe',
    left: 'Anticoncepción de Emergencia',
    image: '/images/metodos/emergencia.svg',
    right: 'Uso excepcional dentro de las primeras 72 horas'
  },
  {
    id: 'pastillas',
    left: 'Pastillas Anticonceptivas',
    image: '/images/metodos/pastillas.jpg',
    right: 'Toma diaria a la misma hora; regula el ciclo pero no protege contra ITS'
  }
];

const SHUFFLED_RIGHT = [
  MATCH_PAIRS[2],
  MATCH_PAIRS[0],
  MATCH_PAIRS[3],
  MATCH_PAIRS[1]
];

const SCENARIOS = [
  {
    id: 1,
    image: '/images/juegos/escena1.svg',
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
    image: '/images/juegos/escena2.svg',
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
    image: '/images/juegos/escena3.svg',
    title: 'Rumor en el colegio',
    situation: 'En el recreo escuchas a varios compañeros decir que "tomar agua con limón después de tener relaciones evita el embarazo".',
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
  const [activeGame, setActiveGame] = useState('quiz'); // 'quiz' | 'memory' | 'match' | 'scenarios'
  const [selectedMythPopup, setSelectedMythPopup] = useState(null);

  // Game 1: Dynamic Step-by-Step Quiz with Streak
  const [quizIdx, setQuizIdx] = useState(0);
  const [quizScore, setQuizScore] = useState(0);
  const [quizStreak, setQuizStreak] = useState(0);
  const [currentAnswer, setCurrentAnswer] = useState(null); // { choice, isCorrect }
  const [quizFinished, setQuizFinished] = useState(false);

  // Game 2: Memory Flip Cards
  const [deck, setDeck] = useState(() => createShuffledDeck());
  const [flippedIndices, setFlippedIndices] = useState([]);
  const [matchedMemoryPairs, setMatchedMemoryPairs] = useState([]);
  const [memoryMoves, setMemoryMoves] = useState(0);

  // Game 3: Match Method
  const [selectedLeft, setSelectedLeft] = useState(null);
  const [matchedIds, setMatchedIds] = useState([]);
  const [matchError, setMatchError] = useState(false);

  // Game 4: Scenarios
  const [scenarioChoices, setScenarioChoices] = useState({});

  // Handlers Game 1
  const currentQuestion = QUIZ_QUESTIONS[quizIdx];

  const handleQuizChoice = (choice) => {
    if (currentAnswer) return;
    const isCorrect = currentQuestion.correct === choice;
    setCurrentAnswer({ choice, isCorrect });
    if (isCorrect) {
      setQuizScore(prev => prev + 1);
      setQuizStreak(prev => prev + 1);
    } else {
      setQuizStreak(0);
    }
  };

  const handleNextQuestion = () => {
    if (quizIdx + 1 < QUIZ_QUESTIONS.length) {
      setQuizIdx(prev => prev + 1);
      setCurrentAnswer(null);
    } else {
      setQuizFinished(true);
    }
  };

  const resetQuiz = () => {
    setQuizIdx(0);
    setQuizScore(0);
    setQuizStreak(0);
    setCurrentAnswer(null);
    setQuizFinished(false);
  };

  // Handlers Game 2 (Memory)
  const handleCardFlip = (index) => {
    if (
      flippedIndices.length === 2 ||
      flippedIndices.includes(index) ||
      matchedMemoryPairs.includes(deck[index].pairId)
    ) {
      return;
    }

    const newFlipped = [...flippedIndices, index];
    setFlippedIndices(newFlipped);

    if (newFlipped.length === 2) {
      setMemoryMoves(prev => prev + 1);
      const [firstIdx, secondIdx] = newFlipped;
      if (deck[firstIdx].pairId === deck[secondIdx].pairId) {
        setMatchedMemoryPairs(prev => [...prev, deck[firstIdx].pairId]);
        setFlippedIndices([]);
      } else {
        setTimeout(() => {
          setFlippedIndices([]);
        }, 800);
      }
    }
  };

  const resetMemory = () => {
    setDeck(createShuffledDeck());
    setFlippedIndices([]);
    setMatchedMemoryPairs([]);
    setMemoryMoves(0);
  };

  // Handlers Game 3 (Match)
  const handleRightClick = (rightId) => {
    if (!selectedLeft || matchedIds.includes(rightId)) return;
    if (selectedLeft === rightId) {
      setMatchedIds(prev => [...prev, rightId]);
      setSelectedLeft(null);
      setMatchError(false);
    } else {
      setMatchError(true);
      setTimeout(() => {
        setMatchError(false);
        setSelectedLeft(null);
      }, 650);
    }
  };

  const resetMatch = () => {
    setSelectedLeft(null);
    setMatchedIds([]);
    setMatchError(false);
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
              Conoce paso a paso la verdad científica detrás de las creencias más comunes en Loreto.
            </p>
          </div>

          {/* VERSIÓN MÓVIL: Carrusel de Mitos + Popup con la Verdad Científica */}
          <MobileCarousel
            items={MYTHS_AND_TRUTHS_GUIDE}
            accentColor="plum"
            label="Desliza los mitos y descubre la verdad"
            renderItem={(item, idx) => (
              <article className="bg-white rounded-[2rem] border border-beige-200 shadow-card overflow-hidden flex flex-col">
                <div className="bg-beige-100 flex items-center justify-center p-4 border-b border-beige-200">
                  <img
                    src={item.image}
                    alt={item.topic}
                    className="w-full h-40 object-contain rounded-2xl"
                  />
                </div>
                <div className="p-5 space-y-3.5">
                  <span className="text-[11px] font-extrabold uppercase tracking-wider text-plum-600 block">
                    #{idx + 1} • {item.topic}
                  </span>
                  <div className="p-3.5 rounded-2xl bg-apricot-100/75 border border-apricot-200">
                    <span className="inline-flex items-center gap-1.5 text-[11px] font-extrabold uppercase tracking-wider text-apricot-700 mb-1">
                      <span>✕</span> Mito común
                    </span>
                    <p className="font-display font-bold text-sm text-olive-900 leading-snug">
                      {item.myth}
                    </p>
                  </div>
                  <button
                    type="button"
                    onClick={() => setSelectedMythPopup(item)}
                    className="w-full py-3 rounded-2xl bg-olive-600 hover:bg-olive-700 text-white font-display font-bold text-xs shadow-sm transition cursor-pointer flex items-center justify-center gap-1.5"
                  >
                    <span>✓ Ver Verdad Científica</span>
                    <span>→</span>
                  </button>
                </div>
              </article>
            )}
          />

          {/* VERSIÓN ESCRITORIO: Lista VERTICAL de Mitos y Verdades con imagen acorde */}
          <div className="hidden md:block max-w-4xl mx-auto space-y-6">
            {MYTHS_AND_TRUTHS_GUIDE.map((item, idx) => (
              <article
                key={item.id}
                className="bg-white rounded-[2rem] border border-beige-200 shadow-card overflow-hidden grid grid-cols-1 md:grid-cols-12 hover:shadow-lg transition duration-200"
              >
                {/* Imagen acorde al tema */}
                <div className="md:col-span-4 bg-beige-100 flex items-center justify-center p-4 border-b md:border-b-0 md:border-r border-beige-200">
                  <img
                    src={item.image}
                    alt={item.topic}
                    className="w-full h-44 md:h-48 object-contain rounded-2xl"
                  />
                </div>

                {/* Contenido vertical: Primero Mito, abajo Verdad */}
                <div className="md:col-span-8 p-6 sm:p-7 flex flex-col justify-center space-y-4">
                  <div className="flex items-center justify-between">
                    <span className="text-xs font-extrabold uppercase tracking-wider text-plum-600">
                      #{idx + 1} • {item.topic}
                    </span>
                  </div>

                  {/* Primero: EL MITO */}
                  <div className="p-4 rounded-2xl bg-apricot-100/75 border border-apricot-200">
                    <span className="inline-flex items-center gap-1.5 text-xs font-extrabold uppercase tracking-wider text-apricot-700 mb-1">
                      <span>✕</span> Mito común
                    </span>
                    <p className="font-display font-bold text-base sm:text-lg text-olive-900 leading-snug">
                      {item.myth}
                    </p>
                  </div>

                  {/* Luego: LA VERDAD */}
                  <div className="p-4 rounded-2xl bg-olive-50 border border-olive-200">
                    <span className="inline-flex items-center gap-1.5 text-xs font-extrabold uppercase tracking-wider text-olive-700 mb-1">
                      <span>✓</span> Verdad científica
                    </span>
                    <p className="text-sm text-olive-800 leading-relaxed">
                      {item.truth}
                    </p>
                  </div>
                </div>
              </article>
            ))}
          </div>
        </div>

        {/* SEPARADOR VISUAL */}
        <div className="border-t-2 border-dashed border-beige-300"></div>

        {/* ===============================================================
            PARTE 2: ZONA DE JUEGOS CREATIVOS Y DINÁMICOS CON IMÁGENES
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
              ¡Pon a prueba lo aprendido con nuestros 4 juegos dinámicos ilustrados!
            </p>
          </div>

          {/* Selector de los 4 Juegos */}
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
              <span>1. Desafío con Racha</span>
            </button>

            <button
              type="button"
              onClick={() => setActiveGame('memory')}
              className={`px-5 py-3 rounded-2xl font-display font-bold text-sm transition cursor-pointer flex items-center gap-2 border ${
                activeGame === 'memory'
                  ? 'bg-apricot-400 text-olive-950 border-apricot-500 shadow-md'
                  : 'bg-white text-olive-800 border-beige-200 hover:bg-beige-100'
              }`}
            >
              <span>🃏</span>
              <span>2. Memoria Visual ESI</span>
            </button>

            <button
              type="button"
              onClick={() => setActiveGame('match')}
              className={`px-5 py-3 rounded-2xl font-display font-bold text-sm transition cursor-pointer flex items-center gap-2 border ${
                activeGame === 'match'
                  ? 'bg-olive-600 text-white border-olive-600 shadow-md'
                  : 'bg-white text-olive-800 border-beige-200 hover:bg-beige-100'
              }`}
            >
              <span>🧩</span>
              <span>3. Conecta el Método</span>
            </button>

            <button
              type="button"
              onClick={() => setActiveGame('scenarios')}
              className={`px-5 py-3 rounded-2xl font-display font-bold text-sm transition cursor-pointer flex items-center gap-2 border ${
                activeGame === 'scenarios'
                  ? 'bg-plum-700 text-white border-plum-700 shadow-md'
                  : 'bg-white text-olive-800 border-beige-200 hover:bg-beige-100'
              }`}
            >
              <span>🧭</span>
              <span>4. Historias en Loreto</span>
            </button>
          </div>

          {/* JUEGO 1: DESAFÍO PASO A PASO CON RACHA E IMAGEN */}
          {activeGame === 'quiz' && (
            <div className="max-w-3xl mx-auto bg-white rounded-[2.5rem] p-7 sm:p-10 border border-beige-200 shadow-card view-transition">
              {!quizFinished ? (
                <div className="space-y-6">
                  {/* Barra superior de progreso y racha */}
                  <div className="flex flex-wrap items-center justify-between gap-3">
                    <span className="text-xs font-extrabold uppercase tracking-wider text-olive-700">
                      Pregunta {quizIdx + 1} de {QUIZ_QUESTIONS.length}
                    </span>
                    <div className="flex items-center gap-2">
                      <span className="px-3 py-1 rounded-full bg-apricot-100 text-apricot-700 font-bold text-xs">
                        🔥 Racha: {quizStreak}
                      </span>
                      <span className="px-3 py-1 rounded-full bg-plum-100 text-plum-700 font-bold text-xs">
                        Puntos: {quizScore}
                      </span>
                    </div>
                  </div>

                  {/* Barra de progreso visual */}
                  <div className="w-full h-2.5 bg-beige-100 rounded-full overflow-hidden">
                    <div
                      className="h-full bg-gradient-to-r from-olive-500 to-plum-500 transition-all duration-300"
                      style={{ width: `${((quizIdx + (currentAnswer ? 1 : 0)) / QUIZ_QUESTIONS.length) * 100}%` }}
                    ></div>
                  </div>

                  {/* Tarjeta central con ilustración */}
                  <div className="bg-beige-50 rounded-3xl p-6 border border-beige-200 text-center space-y-5">
                    <img
                      src={currentQuestion.image}
                      alt="Ilustración pregunta"
                      className="w-56 h-40 object-contain mx-auto rounded-2xl bg-white p-2 shadow-sm border border-beige-200"
                    />
                    <p className="font-display font-extrabold text-xl sm:text-2xl text-olive-900 leading-snug">
                      {currentQuestion.statement}
                    </p>
                  </div>

                  {/* Botones de respuesta o feedback */}
                  {!currentAnswer ? (
                    <div className="grid grid-cols-2 gap-4">
                      <button
                        type="button"
                        onClick={() => handleQuizChoice('mito')}
                        className="py-4 rounded-2xl bg-apricot-100 hover:bg-apricot-400 text-olive-950 font-display font-extrabold text-base border border-apricot-300 transition cursor-pointer shadow-sm"
                      >
                        ✕ Es Mito
                      </button>
                      <button
                        type="button"
                        onClick={() => handleQuizChoice('realidad')}
                        className="py-4 rounded-2xl bg-olive-100 hover:bg-olive-600 hover:text-white text-olive-900 font-display font-extrabold text-base border border-olive-300 transition cursor-pointer shadow-sm"
                      >
                        ✓ Es Realidad
                      </button>
                    </div>
                  ) : (
                    <div className="space-y-4 view-transition">
                      <div
                        className={`p-5 rounded-2xl border text-sm leading-relaxed ${
                          currentAnswer.isCorrect
                            ? 'bg-olive-100 border-olive-300 text-olive-900'
                            : 'bg-apricot-100 border-apricot-300 text-olive-950'
                        }`}
                      >
                        <strong className="block text-base mb-1">
                          {currentAnswer.isCorrect ? '🎉 ¡Excelente respuesta!' : '💡 ¡Buen intento!'}
                        </strong>
                        {currentQuestion.feedback}
                      </div>
                      <button
                        type="button"
                        onClick={handleNextQuestion}
                        className="w-full py-4 rounded-2xl bg-plum-600 hover:bg-plum-700 text-white font-display font-extrabold text-base shadow-md transition cursor-pointer"
                      >
                        {quizIdx + 1 < QUIZ_QUESTIONS.length ? 'Siguiente pregunta →' : 'Ver mi resultado final →'}
                      </button>
                    </div>
                  )}
                </div>
              ) : (
                /* Pantalla Final de Resultados */
                <div className="text-center py-6 space-y-5 view-transition">
                  <div className="w-20 h-20 rounded-full bg-apricot-100 text-4xl flex items-center justify-center mx-auto shadow-sm">
                    🏆
                  </div>
                  <div className="space-y-2">
                    <span className="px-3.5 py-1 rounded-full bg-plum-100 text-plum-700 font-bold text-xs uppercase">
                      Desafío Completado
                    </span>
                    <h3 className="font-display font-extrabold text-3xl text-olive-800">
                      Obtuviste {quizScore} de {QUIZ_QUESTIONS.length} aciertos
                    </h3>
                    <p className="text-sm text-olive-700 max-w-md mx-auto">
                      {quizScore >= 5
                        ? '¡Eres un/a Guardián/a de la Verdad en Loreto! Tienes conocimientos sólidos para cuidarte y orientar con respeto.'
                        : '¡Buen trabajo! Sigue explorando las secciones de NEXA para reforzar tus conocimientos sobre ESI.'}
                    </p>
                  </div>
                  <button
                    type="button"
                    onClick={resetQuiz}
                    className="px-8 py-3.5 rounded-2xl bg-apricot-400 hover:bg-apricot-500 text-olive-950 font-display font-extrabold text-sm shadow-glow transition cursor-pointer"
                  >
                    Jugar de nuevo
                  </button>
                </div>
              )}
            </div>
          )}

          {/* JUEGO 2: MEMORIA VISUAL ESI CON IMÁGENES */}
          {activeGame === 'memory' && (
            <div className="max-w-4xl mx-auto bg-white rounded-[2.5rem] p-7 sm:p-10 border border-beige-200 shadow-card view-transition space-y-6">
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                <div>
                  <h3 className="font-display font-extrabold text-2xl text-olive-800">Memoria Visual: Métodos Anticonceptivos</h3>
                  <p className="text-sm text-olive-700">Voltea las tarjetas y encuentra los 4 pares de imágenes iguales.</p>
                </div>
                <div className="flex items-center gap-3 self-start">
                  <span className="px-4 py-2 rounded-full bg-apricot-100 text-apricot-700 font-bold text-xs sm:text-sm">
                    Movimientos: {memoryMoves}
                  </span>
                  <span className="px-4 py-2 rounded-full bg-olive-100 text-olive-800 font-bold text-xs sm:text-sm">
                    Pares: {matchedMemoryPairs.length} / {MEMORY_CARDS_BASE.length}
                  </span>
                  <button
                    type="button"
                    onClick={resetMemory}
                    className="px-4 py-2 rounded-full bg-beige-200 hover:bg-beige-300 text-olive-800 font-bold text-xs transition cursor-pointer"
                  >
                    Mezclar
                  </button>
                </div>
              </div>

              {matchedMemoryPairs.length === MEMORY_CARDS_BASE.length && (
                <div className="p-4 rounded-2xl bg-olive-100 border border-olive-300 text-olive-900 font-bold text-sm text-center">
                  🎉 ¡Felicidades! Completaste la Memoria Visual en {memoryMoves} movimientos.
                </div>
              )}

              <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
                {deck.map((card, idx) => {
                  const isFlipped = flippedIndices.includes(idx) || matchedMemoryPairs.includes(card.pairId);
                  const isMatched = matchedMemoryPairs.includes(card.pairId);
                  return (
                    <button
                      key={card.uid}
                      type="button"
                      onClick={() => handleCardFlip(idx)}
                      className={`h-40 rounded-3xl border-2 transition-all duration-300 flex flex-col items-center justify-center p-3 cursor-pointer ${
                        isFlipped
                          ? isMatched
                            ? 'bg-olive-50 border-olive-400 shadow-sm'
                            : 'bg-white border-plum-400 shadow-md'
                          : 'bg-gradient-to-br from-plum-600 to-olive-700 border-transparent hover:scale-[1.02] shadow-card text-white'
                      }`}
                    >
                      {isFlipped ? (
                        <div className="space-y-2 w-full text-center">
                          <img
                            src={card.image}
                            alt={card.label}
                            className="w-full h-24 object-cover rounded-2xl"
                          />
                          <span className="block font-display font-bold text-xs text-olive-800">{card.label}</span>
                        </div>
                      ) : (
                        <div className="text-center space-y-1">
                          <span className="text-3xl">✨</span>
                          <span className="block font-display font-bold text-xs tracking-wider uppercase text-beige-100">
                            NEXA ESI
                          </span>
                        </div>
                      )}
                    </button>
                  );
                })}
              </div>
            </div>
          )}

          {/* JUEGO 3: CONECTA EL MÉTODO VISUAL */}
          {activeGame === 'match' && (
            <div className="bg-white rounded-[2.5rem] p-7 sm:p-10 border border-beige-200 shadow-card view-transition space-y-6">
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                <div>
                  <h3 className="font-display font-extrabold text-2xl text-olive-800">Conecta el Método con su Función</h3>
                  <p className="text-sm text-olive-700">
                    Haz clic en un método ilustrado de la izquierda y únelo con su característica a la derecha.
                  </p>
                </div>
                <div className="flex items-center gap-3 self-start">
                  <span className="px-4 py-2 rounded-full bg-olive-100 text-olive-800 font-bold text-sm">
                    Emparejados: {matchedIds.length} / {MATCH_PAIRS.length}
                  </span>
                  <button
                    type="button"
                    onClick={resetMatch}
                    className="px-4 py-2 rounded-full bg-beige-200 hover:bg-beige-300 text-olive-800 font-bold text-xs transition cursor-pointer"
                  >
                    Reiniciar
                  </button>
                </div>
              </div>

              {matchedIds.length === MATCH_PAIRS.length && (
                <div className="p-4 rounded-2xl bg-olive-100 border border-olive-300 text-olive-800 text-sm font-bold text-center">
                  🎉 ¡Excelente trabajo! Conectaste todos los métodos correctamente.
                </div>
              )}

              {matchError && (
                <div className="p-3 rounded-2xl bg-apricot-100 border border-apricot-300 text-olive-900 text-xs font-bold text-center">
                  Esa pareja no coincide. ¡Inténtalo de nuevo!
                </div>
              )}

              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="space-y-3">
                  <p className="text-xs font-bold uppercase tracking-wider text-olive-600">1. Selecciona el método</p>
                  {MATCH_PAIRS.map((item) => {
                    const isMatched = matchedIds.includes(item.id);
                    const isSelected = selectedLeft === item.id;
                    return (
                      <button
                        key={item.id}
                        type="button"
                        disabled={isMatched}
                        onClick={() => setSelectedLeft(item.id)}
                        className={`w-full text-left p-3 rounded-2xl border font-display font-bold text-sm transition cursor-pointer flex items-center gap-3.5 ${
                          isMatched
                            ? 'bg-olive-100 border-olive-300 text-olive-700 opacity-75 cursor-default'
                            : isSelected
                            ? 'bg-plum-600 border-plum-600 text-white shadow-md'
                            : 'bg-beige-50 border-beige-200 text-olive-800 hover:bg-beige-100'
                        }`}
                      >
                        <img
                          src={item.image}
                          alt={item.left}
                          className="w-14 h-12 rounded-xl object-cover bg-white shrink-0 border border-beige-200"
                        />
                        <span>{isMatched ? `✓ ${item.left}` : item.left}</span>
                      </button>
                    );
                  })}
                </div>

                <div className="space-y-3">
                  <p className="text-xs font-bold uppercase tracking-wider text-plum-600">2. Elige su característica</p>
                  {SHUFFLED_RIGHT.map((item) => {
                    const isMatched = matchedIds.includes(item.id);
                    return (
                      <button
                        key={item.id}
                        type="button"
                        disabled={isMatched || !selectedLeft}
                        onClick={() => handleRightClick(item.id)}
                        className={`w-full text-left p-4 min-h-[74px] rounded-2xl border text-sm transition flex items-center ${
                          isMatched
                            ? 'bg-olive-100 border-olive-300 text-olive-800 font-semibold cursor-default'
                            : selectedLeft
                            ? 'bg-white border-plum-300 hover:bg-plum-50 text-olive-800 cursor-pointer shadow-sm'
                            : 'bg-beige-100/60 border-beige-200 text-olive-600 cursor-not-allowed'
                        }`}
                      >
                        {item.right}
                      </button>
                    );
                  })}
                </div>
              </div>
            </div>
          )}

          {/* JUEGO 4: HISTORIAS INTERACTIVAS EN LORETO CON ESCENAS ILUSTRADAS */}
          {activeGame === 'scenarios' && (
            <div className="bg-white rounded-[2.5rem] p-7 sm:p-10 border border-beige-200 shadow-card view-transition space-y-6">
              <div>
                <h3 className="font-display font-extrabold text-2xl text-olive-800">Historias Interactivas: Decisiones en Loreto</h3>
                <p className="text-sm text-olive-700">
                  Observa cada escena ilustrada y elige la respuesta más saludable y segura.
                </p>
              </div>

              {/* Versión Móvil: Carrusel de Historias */}
              <div className="lg:hidden">
                <MobileCarousel
                  items={SCENARIOS}
                  accentColor="apricot"
                  label="Desliza los casos reales"
                  renderItem={(sc) => {
                    const chosenIdx = scenarioChoices[sc.id];
                    const chosenOption = chosenIdx !== undefined ? sc.options[chosenIdx] : null;
                    return (
                      <div className="bg-beige-100 rounded-3xl overflow-hidden border border-beige-200 flex flex-col justify-between">
                        <div>
                          <img
                            src={sc.image}
                            alt={sc.title}
                            className="w-full h-36 object-cover border-b border-beige-200 bg-white"
                          />
                          <div className="p-5 space-y-2.5">
                            <span className="px-3 py-1 rounded-full bg-apricot-100 text-apricot-700 font-bold text-xs inline-block">
                              Caso #{sc.id}: {sc.title}
                            </span>
                            <p className="text-xs text-olive-800 font-medium leading-relaxed">{sc.situation}</p>
                          </div>
                        </div>

                        <div className="px-5 pb-5 space-y-3">
                          <div className="space-y-2">
                            {sc.options.map((opt, idx) => (
                              <button
                                key={idx}
                                type="button"
                                onClick={() => setScenarioChoices(prev => ({ ...prev, [sc.id]: idx }))}
                                className={`w-full text-left p-3 rounded-2xl border text-xs transition cursor-pointer ${
                                  chosenIdx === idx
                                    ? opt.isBest
                                      ? 'bg-olive-600 text-white border-olive-600 font-bold'
                                      : 'bg-apricot-400 text-olive-950 border-apricot-500 font-bold'
                                    : 'bg-white border-beige-300 text-olive-800 hover:bg-beige-50'
                                }`}
                              >
                                {opt.text}
                              </button>
                            ))}
                          </div>

                          {chosenOption && (
                            <div
                              className={`p-3 rounded-2xl text-xs leading-relaxed border ${
                                chosenOption.isBest
                                  ? 'bg-olive-100 border-olive-300 text-olive-900'
                                  : 'bg-apricot-100 border-apricot-300 text-olive-900'
                              }`}
                            >
                              {chosenOption.feedback}
                            </div>
                          )}
                        </div>
                      </div>
                    );
                  }}
                />
              </div>

              {/* Versión Escritorio: Grid 3 columnas */}
              <div className="hidden lg:grid lg:grid-cols-3 gap-6">
                {SCENARIOS.map((sc) => {
                  const chosenIdx = scenarioChoices[sc.id];
                  const chosenOption = chosenIdx !== undefined ? sc.options[chosenIdx] : null;
                  return (
                    <div key={sc.id} className="bg-beige-100 rounded-3xl overflow-hidden border border-beige-200 flex flex-col justify-between">
                      <div>
                        <img
                          src={sc.image}
                          alt={sc.title}
                          className="w-full h-40 object-cover border-b border-beige-200 bg-white"
                        />
                        <div className="p-6 space-y-3">
                          <span className="px-3 py-1 rounded-full bg-apricot-100 text-apricot-700 font-bold text-xs inline-block">
                            Caso #{sc.id}: {sc.title}
                          </span>
                          <p className="text-sm text-olive-800 font-medium leading-relaxed">{sc.situation}</p>
                        </div>
                      </div>

                      <div className="px-6 pb-6 space-y-3">
                        <div className="space-y-2.5">
                          {sc.options.map((opt, idx) => (
                            <button
                              key={idx}
                              type="button"
                              onClick={() => setScenarioChoices(prev => ({ ...prev, [sc.id]: idx }))}
                              className={`w-full text-left p-3.5 rounded-2xl border text-xs sm:text-sm transition cursor-pointer ${
                                chosenIdx === idx
                                  ? opt.isBest
                                    ? 'bg-olive-600 text-white border-olive-600 font-bold'
                                    : 'bg-apricot-400 text-olive-950 border-apricot-500 font-bold'
                                  : 'bg-white border-beige-300 text-olive-800 hover:bg-beige-50'
                              }`}
                            >
                              {opt.text}
                            </button>
                          ))}
                        </div>

                        {chosenOption && (
                          <div
                            className={`p-3.5 rounded-2xl text-xs leading-relaxed border ${
                              chosenOption.isBest
                                ? 'bg-olive-100 border-olive-300 text-olive-900'
                                : 'bg-apricot-100 border-apricot-300 text-olive-900'
                            }`}
                          >
                            {chosenOption.feedback}
                          </div>
                        )}
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
          )}
        </div>
      </section>

      {/* POPUP MÓVIL PARA VERDAD CIENTÍFICA */}
      <MobilePopup
        isOpen={!!selectedMythPopup}
        onClose={() => setSelectedMythPopup(null)}
        title={selectedMythPopup?.topic}
        badge="✓ Verdad Científica"
      >
        {selectedMythPopup && (
          <div className="space-y-4">
            <div className="bg-beige-100 rounded-2xl p-3 flex justify-center border border-beige-200">
              <img
                src={selectedMythPopup.image}
                alt={selectedMythPopup.topic}
                className="w-44 h-32 object-contain"
              />
            </div>
            <div className="p-3.5 rounded-2xl bg-apricot-100/75 border border-apricot-200">
              <span className="text-[11px] font-extrabold uppercase tracking-wider text-apricot-700 block mb-1">
                ✕ Mito común
              </span>
              <p className="font-display font-bold text-sm text-olive-900">
                {selectedMythPopup.myth}
              </p>
            </div>
            <div className="p-4 rounded-2xl bg-olive-50 border border-olive-200">
              <span className="text-[11px] font-extrabold uppercase tracking-wider text-olive-700 block mb-1">
                ✓ La verdad basada en ciencia
              </span>
              <p className="text-sm text-olive-800 leading-relaxed">
                {selectedMythPopup.truth}
              </p>
            </div>
          </div>
        )}
      </MobilePopup>
    </div>
  );
}
