interface FooterProps {
  onNavigateCollection: (category: string) => void;
  onNavigateContact: () => void;
}

export function Footer({
  onNavigateCollection,
  onNavigateContact,
}: FooterProps) {
  return (
    <footer
      id="footer"
      className="bg-[#1C1917] text-[#D6D3CD] border-t border-[#292524]"
    >
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-12 sm:py-14">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-6 pb-8 border-b border-[#292524]">
          <div>
            <span className="font-display text-2xl font-medium tracking-tight text-[#FAF8F5]">
              Lexaro
            </span>
            <p className="mt-1.5 text-sm text-[#A8A29E]">
              Quietly tailored everyday clothing crafted from natural textiles.
            </p>
          </div>

          <nav
            aria-label="Footer navigation"
            className="flex flex-wrap items-center gap-x-7 gap-y-2 text-sm"
          >
            <button
              type="button"
              onClick={() => onNavigateCollection('All')}
              className="text-[#D6D3CD] hover:text-white transition-colors cursor-pointer whitespace-nowrap"
            >
              Collection
            </button>
            <button
              type="button"
              onClick={() => onNavigateCollection('Tops')}
              className="text-[#D6D3CD] hover:text-white transition-colors cursor-pointer whitespace-nowrap"
            >
              Tops
            </button>
            <button
              type="button"
              onClick={() => onNavigateCollection('Outerwear')}
              className="text-[#D6D3CD] hover:text-white transition-colors cursor-pointer whitespace-nowrap"
            >
              Outerwear
            </button>
            <button
              type="button"
              onClick={() => onNavigateCollection('Shirts')}
              className="text-[#D6D3CD] hover:text-white transition-colors cursor-pointer whitespace-nowrap"
            >
              Shirts
            </button>
            <button
              type="button"
              onClick={() => onNavigateCollection('Denim')}
              className="text-[#D6D3CD] hover:text-white transition-colors cursor-pointer whitespace-nowrap"
            >
              Denim
            </button>
            <button
              type="button"
              onClick={onNavigateContact}
              className="text-[#D6D3CD] hover:text-white transition-colors cursor-pointer whitespace-nowrap"
            >
              Contact Us
            </button>
          </nav>
        </div>

        <div className="pt-6 flex flex-col sm:flex-row sm:items-center justify-between gap-3 text-xs text-[#78716C]">
          <p>© 2026 Lexaro Apparel. All rights reserved.</p>
          <p>Complimentary shipping on orders over $75 · 30-day exchanges</p>
        </div>
      </div>
    </footer>
  );
}
