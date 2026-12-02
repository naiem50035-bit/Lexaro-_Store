import { Menu, Search, ShoppingBag, X } from 'lucide-react';
import { useEffect, useRef } from 'react';
import { MenuDrawer } from './MenuDrawer';

interface HeaderProps {
  searchQuery: string;
  onSearchChange: (value: string) => void;
  onSearchSubmit: () => void;
  cartCount: number;
  isMenuOpen: boolean;
  onToggleMenu: () => void;
  onCloseMenu: () => void;
  currentPage: 'home' | 'collection' | 'contact';
  onOpenCart: () => void;
  onNavigateHome: () => void;
  onNavigateCollection: (category?: string) => void;
  onNavigateContact: () => void;
}

export function Header({
  searchQuery,
  onSearchChange,
  onSearchSubmit,
  cartCount,
  isMenuOpen,
  onToggleMenu,
  onCloseMenu,
  currentPage,
  onOpenCart,
  onNavigateHome,
  onNavigateCollection,
  onNavigateContact,
}: HeaderProps) {
  const menuContainerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!isMenuOpen) return;
    const handleOutsideClick = (e: MouseEvent) => {
      if (
        menuContainerRef.current &&
        !menuContainerRef.current.contains(e.target as Node)
      ) {
        onCloseMenu();
      }
    };
    document.addEventListener('mousedown', handleOutsideClick);
    return () => document.removeEventListener('mousedown', handleOutsideClick);
  }, [isMenuOpen, onCloseMenu]);

  return (
    <header className="sticky top-0 z-40 h-[68px] bg-[#FAF8F5]/95 backdrop-blur-md border-b border-[#E5E0D8]">
      <div className="max-w-6xl mx-auto h-full px-4 sm:px-6 lg:px-8 flex items-center justify-between gap-3 sm:gap-8">
        {/* Zone 1: 3-Bar Menu + Compact Dropdown + Editorial Brand Wordmark */}
        <div
          ref={menuContainerRef}
          className="relative flex items-center gap-2 sm:gap-3.5 shrink-0"
        >
          <button
            type="button"
            onClick={onToggleMenu}
            aria-label={isMenuOpen ? 'Close navigation menu' : 'Open navigation menu'}
            aria-expanded={isMenuOpen}
            className={`inline-flex items-center justify-center w-11 h-11 -ml-2 rounded-md transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#6E2535] cursor-pointer ${
              isMenuOpen
                ? 'bg-[#EFECE6] text-[#1C1917]'
                : 'text-[#44403C] hover:text-[#1C1917] hover:bg-[#EFECE6]'
            }`}
          >
            {isMenuOpen ? (
              <X className="w-5 h-5" strokeWidth={1.6} />
            ) : (
              <Menu className="w-5 h-5" strokeWidth={1.6} />
            )}
          </button>

          <a
            href="#top"
            onClick={(e) => {
              e.preventDefault();
              onCloseMenu();
              onNavigateHome();
            }}
            className="font-display text-2xl font-semibold tracking-tight text-[#1C1917] whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#6E2535] rounded"
          >
            Lexaro
          </a>

          <MenuDrawer
            isOpen={isMenuOpen}
            onClose={onCloseMenu}
            currentPage={currentPage}
            onNavigateHome={onNavigateHome}
            onNavigateCollection={onNavigateCollection}
            onNavigateContact={onNavigateContact}
          />
        </div>

        {/* Zone 2: Refined Search Bar */}
        <form
          onSubmit={(e) => {
            e.preventDefault();
            onSearchSubmit();
          }}
          className="flex-1 max-w-md min-w-0"
        >
          <label htmlFor="store-search" className="sr-only">
            Search clothing
          </label>
          <div className="relative flex items-center">
            <Search
              className="w-4 h-4 text-[#78716C] absolute left-3.5 pointer-events-none"
              strokeWidth={1.6}
            />
            <input
              id="store-search"
              type="search"
              value={searchQuery}
              onChange={(e) => onSearchChange(e.target.value)}
              placeholder="Search tee, hoodie, shirt, knit, denim..."
              className="w-full h-10 pl-10 pr-8 text-sm text-[#1C1917] placeholder:text-[#A8A29E] bg-white/90 border border-[#E2DDD5] rounded-md transition-colors focus:bg-white focus:border-[#6E2535] focus:outline-none focus:ring-2 focus:ring-[#6E2535]/15"
            />
            {searchQuery.trim().length > 0 && (
              <button
                type="button"
                onClick={() => onSearchChange('')}
                aria-label="Clear search"
                className="absolute right-2 p-1 rounded text-[#78716C] hover:text-[#1C1917] transition-colors cursor-pointer"
              >
                <X className="w-3.5 h-3.5" />
              </button>
            )}
          </div>
        </form>

        {/* Zone 3: Simple Cart Icon */}
        <div className="flex items-center shrink-0">
          <button
            type="button"
            onClick={onOpenCart}
            aria-label={`Open shopping bag, ${cartCount} items`}
            className="relative inline-flex items-center justify-center w-11 h-11 -mr-2 rounded-md text-[#44403C] hover:text-[#1C1917] hover:bg-[#EFECE6] transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#6E2535] cursor-pointer"
          >
            <ShoppingBag className="w-5 h-5" strokeWidth={1.6} />
            {cartCount > 0 && (
              <span
                aria-hidden="true"
                className="absolute top-1.5 right-1.5 min-w-[18px] h-[18px] px-1 rounded-full bg-[#6E2535] text-white text-[11px] font-semibold leading-[18px] text-center tabular-nums"
              >
                {cartCount}
              </span>
            )}
          </button>
        </div>
      </div>
    </header>
  );
}
