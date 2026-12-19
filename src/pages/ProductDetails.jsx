import React, { useEffect, useState } from 'react'
import { Link, useParams } from 'react-router-dom'
import {
  FiCheck,
  FiMinus,
  FiPlus,
  FiRefreshCw,
  FiShoppingBag,
  FiTruck,
  FiUpload,
  FiX,
  FiZoomIn,
} from 'react-icons/fi'
import { FaHeart, FaRegHeart, FaStar } from 'react-icons/fa'
import Container from '../components/Container'
import Flex from '../components/Flex'
import Image from '../components/common/Image'
import Breadcrumb from '../components/common/Breadcrumb'
import StarRating from '../components/common/StarRating'
import Reveal from '../components/common/Reveal'
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from '../components/ui/accordion'
import MayLike from '../layouts/MayLike'
import useCartStore from '../store/useCartStore'
import { fetchProductById } from '../services/productsApi'

const formatTitle = (title = '') => {
  const words = title.trim().split(' ')
  if (words.length <= 1) return title
  const last = words.pop()
  return (
    <>
      {words.join(' ')} <span className="italic">{last}</span>
    </>
  )
}

const formatDate = (dateStr) => {
  if (!dateStr) return 'Recently'
  const date = new Date(dateStr)
  if (Number.isNaN(date.getTime())) return 'Recently'
  return date.toLocaleDateString('en-US', {
    month: 'short',
    day: 'numeric',
    year: 'numeric',
  })
}

const ProductDetails = () => {
  const { id } = useParams()
  const addToCart = useCartStore((state) => state.addToCart)
  const [product, setProduct] = useState(null)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState(null)
  const [retryKey, setRetryKey] = useState(0)

  // Interactive selections
  const [activeImageIndex, setActiveImageIndex] = useState(0)
  const [selectedColorIndex, setSelectedColorIndex] = useState(0)
  const [selectedSize, setSelectedSize] = useState('')
  const [quantity, setQuantity] = useState(1)
  const [liked, setLiked] = useState(false)
  const [copied, setCopied] = useState(false)
  const [zoomOpen, setZoomOpen] = useState(false)
  const [addedToBag, setAddedToBag] = useState(false)

  // Reviews
  const [extraReviews, setExtraReviews] = useState([])
  const [showReviewForm, setShowReviewForm] = useState(false)
  const [reviewName, setReviewName] = useState('')
  const [reviewRating, setReviewRating] = useState(5)
  const [reviewComment, setReviewComment] = useState('')

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'smooth' })
  }, [id])

  useEffect(() => {
    const controller = new AbortController()

    const loadProduct = async () => {
      setLoading(true)
      setError(null)
      try {
        const item = await fetchProductById(id, { signal: controller.signal })
        setProduct(item)
        setActiveImageIndex(0)
        setSelectedColorIndex(0)
        setSelectedSize(item.sizes?.[0] || 'Standard')
        setQuantity(1)
        setExtraReviews([])
        setShowReviewForm(false)
      } catch (err) {
        if (err.name !== 'AbortError') {
          setError(err.message || 'Could not load this product.')
        }
      } finally {
        if (!controller.signal.aborted) {
          setLoading(false)
        }
      }
    }

    loadProduct()
    return () => controller.abort()
  }, [id, retryKey])

  const handleShare = () => {
    if (navigator.clipboard) {
      navigator.clipboard.writeText(window.location.href).catch(() => {})
    }
    setCopied(true)
    setTimeout(() => setCopied(false), 1800)
  }

  const handleAddToBag = () => {
    if (!product) return
    addToCart(product, {
      color: activeColorName,
      size: selectedSize,
      quantity,
    })
    setAddedToBag(true)
    setTimeout(() => setAddedToBag(false), 2000)
  }

  const handleSubmitReview = (e) => {
    e.preventDefault()
    if (!reviewName.trim() || !reviewComment.trim()) return
    setExtraReviews((prev) => [
      {
        reviewerName: reviewName.trim(),
        rating: reviewRating,
        comment: reviewComment.trim(),
        date: new Date().toISOString(),
      },
      ...prev,
    ])
    setReviewName('')
    setReviewRating(5)
    setReviewComment('')
    setShowReviewForm(false)
  }

  if (loading) {
    return (
      <section className="bg-[#F4F1EA] pt-6 pb-20">
        <Container>
          <div className="h-4 w-56 rounded-full bg-[#E5E0D5] animate-pulse mb-6" />
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10">
            <div className="lg:col-span-7 flex gap-4">
              <div className="hidden sm:flex flex-col gap-3 w-20">
                {[1, 2, 3, 4].map((n) => (
                  <div
                    key={n}
                    className="aspect-square rounded-2xl bg-[#E5E0D5] animate-pulse"
                  />
                ))}
              </div>
              <div className="flex-1 aspect-[4/4.3] rounded-4xl bg-[#E5E0D5] animate-pulse" />
            </div>
            <div className="lg:col-span-5 flex flex-col gap-5 animate-pulse">
              <div className="h-4 w-40 rounded-full bg-[#E5E0D5]" />
              <div className="h-14 w-3/4 rounded-2xl bg-[#E5E0D5]" />
              <div className="h-8 w-44 rounded-full bg-[#E5E0D5]" />
              <div className="h-20 w-full rounded-2xl bg-[#E5E0D5]" />
              <div className="h-12 w-full rounded-full bg-[#E5E0D5]" />
              <div className="h-12 w-full rounded-full bg-[#E5E0D5]" />
            </div>
          </div>
        </Container>
      </section>
    )
  }

  if (error || !product) {
    return (
      <section className="bg-[#F4F1EA] py-20">
        <Container>
          <div className="bg-white rounded-3xl p-12 text-center shadow-[0_8px_30px_rgb(0,0,0,0.04)] max-w-xl mx-auto">
            <h1 className="font-instrument text-[44px] text-[#111111] mb-3">
              Product not found
            </h1>
            <p className="font-lume text-[15px] text-[#6B675F] mb-6">
              {error || 'This product may have been removed.'}
            </p>
            <div className="flex items-center justify-center gap-3">
              <button
                type="button"
                onClick={() => setRetryKey((prev) => prev + 1)}
                className="rounded-full bg-white border border-[#E2DDD2] text-[#111111] px-6 py-2.5 font-lume font-medium text-[14px] hover:bg-[#111111] hover:text-white transition-colors cursor-pointer"
              >
                Try again
              </button>
              <Link
                to="/shop"
                className="rounded-full bg-[#111111] text-white px-6 py-2.5 font-lume font-medium text-[14px] hover:bg-[#D8F352] hover:text-[#111111] transition-colors"
              >
                Back to Shop
              </Link>
            </div>
          </div>
        </Container>
      </section>
    )
  }

  const allReviews = [...extraReviews, ...(product.reviewsList || [])]
  const averageRating =
    allReviews.length > 0
      ? (
          allReviews.reduce((sum, r) => sum + Number(r.rating || 0), 0) /
          allReviews.length
        ).toFixed(1)
      : product.rating || '0.0'

  const ratingCounts = [5, 4, 3, 2, 1].map((star) => {
    const count = allReviews.filter((r) => Math.round(r.rating) === star).length
    const percent =
      allReviews.length > 0 ? Math.round((count / allReviews.length) * 100) : 0
    return { star, count, percent }
  })

  const activeImage = product.images[activeImageIndex] || product.image
  const secondImage = product.images[1] || product.image
  const activeColorName =
    product.colorNames[selectedColorIndex] || product.colorNames[0] || 'Default'
  const totalPrice = (product.rawPrice * quantity).toFixed(2)
  const dimensionText = product.dimensions
    ? `${product.dimensions.width} × ${product.dimensions.height} × ${product.dimensions.depth} cm`
    : null

  const breadcrumbItems = [
    { label: 'Home', to: '/' },
    { label: 'Shop', to: '/shop' },
    {
      label: product.category,
      to: `/shop?category=${encodeURIComponent(product.category)}`,
    },
    { label: product.title },
  ]

  return (
    <>
      <section className="bg-[#F4F1EA] pt-6 pb-16">
        <Container>
          {/* Breadcrumbs */}
          <Breadcrumb items={breadcrumbItems} className="mb-6" />

          {/* Hero Product Split */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
            {/* Left: Image Gallery */}
            <div className="lg:col-span-7 flex flex-col-reverse sm:flex-row gap-4">
              {/* Vertical thumbnails */}
              {product.images.length > 1 && (
                <div className="flex sm:flex-col gap-3 overflow-x-auto sm:w-20 shrink-0">
                  {product.images.map((img, idx) => (
                    <button
                      key={idx}
                      type="button"
                      onClick={() => setActiveImageIndex(idx)}
                      className={`w-20 h-20 rounded-2xl overflow-hidden shrink-0 border-2 transition-all cursor-pointer ${
                        activeImageIndex === idx
                          ? 'border-[#111111]'
                          : 'border-transparent opacity-70 hover:opacity-100'
                      }`}
                      style={{ backgroundColor: product.imageBg }}
                    >
                      <Image
                        imageSrc={img}
                        imageAlt={`${product.title} view ${idx + 1}`}
                        className="w-full h-full object-contain p-1.5"
                      />
                    </button>
                  ))}
                </div>
              )}

              {/* Main image stage */}
              <div
                onClick={() => setZoomOpen(true)}
                role="button"
                tabIndex={0}
                onKeyDown={(e) => {
                  if (e.key === 'Enter' || e.key === ' ') setZoomOpen(true)
                }}
                aria-label="Open product image lightbox"
                className="relative flex-1 aspect-[4/4.3] rounded-4xl overflow-hidden cursor-zoom-in"
                style={{ backgroundColor: product.imageBg }}
              >
                <Image
                  imageSrc={activeImage}
                  imageAlt={product.title}
                  className="w-full h-full object-contain p-8"
                />

                {/* Badge */}
                {product.badgeText && (
                  <span
                    className={`absolute top-5 left-5 rounded-full px-4 py-1.5 font-lume font-medium text-[13px] leading-none ${
                      product.badgeVariant === 'sale'
                        ? 'bg-[#E5484D] text-white'
                        : 'bg-[#D2F25C] text-[#111111]'
                    }`}
                  >
                    {product.badgeText}
                  </span>
                )}

                {/* Zoom button */}
                <button
                  type="button"
                  onClick={(e) => {
                    e.stopPropagation()
                    setZoomOpen(true)
                  }}
                  aria-label="Zoom product image"
                  className="absolute top-5 right-5 flex items-center justify-center w-10 h-10 bg-white rounded-full text-[#111111] shadow-[0_4px_14px_rgba(0,0,0,0.06)] hover:bg-black hover:text-white transition-colors ease-in-out duration-400 cursor-pointer"
                >
                  <FiZoomIn size={17} />
                </button>

                {/* Pagination dots */}
                {product.images.length > 1 && (
                  <div
                    onClick={(e) => e.stopPropagation()}
                    className="absolute bottom-5 left-1/2 -translate-x-1/2 flex items-center gap-2 bg-white/80 backdrop-blur-md border border-white rounded-full px-3.5 py-2"
                  >
                    {product.images.map((_, idx) => (
                      <button
                        key={idx}
                        type="button"
                        onClick={() => setActiveImageIndex(idx)}
                        aria-label={`View image ${idx + 1}`}
                        className={`h-2 rounded-full transition-all cursor-pointer ${
                          activeImageIndex === idx
                            ? 'w-5 bg-[#111111]'
                            : 'w-2 bg-[#B8B2A6]'
                        }`}
                      />
                    ))}
                  </div>
                )}
              </div>
            </div>

            {/* Right: Purchase Panel */}
            <div className="lg:col-span-5 font-lume">
              {/* Rating anchor */}
              <a
                href="#reviews"
                className="inline-flex items-center gap-2.5 text-[14px] text-[#6B675F] hover:text-[#111111] transition-colors mb-3"
              >
                <StarRating rating={averageRating} size={13} />
                <span className="underline">
                  {averageRating} · {allReviews.length} reviews
                </span>
              </a>

              {/* Title + Share / Wishlist */}
              <div className="flex items-start justify-between gap-4 mb-3">
                <h1 className="font-instrument text-[40px] sm:text-[48px] lg:text-[58px] leading-[1.02] text-[#111111]">
                  {formatTitle(product.title)}
                </h1>

                <div className="flex items-center gap-2 shrink-0 pt-2">
                  <button
                    type="button"
                    onClick={handleShare}
                    aria-label="Share product link"
                    title={copied ? 'Copied!' : 'Share'}
                    className="flex items-center justify-center w-10 h-10 bg-white rounded-full text-[#111111] border border-[#E2DDD2] hover:bg-black hover:text-white transition-colors ease-in-out duration-400 cursor-pointer"
                  >
                    {copied ? <FiCheck size={16} /> : <FiUpload size={16} />}
                  </button>
                  <button
                    type="button"
                    onClick={() => setLiked(!liked)}
                    aria-label="Toggle wishlist"
                    className="flex items-center justify-center w-10 h-10 bg-white rounded-full text-[#111111] border border-[#E2DDD2] hover:bg-black hover:text-white transition-colors ease-in-out duration-400 cursor-pointer"
                  >
                    {liked ? (
                      <FaHeart className="text-[15px] text-[#E5484D]" />
                    ) : (
                      <FaRegHeart className="text-[15px]" />
                    )}
                  </button>
                </div>
              </div>

              {/* Price row */}
              <div className="flex items-center gap-3 flex-wrap mb-4">
                <span className="font-semibold text-[26px] text-[#111111]">
                  ${product.rawPrice.toFixed(2)}
                </span>
                {product.hasDiscount && (
                  <>
                    <span className="text-[18px] text-[#9A9488] line-through">
                      ${product.originalPrice}
                    </span>
                    <span className="rounded-full bg-[#D2F25C] text-[#111111] px-3 py-1 text-[12px] font-semibold">
                      You save ${product.savings}
                    </span>
                  </>
                )}
              </div>

              {/* Description */}
              <p className="text-[15px] leading-relaxed text-[#6B675F] mb-6">
                {product.description}
              </p>

              {/* Color selector */}
              {product.swatches.length > 0 && (
                <div className="mb-5">
                  <p className="text-[13px] text-[#6B675F] mb-2.5">
                    Color:{' '}
                    <span className="font-semibold text-[#111111]">
                      {activeColorName}
                    </span>
                  </p>
                  <div className="flex items-center gap-3">
                    {product.swatches.map((color, idx) => (
                      <button
                        key={`${color}-${idx}`}
                        type="button"
                        onClick={() => setSelectedColorIndex(idx)}
                        aria-label={`Select color ${product.colorNames[idx]}`}
                        className={`w-8 h-8 rounded-full cursor-pointer transition-all ${
                          color.toUpperCase() === '#F7F6F2'
                            ? 'border border-[#D6D0C4]'
                            : ''
                        } ${
                          selectedColorIndex === idx
                            ? 'ring-2 ring-[#111111] ring-offset-2 ring-offset-[#F4F1EA]'
                            : 'hover:scale-105'
                        }`}
                        style={{ backgroundColor: color }}
                      />
                    ))}
                  </div>
                </div>
              )}

              {/* Size selector */}
              {product.sizes.length > 0 && (
                <div className="mb-6">
                  <div className="flex items-center justify-between mb-2.5">
                    <p className="text-[13px] text-[#6B675F]">
                      Size:{' '}
                      <span className="font-semibold text-[#111111]">
                        {selectedSize}
                      </span>
                    </p>
                    <span className="text-[13px] text-[#6B675F] underline cursor-pointer hover:text-[#111111]">
                      Size guide
                    </span>
                  </div>
                  <div className="grid grid-cols-3 gap-2.5">
                    {product.sizes.map((size) => {
                      const active = selectedSize === size
                      return (
                        <button
                          key={size}
                          type="button"
                          onClick={() => setSelectedSize(size)}
                          className={`rounded-2xl py-3 px-4 text-[14px] font-semibold border transition-colors duration-200 cursor-pointer ${
                            active
                              ? 'bg-[#111111] text-white border-[#111111]'
                              : 'bg-white text-[#111111] border-[#E2DDD2] hover:border-[#111111]'
                          }`}
                        >
                          {size}
                        </button>
                      )
                    })}
                  </div>
                </div>
              )}

              {/* Quantity + Add to bag */}
              <div className="flex flex-wrap sm:flex-nowrap items-center gap-3 mb-3">
                <div className="flex items-center bg-white border border-[#E2DDD2] rounded-full px-2 py-1.5 shrink-0">
                  <button
                    type="button"
                    onClick={() => setQuantity((q) => Math.max(1, q - 1))}
                    aria-label="Decrease quantity"
                    className="flex items-center justify-center w-9 h-9 rounded-full text-[#111111] hover:bg-[#F4F1EA] transition-colors cursor-pointer"
                  >
                    <FiMinus size={15} />
                  </button>
                  <span className="w-8 text-center font-semibold text-[15px] text-[#111111]">
                    {quantity}
                  </span>
                  <button
                    type="button"
                    onClick={() =>
                      setQuantity((q) =>
                        Math.min(product.stock > 0 ? product.stock : 99, q + 1)
                      )
                    }
                    aria-label="Increase quantity"
                    className="flex items-center justify-center w-9 h-9 rounded-full text-[#111111] hover:bg-[#F4F1EA] transition-colors cursor-pointer"
                  >
                    <FiPlus size={15} />
                  </button>
                </div>

                <button
                  type="button"
                  disabled={!product.inStock}
                  onClick={handleAddToBag}
                  className="flex-1 min-w-[200px] flex items-center justify-center gap-2 bg-[#111111] text-white rounded-full py-3.5 px-6 text-[15px] font-semibold hover:bg-[#D8F352] hover:text-[#111111] transition-colors duration-300 ease-in-out cursor-pointer disabled:opacity-40 disabled:cursor-not-allowed"
                >
                  {addedToBag ? (
                    <>
                      <FiCheck size={17} />
                      <span>Added to bag</span>
                    </>
                  ) : (
                    <>
                      <FiShoppingBag size={17} />
                      <span>Add to bag — ${totalPrice}</span>
                    </>
                  )}
                </button>
              </div>

              {/* Express Pay CTA */}
              <button
                type="button"
                disabled={!product.inStock}
                className="w-full bg-[#D2F25C] text-[#111111] rounded-full py-3.5 px-6 text-[15px] font-semibold hover:bg-[#111111] hover:text-[#D2F25C] transition-colors duration-300 ease-in-out cursor-pointer mb-4 disabled:opacity-40 disabled:cursor-not-allowed"
              >
                Buy now with Apple Pay
              </button>

              {/* Stock indicator */}
              <div className="flex items-center gap-2 text-[13px] text-[#6B675F] mb-5">
                <span
                  className={`w-2 h-2 rounded-full ${
                    product.inStock ? 'bg-[#34A853]' : 'bg-[#E5484D]'
                  }`}
                />
                <span>
                  {product.inStock
                    ? `${product.availabilityStatus} — ${product.stock} left in ${activeColorName}`
                    : 'Currently out of stock'}
                </span>
              </div>

              {/* Shipping & Returns card */}
              <div className="bg-white border border-[#E2DDD2] rounded-3xl overflow-hidden mb-5">
                <div className="flex items-center gap-3.5 p-4 border-b border-[#E2DDD2]">
                  <div className="flex items-center justify-center w-10 h-10 rounded-xl bg-[#F4F1EA] text-[#111111] shrink-0">
                    <FiTruck size={18} />
                  </div>
                  <div>
                    <p className="text-[14px] font-semibold text-[#111111]">
                      {product.shippingInformation}
                    </p>
                    <p className="text-[12px] text-[#6B675F]">
                      Free shipping on orders over $75 · Express available
                    </p>
                  </div>
                </div>
                <div className="flex items-center gap-3.5 p-4">
                  <div className="flex items-center justify-center w-10 h-10 rounded-xl bg-[#F4F1EA] text-[#111111] shrink-0">
                    <FiRefreshCw size={17} />
                  </div>
                  <div>
                    <p className="text-[14px] font-semibold text-[#111111]">
                      {product.returnPolicy}
                    </p>
                    <p className="text-[12px] text-[#6B675F]">
                      Easy drop-off or home pickup
                    </p>
                  </div>
                </div>
              </div>

              {/* shadcn Accordion */}
              <Accordion type="single" collapsible defaultValue="details">
                <AccordionItem value="details">
                  <AccordionTrigger icon="plus">
                    Details & materials
                  </AccordionTrigger>
                  <AccordionContent>
                    <ul className="flex flex-col gap-2 text-[14px] text-[#6B675F]">
                      <li className="flex items-center gap-2">
                        <FiCheck size={14} className="text-[#111111]" />
                        <span>Brand: {product.brand}</span>
                      </li>
                      <li className="flex items-center gap-2">
                        <FiCheck size={14} className="text-[#111111]" />
                        <span>Material: {product.material}</span>
                      </li>
                      {dimensionText && (
                        <li className="flex items-center gap-2">
                          <FiCheck size={14} className="text-[#111111]" />
                          <span>Dimensions: {dimensionText}</span>
                        </li>
                      )}
                      {product.weight && (
                        <li className="flex items-center gap-2">
                          <FiCheck size={14} className="text-[#111111]" />
                          <span>Weight: {product.weight} g</span>
                        </li>
                      )}
                      <li className="flex items-center gap-2">
                        <FiCheck size={14} className="text-[#111111]" />
                        <span>Warranty: {product.warrantyInformation}</span>
                      </li>
                      <li className="flex items-center gap-2">
                        <FiCheck size={14} className="text-[#111111]" />
                        <span>SKU: {product.sku}</span>
                      </li>
                    </ul>
                  </AccordionContent>
                </AccordionItem>

                <AccordionItem value="shipping">
                  <AccordionTrigger icon="plus">
                    Shipping & returns
                  </AccordionTrigger>
                  <AccordionContent>
                    <p className="text-[14px] text-[#6B675F] leading-relaxed">
                      {product.shippingInformation}. All orders over $75 qualify
                      for complimentary carbon-neutral delivery.{' '}
                      {product.returnPolicy} in unused condition.
                    </p>
                  </AccordionContent>
                </AccordionItem>

                <AccordionItem value="care">
                  <AccordionTrigger icon="plus">Care guide</AccordionTrigger>
                  <AccordionContent>
                    <p className="text-[14px] text-[#6B675F] leading-relaxed">
                      Store in a cool, dry place away from direct sunlight. Wipe
                      clean with a soft dry cloth and avoid harsh chemicals to
                      preserve the finish over time.
                    </p>
                  </AccordionContent>
                </AccordionItem>
              </Accordion>
            </div>
          </div>
        </Container>
      </section>

      {/* Editorial Bento Showcase */}
      <section className="bg-[#F4F1EA] py-14">
        <Container>
          <p className="uppercase font-lume font-semibold text-[#6B675F] text-[13px] tracking-wide mb-2">
            Designed for real life
          </p>
          <h2 className="font-instrument text-[52px] sm:text-[64px] leading-none tracking-[-1px] text-[#111111] mb-8">
            Made to be carried <span className="italic">everywhere</span>
          </h2>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-5">
            {/* Tall left image */}
            <div
              onClick={() => setZoomOpen(true)}
              className="lg:col-span-5 rounded-[32px] overflow-hidden min-h-[380px] lg:min-h-[500px] cursor-zoom-in"
              style={{ backgroundColor: product.imageBg }}
            >
              <Image
                imageSrc={product.image}
                imageAlt={product.title}
                className="w-full h-full object-contain p-4"
              />
            </div>

            {/* Right stacked Bento */}
            <div className="lg:col-span-7 flex flex-col gap-5">
              <div
                onClick={() => setZoomOpen(true)}
                className="rounded-[32px] overflow-hidden bg-[#EAE6DC] h-64 sm:h-72 cursor-zoom-in"
              >
                <Image
                  imageSrc={secondImage}
                  imageAlt={`${product.title} detail`}
                  className="w-full h-full object-contain scale-[1.45]"
                />
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-3 gap-5 flex-1">
                <div className="bg-[#D2F25C] rounded-[28px] p-7 min-h-[210px] flex flex-col justify-between text-[#111111]">
                  <p className="font-instrument text-[56px] sm:text-[62px] tracking-[-1.5px] leading-none">
                    {product.weight ? `${product.weight}g` : 'Light'}
                  </p>
                  <p className="font-lume text-[15px] font-semibold leading-snug text-[#111111] mt-6">
                    Thoughtfully balanced everyday weight
                  </p>
                </div>

                <div className="bg-[#111111] rounded-[28px] p-7 min-h-[210px] flex flex-col justify-between text-white">
                  <p className="font-instrument text-[56px] sm:text-[62px] tracking-[-1.5px] leading-none">
                    {averageRating}
                    <span className="text-[38px] ml-0.5">★</span>
                  </p>
                  <p className="font-lume text-[15px] font-semibold leading-snug text-white mt-6">
                    {product.warrantyInformation}
                  </p>
                </div>

                <div className="bg-white border border-[#E2DDD2] rounded-[28px] p-7 min-h-[210px] flex flex-col justify-between text-[#111111]">
                  <p className="font-instrument text-[62px] leading-none">∞</p>
                  <p className="font-lume text-[15px] font-semibold leading-snug text-[#111111] mt-6">
                    {product.returnPolicy}
                  </p>
                </div>
              </div>
            </div>
          </div>
        </Container>
      </section>

      {/* Customer Reviews */}
      <section id="reviews" className="bg-[#F4F1EA] py-14">
        <Container>
          <Flex className="justify-between items-end gap-4 flex-wrap mb-8">
            <h2 className="font-instrument text-[48px] sm:text-[64px] leading-none text-[#111111]">
              What customers <span className="italic">say</span>
            </h2>
            <button
              type="button"
              onClick={() => setShowReviewForm((prev) => !prev)}
              className="rounded-full bg-white border border-[#E2DDD2] text-[#111111] px-5 py-2.5 font-lume font-medium text-[14px] hover:bg-[#111111] hover:text-white hover:border-[#111111] transition-colors duration-300 cursor-pointer"
            >
              {showReviewForm ? 'Cancel' : 'Write a review'}
            </button>
          </Flex>

          {/* Inline review form */}
          {showReviewForm && (
            <form
              onSubmit={handleSubmitReview}
              className="bg-white rounded-3xl border border-[#E2DDD2] p-6 mb-8 font-lume"
            >
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-4">
                <input
                  type="text"
                  placeholder="Your name"
                  value={reviewName}
                  onChange={(e) => setReviewName(e.target.value)}
                  required
                  className="bg-[#F4F1EA] rounded-2xl px-4 py-3 text-[14px] text-[#111111] focus:outline-none"
                />
                <div className="flex items-center gap-2 bg-[#F4F1EA] rounded-2xl px-4 py-3">
                  <span className="text-[14px] text-[#6B675F] mr-2">
                    Rating:
                  </span>
                  {[1, 2, 3, 4, 5].map((star) => (
                    <button
                      key={star}
                      type="button"
                      onClick={() => setReviewRating(star)}
                      className="cursor-pointer"
                    >
                      <FaStar
                        className={`text-[16px] ${
                          star <= reviewRating
                            ? 'text-[#111111]'
                            : 'text-[#CFCBC2]'
                        }`}
                      />
                    </button>
                  ))}
                </div>
              </div>
              <textarea
                rows={3}
                placeholder="Share your thoughts on this product..."
                value={reviewComment}
                onChange={(e) => setReviewComment(e.target.value)}
                required
                className="w-full bg-[#F4F1EA] rounded-2xl px-4 py-3 text-[14px] text-[#111111] focus:outline-none mb-4"
              />
              <button
                type="submit"
                className="rounded-full bg-[#111111] text-white px-6 py-2.5 text-[14px] font-medium hover:bg-[#D8F352] hover:text-[#111111] transition-colors cursor-pointer"
              >
                Submit review
              </button>
            </form>
          )}

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 items-start">
            {/* Summary card */}
            <div className="bg-white rounded-[28px] p-7 shadow-[0_8px_30px_rgb(0,0,0,0.04)] font-lume">
              <p className="font-instrument text-[76px] leading-none tracking-[-2px] text-[#111111] mb-2">
                {averageRating}
              </p>
              <StarRating rating={averageRating} size={14} className="mb-2" />
              <p className="text-[13px] text-[#6B675F] mb-6">
                Based on {allReviews.length} verified reviews
              </p>

              <div className="flex flex-col gap-2.5">
                {ratingCounts.map(({ star, percent }) => (
                  <div
                    key={star}
                    className="flex items-center gap-2.5 text-[13px] text-[#6B675F]"
                  >
                    <span className="w-6 shrink-0 flex items-center gap-1">
                      {star} <FaStar className="text-[10px] text-[#111111]" />
                    </span>
                    <div className="flex-1 h-1.5 rounded-full bg-[#EAE6DC] overflow-hidden">
                      <div
                        className="h-full bg-[#111111] rounded-full"
                        style={{ width: `${percent}%` }}
                      />
                    </div>
                    <span className="w-9 text-right shrink-0">{percent}%</span>
                  </div>
                ))}
              </div>
            </div>

            {/* Individual review cards (2 side-by-side to match Figma row) */}
            {allReviews.slice(0, 2).map((review, idx) => (
              <div
                key={`${review.reviewerName}-${idx}`}
                className="bg-white rounded-[28px] p-7 shadow-[0_8px_30px_rgb(0,0,0,0.04)] flex flex-col justify-between font-lume"
              >
                <div>
                  <div className="flex items-center justify-between mb-4">
                    <StarRating rating={review.rating} size={13} />
                    <span className="text-[12px] text-[#9A9488]">
                      {formatDate(review.date)}
                    </span>
                  </div>
                  <p className="text-[20px] font-semibold leading-snug text-[#111111] mb-2">
                    “{review.comment}”
                  </p>
                  <p className="text-[14px] leading-relaxed text-[#6B675F] mb-6">
                    Reviewed {product.title} — rated {review.rating} out of 5 stars.
                  </p>
                </div>

                <div className="flex items-center gap-3">
                  <div className="flex items-center justify-center w-10 h-10 rounded-full bg-[#EAE4D9] font-semibold text-[13px] text-[#111111]">
                    {(review.reviewerName || 'U').charAt(0).toUpperCase()}
                  </div>
                  <div>
                    <p className="text-[14px] font-semibold text-[#111111]">
                      {review.reviewerName}
                    </p>
                    <p className="text-[12px] text-[#6B675F]">
                      Verified buyer · {activeColorName}, {selectedSize}
                    </p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </Container>
      </section>

      {/* You may also like (Swiper slider) */}
      <Reveal>
        <MayLike currentProductId={product.id} />
      </Reveal>

      {/* Zoom Modal */}
      {zoomOpen && (
        <div
          onClick={() => setZoomOpen(false)}
          className="fixed inset-0 z-50 bg-black/75 backdrop-blur-sm flex items-center justify-center p-6"
        >
          <button
            type="button"
            onClick={() => setZoomOpen(false)}
            aria-label="Close zoom preview"
            className="absolute top-6 right-6 flex items-center justify-center w-11 h-11 rounded-full bg-white text-[#111111] hover:bg-[#D2F25C] transition-colors cursor-pointer"
          >
            <FiX size={20} />
          </button>
          <div
            onClick={(e) => e.stopPropagation()}
            className="max-w-3xl w-full max-h-[85vh] rounded-4xl overflow-hidden bg-[#F4F1EA] p-6"
          >
            <Image
              imageSrc={activeImage}
              imageAlt={product.title}
              className="w-full max-h-[75vh] object-contain"
            />
          </div>
        </div>
      )}
    </>
  )
}

export default ProductDetails
