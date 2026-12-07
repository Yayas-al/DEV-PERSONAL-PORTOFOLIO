import { useState } from "react";
import { ChevronLeft, ChevronRight, Images } from "lucide-react";

export const GallerySectionModal = ({ project }) => {
  const slides = project.gallery || [];
  const [index, setIndex] = useState(0);

  if (slides.length === 0) return null;

  const current = slides[index];
  const prev = () => setIndex((i) => (i - 1 + slides.length) % slides.length);
  const next = () => setIndex((i) => (i + 1) % slides.length);

  return (
    <div className="w-full bg-[#FDFBF0] px-10 md:px-16 py-16 md:py-20 border-t-[3px] border-black">
      <div className="max-w-[72rem] mx-auto">
        {/* Header */}
        <div className="flex flex-wrap items-center justify-between gap-4 mb-8">
          <div>
            <span className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-[#FFDE59] border-[2px] border-black shadow-[3px_3px_0_#000000] text-[10px] font-black uppercase tracking-widest text-black mb-3">
              <Images size={13} />
              Visual Gallery
            </span>
            <h2 className="text-3xl md:text-4xl font-serif font-black text-black">
              {project.galleryTitle || "Screenshots & Visual Previews"}
            </h2>
          </div>

          <div className="flex items-center gap-3">
            <span className="px-3 py-1.5 rounded-lg bg-white border-[2px] border-black text-xs font-black text-black">
              {index + 1} / {slides.length}
            </span>
            <button
              onClick={prev}
              aria-label="Previous slide"
              className="p-2.5 rounded-xl bg-white border-[2px] border-black shadow-[3px_3px_0_#000000] hover:translate-x-[1px] hover:translate-y-[1px] hover:shadow-none transition-all cursor-pointer"
            >
              <ChevronLeft size={18} strokeWidth={2.5} className="text-black" />
            </button>
            <button
              onClick={next}
              aria-label="Next slide"
              className="p-2.5 rounded-xl bg-[#FFDE59] border-[2px] border-black shadow-[3px_3px_0_#000000] hover:translate-x-[1px] hover:translate-y-[1px] hover:shadow-none transition-all cursor-pointer"
            >
              <ChevronRight size={18} strokeWidth={2.5} className="text-black" />
            </button>
          </div>
        </div>

        {/* Carousel Frame */}
        <div className="rounded-[1.5rem] border-[3px] border-black shadow-[0.75rem_0.75rem_0_#000000] bg-white overflow-hidden">
          <div className="h-9 bg-[#FFF9EB] border-b-[2.5px] border-black flex items-center justify-between px-5">
            <div className="flex gap-1.5">
              <div className="w-2.5 h-2.5 rounded-full border-[1.5px] border-black bg-[#FF6B6B]" />
              <div className="w-2.5 h-2.5 rounded-full border-[1.5px] border-black bg-[#FFDE59]" />
              <div className="w-2.5 h-2.5 rounded-full border-[1.5px] border-black bg-[#6BCB77]" />
            </div>
            <span className="text-[11px] font-bold text-black/60 truncate max-w-[60%]">
              {current.title}
            </span>
          </div>

          <div className="aspect-[16/9] bg-gray-100 overflow-hidden">
            <img
              src={current.url}
              alt={current.title}
              className="w-full h-full object-cover object-top"
            />
          </div>

          <div className="px-6 py-4 bg-[#FFF9EB] border-t-[2.5px] border-black flex flex-col sm:flex-row sm:items-center justify-between gap-3">
            <div>
              <h3 className="text-base font-black text-black">{current.title}</h3>
              <p className="text-sm font-medium text-gray-700">{current.caption}</p>
            </div>
            <div className="flex items-center gap-2 shrink-0">
              {slides.map((_, i) => (
                <button
                  key={i}
                  onClick={() => setIndex(i)}
                  aria-label={`Go to slide ${i + 1}`}
                  className={`h-2.5 rounded-full border-[1.5px] border-black transition-all cursor-pointer ${
                    i === index ? "w-7 bg-black" : "w-2.5 bg-white hover:bg-[#FFDE59]"
                  }`}
                />
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
