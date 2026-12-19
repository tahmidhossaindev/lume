import React, { useState } from 'react'
import { Link } from 'react-router-dom'
import {
  FiArrowLeft,
  FiCheck,
  FiGift,
  FiLock,
  FiShoppingBag,
  FiTag,
  FiTrash2,
} from 'react-icons/fi'
import { FaRegHeart } from 'react-icons/fa'
import Container from '../components/Container'
import Flex from '../components/Flex'
import Image from '../components/common/Image'
import QuantityStepper from '../components/common/QuantityStepper'
import CompleteLook from '../layouts/CompleteLook'
import Reveal from '../components/common/Reveal'
import useCartStore from '../store/useCartStore'

const FREE_SHIPPING_THRESHOLD = 75
const GIFT_WRAP_PRICE = 6
const TAX_RATE = 0.08
const SHIPPING_FEE = 9.95

const PROMO_CODES = {
  LUME15: 0.15,
  SAVE10: 0.1,
}

const Cart = () => {
  const items = useCartStore((state) => state.items)
  const savedItems = useCartStore((state) => state.savedItems)
  const giftWrap = useCartStore((state) => state.giftWrap)
  const setGiftWrap = useCartStore((state) => state.setGiftWrap)
  const giftNote = useCartStore((state) => state.giftNote)
  const setGiftNote = useCartStore((state) => state.setGiftNote)
  const promoCode = useCartStore((state) => state.promoCode)
  const setPromoCode = useCartStore((state) => state.setPromoCode)
  const updateQuantity = useCartStore((state) => state.updateQuantity)
  const removeFromCart = useCartStore((state) => state.removeFromCart)
  const saveForLater = useCartStore((state) => state.saveForLater)
  const moveToBag = useCartStore((state) => state.moveToBag)

  const cartCount = items.reduce((sum, item) => sum + item.quantity, 0)
  const subtotal = items.reduce((sum, item) => sum + item.price * item.quantity, 0)

  const [promoInput, setPromoInput] = useState(promoCode)
  const [promoError, setPromoError] = useState('')

  const unlockedFreeShipping = subtotal >= FREE_SHIPPING_THRESHOLD
  const amountLeft = Math.max(0, FREE_SHIPPING_THRESHOLD - subtotal)
  const shippingProgress = Math.min(
    100,
    (subtotal / FREE_SHIPPING_THRESHOLD) * 100
  )

  const shippingCost = items.length === 0 || unlockedFreeShipping ? 0 : SHIPPING_FEE
  const giftCost = items.length > 0 && giftWrap ? GIFT_WRAP_PRICE : 0
  const estimatedTax = subtotal * TAX_RATE
  const discountRate = PROMO_CODES[promoCode] || 0
  const discountAmount = subtotal * discountRate
  const total = Math.max(
    0,
    subtotal + shippingCost + giftCost + estimatedTax - discountAmount
  )

  const handleApplyPromo = (e) => {
    e.preventDefault()
    const code = promoInput.trim().toUpperCase()
    if (!code) return

    if (promoCode === code) {
      setPromoCode('')
      setPromoInput('')
      setPromoError('')
      return
    }

    if (PROMO_CODES[code]) {
      setPromoCode(code)
      setPromoError('')
    } else {
      setPromoError('Invalid code. Try LUME15 or SAVE10.')
    }
  }

  const handleSaveForLater = (item) => {
    saveForLater(item)
  }

  const handleMoveToBag = (item) => {
    moveToBag(item)
  }

  return (
    <>
      <section className="bg-[#F4F1EA] pt-6 pb-12">
        <Container>
          {/* Back link */}
          <Link
            to="/shop"
            className="inline-flex items-center gap-2 font-lume text-[14px] text-[#6B675F] hover:text-[#111111] transition-colors mb-4"
          >
            <FiArrowLeft size={15} />
            <span>Continue shopping</span>
          </Link>

          {/* Top header + free shipping bar */}
          <Flex className="justify-between items-end gap-6 flex-wrap mb-8">
            <h1 className="font-instrument text-[52px] sm:text-[64px] leading-none text-[#111111]">
              Your bag <span className="italic">({cartCount})</span>
            </h1>

            <div className="w-full sm:w-auto sm:min-w-[340px] bg-white border border-[#E2DDD2] rounded-3xl px-5 py-3.5 font-lume">
              <div className="flex items-center gap-2.5 mb-2.5">
                <span className="flex items-center justify-center w-6 h-6 rounded-full bg-[#D2F25C] text-[#111111] shrink-0">
                  <FiCheck size={13} />
                </span>
                <p className="text-[13px] font-semibold text-[#111111]">
                  {unlockedFreeShipping
                    ? "You've unlocked free express shipping!"
                    : `Add $${amountLeft.toFixed(2)} more for free express shipping`}
                </p>
              </div>
              <div className="w-full h-1.5 rounded-full bg-[#EAE6DC] overflow-hidden">
                <div
                  className="h-full bg-[#D2F25C] rounded-full transition-all duration-500"
                  style={{ width: `${shippingProgress}%` }}
                />
              </div>
            </div>
          </Flex>

          {/* Empty bag state */}
          {items.length === 0 ? (
            <div className="bg-white border border-[#E2DDD2] rounded-[28px] p-12 text-center shadow-[0_8px_30px_rgb(0,0,0,0.04)] mb-8">
              <div className="flex items-center justify-center w-14 h-14 rounded-full bg-[#F4F1EA] text-[#111111] mx-auto mb-4">
                <FiShoppingBag size={22} />
              </div>
              <h2 className="font-instrument text-[40px] leading-none text-[#111111] mb-2">
                Your bag is empty
              </h2>
              <p className="font-lume text-[15px] text-[#6B675F] mb-6">
                Explore the collection or quick-add pieces from below to get started.
              </p>
              <Link
                to="/shop"
                className="inline-flex items-center gap-2 bg-[#111111] text-white rounded-full px-7 py-3 font-lume font-medium text-[14px] hover:bg-[#D8F352] hover:text-[#111111] transition-colors duration-300"
              >
                Browse the collection
              </Link>
            </div>
          ) : (
            /* Main two-column bag layout */
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
              {/* Left: Cart Items + Gift wrapping */}
              <div className="lg:col-span-8 flex flex-col gap-5">
                {items.map((item) => {
                  const lineTotal = item.price * item.quantity
                  const lineOriginal = item.originalPrice
                    ? item.originalPrice * item.quantity
                    : null

                  return (
                    <div
                      key={item.key}
                      className="flex flex-col sm:flex-row gap-6 bg-white border border-[#E2DDD2] rounded-[30px] p-6 sm:p-7 shadow-[0_8px_30px_rgb(0,0,0,0.04)] font-lume"
                    >
                      <Link
                        to={item.to}
                        className="w-full sm:w-36 h-48 sm:h-36 rounded-3xl overflow-hidden shrink-0"
                        style={{ backgroundColor: item.imageBg }}
                      >
                        <Image
                          imageSrc={item.image}
                          imageAlt={item.title}
                          className="w-full h-full object-contain p-3.5 hover:scale-105 transition-transform duration-300"
                        />
                      </Link>

                      <div className="flex-1 flex flex-col justify-between gap-6 py-0.5">
                        <div className="flex items-start justify-between gap-4">
                          <div>
                            <Link
                              to={item.to}
                              className="font-semibold text-[20px] leading-snug text-[#111111] hover:opacity-70 transition-opacity"
                            >
                              {item.title}
                            </Link>
                            <p className="text-[14px] text-[#6B675F] mt-1">
                              Color: {item.color} · Size: {item.size}
                            </p>
                            {item.badgeVariant === 'sale' && item.badgeText && (
                              <span className="inline-block mt-2.5 rounded-full bg-[#E5484D] text-white text-[12px] font-medium px-3 py-1">
                                Sale {item.badgeText}
                              </span>
                            )}
                          </div>

                          <div className="text-right shrink-0">
                            <p className="font-semibold text-[20px] leading-snug text-[#111111] tabular-nums">
                              ${lineTotal.toFixed(2)}
                            </p>
                            {lineOriginal && (
                              <p className="text-[14px] text-[#9A9488] line-through tabular-nums mt-0.5">
                                ${lineOriginal.toFixed(2)}
                              </p>
                            )}
                          </div>
                        </div>

                        <div className="flex items-center justify-between gap-4 flex-wrap">
                          <QuantityStepper
                            value={item.quantity}
                            max={item.stock || 99}
                            onDecrease={() =>
                              updateQuantity(item.key, item.quantity - 1)
                            }
                            onIncrease={() =>
                              updateQuantity(item.key, item.quantity + 1)
                            }
                          />

                          <div className="flex items-center gap-6 text-[13px] text-[#6B675F]">
                            <button
                              type="button"
                              onClick={() => handleSaveForLater(item)}
                              className="inline-flex items-center gap-1.5 hover:text-[#111111] transition-colors cursor-pointer"
                            >
                              <FaRegHeart size={14} />
                              <span>Save for later</span>
                            </button>
                            <button
                              type="button"
                              onClick={() => removeFromCart(item.key)}
                              className="inline-flex items-center gap-1.5 hover:text-[#E5484D] transition-colors cursor-pointer"
                            >
                              <FiTrash2 size={14} />
                              <span>Remove</span>
                            </button>
                          </div>
                        </div>
                      </div>
                    </div>
                  )
                })}

                {/* Gift wrapping card */}
                <div className="border-2 border-dashed border-[#DDD7CB] rounded-3xl px-6 py-5 bg-transparent font-lume">
                  <div className="flex items-center justify-between gap-4">
                    <div className="flex items-center gap-3.5">
                      <FiGift size={20} className="text-[#111111] shrink-0" />
                      <div>
                        <p className="text-[14px] font-semibold text-[#111111]">
                          Add gift wrapping + handwritten note
                        </p>
                        <p className="text-[12px] text-[#6B675F]">
                          Recycled paper, linen ribbon · $
                          {GIFT_WRAP_PRICE.toFixed(2)}
                        </p>
                      </div>
                    </div>

                    <button
                      type="button"
                      role="switch"
                      aria-checked={giftWrap}
                      onClick={() => setGiftWrap((prev) => !prev)}
                      className={`relative w-12 h-6.5 rounded-full transition-colors duration-300 cursor-pointer shrink-0 ${
                        giftWrap ? 'bg-[#111111]' : 'bg-[#DDD8CD]'
                      }`}
                    >
                      <span
                        className={`absolute top-1 left-1 w-4.5 h-4.5 rounded-full transition-transform duration-300 ${
                          giftWrap
                            ? 'translate-x-5.5 bg-[#D2F25C]'
                            : 'translate-x-0 bg-white'
                        }`}
                      />
                    </button>
                  </div>

                  {giftWrap && (
                    <input
                      type="text"
                      value={giftNote}
                      onChange={(e) => setGiftNote(e.target.value)}
                      placeholder="Write your handwritten note here..."
                      className="mt-4 w-full bg-white border border-[#E2DDD2] rounded-xl px-4 py-2.5 text-[14px] text-[#111111] focus:outline-none"
                    />
                  )}
                </div>
              </div>

              {/* Right: Sticky Order Summary */}
              <aside className="lg:col-span-4 lg:sticky lg:top-6 bg-white border border-[#E2DDD2] rounded-[28px] p-7 shadow-[0_8px_30px_rgb(0,0,0,0.04)] font-lume">
                <h2 className="text-[20px] font-semibold text-[#111111] mb-6">
                  Order summary
                </h2>

                <div className="flex flex-col gap-3.5 text-[14px] pb-5 border-b border-[#EAE6DC]">
                  <div className="flex items-center justify-between">
                    <span className="text-[#6B675F]">
                      Subtotal ({cartCount}{' '}
                      {cartCount === 1 ? 'item' : 'items'})
                    </span>
                    <span className="font-semibold text-[#111111] tabular-nums">
                      ${subtotal.toFixed(2)}
                    </span>
                  </div>

                  <div className="flex items-center justify-between">
                    <span className="text-[#6B675F]">Shipping</span>
                    <span
                      className={`font-semibold tabular-nums ${
                        shippingCost === 0
                          ? 'text-[#1A8F4C]'
                          : 'text-[#111111]'
                      }`}
                    >
                      {shippingCost === 0
                        ? 'Free'
                        : `$${shippingCost.toFixed(2)}`}
                    </span>
                  </div>

                  {giftWrap && (
                    <div className="flex items-center justify-between">
                      <span className="text-[#6B675F]">Gift wrapping</span>
                      <span className="font-semibold text-[#111111] tabular-nums">
                        ${giftCost.toFixed(2)}
                      </span>
                    </div>
                  )}

                  <div className="flex items-center justify-between">
                    <span className="text-[#6B675F]">Estimated tax</span>
                    <span className="font-semibold text-[#111111] tabular-nums">
                      ${estimatedTax.toFixed(2)}
                    </span>
                  </div>

                  {promoCode && discountAmount > 0 && (
                    <div className="flex items-center justify-between">
                      <span className="text-[#6B675F]">
                        Discount ({promoCode})
                      </span>
                      <span className="font-semibold text-[#1A8F4C] tabular-nums">
                        -${discountAmount.toFixed(2)}
                      </span>
                    </div>
                  )}

                  {/* Promo code input */}
                  <form onSubmit={handleApplyPromo} className="mt-2">
                    <div className="flex items-center gap-2">
                      <div className="flex-1 flex items-center gap-2 bg-[#F4F1EA] rounded-xl px-3 py-2.5">
                        <FiTag size={14} className="text-[#6B675F] shrink-0" />
                        <input
                          type="text"
                          value={promoInput}
                          onChange={(e) => {
                            setPromoInput(e.target.value)
                            setPromoError('')
                          }}
                          placeholder="Promo code (LUME15)"
                          className="w-full bg-transparent text-[13px] font-medium text-[#111111] uppercase placeholder:normal-case placeholder:text-[#9A9488] focus:outline-none"
                        />
                      </div>
                      <button
                        type="submit"
                        className="rounded-xl border border-[#111111] bg-white px-4 py-2.5 text-[13px] font-semibold text-[#111111] hover:bg-[#111111] hover:text-white transition-colors cursor-pointer shrink-0"
                      >
                        {promoCode &&
                        promoInput.trim().toUpperCase() === promoCode
                          ? 'Applied'
                          : 'Apply'}
                      </button>
                    </div>
                    {promoError && (
                      <p className="text-[12px] text-[#E5484D] mt-1.5">
                        {promoError}
                      </p>
                    )}
                  </form>
                </div>

                {/* Total */}
                <div className="flex items-end justify-between py-5">
                  <div>
                    <p className="text-[15px] font-semibold text-[#111111]">
                      Total
                    </p>
                    <p className="text-[12px] text-[#6B675F]">Including VAT</p>
                  </div>
                  <p className="font-instrument text-[44px] leading-none text-[#111111] tabular-nums">
                    ${total.toFixed(2)}
                  </p>
                </div>

                {/* Checkout CTA */}
                <Link
                  to="/checkout"
                  className="w-full flex items-center justify-center gap-2.5 bg-[#111111] text-white rounded-full py-4 px-6 text-[15px] font-medium hover:bg-[#D8F352] hover:text-[#111111] transition-colors duration-300 ease-in-out mb-4"
                >
                  <FiLock size={15} />
                  <span>Secure checkout</span>
                </Link>

                {/* Express payments */}
                <div className="grid grid-cols-3 gap-2.5 mb-5">
                  <button
                    type="button"
                    className="rounded-full bg-[#111111] text-white py-3 text-[14px] font-medium hover:opacity-85 transition-opacity cursor-pointer"
                  >
                    Apple Pay
                  </button>
                  <button
                    type="button"
                    className="rounded-full bg-[#F4F1EA] text-[#111111] py-3 text-[14px] font-medium hover:bg-[#EAE5D8] transition-colors cursor-pointer"
                  >
                    G Pay
                  </button>
                  <button
                    type="button"
                    className="rounded-full bg-[#F4F1EA] text-[#111111] py-3 text-[14px] font-medium hover:bg-[#EAE5D8] transition-colors cursor-pointer"
                  >
                    PayPal
                  </button>
                </div>

                <p className="text-[13px] font-normal text-[#6B675F] mb-5">
                  or 4 interest-free payments of ${(total / 4).toFixed(2)}
                </p>

                {/* Trust badges */}
                <div className="flex items-center justify-start gap-4 flex-wrap text-[12px] text-[#6B675F]">
                  <span className="inline-flex items-center gap-1.5">
                    <FiCheck size={13} strokeWidth={2.5} className="text-[#111111]" />
                    SSL secure
                  </span>
                  <span className="inline-flex items-center gap-1.5">
                    <FiCheck size={13} strokeWidth={2.5} className="text-[#111111]" />
                    30-day returns
                  </span>
                  <span className="inline-flex items-center gap-1.5">
                    <FiCheck size={13} strokeWidth={2.5} className="text-[#111111]" />
                    2-year warranty
                  </span>
                </div>
              </aside>
            </div>
          )}

          {/* Saved for later */}
          {savedItems.length > 0 && (
            <div className="mt-10 font-lume">
              <h3 className="text-[18px] font-semibold text-[#111111] mb-4">
                Saved for later ({savedItems.length})
              </h3>
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
                {savedItems.map((item) => (
                  <div
                    key={item.key}
                    className="flex items-center gap-4 bg-white border border-[#E2DDD2] rounded-2xl p-4"
                  >
                    <div
                      className="w-16 h-16 rounded-xl overflow-hidden shrink-0"
                      style={{ backgroundColor: item.imageBg }}
                    >
                      <Image
                        imageSrc={item.image}
                        imageAlt={item.title}
                        className="w-full h-full object-contain p-1.5"
                      />
                    </div>
                    <div className="flex-1 min-w-0">
                      <p className="text-[14px] font-semibold text-[#111111] truncate">
                        {item.title}
                      </p>
                      <p className="text-[13px] text-[#6B675F]">
                        ${item.price.toFixed(2)}
                      </p>
                    </div>
                    <button
                      type="button"
                      onClick={() => handleMoveToBag(item)}
                      className="rounded-full bg-[#111111] text-white px-3.5 py-1.5 text-[12px] font-medium hover:bg-[#D8F352] hover:text-[#111111] transition-colors cursor-pointer shrink-0"
                    >
                      Move to bag
                    </button>
                  </div>
                ))}
              </div>
            </div>
          )}
        </Container>
      </section>

      {/* Complete the look */}
      <Reveal>
        <CompleteLook />
      </Reveal>
    </>
  )
}

export default Cart
