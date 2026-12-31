import { useState } from "react";
import {
  ChevronLeft,
  ChevronRight,
  ExternalLink,
  Search,
  ShoppingBag,
  Images,
  MapPin,
} from "lucide-react";
import { COMPANY_INFO } from "../data/siteData";

export default function ProjectCard({ project, whatsappUrl, onOpenGallery }) {
  const [currentIdx, setCurrentIdx] = useState(0);

  const images = project.images || (project.image ? [project.image] : []);
  const hasMultiple = images.length > 1;
  const currentImage = images[currentIdx];

  // Checks if the image is a narrow mobile screenshot so it displays in a phone frame instead of stretching
  const isMobileShot = currentImage?.toLowerCase().includes("mobile");

  const nextImage = (e) => {
    e.stopPropagation();
    setCurrentIdx((prev) => (prev + 1) % images.length);
  };

  const prevImage = (e) => {
    e.stopPropagation();
    setCurrentIdx((prev) => (prev - 1 + images.length) % images.length);
  };

  const handleBuyInquire = () => {
    const phone = COMPANY_INFO?.whatsappNumber || "254741144959";
    const text = `Hi KuiTech Solutions! I'm interested in buying/inquiring about the "${project.title}" project.`;
    window.open(
      `https://wa.me/${phone}?text=${encodeURIComponent(text)}`,
      "_blank",
      "noopener,noreferrer"
    );
  };

  return (
    <article className="group flex flex-col justify-between overflow-hidden rounded-2xl border border-slate-800 bg-[#0b1224] transition duration-300 hover:border-sky-500/40 hover:shadow-xl hover:shadow-sky-500/5">
      <div>
        {/* Video-Style Auto-Scrolling Preview Container */}
        <div
          onClick={() => onOpenGallery?.(project, currentIdx)}
          className="relative h-56 w-full cursor-pointer overflow-hidden border-b border-slate-800 bg-slate-950"
        >
          {currentImage &&
            (isMobileShot ? (
              <div className="flex h-full w-full items-center justify-center bg-gradient-to-b from-slate-900 to-slate-950 py-2">
                <img
                  src={currentImage}
                  alt={`${project.title} mobile view`}
                  className="h-full w-auto rounded-lg border border-slate-700/80 object-contain shadow-lg"
                />
              </div>
            ) : (
              <img
                key={currentImage}
                src={currentImage}
                alt={`${project.title} screenshot ${currentIdx + 1}`}
                className="h-auto w-full object-top animate-website-scroll"
              />
            ))}

          {/* Top Left Category Pill */}
          <span className="absolute top-3 left-3 z-10 rounded-full border border-sky-500/30 bg-slate-950/85 px-3 py-1 text-xs font-medium text-sky-300 backdrop-blur-sm">
            {project.category}
          </span>

          {/* Top Right Image Counter Pill */}
          {images.length > 0 && (
            <span className="absolute top-3 right-3 z-10 rounded-full border border-slate-700/70 bg-slate-950/85 px-2.5 py-1 text-xs font-medium text-slate-300 backdrop-blur-sm">
              {currentIdx + 1} / {images.length}
            </span>
          )}

          {/* Left / Right Navigation Arrows */}
          {hasMultiple && (
            <>
              <button
                type="button"
                onClick={prevImage}
                aria-label="Previous screenshot"
                className="absolute top-1/2 left-2.5 z-10 -translate-y-1/2 rounded-full border border-slate-700/70 bg-slate-950/80 p-1.5 text-slate-200 transition hover:border-sky-400 hover:bg-sky-500 hover:text-slate-950"
              >
                <ChevronLeft className="h-4 w-4" />
              </button>
              <button
                type="button"
                onClick={nextImage}
                aria-label="Next screenshot"
                className="absolute top-1/2 right-2.5 z-10 -translate-y-1/2 rounded-full border border-slate-700/70 bg-slate-950/80 p-1.5 text-slate-200 transition hover:border-sky-400 hover:bg-sky-500 hover:text-slate-950"
              >
                <ChevronRight className="h-4 w-4" />
              </button>
            </>
          )}

          {/* Bottom Right Click to Expand Hint */}
          <div className="pointer-events-none absolute right-3 bottom-2.5 z-10 flex items-center gap-1.5 rounded-md bg-slate-950/80 px-2.5 py-1 text-[11px] font-medium text-slate-300 opacity-0 backdrop-blur-sm transition group-hover:opacity-100">
            <Search className="h-3 w-3 text-sky-400" />
            <span>Click to expand</span>
          </div>
        </div>

        {/* Project Title & Description */}
        <div className="p-6 pb-4">
          <div className="flex items-start justify-between gap-2">
            <h3 className="text-lg font-bold text-white transition group-hover:text-sky-400">
              {project.title}
            </h3>
            {project.forSale && (
              <span className="shrink-0 rounded-full border border-emerald-500/30 bg-emerald-500/15 px-2.5 py-0.5 text-xs font-semibold text-emerald-300">
                For Sale
              </span>
            )}
          </div>

          <p className="mt-2.5 text-sm leading-relaxed text-slate-400">
            {project.description}
          </p>
        </div>
      </div>

      {/* Bottom Action Buttons */}
      <div className="flex flex-wrap items-center gap-2.5 px-6 pt-2 pb-6">
        {project.liveUrl && (
          <a
            href={project.liveUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 rounded-lg bg-sky-500 px-3.5 py-2 text-xs font-semibold text-slate-950 transition hover:bg-sky-400"
          >
            <span>Visit Site</span>
            <ExternalLink className="h-3.5 w-3.5" />
          </a>
        )}

        {images.length > 0 && (
          <button
            type="button"
            onClick={() => onOpenGallery?.(project, currentIdx)}
            className="inline-flex items-center gap-1.5 rounded-lg border border-slate-700 bg-slate-900/90 px-3.5 py-2 text-xs font-medium text-slate-200 transition hover:border-sky-500/50 hover:text-white"
          >
            <Images className="h-3.5 w-3.5 text-sky-400" />
            <span>View ({images.length})</span>
          </button>
        )}

        {project.googleBusinessUrl && (
          <a
            href={project.googleBusinessUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 rounded-lg border border-amber-500/30 bg-amber-500/10 px-3.5 py-2 text-xs font-medium text-amber-300 transition hover:bg-amber-500 hover:text-slate-950"
          >
            <MapPin className="h-3.5 w-3.5" />
            <span>Google Business</span>
          </a>
        )}

        {project.forSale && (
          <button
            type="button"
            onClick={handleBuyInquire}
            className="ml-auto inline-flex items-center gap-1.5 rounded-lg bg-emerald-500 px-3.5 py-2 text-xs font-semibold text-slate-950 transition hover:bg-emerald-400"
          >
            <ShoppingBag className="h-3.5 w-3.5" />
            <span>Buy / Inquire</span>
          </button>
        )}
      </div>
    </article>
  );
}

