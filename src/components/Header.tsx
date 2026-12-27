import { useState } from 'react';
import { Menu, X } from 'lucide-react';
import { PageRoute, SITE_CONFIG } from '../data/siteConfig';

interface HeaderProps {
  currentPage: PageRoute;
  onNavigate: (page: PageRoute) => void;
  onOpenEnquiry: () => void;
}

const NAV_ITEMS: { id: PageRoute; label: string }[] = [
  { id: 'home', label: 'ARCHIVE' },
  { id: 'collections', label: 'COLLECTIONS' },
  { id: 'about', label: 'ABOUT' },
];

export function Header({ currentPage, onNavigate, onOpenEnquiry }: HeaderProps) {
  const [mobileOpen, setMobileOpen] = useState(false);

  const go = (page: PageRoute) => {
    setMobileOpen(false);
    onNavigate(page);
  };

  return (
    <header className="fixed top-0 left-0 right-0 z-40 h-[76px] px-5 sm:px-10 flex items-center justify-between gap-6 pointer-events-none">
      {/* Subtle scrim only when page scrolls below */}
      <div className="absolute inset-0 bg-gradient-to-b from-[#ebe9e1]/95 via-[#ebe9e1]/75 to-transparent -z-10" />

      {/* Brand Wordmark */}
      <button
        type="button"
        onClick={() => go('home')}
        className="pointer-events-auto text-[14px] sm:text-[15px] font-medium tracking-[0.26em] uppercase text-[#241b15] hover:text-[#e43d12] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
        style={{ fontFamily: '"Cinzel", Georgia, serif' }}
      >
        {SITE_CONFIG.companyName}
      </button>

      {/* Desktop Navigation */}
      <nav
        aria-label="Primary navigation"
        className="hidden md:flex items-center gap-8 pointer-events-auto"
      >
        {NAV_ITEMS.map((item) => {
          const isActive =
            currentPage === item.id ||
            (item.id === 'collections' && currentPage === 'product');
          return (
            <button
              key={item.id}
              type="button"
              onClick={() => go(item.id)}
              aria-current={isActive ? 'page' : undefined}
              className={`text-[12px] tracking-[0.18em] uppercase py-1.5 border-b transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                isActive
                  ? 'text-[#241b15] font-semibold border-[#e43d12]'
                  : 'text-[#6c5f55] font-medium border-transparent hover:text-[#241b15]'
              }`}
            >
              {item.label}
            </button>
          );
        })}

        <button
          type="button"
          onClick={onOpenEnquiry}
          className="h-[38px] px-5 rounded-full bg-[#e43d12] hover:bg-[#d6536d] text-[#ebe9e1] text-[11px] font-medium tracking-[0.16em] uppercase transition-colors whitespace-nowrap shrink-0 cursor-pointer"
        >
          REQUEST A QUOTE
        </button>
      </nav>

      {/* Mobile Toggle */}
      <button
        type="button"
        onClick={() => setMobileOpen((v) => !v)}
        aria-expanded={mobileOpen}
        aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
        className="md:hidden pointer-events-auto h-10 px-3.5 rounded-full border border-[#d6536d] bg-[#ebe9e1]/90 text-[#241b15] text-[11px] font-medium tracking-[0.15em] uppercase inline-flex items-center gap-2 cursor-pointer"
      >
        {mobileOpen ? (
          <>
            <X className="w-4 h-4" aria-hidden="true" />
            <span>Close</span>
          </>
        ) : (
          <>
            <Menu className="w-4 h-4" aria-hidden="true" />
            <span>Menu</span>
          </>
        )}
      </button>

      {/* Mobile Drawer */}
      {mobileOpen && (
        <div className="md:hidden fixed inset-x-0 top-[76px] bg-[#ebe9e1] border-t border-b border-[#d6536d] px-6 py-8 pointer-events-auto animate-curtain-down shadow-sm">
          <div className="flex flex-col gap-3">
            {NAV_ITEMS.map((item) => {
              const isActive =
                currentPage === item.id ||
                (item.id === 'collections' && currentPage === 'product');
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => go(item.id)}
                  className={`py-3 text-left text-[15px] tracking-[0.2em] uppercase border-b border-[#ffa2b6] cursor-pointer ${
                    isActive ? 'text-[#e43d12] font-semibold' : 'text-[#241b15]'
                  }`}
                >
                  {item.label}
                </button>
              );
            })}
            <button
              type="button"
              onClick={() => {
                setMobileOpen(false);
                onOpenEnquiry();
              }}
              className="mt-4 h-[48px] w-full rounded-full bg-[#e43d12] text-[#ebe9e1] text-[13px] font-medium tracking-[0.16em] uppercase cursor-pointer"
            >
              Request a Quote
            </button>
          </div>
        </div>
      )}
    </header>
  );
}
