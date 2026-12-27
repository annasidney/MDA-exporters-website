import { FormEvent, useEffect, useState } from 'react';
import { AlertCircle, CheckCircle2, Copy, Download } from 'lucide-react';
import { COLLECTION_CHAPTERS, SITE_CONFIG } from '../data/siteConfig';

export interface EnquiryContext {
  requestType: 'quote' | 'enquiry';
  collectionName?: string;
  pieceName?: string;
}

interface ContactPageProps {
  initialContext: EnquiryContext;
}

interface FormValues {
  requestType: 'quote' | 'enquiry';
  fullName: string;
  companyName: string;
  email: string;
  phone: string;
  country: string;
  collectionName: string;
  pieceName: string;
  quantityNote: string;
  message: string;
}

export function ContactPage({ initialContext }: ContactPageProps) {
  const [values, setValues] = useState<FormValues>({
    requestType: initialContext.requestType || 'quote',
    fullName: '',
    companyName: '',
    email: '',
    phone: '',
    country: '',
    collectionName: initialContext.collectionName || '',
    pieceName: initialContext.pieceName || '',
    quantityNote: '',
    message: '',
  });
  const [errors, setErrors] = useState<Partial<Record<keyof FormValues, string>>>({});
  const [submitted, setSubmitted] = useState<FormValues | null>(null);
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    setValues((prev) => ({
      ...prev,
      requestType: initialContext.requestType || 'quote',
      collectionName: initialContext.collectionName ?? prev.collectionName,
      pieceName: initialContext.pieceName ?? prev.pieceName,
    }));
    setSubmitted(null);
  }, [initialContext]);

  const update = <K extends keyof FormValues>(key: K, val: FormValues[K]) => {
    setValues((prev) => ({ ...prev, [key]: val }));
    if (errors[key]) setErrors((prev) => ({ ...prev, [key]: undefined }));
  };

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    const next: Partial<Record<keyof FormValues, string>> = {};
    if (!values.fullName.trim()) next.fullName = 'Please enter your name.';
    if (!values.email.trim() || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(values.email.trim())) {
      next.email = 'Please enter a valid email address.';
    }
    if (!values.country.trim()) next.country = 'Please enter your country.';
    if (!values.message.trim()) next.message = 'Please include a short message.';
    setErrors(next);
    if (Object.keys(next).length > 0) return;

    setSubmitted({ ...values });
    setCopied(false);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const mailLink = submitted && SITE_CONFIG.contact.email
    ? `mailto:${SITE_CONFIG.contact.email}?subject=${encodeURIComponent('Business enquiry: ' + (submitted.pieceName || submitted.collectionName || 'General'))}&body=${encodeURIComponent(Object.entries(submitted).filter(([, v]) => v).map(([k, v]) => `${k}: ${v}`).join('\n'))}`
    : '';

  const handleCopy = async () => {
    if (!submitted) return;
    const summary = [
      `${SITE_CONFIG.companyName} — ${
        submitted.requestType === 'quote' ? 'Request a Quote' : 'Send an Enquiry'
      }`,
      `Name: ${submitted.fullName}`,
      submitted.companyName ? `Company: ${submitted.companyName}` : null,
      `Email: ${submitted.email}`,
      submitted.phone ? `Phone / WhatsApp: ${submitted.phone}` : null,
      `Country: ${submitted.country}`,
      submitted.collectionName ? `Collection: ${submitted.collectionName}` : null,
      submitted.pieceName ? `Piece: ${submitted.pieceName}` : null,
      submitted.quantityNote ? `Estimated Quantity: ${submitted.quantityNote}` : null,
      '',
      submitted.message,
    ]
      .filter((line) => line !== null)
      .join('\n');

    try {
      await navigator.clipboard.writeText(summary);
      setCopied(true);
    } catch {
      setCopied(false);
    }
  };

  return (
    <main className="min-h-screen bg-[#ebe9e1] pt-[96px] pb-24 animate-curtain-up">
      <div className="border-t border-[#241b15]/25 max-w-[1200px] mx-auto px-5 sm:px-10 pt-12">
        <div className="max-w-2xl mb-12">
          <p className="text-[11px] tracking-[0.22em] uppercase text-[#6c5f55] mb-3">
            Contact &amp; Trade Desk
          </p>
          <h1
            className="text-[#e43d12] leading-[1.12] tracking-[0.03em] mb-4"
            style={{
              fontFamily: '"Cinzel", Georgia, serif',
              fontSize: 'clamp(2rem, 3.8vw, 3.2rem)',
            }}
          >
            Request a Quote or Send an Enquiry
          </h1>
          <p className="text-[17px] text-[#4e4138] leading-relaxed">
            No shopping cart, online prices, or accounts. Share your sourcing
            brief below to prepare a clear trade enquiry.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
          {/* Left: Form */}
          <section className="lg:col-span-7 bg-[#ebe9e1] border border-[#d6536d] p-6 sm:p-10">
            {submitted ? (
              <div>
                <div className="flex items-start gap-3 mb-6">
                  <CheckCircle2 className="w-6 h-6 text-[#e43d12] shrink-0 mt-1" aria-hidden="true" />
                  <div>
                    <h2
                      className="text-2xl text-[#241b15] mb-2"
                      style={{ fontFamily: '"Cinzel", Georgia, serif' }}
                    >
                      Not Sent Yet
                    </h2>
                    <p className="text-[16px] text-[#4e4138] leading-relaxed">
                      {mailLink ? 'Open your email app and press send to complete your enquiry.' : 'Online sending is not set up yet. Please copy your summary and keep it until our email address is published.'}
                    </p>
                    {mailLink && <a href={mailLink} className="inline-block mt-4 px-7 py-3 rounded-full bg-[#e43d12] text-[#ebe9e1] font-semibold">Open email to send</a>}
                    <p>
                    </p>
                  </div>
                </div>

                <dl className="bg-[#ebe9e1] border border-[#d6536d] p-6 space-y-3 text-[15px] mb-7">
                  <div className="flex gap-3">
                    <dt className="w-32 shrink-0 font-semibold text-[#e43d12] uppercase text-[12px] tracking-[0.12em]">
                      Type
                    </dt>
                    <dd className="text-[#241b15]">
                      {submitted.requestType === 'quote'
                        ? 'Request a Quote'
                        : 'Send an Enquiry'}
                    </dd>
                  </div>
                  <div className="flex gap-3">
                    <dt className="w-32 shrink-0 font-semibold text-[#e43d12] uppercase text-[12px] tracking-[0.12em]">
                      Name
                    </dt>
                    <dd className="text-[#241b15]">{submitted.fullName}</dd>
                  </div>
                  <div className="flex gap-3">
                    <dt className="w-32 shrink-0 font-semibold text-[#e43d12] uppercase text-[12px] tracking-[0.12em]">
                      Email
                    </dt>
                    <dd className="text-[#241b15]">{submitted.email}</dd>
                  </div>
                  <div className="flex gap-3">
                    <dt className="w-32 shrink-0 font-semibold text-[#e43d12] uppercase text-[12px] tracking-[0.12em]">
                      Country
                    </dt>
                    <dd className="text-[#241b15]">{submitted.country}</dd>
                  </div>
                  {submitted.collectionName && (
                    <div className="flex gap-3">
                      <dt className="w-32 shrink-0 font-semibold text-[#e43d12] uppercase text-[12px] tracking-[0.12em]">
                        Collection
                      </dt>
                      <dd className="text-[#241b15]">{submitted.collectionName}</dd>
                    </div>
                  )}
                  {submitted.pieceName && (
                    <div className="flex gap-3">
                      <dt className="w-32 shrink-0 font-semibold text-[#e43d12] uppercase text-[12px] tracking-[0.12em]">
                        Piece
                      </dt>
                      <dd className="text-[#241b15]">{submitted.pieceName}</dd>
                    </div>
                  )}
                  <div className="pt-3 border-t border-[#d6536d]">
                    <dt className="font-semibold text-[#e43d12] uppercase text-[12px] tracking-[0.12em] mb-1">
                      Message
                    </dt>
                    <dd className="text-[#241b15] whitespace-pre-wrap">
                      {submitted.message}
                    </dd>
                  </div>
                </dl>

                <div className="flex flex-wrap gap-3">
                  <button
                    type="button"
                    onClick={handleCopy}
                    className="h-[46px] px-7 rounded-full bg-[#e43d12] hover:bg-[#d6536d] text-[#ebe9e1] text-[12px] font-medium tracking-[0.16em] uppercase inline-flex items-center gap-2 cursor-pointer"
                  >
                    <Copy className="w-4 h-4" aria-hidden="true" />
                    <span>{copied ? 'Summary Copied' : 'Copy Summary'}</span>
                  </button>
                  <button
                    type="button"
                    onClick={() => setSubmitted(null)}
                    className="h-[46px] px-7 rounded-full border border-[#241b15] text-[#241b15] text-[12px] font-medium tracking-[0.16em] uppercase cursor-pointer"
                  >
                    Edit / New Message
                  </button>
                </div>
              </div>
            ) : (
              <form onSubmit={handleSubmit} noValidate className="space-y-5">
                <div className="flex flex-wrap gap-3 mb-2">
                  <button
                    type="button"
                    onClick={() => update('requestType', 'quote')}
                    aria-pressed={values.requestType === 'quote'}
                    className={`h-[44px] px-6 rounded-full text-[12px] font-medium tracking-[0.16em] uppercase border transition-colors cursor-pointer ${
                      values.requestType === 'quote'
                        ? 'bg-[#e43d12] text-[#ebe9e1] border-[#e43d12]'
                        : 'bg-transparent text-[#241b15] border-[#d6536d] hover:border-[#241b15]'
                    }`}
                  >
                    Request a Quote
                  </button>
                  <button
                    type="button"
                    onClick={() => update('requestType', 'enquiry')}
                    aria-pressed={values.requestType === 'enquiry'}
                    className={`h-[44px] px-6 rounded-full text-[12px] font-medium tracking-[0.16em] uppercase border transition-colors cursor-pointer ${
                      values.requestType === 'enquiry'
                        ? 'bg-[#e43d12] text-[#ebe9e1] border-[#e43d12]'
                        : 'bg-transparent text-[#241b15] border-[#d6536d] hover:border-[#241b15]'
                    }`}
                  >
                    Send an Enquiry
                  </button>
                </div>

                <div>
                  <label htmlFor="c-name" className="block text-[12px] font-semibold tracking-[0.14em] uppercase text-[#241b15] mb-1.5">
                    Full Name *
                  </label>
                  <input
                    id="c-name"
                    type="text"
                    required
                    value={values.fullName}
                    onChange={(e) => update('fullName', e.target.value)}
                    placeholder="Your name"
                    className="w-full h-[48px] px-4 bg-[#ebe9e1] border border-[#d6536d] text-[#241b15] text-[16px]"
                  />
                  {errors.fullName && (
                    <p className="mt-1.5 flex items-center gap-1.5 text-[13px] text-[#8f2d1b]">
                      <AlertCircle className="w-4 h-4 shrink-0" aria-hidden="true" />
                      <span>{errors.fullName}</span>
                    </p>
                  )}
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                  <div>
                    <label htmlFor="c-company" className="block text-[12px] font-semibold tracking-[0.14em] uppercase text-[#241b15] mb-1.5">
                      Company (optional)
                    </label>
                    <input
                      id="c-company"
                      type="text"
                      value={values.companyName}
                      onChange={(e) => update('companyName', e.target.value)}
                      placeholder="Business name"
                      className="w-full h-[48px] px-4 bg-[#ebe9e1] border border-[#d6536d] text-[#241b15] text-[16px]"
                    />
                  </div>
                  <div>
                    <label htmlFor="c-country" className="block text-[12px] font-semibold tracking-[0.14em] uppercase text-[#241b15] mb-1.5">
                      Country *
                    </label>
                    <input
                      id="c-country"
                      type="text"
                      required
                      value={values.country}
                      onChange={(e) => update('country', e.target.value)}
                      placeholder="e.g. United Kingdom"
                      className="w-full h-[48px] px-4 bg-[#ebe9e1] border border-[#d6536d] text-[#241b15] text-[16px]"
                    />
                    {errors.country && (
                      <p className="mt-1.5 flex items-center gap-1.5 text-[13px] text-[#8f2d1b]">
                        <AlertCircle className="w-4 h-4 shrink-0" aria-hidden="true" />
                        <span>{errors.country}</span>
                      </p>
                    )}
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                  <div>
                    <label htmlFor="c-email" className="block text-[12px] font-semibold tracking-[0.14em] uppercase text-[#241b15] mb-1.5">
                      Email Address *
                    </label>
                    <input
                      id="c-email"
                      type="email"
                      required
                      value={values.email}
                      onChange={(e) => update('email', e.target.value)}
                      placeholder="name@company.com"
                      className="w-full h-[48px] px-4 bg-[#ebe9e1] border border-[#d6536d] text-[#241b15] text-[16px]"
                    />
                    {errors.email && (
                      <p className="mt-1.5 flex items-center gap-1.5 text-[13px] text-[#8f2d1b]">
                        <AlertCircle className="w-4 h-4 shrink-0" aria-hidden="true" />
                        <span>{errors.email}</span>
                      </p>
                    )}
                  </div>
                  <div>
                    <label htmlFor="c-phone" className="block text-[12px] font-semibold tracking-[0.14em] uppercase text-[#241b15] mb-1.5">
                      Phone / WhatsApp
                    </label>
                    <input
                      id="c-phone"
                      type="tel"
                      value={values.phone}
                      onChange={(e) => update('phone', e.target.value)}
                      placeholder="+ Country code"
                      className="w-full h-[48px] px-4 bg-[#ebe9e1] border border-[#d6536d] text-[#241b15] text-[16px]"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                  <div>
                    <label htmlFor="c-col" className="block text-[12px] font-semibold tracking-[0.14em] uppercase text-[#241b15] mb-1.5">
                      Collection
                    </label>
                    <select
                      id="c-col"
                      value={values.collectionName}
                      onChange={(e) => update('collectionName', e.target.value)}
                      className="w-full h-[48px] px-4 bg-[#ebe9e1] border border-[#d6536d] text-[#241b15] text-[16px]"
                    >
                      <option value="">General enquiry</option>
                      {COLLECTION_CHAPTERS.map((ch) => (
                        <option key={ch.id} value={ch.name}>
                          {ch.name}
                        </option>
                      ))}
                    </select>
                  </div>
                  <div>
                    <label htmlFor="c-piece" className="block text-[12px] font-semibold tracking-[0.14em] uppercase text-[#241b15] mb-1.5">
                      Piece / Style (optional)
                    </label>
                    <input
                      id="c-piece"
                      type="text"
                      value={values.pieceName}
                      onChange={(e) => update('pieceName', e.target.value)}
                      placeholder="e.g. Waffle Kitchen Towels"
                      className="w-full h-[48px] px-4 bg-[#ebe9e1] border border-[#d6536d] text-[#241b15] text-[16px]"
                    />
                  </div>
                </div>

                <div>
                  <label htmlFor="c-qty" className="block text-[12px] font-semibold tracking-[0.14em] uppercase text-[#241b15] mb-1.5">
                    Estimated Quantity (optional)
                  </label>
                  <input
                    id="c-qty"
                    type="text"
                    value={values.quantityNote}
                    onChange={(e) => update('quantityNote', e.target.value)}
                    placeholder="To be confirmed upon enquiry"
                    className="w-full h-[48px] px-4 bg-[#ebe9e1] border border-[#d6536d] text-[#241b15] text-[16px]"
                  />
                </div>

                <div>
                  <label htmlFor="c-msg" className="block text-[12px] font-semibold tracking-[0.14em] uppercase text-[#241b15] mb-1.5">
                    Message *
                  </label>
                  <textarea
                    id="c-msg"
                    rows={4}
                    required
                    value={values.message}
                    onChange={(e) => update('message', e.target.value)}
                    placeholder="Share dimensions, colours, fabric notes, or questions."
                    className="w-full p-4 bg-[#ebe9e1] border border-[#d6536d] text-[#241b15] text-[16px] resize-y"
                  />
                  {errors.message && (
                    <p className="mt-1.5 flex items-center gap-1.5 text-[13px] text-[#8f2d1b]">
                      <AlertCircle className="w-4 h-4 shrink-0" aria-hidden="true" />
                      <span>{errors.message}</span>
                    </p>
                  )}
                </div>

                <button
                  type="submit"
                  className="h-[50px] px-9 rounded-full bg-[#e43d12] hover:bg-[#d6536d] text-[#ebe9e1] text-[12px] font-medium tracking-[0.18em] uppercase transition-colors cursor-pointer"
                >
                  {values.requestType === 'quote'
                    ? 'Submit Quote Request'
                    : 'Send Enquiry'}
                </button>
              </form>
            )}
          </section>

          {/* Right: Placeholder Directory */}
          <aside className="lg:col-span-5">
            <p className="text-[11px] tracking-[0.22em] uppercase text-[#6c5f55] mb-2">
              Direct Details
            </p>
            <h2
              className="text-2xl text-[#241b15] mb-6"
              style={{ fontFamily: '"Cinzel", Georgia, serif' }}
            >
              {SITE_CONFIG.companyName}
            </h2>

            <dl className="divide-y divide-[#d6536d] border-t border-b border-[#d6536d] text-[15px]">
              <div className="py-4">
                <dt className="text-[11px] font-semibold tracking-[0.16em] uppercase text-[#e43d12] mb-1">
                  Email
                </dt>
                <dd className="text-[#6c5f55] break-words">
                  {SITE_CONFIG.contact.email}
                </dd>
              </div>
              <div className="py-4">
                <dt className="text-[11px] font-semibold tracking-[0.16em] uppercase text-[#e43d12] mb-1">
                  Phone
                </dt>
                <dd className="text-[#6c5f55]">{SITE_CONFIG.contact.phone}</dd>
              </div>
              <div className="py-4">
                <dt className="text-[11px] font-semibold tracking-[0.16em] uppercase text-[#e43d12] mb-1">
                  WhatsApp
                </dt>
                <dd className="text-[#6c5f55]">{SITE_CONFIG.contact.whatsapp}</dd>
              </div>
              <div className="py-4">
                <dt className="text-[11px] font-semibold tracking-[0.16em] uppercase text-[#e43d12] mb-1">
                  Registered Address
                </dt>
                <dd className="text-[#6c5f55] leading-relaxed">
                  {[SITE_CONFIG.contact.addressLine1, SITE_CONFIG.contact.addressLine2].filter(Boolean).join(', ')}
                </dd>
              </div>
              <div className="py-4">
                <dt className="text-[11px] font-semibold tracking-[0.16em] uppercase text-[#e43d12] mb-1">
                  Business Hours
                </dt>
                <dd className="text-[#6c5f55]">{SITE_CONFIG.contact.officeHours}</dd>
              </div>
              <div className="py-4">
                <dt className="text-[11px] font-semibold tracking-[0.16em] uppercase text-[#e43d12] mb-1">
                  Port of Export
                </dt>
                <dd className="text-[#6c5f55]">{SITE_CONFIG.contact.portOfExport}</dd>
              </div>
            </dl>
          </aside>
        </div>
      </div>
    </main>
  );
}
