import React, { useState, useEffect, useRef } from 'react';

export default function ImageLightbox({ project, initialIndex = 0, onClose }) {
  const [activeIndex, setActiveIndex] = useState(initialIndex);
  const scrollContainerRef = useRef(null);

  useEffect(() => {
    setActiveIndex(initialIndex);
  }, [project, initialIndex]);

  // Reset scroll to the top whenever switching screens
  useEffect(() => {
    if (scrollContainerRef.current) {
      scrollContainerRef.current.scrollTop = 0;
    }
  }, [activeIndex]);

  // Allow Escape and Arrow keys for navigation
  useEffect(() => {
    if (!project) return;
    const handleKeyDown = (e) => {
      if (e.key === 'Escape') onClose();
      if (e.key === 'ArrowRight') {
        setActiveIndex((prev) => (prev + 1) % project.images.length);
      }
      if (e.key === 'ArrowLeft') {
        setActiveIndex((prev) =>
          prev === 0 ? project.images.length - 1 : prev - 1
        );
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [project, onClose]);

  if (!project) return null;

  const images = project.images;
  const currentImage = images[activeIndex];
  const isMobileShot = currentImage?.toLowerCase().includes('mobile');

  return (
    <div
      onClick={onClose}
      className="fixed inset-0 z-50 flex flex-col items-center justify-center bg-black/90 p-4 backdrop-blur-sm"
    >
      {/* Top Bar */}
      <div
        onClick={(e) => e.stopPropagation()}
        className="flex w-full max-w-5xl items-center justify-between pb-3 text-white"
      >
        <div>
          <h4 className="text-lg font-bold">{project.title}</h4>
          <p className="text-xs text-slate-400">
            Screen {activeIndex + 1} of {images.length} • Scroll down to view full page
          </p>
        </div>
        <button
          onClick={onClose}
          className="rounded-lg bg-slate-800 px-3 py-1.5 text-sm font-medium text-slate-200 hover:bg-red-600 hover:text-white transition"
        >
          ✕ Close
        </button>
      </div>

      {/* Main Scrollable Viewport Wrapper (keeps arrows pinned while inner box scrolls) */}
      <div
        onClick={(e) => e.stopPropagation()}
        className="relative flex h-[72vh] w-full max-w-5xl items-center justify-center overflow-hidden rounded-xl border border-slate-800 bg-slate-950"
      >
        <div
          ref={scrollContainerRef}
          className="h-full w-full overflow-y-auto overflow-x-hidden p-3 sm:p-4 lightbox-scroll"
        >
          <img
            src={currentImage}
            alt={`${project.title} module ${activeIndex + 1}`}
            className={
              isMobileShot
                ? 'mx-auto h-auto w-full max-w-sm rounded-xl border border-slate-700 shadow-2xl'
                : 'mx-auto h-auto w-full rounded-lg'
            }
          />
        </div>

        {images.length > 1 && (
          <>
            <button
              onClick={() =>
                setActiveIndex((prev) =>
                  prev === 0 ? images.length - 1 : prev - 1
                )
              }
              aria-label="Previous screen"
              className="absolute left-3 top-1/2 z-10 -translate-y-1/2 rounded-full bg-slate-900/90 px-3.5 py-2 text-xl text-white shadow-lg hover:bg-blue-600 transition"
            >
              ‹
            </button>
            <button
              onClick={() =>
                setActiveIndex((prev) => (prev + 1) % images.length)
              }
              aria-label="Next screen"
              className="absolute right-3 top-1/2 z-10 -translate-y-1/2 rounded-full bg-slate-900/90 px-3.5 py-2 text-xl text-white shadow-lg hover:bg-blue-600 transition"
            >
              ›
            </button>
          </>
        )}
      </div>

      {/* Thumbnail Strip */}
      {images.length > 1 && (
        <div
          onClick={(e) => e.stopPropagation()}
          className="mt-4 flex max-w-5xl gap-2 overflow-x-auto py-1"
        >
          {images.map((img, idx) => (
            <button
              key={idx}
              onClick={() => setActiveIndex(idx)}
              className={`h-16 w-24 shrink-0 overflow-hidden rounded-lg border-2 transition ${
                idx === activeIndex
                  ? 'border-blue-500 scale-105'
                  : 'border-transparent opacity-60 hover:opacity-100'
              }`}
            >
              <img
                src={img}
                alt={`Thumbnail ${idx + 1}`}
                className="h-full w-full object-cover object-top"
              />
            </button>
          ))}
        </div>
      )}
    </div>
  );
}
