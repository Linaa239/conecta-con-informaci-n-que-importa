import React, { useState } from 'react';

export default function TabFamilias() {
  const [selectedAgeGroup, setSelectedAgeGroup] = useState('12-14');

  return (
    <div className="view-transition">
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-8 pb-16 space-y-12">
        {/* Encabezado */}
        <div className="text-center max-w-3xl mx-auto space-y-3">
          <span className="inline-block px-4 py-1.5 rounded-full bg-apricot-100 text-apricot-700 font-bold text-xs uppercase tracking-wider">
            Espacio para Madres, Padres, Abuelos y Tutores
          </span>
          <h1 className="font-display font-extrabold text-3xl sm:text-5xl text-olive-800">
            Familias en Loreto: Acompañar sin Tabúes
          </h1>
          <p className="text-lg text-olive-700/90">
            Guía práctica adaptada a nuestra realidad amazónica para fortalecer la confianza en el hogar y proteger el proyecto de vida de nuestros hijos e hijas.
          </p>
        </div>

        {/* Bloque 1: Realidad Regional de Loreto */}
        <div className="bg-white rounded-[2rem] p-7 sm:p-10 border border-beige-200 shadow-card space-y-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
            <div className="lg:col-span-7 space-y-4">
              <span className="px-3 py-1 rounded-full bg-olive-100 text-olive-700 font-bold text-xs">
                Realidad de Nuestra Región
              </span>
              <h2 className="font-display font-extrabold text-2xl sm:text-3xl text-olive-800">
                ¿Por qué es urgente hablar de ESI en las familias loretanas?
              </h2>
              <p className="text-olive-700 text-sm sm:text-base leading-relaxed">
                En Loreto, tanto en zonas urbanas como <strong>Iquitos, Yurimaguas, Nauta o Requena</strong>, así como en las comunidades ribereñas del Amazonas, Marañón y Ucayali, muchos adultos crecieron bajo la idea de que hablar de sexualidad era «prohibido», «una falta de respeto» o que «despertaría la curiosidad» antes de tiempo.
              </p>
              <p className="text-olive-700 text-sm sm:text-base leading-relaxed">
                Sin embargo, la realidad regional respaldada por el <strong>INEI</strong> y <strong>GERESA Loreto</strong> demuestra lo contrario: <strong>Loreto ocupa el primer lugar nacional en embarazo adolescente (24.78% de los nacimientos)</strong>. Cuando en casa hay silencio, vergüenza o regaños, los adolescentes no dejan de tener dudas; simplemente buscan respuestas en internet, en rumores del colegio o en personas sin preparación.
              </p>
            </div>

            <div className="lg:col-span-5 space-y-4">
              <div className="bg-olive-50 rounded-3xl p-6 border border-olive-200 space-y-3">
                <h3 className="font-display font-extrabold text-lg text-olive-800">El impacto del silencio familiar</h3>
                <ul className="space-y-2.5 text-xs sm:text-sm text-olive-700">
                  <li className="flex items-start gap-2.5">
                    <span className="w-5 h-5 rounded-full bg-apricot-200 text-apricot-700 flex items-center justify-center font-bold shrink-0 mt-0.5">!</span>
                    <span><strong>Deserción escolar:</strong> Muchas adolescentes dejan el colegio por embarazo temprano o temor al rechazo en casa.</span>
                  </li>
                  <li className="flex items-start gap-2.5">
                    <span className="w-5 h-5 rounded-full bg-apricot-200 text-apricot-700 flex items-center justify-center font-bold shrink-0 mt-0.5">!</span>
                    <span><strong>Miedo a pedir ayuda:</strong> Si no hay confianza, los jóvenes ocultan situaciones de presión, violencia o riesgo de ITS.</span>
                  </li>
                  <li className="flex items-start gap-2.5">
                    <span className="w-5 h-5 rounded-full bg-olive-200 text-olive-800 flex items-center justify-center font-bold shrink-0 mt-0.5">✓</span>
                    <span><strong>La solución empieza en casa:</strong> Un hogar que escucha sin juzgar reduce drásticamente las conductas de riesgo.</span>
                  </li>
                </ul>
              </div>
            </div>
          </div>
        </div>

        {/* Bloque 2: Guía por Edades (Interactiva) */}
        <div className="bg-beige-100 rounded-[2rem] p-7 sm:p-10 border border-beige-200 space-y-6">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <div>
              <h2 className="font-display font-extrabold text-2xl sm:text-3xl text-olive-800">
                ¿Cómo conversar según su etapa?
              </h2>
              <p className="text-sm text-olive-700 mt-1">
                Selecciona la edad de tu hijo, hija o familiar adolescente para ver temas clave.
              </p>
            </div>
            <div className="flex gap-2 bg-white p-1.5 rounded-2xl border border-beige-200 self-start">
              <button
                type="button"
                onClick={() => setSelectedAgeGroup('12-14')}
                className={`px-4 py-2 rounded-xl font-bold text-xs sm:text-sm transition cursor-pointer ${
                  selectedAgeGroup === '12-14'
                    ? 'bg-olive-600 text-white shadow-sm'
                    : 'text-olive-700 hover:bg-beige-100'
                }`}
              >
                12 a 14 años (Pubertad)
              </button>
              <button
                type="button"
                onClick={() => setSelectedAgeGroup('15-19')}
                className={`px-4 py-2 rounded-xl font-bold text-xs sm:text-sm transition cursor-pointer ${
                  selectedAgeGroup === '15-19'
                    ? 'bg-plum-600 text-white shadow-sm'
                    : 'text-olive-700 hover:bg-beige-100'
                }`}
              >
                15 a 19 años (Adolescencia)
              </button>
            </div>
          </div>

          {selectedAgeGroup === '12-14' ? (
            <div className="grid grid-cols-1 md:grid-cols-3 gap-5 view-transition">
              <div className="bg-white rounded-3xl p-6 border border-beige-200 shadow-sm space-y-2">
                <span className="text-xs font-bold text-olive-600 uppercase">Cambios y Autoestima</span>
                <h3 className="font-display font-bold text-lg text-olive-800">Normalizar el desarrollo físico</h3>
                <p className="text-xs sm:text-sm text-olive-700 leading-relaxed">
                  Explica con naturalidad la menstruación, las poluciones nocturnas, el cambio de voz y la higiene íntima. Evita apodos o burlas sobre su cuerpo.
                </p>
              </div>
              <div className="bg-white rounded-3xl p-6 border border-beige-200 shadow-sm space-y-2">
                <span className="text-xs font-bold text-olive-600 uppercase">Límites y Seguridad</span>
                <h3 className="font-display font-bold text-lg text-olive-800">Prevención de riesgos y redes</h3>
                <p className="text-xs sm:text-sm text-olive-700 leading-relaxed">
                  Conversa sobre el respeto a su privacidad, qué es el acoso (en el colegio, la calle o internet/WhatsApp) y que nadie debe presionarlos ni tocarlos sin su consentimiento.
                </p>
              </div>
              <div className="bg-white rounded-3xl p-6 border border-beige-200 shadow-sm space-y-2">
                <span className="text-xs font-bold text-olive-600 uppercase">Vínculo Familiar</span>
                <h3 className="font-display font-bold text-lg text-olive-800">Puertas abiertas</h3>
                <p className="text-xs sm:text-sm text-olive-700 leading-relaxed">
                  Hazles saber que cualquier pregunta es bienvenida, aunque al inicio no tengas todas las respuestas. Pueden buscar juntos información confiable en NEXA.
                </p>
              </div>
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-3 gap-5 view-transition">
              <div className="bg-white rounded-3xl p-6 border border-beige-200 shadow-sm space-y-2">
                <span className="text-xs font-bold text-plum-600 uppercase">Relaciones Sanas</span>
                <h3 className="font-display font-bold text-lg text-olive-800">Consentimiento y respeto mutuo</h3>
                <p className="text-xs sm:text-sm text-olive-700 leading-relaxed">
                  Habla sobre enamoramiento saludable: los celos, el control del celular o las presiones para tener relaciones sexuales <strong>no son amor</strong>.
                </p>
              </div>
              <div className="bg-white rounded-3xl p-6 border border-beige-200 shadow-sm space-y-2">
                <span className="text-xs font-bold text-plum-600 uppercase">Prevención Real</span>
                <h3 className="font-display font-bold text-lg text-olive-800">Anticoncepción y doble protección</h3>
                <p className="text-xs sm:text-sm text-olive-700 leading-relaxed">
                  Brinda información clara sobre métodos anticonceptivos y prevención de ITS. Hablar de prevención no los anima a iniciar su vida sexual, sino a cuidarse cuando decidan hacerlo.
                </p>
              </div>
              <div className="bg-white rounded-3xl p-6 border border-beige-200 shadow-sm space-y-2">
                <span className="text-xs font-bold text-plum-600 uppercase">Proyecto de Vida</span>
                <h3 className="font-display font-bold text-lg text-olive-800">Apoyo en salud y estudios</h3>
                <p className="text-xs sm:text-sm text-olive-700 leading-relaxed">
                  Anímalos a acudir a los servicios diferenciados para adolescentes en los centros de salud de GERESA Loreto, donde reciben consejería gratuita y confidencial.
                </p>
              </div>
            </div>
          )}
        </div>

        {/* Bloque 3: Qué decir vs Qué evitar en el diálogo */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          <div className="bg-white rounded-[2rem] p-7 sm:p-9 border border-beige-200 shadow-card space-y-4">
            <div className="flex items-center gap-2.5">
              <span className="w-8 h-8 rounded-full bg-olive-100 text-olive-700 flex items-center justify-center font-bold">✓</span>
              <h3 className="font-display font-extrabold text-xl text-olive-800">Frases que construyen confianza</h3>
            </div>
            <ul className="space-y-3 text-sm text-olive-700">
              <li className="p-3.5 rounded-2xl bg-olive-50 border border-olive-100">
                «Gracias por contarme esto. Vamos a informarnos juntos para que tomes la mejor decisión.»
              </li>
              <li className="p-3.5 rounded-2xl bg-olive-50 border border-olive-100">
                «Tu cuerpo y tus decisiones merecen respeto; nunca dejes que nadie te presione.»
              </li>
              <li className="p-3.5 rounded-2xl bg-olive-50 border border-olive-100">
                «Si alguna vez tienes una duda médica o miedo, puedes acudir a mí o ir al centro de salud.»
              </li>
            </ul>
          </div>

          <div className="bg-white rounded-[2rem] p-7 sm:p-9 border border-beige-200 shadow-card space-y-4">
            <div className="flex items-center gap-2.5">
              <span className="w-8 h-8 rounded-full bg-apricot-100 text-apricot-700 flex items-center justify-center font-bold">✕</span>
              <h3 className="font-display font-extrabold text-xl text-olive-800">Frases que debemos dejar atrás</h3>
            </div>
            <ul className="space-y-3 text-sm text-olive-700">
              <li className="p-3.5 rounded-2xl bg-apricot-100/50 border border-apricot-200">
                «De esas cosas cochinas no se habla en esta casa, todavía eres muy chico.»
              </li>
              <li className="p-3.5 rounded-2xl bg-apricot-100/50 border border-apricot-200">
                «El hombre tiene que experimentar, la mujer es la que se tiene que cuidar.»
              </li>
              <li className="p-3.5 rounded-2xl bg-apricot-100/50 border border-apricot-200">
                «Si sales embarazada, ya arruinaste tu vida y te vas de la casa.»
              </li>
            </ul>
          </div>
        </div>

        {/* Bloque 4: Derechos en Salud en Loreto */}
        <div className="bg-olive-700 text-beige-50 rounded-[2rem] p-7 sm:p-10 shadow-card flex flex-col md:flex-row items-center justify-between gap-6">
          <div className="space-y-2 max-w-2xl">
            <span className="text-xs font-bold uppercase tracking-wider text-apricot-300">
              Atención Diferenciada • MINSA / GERESA Loreto
            </span>
            <h3 className="font-display font-extrabold text-2xl">
              ¿Sabías que los adolescentes tienen derecho a consejería gratuita?
            </h3>
            <p className="text-sm text-beige-100/90 leading-relaxed">
              En los establecimientos de salud y postas médicas de toda la región Loreto existen <strong>Consultorios Diferenciados para Adolescentes</strong> (12 a 17 y 18 a 29 años). Como familia, podemos acompañarlos para que reciban orientación médica, psicológica y preventiva sin prejuicios.
            </p>
          </div>
          <div className="bg-white/10 backdrop-blur-sm border border-white/20 rounded-2xl p-5 text-center shrink-0 min-w-[200px]">
            <span className="block text-xs text-apricot-200 font-semibold">Línea Gratuita MINSA</span>
            <span className="block font-display font-extrabold text-4xl text-white my-1">113</span>
            <span className="block text-[11px] text-beige-200">Opción 3 • Salud Sexual y Reproductiva</span>
          </div>
        </div>
      </section>
    </div>
  );
}

