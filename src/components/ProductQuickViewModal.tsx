import { Minus, Package, Plus, X } from 'lucide-react';
import { useEffect, useState } from 'react';
import { ClothingSize, Product } from '../data/products';

interface ProductQuickViewModalProps {
  product: Product | null;
  initialSize: ClothingSize;
  onClose: () => void;
  onAddToCart: (product: Product, size: ClothingSize, quantity: number) => void;
}

export function ProductQuickViewModal({
  product,
  initialSize,
  onClose,
  onAddToCart,
}: ProductQuickViewModalProps) {
  const [size, setSize] = useState<ClothingSize>(initialSize);
  const [quantity, setQuantity] = useState(1);
  const [imgError, setImgError] = useState(false);

  useEffect(() => {
    setSize(initialSize);
    setQuantity(1);
    setImgError(false);
  }, [product?.id, initialSize]);

  useEffect(() => {
    if (!product) return;
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [product, onClose]);

  if (!product) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4"
      role="dialog"
      aria-modal="true"
      aria-label={product.name}
    >
      <div
        className="fixed inset-0 bg-[#1C1917]/45 backdrop-blur-[2px]"
        onClick={onClose}
      />

      <div className="relative z-10 w-full max-w-2xl bg-[#FAF8F5] rounded-lg border border-[#E5E0D8] shadow-2xl overflow-hidden grid grid-cols-1 md:grid-cols-2">
        <button
          type="button"
          onClick={onClose}
          aria-label="Close product details"
          className="absolute top-3 right-3 z-20 inline-flex items-center justify-center w-9 h-9 rounded-md bg-white/95 text-[#57534E] hover:text-[#1C1917] border border-[#E5E0D8] transition-colors cursor-pointer"
        >
          <X className="w-4 h-4" />
        </button>

        <div className="aspect-[4/3] md:aspect-auto md:h-full bg-[#ECEAE4]">
          {!imgError ? (
            <img
              src={product.image}
              alt={product.name}
              referrerPolicy="no-referrer"
              onError={() => setImgError(true)}
              className="w-full h-full object-cover"
            />
          ) : (
            <div className="w-full h-full flex flex-col items-center justify-center text-[#78716C] p-6">
              <Package className="w-10 h-10 mb-2 stroke-[1.5]" />
              <span className="text-sm font-medium">{product.name}</span>
            </div>
          )}
        </div>

        <div className="p-6 bg-white flex flex-col justify-between">
          <div>
            <p className="text-[11px] font-medium uppercase tracking-[0.16em] text-[#78716C]">
              {product.category}
            </p>
            <h2 className="mt-1.5 font-display text-2xl font-medium text-[#1C1917]">
              {product.name}
            </h2>
            <p className="mt-2 text-lg font-semibold text-[#1C1917] tabular-nums">
              ${product.price.toFixed(2)}
            </p>
            <p className="mt-3 text-sm text-[#57534E] leading-relaxed">
              {product.description}
            </p>
            <p className="mt-4 pt-3 border-t border-[#EFECE6] text-xs text-[#78716C]">
              {product.specs}
            </p>

            {/* Size selector */}
            <div className="mt-5">
              <p className="text-xs font-medium text-[#44403C] mb-2">
                Select Size
              </p>
              <div className="flex items-center gap-2">
                {product.sizes.map((option) => {
                  const isSelected = size === option;
                  return (
                    <button
                      key={option}
                      type="button"
                      onClick={() => setSize(option)}
                      aria-pressed={isSelected}
                      className={`min-w-[44px] h-9 px-3 rounded-md text-xs font-semibold transition-colors cursor-pointer ${
                        isSelected
                          ? 'bg-[#1C1917] text-white'
                          : 'bg-[#FAF8F5] border border-[#E5E0D8] text-[#57534E] hover:border-[#1C1917] hover:text-[#1C1917]'
                      }`}
                    >
                      {option}
                    </button>
                  );
                })}
              </div>
            </div>
          </div>

          <div className="mt-6 pt-4 border-t border-[#EFECE6] flex items-center gap-3">
            <div className="inline-flex items-center border border-[#E2DDD5] rounded-md h-11 bg-white">
              <button
                type="button"
                onClick={() => setQuantity((q) => Math.max(1, q - 1))}
                aria-label="Decrease quantity"
                className="w-10 h-full flex items-center justify-center text-[#57534E] hover:text-[#1C1917] cursor-pointer"
              >
                <Minus className="w-3.5 h-3.5" />
              </button>
              <span className="w-8 text-center text-sm font-semibold text-[#1C1917] tabular-nums">
                {quantity}
              </span>
              <button
                type="button"
                onClick={() => setQuantity((q) => q + 1)}
                aria-label="Increase quantity"
                className="w-10 h-full flex items-center justify-center text-[#57534E] hover:text-[#1C1917] cursor-pointer"
              >
                <Plus className="w-3.5 h-3.5" />
              </button>
            </div>

            <button
              type="button"
              onClick={() => {
                onAddToCart(product, size, quantity);
                onClose();
              }}
              className="flex-1 h-11 px-5 rounded-md bg-[#6E2535] hover:bg-[#581C29] text-white text-xs font-semibold uppercase tracking-[0.08em] transition-colors whitespace-nowrap cursor-pointer"
            >
              Add to Bag — ${(product.price * quantity).toFixed(2)}
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
