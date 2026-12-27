import { useCallback, useEffect, useLayoutEffect, useRef, useState } from 'react';
import { ChevronDown, ChevronUp } from 'lucide-react';
import {
  COLLECTION_CHAPTERS,
  FamilyFilter,
  getPieceById,
  TextilePiece,
} from '../data/siteConfig';
import { OvalMedallion } from '../components/OvalMedallion';

interface HomePageProps {
  onEnterCollection: (collectionId: string, family?: FamilyFilter) => void;
  onSelectPiece: (piece: TextilePiece) => void;
}

const FILTER_OPTIONS: { id: FamilyFilter; label: string }[] = [
  { id: 'all', label: 'ALL' },
  { id: 'linen', label: 'LINEN' },
  { id: 'cushions', label: 'CUSHIONS' },
  { id: 'bags', label: 'BAGS' },
];

export function HomePage({ onEnterCollection, onSelectPiece }: HomePageProps) {
  const [activeIndex, setActiveIndex] = useState(2); // Center on CUSHION COVERS
  const [activeFilter, setActiveFilter] = useState<FamilyFilter>('all');
  const [pillStyle, setPillStyle] = useState({ left: 0, width: 64 });
  const filterBtnRefs = useRef<Record<string, HTMLButtonElement | null>>({});
  const lastWheelRef = useRef(0);
  const touchStartY = useRef<number | null>(null);

  const chapter = COLLECTION_CHAPTERS[activeIndex];
  const leftPiece = getPieceById(chapter.leftPieceId);
  const rightPiece = getPieceById(chapter.rightPieceId);

  const stepChapter = useCallback((delta: number) => {
    setActiveIndex((prev) => {
      const next = Math.max(0, Math.min(COLLECTION_CHAPTERS.length - 1, prev + delta));
      return next;
    });
  }, []);

  // Measure gliding pill position
  const updatePill = useCallback((filter: FamilyFilter) => {
    const btn = filterBtnRefs.current[filter];
    if (btn) {
      setPillStyle({ left: btn.offsetLeft, width: btn.offsetWidth });
    }
  }, []);

  useLayoutEffect(() => {
    updatePill(activeFilter);
    const onResize = () => updatePill(activeFilter);
    window.addEventListener('resize', onResize);
    return () => window.removeEventListener('resize', onResize);
  }, [activeFilter, updatePill]);

  // Smooth wheel stepping on Home stage
  useEffect(() => {
    const onWheel = (e: WheelEvent) => {
      if (Math.abs(e.deltaY) < 12) return;
      e.preventDefault();
      const now = performance.now();
      if (now - lastWheelRef.current < 480) return;
      lastWheelRef.current = now;
      stepChapter(e.deltaY > 0 ? 1 : -1);
    };

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'ArrowDown' || e.key === 'PageDown') {
        e.preventDefault();
        stepChapter(1);
      } else if (e.key === 'ArrowUp' || e.key === 'PageUp') {
        e.preventDefault();
        stepChapter(-1);
      } else if (e.key === 'Enter' && document.activeElement === document.body) {
        onEnterCollection(COLLECTION_CHAPTERS[activeIndex].id, activeFilter);
      }
    };

    const onTouchStart = (e: TouchEvent) => {
      touchStartY.current = e.touches[0].clientY;
    };

    const onTouchMove = (e: TouchEvent) => {
      if (touchStartY.current === null) return;
      const diff = touchStartY.current - e.touches[0].clientY;
      if (Math.abs(diff) > 42) {
        stepChapter(diff > 0 ? 1 : -1);
        touchStartY.current = null;
      }
    };

    window.addEventListener('wheel', onWheel, { passive: false });
    window.addEventListener('keydown', onKeyDown);
    window.addEventListener('touchstart', onTouchStart, { passive: true });
    window.addEventListener('touchmove', onTouchMove, { passive: true });
    return () => {
      window.removeEventListener('wheel', onWheel);
      window.removeEventListener('keydown', onKeyDown);
      window.removeEventListener('touchstart', onTouchStart);
      window.removeEventListener('touchmove', onTouchMove);
    };
  }, [activeIndex, activeFilter, onEnterCollection, stepChapter]);

  const handleFilterClick = (filter: FamilyFilter) => {
    setActiveFilter(filter);
    updatePill(filter);
    if (filter !== 'all') {
      const targetIdx = COLLECTION_CHAPTERS.findIndex((c) => c.family === filter);
      if (targetIdx >= 0) {
        setActiveIndex(targetIdx);
      }
      window.setTimeout(() => {
        onEnterCollection(
          COLLECTION_CHAPTERS[targetIdx >= 0 ? targetIdx : activeIndex].id,
          filter
        );
      }, 360);
    } else {
      onEnterCollection(chapter.id, 'all');
    }
  };

  const pitch = window.innerWidth < 768 ? 50 : 78; // px vertical rhythm between wheel titles

  return (
    <main className="relative w-full h-[100svh] overflow-hidden bg-[#ebe9e1] select-none">
      {/* Split Hairline Rule precisely framing the active center collection word */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-1/2 -translate-y-1/2 z-10 flex items-center justify-between px-4 sm:px-10"
      >
        <div className="h-[1px] bg-[#241b15]/35 flex-1 max-w-[calc(50%-210px)] sm:max-w-[calc(50%-240px)] transition-all duration-500" />
        <div className="h-[1px] bg-[#241b15]/35 flex-1 max-w-[calc(50%-210px)] sm:max-w-[calc(50%-240px)] transition-all duration-500" />
      </div>

      {/* Left Counter-Moving Oval Medallion (Desktop & Tablet) */}
      <div className="hidden md:flex items-center justify-center absolute left-[4%] lg:left-[6%] top-1/2 -translate-y-1/2 z-20 w-[195px] lg:w-[270px]">
        <div
          key={`left-${leftPiece.id}`}
          className="w-full animate-rise"
          style={{
            transform: `translateY(${(activeIndex - 2) * 14}px)`,
            transition: 'transform 700ms cubic-bezier(0.22, 1, 0.36, 1)',
          }}
        >
          <OvalMedallion
            piece={leftPiece}
            onClick={onSelectPiece}
            arcFontSize={15}
            arcGap={18}
          />
        </div>
      </div>

      {/* Right Counter-Moving Oval Medallion (Desktop & Tablet) */}
      <div className="hidden md:flex items-center justify-center absolute right-[4%] lg:right-[6%] top-1/2 -translate-y-1/2 z-20 w-[195px] lg:w-[270px]">
        <div
          key={`right-${rightPiece.id}`}
          className="w-full animate-rise"
          style={{
            transform: `translateY(${(2 - activeIndex) * 14}px)`,
            transition: 'transform 700ms cubic-bezier(0.22, 1, 0.36, 1)',
          }}
        >
          <OvalMedallion
            piece={rightPiece}
            onClick={onSelectPiece}
            arcFontSize={15}
            arcGap={18}
          />
        </div>
      </div>

      {/* Centered Sculptural Category Wheel */}
      <div className="relative z-20 w-full h-full flex flex-col items-center justify-center">
        <div className="relative w-full max-w-2xl h-[180px] md:h-[360px] shrink-0 flex items-center justify-center">
          {COLLECTION_CHAPTERS.map((item, idx) => {
            const offset = idx - activeIndex;
            const isActive = offset === 0;
            const opacity =
              Math.abs(offset) === 0 ? 1 : Math.abs(offset) === 1 ? 0.32 : Math.abs(offset) === 2 && window.innerWidth >= 768 ? 0.14 : 0;

            return (
              <button
                key={item.id}
                type="button"
                onClick={() => {
                  if (isActive) {
                    onEnterCollection(item.id, 'all');
                  } else {
                    setActiveIndex(idx);
                  }
                }}
                style={{
                  position: 'absolute',
                  top: '50%',
                  left: '50%',
                  transform: `translate(-50%, calc(-50% + ${offset * pitch}px)) scale(${
                    isActive ? 1 : 0.88
                  })`,
                  opacity,
                  fontFamily: '"Cinzel", Georgia, serif',
                  fontSize: 'clamp(1.7rem, 4.1vw, 3.65rem)',
                }}
                className={`wheel-word whitespace-nowrap tracking-[0.04em] leading-none cursor-pointer px-4 py-2 ${
                  isActive
                    ? 'text-[#e43d12] font-medium'
                    : 'text-[#d6536d] font-normal hover:opacity-70'
                }`}
                aria-current={isActive ? 'true' : undefined}
              >
                {item.name}
              </button>
            );
          })}
        </div>

        {/* Accessible subtle chapter descriptor + easy Prev / Open / Next controls */}
        <div className="mt-4 flex flex-col items-center gap-4 text-center px-6">
          <p className="text-[12px] tracking-[0.18em] uppercase text-[#6c5f55]">
            <span className="tabular-nums">{chapter.number}</span>
            <span className="mx-2.5 text-[#d6536d]">·</span>
            <span>{chapter.subtitle}</span>
          </p>

          <div className="flex items-center gap-3">
            <button
              type="button"
              onClick={() => stepChapter(-1)}
              disabled={activeIndex === 0}
              aria-label="Previous collection"
              className="w-9 h-9 rounded-full border border-[#d6536d] flex items-center justify-center text-[#e43d12] hover:bg-[#ffa2b6]/60 disabled:opacity-30 transition-colors cursor-pointer"
            >
              <ChevronUp className="w-4 h-4" aria-hidden="true" />
            </button>

            <button
              type="button"
              onClick={() => onEnterCollection(chapter.id, 'all')}
              className="h-9 px-5 rounded-full border border-[#e43d12] text-[#241b15] hover:bg-[#e43d12] hover:text-[#ebe9e1] text-[11px] font-medium tracking-[0.18em] uppercase transition-colors cursor-pointer"
            >
              Explore {chapter.name}
            </button>

            <button
              type="button"
              onClick={() => stepChapter(1)}
              disabled={activeIndex === COLLECTION_CHAPTERS.length - 1}
              aria-label="Next collection"
              className="w-9 h-9 rounded-full border border-[#d6536d] flex items-center justify-center text-[#e43d12] hover:bg-[#ffa2b6]/60 disabled:opacity-30 transition-colors cursor-pointer"
            >
              <ChevronDown className="w-4 h-4" aria-hidden="true" />
            </button>
          </div>
        </div>

        {/* Mobile Preview Pair directly below wheel controls */}
        <div className="md:hidden mt-7 flex items-center justify-center gap-5 px-6 w-full max-w-[360px]">
          <div className="w-[112px]">
            <OvalMedallion
              piece={leftPiece}
              onClick={onSelectPiece}
              hideCaption
              arcFontSize={14}
              arcGap={14}
            />
          </div>
          <div className="w-[112px]">
            <OvalMedallion
              piece={rightPiece}
              onClick={onSelectPiece}
              hideCaption
              arcFontSize={14}
              arcGap={14}
            />
          </div>
        </div>
      </div>

      {/* Bottom Quiet Honesty Tag (Desktop) */}
      <p className="hidden lg:block fixed left-10 bottom-7 z-20 text-[11px] tracking-[0.16em] uppercase text-[#6c5f55]">
        India-Based Sourcing · No Owned Factories
      </p>

      {/* Bottom Right Subtle Scroll Hint (Desktop) */}
      <p className="hidden lg:block fixed right-10 bottom-7 z-20 text-[11px] tracking-[0.16em] uppercase text-[#6c5f55]">
        Scroll or Hover Ovals
      </p>

      {/* Centered Bottom Gliding Pill Filter Bar */}
      <div
        role="group"
        aria-label="Filter collections"
        className="fixed bottom-5 sm:bottom-6 left-1/2 -translate-x-1/2 z-30 flex items-center gap-1 bg-[#ebe9e1]/85 backdrop-blur-sm px-1.5 py-1 rounded-full"
      >
        <div
          aria-hidden="true"
          className="pill-slider absolute top-1 bottom-1 left-0 rounded-full border border-[#241b15] pointer-events-none"
          style={{
            transform: `translateX(${pillStyle.left}px)`,
            width: `${pillStyle.width}px`,
          }}
        />
        {FILTER_OPTIONS.map((opt) => (
          <button
            key={opt.id}
            ref={(el) => {
              filterBtnRefs.current[opt.id] = el;
            }}
            type="button"
            onClick={() => handleFilterClick(opt.id)}
            aria-pressed={activeFilter === opt.id}
            className="relative z-10 h-9 px-4 sm:px-5 rounded-full text-[11px] sm:text-[12px] font-medium tracking-[0.16em] uppercase text-[#241b15] whitespace-nowrap cursor-pointer"
          >
            {opt.label}
          </button>
        ))}
      </div>
    </main>
  );
}
