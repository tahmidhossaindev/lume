import { create } from 'zustand'
import { persist } from 'zustand/middleware'

// Global shopping bag store (auto-saved to localStorage as "lume_cart")
const useCartStore = create(
  persist(
    (set) => ({
      items: [],
      savedItems: [],
      giftWrap: false,
      giftNote: '',
      promoCode: '',

      // Add a product (or increase quantity if same id + color + size exists)
      addToCart: (product, options = {}) =>
        set((state) => {
          const color = options.color || product.colorNames?.[0] || 'Default'
          const size = options.size || product.sizes?.[0] || 'Standard'
          const qty = Math.max(1, Number(options.quantity) || 1)
          const key = `${product.id}-${color}-${size}`

          const existing = state.items.find((item) => item.key === key)
          if (existing) {
            return {
              items: state.items.map((item) =>
                item.key === key ? { ...item, quantity: item.quantity + qty } : item
              ),
            }
          }

          const rawPrice = Number(product.rawPrice ?? product.price) || 0
          const discount = Number(product.discountPercentage) || 0
          const originalPrice =
            product.originalPrice ??
            (discount > 0 ? (rawPrice / (1 - discount / 100)).toFixed(2) : null)

          return {
            items: [
              ...state.items,
              {
                key,
                id: product.id,
                title: product.title,
                price: rawPrice,
                originalPrice:
                  originalPrice && Number(originalPrice) > rawPrice
                    ? Number(originalPrice)
                    : null,
                badgeText: product.badgeText || '',
                badgeVariant: product.badgeVariant || 'lime',
                discountPercentage: discount,
                image: product.image,
                imageBg: product.imageBg || '#EAE6DC',
                color,
                size,
                stock: product.stock || 99,
                quantity: qty,
                to: product.to || `/product/${product.id}`,
              },
            ],
          }
        }),

      // Change item quantity (clamped between 1 and stock)
      updateQuantity: (key, nextQty) =>
        set((state) => ({
          items: state.items.map((item) => {
            if (item.key !== key) return item
            const clamped = Math.max(1, Math.min(item.stock || 99, nextQty))
            return { ...item, quantity: clamped }
          }),
        })),

      // Remove one item from the bag
      removeFromCart: (key) =>
        set((state) => ({
          items: state.items.filter((item) => item.key !== key),
        })),

      // Move an item from the bag to Saved for later
      saveForLater: (item) =>
        set((state) => ({
          savedItems: state.savedItems.some((s) => s.key === item.key)
            ? state.savedItems
            : [item, ...state.savedItems],
          items: state.items.filter((i) => i.key !== item.key),
        })),

      // Move a saved item back into the bag
      moveToBag: (item) =>
        set((state) => {
          const existing = state.items.find((i) => i.key === item.key)
          const nextItems = existing
            ? state.items.map((i) =>
                i.key === item.key ? { ...i, quantity: i.quantity + item.quantity } : i
              )
            : [...state.items, item]

          return {
            items: nextItems,
            savedItems: state.savedItems.filter((s) => s.key !== item.key),
          }
        }),

      // Toggle gift wrap ($6) or save gift note
      setGiftWrap: (value) =>
        set((state) => ({
          giftWrap: typeof value === 'function' ? value(state.giftWrap) : value,
        })),

      setGiftNote: (giftNote) => set({ giftNote }),

      // Save or clear applied promo code
      setPromoCode: (promoCode) => set({ promoCode }),

      // Reset cart after placing an order
      clearCart: () =>
        set({ items: [], giftWrap: false, giftNote: '', promoCode: '' }),
    }),
    { name: 'lume_cart' }
  )
)

export default useCartStore
