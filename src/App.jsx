import React, { useState } from 'react';

const INITIAL_TESTIMONIALS = [
  {
    id: 1,
    name: 'Lucía, 16 años',
    city: 'Iquitos, Maynas',
    image: '/images/testimonio1.jpg',
    ring: 'ring-plum-100',
    badgeBg: 'bg-plum-100 text-plum-700',
    tag: '#EducaciónSinTabúes',
    tagColor: 'text-plum-600',
    time: 'Hace 2 días',
    message: 'Antes sentía vergüenza de preguntar sobre métodos anticonceptivos y cambios en mi cuerpo. NEXA me dio la confianza para informarme sin tabúes y tomar decisiones seguras sobre mi futuro.'
  },
  {
    id: 2,
    name: 'Valeria, 17 años',
    city: 'Belén, Iquitos',
    image: '/images/testimonio2.jpg',
    ring: 'ring-apricot-100',
    badgeBg: 'bg-apricot-100 text-apricot-700',
    tag: '#MitosYRealidades',
    tagColor: 'text-apricot-600',
    time: 'Hace 3 días',
    message: "Pensaba que mitos como 'en la primera vez no te embarazas' eran ciertos. Gracias a los talleres de NEXA ahora puedo orientar a mis amigas y desmentir rumores que confunden a tantos jóvenes."
  },
  {
    id: 3,
    name: 'Mateo, 18 años',
    city: 'Nauta, Loreto',
    image: '/images/testimonio3.jpg',
    ring: 'ring-olive-100',
    badgeBg: 'bg-olive-100 text-olive-700',
    tag: '#CuidadoResponsable',
    tagColor: 'text-olive-600',
    time: 'Hace 4 días',
    message: 'En el colegio casi no nos hablaban claro de ITS ni de prevención. Con la plataforma aprendí que la responsabilidad y el cuidado mutuo es de ambos, no solo de las mujeres.'
  },
  {
    id: 4,
    name: 'Kallpa, 16 años',
    city: 'Requena, Loreto',
    image: '/images/testimonio4.jpg',
    ring: 'ring-plum-100',
    badgeBg: 'bg-plum-100 text-plum-700',
    tag: '#AccesoConfidencial',
    tagColor: 'text-plum-600',
    time: 'Hace 5 días',
    message: 'Acceder a información validada por GERESA de forma confidencial desde el celular nos da tranquilidad a quienes vivimos en zonas más alejadas del río Ucayali.'
  },
  {
    id: 5,
    name: 'Renzo, 17 años',
    city: 'Yurimaguas, Loreto',
    image: '/images/testimonio5.jpg',
    ring: 'ring-olive-100',
    badgeBg: 'bg-olive-100 text-olive-700',
    tag: '#ConsentimientoYRespeto',
    tagColor: 'text-olive-600',
    time: 'Hace 1 semana',
    message: 'Como varón adolescente, sentía presión de aparentar saberlo todo. NEXA me enseñó sobre consentimiento, respeto y cuidado mutuo. Ahora hablo de esto abiertamente.'
  },
  {
    id: 6,
    name: 'Luciana, 19 años',
    city: 'Maynas, Loreto',
    image: '/images/testimonio6.jpg',
    ring: 'ring-plum-100',
    badgeBg: 'bg-plum-100 text-plum-700',
    tag: '#LiderazgoJuvenil',
    tagColor: 'text-plum-600',
    time: 'Hace 1 semana',
    message: 'Como voluntaria juvenil universitaria en Loreto, veo el impacto real de la falta de ESI. Esta plataforma es una herramienta vital para empoderar a las nuevas generaciones.'
  },
  {
    id: 7,
    name: 'Jhoel, 16 años',
    city: 'Punchana, Iquitos',
    image: '/images/testimonio7.jpg',
    ring: 'ring-apricot-100',
    badgeBg: 'bg-apricot-100 text-apricot-700',
    tag: '#DerechosEnSalud',
    tagColor: 'text-apricot-600',
    time: 'Hace 2 semanas',
    message: 'Siempre creí que acudir a la posta médica por orientación era solo para mayores. Descubrí que como adolescente tengo derecho a recibir atención diferenciada y gratuita.'
  },
  {
    id: 8,
    name: 'Tatiana, 17 años',
    city: 'Contamana, Loreto',
    image: '/images/testimonio8.jpg',
    ring: 'ring-olive-100',
    badgeBg: 'bg-olive-100 text-olive-700',
    tag: '#DiálogoFamiliar',
    tagColor: 'text-olive-600',
    time: 'Hace 2 semanas',
    message: 'Participar en las dinámicas comunitarias de NEXA me enseñó a hablar con mis padres sin miedo. Hoy en mi familia podemos dialogar con amor, respeto y sin prejuicios.'
  }
];

const MYTH_DATA = [
  {
    id: 1,
    statement: '"Hablar de Educación Sexual Integral adelanta el inicio de las relaciones sexuales en adolescentes."',
    correctAnswer: 'mito',
    explanation: '¡Correcto! Es un MITO. La evidencia científica demuestra que la ESI retrasa el inicio sexual y promueve decisiones responsables e informadas.'
  },
  {
    id: 2,
    statement: '"El consentimiento debe ser libre, entusiasta, claro y puede retirarse en cualquier momento."',
    correctAnswer: 'realidad',
    explanation: '¡Exacto! Es una REALIDAD. El consentimiento siempre es voluntario, claro y reversible en cualquier momento.'
  },
  {
    id: 3,
    statement: '"Usar doble preservativo al mismo tiempo brinda el doble de protección."',
    correctAnswer: 'mito',
    explanation: '¡Muy bien! Es un MITO. Usar dos preservativos juntos genera fricción entre el látex y aumenta el riesgo de que se rompan.'
  }
];

export default function App() {
  // Navigation & Views
  const [activeTab, setActiveTab] = useState('inicio');
  const [isAuthView, setIsAuthView] = useState(false);
  const [authTab, setAuthTab] = useState('login');
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [accountModalOpen, setAccountModalOpen] = useState(false);

  // User State
  const [currentUser, setCurrentUser] = useState({
    loggedIn: false,
    name: 'Invitado/a',
    role: 'Adolescente',
    city: 'Iquitos, Loreto',
    email: ''
  });
  const [selectedRole, setSelectedRole] = useState('Adolescente');

  // Testimonials State
  const [testimonials, setTestimonials] = useState(INITIAL_TESTIMONIALS);
  const [testiName, setTestiName] = useState('');
  const [testiCity, setTestiCity] = useState('Iquitos, Loreto');
  const [testiMsg, setTestiMsg] = useState('');

  // Myths Game State
  const [mythsAnswers, setMythsAnswers] = useState({});

  // Contact Form State
  const [contactAnon, setContactAnon] = useState(false);
  const [contactName, setContactName] = useState('');
  const [contactEmail, setContactEmail] = useState('');
  const [contactTopic, setContactTopic] = useState('duda');
  const [contactMessage, setContactMessage] = useState('');

  // Toast Notification
  const [toast, setToast] = useState({ show: false, message: '', theme: 'olive' });

  const showToast = (message, theme = 'olive') => {
    setToast({ show: true, message, theme });
    setTimeout(() => {
      setToast(prev => ({ ...prev, show: false }));
    }, 3200);
  };

  // Auth Handlers
  const handleLoginSubmit = (e) => {
    e.preventDefault();
    const email = e.target.loginEmail?.value || 'usuario@nexa.pe';
    setCurrentUser({
      loggedIn: true,
      name: email.split('@')[0],
      role: 'Adolescente',
      city: 'Iquitos, Loreto',
      email: email
    });
    setIsAuthView(false);
    showToast('¡Bienvenido/a de nuevo a NEXA Loreto!', 'olive');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleRegisterSubmit = (e) => {
    e.preventDefault();
    const name = e.target.regName?.value || 'Estudiante Loreto';
    const email = e.target.regEmail?.value || 'estudiante@nexa.pe';
    const city = e.target.regCity?.value || 'Loreto';
    setCurrentUser({
      loggedIn: true,
      name,
      role: selectedRole,
      city,
      email
    });
    setIsAuthView(false);
    showToast('¡Cuenta creada con éxito en NEXA Loreto!', 'plum');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const quickDemoLogin = () => {
    setCurrentUser({
      loggedIn: true,
      name: 'Camila Torres',
      role: 'Adolescente',
      city: 'Iquitos, Loreto',
      email: 'camila@nexa.lor'
    });
    setIsAuthView(false);
    showToast('Sesión iniciada con cuenta demo Loreto.', 'olive');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleLogout = () => {
    setCurrentUser({
      loggedIn: false,
      name: 'Invitado/a',
      role: 'Adolescente',
      city: 'Loreto',
      email: ''
    });
    setAccountModalOpen(false);
    showToast('Has cerrado sesión correctamente.', 'plum');
  };

  const handleHeaderAccountClick = () => {
    if (!currentUser.loggedIn) {
      setAuthTab('login');
      setIsAuthView(true);
      window.scrollTo({ top: 0, behavior: 'smooth' });
    } else {
      setAccountModalOpen(true);
    }
  };

  // Testimonial Submit
  const handleTestimonialSubmit = (e) => {
    e.preventDefault();
    if (!testiName.trim() || !testiMsg.trim()) return;

    const newTestimonial = {
      id: Date.now(),
      name: testiName.trim(),
      city: testiCity.trim() || 'Loreto',
      initial: testiName.trim().charAt(0).toUpperCase(),
      message: testiMsg.trim(),
      tag: '#NuevoTestimonio',
      tagColor: 'text-plum-600',
      time: '¡Recién publicado!',
      isDynamic: true
    };

    setTestimonials([newTestimonial, ...testimonials]);
    setTestiName('');
    setTestiMsg('');
    showToast('¡Tu testimonio ha sido publicado en NEXA Loreto!', 'plum');

    // Scroll to testimonials
    const el = document.getElementById('testimonials-grid-section');
    if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  // Myths Handler
  const handleAnswerMyth = (id, answer) => {
    if (mythsAnswers[id]) return;
    const myth = MYTH_DATA.find(m => m.id === id);
    const isCorrect = myth.correctAnswer === answer;
    setMythsAnswers(prev => ({
      ...prev,
      [id]: { answered: true, isCorrect, answer, explanation: myth.explanation }
    }));
  };

  const scoreCount = Object.values(mythsAnswers).filter(a => a.isCorrect).length;

  // Contact Form Submit
  const handleContactSubmit = (e) => {
    e.preventDefault();
    setContactMessage('');
    showToast('¡Consulta enviada con éxito al equipo NEXA Loreto!', 'olive');
  };

  const copyHelpLine = (num) => {
    navigator.clipboard?.writeText(num);
    showToast(`Número ${num} copiado al portapapeles.`, 'apricot');
  };

  const switchTab = (tab) => {
    setActiveTab(tab);
    setMobileMenuOpen(false);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  // =========================================================================
  // RENDER: PANTALLA DE AUTENTICACIÓN (LOGIN / REGISTRO)
  // =========================================================================
  if (isAuthView) {
    return (
      <div className="min-h-screen flex flex-col justify-between bg-beige-50 relative overflow-hidden font-sans">
        {/* Glows de fondo */}
        <div className="absolute -top-24 -left-24 w-96 h-96 bg-olive-200/40 rounded-full blur-3xl pointer-events-none"></div>
        <div className="absolute top-1/3 -right-24 w-80 h-80 bg-plum-200/50 rounded-full blur-3xl pointer-events-none"></div>
        <div className="absolute -bottom-24 left-1/3 w-96 h-96 bg-apricot-200/40 rounded-full blur-3xl pointer-events-none"></div>

        {/* Header Auth */}
        <header className="w-full max-w-7xl mx-auto px-4 sm:px-8 py-5 flex items-center justify-between relative z-10">
          <button onClick={() => setIsAuthView(false)} className="flex items-center gap-3 cursor-pointer text-left focus:outline-none">
            <img src="/images/logo_nexa.png" alt="Logo NEXA" className="w-11 h-11 rounded-2xl object-cover shadow-sm ring-2 ring-olive-200 hover:ring-plum-400 transition" />
            <span className="font-display font-extrabold text-2xl tracking-tight text-olive-800">
              NEXA <span className="text-xs font-semibold px-2 py-0.5 rounded-full bg-olive-100 text-olive-800">Loreto</span>
            </span>
          </button>

          <button
            onClick={() => setIsAuthView(false)}
            className="px-5 py-2.5 rounded-full bg-beige-200/90 hover:bg-beige-300 text-olive-800 font-semibold text-sm transition flex items-center gap-2 shadow-sm cursor-pointer"
          >
            <svg className="w-4 h-4" fill="none" stroke="currentColor" strokeWidth="2.5" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" d="M10 19l-7-7m0 0l7-7m-7 7h18" />
            </svg>
            <span>Volver a la plataforma</span>
          </button>
        </header>

        {/* Tarjeta de Auth */}
        <main className="flex-1 flex items-center justify-center px-4 sm:px-6 py-6 relative z-10">
          <div className="w-full max-w-5xl bg-white/90 backdrop-blur-md rounded-[2rem] shadow-card border border-beige-200 overflow-hidden grid grid-cols-1 lg:grid-cols-12">
            
            {/* Columna Izquierda con Portada */}
            <div
              className="lg:col-span-5 bg-cover bg-center text-beige-50 p-8 sm:p-10 flex flex-col justify-between relative overflow-hidden"
              style={{ backgroundImage: `linear-gradient(135deg, rgba(51, 65, 28, 0.92), rgba(94, 53, 177, 0.90)), url('/images/portada_bg.jpg')` }}
            >
              <div className="absolute top-0 right-0 w-40 h-40 bg-apricot-400/20 rounded-full -mr-16 -mt-16"></div>
              <div className="absolute bottom-0 left-0 w-48 h-48 bg-plum-200/15 rounded-full -ml-20 -mb-20"></div>

              <div className="relative z-10">
                <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-white/15 text-apricot-200 text-xs font-semibold tracking-wide uppercase mb-5">
                  <span className="w-2 h-2 rounded-full bg-apricot-400"></span>
                  Conexión, Información y Oportunidades
                </span>
                <h1 className="font-display font-extrabold text-3xl sm:text-4xl leading-tight mb-4">
                  {authTab === 'login' ? 'NEXA Loreto: Iniciar Sesión' : 'Crea tu cuenta en NEXA Loreto'}
                </h1>
                <p className="text-beige-100/90 text-sm sm:text-base leading-relaxed">
                  {authTab === 'login'
                    ? 'Accede a tu cuenta para continuar con tu aprendizaje y participación en la comunidad.'
                    : 'Únete para acceder a información oficial de INEI y GERESA Loreto, talleres y recursos.'}
                </p>
              </div>

              <div className="my-8 flex justify-center relative z-10 animate-float">
                <img src="/images/logo_nexa.png" alt="Ilustración ESI" className="w-48 h-48 rounded-3xl object-cover shadow-2xl border-4 border-white/20" />
              </div>

              <div className="flex items-center gap-3 text-xs text-beige-200 relative z-10">
                <svg className="w-5 h-5 text-apricot-300 shrink-0" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" d="M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z" />
                </svg>
                <span>Información respaldada por INEI y GERESA Loreto</span>
              </div>
            </div>

            {/* Columna Derecha: Formularios */}
            <div className="lg:col-span-7 p-6 sm:p-10 flex flex-col justify-center bg-white">
              <div className="grid grid-cols-2 gap-3 p-1.5 bg-beige-100 rounded-2xl mb-7">
                <button
                  type="button"
                  onClick={() => setAuthTab('login')}
                  className={`py-3 px-4 rounded-xl font-display font-bold text-sm sm:text-base transition-all cursor-pointer ${
                    authTab === 'login'
                      ? 'bg-plum-200 text-plum-700 shadow-sm'
                      : 'text-olive-700 hover:bg-beige-200/60'
                  }`}
                >
                  Iniciar sesión
                </button>
                <button
                  type="button"
                  onClick={() => setAuthTab('register')}
                  className={`py-3 px-4 rounded-xl font-display font-semibold text-sm sm:text-base transition-all cursor-pointer ${
                    authTab === 'register'
                      ? 'bg-plum-200 text-plum-700 shadow-sm'
                      : 'text-olive-700 hover:bg-beige-200/60'
                  }`}
                >
                  Registrarme
                </button>
              </div>

              {authTab === 'login' ? (
                <form onSubmit={handleLoginSubmit} className="space-y-4 view-transition">
                  <div>
                    <label className="block text-sm font-semibold text-olive-800 mb-1.5">Correo electrónico</label>
                    <input
                      type="email"
                      name="loginEmail"
                      required
                      placeholder="tu.correo@ejemplo.com"
                      className="w-full px-4 py-3.5 rounded-2xl bg-beige-100 border border-beige-200 focus:border-plum-500 focus:bg-white focus:outline-none transition text-olive-800 text-sm"
                    />
                  </div>

                  <div>
                    <div className="flex justify-between items-center mb-1.5">
                      <label className="block text-sm font-semibold text-olive-800">Contraseña</label>
                      <button
                        type="button"
                        onClick={() => showToast('Enlace de recuperación simulado enviado a tu correo.', 'plum')}
                        className="text-xs font-semibold text-plum-600 hover:underline cursor-pointer"
                      >
                        ¿Olvidaste tu contraseña?
                      </button>
                    </div>
                    <input
                      type="password"
                      required
                      placeholder="••••••••"
                      className="w-full px-4 py-3.5 rounded-2xl bg-beige-100 border border-beige-200 focus:border-plum-500 focus:bg-white focus:outline-none transition text-olive-800 text-sm"
                    />
                  </div>

                  <div className="pt-2">
                    <button
                      type="submit"
                      className="w-full py-4 px-6 rounded-2xl bg-apricot-400 hover:bg-apricot-500 active:scale-[0.99] text-olive-900 font-display font-extrabold text-base shadow-glow transition cursor-pointer"
                    >
                      Iniciar sesión y entrar
                    </button>
                  </div>

                  <div className="pt-2 flex flex-col sm:flex-row items-center justify-between gap-2 text-sm text-olive-700">
                    <button
                      type="button"
                      onClick={quickDemoLogin}
                      className="text-olive-600 font-semibold hover:text-olive-800 underline cursor-pointer"
                    >
                      Acceso rápido cuenta demo
                    </button>
                    <p>
                      ¿Aún no tienes cuenta?{' '}
                      <button
                        type="button"
                        onClick={() => setAuthTab('register')}
                        className="font-bold text-plum-600 hover:underline cursor-pointer"
                      >
                        Regístrate aquí
                      </button>
                    </p>
                  </div>
                </form>
              ) : (
                <form onSubmit={handleRegisterSubmit} className="space-y-3.5 view-transition">
                  <div>
                    <input
                      type="text"
                      name="regName"
                      required
                      placeholder="Nombre y apellido"
                      className="w-full px-4 py-3 rounded-2xl bg-beige-100 border border-beige-200 focus:border-plum-500 focus:bg-white focus:outline-none transition text-olive-800 text-sm"
                    />
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                    <input
                      type="number"
                      min="10"
                      max="99"
                      required
                      placeholder="Edad"
                      className="w-full px-4 py-3 rounded-2xl bg-beige-100 border border-beige-200 focus:border-plum-500 focus:bg-white focus:outline-none transition text-olive-800 text-sm"
                    />
                    <input
                      type="text"
                      name="regCity"
                      required
                      defaultValue="Loreto"
                      placeholder="Provincia / ciudad"
                      className="w-full px-4 py-3 rounded-2xl bg-beige-100 border border-beige-200 focus:border-plum-500 focus:bg-white focus:outline-none transition text-olive-800 text-sm"
                    />
                  </div>

                  <div>
                    <input
                      type="email"
                      name="regEmail"
                      required
                      placeholder="Correo electrónico"
                      className="w-full px-4 py-3 rounded-2xl bg-beige-100 border border-beige-200 focus:border-plum-500 focus:bg-white focus:outline-none transition text-olive-800 text-sm"
                    />
                  </div>

                  <div>
                    <input
                      type="password"
                      required
                      placeholder="Contraseña"
                      className="w-full px-4 py-3 rounded-2xl bg-beige-100 border border-beige-200 focus:border-plum-500 focus:bg-white focus:outline-none transition text-olive-800 text-sm"
                    />
                  </div>

                  <div className="pt-1">
                    <label className="block text-sm font-bold text-olive-800 mb-2">Soy:</label>
                    <div className="grid grid-cols-3 gap-2.5">
                      {['Adolescente', 'Familia', 'Voluntario/a'].map((role) => (
                        <button
                          key={role}
                          type="button"
                          onClick={() => setSelectedRole(role)}
                          className={`py-2.5 px-3 rounded-full text-xs sm:text-sm font-bold border transition cursor-pointer ${
                            selectedRole === role
                              ? 'bg-plum-200 border-plum-500 text-plum-700'
                              : 'border-beige-300 bg-white text-olive-700 hover:bg-beige-100'
                          }`}
                        >
                          {role}
                        </button>
                      ))}
                    </div>
                  </div>

                  <label className="flex items-center gap-2.5 pt-1 cursor-pointer select-none">
                    <input type="checkbox" required className="w-4 h-4 rounded accent-plum-600 cursor-pointer" />
                    <span className="text-xs sm:text-sm text-olive-700">
                      Acepto los términos y la política de privacidad de NEXA
                    </span>
                  </label>

                  <div className="pt-1">
                    <button
                      type="submit"
                      className="w-full py-3.5 px-6 rounded-2xl bg-apricot-400 hover:bg-apricot-500 active:scale-[0.99] text-olive-900 font-display font-extrabold text-base shadow-glow transition cursor-pointer"
                    >
                      Crear cuenta
                    </button>
                  </div>

                  <p className="text-center text-sm text-olive-700 pt-1">
                    ¿Ya tienes cuenta?{' '}
                    <button
                      type="button"
                      onClick={() => setAuthTab('login')}
                      className="font-bold text-plum-600 hover:underline cursor-pointer"
                    >
                      Inicia sesión
                    </button>
                  </p>
                </form>
              )}
            </div>
          </div>
        </main>

        <footer className="py-4 text-center text-xs text-olive-600/80 relative z-10">
          NEXA Loreto • Conectando jóvenes, información y oportunidades
        </footer>
      </div>
    );
  }

  // =========================================================================
  // RENDER: APLICACIÓN PRINCIPAL (SE MUESTRA PRIMERO)
  // =========================================================================
  return (
    <div className="min-h-screen flex flex-col bg-beige-50 font-sans">
      
      {/* Toast Flotante */}
      {toast.show && (
        <div className="fixed bottom-5 right-5 z-50 pointer-events-auto px-5 py-3.5 rounded-2xl shadow-xl border text-sm flex items-center gap-2.5 view-transition bg-olive-700 text-white border-olive-500">
          <span>✦</span>
          <span>{toast.message}</span>
        </div>
      )}

      {/* HEADER DE NAVEGACIÓN */}
      <header className="sticky top-0 z-40 bg-beige-50/90 backdrop-blur-md border-b border-beige-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-20 flex items-center justify-between gap-4">
          
          {/* Logo y Nombre */}
          <button onClick={() => switchTab('inicio')} className="flex items-center gap-3 focus:outline-none group cursor-pointer text-left">
            <img src="/images/logo_nexa.png" alt="Logo NEXA" className="w-11 h-11 rounded-2xl object-cover shadow-sm ring-2 ring-olive-200 group-hover:ring-plum-400 transition" />
            <span className="font-display font-extrabold text-2xl tracking-tight text-olive-800">
              NEXA <span className="text-xs font-semibold px-2 py-0.5 rounded-full bg-olive-100 text-olive-800">Loreto</span>
            </span>
          </button>

          {/* Desktop Navigation */}
          <nav className="hidden lg:flex items-center gap-1 bg-beige-100 p-1.5 rounded-full border border-beige-200 text-xs xl:text-sm">
            {[
              { id: 'inicio', label: 'Inicio' },
              { id: 'esi', label: '¿Qué es la ESI?' },
              { id: 'familias', label: 'Familias' },
              { id: 'metodos', label: 'Métodos e ITS' },
              { id: 'recursos', label: 'Mitos y Juegos' },
              { id: 'testimonios', label: 'Testimonios' },
              { id: 'contacto', label: 'Contacto' },
            ].map((tab) => (
              <button
                key={tab.id}
                onClick={() => switchTab(tab.id)}
                className={`px-3.5 py-2 rounded-full font-semibold transition cursor-pointer ${
                  activeTab === tab.id
                    ? 'bg-olive-600 text-white shadow-sm font-bold'
                    : 'text-olive-700 hover:bg-beige-200/70'
                }`}
              >
                {tab.label}
              </button>
            ))}
          </nav>

          {/* Botón de Cuenta / Iniciar Sesión */}
          <div className="flex items-center gap-2.5">
            <button
              onClick={handleHeaderAccountClick}
              className="px-4 py-2.5 rounded-full bg-plum-100 hover:bg-plum-200 text-plum-700 font-display font-bold text-sm transition flex items-center gap-2 border border-plum-200 cursor-pointer shadow-sm"
            >
              <span className="w-6 h-6 rounded-full bg-plum-500 text-white text-xs flex items-center justify-center font-bold">
                {currentUser.loggedIn ? (
                  currentUser.name.charAt(0).toUpperCase()
                ) : (
                  <svg className="w-3.5 h-3.5" fill="none" stroke="currentColor" strokeWidth="2.5" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" />
                  </svg>
                )}
              </span>
              <span>{currentUser.loggedIn ? currentUser.name.split(' ')[0] : 'Iniciar sesión'}</span>
            </button>

            {/* Mobile Hamburger */}
            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="lg:hidden p-2.5 rounded-xl bg-beige-100 text-olive-800 hover:bg-beige-200 cursor-pointer"
              aria-label="Menú"
            >
              <svg className="w-6 h-6" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" d="M4 6h16M4 12h16M4 18h16" />
              </svg>
            </button>
          </div>
        </div>

        {/* Mobile Menu Dropdown */}
        {mobileMenuOpen && (
          <div className="lg:hidden bg-beige-50 border-b border-beige-200 px-4 py-4 space-y-2 view-transition">
            {[
              { id: 'inicio', label: 'Inicio' },
              { id: 'esi', label: '¿Qué es la ESI?' },
              { id: 'familias', label: 'Familias' },
              { id: 'metodos', label: 'Métodos e ITS' },
              { id: 'recursos', label: 'Mitos y Juegos' },
              { id: 'testimonios', label: 'Testimonios' },
              { id: 'contacto', label: 'Contacto' },
            ].map((tab) => (
              <button
                key={tab.id}
                onClick={() => switchTab(tab.id)}
                className={`block w-full text-left px-4 py-3 rounded-xl font-semibold transition cursor-pointer ${
                  activeTab === tab.id
                    ? 'bg-olive-600 text-white font-bold'
                    : 'text-olive-800 hover:bg-beige-100'
                }`}
              >
                {tab.label}
              </button>
            ))}
            <div className="pt-2 border-t border-beige-200">
              <button
                onClick={() => {
                  setMobileMenuOpen(false);
                  handleHeaderAccountClick();
                }}
                className="w-full py-3 px-4 rounded-xl bg-plum-100 hover:bg-plum-200 text-plum-800 font-bold text-sm flex items-center justify-center gap-2 transition cursor-pointer"
              >
                <span>{currentUser.loggedIn ? `Mi perfil (${currentUser.name.split(' ')[0]})` : 'Iniciar sesión'}</span>
              </button>
            </div>
          </div>
        )}
      </header>

      {/* CONTENIDO PRINCIPAL POR PESTAÑAS */}
      <main className="flex-1">

        {/* ===============================================================
             PESTAÑA 1: INICIO (PORTADA CON FOTO DE FONDO Y CONTENIDO)
             =============================================================== */}
        {activeTab === 'inicio' && (
          <div className="view-transition">
            <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-8 pb-14 space-y-16">
              
              {/* Hero Portada con foto de fondo y degradado */}
              <div
                className="rounded-[2.5rem] p-7 sm:p-12 lg:p-16 border border-olive-900/10 relative overflow-hidden shadow-soft bg-cover bg-center"
                style={{
                  backgroundImage: `linear-gradient(135deg, rgba(30, 42, 18, 0.88) 0%, rgba(51, 65, 28, 0.82) 50%, rgba(94, 53, 177, 0.78) 100%), url('/images/portada_bg.jpg')`
                }}
              >
                <div className="absolute -top-20 -right-20 w-80 h-80 bg-apricot-400/20 rounded-full blur-3xl pointer-events-none"></div>
                <div className="absolute -bottom-24 left-1/3 w-72 h-72 bg-plum-400/20 rounded-full blur-3xl pointer-events-none"></div>

                <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center relative z-10">
                  <div className="lg:col-span-7 space-y-6">
                    <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-white/20 backdrop-blur-md text-beige-100 font-semibold text-xs sm:text-sm border border-white/20">
                      <span className="w-2.5 h-2.5 rounded-full bg-apricot-400"></span>
                      Conexión • Información • Oportunidades en Loreto
                    </div>

                    <h1 className="font-display font-extrabold text-4xl sm:text-5xl lg:text-6xl text-white leading-[1.1] tracking-tight">
                      Conecta con <span className="text-apricot-300">información</span> que{' '}
                      <span className="text-white underline decoration-apricot-400 decoration-4 underline-offset-4">importa</span>
                    </h1>

                    <p className="text-lg sm:text-xl text-beige-100/90 max-w-xl leading-relaxed">
                      Educación Sexual Integral para adolescentes de 12 a 19 años en Loreto: información clara, confiable y sin tabúes, respaldada por INEI y GERESA.
                    </p>

                    <div className="flex flex-wrap items-center gap-4 pt-2">
                      <button
                        onClick={() => switchTab('esi')}
                        className="px-7 py-4 rounded-2xl bg-apricot-400 hover:bg-apricot-500 active:scale-[0.98] text-olive-950 font-display font-extrabold text-base shadow-glow transition cursor-pointer"
                      >
                        Explorar Problemática y ESI
                      </button>
                      <button
                        onClick={() => switchTab('testimonios')}
                        className="px-7 py-4 rounded-2xl bg-white/20 hover:bg-white/30 backdrop-blur-md border border-white/30 active:scale-[0.98] text-white font-display font-bold text-base shadow-sm transition cursor-pointer flex items-center gap-2"
                      >
                        <span>Ver Testimonios</span>
                        <svg className="w-5 h-5" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" d="M17 8l4 4m0 0l-4 4m4-4H3" />
                        </svg>
                      </button>
                    </div>
                  </div>

                  <div className="lg:col-span-5 flex justify-center">
                    <div className="w-full max-w-md bg-white/95 backdrop-blur-md rounded-[2rem] p-6 border border-white/50 shadow-2xl animate-float space-y-4">
                      <div className="flex items-center justify-between">
                        <span className="px-3 py-1 rounded-full bg-apricot-100 text-apricot-700 font-bold text-xs">Dato Clave Regional</span>
                        <span className="text-xs font-semibold text-olive-700">INEI & GERESA Loreto</span>
                      </div>
                      <div className="bg-olive-50 rounded-2xl p-4 border border-olive-200">
                        <span className="block font-display font-extrabold text-3xl text-olive-800">24.78%</span>
                        <p className="text-xs text-olive-700 mt-1">Porcentaje de nacimientos por embarazo adolescente en Loreto (Proyección 2026), ocupando el 1er lugar nacional.</p>
                      </div>
                      <p className="text-xs text-olive-700/80">Nuestra misión es reducir esta cifra a través de educación sin tabúes.</p>
                    </div>
                  </div>
                </div>
              </div>

              {/* Misión y Visión de NEXA (Sin M y V ocupando espacio) */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                <div className="bg-white rounded-3xl p-8 border border-beige-200 shadow-card space-y-3">
                  <h2 className="font-display font-extrabold text-2xl text-olive-800">Nuestra Misión</h2>
                  <p className="text-olive-700 leading-relaxed text-sm sm:text-base">
                    Brindar a los adolescentes de Loreto un acceso libre, seguro y sin prejuicios a la Educación Sexual Integral, rompiendo tabúes familiares y escolares mediante contenidos respaldados por instituciones oficiales para fomentar el autocuidado y la toma de decisiones informadas.
                  </p>
                </div>

                <div className="bg-white rounded-3xl p-8 border border-beige-200 shadow-card space-y-3">
                  <h2 className="font-display font-extrabold text-2xl text-olive-800">Nuestra Visión</h2>
                  <p className="text-olive-700 leading-relaxed text-sm sm:text-base">
                    Convertirnos en la plataforma líder de bienestar y prevención en la Amazonía peruana, logrando reducir significativamente las tasas de embarazo adolescente y promoviendo una generación informada, respetuosa y dueña de su futuro.
                  </p>
                </div>
              </div>

              {/* Resumen de Bloques Rápidos */}
              <div className="space-y-6">
                <div className="text-center max-w-2xl mx-auto">
                  <h2 className="font-display font-extrabold text-3xl text-olive-800">Explora todos los contenidos de NEXA</h2>
                  <p className="text-olive-700 text-sm mt-1">Cada sección está diseñada para conectar a jóvenes y familias con la información que necesitan.</p>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                  <div
                    onClick={() => switchTab('esi')}
                    className="group bg-white hover:bg-olive-50 rounded-3xl p-7 border border-beige-200 hover:border-olive-300 shadow-card transition-all cursor-pointer flex flex-col justify-between"
                  >
                    <div>
                      <div className="w-12 h-12 rounded-2xl bg-olive-100 text-olive-700 flex items-center justify-center mb-4 text-2xl">🌱</div>
                      <h3 className="font-display font-extrabold text-xl text-olive-800 mb-2">¿Qué es la ESI?</h3>
                      <p className="text-olive-700/80 text-sm">Aprende sobre tus derechos, tu cuerpo y la realidad regional de Loreto con datos oficiales.</p>
                    </div>
                    <div className="mt-6 text-sm font-bold text-olive-600 group-hover:translate-x-1 transition-transform">Ver bloque →</div>
                  </div>

                  <div
                    onClick={() => switchTab('familias')}
                    className="group bg-white hover:bg-plum-50 rounded-3xl p-7 border border-beige-200 hover:border-plum-300 shadow-card transition-all cursor-pointer flex flex-col justify-between"
                  >
                    <div>
                      <div className="w-12 h-12 rounded-2xl bg-plum-100 text-plum-700 flex items-center justify-center mb-4 text-2xl">👨‍👩‍👧</div>
                      <h3 className="font-display font-extrabold text-xl text-olive-800 mb-2">Familias sin Tabúes</h3>
                      <p className="text-olive-700/80 text-sm">Guía especial para padres y tutores, derribando mitos y mejorando el diálogo en casa.</p>
                    </div>
                    <div className="mt-6 text-sm font-bold text-plum-600 group-hover:translate-x-1 transition-transform">Ver bloque →</div>
                  </div>

                  <div
                    onClick={() => switchTab('metodos')}
                    className="group bg-white hover:bg-apricot-100/50 rounded-3xl p-7 border border-beige-200 hover:border-apricot-300 shadow-card transition-all cursor-pointer flex flex-col justify-between"
                  >
                    <div>
                      <div className="w-12 h-12 rounded-2xl bg-apricot-100 text-apricot-600 flex items-center justify-center mb-4 text-2xl">🛡️</div>
                      <h3 className="font-display font-extrabold text-xl text-olive-800 mb-2">Métodos y Prevención ITS</h3>
                      <p className="text-olive-700/80 text-sm">Anticonceptivos, doble protección y explicación clara sobre infecciones de transmisión sexual.</p>
                    </div>
                    <div className="mt-6 text-sm font-bold text-apricot-600 group-hover:translate-x-1 transition-transform">Ver bloque →</div>
                  </div>
                </div>
              </div>

            </section>
          </div>
        )}

        {/* ===============================================================
             PESTAÑA 2: ¿QUÉ ES LA ESI?
             =============================================================== */}
        {activeTab === 'esi' && (
          <div className="view-transition">
            <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-8 pb-16 space-y-12">
              <div className="text-center max-w-3xl mx-auto space-y-3">
                <span className="inline-block px-4 py-1.5 rounded-full bg-plum-100 text-plum-700 font-bold text-xs uppercase tracking-wider">
                  Problemática y Realidad Regional
                </span>
                <h1 className="font-display font-extrabold text-3xl sm:text-5xl text-olive-800">
                  ¿Por qué la ESI es una necesidad en Loreto?
                </h1>
                <p className="text-lg text-olive-700/90">
                  Información oficial respaldada por el INEI y la Gerencia Regional de Salud (GERESA Loreto).
                </p>
              </div>

              {/* Contexto Loreto */}
              <div className="bg-white rounded-[2rem] p-7 sm:p-10 border border-beige-200 shadow-card space-y-6">
                <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
                  <div className="lg:col-span-7 space-y-4">
                    <h2 className="font-display font-extrabold text-2xl text-olive-800">Loreto: Primer lugar en embarazo adolescente</h2>
                    <p className="text-olive-700 text-sm sm:text-base leading-relaxed">
                      En nuestra región, el acceso limitado a la información y la persistencia de tabúes en familias y colegios generan una de las problemáticas sociales más graves. Según reportes periódicos del <strong>INEI</strong> y la <strong>GERESA Loreto</strong>, el porcentaje de embarazos en adolescentes alcanza un <strong>24,78% del total de nacimientos</strong>.
                    </p>
                    <p className="text-olive-700 text-sm sm:text-base leading-relaxed">
                      Esta realidad no solo trunca proyectos de vida y estudios, sino que evidencia la urgencia de abrir espacios seguros donde los jóvenes obtengan orientación clara, científica y sin juicios.
                    </p>
                  </div>

                  <div className="lg:col-span-5 bg-olive-50 rounded-3xl p-6 border border-olive-200 text-center space-y-3">
                    <span className="text-xs font-bold uppercase tracking-wider text-olive-600">Proyección Oficial 2026</span>
                    <div className="font-display font-extrabold text-5xl text-olive-800">24.78%</div>
                    <p className="text-xs text-olive-700">De nacimientos en Loreto provienen de madres adolescentes. ¡Juntos podemos reducir este porcentaje!</p>
                  </div>
                </div>
              </div>

              {/* Definición ESI y Ejes */}
              <div className="bg-beige-100 rounded-[2rem] p-7 sm:p-10 border border-beige-200 space-y-6">
                <h2 className="font-display font-extrabold text-2xl text-olive-800">¿Qué es la Educación Sexual Integral (ESI)?</h2>
                <p className="text-olive-700 text-sm sm:text-base leading-relaxed">
                  La ESI es un enfoque pedagógico y de salud que articula aspectos biológicos, psicológicos, sociales, afectivos y éticos. Está dirigida a niños, niñas y adolescentes de 12 a 19 años para que reconozcan sus derechos, valoren su cuerpo, practiquen el respeto mutuo y prevengan situaciones de riesgo.
                </p>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-6 pt-4">
                  <div className="bg-white rounded-3xl p-6 border border-beige-200 shadow-sm">
                    <div className="w-10 h-10 rounded-xl bg-olive-100 text-olive-700 flex items-center justify-center font-bold mb-3">1</div>
                    <h3 className="font-display font-bold text-lg text-olive-800 mb-1">Cuidado del Cuerpo</h3>
                    <p className="text-xs text-olive-700">Conocer los cambios físicos y biológicos con naturalidad y responsabilidad.</p>
                  </div>
                  <div className="bg-white rounded-3xl p-6 border border-beige-200 shadow-sm">
                    <div className="w-10 h-10 rounded-xl bg-plum-100 text-plum-700 flex items-center justify-center font-bold mb-3">2</div>
                    <h3 className="font-display font-bold text-lg text-olive-800 mb-1">Afectividad y Respeto</h3>
                    <p className="text-xs text-olive-700">Establecer vínculos saludables basados en el consentimiento y la empatía.</p>
                  </div>
                  <div className="bg-white rounded-3xl p-6 border border-beige-200 shadow-sm">
                    <div className="w-10 h-10 rounded-xl bg-apricot-100 text-apricot-600 flex items-center justify-center font-bold mb-3">3</div>
                    <h3 className="font-display font-bold text-lg text-olive-800 mb-1">Derechos y Ciudadanía</h3>
                    <p className="text-xs text-olive-700">Ejercer el derecho a recibir información veraz y atención médica confidencial.</p>
                  </div>
                </div>
              </div>

              {/* Causas y Consecuencias */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-7">
                <div className="bg-olive-600 text-beige-50 rounded-[2rem] p-7 sm:p-9 shadow-card space-y-4">
                  <h3 className="font-display font-extrabold text-2xl">Causas en nuestra región</h3>
                  <ul className="space-y-3 text-sm text-beige-100/90 list-disc list-inside">
                    <li><strong>Falta de información accesible:</strong> Escasa difusión de programas de ESI en zonas urbanas y rurales de Loreto.</li>
                    <li><strong>Tabús y silencio familiar:</strong> Temor de los padres a hablar de sexualidad por prejuicios generacionales.</li>
                    <li><strong>Acceso limitado a servicios:</strong> Desconocimiento de centros de salud diferenciados para adolescentes.</li>
                  </ul>
                </div>

                <div className="bg-plum-600 text-white rounded-[2rem] p-7 sm:p-9 shadow-card space-y-4">
                  <h3 className="font-display font-extrabold text-2xl">Consecuencias</h3>
                  <ul className="space-y-3 text-sm text-plum-100 list-disc list-inside">
                    <li><strong>Embarazos no planificados:</strong> Interrupción de estudios secundarios y limitaciones laborales.</li>
                    <li><strong>Infecciones de transmisión sexual (ITS):</strong> Exposición a riesgos por desconocimiento de métodos de barrera.</li>
                    <li><strong>Impacto emocional:</strong> Ansiedad, presión social y dificultad para poner límites en relaciones afectivas.</li>
                  </ul>
                </div>
              </div>
            </section>
          </div>
        )}

        {/* ===============================================================
             PESTAÑA 3: PARA FAMILIAS
             =============================================================== */}
        {activeTab === 'familias' && (
          <div className="view-transition">
            <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-8 pb-16 space-y-10">
              <div className="text-center max-w-3xl mx-auto space-y-3">
                <span className="inline-block px-4 py-1.5 rounded-full bg-apricot-100 text-apricot-600 font-bold text-xs uppercase tracking-wider">
                  Espacio para Madres, Padres y Tutores
                </span>
                <h1 className="font-display font-extrabold text-3xl sm:text-5xl text-olive-800">
                  Familias sin Tabúes: Superando el Pasado
                </h1>
                <p className="text-lg text-olive-700/90">
                  Guía para acompañar a tus hijos adolescentes en Loreto con empatía, diálogo abierto y sin prejuicios.
                </p>
              </div>

              <div className="bg-white rounded-[2rem] p-7 sm:p-10 border border-beige-200 shadow-card grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
                <div className="lg:col-span-6 space-y-5">
                  <h2 className="font-display font-extrabold text-2xl text-olive-800">¿Por qué algunos padres viven en el pasado?</h2>
                  <p className="text-olive-700 text-sm sm:text-base leading-relaxed">
                    Muchos adultos crecieron bajo la idea de que hablar de sexualidad era "prohibido" o generaba mal comportamiento. Sin embargo, hoy sabemos por la ciencia y la experiencia en Loreto que <strong>el silencio no previene, el silencio desprotege</strong>.
                  </p>
                  <p className="text-olive-700 text-sm sm:text-base leading-relaxed">
                    Cuando en casa se abren canales de comunicación sinceros, los adolescentes acuden a sus padres ante cualquier duda en lugar de buscar respuestas peligrosas en fuentes no confiables.
                  </p>
                </div>

                <div className="lg:col-span-6 bg-beige-100 rounded-3xl p-6 border border-beige-200 space-y-4">
                  <h3 className="font-display font-bold text-xl text-olive-800">Consejos prácticos para la familia:</h3>
                  <div className="space-y-3 text-sm text-olive-700">
                    <div className="bg-white p-4 rounded-2xl shadow-sm">
                      <strong>1. Escucha sin juzgar:</strong> Deja que tu hijo/a hable antes de emitir opiniones o regaños.
                    </div>
                    <div className="bg-white p-4 rounded-2xl shadow-sm">
                      <strong>2. Normaliza las preguntas:</strong> Responder con naturalidad sobre el cuerpo y los cambios quita el morbo y da seguridad.
                    </div>
                    <div className="bg-white p-4 rounded-2xl shadow-sm">
                      <strong>3. Infórmate junto a ellos:</strong> Utiliza herramientas como NEXA para aprender en equipo.
                    </div>
                  </div>
                </div>
              </div>
            </section>
          </div>
        )}

        {/* ===============================================================
             PESTAÑA 4: MÉTODOS Y PREVENCIÓN ITS
             =============================================================== */}
        {activeTab === 'metodos' && (
          <div className="view-transition">
            <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-8 pb-16 space-y-10">
              <div className="text-center max-w-3xl mx-auto space-y-3">
                <span className="inline-block px-4 py-1.5 rounded-full bg-olive-100 text-olive-700 font-bold text-xs uppercase tracking-wider">
                  Salud y Prevención Responsable
                </span>
                <h1 className="font-display font-extrabold text-3xl sm:text-5xl text-olive-800">
                  Métodos Anticonceptivos y Prevención de ITS
                </h1>
                <p className="text-lg text-olive-700/90">
                  Conoce cómo funcionan los métodos de barrera, hormonales y cómo protegerte de las Infecciones de Transmisión Sexual.
                </p>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                <div className="bg-white rounded-[2rem] p-7 sm:p-9 border border-beige-200 shadow-card space-y-4">
                  <span className="px-3 py-1 rounded-full bg-olive-100 text-olive-700 font-bold text-xs">Doble Protección</span>
                  <h2 className="font-display font-extrabold text-2xl text-olive-800">Métodos de Barrera (Preservativos)</h2>
                  <p className="text-olive-700 text-sm leading-relaxed">
                    Son los únicos métodos que previenen simultáneamente embarazos no planificados y la transmisión de ITS (como VIH, VPH, sífilis, clamidia). Su uso correcto en cada relación es vital.
                  </p>
                  <div className="bg-beige-100 p-4 rounded-2xl text-xs text-olive-800">
                    <strong>Tip clave:</strong> Nunca uses dos preservativos juntos ni uses lubricantes a base de aceite porque dañan el látex.
                  </div>
                </div>

                <div className="bg-white rounded-[2rem] p-7 sm:p-9 border border-beige-200 shadow-card space-y-4">
                  <span className="px-3 py-1 rounded-full bg-plum-100 text-plum-700 font-bold text-xs">Orientación Médica</span>
                  <h2 className="font-display font-extrabold text-2xl text-olive-800">Anticonceptivos Hormonales y de Larga Duración</h2>
                  <p className="text-olive-700 text-sm leading-relaxed">
                    Pastillas, inyecciones e implantes subdérmicos previenen embarazos con alta eficacia al regular el ciclo, pero <strong>no protegen contra ITS</strong>. Requieren asesoría en un centro de salud amigable.
                  </p>
                  <div className="bg-beige-100 p-4 rounded-2xl text-xs text-olive-800">
                    <strong>Recuerda:</strong> En centros de salud de GERESA Loreto puedes recibir consejería gratuita y confidencial.
                  </div>
                </div>
              </div>

              {/* Bloque ITS */}
              <div className="bg-plum-600 text-white rounded-[2rem] p-7 sm:p-10 shadow-card space-y-6">
                <h2 className="font-display font-extrabold text-2xl sm:text-3xl">Infecciones de Transmisión Sexual (ITS)</h2>
                <p className="text-plum-100 text-sm sm:text-base leading-relaxed">
                  Las ITS son infecciones que se contagian principalmente durante las relaciones sexuales sin protección. Muchas no presentan síntomas al inicio, por lo que los chequeos médicos periódicos son fundamentales para adolescentes sexualmente activos.
                </p>
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 pt-2">
                  <div className="bg-plum-700/80 p-4 rounded-2xl">
                    <strong className="block text-apricot-300 mb-1">VIH / SIDA</strong>
                    <p className="text-xs text-plum-100">Ataca el sistema inmune. Prevenible con preservativo y tratable con TARGA gratuito.</p>
                  </div>
                  <div className="bg-plum-700/80 p-4 rounded-2xl">
                    <strong className="block text-apricot-300 mb-1">VPH (Papiloma)</strong>
                    <p className="text-xs text-plum-100">Virus muy común. Prevenible mediante vacuna y controles ginecológicos.</p>
                  </div>
                  <div className="bg-plum-700/80 p-4 rounded-2xl">
                    <strong className="block text-apricot-300 mb-1">Sífilis y Clamidia</strong>
                    <p className="text-xs text-plum-100">Infecciones bacterianas curables con tratamiento médico oportuno.</p>
                  </div>
                </div>
              </div>
            </section>
          </div>
        )}

        {/* ===============================================================
             PESTAÑA 5: MITOS Y JUEGOS
             =============================================================== */}
        {activeTab === 'recursos' && (
          <div className="view-transition">
            <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-8 pb-16 space-y-12">
              <div className="text-center max-w-3xl mx-auto space-y-3">
                <span className="inline-block px-4 py-1.5 rounded-full bg-olive-100 text-olive-700 font-bold text-xs uppercase tracking-wider">
                  Aprende Jugando y Derriba Tabús
                </span>
                <h1 className="font-display font-extrabold text-3xl sm:text-5xl text-olive-800">
                  Detector de Mitos vs. Realidades
                </h1>
                <p className="text-lg text-olive-700/90">
                  Pon a prueba tus conocimientos sobre ESI con nuestro quiz interactivo.
                </p>
              </div>

              <div className="bg-white rounded-[2rem] p-7 sm:p-10 border border-beige-200 shadow-card">
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-6">
                  <div>
                    <h2 className="font-display font-extrabold text-2xl text-olive-800">Desafío ESI Loreto</h2>
                    <p className="text-sm text-olive-700">Selecciona si cada afirmación es un Mito o una Realidad.</p>
                  </div>
                  <span className="px-4 py-2 rounded-full bg-plum-100 text-plum-700 font-bold text-sm self-start">
                    Aciertos: {scoreCount} / {MYTH_DATA.length}
                  </span>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                  {MYTH_DATA.map((myth) => {
                    const ans = mythsAnswers[myth.id];
                    return (
                      <div key={myth.id} className="bg-beige-100 rounded-3xl p-6 border border-beige-200 flex flex-col justify-between">
                        <div>
                          <span className="text-xs font-bold uppercase tracking-wider text-plum-600">Afirmación #{myth.id}</span>
                          <p className="font-display font-bold text-lg text-olive-800 mt-2 mb-4">{myth.statement}</p>
                        </div>

                        {!ans ? (
                          <div className="grid grid-cols-2 gap-2">
                            <button
                              onClick={() => handleAnswerMyth(myth.id, 'mito')}
                              className="py-2.5 rounded-xl bg-white hover:bg-plum-600 hover:text-white font-bold text-sm text-olive-800 border border-beige-300 transition cursor-pointer"
                            >
                              Es Mito
                            </button>
                            <button
                              onClick={() => handleAnswerMyth(myth.id, 'realidad')}
                              className="py-2.5 rounded-xl bg-white hover:bg-olive-600 hover:text-white font-bold text-sm text-olive-800 border border-beige-300 transition cursor-pointer"
                            >
                              Es Realidad
                            </button>
                          </div>
                        ) : (
                          <div
                            className={`mt-3 p-3.5 rounded-2xl text-xs leading-relaxed border ${
                              ans.isCorrect
                                ? 'bg-olive-100 text-olive-800 font-medium border-olive-200'
                                : 'bg-apricot-100 text-olive-900 font-medium border-apricot-300'
                            }`}
                          >
                            {ans.explanation}
                          </div>
                        )}
                      </div>
                    );
                  })}
                </div>
              </div>
            </section>
          </div>
        )}

        {/* ===============================================================
             PESTAÑA 6: TESTIMONIOS (8 VOCES DIVERSAS PRIMERO + FORMULARIO AL FINAL)
             =============================================================== */}
        {activeTab === 'testimonios' && (
          <div className="view-transition">
            <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-8 pb-16 space-y-12">
              
              {/* Título de la sección */}
              <div className="text-center max-w-3xl mx-auto space-y-3">
                <span className="inline-block px-4 py-1.5 rounded-full bg-plum-100 text-plum-700 font-bold text-xs uppercase tracking-wider">
                  Voz Juvenil en Loreto
                </span>
                <h1 className="font-display font-extrabold text-3xl sm:text-5xl text-olive-800">
                  Portal de Testimonios
                </h1>
                <p className="text-lg text-olive-700/90">
                  Lee experiencias compartidas por otros jóvenes y envía tu propio testimonio de forma segura.
                </p>
              </div>

              {/* LISTA DE TESTIMONIOS (PRIMERO) */}
              <div id="testimonials-grid-section" className="space-y-6">
                <div className="flex flex-col sm:flex-row items-center justify-between gap-4 border-b border-beige-200 pb-4">
                  <div>
                    <h2 className="font-display font-extrabold text-2xl sm:text-3xl text-olive-800">Voces de Nuestra Comunidad</h2>
                    <p className="text-xs sm:text-sm text-olive-700 mt-1">Experiencias y aprendizajes compartidos por adolescentes y jóvenes de Loreto</p>
                  </div>
                  <a
                    href="#form-testimonio-section"
                    className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-apricot-400 hover:bg-apricot-500 text-olive-950 font-bold text-xs sm:text-sm shadow-sm transition"
                  >
                    <span>Escribir mi testimonio</span>
                    <svg className="w-4 h-4" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" d="M19 14l-7 7m0 0l-7-7m7 7V3" />
                    </svg>
                  </a>
                </div>

                {/* Grid de 8 Testimonios con información DEBAJO de cada imagen */}
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
                  {testimonials.map((testi) => (
                    <div
                      key={testi.id}
                      className="bg-white rounded-3xl p-5 border border-beige-200 shadow-card flex flex-col justify-between hover:shadow-lg transition duration-200"
                    >
                      <div className="space-y-3">
                        {/* Foto y Datos Debajo de la Foto */}
                        <div className="flex flex-col items-center text-center space-y-2">
                          {testi.isDynamic ? (
                            <div className="w-20 h-20 sm:w-24 sm:h-24 rounded-full bg-gradient-to-tr from-plum-600 to-apricot-400 text-white font-display font-extrabold text-2xl flex items-center justify-center shrink-0 shadow-md ring-4 ring-plum-100 mx-auto">
                              {testi.initial || 'C'}
                            </div>
                          ) : (
                            <img
                              src={testi.image}
                              alt={testi.name}
                              className={`w-20 h-20 sm:w-24 sm:h-24 rounded-full object-cover ring-4 ${testi.ring || 'ring-plum-100'} shadow-md mx-auto`}
                            />
                          )}

                          {/* Datos de la persona debajo de la imagen */}
                          <div className="space-y-0.5">
                            <h4 className="font-display font-extrabold text-olive-800 text-base">{testi.name}</h4>
                            <span className={`inline-block px-3 py-0.5 rounded-full font-semibold text-xs ${testi.badgeBg || 'bg-plum-100 text-plum-700'}`}>
                              {testi.city}
                            </span>
                          </div>
                        </div>

                        {/* Mensaje */}
                        <p className="text-olive-700 text-xs sm:text-sm italic leading-relaxed text-center pt-1">
                          "{testi.message}"
                        </p>
                      </div>

                      {/* Footer de la tarjeta */}
                      <div className="mt-4 pt-3 border-t border-beige-100 flex items-center justify-between text-[11px] text-olive-600">
                        <span className={`font-medium ${testi.tagColor || 'text-plum-600'}`}>{testi.tag}</span>
                        <span>{testi.time}</span>
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              {/* FORMULARIO EN LA PARTE DE ABAJO (RECIÉN AQUÍ PARA QUE OTROS ESCRIBAN) */}
              <div
                id="form-testimonio-section"
                className="bg-gradient-to-br from-beige-50 via-white to-beige-100 rounded-[2.5rem] p-7 sm:p-12 border border-beige-200 shadow-card max-w-3xl mx-auto scroll-mt-24"
              >
                <div className="text-center max-w-xl mx-auto mb-8 space-y-2">
                  <span className="px-3.5 py-1 rounded-full bg-apricot-100 text-apricot-700 font-bold text-xs uppercase tracking-wider inline-block">
                    Tu historia inspira
                  </span>
                  <h3 className="font-display font-extrabold text-2xl sm:text-3xl text-olive-800">
                    ¿Tienes una experiencia o mensaje que compartir?
                  </h3>
                  <p className="text-sm text-olive-700/90 leading-relaxed">
                    Tu testimonio es confidencial y ayudará a otros adolescentes y familias de Loreto a informarse y sentirse acompañados.
                  </p>
                </div>

                <form onSubmit={handleTestimonialSubmit} className="space-y-5">
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label htmlFor="testi-name-input" className="block text-xs font-bold text-olive-800 mb-1.5">Nombre o apodo</label>
                      <input
                        type="text"
                        id="testi-name-input"
                        required
                        value={testiName}
                        onChange={(e) => setTestiName(e.target.value)}
                        placeholder="Ej. Camila, 16 años"
                        className="w-full px-4 py-3 rounded-2xl bg-white border border-beige-200 focus:border-plum-500 focus:ring-2 focus:ring-plum-200 focus:outline-none text-sm shadow-sm"
                      />
                    </div>
                    <div>
                      <label htmlFor="testi-city-input" className="block text-xs font-bold text-olive-800 mb-1.5">Lugar / Provincia en Loreto</label>
                      <input
                        type="text"
                        id="testi-city-input"
                        required
                        value={testiCity}
                        onChange={(e) => setTestiCity(e.target.value)}
                        placeholder="Ej. Nauta, Maynas, Yurimaguas"
                        className="w-full px-4 py-3 rounded-2xl bg-white border border-beige-200 focus:border-plum-500 focus:ring-2 focus:ring-plum-200 focus:outline-none text-sm shadow-sm"
                      />
                    </div>
                  </div>
                  <div>
                    <label htmlFor="testi-msg-input" className="block text-xs font-bold text-olive-800 mb-1.5">Tu testimonio, reflexión o consejo</label>
                    <textarea
                      id="testi-msg-input"
                      rows={4}
                      required
                      value={testiMsg}
                      onChange={(e) => setTestiMsg(e.target.value)}
                      placeholder="Escribe tu testimonio, cómo te ayudó la información o qué consejo le darías a otros jóvenes..."
                      className="w-full px-4 py-3 rounded-2xl bg-white border border-beige-200 focus:border-plum-500 focus:ring-2 focus:ring-plum-200 focus:outline-none text-sm shadow-sm leading-relaxed"
                    ></textarea>
                  </div>
                  <button
                    type="submit"
                    className="w-full py-4 rounded-2xl bg-apricot-400 hover:bg-apricot-500 active:scale-[0.99] text-olive-950 font-display font-extrabold text-base shadow-glow transition cursor-pointer flex items-center justify-center gap-2"
                  >
                    <svg className="w-5 h-5" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" d="M12 19l9 2-9-18-9 18 9-2zm0 0v-8" />
                    </svg>
                    <span>Publicar mi testimonio</span>
                  </button>
                </form>
              </div>

            </section>
          </div>
        )}

        {/* ===============================================================
             PESTAÑA 7: CONTACTO Y AYUDA
             =============================================================== */}
        {activeTab === 'contacto' && (
          <div className="view-transition">
            <section className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 pt-8 pb-16 space-y-8">
              <div className="bg-white rounded-[2.5rem] p-7 sm:p-12 border border-beige-200 shadow-card grid grid-cols-1 lg:grid-cols-12 gap-8">
                
                <div className="lg:col-span-5 space-y-5">
                  <span className="inline-block px-3.5 py-1 rounded-full bg-apricot-100 text-apricot-600 font-bold text-xs uppercase">
                    Atención y Soporte
                  </span>
                  <h1 className="font-display font-extrabold text-3xl text-olive-800">Contacto y Líneas de Ayuda</h1>
                  <p className="text-olive-700 text-sm leading-relaxed">
                    ¿Tienes alguna consulta confidencial o necesitas orientación sobre centros de salud en Loreto? Escríbenos o utiliza nuestras líneas de ayuda.
                  </p>

                  <div className="p-5 rounded-2xl bg-beige-100 space-y-2 border border-beige-200">
                    <p className="font-display font-bold text-sm text-olive-800">Línea de Orientación Gratuita</p>
                    <button
                      type="button"
                      onClick={() => copyHelpLine('113')}
                      className="w-full py-2.5 bg-apricot-400 hover:bg-apricot-500 text-olive-900 font-bold rounded-xl text-xs transition cursor-pointer"
                    >
                      Copiar número de ayuda 113
                    </button>
                  </div>
                </div>

                <form onSubmit={handleContactSubmit} className="lg:col-span-7 space-y-4">
                  <div className="flex items-center justify-between bg-beige-100 px-4 py-3 rounded-2xl">
                    <span className="text-sm font-semibold text-olive-800">Enviar de forma anónima</span>
                    <input
                      type="checkbox"
                      checked={contactAnon}
                      onChange={(e) => setContactAnon(e.target.checked)}
                      className="w-4 h-4 accent-plum-600 cursor-pointer"
                    />
                  </div>

                  {!contactAnon && (
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 view-transition">
                      <input
                        type="text"
                        value={contactName}
                        onChange={(e) => setContactName(e.target.value)}
                        placeholder="Tu nombre o apodo"
                        className="w-full px-4 py-3 rounded-2xl bg-beige-100 border border-beige-200 focus:border-plum-500 focus:bg-white focus:outline-none text-sm"
                      />
                      <input
                        type="email"
                        value={contactEmail}
                        onChange={(e) => setContactEmail(e.target.value)}
                        placeholder="Correo para respuesta"
                        className="w-full px-4 py-3 rounded-2xl bg-beige-100 border border-beige-200 focus:border-plum-500 focus:bg-white focus:outline-none text-sm"
                      />
                    </div>
                  )}

                  <div>
                    <select
                      value={contactTopic}
                      onChange={(e) => setContactTopic(e.target.value)}
                      className="w-full px-4 py-3 rounded-2xl bg-beige-100 border border-beige-200 focus:border-plum-500 focus:bg-white focus:outline-none text-sm text-olive-800 font-medium"
                    >
                      <option value="duda">Tengo una duda sobre Educación Sexual Integral</option>
                      <option value="taller">Solicitar taller para mi colegio en Loreto</option>
                      <option value="voluntariado">Quiero ser voluntario/a en NEXA</option>
                      <option value="ayuda">Necesito orientación médica o psicológica</option>
                    </select>
                  </div>

                  <div>
                    <textarea
                      rows={4}
                      required
                      value={contactMessage}
                      onChange={(e) => setContactMessage(e.target.value)}
                      placeholder="Escribe tu mensaje o consulta confidencial aquí..."
                      className="w-full px-4 py-3 rounded-2xl bg-beige-100 border border-beige-200 focus:border-plum-500 focus:bg-white focus:outline-none text-sm"
                    ></textarea>
                  </div>

                  <button
                    type="submit"
                    className="w-full py-3.5 rounded-2xl bg-apricot-400 hover:bg-apricot-500 text-olive-900 font-display font-extrabold text-base shadow-glow transition cursor-pointer"
                  >
                    Enviar mensaje confidencial
                  </button>
                </form>

              </div>
            </section>
          </div>
        )}

      </main>

      {/* FOOTER */}
      <footer className="bg-olive-800 text-beige-100 py-10 px-4 sm:px-6 lg:px-8 mt-auto">
        <div className="max-w-7xl mx-auto flex flex-col md:flex-row items-center justify-between gap-6">
          <div className="flex items-center gap-3">
            <img src="/images/logo_nexa.png" alt="Logo NEXA" className="w-10 h-10 rounded-xl object-cover shadow-sm ring-1 ring-white/20" />
            <div>
              <span className="font-display font-extrabold text-lg text-white">NEXA Loreto</span>
              <p className="text-xs text-beige-200/80">Información respaldada por INEI y GERESA Loreto.</p>
            </div>
          </div>

          <div className="flex flex-wrap justify-center gap-5 text-sm font-medium">
            <button onClick={() => switchTab('inicio')} className="hover:text-apricot-300 transition cursor-pointer">Inicio</button>
            <button onClick={() => switchTab('esi')} className="hover:text-apricot-300 transition cursor-pointer">ESI</button>
            <button onClick={() => switchTab('familias')} className="hover:text-apricot-300 transition cursor-pointer">Familias</button>
            <button onClick={() => switchTab('metodos')} className="hover:text-apricot-300 transition cursor-pointer">Métodos e ITS</button>
            <button onClick={() => switchTab('testimonios')} className="hover:text-apricot-300 transition cursor-pointer">Testimonios</button>
            <button onClick={handleHeaderAccountClick} className="text-apricot-300 hover:underline cursor-pointer">
              {currentUser.loggedIn ? 'Mi cuenta' : 'Iniciar sesión'}
            </button>
          </div>
        </div>
      </footer>

      {/* MODAL DE CUENTA / LOGIN */}
      {accountModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-olive-900/50 backdrop-blur-sm">
          <div className="bg-white rounded-[2rem] max-w-lg w-full p-7 sm:p-8 border border-beige-200 shadow-2xl view-transition relative">
            <button
              onClick={() => setAccountModalOpen(false)}
              className="absolute top-5 right-5 w-9 h-9 rounded-full bg-beige-100 hover:bg-beige-200 flex items-center justify-center text-olive-800 font-bold transition cursor-pointer"
            >
              ✕
            </button>

            {currentUser.loggedIn ? (
              <div>
                <div className="flex items-center gap-4 mb-5">
                  <div className="w-14 h-14 rounded-2xl bg-plum-500 text-white font-display font-extrabold text-2xl flex items-center justify-center shadow-md">
                    {currentUser.name.charAt(0).toUpperCase()}
                  </div>
                  <div>
                    <span className="px-2.5 py-0.5 rounded-full bg-olive-100 text-olive-700 font-bold text-xs">{currentUser.role}</span>
                    <h3 className="font-display font-extrabold text-xl text-olive-800 mt-1">{currentUser.name}</h3>
                    <p className="text-xs text-olive-600">{currentUser.city} • {currentUser.email || 'Cuenta activa'}</p>
                  </div>
                </div>
                <div className="bg-beige-100 rounded-2xl p-4 mb-6 text-xs text-olive-700 space-y-1">
                  <p><strong>Región:</strong> Loreto, Perú</p>
                  <p><strong>Privacidad:</strong> Tus datos están protegidos.</p>
                </div>
                <div className="grid grid-cols-2 gap-3">
                  <button
                    onClick={() => setAccountModalOpen(false)}
                    className="py-3 rounded-2xl bg-beige-200 hover:bg-beige-300 text-olive-800 font-bold text-sm transition cursor-pointer"
                  >
                    Seguir navegando
                  </button>
                  <button
                    onClick={handleLogout}
                    className="py-3 rounded-2xl bg-apricot-400 hover:bg-apricot-500 text-olive-900 font-display font-extrabold text-sm transition cursor-pointer"
                  >
                    Cerrar sesión
                  </button>
                </div>
              </div>
            ) : (
              <div>
                <span className="inline-block px-3 py-1 rounded-full bg-apricot-100 text-apricot-600 font-bold text-xs mb-3">Modo Invitado</span>
                <h3 className="font-display font-extrabold text-2xl text-olive-800 mb-2">Únete a NEXA Loreto</h3>
                <p className="text-olive-700 text-sm leading-relaxed mb-6">Crea tu cuenta gratuita o inicia sesión para participar en nuestra comunidad.</p>
                <div className="grid grid-cols-2 gap-3">
                  <button
                    onClick={() => {
                      setAccountModalOpen(false);
                      setAuthTab('login');
                      setIsAuthView(true);
                    }}
                    className="py-3 rounded-2xl bg-plum-200 hover:bg-plum-300 text-plum-800 font-bold text-sm transition cursor-pointer"
                  >
                    Iniciar sesión
                  </button>
                  <button
                    onClick={() => {
                      setAccountModalOpen(false);
                      setAuthTab('register');
                      setIsAuthView(true);
                    }}
                    className="py-3 rounded-2xl bg-apricot-400 hover:bg-apricot-500 text-olive-900 font-display font-extrabold text-sm transition cursor-pointer"
                  >
                    Registrarme
                  </button>
                </div>
              </div>
            )}
          </div>
        </div>
      )}

    </div>
  );
}
