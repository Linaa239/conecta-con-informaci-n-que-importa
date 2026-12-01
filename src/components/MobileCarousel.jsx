import React, { useState, useRef } from 'react';

export default function MobileCarousel({
  items,
  renderItem,
  accentColor = 'olive', // 'olive' | 'plum' | 'apricot'
  label = 'Desliza o usa las flechas'
}) {
  const [currentIndex, setCurrentIndex] = useState(0);
  const touchStartX = useRef(null);
  const touchEndX = useRef(null);

  // Reset index safely if items length shrinks (e.g. category filter)
  const safeIndex = currentIndex >= items.length ? 0 : currentIndex;

  if (!items || items.length === 0) return null;

  const goPrev = () => {
    setCurrentIndex((prev) => (prev <= 0 ? items.length - 1 : prev - 1));
  };

  const goNext = () => {
    setCurrentIndex((prev) => (prev >= items.length - 1 ? 0 : prev + 1));
  };

  const handleTouchStart = (e) => {
    touchStartX.current = e.targetTouches[0].clientX;
  };

  const handleTouchMove = (e) => {
    touchEndX.current = e.targetTouches[0].clientX;
  };

  const handleTouchEnd = () => {
    if (touchStartX.current === null || touchEndX.current === null) return;
    const distance = touchStartX.current - touchEndX.current;
    if (distance > 45) goNext();
    if (distance < -45) goPrev();
    touchStartX.current = null;
    touchEndX.current = null;
  };

  const dotActiveColor =
    accentColor === 'plum'
      ? 'bg-plum-600 w-6'
      : accentColor === 'apricot'
      ? 'bg-apricot-500 w-6'
      : 'bg-olive-600 w-6';

  const badgeColors =
    accentColor === 'plum'
      ? 'bg-plum-100 text-plum-700'
      : accentColor === 'apricot'
      ? 'bg-apricot-100 text-apricot-700'
      : 'bg-olive-100 text-olive-700';

  return (
    <div className="md:hidden space-y-4">
      {/* Barra superior con indicador y controles rápidos */}
      <div className="flex items-center justify-between px-1">
        <span className="text-[11px] font-semibold text-olive-600 flex items-center gap-1.5">
          <span>👆</span>
          <span>{label}</span>
        </span>
        <span className={`px-2.5 py-0.5 rounded-full text-xs font-extrabold ${badgeColors}`}>
          {safeIndex + 1} / {items.length}
        </span>
      </div>

      {/* Contenedor del Carrusel con swipe */}
      <div
        className="relative overflow-hidden rounded-[2rem]"
        onTouchStart={handleTouchStart}
        onTouchMove={handleTouchMove}
        onTouchEnd={handleTouchEnd}
      >
        <div
          className="flex transition-transform duration-300 ease-out"
          style={{ transform: `translateX(-${safeIndex * 100}%)` }}
        >
          {items.map((item, idx) => (
            <div key={item.id ?? idx} className="w-full shrink-0 px-0.5">
              {renderItem(item, idx)}
            </div>
          ))}
        </div>
      </div>

      {/* Controles inferiores: Flechas + Puntos */}
      {items.length > 1 && (
        <div className="flex items-center justify-between gap-3 px-1">
          <button
            type="button"
            onClick={goPrev}
            aria-label="Anterior"
            className="w-10 h-10 rounded-full bg-white border border-beige-200 shadow-sm flex items-center justify-center text-olive-800 active:scale-95 transition cursor-pointer"
          >
            <svg className="w-5 h-5" fill="none" stroke="currentColor" strokeWidth="2.5" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" d="M15 19l-7-7 7-7" />
            </svg>
          </button>

          <div className="flex items-center justify-center gap-1.5 flex-wrap">
            {items.map((item, idx) => (
              <button
                key={item.id ?? idx}
                type="button"
                aria-label={`Ir a elemento ${idx + 1}`}
                onClick={() => setCurrentIndex(idx)}
                className={`h-2 rounded-full transition-all duration-300 cursor-pointer ${
                  safeIndex === idx ? dotActiveColor : 'w-2 bg-beige-300 hover:bg-olive-200'
                }`}
              />
            ))}
          </div>

          <button
            type="button"
            onClick={goNext}
            aria-label="Siguiente"
            className="w-10 h-10 rounded-full bg-white border border-beige-200 shadow-sm flex items-center justify-center text-olive-800 active:scale-95 transition cursor-pointer"
          >
            <svg className="w-5 h-5" fill="none" stroke="currentColor" strokeWidth="2.5" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" d="M9 5l7 7-7 7" />
            </svg>
          </button>
        </div>
      )}
    </div>
  );
}

