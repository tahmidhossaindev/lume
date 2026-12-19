import React, { useEffect, useRef, useState } from 'react'
import { FiArrowLeft, FiArrowRight } from 'react-icons/fi'
import { Swiper, SwiperSlide } from 'swiper/react'
import { Autoplay } from 'swiper/modules'
import 'swiper/css'
import Container from '../components/Container'
import Flex from '../components/Flex'
import Products from '../components/common/Products'
import useCartStore from '../store/useCartStore'
import { fetchProducts } from '../services/productsApi'

const MayLike = ({ currentProductId }) => {
  const addToCart = useCartStore((state) => state.addToCart)
  const swiperRef = useRef(null)
  const [products, setProducts] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState(null)
  const [retryKey, setRetryKey] = useState(0)

  useEffect(() => {
    const controller = new AbortController()

    const loadProducts = async () => {
      setLoading(true)
      setError(null)
      try {
        const items = await fetchProducts({
          limit: 12,
          skip: 4,
          signal: controller.signal,
        })
        const filtered = items.filter(
          (item) => String(item.id) !== String(currentProductId)
        )
        setProducts(filtered)
      } catch (err) {
        if (err.name !== 'AbortError') {
          setError(err.message || 'Could not load recommendations right now.')
        }
      } finally {
        if (!controller.signal.aborted) {
          setLoading(false)
        }
      }
    }

    loadProducts()
    return () => controller.abort()
  }, [currentProductId, retryKey])

  return (
    <section className="bg-[#F4F1EA] pt-8 pb-24">
      <Container>
        {/* heading */}
        <div className="mb-10">
          <Flex className="justify-between items-end gap-6 flex-wrap">
            <h2 className="font-instrument text-[42px] sm:text-[54px] lg:text-[64px] leading-none text-[#111111]">
              You may <span className="italic">also like</span>
            </h2>

            <div className="flex items-center gap-x-2">
              <button
                type="button"
                onClick={() => swiperRef.current?.slidePrev()}
                disabled={loading || products.length <= 4}
                aria-label="Previous products"
                className="flex items-center justify-center w-11 h-11 rounded-full bg-white text-[#111111] border border-[#E2DDD2] hover:bg-[#111111] hover:text-[#D8F352] hover:border-[#111111] transition-colors duration-300 ease-in-out cursor-pointer disabled:opacity-40 disabled:cursor-not-allowed"
              >
                <FiArrowLeft size={18} />
              </button>
              <button
                type="button"
                onClick={() => swiperRef.current?.slideNext()}
                disabled={loading || products.length <= 4}
                aria-label="Next products"
                className="flex items-center justify-center w-11 h-11 rounded-full bg-[#111111] text-[#D8F352] hover:bg-[#D8F352] hover:text-[#111111] transition-colors duration-300 ease-in-out cursor-pointer disabled:opacity-40 disabled:cursor-not-allowed"
              >
                <FiArrowRight size={18} />
              </button>
            </div>
          </Flex>
        </div>

        {/* loading skeleton */}
        {loading && (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {[1, 2, 3, 4].map((n) => (
              <div key={n} className="animate-pulse flex flex-col">
                <div className="w-full aspect-[4/4.3] rounded-[28px] bg-[#E5E0D5]" />
                <div className="mt-4 flex flex-col gap-y-2">
                  <div className="flex justify-between gap-4">
                    <div className="h-5 w-2/3 rounded-full bg-[#E5E0D5]" />
                    <div className="h-5 w-12 rounded-full bg-[#E5E0D5]" />
                  </div>
                  <div className="flex justify-between gap-4">
                    <div className="h-4 w-1/2 rounded-full bg-[#E5E0D5]" />
                    <div className="h-4 w-16 rounded-full bg-[#E5E0D5]" />
                  </div>
                  <div className="flex gap-2 mt-1">
                    <div className="w-4.5 h-4.5 rounded-full bg-[#E5E0D5]" />
                    <div className="w-4.5 h-4.5 rounded-full bg-[#E5E0D5]" />
                    <div className="w-4.5 h-4.5 rounded-full bg-[#E5E0D5]" />
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}

        {/* error state */}
        {!loading && error && (
          <div className="bg-white rounded-3xl p-10 text-center shadow-[0_8px_30px_rgb(0,0,0,0.04)]">
            <p className="font-lume text-[16px] text-[#6B675F] mb-5">{error}</p>
            <button
              type="button"
              onClick={() => setRetryKey((prev) => prev + 1)}
              className="rounded-full bg-[#111111] text-white px-6 py-2.5 font-lume font-medium text-[14px] hover:bg-[#D8F352] hover:text-[#111111] transition-colors duration-300 ease-in-out cursor-pointer"
            >
              Try again
            </button>
          </div>
        )}

        {/* Swiper slider */}
        {!loading && !error && (
          <Swiper
            key={`${currentProductId}-${products.length}`}
            modules={[Autoplay]}
            onSwiper={(swiper) => {
              swiperRef.current = swiper
            }}
            spaceBetween={24}
            slidesPerView={1}
            speed={800}
            loop={products.length > 4}
            autoplay={{
              delay: 1000,
              disableOnInteraction: false,
              pauseOnMouseEnter: true,
            }}
            breakpoints={{
              640: { slidesPerView: 2 },
              1024: { slidesPerView: 4 },
            }}
          >
            {products.map((product) => (
              <SwiperSlide key={product.id}>
                <Products
                  image={product.image}
                  imageBg={product.imageBg}
                  imageFit="contain"
                  title={product.title}
                  price={product.price}
                  category={product.category}
                  variantText={product.variantText}
                  rating={product.rating}
                  reviews={product.reviews}
                  badgeText={product.badgeText}
                  badgeVariant={product.badgeVariant}
                  swatches={product.swatches}
                  to={product.to}
                  onQuickAdd={() => addToCart(product)}
                />
              </SwiperSlide>
            ))}
          </Swiper>
        )}
      </Container>
    </section>
  )
}

export default MayLike
