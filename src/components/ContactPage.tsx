import { ArrowLeft, ArrowUpRight, Check, Copy } from 'lucide-react';
import { useState } from 'react';

interface ContactPageProps {
  onNavigateHome: () => void;
}

const WHATSAPP_DISPLAY = '+880 1712-345678';
const WHATSAPP_LINK = 'https://wa.me/8801712345678';
const FACEBOOK_HANDLE = 'Lexaro Apparel';
const FACEBOOK_LINK = 'https://facebook.com/lexaro.apparel';
const INSTAGRAM_HANDLE = '@lexaro.wear';
const INSTAGRAM_LINK = 'https://instagram.com/lexaro.wear';

export function ContactPage({ onNavigateHome }: ContactPageProps) {
  const [copied, setCopied] = useState(false);

  const handleCopyNumber = async () => {
    try {
      await navigator.clipboard.writeText(WHATSAPP_DISPLAY);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 1600);
    } catch {
      setCopied(true);
      window.setTimeout(() => setCopied(false), 1600);
    }
  };

  return (
    <div>
      {/* Editorial Contact Header */}
      <section className="bg-[#F3EFE8] border-b border-[#E5E0D8]">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-10 sm:py-14">
          <div className="flex items-center gap-2 text-xs text-[#78716C] mb-4">
            <button
              type="button"
              onClick={onNavigateHome}
              className="inline-flex items-center gap-1.5 font-medium text-[#57534E] hover:text-[#1C1917] transition-colors cursor-pointer"
            >
              <ArrowLeft className="w-3.5 h-3.5" />
              <span>Home</span>
            </button>
            <span aria-hidden="true">/</span>
            <span className="text-[#1C1917] font-medium">Contact Us</span>
          </div>

          <div className="max-w-2xl">
            <h1 className="font-display text-3xl sm:text-4xl font-medium tracking-tight text-[#1C1917] text-balance">
              Get in touch with Lexaro.
            </h1>
            <p className="mt-3 text-[15px] text-[#57534E] leading-relaxed">
              Have a question about garment sizing, fabric care, or an order in progress? We keep things personal—message us directly on WhatsApp or connect with us on Facebook and Instagram.
            </p>
          </div>
        </div>
      </section>

      {/* Direct Channels + Supporting Copy */}
      <section className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-12 sm:py-16">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {/* WhatsApp Card */}
          <div className="flex flex-col justify-between bg-white border border-[#E5E0D8] rounded-lg p-6 transition-shadow hover:shadow-[0_12px_28px_-14px_rgba(28,25,23,0.12)]">
            <div>
              <div className="w-10 h-10 rounded-md bg-[#FAF8F5] border border-[#E5E0D8] text-[#1C1917] flex items-center justify-center">
                <svg
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.6"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  className="w-5 h-5"
                  aria-hidden="true"
                >
                  <path d="M21 11.5a8.38 8.38 0 0 1-.9 3.8 8.5 8.5 0 0 1-7.6 4.7 8.38 8.38 0 0 1-3.8-.9L3 21l1.9-5.7a8.38 8.38 0 0 1-.9-3.8 8.5 8.5 0 0 1 4.7-7.6 8.38 8.38 0 0 1 3.8-.9h.5a8.48 8.48 0 0 1 8 8v.5z" />
                </svg>
              </div>

              <p className="mt-5 text-[11px] font-medium uppercase tracking-[0.16em] text-[#78716C]">
                WhatsApp
              </p>
              <h2 className="mt-1 font-display text-xl font-medium text-[#1C1917] tabular-nums">
                {WHATSAPP_DISPLAY}
              </h2>
              <p className="mt-2 text-sm text-[#57534E] leading-relaxed">
                Fastest way to check stock, confirm measurements, or follow up on delivery.
              </p>
            </div>

            <div className="mt-6 pt-4 border-t border-[#EFECE6] flex items-center justify-between gap-2">
              <a
                href={WHATSAPP_LINK}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 text-xs font-semibold uppercase tracking-[0.08em] text-[#6E2535] hover:text-[#581C29] transition-colors whitespace-nowrap"
              >
                <span>Message Us</span>
                <ArrowUpRight className="w-3.5 h-3.5" />
              </a>

              <button
                type="button"
                onClick={handleCopyNumber}
                className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-md bg-[#FAF8F5] border border-[#E5E0D8] hover:border-[#1C1917] text-xs font-medium text-[#44403C] hover:text-[#1C1917] transition-colors cursor-pointer whitespace-nowrap"
              >
                {copied ? (
                  <>
                    <Check className="w-3.5 h-3.5 text-[#6E2535]" />
                    <span>Copied</span>
                  </>
                ) : (
                  <>
                    <Copy className="w-3.5 h-3.5" />
                    <span>Copy</span>
                  </>
                )}
              </button>
            </div>
          </div>

          {/* Facebook Card */}
          <div className="flex flex-col justify-between bg-white border border-[#E5E0D8] rounded-lg p-6 transition-shadow hover:shadow-[0_12px_28px_-14px_rgba(28,25,23,0.12)]">
            <div>
              <div className="w-10 h-10 rounded-md bg-[#FAF8F5] border border-[#E5E0D8] text-[#1C1917] flex items-center justify-center">
                <svg
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.6"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  className="w-5 h-5"
                  aria-hidden="true"
                >
                  <path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z" />
                </svg>
              </div>

              <p className="mt-5 text-[11px] font-medium uppercase tracking-[0.16em] text-[#78716C]">
                Facebook
              </p>
              <h2 className="mt-1 font-display text-xl font-medium text-[#1C1917]">
                {FACEBOOK_HANDLE}
              </h2>
              <p className="mt-2 text-sm text-[#57534E] leading-relaxed">
                Stay updated on new seasonal drops, restock notices, and community updates.
              </p>
            </div>

            <div className="mt-6 pt-4 border-t border-[#EFECE6]">
              <a
                href={FACEBOOK_LINK}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 text-xs font-semibold uppercase tracking-[0.08em] text-[#6E2535] hover:text-[#581C29] transition-colors whitespace-nowrap"
              >
                <span>Visit Page</span>
                <ArrowUpRight className="w-3.5 h-3.5" />
              </a>
            </div>
          </div>

          {/* Instagram Card */}
          <div className="flex flex-col justify-between bg-white border border-[#E5E0D8] rounded-lg p-6 transition-shadow hover:shadow-[0_12px_28px_-14px_rgba(28,25,23,0.12)]">
            <div>
              <div className="w-10 h-10 rounded-md bg-[#FAF8F5] border border-[#E5E0D8] text-[#1C1917] flex items-center justify-center">
                <svg
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.6"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  className="w-5 h-5"
                  aria-hidden="true"
                >
                  <rect width="20" height="20" x="2" y="2" rx="5" ry="5" />
                  <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
                  <line x1="17.5" x2="17.51" y1="6.5" y2="6.5" />
                </svg>
              </div>

              <p className="mt-5 text-[11px] font-medium uppercase tracking-[0.16em] text-[#78716C]">
                Instagram
              </p>
              <h2 className="mt-1 font-display text-xl font-medium text-[#1C1917]">
                {INSTAGRAM_HANDLE}
              </h2>
              <p className="mt-2 text-sm text-[#57534E] leading-relaxed">
                Explore outfit pairings, fabric close-ups, and behind-the-scenes lookbooks.
              </p>
            </div>

            <div className="mt-6 pt-4 border-t border-[#EFECE6]">
              <a
                href={INSTAGRAM_LINK}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 text-xs font-semibold uppercase tracking-[0.08em] text-[#6E2535] hover:text-[#581C29] transition-colors whitespace-nowrap"
              >
                <span>Follow @lexaro.wear</span>
                <ArrowUpRight className="w-3.5 h-3.5" />
              </a>
            </div>
          </div>
        </div>

        {/* Supporting Editorial Copy */}
        <div className="mt-12 pt-10 border-t border-[#E5E0D8] grid grid-cols-1 md:grid-cols-2 gap-8">
          <div>
            <h3 className="font-display text-lg font-medium text-[#1C1917]">
              Support Hours & Replies
            </h3>
            <p className="mt-2 text-sm text-[#57534E] leading-relaxed">
              Our team is available daily from 10:00 AM to 8:00 PM. Messages sent on WhatsApp or Instagram Direct are answered personally—never by automated bots—usually within a couple of hours.
            </p>
          </div>

          <div>
            <h3 className="font-display text-lg font-medium text-[#1C1917]">
              Sizing & Fit Assistance
            </h3>
            <p className="mt-2 text-sm text-[#57534E] leading-relaxed">
              Every Lexaro garment is cut for comfortable daily movement. If you are deciding between two sizes, share your height or preferred fit on WhatsApp and we will recommend the best match before your order ships.
            </p>
          </div>
        </div>
      </section>
    </div>
  );
}
