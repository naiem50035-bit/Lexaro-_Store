/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { ArrowRight, Package, SearchX } from 'lucide-react';
import { useMemo, useState } from 'react';
import { CartDrawer, CartItem } from './components/CartDrawer';
import { CollectionPage } from './components/CollectionPage';
import { ContactPage } from './components/ContactPage';
import { Footer } from './components/Footer';
import { Header } from './components/Header';
import { ProductCard } from './components/ProductCard';
import { ProductQuickViewModal } from './components/ProductQuickViewModal';
import { ClothingSize, HERO_IMAGE_URL, Product, PRODUCTS } from './data/products';

type PageView = 'home' | 'collection' | 'contact';

export default function App() {
  const [currentPage, setCurrentPage] = useState<PageView>('home');
  const [searchQuery, setSearchQuery] = useState('');
  const [activeCategory, setActiveCategory] = useState('All');
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isCartOpen, setIsCartOpen] = useState(false);
  const [selectedModal, setSelectedModal] = useState<{
    product: Product;
    initialSize: ClothingSize;
  } | null>(null);
  const [heroImgError, setHeroImgError] = useState(false);
  const [cartItems, setCartItems] = useState<CartItem[]>([]);

  const featuredProducts = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    const base = PRODUCTS.filter((p) => p.featured);
    if (q.length === 0) return base;
    return PRODUCTS.filter(
      (product) =>
        product.name.toLowerCase().includes(q) ||
        product.category.toLowerCase().includes(q) ||
        product.shortNote.toLowerCase().includes(q),
    );
  }, [searchQuery]);

  const totalCartCount = cartItems.reduce((sum, item) => sum + item.quantity, 0);

  const navigateToHome = () => {
    setCurrentPage('home');
    setSearchQuery('');
    setActiveCategory('All');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const navigateToCollection = (category = 'All') => {
    setActiveCategory(category);
    setCurrentPage('collection');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const navigateToContact = () => {
    setCurrentPage('contact');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleAddToCart = (
    product: Product,
    size: ClothingSize,
    quantity = 1,
  ) => {
    const key = `${product.id}-${size}`;
    setCartItems((prev) => {
      const existing = prev.find((item) => item.key === key);
      if (existing) {
        return prev.map((item) =>
          item.key === key
            ? { ...item, quantity: item.quantity + quantity }
            : item,
        );
      }
      return [...prev, { key, product, size, quantity }];
    });
  };

  const handleUpdateQuantity = (itemKey: string, delta: number) => {
    setCartItems((prev) =>
      prev
        .map((item) =>
          item.key === itemKey
            ? { ...item, quantity: item.quantity + delta }
            : item,
        )
        .filter((item) => item.quantity > 0),
    );
  };

  const handleRemoveItem = (itemKey: string) => {
    setCartItems((prev) => prev.filter((item) => item.key !== itemKey));
  };

  const handleResetFilters = () => {
    setSearchQuery('');
    setActiveCategory('All');
  };

  return (
    <div id="top" className="min-h-screen flex flex-col bg-[#FAF8F5] text-[#1C1917]">
      <Header
        searchQuery={searchQuery}
        onSearchChange={setSearchQuery}
        onSearchSubmit={() => {
          if (currentPage !== 'collection') {
            navigateToCollection('All');
          }
        }}
        cartCount={totalCartCount}
        isMenuOpen={isMenuOpen}
        onToggleMenu={() => setIsMenuOpen((prev) => !prev)}
        onCloseMenu={() => setIsMenuOpen(false)}
        currentPage={currentPage}
        onOpenCart={() => setIsCartOpen(true)}
        onNavigateHome={navigateToHome}
        onNavigateCollection={navigateToCollection}
        onNavigateContact={navigateToContact}
      />

      <main className="flex-1">
        {currentPage === 'collection' ? (
          <CollectionPage
            activeCategory={activeCategory}
            onSelectCategory={setActiveCategory}
            searchQuery={searchQuery}
            onResetFilters={handleResetFilters}
            onNavigateHome={navigateToHome}
            onAddToCart={(item, size) => handleAddToCart(item, size, 1)}
            onSelectProduct={(item, initialSize) =>
              setSelectedModal({ product: item, initialSize })
            }
          />
        ) : currentPage === 'contact' ? (
          <ContactPage onNavigateHome={navigateToHome} />
        ) : (
          <>
            {/* Editorial Clothing Hero Section */}
            <section className="bg-[#F3EFE8] border-b border-[#E5E0D8]">
              <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-12 sm:py-16 lg:py-20">
                <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-stretch">
                  <div className="lg:col-span-5 flex flex-col justify-center">
                    <p className="text-[11px] font-medium uppercase tracking-[0.18em] text-[#78716C]">
                      Core Collection · 2026
                    </p>
                    <h1 className="mt-3 font-display text-3xl sm:text-4xl lg:text-[2.9rem] font-medium tracking-tight text-[#1C1917] leading-[1.1] text-balance">
                      Quietly tailored for everyday wear.
                    </h1>
                    <p className="mt-4 text-[15px] text-[#57534E] leading-relaxed max-w-md">
                      Breathable heavyweight cotton, washed European linen, and indigo denim designed for effortless daily dressing.
                    </p>

                    <div className="mt-8 flex items-center gap-4">
                      <button
                        type="button"
                        onClick={() => navigateToCollection('All')}
                        className="inline-flex items-center gap-2.5 px-7 py-3.5 rounded-md bg-[#6E2535] hover:bg-[#581C29] text-white text-xs font-semibold uppercase tracking-[0.12em] whitespace-nowrap shrink-0 transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#6E2535] cursor-pointer"
                      >
                        <span>Explore Collection</span>
                        <ArrowRight className="w-4 h-4" />
                      </button>
                    </div>
                  </div>

                  <div className="lg:col-span-7">
                    <div className="aspect-[16/9] lg:h-full lg:min-h-[360px] w-full rounded-lg overflow-hidden bg-[#E6E0D6] border border-[#DFD9CE] shadow-[0_14px_34px_-16px_rgba(28,25,23,0.18)]">
                      {!heroImgError ? (
                        <img
                          src={HERO_IMAGE_URL}
                          alt="Lexaro folded cotton tees, forest fleece hoodie, linen overshirt, and indigo denim"
                          referrerPolicy="no-referrer"
                          onError={() => setHeroImgError(true)}
                          className="w-full h-full object-cover"
                        />
                      ) : (
                        <div className="w-full h-full flex flex-col items-center justify-center bg-gradient-to-br from-[#F3EFE8] to-[#E6E0D6] text-[#78716C] p-8">
                          <Package className="w-10 h-10 mb-2 stroke-[1.5]" />
                          <span className="text-sm font-medium">
                            Lexaro Core Collection
                          </span>
                        </div>
                      )}
                    </div>
                  </div>
                </div>
              </div>
            </section>

            {/* 4 Featured Products Section */}
            <section
              id="products"
              className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-14 sm:py-18"
            >
              <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 pb-6 border-b border-[#E5E0D8]">
                <div>
                  <h2 className="font-display text-2xl sm:text-3xl font-medium tracking-tight text-[#1C1917]">
                    The Core Wardrobe
                  </h2>
                  <p className="mt-1.5 text-sm text-[#57534E]">
                    Four curated garments crafted in natural textiles for daily rotation.
                  </p>
                </div>

                <div className="flex items-center gap-4 text-sm">
                  {searchQuery.trim().length > 0 && (
                    <button
                      type="button"
                      onClick={() => setSearchQuery('')}
                      className="font-medium text-[#78716C] hover:text-[#1C1917] underline underline-offset-4 cursor-pointer whitespace-nowrap"
                    >
                      Clear search
                    </button>
                  )}
                  <button
                    type="button"
                    onClick={() => navigateToCollection('All')}
                    className="inline-flex items-center gap-1.5 font-medium text-[#6E2535] hover:text-[#581C29] transition-colors cursor-pointer whitespace-nowrap"
                  >
                    <span>View Full Collection</span>
                    <ArrowRight className="w-4 h-4" />
                  </button>
                </div>
              </div>

              {featuredProducts.length > 0 ? (
                <div className="mt-8 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
                  {featuredProducts.map((product) => (
                    <ProductCard
                      key={product.id}
                      product={product}
                      onAddToCart={(item, size) => handleAddToCart(item, size, 1)}
                      onSelectProduct={(item, initialSize) =>
                        setSelectedModal({ product: item, initialSize })
                      }
                    />
                  ))}
                </div>
              ) : (
                <div className="mt-10 py-14 px-6 border border-[#E5E0D8] rounded-lg bg-white text-center">
                  <div className="w-11 h-11 rounded-full bg-[#FAF8F5] border border-[#E5E0D8] text-[#78716C] flex items-center justify-center mx-auto mb-3">
                    <SearchX className="w-5 h-5" />
                  </div>
                  <h3 className="font-display text-lg font-medium text-[#1C1917]">
                    No matching pieces found
                  </h3>
                  <p className="mt-1 text-sm text-[#57534E]">
                    Try another keyword or explore the full 8-piece collection.
                  </p>
                  <button
                    type="button"
                    onClick={() => {
                      setSearchQuery('');
                      navigateToCollection('All');
                    }}
                    className="mt-5 px-5 py-2.5 rounded-md bg-[#1C1917] hover:bg-[#6E2535] text-white text-xs font-semibold uppercase tracking-[0.1em] transition-colors cursor-pointer"
                  >
                    View Full Collection
                  </button>
                </div>
              )}
            </section>
          </>
        )}
      </main>

      <Footer
        onNavigateCollection={navigateToCollection}
        onNavigateContact={navigateToContact}
      />

      <CartDrawer
        isOpen={isCartOpen}
        onClose={() => setIsCartOpen(false)}
        items={cartItems}
        onUpdateQuantity={handleUpdateQuantity}
        onRemoveItem={handleRemoveItem}
        onClearCart={() => setCartItems([])}
      />

      <ProductQuickViewModal
        product={selectedModal?.product ?? null}
        initialSize={selectedModal?.initialSize ?? 'M'}
        onClose={() => setSelectedModal(null)}
        onAddToCart={handleAddToCart}
      />
    </div>
  );
}
