import { useCallback, useLayoutEffect, useMemo, useRef, useState } from 'react';
import {
  COLLECTION_CHAPTERS,
  FamilyFilter,
  TEXTILE_PIECES,
  TextilePiece,
} from '../data/siteConfig';
import { OvalMedallion } from '../components/OvalMedallion';

interface CollectionsPageProps {
  initialCollectionId?: string;
  initialFilter?: FamilyFilter;
  onSelectPiece: (piece: TextilePiece) => void;
  onOpenEnquiry: () => void;
}

const FILTER_OPTIONS: { id: FamilyFilter; label: string }[] = [
  { id: 'all', label: 'ALL' },
  { id: 'linen', label: 'LINEN' },
  { id: 'cushions', label: 'CUSHIONS' },
  { id: 'bags', label: 'BAGS' },
];

// Gentle organic vertical stagger mimicking an editorial hanging gallery
const STAGGER_CLASSES = [
  'md:mt-0',
  'md:mt-16',
  'md:mt-6',
  'md:mt-20',
  'md:mt-2',
  'md:mt-14',
  'md:mt-8',
  'md:mt-18',
  'md:mt-4',
  'md:mt-16',
];

export function CollectionsPage({
  initialCollectionId,
  initialFilter = 'all',
  onSelectPiece,
  onOpenEnquiry,
}: CollectionsPageProps) {
  const [familyFilter, setFamilyFilter] = useState<FamilyFilter>(initialFilter);
  const [selectedCollection, setSelectedCollection] = useState<string>(
    initialCollectionId || 'all'
  );
  const [pillStyle, setPillStyle] = useState({ left: 0, width: 64 });
  const btnRefs = useRef<Record<string, HTMLButtonElement | null>>({});

  const updatePill = useCallback((f: FamilyFilter) => {
    const el = btnRefs.current[f];
    if (el) setPillStyle({ left: el.offsetLeft, width: el.offsetWidth });
  }, []);

  useLayoutEffect(() => {
    updatePill(familyFilter);
    const onResize = () => updatePill(familyFilter);
    window.addEventListener('resize', onResize);
    return () => window.removeEventListener('resize', onResize);
  }, [familyFilter, updatePill]);

  const visiblePieces = useMemo(() => {
    return TEXTILE_PIECES.filter((p) => {
      if (familyFilter !== 'all' && p.family !== familyFilter) return false;
      if (selectedCollection !== 'all' && p.collectionId !== selectedCollection)
        return false;
      return true;
    });
  }, [familyFilter, selectedCollection]);

  const handleFamilyClick = (f: FamilyFilter) => {
    setFamilyFilter(f);
    setSelectedCollection('all');
    updatePill(f);
  };

  return (
    <main className="min-h-screen bg-[#f7f3ef] pt-[96px] pb-28 animate-curtain-up">
      {/* Hairline Masthead */}
      <div className="border-t border-[#241b15]/25 max-w-[1320px] mx-auto px-5 sm:px-10 pt-10">
        <div className="flex flex-col items-center text-center">
          <p className="text-[11px] tracking-[0.22em] uppercase text-[#6c5f55] mb-3">
            Sourcing Archive · Trade Enquiries Only
          </p>
          <h1
            className="text-[#5e4736] tracking-[0.06em] uppercase leading-tight mb-6"
            style={{
              fontFamily: '"Cinzel", Georgia, serif',
              fontSize: 'clamp(1.85rem, 3.6vw, 3rem)',
            }}
          >
            {selectedCollection === 'all'
              ? familyFilter === 'all'
                ? 'All Collections'
                : familyFilter === 'linen'
                ? 'Kitchen & Home Linen'
                : familyFilter === 'cushions'
                ? 'Cushion Covers'
                : 'Cotton & Tote Bags'
              : COLLECTION_CHAPTERS.find((c) => c.id === selectedCollection)?.name ||
                'Collections'}
          </h1>

          {/* Collection Underline Sub-filters */}
          <div className="flex flex-wrap justify-center gap-x-6 gap-y-2 mb-4">
            <button
              type="button"
              onClick={() => {
                setSelectedCollection('all');
                setFamilyFilter('all');
              }}
              className={`text-[11px] tracking-[0.18em] uppercase pb-1 border-b transition-colors cursor-pointer ${
                selectedCollection === 'all' && familyFilter === 'all'
                  ? 'border-[#241b15] text-[#241b15] font-semibold'
                  : 'border-transparent text-[#6c5f55] hover:text-[#241b15]'
              }`}
            >
              All ({TEXTILE_PIECES.length})
            </button>
            {COLLECTION_CHAPTERS.map((ch) => {
              const active = selectedCollection === ch.id;
              return (
                <button
                  key={ch.id}
                  type="button"
                  onClick={() => {
                    setSelectedCollection(ch.id);
                    setFamilyFilter('all');
                  }}
                  className={`text-[11px] tracking-[0.18em] uppercase pb-1 border-b transition-colors cursor-pointer ${
                    active
                      ? 'border-[#241b15] text-[#241b15] font-semibold'
                      : 'border-transparent text-[#6c5f55] hover:text-[#241b15]'
                  }`}
                >
                  {ch.name}
                </button>
              );
            })}
          </div>

          <p className="text-[14px] text-[#6c5f55] max-w-lg mt-2">
            Hover or tap any oval medallion to reveal weave details. Click again
            to open its full specification dossier and request a quote.
          </p>
        </div>

        {/* Staggered Floating Oval Gallery */}
        <section className="mt-14 sm:mt-16 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-x-10 gap-y-16 items-start">
          {visiblePieces.map((piece, idx) => (
            <div
              key={piece.id}
              className={`w-full max-w-[270px] mx-auto animate-rise ${
                visiblePieces.length > 2 ? STAGGER_CLASSES[idx % STAGGER_CLASSES.length] : ''
              }`}
              style={{ animationDelay: `${Math.min(idx * 55, 350)}ms` }}
            >
              <OvalMedallion
                piece={piece}
                onClick={onSelectPiece}
                arcFontSize={15}
                arcGap={18}
              />
            </div>
          ))}
        </section>

        {/* Quiet Custom Sourcing Line */}
        <div className="mt-24 pt-12 border-t border-[#d6c5b8] flex flex-col sm:flex-row items-center justify-between gap-6 text-center sm:text-left">
          <div>
            <p
              className="text-[20px] text-[#241b15] mb-1"
              style={{ fontFamily: '"Cinzel", Georgia, serif' }}
            >
              Looking for a custom textile specification?
            </p>
            <p className="text-[15px] text-[#6c5f55]">
              No prices, cart, or checkout online — share your brief for a tailored trade quote.
            </p>
          </div>
          <button
            type="button"
            onClick={onOpenEnquiry}
            className="h-[46px] px-7 rounded-full bg-[#5e4736] hover:bg-[#433225] text-[#f7f3ef] text-[12px] font-medium tracking-[0.16em] uppercase transition-colors whitespace-nowrap cursor-pointer"
          >
            Send an Enquiry
          </button>
        </div>
      </div>

      {/* Bottom Floating Gliding Pill Filter */}
      <div
        role="group"
        aria-label="Filter textile family"
        className="fixed bottom-5 sm:bottom-6 left-1/2 -translate-x-1/2 z-30 flex items-center gap-1 bg-[#f7f3ef]/90 backdrop-blur-sm px-1.5 py-1 rounded-full shadow-[0_6px_24px_-12px_rgba(36,27,21,0.22)] border border-[#e6d6cb]"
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
              btnRefs.current[opt.id] = el;
            }}
            type="button"
            onClick={() => handleFamilyClick(opt.id)}
            aria-pressed={familyFilter === opt.id}
            className="relative z-10 h-9 px-4 sm:px-5 rounded-full text-[11px] sm:text-[12px] font-medium tracking-[0.16em] uppercase text-[#241b15] whitespace-nowrap cursor-pointer"
          >
            {opt.label}
          </button>
        ))}
      </div>
    </main>
  );
}
