import React from 'react';

export default function MobilePopup({ isOpen, onClose, title, badge, children }) {
  if (!isOpen) return null;

  return (
    <div
      className="md:hidden fixed inset-0 z-50 flex items-end sm:items-center justify-center bg-olive-950/60 backdrop-blur-sm p-3"
      onClick={onClose}
    >
      <div
        className="bg-white w-full max-w-md rounded-[2rem] border border-beige-200 shadow-2xl overflow-hidden view-transition max-h-[85vh] flex flex-col"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Barra superior / Handle visual móvil */}
        <div className="pt-3 pb-2 px-5 border-b border-beige-100 flex items-center justify-between gap-3 bg-beige-50/70">
          <div className="space-y-1">
            {badge && (
              <span className="inline-block px-2.5 py-0.5 rounded-full bg-plum-100 text-plum-700 font-bold text-[10px] uppercase tracking-wider">
                {badge}
              </span>
            )}
            {title && (
              <h3 className="font-display font-extrabold text-lg text-olive-800 leading-snug">
                {title}
              </h3>
            )}
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Cerrar ventana"
            className="w-9 h-9 rounded-full bg-beige-200/80 hover:bg-beige-300 text-olive-900 font-bold flex items-center justify-center shrink-0 transition cursor-pointer"
          >
            ✕
          </button>
        </div>

        {/* Contenido desplazable */}
        <div className="p-5 overflow-y-auto space-y-4 text-sm text-olive-800">
          {children}
        </div>

        {/* Botón de cierre cómodo al alcance del pulgar */}
        <div className="p-4 border-t border-beige-100 bg-beige-50/50">
          <button
            type="button"
            onClick={onClose}
            className="w-full py-3 rounded-2xl bg-olive-600 hover:bg-olive-700 text-white font-display font-bold text-sm transition cursor-pointer"
          >
            Entendido, cerrar
          </button>
        </div>
      </div>
    </div>
  );
}

