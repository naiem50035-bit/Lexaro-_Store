import { Check, Package, Plus } from 'lucide-react';
import { useState } from 'react';
import { ClothingSize, Product } from '../data/products';

interface ProductCardProps {
  product: Product;
  onAddToCart: (product: Product, size: ClothingSize) => void;
  onSelectProduct: (product: Product, initialSize: ClothingSize) => void;
}

export function ProductCard({
  product,
  onAddToCart,
  onSelectProduct,
}: ProductCardProps) {
  const [imgError, setImgError] = useState(false);
  const [selectedSize, setSelectedSize] = useState<ClothingSize>('M');
  const [justAdded, setJustAdded] = useState(false);

  const handleAdd = () => {
    onAddToCart(product, selectedSize);
    setJustAdded(true);
    window.setTimeout(() => setJustAdded(false), 1200);
  };

  return (
    <article className="group flex flex-col bg-white border border-[#E5E0D8] rounded-lg overflow-hidden transition-all duration-200 hover:-translate-y-0.5 hover:shadow-[0_12px_28px_-14px_rgba(28,25,23,0.14)]">
      {/* 4:3 Clothing Image */}
      <button
        type="button"
        onClick={() => onSelectProduct(product, selectedSize)}
        aria-label={`View details for ${product.name}`}
        className="relative aspect-[4/3] w-full bg-[#ECEAE4] overflow-hidden text-left cursor-pointer focus-visible:outline-2 focus-visible:outline-inset focus-visible:outline-[#6E2535]"
      >
        {!imgError ? (
          <img
            src={product.image}
            alt={product.name}
            referrerPolicy="no-referrer"
            onError={() => setImgError(true)}
            className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-[1.03]"
          />
        ) : (
          <div className="w-full h-full flex flex-col items-center justify-center bg-gradient-to-br from-[#F3EFE8] to-[#E6E0D6] text-[#78716C] p-4">
            <Package className="w-8 h-8 mb-2 stroke-[1.5]" />
            <span className="text-xs font-medium text-center">{product.name}</span>
          </div>
        )}
      </button>

      {/* Card Body */}
      <div className="flex-1 flex flex-col justify-between p-5">
        <div>
          <p className="text-[11px] font-medium uppercase tracking-[0.16em] text-[#78716C]">
            {product.category}
          </p>
          <h3 className="mt-1.5 font-display text-[17px] font-medium text-[#1C1917] leading-snug">
            <button
              type="button"
              onClick={() => onSelectProduct(product, selectedSize)}
              className="text-left hover:text-[#6E2535] transition-colors cursor-pointer"
            >
              {product.name}
            </button>
          </h3>
          <p className="mt-1.5 text-[13px] text-[#57534E] line-clamp-2 leading-relaxed">
            {product.shortNote}
          </p>
        </div>

        {/* Size Selector + Baseline-Aligned Price & CTA */}
        <div className="mt-4 pt-4 border-t border-[#EFECE6] space-y-3.5">
          <div className="flex items-center justify-between gap-2">
            <span className="text-xs text-[#78716C]">Size</span>
            <div
              className="flex items-center gap-1"
              role="group"
              aria-label={`Select size for ${product.name}`}
            >
              {product.sizes.map((size) => {
                const isSelected = selectedSize === size;
                return (
                  <button
                    key={size}
                    type="button"
                    onClick={() => setSelectedSize(size)}
                    aria-pressed={isSelected}
                    className={`min-w-[30px] h-7 px-2 rounded text-xs font-medium transition-colors cursor-pointer ${
                      isSelected
                        ? 'bg-[#1C1917] text-white'
                        : 'bg-[#FAF8F5] border border-[#E5E0D8] text-[#57534E] hover:border-[#1C1917] hover:text-[#1C1917]'
                    }`}
                  >
                    {size}
                  </button>
                );
              })}
            </div>
          </div>

          <div className="flex items-center justify-between gap-3">
            <span className="text-[15px] font-semibold text-[#1C1917] tabular-nums">
              ${product.price.toFixed(2)}
            </span>

            <button
              type="button"
              onClick={handleAdd}
              className={`inline-flex items-center justify-center gap-1.5 min-h-[40px] px-4 py-2 rounded-md text-xs font-semibold tracking-wide whitespace-nowrap shrink-0 transition-colors cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#6E2535] ${
                justAdded
                  ? 'bg-[#6E2535] text-white'
                  : 'bg-[#1C1917] hover:bg-[#6E2535] text-white'
              }`}
            >
              {justAdded ? (
                <>
                  <Check className="w-3.5 h-3.5" />
                  <span>Added</span>
                </>
              ) : (
                <>
                  <Plus className="w-3.5 h-3.5" />
                  <span>Add to Bag</span>
                </>
              )}
            </button>
          </div>
        </div>
      </div>
    </article>
  );
}
