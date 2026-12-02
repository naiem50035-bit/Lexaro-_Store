import { useEffect } from 'react';

interface MenuDrawerProps {
  isOpen: boolean;
  onClose: () => void;
  currentPage: 'home' | 'collection' | 'contact';
  onNavigateHome: () => void;
  onNavigateCollection: (category?: string) => void;
  onNavigateContact: () => void;
}

export function MenuDrawer({
  isOpen,
  onClose,
  currentPage,
  onNavigateHome,
  onNavigateCollection,
  onNavigateContact,
}: MenuDrawerProps) {
  useEffect(() => {
    if (!isOpen) return;
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  return (
    <nav
      aria-label="Main menu"
      className="absolute left-0 top-[calc(100%+10px)] z-50 w-52 bg-white border border-[#E5E0D8] rounded-lg p-2 shadow-[0_14px_32px_-12px_rgba(28,25,23,0.18)]"
    >
      <button
        type="button"
        onClick={() => {
          onClose();
          onNavigateHome();
        }}
        className={`w-full text-left px-3.5 py-2.5 rounded-md text-sm transition-colors cursor-pointer ${
          currentPage === 'home'
            ? 'bg-[#FAF8F5] text-[#6E2535] font-semibold'
            : 'font-medium text-[#44403C] hover:text-[#1C1917] hover:bg-[#FAF8F5]'
        }`}
      >
        Home
      </button>
      <button
        type="button"
        onClick={() => {
          onClose();
          onNavigateCollection('All');
        }}
        className={`w-full text-left px-3.5 py-2.5 rounded-md text-sm transition-colors cursor-pointer ${
          currentPage === 'collection'
            ? 'bg-[#FAF8F5] text-[#6E2535] font-semibold'
            : 'font-medium text-[#44403C] hover:text-[#1C1917] hover:bg-[#FAF8F5]'
        }`}
      >
        Collection
      </button>
      <button
        type="button"
        onClick={() => {
          onClose();
          onNavigateContact();
        }}
        className={`w-full text-left px-3.5 py-2.5 rounded-md text-sm transition-colors cursor-pointer ${
          currentPage === 'contact'
            ? 'bg-[#FAF8F5] text-[#6E2535] font-semibold'
            : 'font-medium text-[#44403C] hover:text-[#1C1917] hover:bg-[#FAF8F5]'
        }`}
      >
        Contact Us
      </button>
    </nav>
  );
}
