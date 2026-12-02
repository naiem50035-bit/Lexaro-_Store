import { CheckCircle2, Minus, Plus, ShoppingBag, Trash2, X } from 'lucide-react';
import { useEffect, useState } from 'react';
import { ClothingSize, Product } from '../data/products';

export interface CartItem {
  key: string;
  product: Product;
  size: ClothingSize;
  quantity: number;
}

interface CartDrawerProps {
  isOpen: boolean;
  onClose: () => void;
  items: CartItem[];
  onUpdateQuantity: (itemKey: string, delta: number) => void;
  onRemoveItem: (itemKey: string) => void;
  onClearCart: () => void;
}

export function CartDrawer({
  isOpen,
  onClose,
  items,
  onUpdateQuantity,
  onRemoveItem,
  onClearCart,
}: CartDrawerProps) {
  const [orderPlaced, setOrderPlaced] = useState(false);

  useEffect(() => {
    if (!isOpen) return;
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isOpen, onClose]);

  useEffect(() => {
    if (items.length > 0 && orderPlaced) {
      setOrderPlaced(false);
    }
  }, [items.length, orderPlaced]);

  if (!isOpen) return null;

  const subtotal = items.reduce(
    (sum, item) => sum + item.product.price * item.quantity,
    0,
  );
  const freeShippingThreshold = 75;
  const remainingForFreeShipping = Math.max(0, freeShippingThreshold - subtotal);

  const handleCheckout = () => {
    onClearCart();
    setOrderPlaced(true);
  };

  return (
    <div
      className="fixed inset-0 z-50 flex justify-end"
      role="dialog"
      aria-modal="true"
      aria-label="Shopping bag"
    >
      <div
        className="fixed inset-0 bg-[#1C1917]/40 backdrop-blur-[2px] transition-opacity"
        onClick={onClose}
      />

      <aside className="relative z-10 w-full max-w-md bg-[#FAF8F5] h-full border-l border-[#E5E0D8] flex flex-col shadow-2xl">
        {/* Header */}
        <div className="flex items-center justify-between px-6 py-4 border-b border-[#E5E0D8] bg-white">
          <h2 className="font-display text-xl font-medium text-[#1C1917]">
            Shopping Bag
          </h2>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close shopping bag"
            className="inline-flex items-center justify-center w-10 h-10 -mr-2 rounded-md text-[#57534E] hover:text-[#1C1917] hover:bg-[#F5F2EC] transition-colors cursor-pointer"
          >
            <X className="w-5 h-5" strokeWidth={1.6} />
          </button>
        </div>

        {/* Body */}
        <div className="flex-1 overflow-y-auto px-6 py-5">
          {orderPlaced ? (
            <div className="h-full flex flex-col items-center justify-center text-center py-12">
              <div className="w-12 h-12 rounded-full bg-[#6E2535]/10 text-[#6E2535] flex items-center justify-center mb-4">
                <CheckCircle2 className="w-6 h-6" strokeWidth={1.6} />
              </div>
              <h3 className="font-display text-xl font-medium text-[#1C1917]">
                Order Confirmed
              </h3>
              <p className="text-sm text-[#57534E] mt-2 max-w-xs leading-relaxed">
                Thank you for choosing Lexaro. Your wardrobe selection is confirmed for dispatch.
              </p>
              <button
                type="button"
                onClick={() => {
                  setOrderPlaced(false);
                  onClose();
                }}
                className="mt-6 px-6 py-2.5 rounded-md bg-[#6E2535] hover:bg-[#581C29] text-white text-xs font-semibold uppercase tracking-[0.1em] transition-colors cursor-pointer"
              >
                Continue Browsing
              </button>
            </div>
          ) : items.length === 0 ? (
            <div className="h-full flex flex-col items-center justify-center text-center py-12">
              <div className="w-12 h-12 rounded-full bg-white border border-[#E5E0D8] text-[#78716C] flex items-center justify-center mb-4">
                <ShoppingBag className="w-5 h-5" strokeWidth={1.6} />
              </div>
              <h3 className="font-display text-lg font-medium text-[#1C1917]">
                Your bag is empty
              </h3>
              <p className="text-sm text-[#57534E] mt-1.5 max-w-xs">
                Select a size and add any of our four core pieces to begin.
              </p>
              <button
                type="button"
                onClick={onClose}
                className="mt-6 px-6 py-2.5 rounded-md bg-[#1C1917] hover:bg-[#6E2535] text-white text-xs font-semibold uppercase tracking-[0.1em] transition-colors cursor-pointer"
              >
                Explore Pieces
              </button>
            </div>
          ) : (
            <ul className="divide-y divide-[#E5E0D8]">
              {items.map(({ key, product, size, quantity }) => (
                <li key={key} className="py-4 flex gap-4">
                  <div className="w-20 h-16 rounded-md bg-white border border-[#E5E0D8] overflow-hidden shrink-0">
                    <img
                      src={product.image}
                      alt={product.name}
                      referrerPolicy="no-referrer"
                      className="w-full h-full object-cover"
                    />
                  </div>

                  <div className="flex-1 min-w-0">
                    <div className="flex items-start justify-between gap-2">
                      <h3 className="font-display text-[15px] font-medium text-[#1C1917] truncate">
                        {product.name}
                      </h3>
                      <span className="text-sm font-semibold text-[#1C1917] tabular-nums shrink-0">
                        ${(product.price * quantity).toFixed(2)}
                      </span>
                    </div>
                    <p className="text-xs text-[#78716C] mt-0.5 tabular-nums">
                      Size {size} · ${product.price.toFixed(2)} each
                    </p>

                    <div className="flex items-center justify-between mt-3">
                      <div className="inline-flex items-center bg-white border border-[#E2DDD5] rounded-md">
                        <button
                          type="button"
                          onClick={() => onUpdateQuantity(key, -1)}
                          aria-label={`Decrease quantity of ${product.name} size ${size}`}
                          className="w-8 h-8 flex items-center justify-center text-[#57534E] hover:text-[#1C1917] hover:bg-[#FAF8F5] transition-colors cursor-pointer"
                        >
                          <Minus className="w-3.5 h-3.5" />
                        </button>
                        <span className="w-8 text-center text-xs font-semibold text-[#1C1917] tabular-nums">
                          {quantity}
                        </span>
                        <button
                          type="button"
                          onClick={() => onUpdateQuantity(key, 1)}
                          aria-label={`Increase quantity of ${product.name} size ${size}`}
                          className="w-8 h-8 flex items-center justify-center text-[#57534E] hover:text-[#1C1917] hover:bg-[#FAF8F5] transition-colors cursor-pointer"
                        >
                          <Plus className="w-3.5 h-3.5" />
                        </button>
                      </div>

                      <button
                        type="button"
                        onClick={() => onRemoveItem(key)}
                        aria-label={`Remove ${product.name} size ${size} from bag`}
                        className="p-1.5 text-[#A8A29E] hover:text-[#6E2535] transition-colors cursor-pointer"
                      >
                        <Trash2 className="w-4 h-4" />
                      </button>
                    </div>
                  </div>
                </li>
              ))}
            </ul>
          )}
        </div>

        {/* Footer */}
        {items.length > 0 && (
          <div className="px-6 py-5 border-t border-[#E5E0D8] bg-white">
            <p className="text-xs text-[#78716C] mb-3">
              {remainingForFreeShipping === 0
                ? 'Complimentary standard shipping unlocked.'
                : `Add $${remainingForFreeShipping.toFixed(2)} more for complimentary shipping.`}
            </p>
            <div className="flex items-center justify-between text-base font-semibold text-[#1C1917] mb-4">
              <span>Subtotal</span>
              <span className="tabular-nums">${subtotal.toFixed(2)}</span>
            </div>
            <button
              type="button"
              onClick={handleCheckout}
              className="w-full py-3.5 px-5 rounded-md bg-[#6E2535] hover:bg-[#581C29] text-white text-xs font-semibold uppercase tracking-[0.12em] transition-colors cursor-pointer"
            >
              Complete Order
            </button>
          </div>
        )}
      </aside>
    </div>
  );
}
