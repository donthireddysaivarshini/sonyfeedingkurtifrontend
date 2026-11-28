import React, { useRef, useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { ChevronLeft, ChevronRight } from 'lucide-react';
import { CATEGORIES } from '../../data/categories';
import { Category } from '../../types/product';
import { getImageUrl } from '../../utils/imageUrl';

interface CategorySectionProps {
  categories?: Category[];
  onSelectCategory?: (category: Category) => void;
  activeCategorySlug?: string | null;
}

export const CategorySection: React.FC<CategorySectionProps> = ({
  categories: propCategories,
  onSelectCategory,
  activeCategorySlug,
}) => {
  const categories = propCategories && propCategories.length > 0 ? propCategories : CATEGORIES;
  const scrollContainerRef = useRef<HTMLDivElement>(null);
  const [canScrollLeft, setCanScrollLeft] = useState(false);
  const [canScrollRight, setCanScrollRight] = useState(false);

  // Mouse drag-to-scroll support for desktop
  const isDragging = useRef(false);
  const startX = useRef(0);
  const scrollLeftPos = useRef(0);
  const hasDragged = useRef(false);

  const checkScroll = () => {
    const el = scrollContainerRef.current;
    if (!el) return;
    setCanScrollLeft(el.scrollLeft > 10);
    setCanScrollRight(el.scrollLeft + el.clientWidth < el.scrollWidth - 10);
  };

  useEffect(() => {
    checkScroll();
    const el = scrollContainerRef.current;
    if (el) {
      el.addEventListener('scroll', checkScroll, { passive: true });
      window.addEventListener('resize', checkScroll);
    }
    return () => {
      if (el) el.removeEventListener('scroll', checkScroll);
      window.removeEventListener('resize', checkScroll);
    };
  }, [categories]);

  const handleScroll = (direction: 'left' | 'right') => {
    const el = scrollContainerRef.current;
    if (!el) return;
    const scrollAmount = direction === 'left' ? -320 : 320;
    el.scrollBy({ left: scrollAmount, behavior: 'smooth' });
  };

  const handleMouseDown = (e: React.MouseEvent) => {
    const el = scrollContainerRef.current;
    if (!el) return;
    isDragging.current = true;
    hasDragged.current = false;
    startX.current = e.pageX - el.offsetLeft;
    scrollLeftPos.current = el.scrollLeft;
  };

  const handleMouseMove = (e: React.MouseEvent) => {
    if (!isDragging.current) return;
    const el = scrollContainerRef.current;
    if (!el) return;
    e.preventDefault();
    const x = e.pageX - el.offsetLeft;
    const walk = (x - startX.current) * 1.5;
    if (Math.abs(walk) > 5) {
      hasDragged.current = true;
    }
    el.scrollLeft = scrollLeftPos.current - walk;
  };

  const handleMouseUp = () => {
    isDragging.current = false;
  };

  return (
    <section aria-label="Browse Categories" className="relative bg-ivory-100/80 py-3 md:py-6 border-b border-ivory-300 group/cat">
      <div className="mx-auto max-w-7xl px-3 sm:px-6 relative">
        {/* Left Scroll Chevron (Desktop / Tablet) */}
        {canScrollLeft && (
          <button
            type="button"
            onClick={() => handleScroll('left')}
            aria-label="Scroll categories left"
            className="flex absolute left-1 sm:left-2 top-1/2 -translate-y-1/2 z-20 w-9 h-9 rounded-full bg-white/95 border border-stone-300 shadow-md items-center justify-center text-stone-700 hover:text-brand-800 hover:bg-white transition-all cursor-pointer"
          >
            <ChevronLeft className="w-5 h-5" />
          </button>
        )}

        {/* Right Scroll Chevron (Desktop / Tablet) */}
        {canScrollRight && (
          <button
            type="button"
            onClick={() => handleScroll('right')}
            aria-label="Scroll categories right"
            className="flex absolute right-1 sm:right-2 top-1/2 -translate-y-1/2 z-20 w-9 h-9 rounded-full bg-white/95 border border-stone-300 shadow-md items-center justify-center text-stone-700 hover:text-brand-800 hover:bg-white transition-all cursor-pointer"
          >
            <ChevronRight className="w-5 h-5" />
          </button>
        )}

        {/* Continuous Horizontal Scrolling Rail (never wraps into rows) */}
        <div
          ref={scrollContainerRef}
          onMouseDown={handleMouseDown}
          onMouseMove={handleMouseMove}
          onMouseUp={handleMouseUp}
          onMouseLeave={handleMouseUp}
          className="flex items-center overflow-x-auto no-scrollbar [scrollbar-width:none] [-ms-overflow-style:none] [&::-webkit-scrollbar]:hidden gap-5 sm:gap-7 md:gap-9 py-2 px-2 scroll-smooth cursor-grab active:cursor-grabbing select-none"
        >
          {categories.map((cat) => {
            const isActive = activeCategorySlug === cat.slug;
            return (
              <Link
                key={cat.id}
                to={`/category/${cat.slug}`}
                onClick={(e) => {
                  if (hasDragged.current) {
                    e.preventDefault();
                    return;
                  }
                  if (onSelectCategory) {
                    e.preventDefault();
                    onSelectCategory(cat);
                  }
                }}
                className="group flex flex-col items-center text-center transition-transform hover:-translate-y-0.5 focus:outline-none shrink-0"
              >
                {/* Category Circle — Enlarged for mobile & desktop */}
                <div
                  className={`relative flex h-20 w-20 sm:h-24 sm:w-24 md:h-28 md:w-28 items-center justify-center overflow-hidden rounded-full border-2 bg-[#FDFBFE] p-1 shadow-xs transition-all duration-300 ${
                    isActive
                      ? 'border-brand-800 ring-2 ring-brand-800/20 shadow-md scale-105'
                      : 'border-brand-200/80 group-hover:border-brand-500 group-hover:shadow-md'
                  }`}
                >
                  <img
                    alt={cat.name}
                    src={getImageUrl(cat.image)}
                    className="h-full w-full rounded-full object-cover transition-transform duration-500 group-hover:scale-110 pointer-events-none"
                    loading="lazy"
                  />
                </div>

                {/* Category Title */}
                <span
                  className={`mt-2 line-clamp-1 max-w-[5.5rem] sm:max-w-[7rem] text-xs sm:text-sm font-semibold transition-colors ${
                    isActive
                      ? 'text-brand-800 font-bold'
                      : 'text-ink-primary group-hover:text-brand-800'
                  }`}
                >
                  {cat.name}
                </span>
              </Link>
            );
          })}
        </div>
      </div>
    </section>
  );
};
