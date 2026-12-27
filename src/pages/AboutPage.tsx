import { Download } from 'lucide-react';
import { SITE_CONFIG } from '../data/siteConfig';

interface AboutPageProps {
  onOpenQuote: () => void;
  onOpenEnquiry: () => void;
  onNavigateCollections: () => void;
}

export function AboutPage({
  onOpenQuote,
  onOpenEnquiry,
  onNavigateCollections,
}: AboutPageProps) {
  return (
    <main className="min-h-screen bg-[#f7f3ef] pt-[96px] pb-24 animate-curtain-up">
      <div className="border-t border-[#241b15]/25 max-w-[1200px] mx-auto px-5 sm:px-10 pt-12">
        {/* Hero Split with Sculpted Horizontal Oval */}
        <section className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center mb-20">
          <div className="lg:col-span-6">
            <p className="text-[11px] tracking-[0.22em] uppercase text-[#6c5f55] mb-4">
              About · Sourcing &amp; Export House
            </p>
            <h1
              className="text-[#5e4736] leading-[1.12] tracking-[0.03em] mb-6"
              style={{
                fontFamily: '"Cinzel", Georgia, serif',
                fontSize: 'clamp(2rem, 3.8vw, 3.2rem)',
              }}
            >
              Sourced in India. Exported with care.
            </h1>
            <p className="text-[18px] leading-[1.72] text-[#4e4138] mb-5">
              {SITE_CONFIG.businessModelStatement}
            </p>
            <p className="text-[16px] leading-[1.7] text-[#6c5f55] mb-8">
              We serve importers, wholesalers, retailers, and distributors across
              five focused ranges: Kitchen Linen, Home Linen, Cushion Covers,
              Cotton Bags, and Cotton Tote Bags.
            </p>
            <div className="flex flex-wrap gap-3">
              <button
                type="button"
                onClick={onOpenQuote}
                className="h-[46px] px-7 rounded-full bg-[#5e4736] hover:bg-[#433225] text-[#f7f3ef] text-[12px] font-medium tracking-[0.16em] uppercase transition-colors cursor-pointer"
              >
                Request a Quote
              </button>
              <button
                type="button"
                onClick={onNavigateCollections}
                className="h-[46px] px-7 rounded-full border border-[#241b15] text-[#241b15] hover:bg-[#241b15] hover:text-[#f7f3ef] text-[12px] font-medium tracking-[0.16em] uppercase transition-colors cursor-pointer"
              >
                Explore Collections
              </button>
            </div>
          </div>

          <div className="lg:col-span-6 flex justify-center">
            <div className="w-full max-w-[500px] aspect-[4/3] rounded-[50%] overflow-hidden bg-[#e6d6cb] border border-[#d6c5b8] shadow-[0_18px_48px_-28px_rgba(36,27,21,0.35)]">
              <img
                src={SITE_CONFIG.images.hero}
                alt="Natural folded Indian cotton and linen textiles on pale stone"
                referrerPolicy="no-referrer"
                className="w-full h-full object-cover"
              />
            </div>
          </div>
        </section>

        {/* Three-Step Process */}
        <section className="border-t border-b border-[#d6c5b8] py-14 mb-20">
          <p className="text-[11px] tracking-[0.22em] uppercase text-[#6c5f55] mb-3">
            How We Work
          </p>
          <h2
            className="text-[#241b15] text-3xl mb-12"
            style={{ fontFamily: '"Cinzel", Georgia, serif' }}
          >
            A quiet, transparent sourcing process
          </h2>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-12">
            <div>
              <p
                className="text-[28px] text-[#5e4736] mb-3"
                style={{ fontFamily: '"Cinzel", Georgia, serif' }}
              >
                01
              </p>
              <h3 className="text-[14px] font-semibold tracking-[0.16em] uppercase text-[#241b15] mb-3">
                Receive Your Brief
              </h3>
              <p className="text-[16px] text-[#4e4138] leading-relaxed">
                You share the product category, approximate dimensions, colours,
                packaging preferences, and destination country.
              </p>
            </div>

            <div>
              <p
                className="text-[28px] text-[#5e4736] mb-3"
                style={{ fontFamily: '"Cinzel", Georgia, serif' }}
              >
                02
              </p>
              <h3 className="text-[14px] font-semibold tracking-[0.16em] uppercase text-[#241b15] mb-3">
                Match Independent Suppliers
              </h3>
              <p className="text-[16px] text-[#4e4138] leading-relaxed">
                Because we do not own factories, we source directly through
                independent Indian manufacturers and suppliers suited to your brief.
              </p>
            </div>

            <div>
              <p
                className="text-[28px] text-[#5e4736] mb-3"
                style={{ fontFamily: '"Cinzel", Georgia, serif' }}
              >
                03
              </p>
              <h3 className="text-[14px] font-semibold tracking-[0.16em] uppercase text-[#241b15] mb-3">
                Confirm &amp; Export
              </h3>
              <p className="text-[16px] text-[#4e4138] leading-relaxed">
                Quantities, pricing, packing specifications, and dispatch windows
                are agreed in writing before any order proceeds.
              </p>
            </div>
          </div>
        </section>

        {/* Honest Company Record */}
        <section className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start mb-20">
          <div className="lg:col-span-4">
            <p className="text-[11px] tracking-[0.22em] uppercase text-[#6c5f55] mb-3">
              Company Record
            </p>
            <h2
              className="text-[#241b15] text-3xl mb-4"
              style={{ fontFamily: '"Cinzel", Georgia, serif' }}
            >
              Details &amp; Placeholders
            </h2>
            <p className="text-[16px] text-[#6c5f55] leading-relaxed">
              No company history, certifications, clients, or trade figures have
              been invented. Replace any bracketed placeholder in the editable
              configuration file.
            </p>
          </div>

          <div className="lg:col-span-8">
            <dl className="divide-y divide-[#d6c5b8] border-t border-b border-[#d6c5b8]">
              <div className="py-4 grid grid-cols-1 sm:grid-cols-3 gap-2">
                <dt className="text-[12px] font-semibold tracking-[0.14em] uppercase text-[#5e4736]">
                  Legal Name
                </dt>
                <dd className="sm:col-span-2 text-[16px] text-[#241b15]">
                  {SITE_CONFIG.companyName}
                </dd>
              </div>
              <div className="py-4 grid grid-cols-1 sm:grid-cols-3 gap-2">
                <dt className="text-[12px] font-semibold tracking-[0.14em] uppercase text-[#5e4736]">
                  Business Model
                </dt>
                <dd className="sm:col-span-2 text-[16px] text-[#241b15]">
                  Home textile sourcing &amp; export company (does not own factories)
                </dd>
              </div>
              <div className="py-4 grid grid-cols-1 sm:grid-cols-3 gap-2">
                <dt className="text-[12px] font-semibold tracking-[0.14em] uppercase text-[#5e4736]">
                  Base Country
                </dt>
                <dd className="sm:col-span-2 text-[16px] text-[#241b15]">India</dd>
              </div>
              <div className="py-4 grid grid-cols-1 sm:grid-cols-3 gap-2">
                <dt className="text-[12px] font-semibold tracking-[0.14em] uppercase text-[#5e4736]">
                  LLP ID
                </dt>
                <dd className="sm:col-span-2 text-[16px] text-[#6c5f55]">
                  {SITE_CONFIG.contact.llpNumber}
                </dd>
              </div>
              <div className="py-4 grid grid-cols-1 sm:grid-cols-3 gap-2">
                <dt className="text-[12px] font-semibold tracking-[0.14em] uppercase text-[#5e4736]">
                  Background
                </dt>
                <dd className="sm:col-span-2 text-[16px] text-[#6c5f55]">
                  {SITE_CONFIG.aboutPlaceholders.foundingNote}
                </dd>
              </div>
              <div className="py-4 grid grid-cols-1 sm:grid-cols-3 gap-2">
                <dt className="text-[12px] font-semibold tracking-[0.14em] uppercase text-[#5e4736]">
                  Sourcing Regions
                </dt>
                <dd className="sm:col-span-2 text-[16px] text-[#6c5f55]">
                  {SITE_CONFIG.aboutPlaceholders.regionsNote}
                </dd>
              </div>
              <div className="py-4 grid grid-cols-1 sm:grid-cols-3 gap-2">
                <dt className="text-[12px] font-semibold tracking-[0.14em] uppercase text-[#5e4736]">
                  Certifications
                </dt>
                <dd className="sm:col-span-2 text-[16px] text-[#6c5f55]">
                  {SITE_CONFIG.aboutPlaceholders.certificationsNote}
                </dd>
              </div>
              <div className="py-4 grid grid-cols-1 sm:grid-cols-3 gap-2">
                <dt className="text-[12px] font-semibold tracking-[0.14em] uppercase text-[#5e4736]">
                  Export Terms
                </dt>
                <dd className="sm:col-span-2 text-[16px] text-[#6c5f55]">
                  {SITE_CONFIG.aboutPlaceholders.exportTermsNote}
                </dd>
              </div>
            </dl>
          </div>
        </section>

        {/* Quiet Sign-Off with Single-File Download */}
        <footer className="border-t border-[#d6c5b8] pt-8 flex flex-col sm:flex-row sm:items-center justify-between gap-4 text-[13px] text-[#6c5f55]">
          <button
            type="button"
            onClick={onOpenEnquiry}
            className="text-left hover:text-[#241b15] underline underline-offset-4 cursor-pointer"
          >
            Send a trade enquiry to {SITE_CONFIG.companyName}
          </button>
          <a
            href="/mda-exporters-llp.html"
            download="mda-exporters-llp.html"
            className="inline-flex items-center gap-2 text-[#5e4736] hover:text-[#241b15] underline underline-offset-4"
          >
            <Download className="w-4 h-4" aria-hidden="true" />
            <span>Download single-file HTML</span>
          </a>
        </footer>
      </div>
    </main>
  );
}
