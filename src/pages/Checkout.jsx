import React, { useState } from 'react'
import { Link } from 'react-router-dom'
import {
  FiCheck,
  FiChevronDown,
  FiCreditCard,
  FiInfo,
  FiLock,
  FiShield,
  FiShoppingBag,
  FiTag,
  FiTruck,
  FiZap,
} from 'react-icons/fi'
import Container from '../components/Container'
import Image from '../components/common/Image'
import CheckoutStepper from '../components/common/CheckoutStepper'
import useCartStore from '../store/useCartStore'

const TAX_RATE = 0.08
const GIFT_WRAP_PRICE = 6
const FREE_SHIPPING_THRESHOLD = 75

const PROMO_CODES = {
  LUME15: 0.15,
  SAVE10: 0.1,
}

const formatCardNumber = (value) => {
  const digits = value.replace(/\D/g, '').slice(0, 16)
  return digits.replace(/(.{4})/g, '$1 ').trim()
}

const formatExpiry = (value) => {
  const digits = value.replace(/\D/g, '').slice(0, 4)
  if (digits.length <= 2) return digits
  return `${digits.slice(0, 2)} / ${digits.slice(2)}`
}

const Checkout = () => {
  const items = useCartStore((state) => state.items)
  const giftWrap = useCartStore((state) => state.giftWrap)
  const promoCode = useCartStore((state) => state.promoCode)
  const setPromoCode = useCartStore((state) => state.setPromoCode)
  const clearCart = useCartStore((state) => state.clearCart)

  // Contact state
  const [editingContact, setEditingContact] = useState(true)
  const [email, setEmail] = useState('')
  const [phone, setPhone] = useState('')

  // Delivery address state
  const [country, setCountry] = useState('United States')
  const [firstName, setFirstName] = useState('')
  const [lastName, setLastName] = useState('')
  const [address, setAddress] = useState('')
  const [apartment, setApartment] = useState('')
  const [city, setCity] = useState('')
  const [stateRegion, setStateRegion] = useState('NY')
  const [zip, setZip] = useState('')

  // Shipping & payment state
  const [shippingMethod, setShippingMethod] = useState('express')
  const [paymentTab, setPaymentTab] = useState('card')
  const [cardNumber, setCardNumber] = useState('')
  const [expiry, setExpiry] = useState('')
  const [cvc, setCvc] = useState('')
  const [nameOnCard, setNameOnCard] = useState('')
  const [sameAsDelivery, setSameAsDelivery] = useState(true)

  // Promo input & order state
  const [promoInput, setPromoInput] = useState('')
  const [promoError, setPromoError] = useState('')
  const [orderPlaced, setOrderPlaced] = useState(null)

  const subtotal = items.reduce(
    (sum, item) => sum + item.price * item.quantity,
    0
  )
  const unlockedFreeShipping = subtotal >= FREE_SHIPPING_THRESHOLD
  const shippingCost =
    shippingMethod === 'express'
      ? unlockedFreeShipping
        ? 0
        : 12
      : 0
  const giftCost = giftWrap ? GIFT_WRAP_PRICE : 0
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
    if (PROMO_CODES[code]) {
      setPromoCode(code)
      setPromoInput('')
      setPromoError('')
    } else {
      setPromoError('Invalid code. Try LUME15 or SAVE10.')
    }
  }

  const handlePlaceOrder = (e) => {
    e.preventDefault()
    const orderNumber = `LM-${Math.floor(100000 + Math.random() * 900000)}`
    setOrderPlaced({
      number: orderNumber,
      total: total.toFixed(2),
      itemCount: items.reduce((sum, i) => sum + i.quantity, 0),
      email: email || 'your inbox',
    })
    clearCart()
    window.scrollTo({ top: 0, behavior: 'smooth' })
  }

  // Order Confirmation view
  if (orderPlaced) {
    return (
      <section className="bg-[#F4F1EA] pt-10 pb-24">
        <Container>
          <CheckoutStepper currentStep={5} />

          <div className="max-w-xl mx-auto bg-white border border-[#E2DDD2] rounded-[30px] p-10 sm:p-12 text-center shadow-[0_8px_30px_rgb(0,0,0,0.04)] font-lume">
            <div className="flex items-center justify-center w-16 h-16 rounded-full bg-[#D2F25C] text-[#111111] mx-auto mb-6">
              <FiCheck size={28} />
            </div>
            <p className="uppercase text-[12px] font-semibold tracking-wider text-[#6B675F] mb-2">
              Order #{orderPlaced.number}
            </p>
            <h1 className="font-instrument text-[52px] leading-none text-[#111111] mb-4">
              Thank you <span className="italic">for your order.</span>
            </h1>
            <p className="text-[15px] text-[#6B675F] leading-relaxed mb-8">
              We’ve received your order of {orderPlaced.itemCount}{' '}
              {orderPlaced.itemCount === 1 ? 'item' : 'items'} totaling{' '}
              <span className="font-semibold text-[#111111]">
                ${orderPlaced.total}
              </span>
              . A confirmation has been sent to {orderPlaced.email}.
            </p>
            <Link
              to="/shop"
              className="inline-flex items-center justify-center bg-[#111111] text-white rounded-full px-8 py-3.5 text-[15px] font-semibold hover:bg-[#D8F352] hover:text-[#111111] transition-colors duration-300"
            >
              Continue shopping
            </Link>
          </div>
        </Container>
      </section>
    )
  }

  // Empty cart view
  if (items.length === 0) {
    return (
      <section className="bg-[#F4F1EA] pt-10 pb-24">
        <Container>
          <CheckoutStepper currentStep={1} />

          <div className="max-w-xl mx-auto bg-white border border-[#E2DDD2] rounded-[30px] p-12 text-center shadow-[0_8px_30px_rgb(0,0,0,0.04)] font-lume">
            <div className="flex items-center justify-center w-14 h-14 rounded-full bg-[#F4F1EA] text-[#111111] mx-auto mb-5">
              <FiShoppingBag size={22} />
            </div>
            <h1 className="font-instrument text-[46px] leading-none text-[#111111] mb-3">
              Your bag is empty
            </h1>
            <p className="text-[15px] text-[#6B675F] mb-7">
              Add a few essentials to your bag before heading to checkout.
            </p>
            <Link
              to="/shop"
              className="inline-flex items-center justify-center bg-[#111111] text-white rounded-full px-8 py-3.5 text-[15px] font-semibold hover:bg-[#D8F352] hover:text-[#111111] transition-colors duration-300"
            >
              Browse the collection
            </Link>
          </div>
        </Container>
      </section>
    )
  }

  const inputClass =
    'w-full bg-[#F4F1EA] rounded-2xl px-4 py-3.5 text-[15px] font-medium text-[#111111] placeholder:text-[#9A9488] outline-none focus:outline-none focus:ring-1 focus:ring-[#111111] transition-all'
  const labelClass = 'block text-[13px] font-normal text-[#6B675F] mb-2'

  return (
    <section className="bg-[#F4F1EA] pt-8 pb-24">
      <Container>
        {/* Top Checkout Stepper */}
        <CheckoutStepper currentStep={4} />

        <form
          onSubmit={handlePlaceOrder}
          className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-start"
        >
          {/* Left Column: Checkout Steps */}
          <div className="lg:col-span-7 flex flex-col gap-6 font-lume">
            <div>
              <h1 className="font-instrument text-[40px] sm:text-[50px] lg:text-[58px] leading-[1.05] text-[#111111] mb-6 sm:mb-7">
                Almost there — <span className="italic">let’s get it to you.</span>
              </h1>

              {/* Express payment row */}
              <div className="grid grid-cols-3 gap-2 sm:gap-3 mb-4">
                <button
                  type="button"
                  onClick={() => setPaymentTab('card')}
                  className="rounded-full bg-[#111111] text-white py-3 sm:py-3.5 px-2 sm:px-4 text-[13px] sm:text-[15px] font-semibold hover:opacity-90 transition-opacity cursor-pointer"
                >
                  Apple Pay
                </button>
                <button
                  type="button"
                  onClick={() => setPaymentTab('klarna')}
                  className="rounded-full bg-white border border-[#E2DDD2] text-[#111111] py-3 sm:py-3.5 px-2 sm:px-4 text-[13px] sm:text-[15px] font-semibold hover:border-[#111111] transition-colors cursor-pointer"
                >
                  G Pay
                </button>
                <button
                  type="button"
                  onClick={() => setPaymentTab('paypal')}
                  className="rounded-full bg-[#D2F25C] text-[#111111] py-3 sm:py-3.5 px-2 sm:px-4 text-[13px] sm:text-[15px] font-semibold hover:bg-[#111111] hover:text-[#D2F25C] transition-colors cursor-pointer"
                >
                  PayPal
                </button>
              </div>

              <p className="text-center text-[13px] text-[#6B675F]">
                or pay with card
              </p>
            </div>

            {/* 1. Contact */}
            <div className="bg-white rounded-[28px] p-7 sm:p-8 shadow-[0_8px_30px_rgb(0,0,0,0.04)]">
              <div className="flex items-center justify-between gap-4">
                <div className="flex items-center gap-3">
                  <span className="flex items-center justify-center w-6.5 h-6.5 rounded-full bg-[#111111] text-white text-[12px] font-semibold">
                    1
                  </span>
                  <h2 className="text-[20px] font-semibold text-[#111111]">
                    Contact
                  </h2>
                </div>
                {(email.trim() || !editingContact) && (
                  <button
                    type="button"
                    onClick={() => setEditingContact((prev) => !prev)}
                    className="text-[13px] font-medium text-[#6B675F] underline hover:text-[#111111] transition-colors cursor-pointer"
                  >
                    {editingContact ? 'Done' : 'Edit'}
                  </button>
                )}
              </div>

              {editingContact ? (
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mt-6">
                  <div>
                    <label className={labelClass}>Email address</label>
                    <input
                      type="email"
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      placeholder="you@email.com"
                      required
                      className={inputClass}
                    />
                  </div>
                  <div>
                    <label className={labelClass}>Phone number</label>
                    <input
                      type="tel"
                      value={phone}
                      onChange={(e) => setPhone(e.target.value)}
                      placeholder="+1 (555) 201-4482"
                      className={inputClass}
                    />
                  </div>
                </div>
              ) : (
                <p className="text-[15px] text-[#6B675F] mt-4">
                  {email || 'Add your email address'}
                  {phone ? ` · ${phone}` : ''}
                </p>
              )}
            </div>

            {/* 2. Delivery Address */}
            <div className="bg-white rounded-[28px] p-7 sm:p-8 shadow-[0_8px_30px_rgb(0,0,0,0.04)]">
              <div className="flex items-center gap-3 mb-6">
                <span className="flex items-center justify-center w-6.5 h-6.5 rounded-full bg-[#111111] text-white text-[12px] font-semibold">
                  2
                </span>
                <h2 className="text-[20px] font-semibold text-[#111111]">
                  Delivery address
                </h2>
              </div>

              <div className="flex flex-col gap-5">
                <div>
                  <label className={labelClass}>Country / region</label>
                  <div className="relative">
                    <select
                      value={country}
                      onChange={(e) => setCountry(e.target.value)}
                      className={`${inputClass} appearance-none pr-11 cursor-pointer`}
                    >
                      <option value="United States">United States</option>
                      <option value="Canada">Canada</option>
                      <option value="United Kingdom">United Kingdom</option>
                      <option value="Denmark">Denmark</option>
                      <option value="Bangladesh">Bangladesh</option>
                    </select>
                    <FiChevronDown
                      size={18}
                      className="pointer-events-none absolute right-4 top-1/2 -translate-y-1/2 text-[#6B675F]"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className={labelClass}>First name</label>
                    <input
                      type="text"
                      value={firstName}
                      onChange={(e) => setFirstName(e.target.value)}
                      placeholder="First name"
                      required
                      className={inputClass}
                    />
                  </div>
                  <div>
                    <label className={labelClass}>Last name</label>
                    <input
                      type="text"
                      value={lastName}
                      onChange={(e) => setLastName(e.target.value)}
                      placeholder="Last name"
                      required
                      className={inputClass}
                    />
                  </div>
                </div>

                <div>
                  <label className={labelClass}>Address</label>
                  <input
                    type="text"
                    value={address}
                    onChange={(e) => setAddress(e.target.value)}
                    placeholder="Street address"
                    required
                    className={inputClass}
                  />
                </div>

                <div>
                  <label className={labelClass}>
                    Apartment, suite (optional)
                  </label>
                  <input
                    type="text"
                    value={apartment}
                    onChange={(e) => setApartment(e.target.value)}
                    placeholder="Apt, suite, floor"
                    className={inputClass}
                  />
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                  <div>
                    <label className={labelClass}>City</label>
                    <input
                      type="text"
                      value={city}
                      onChange={(e) => setCity(e.target.value)}
                      placeholder="City"
                      required
                      className={inputClass}
                    />
                  </div>
                  <div>
                    <label className={labelClass}>State</label>
                    <input
                      type="text"
                      value={stateRegion}
                      onChange={(e) => setStateRegion(e.target.value)}
                      placeholder="State"
                      className={inputClass}
                    />
                  </div>
                  <div>
                    <label className={labelClass}>ZIP code</label>
                    <input
                      type="text"
                      value={zip}
                      onChange={(e) => setZip(e.target.value)}
                      placeholder="ZIP"
                      required
                      className={inputClass}
                    />
                  </div>
                </div>
              </div>
            </div>

            {/* 3. Shipping Method */}
            <div className="bg-white rounded-[28px] p-7 sm:p-8 shadow-[0_8px_30px_rgb(0,0,0,0.04)]">
              <div className="flex items-center gap-3 mb-6">
                <span className="flex items-center justify-center w-6.5 h-6.5 rounded-full bg-[#111111] text-white text-[12px] font-semibold">
                  3
                </span>
                <h2 className="text-[20px] font-semibold text-[#111111]">
                  Shipping method
                </h2>
              </div>

              <div className="flex flex-col gap-3.5">
                <label
                  className={`flex items-center gap-4 rounded-2xl p-5 border-2 cursor-pointer transition-colors ${
                    shippingMethod === 'express'
                      ? 'border-[#111111] bg-white'
                      : 'border-[#EAE6DC] bg-white hover:border-[#CFCBC2]'
                  }`}
                >
                  <input
                    type="radio"
                    name="shipping"
                    checked={shippingMethod === 'express'}
                    onChange={() => setShippingMethod('express')}
                    className="sr-only"
                  />
                  <span
                    className={`flex items-center justify-center w-5 h-5 rounded-full border-2 shrink-0 ${
                      shippingMethod === 'express'
                        ? 'border-[#111111]'
                        : 'border-[#CFCBC2]'
                    }`}
                  >
                    {shippingMethod === 'express' && (
                      <span className="w-2.5 h-2.5 rounded-full bg-[#111111]" />
                    )}
                  </span>
                  <FiZap size={18} className="text-[#111111] shrink-0" />
                  <div className="flex-1">
                    <p className="text-[15px] font-semibold text-[#111111]">
                      Express delivery
                    </p>
                    <p className="text-[13px] text-[#6B675F]">
                      Arrives in 1–2 business days · tracked
                    </p>
                  </div>
                  <span className="text-[15px] font-semibold text-[#111111] shrink-0">
                    {unlockedFreeShipping ? 'Free' : '$12.00'}
                  </span>
                </label>

                <label
                  className={`flex items-center gap-4 rounded-2xl p-5 border-2 cursor-pointer transition-colors ${
                    shippingMethod === 'standard'
                      ? 'border-[#111111] bg-white'
                      : 'border-[#EAE6DC] bg-white hover:border-[#CFCBC2]'
                  }`}
                >
                  <input
                    type="radio"
                    name="shipping"
                    checked={shippingMethod === 'standard'}
                    onChange={() => setShippingMethod('standard')}
                    className="sr-only"
                  />
                  <span
                    className={`flex items-center justify-center w-5 h-5 rounded-full border-2 shrink-0 ${
                      shippingMethod === 'standard'
                        ? 'border-[#111111]'
                        : 'border-[#CFCBC2]'
                    }`}
                  >
                    {shippingMethod === 'standard' && (
                      <span className="w-2.5 h-2.5 rounded-full bg-[#111111]" />
                    )}
                  </span>
                  <FiTruck size={18} className="text-[#6B675F] shrink-0" />
                  <div className="flex-1">
                    <p className="text-[15px] font-semibold text-[#111111]">
                      Standard delivery
                    </p>
                    <p className="text-[13px] text-[#6B675F]">
                      3–5 business days · carbon neutral
                    </p>
                  </div>
                  <span className="text-[15px] font-semibold text-[#111111] shrink-0">
                    Free
                  </span>
                </label>
              </div>
            </div>

            {/* 4. Payment */}
            <div className="bg-white rounded-[28px] p-7 sm:p-8 shadow-[0_8px_30px_rgb(0,0,0,0.04)]">
              <div className="flex items-center gap-3 mb-6">
                <span className="flex items-center justify-center w-6.5 h-6.5 rounded-full bg-[#111111] text-white text-[12px] font-semibold">
                  4
                </span>
                <h2 className="text-[20px] font-semibold text-[#111111]">
                  Payment
                </h2>
              </div>

              {/* Payment method tabs */}
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5 mb-6">
                <button
                  type="button"
                  onClick={() => setPaymentTab('card')}
                  className={`flex items-center justify-center gap-2 rounded-2xl py-3 px-3 text-[14px] font-semibold transition-colors cursor-pointer ${
                    paymentTab === 'card'
                      ? 'bg-[#111111] text-white'
                      : 'bg-[#F4F1EA] text-[#111111] hover:bg-[#EAE5D8]'
                  }`}
                >
                  <FiCreditCard size={15} />
                  <span>Card</span>
                </button>
                <button
                  type="button"
                  onClick={() => setPaymentTab('klarna')}
                  className={`rounded-2xl py-3 px-3 text-[14px] font-semibold transition-colors cursor-pointer ${
                    paymentTab === 'klarna'
                      ? 'bg-[#111111] text-white'
                      : 'bg-[#F4F1EA] text-[#111111] hover:bg-[#EAE5D8]'
                  }`}
                >
                  Klarna · Pay in 4
                </button>
                <button
                  type="button"
                  onClick={() => setPaymentTab('paypal')}
                  className={`rounded-2xl py-3 px-3 text-[14px] font-semibold transition-colors cursor-pointer ${
                    paymentTab === 'paypal'
                      ? 'bg-[#111111] text-white'
                      : 'bg-[#F4F1EA] text-[#111111] hover:bg-[#EAE5D8]'
                  }`}
                >
                  PayPal
                </button>
              </div>

              {paymentTab === 'card' && (
                <div className="flex flex-col gap-5">
                  <div>
                    <label className={labelClass}>Card number</label>
                    <div className="flex items-center bg-white border border-[#111111] rounded-2xl px-4 py-3.5">
                      <input
                        type="text"
                        inputMode="numeric"
                        value={cardNumber}
                        onChange={(e) =>
                          setCardNumber(formatCardNumber(e.target.value))
                        }
                        placeholder="4242 4242 4242 4242"
                        required
                        className="flex-1 bg-transparent text-[15px] font-medium text-[#111111] placeholder:text-[#9A9488] outline-none tabular-nums"
                      />
                      <FiCreditCard size={18} className="text-[#6B675F] ml-2" />
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label className={labelClass}>Expiry date</label>
                      <input
                        type="text"
                        inputMode="numeric"
                        value={expiry}
                        onChange={(e) =>
                          setExpiry(formatExpiry(e.target.value))
                        }
                        placeholder="MM / YY"
                        required
                        className={`${inputClass} tabular-nums`}
                      />
                    </div>
                    <div>
                      <label className={labelClass}>Security code (CVC)</label>
                      <div className="flex items-center bg-[#F4F1EA] rounded-2xl px-4 py-3.5">
                        <input
                          type="password"
                          inputMode="numeric"
                          maxLength={4}
                          value={cvc}
                          onChange={(e) =>
                            setCvc(e.target.value.replace(/\D/g, ''))
                          }
                          placeholder="•••"
                          required
                          className="flex-1 bg-transparent text-[15px] font-medium text-[#111111] placeholder:text-[#9A9488] outline-none tabular-nums"
                        />
                        <FiInfo size={16} className="text-[#6B675F] ml-2" />
                      </div>
                    </div>
                  </div>

                  <div>
                    <label className={labelClass}>Name on card</label>
                    <input
                      type="text"
                      value={nameOnCard}
                      onChange={(e) => setNameOnCard(e.target.value)}
                      placeholder="Full name as on card"
                      required
                      className={inputClass}
                    />
                  </div>

                  {/* Billing checkbox */}
                  <label className="inline-flex items-center gap-3 cursor-pointer mt-1 w-fit">
                    <input
                      type="checkbox"
                      checked={sameAsDelivery}
                      onChange={(e) => setSameAsDelivery(e.target.checked)}
                      className="sr-only"
                    />
                    <span
                      className={`flex items-center justify-center w-5 h-5 rounded-md border transition-colors ${
                        sameAsDelivery
                          ? 'bg-[#111111] border-[#111111] text-[#D2F25C]'
                          : 'bg-white border-[#CFCBC2]'
                      }`}
                    >
                      {sameAsDelivery && <FiCheck size={13} />}
                    </span>
                    <span className="text-[14px] font-medium text-[#111111]">
                      Billing address same as delivery
                    </span>
                  </label>
                </div>
              )}

              {paymentTab === 'klarna' && (
                <div className="bg-[#F4F1EA] rounded-2xl p-5 text-[14px] text-[#6B675F] leading-relaxed">
                  Split your order into{' '}
                  <span className="font-semibold text-[#111111]">
                    4 interest-free payments of ${(total / 4).toFixed(2)}
                  </span>{' '}
                  charged every 2 weeks. You’ll complete setup after clicking
                  Pay below.
                </div>
              )}

              {paymentTab === 'paypal' && (
                <div className="bg-[#F4F1EA] rounded-2xl p-5 text-[14px] text-[#6B675F] leading-relaxed">
                  Click Pay below to securely review and complete your payment
                  with your{' '}
                  <span className="font-semibold text-[#111111]">PayPal</span>{' '}
                  account.
                </div>
              )}
            </div>

            {/* Pay button + legal note */}
            <div>
              <button
                type="submit"
                className="w-full flex items-center justify-center gap-2.5 bg-[#111111] text-white rounded-full py-4 px-8 text-[16px] font-semibold hover:bg-[#D8F352] hover:text-[#111111] transition-colors duration-300 ease-in-out cursor-pointer tabular-nums"
              >
                <FiLock size={16} />
                <span>Pay ${total.toFixed(2)}</span>
              </button>
              <p className="text-center text-[12px] text-[#6B675F] mt-4 leading-relaxed max-w-md mx-auto">
                By placing your order you agree to our Terms of Service and
                Privacy Policy. Payments are encrypted and processed securely.
              </p>
            </div>
          </div>

          {/* Right Column: Sticky Order Summary */}
          <aside className="lg:col-span-5 lg:sticky lg:top-6 bg-[#ECE8DF] rounded-[28px] p-7 sm:p-8 font-lume">
            <div className="flex items-center justify-between mb-6">
              <h2 className="text-[20px] font-semibold text-[#111111]">
                Your order
              </h2>
              <Link
                to="/cart"
                className="text-[13px] font-medium text-[#6B675F] underline hover:text-[#111111] transition-colors"
              >
                Edit bag
              </Link>
            </div>

            {/* Items list */}
            <div className="flex flex-col gap-5 pb-6 border-b border-[#DDD7CB]">
              {items.map((item) => (
                <div key={item.key} className="flex items-center gap-4">
                  <div
                    className="relative w-18 h-18 rounded-2xl shrink-0"
                    style={{ backgroundColor: item.imageBg }}
                  >
                    <Image
                      imageSrc={item.image}
                      imageAlt={item.title}
                      className="w-full h-full object-contain p-2 rounded-2xl"
                    />
                    <span className="absolute -top-1.5 -left-1.5 flex items-center justify-center min-w-5 h-5 px-1 rounded-full bg-[#111111] text-white text-[11px] font-semibold">
                      {item.quantity}
                    </span>
                  </div>

                  <div className="flex-1 min-w-0">
                    <p className="text-[15px] font-semibold text-[#111111] truncate">
                      {item.title}
                    </p>
                    <p className="text-[13px] text-[#6B675F]">
                      {item.color} · {item.size}
                    </p>
                  </div>

                  <p className="text-[15px] font-semibold text-[#111111] tabular-nums shrink-0">
                    ${(item.price * item.quantity).toFixed(2)}
                  </p>
                </div>
              ))}
            </div>

            {/* Promo code row */}
            <div className="py-5 border-b border-[#DDD7CB]">
              {promoCode && discountAmount > 0 ? (
                <div className="flex items-center justify-between gap-3 bg-white rounded-2xl px-4 py-3.5 border border-[#E2DDD2]">
                  <div className="flex items-center gap-2 text-[14px] font-semibold text-[#111111]">
                    <FiTag size={15} className="text-[#6B675F]" />
                    <span>
                      {promoCode} applied — {Math.round(discountRate * 100)}% off
                    </span>
                  </div>
                  <button
                    type="button"
                    onClick={() => setPromoCode('')}
                    className="text-[13px] font-medium text-[#6B675F] underline hover:text-[#111111] cursor-pointer"
                  >
                    Remove
                  </button>
                </div>
              ) : (
                <div>
                  <div className="flex items-center gap-2">
                    <div className="flex-1 flex items-center gap-2 bg-white rounded-2xl px-4 py-3 border border-[#E2DDD2]">
                      <FiTag size={14} className="text-[#6B675F]" />
                      <input
                        type="text"
                        value={promoInput}
                        onChange={(e) => {
                          setPromoInput(e.target.value)
                          setPromoError('')
                        }}
                        placeholder="Promo code (LUME15)"
                        className="w-full bg-transparent text-[14px] text-[#111111] uppercase placeholder:normal-case placeholder:text-[#9A9488] outline-none"
                      />
                    </div>
                    <button
                      type="button"
                      onClick={handleApplyPromo}
                      className="rounded-2xl bg-[#111111] text-white px-5 py-3 text-[13px] font-semibold hover:bg-[#D8F352] hover:text-[#111111] transition-colors cursor-pointer shrink-0"
                    >
                      Apply
                    </button>
                  </div>
                  {promoError && (
                    <p className="text-[12px] text-[#E5484D] mt-2">
                      {promoError}
                    </p>
                  )}
                </div>
              )}
            </div>

            {/* Totals breakdown */}
            <div className="flex flex-col gap-3.5 text-[14px] py-5 border-b border-[#DDD7CB]">
              <div className="flex items-center justify-between">
                <span className="text-[#6B675F]">Subtotal</span>
                <span className="font-semibold text-[#111111] tabular-nums">
                  ${subtotal.toFixed(2)}
                </span>
              </div>

              <div className="flex items-center justify-between">
                <span className="text-[#6B675F]">
                  {shippingMethod === 'express'
                    ? 'Express shipping'
                    : 'Standard shipping'}
                </span>
                <span
                  className={`font-semibold tabular-nums ${
                    shippingCost === 0 ? 'text-[#1A8F4C]' : 'text-[#111111]'
                  }`}
                >
                  {shippingCost === 0 ? 'Free' : `$${shippingCost.toFixed(2)}`}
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
                  <span className="text-[#6B675F]">Discount</span>
                  <span className="font-semibold text-[#1A8F4C] tabular-nums">
                    -${discountAmount.toFixed(2)}
                  </span>
                </div>
              )}
            </div>

            {/* Grand total */}
            <div className="flex items-end justify-between py-6">
              <div>
                <p className="text-[16px] font-semibold text-[#111111]">
                  Total
                </p>
                <p className="text-[12px] text-[#6B675F]">USD · incl. taxes</p>
              </div>
              <p className="font-instrument text-[46px] leading-none text-[#111111] tabular-nums">
                ${total.toFixed(2)}
              </p>
            </div>

            {/* lumé promise card */}
            <div className="bg-[#D2F25C] rounded-2xl px-5 py-4 flex items-center gap-3.5 text-[#111111]">
              <FiShield size={22} className="shrink-0" />
              <div>
                <p className="text-[14px] font-semibold">lumé promise</p>
                <p className="text-[13px] text-[#111111]/85">
                  Free returns within 30 days & 2-year warranty
                </p>
              </div>
            </div>
          </aside>
        </form>
      </Container>
    </section>
  )
}

export default Checkout
