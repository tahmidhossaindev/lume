import React, { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import { FiArrowUpRight } from 'react-icons/fi'
import { Swiper, SwiperSlide } from 'swiper/react'
import { Autoplay } from 'swiper/modules'
import 'swiper/css'
import Container from '../components/Container'
import Flex from '../components/Flex'
import Products from '../components/common/Products'
import useCartStore from '../store/useCartStore'
import { fetchProducts } from '../services/productsApi'

const CompleteLook = () => {
  const cartItems = useCartStore((state) => state.items)
  const addToCart = useCartStore((state) => state.addToCart)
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
        const fetched = await fetchProducts({
          limit: 12,
          skip: 8,
          signal: controller.signal,
        })
        setProducts(fetched)
      } catch (err) {
        if (err.name !== 'AbortError') {
          setError(err.message || 'Could not load recommendations.')
        }
      } finally {
        if (!controller.signal.aborted) {
          setLoading(false)
        }
      }
    }

    loadProducts()
    return () => controller.abort()
  }, [retryKey])

  const cartIds = new Set(cartItems.map((item) => item.id))
  const recommended = products.filter((p) => !cartIds.has(p.id))
  const displayItems = recommended.length > 0 ? recommended : products

  return (
    <section className="bg-[#F4F1EA] pt-10 pb-24">
      <Container>
        {/* heading */}
        <div className="mb-10">
          <Flex className="justify-between items-end gap-4 flex-wrap">
            <h2 className="font-instrument text-[42px] sm:text-[54px] lg:text-[64px] leading-none text-[#111111]">
              Complete <span className="italic">the look</span>
            </h2>

            <Link
              to="/shop"
              className="group flex w-fit items-center gap-3 bg-white border border-[#E2DDD2] text-[#111111] font-lume font-semibold text-[14px] rounded-full py-2 pl-6 pr-2 hover:bg-[#111111] hover:text-white hover:border-[#111111] transition-colors ease-in-out duration-400"
            >
              <span>View all</span>
              <span className="flex items-center justify-center w-9 h-9 bg-[#111111] text-[#D8F352] rounded-full group-hover:bg-[#D8F352] group-hover:text-[#111111] transition-colors ease-in-out duration-400">
                <FiArrowUpRight size={17} />
              </span>
            </Link>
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
              className="rounded-full bg-[#111111] text-white px-6 py-2.5 font-lume font-medium text-[14px] hover:bg-[#D8F352] hover:text-[#111111] transition-colors cursor-pointer"
            >
              Try again
            </button>
          </div>
        )}

        {/* Swiper slider */}
        {!loading && !error && (
          <Swiper
            key={displayItems.length}
            modules={[Autoplay]}
            spaceBetween={24}
            slidesPerView={1}
            speed={800}
            loop={displayItems.length > 4}
            autoplay={{
              delay: 1500,
              disableOnInteraction: false,
              pauseOnMouseEnter: true,
            }}
            breakpoints={{
              640: { slidesPerView: 2 },
              1024: { slidesPerView: 4 },
            }}
          >
            {displayItems.map((product) => (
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

export default CompleteLook
