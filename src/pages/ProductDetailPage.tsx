import { useState } from 'react';
import { ArrowLeft } from 'lucide-react';
import { getPieceById, TEXTILE_PIECES, TextilePiece } from '../data/siteConfig';
import { OvalMedallion } from '../components/OvalMedallion';

interface ProductDetailPageProps {
  pieceId: string;
  onSelectPiece: (piece: TextilePiece) => void;
  onBackToCollections: () => void;
  onOpenQuote: (piece: TextilePiece) => void;
  onOpenEnquiry: (piece: TextilePiece) => void;
}

export function ProductDetailPage({
  pieceId,
  onSelectPiece,
  onBackToCollections,
  onOpenQuote,
  onOpenEnquiry,
}: ProductDetailPageProps) {
  const piece = getPieceById(pieceId);
  const [inspectMacro, setInspectMacro] = useState(false);

  const handleSwitchPiece = (next: TextilePiece) => {
    setInspectMacro(false);
    onSelectPiece(next);
  };

  return (
    <main className="min-h-screen bg-[#f7f3ef] pt-[76px] animate-curtain-down">
      <div className="max-w-[1340px] mx-auto px-5 sm:px-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
          {/* Left Column: Editorial Product Dossier */}
          <div className="lg:col-span-6 pt-6 sm:pt-12 pb-20 order-2 lg:order-1">
            {/* Breadcrumb */}
            <button
              type="button"
              onClick={onBackToCollections}
              className="inline-flex items-center gap-2 text-[11px] tracking-[0.2em] uppercase text-[#6c5f55] hover:text-[#241b15] mb-8 cursor-pointer"
            >
              <ArrowLeft className="w-3.5 h-3.5" aria-hidden="true" />
              <span>
                {piece.collectionName} · {piece.code} · Archive
              </span>
            </button>

            {/* Title & Quote Buttons */}
            <div className="mb-8">
              <h1
                className="text-[#241b15] leading-[1.12] tracking-[0.03em] mb-4"
                style={{
                  fontFamily: '"Cinzel", Georgia, serif',
                  fontSize: 'clamp(1.9rem, 3.2vw, 2.85rem)',
                }}
              >
                {piece.name}
              </h1>
              <p className="text-[12px] tracking-[0.18em] uppercase text-[#6c5f55] mb-6">
                Ref. {piece.code} · {piece.collectionName} · Trade Quote Only
              </p>

              <div className="flex flex-wrap gap-3">
                <button
                  type="button"
                  onClick={() => onOpenQuote(piece)}
                  className="h-[46px] px-7 rounded-full bg-[#5e4736] hover:bg-[#433225] text-[#f7f3ef] text-[12px] font-medium tracking-[0.16em] uppercase transition-colors cursor-pointer"
                >
                  Request a Quote
                </button>
                <button
                  type="button"
                  onClick={() => onOpenEnquiry(piece)}
                  className="h-[46px] px-7 rounded-full border border-[#241b15] text-[#241b15] hover:bg-[#241b15] hover:text-[#f7f3ef] text-[12px] font-medium tracking-[0.16em] uppercase transition-colors cursor-pointer"
                >
                  Send an Enquiry
                </button>
              </div>
            </div>

            <hr className="border-0 h-[1px] bg-[#241b15]/25 my-7" />

            {/* Weave Characteristics */}
            <div className="mb-7">
              <p className="text-[11px] tracking-[0.2em] uppercase text-[#6c5f55] mb-3">
                Characteristics
              </p>
              <div className="flex flex-wrap gap-x-6 gap-y-2 text-[14px] tracking-[0.12em] uppercase text-[#241b15]">
                {piece.notes.map((n) => (
                  <span key={n}>{n}</span>
                ))}
              </div>
            </div>

            <hr className="border-0 h-[1px] bg-[#241b15]/25 my-7" />

            {/* Description */}
            <p className="text-[17px] leading-[1.7] text-[#4e4138] mb-8 max-w-xl">
              {piece.summary}
            </p>

            {/* Macro Flip Toggle */}
            <div className="mb-9">
              <p className="text-[11px] tracking-[0.2em] uppercase text-[#6c5f55] mb-3">
                Inspect Oval View
              </p>
              <div className="flex gap-3">
                <button
                  type="button"
                  onClick={() => setInspectMacro(false)}
                  aria-pressed={!inspectMacro}
                  className={`h-9 px-5 rounded-full text-[11px] tracking-[0.16em] uppercase border transition-colors cursor-pointer ${
                    !inspectMacro
                      ? 'border-[#241b15] bg-[#241b15] text-[#f7f3ef]'
                      : 'border-[#c8b2a4] text-[#241b15] hover:border-[#241b15]'
                  }`}
                >
                  Full Piece
                </button>
                <button
                  type="button"
                  onClick={() => setInspectMacro(true)}
                  aria-pressed={inspectMacro}
                  className={`h-9 px-5 rounded-full text-[11px] tracking-[0.16em] uppercase border transition-colors cursor-pointer ${
                    inspectMacro
                      ? 'border-[#241b15] bg-[#241b15] text-[#f7f3ef]'
                      : 'border-[#c8b2a4] text-[#241b15] hover:border-[#241b15]'
                  }`}
                >
                  Weave Close-Up
                </button>
              </div>
            </div>

            {/* Oval Thumbnail Strip to Jump Across the Archive */}
            <div className="mb-12">
              <p className="text-[11px] tracking-[0.2em] uppercase text-[#6c5f55] mb-4">
                Browse Other Archive Pieces
              </p>
              <div className="flex flex-wrap gap-3.5">
                {TEXTILE_PIECES.map((item) => {
                  const selected = item.id === piece.id;
                  return (
                    <button
                      key={item.id}
                      type="button"
                      onClick={() => handleSwitchPiece(item)}
                      aria-label={`View ${item.name}`}
                      aria-pressed={selected}
                      className={`w-[54px] h-[78px] rounded-[50%] overflow-hidden bg-[#e6d6cb] transition-all cursor-pointer ${
                        selected
                          ? 'ring-2 ring-[#241b15] ring-offset-2 ring-offset-[#f7f3ef]'
                          : 'opacity-75 hover:opacity-100'
                      }`}
                    >
                      <img
                        src={item.image}
                        alt=""
                        aria-hidden="true"
                        referrerPolicy="no-referrer"
                        className="w-full h-full object-cover"
                        style={{
                          objectPosition: item.frontPosition,
                          transform: `scale(${item.frontScale})`,
                        }}
                      />
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Honest Specifications Record */}
            <dl className="divide-y divide-[#d6c5b8] border-t border-b border-[#d6c5b8]">
              <div className="py-4 grid grid-cols-1 sm:grid-cols-3 gap-1">
                <dt className="text-[12px] tracking-[0.14em] uppercase text-[#5e4736] font-semibold">
                  Buyers
                </dt>
                <dd className="sm:col-span-2 text-[15px] text-[#241b15]">
                  {piece.buyers}
                </dd>
              </div>
              <div className="py-4 grid grid-cols-1 sm:grid-cols-3 gap-1">
                <dt className="text-[12px] tracking-[0.14em] uppercase text-[#5e4736] font-semibold">
                  Sourcing
                </dt>
                <dd className="sm:col-span-2 text-[15px] text-[#241b15]">
                  {piece.sourcingScope}
                </dd>
              </div>
              <div className="py-4 grid grid-cols-1 sm:grid-cols-3 gap-1">
                <dt className="text-[12px] tracking-[0.14em] uppercase text-[#5e4736] font-semibold">
                  Materials
                </dt>
                <dd className="sm:col-span-2 text-[15px] text-[#6c5f55]">
                  {piece.materials}
                </dd>
              </div>
              <div className="py-4 grid grid-cols-1 sm:grid-cols-3 gap-1">
                <dt className="text-[12px] tracking-[0.14em] uppercase text-[#5e4736] font-semibold">
                  Dimensions
                </dt>
                <dd className="sm:col-span-2 text-[15px] text-[#6c5f55]">
                  {piece.dimensions}
                </dd>
              </div>
              <div className="py-4 grid grid-cols-1 sm:grid-cols-3 gap-1">
                <dt className="text-[12px] tracking-[0.14em] uppercase text-[#5e4736] font-semibold">
                  Colours
                </dt>
                <dd className="sm:col-span-2 text-[15px] text-[#6c5f55]">
                  {piece.coloursFinish}
                </dd>
              </div>
              <div className="py-4 grid grid-cols-1 sm:grid-cols-3 gap-1">
                <dt className="text-[12px] tracking-[0.14em] uppercase text-[#5e4736] font-semibold">
                  Packaging
                </dt>
                <dd className="sm:col-span-2 text-[15px] text-[#6c5f55]">
                  {piece.packaging}
                </dd>
              </div>
              <div className="py-4 grid grid-cols-1 sm:grid-cols-3 gap-1">
                <dt className="text-[12px] tracking-[0.14em] uppercase text-[#5e4736] font-semibold">
                  MOQ
                </dt>
                <dd className="sm:col-span-2 text-[15px] text-[#6c5f55]">
                  {piece.minimumOrderQuantity}
                </dd>
              </div>
              <div className="py-4 grid grid-cols-1 sm:grid-cols-3 gap-1">
                <dt className="text-[12px] tracking-[0.14em] uppercase text-[#5e4736] font-semibold">
                  Lead Time
                </dt>
                <dd className="sm:col-span-2 text-[15px] text-[#6c5f55]">
                  {piece.deliveryTime}
                </dd>
              </div>
              <div className="py-4 grid grid-cols-1 sm:grid-cols-3 gap-1">
                <dt className="text-[12px] tracking-[0.14em] uppercase text-[#5e4736] font-semibold">
                  Certifications
                </dt>
                <dd className="sm:col-span-2 text-[15px] text-[#6c5f55]">
                  {piece.certifications}
                </dd>
              </div>
            </dl>
          </div>

          {/* Right Column: Sticky Monumental Oval Showcase */}
          <div className="lg:col-span-6 lg:sticky lg:top-[90px] pt-6 sm:pt-10 pb-8 lg:pb-16 flex items-center justify-center order-1 lg:order-2">
            <div key={piece.id} className="w-[280px] sm:w-[360px] xl:w-[420px] animate-rise">
              <OvalMedallion
                piece={piece}
                alwaysShowArc
                hideCaption
                arcFontSize={16}
                arcGap={20}
                flipOverride={inspectMacro}
              />
              <p className="mt-6 text-center text-[11px] tracking-[0.18em] uppercase text-[#6c5f55]">
                {inspectMacro
                  ? `Showing macro weave detail · ${piece.backCaption}`
                  : 'Hover or toggle above to inspect weave close-up'}
              </p>
            </div>
          </div>
        </div>
      </div>
    </main>
  );
}
