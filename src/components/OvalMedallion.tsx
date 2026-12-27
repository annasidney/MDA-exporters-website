import { useId, useState } from 'react';
import { TextilePiece } from '../data/siteConfig';

interface OvalMedallionProps {
  piece: TextilePiece;
  width?: number;
  height?: number;
  sizeClass?: string;
  alwaysShowArc?: boolean;
  hideCaption?: boolean;
  onClick?: (piece: TextilePiece) => void;
  arcFontSize?: number;
  arcGap?: number;
  className?: string;
  showCode?: boolean;
  flipOverride?: boolean;
}

export function OvalMedallion({
  piece,
  alwaysShowArc = false,
  hideCaption = false,
  onClick,
  arcFontSize = 14,
  arcGap = 16,
  className = '',
  showCode = true,
  flipOverride,
}: OvalMedallionProps) {
  const pathId = useId().replace(/:/g, '');
  const [hovered, setHovered] = useState(false);
  const [touchFlipped, setTouchFlipped] = useState(false);

  const isActive = flipOverride !== undefined ? flipOverride : hovered || touchFlipped;

  const rx = 140 + arcGap;
  const ry = 205 + arcGap;
  const pathD = `M ${160 - rx} 225 A ${rx} ${ry} 0 1 1 ${160 + rx} 225 A ${rx} ${ry} 0 1 1 ${160 - rx} 225`;

  const handleClick = (e: React.MouseEvent<HTMLButtonElement>) => {
    if (!onClick) return;
    // On touch devices, first tap reveals the woven macro flip & arc title
    const isCoarse =
      typeof window !== 'undefined' &&
      window.matchMedia &&
      window.matchMedia('(hover: none)').matches;
    if (isCoarse && !touchFlipped && flipOverride === undefined) {
      e.preventDefault();
      setTouchFlipped(true);
      return;
    }
    setTouchFlipped(false);
    onClick(piece);
  };

  const innerContent = (
    <div
      className={`oval-medallion-group relative flex flex-col items-center select-none ${
        isActive ? 'is-flipped' : ''
      } ${className}`}
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => {
        setHovered(false);
        setTouchFlipped(false);
      }}
    >
      {/* Top quiet kicker rising smoothly on hover */}
      {!hideCaption && (
        <div className="h-5 overflow-hidden mb-1">
          <span
            className="block text-[11px] font-medium tracking-[0.18em] uppercase text-[#6c5f55] transition-transform duration-300 ease-out"
            style={{
              transform: isActive || alwaysShowArc ? 'translateY(0%)' : 'translateY(120%)',
            }}
          >
            {piece.shortTag}
          </span>
        </div>
      )}

      {/* Oval Wrapper with Curved SVG Arc Title */}
      <div className="relative w-full aspect-[2/3]" style={{ perspective: '1200px' }}>
        {/* SVG Arc Text around top edge */}
        <svg
          viewBox="0 0 320 450"
          className="pointer-events-none absolute inset-[-11%] w-[122%] h-[122%] overflow-visible z-10"
          aria-hidden="true"
        >
          <defs>
            <path id={pathId} d={pathD} fill="none" />
          </defs>
          <text
            fill="#e43d12"
            style={{
              fontFamily: '"Cinzel", Georgia, serif',
              fontSize: `${arcFontSize}px`,
              fontWeight: 500,
              letterSpacing: '0.1em',
              opacity: isActive || alwaysShowArc ? 1 : 0,
              transition: 'opacity 360ms ease',
            }}
          >
            <textPath
              href={`#${pathId}`}
              startOffset={isActive || alwaysShowArc ? '25%' : '5%'}
              textAnchor="middle"
            >
              {piece.arcTitle}
            </textPath>
          </text>
        </svg>

        {/* 3D Flipping Oval Medallion */}
        <div
          className="oval-medallion-disc relative w-full h-full rounded-[50%] shadow-[0_14px_38px_-22px_rgba(36,27,21,0.35)]"
        >
          {/* Front Face: Serene Textile Composition */}
          <div className="oval-medallion-face absolute inset-0 rounded-[50%] overflow-hidden bg-[#ffa2b6] border border-[#d6536d]/60">
            <img
              src={piece.image}
              alt={piece.imageAlt}
              referrerPolicy="no-referrer"
              className="w-full h-full object-cover"
              style={{
                objectPosition: piece.frontPosition,
                transform: `scale(${piece.frontScale})`,
              }}
            />
          </div>

          {/* Back Face: Tactile Macro Weave Reveal */}
          <div className="oval-medallion-face oval-medallion-back absolute inset-0 rounded-[50%] overflow-hidden bg-[#ffa2b6] border border-[#d6536d]">
            <img
              src={piece.image}
              alt=""
              aria-hidden="true"
              referrerPolicy="no-referrer"
              className="w-full h-full object-cover"
              style={{
                objectPosition: piece.backPosition,
                transform: `scale(${piece.backScale})`,
              }}
            />
            <div className="absolute inset-0 bg-gradient-to-t from-[#241b15]/78 via-[#241b15]/28 to-[#241b15]/10 flex flex-col items-center justify-end text-center px-5 pb-10">
              <span
                className="text-[#ebe9e1] tracking-[0.06em] leading-snug mb-1"
                style={{ fontFamily: '"Cinzel", Georgia, serif', fontSize: '15px' }}
              >
                {piece.backCaption}
              </span>
              <span className="text-[11px] tracking-[0.14em] uppercase text-[#ffa2b6]">
                {piece.backSubcaption}
              </span>
              {onClick && (
                <span className="mt-3 text-[11px] tracking-[0.16em] uppercase text-[#ebe9e1] border-b border-[#ffa2b6]/70 pb-0.5">
                  Open Dossier
                </span>
              )}
            </div>
          </div>
        </div>
      </div>

      {/* Bottom Quiet Label */}
      {!hideCaption && showCode && (
        <div className="mt-4 text-center">
          <p className="text-[12px] tracking-[0.14em] uppercase text-[#241b15] font-medium">
            {piece.code}
          </p>
          <p className="text-[12px] text-[#6c5f55] mt-0.5 line-clamp-1 max-w-[200px]">
            {piece.name}
          </p>
        </div>
      )}
    </div>
  );

  if (!onClick) {
    return innerContent;
  }

  return (
    <button
      type="button"
      onClick={handleClick}
      aria-label={`${piece.name}, reference ${piece.code}. Click to view details.`}
      className="block w-full bg-transparent border-0 p-0 text-left cursor-pointer focus-visible:outline-2 focus-visible:outline-[#e43d12] focus-visible:outline-offset-8 rounded-[48%]"
    >
      {innerContent}
    </button>
  );
}
