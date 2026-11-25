import React, { useState } from 'react';

const CONTRACEPTIVE_METHODS = [
  {
    id: 'condon',
    name: 'Preservativo (Masculino y Femenino)',
    category: 'Barrera',
    image: '/images/metodos/condon.jpg',
    effectiveness: '85% – 98%',
    protectsITS: true,
    duration: 'Uso único por relación',
    howItWorks: 'Funda delgada de látex o nitrilo que impide el paso de los espermatozoides y bloquea el contacto directo con fluidos sexuales.',
    details: [
      'Único método que brinda doble protección (embarazo + ITS como VIH, VPH, sífilis).',
      'Debe revisarse la fecha de vencimiento y que el empaque tenga aire antes de abrirlo.',
      'No uses dos condones juntos ni lubricantes con aceite (vaselina, cremas) porque los rompen.'
    ],
    availability: 'Gratuito en postas y centros de salud GERESA Loreto.'
  },
  {
    id: 'pastillas',
    name: 'Pastillas Anticonceptivas (Píldora)',
    category: 'Hormonales',
    image: '/images/metodos/pastillas.jpg',
    effectiveness: '91% – 99%',
    protectsITS: false,
    duration: 'Toma diaria (21 o 28 días)',
    howItWorks: 'Contienen dosis bajas de hormonas que evitan la ovulación y espesan el moco cervical para impedir el embarazo.',
    details: [
      'Deben tomarse todos los días a la misma hora para mantener su máxima eficacia.',
      'Pueden ayudar a regular el ciclo menstrual y disminuir cólicos intensos.',
      'NO protegen contra ITS; se recomienda combinarlas con preservativo (doble protección).'
    ],
    availability: 'Entrega gratuita tras consejería médica.'
  },
  {
    id: 'inyeccion',
    name: 'Inyectable Anticonceptivo (Mensual / Trimestral)',
    category: 'Hormonales',
    image: '/images/metodos/inyeccion.svg',
    effectiveness: '94% – 99%',
    protectsITS: false,
    duration: 'Cada 1 o 3 meses',
    howItWorks: 'Inyección intramuscular que libera hormonas de forma gradual para impedir la liberación de óvulos.',
    details: [
      'Práctica para quienes prefieren no recordar tomar una pastilla diaria.',
      'Es fundamental acudir puntualmente en la fecha indicada al centro de salud.',
      'NO protege contra infecciones de transmisión sexual (VIH, VPH, clamidia).'
    ],
    availability: 'Disponible gratuitamente en centros de salud de Loreto.'
  },
  {
    id: 'implante',
    name: 'Implante Subdérmico (El «Chip»)',
    category: 'Larga Duración',
    image: '/images/metodos/implante.svg',
    effectiveness: '99.9%',
    protectsITS: false,
    duration: 'Hasta 3 años',
    howItWorks: 'Pequeña varilla flexible del tamaño de un fósforo que se coloca bajo la piel de la cara interna del brazo con anestesia local.',
    details: [
      'Es uno de los métodos más eficaces y discretos disponibles para adolescentes y jóvenes.',
      'Es totalmente reversible: al retirarlo, la fertilidad regresa rápidamente.',
      'Requiere uso conjunto de preservativo si existe riesgo de exposición a ITS.'
    ],
    availability: 'Colocación gratuita en hospitales y postas GERESA.'
  },
  {
    id: 'diu',
    name: 'DIU (Dispositivo Intrauterino / T de Cobre)',
    category: 'Larga Duración',
    image: '/images/metodos/diu.svg',
    effectiveness: '99.2% – 99.4%',
    protectsITS: false,
    duration: 'Hasta 10 – 12 años',
    howItWorks: 'Pequeño dispositivo flexible en forma de T con cobre (sin hormonas) que un profesional coloca dentro del útero.',
    details: [
      'No altera el equilibrio hormonal natural ni requiere recordatorios diarios.',
      'Apto para mujeres jóvenes tras evaluación ginecológica previa.',
      'NO protege contra ITS; siempre complementar con preservativo en parejas no exclusivas.'
    ],
    availability: 'Servicio gratuito de planificación familiar MINSA.'
  },
  {
    id: 'emergencia',
    name: 'Anticoncepción Oral de Emergencia (AOE)',
    category: 'Emergencia',
    image: '/images/metodos/emergencia.svg',
    effectiveness: '75% – 89% (según rapidez)',
    protectsITS: false,
    duration: 'Uso excepcional (hasta 72 h)',
    howItWorks: 'Retrasa o inhibe la ovulación cuando ocurrió una relación sin protección, se rompió el preservativo o hubo violencia sexual.',
    details: [
      'Mientras más pronto se tome (idealmente antes de las 24 horas), mayor es su efectividad.',
      'No es abortiva ni reemplaza a un método anticonceptivo regular de uso continuo.',
      'NO protege contra ITS ni contra embarazos ya iniciados.'
    ],
    availability: 'Disponible gratuitamente en emergencias y postas MINSA.'
  }
];

export default function TabMetodos() {
  const [filterCat, setFilterCat] = useState('Todos');

  const categories = ['Todos', 'Barrera', 'Hormonales', 'Larga Duración', 'Emergencia'];

  const filteredMethods =
    filterCat === 'Todos'
      ? CONTRACEPTIVE_METHODS
      : CONTRACEPTIVE_METHODS.filter((m) => m.category === filterCat);

  return (
    <div className="view-transition">
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-8 pb-16 space-y-12">
        {/* Encabezado */}
        <div className="text-center max-w-3xl mx-auto space-y-3">
          <span className="inline-block px-4 py-1.5 rounded-full bg-olive-100 text-olive-700 font-bold text-xs uppercase tracking-wider">
            Salud y Prevención Responsable
          </span>
          <h1 className="font-display font-extrabold text-3xl sm:text-5xl text-olive-800">
            Métodos Anticonceptivos y Prevención de ITS
          </h1>
          <p className="text-lg text-olive-700/90">
            Conoce a detalle cada método anticonceptivo disponible en Loreto, su nivel de eficacia, cómo se usa y si protege frente a infecciones.
          </p>
        </div>

        {/* Filtros por categoría */}
        <div className="flex flex-wrap justify-center gap-2.5">
          {categories.map((cat) => (
            <button
              key={cat}
              type="button"
              onClick={() => setFilterCat(cat)}
              className={`px-4 py-2 rounded-full font-display font-bold text-xs sm:text-sm transition cursor-pointer border ${
                filterCat === cat
                  ? 'bg-olive-600 text-white border-olive-600 shadow-sm'
                  : 'bg-white text-olive-700 border-beige-200 hover:bg-beige-100'
              }`}
            >
              {cat}
            </button>
          ))}
        </div>

        {/* Grid detallado de Métodos Anticonceptivos con Imágenes */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-7">
          {filteredMethods.map((method) => (
            <article
              key={method.id}
              className="bg-white rounded-[2rem] border border-beige-200 shadow-card overflow-hidden flex flex-col justify-between hover:shadow-lg transition duration-200"
            >
              <div>
                {/* Imagen del método */}
                <div className="relative h-52 bg-beige-100 overflow-hidden border-b border-beige-200">
                  <img
                    src={method.image}
                    alt={method.name}
                    className="w-full h-full object-cover"
                  />
                  <div className="absolute top-3 left-3 flex flex-wrap gap-1.5">
                    <span className="px-3 py-1 rounded-full bg-white/95 backdrop-blur-sm text-olive-800 font-bold text-[11px] shadow-sm">
                      {method.category}
                    </span>
                    <span
                      className={`px-3 py-1 rounded-full font-bold text-[11px] shadow-sm ${
                        method.protectsITS
                          ? 'bg-olive-600 text-white'
                          : 'bg-apricot-100 text-apricot-700'
                      }`}
                    >
                      {method.protectsITS ? '✓ Protege contra ITS' : '✕ No protege contra ITS'}
                    </span>
                  </div>
                </div>

                {/* Contenido */}
                <div className="p-6 space-y-4">
                  <div>
                    <h2 className="font-display font-extrabold text-xl text-olive-800 leading-snug">
                      {method.name}
                    </h2>
                    <div className="flex flex-wrap items-center gap-2 mt-2 text-xs">
                      <span className="px-2.5 py-1 rounded-lg bg-plum-50 text-plum-700 font-bold">
                        Eficacia: {method.effectiveness}
                      </span>
                      <span className="px-2.5 py-1 rounded-lg bg-beige-100 text-olive-700 font-semibold">
                        {method.duration}
                      </span>
                    </div>
                  </div>

                  <p className="text-xs sm:text-sm text-olive-700 leading-relaxed">
                    <strong>¿Cómo funciona?</strong> {method.howItWorks}
                  </p>

                  <ul className="space-y-1.5 text-xs text-olive-700 list-disc list-inside bg-beige-50 p-3.5 rounded-2xl border border-beige-200">
                    {method.details.map((detail, idx) => (
                      <li key={idx} className="leading-relaxed">
                        {detail}
                      </li>
                    ))}
                  </ul>
                </div>
              </div>

              <div className="px-6 py-3.5 bg-olive-50 border-t border-olive-100 text-[11px] font-semibold text-olive-800 flex items-center gap-2">
                <span>🏥</span>
                <span>{method.availability}</span>
              </div>
            </article>
          ))}
        </div>

        {/* Nota de Doble Protección */}
        <div className="bg-beige-100 rounded-[2rem] p-6 sm:p-8 border border-beige-200 flex flex-col md:flex-row items-center gap-6">
          <div className="w-14 h-14 rounded-2xl bg-olive-600 text-white flex items-center justify-center text-2xl shrink-0 shadow-sm">
            🛡️
          </div>
          <div className="space-y-1 text-center md:text-left">
            <h3 className="font-display font-extrabold text-xl text-olive-800">
              ¿Qué es la Doble Protección?
            </h3>
            <p className="text-sm text-olive-700 leading-relaxed">
              Consiste en combinar un método de alta eficacia contra el embarazo (como el implante, inyectable o pastillas) <strong>junto con el preservativo</strong>. Así te proteges al mismo tiempo de embarazos no planificados y de Infecciones de Transmisión Sexual.
            </p>
          </div>
        </div>

        {/* Bloque ITS */}
        <div className="bg-plum-600 text-white rounded-[2rem] p-7 sm:p-10 shadow-card space-y-6">
          <h2 className="font-display font-extrabold text-2xl sm:text-3xl">
            Infecciones de Transmisión Sexual (ITS)
          </h2>
          <p className="text-plum-100 text-sm sm:text-base leading-relaxed">
            Las ITS son infecciones que se contagian principalmente durante las relaciones sexuales sin protección. Muchas no presentan síntomas al inicio, por lo que el uso del preservativo y los chequeos médicos periódicos en centros de salud de GERESA Loreto son fundamentales.
          </p>
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 pt-2">
            <div className="bg-plum-700/80 p-4 rounded-2xl">
              <strong className="block text-apricot-300 mb-1">VIH / SIDA</strong>
              <p className="text-xs text-plum-100">
                Ataca el sistema inmune. Prevenible con preservativo y tratable con TARGA gratuito.
              </p>
            </div>
            <div className="bg-plum-700/80 p-4 rounded-2xl">
              <strong className="block text-apricot-300 mb-1">VPH (Papiloma)</strong>
              <p className="text-xs text-plum-100">
                Virus muy común. Prevenible mediante vacuna gratuita en el esquema nacional y controles médicos.
              </p>
            </div>
            <div className="bg-plum-700/80 p-4 rounded-2xl">
              <strong className="block text-apricot-300 mb-1">Sífilis y Clamidia</strong>
              <p className="text-xs text-plum-100">
                Infecciones bacterianas curables con tratamiento médico oportuno en cualquier posta de salud.
              </p>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}

