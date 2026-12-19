import React, { useEffect, useState } from 'react'
import Container from '../components/Container'
import Breadcrumb from '../components/common/Breadcrumb'
import Products from '../components/common/Products'
import SaleBanner from '../layouts/SaleBanner'
import useCartStore from '../store/useCartStore'
import { fetchProducts } from '../services/productsApi'

const Sale = () => {
  const addToCart = useCartStore((state) => state.addToCart)
  const [products, setProducts] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState(null)

  useEffect(() => {
    const controller = new AbortController()

    const loadSaleProducts = async () => {
      setLoading(true)
      setError(null)
      try {
        const items = await fetchProducts({
          limit: 36,
          signal: controller.signal,
        })
        const discounted = items
          .filter((item) => item.discountPercentage >= 10)
          .sort((a, b) => b.discountPercentage - a.discountPercentage)
        setProducts(discounted)
      } catch (err) {
        if (err.name !== 'AbortError') {
          setError(err.message || 'Could not load sale products.')
        }
      } finally {
        if (!controller.signal.aborted) {
          setLoading(false)
        }
      }
    }

    loadSaleProducts()
    return () => controller.abort()
  }, [])

  return (
    <div className="bg-[#F4F1EA]">
      <section className="pt-6 pb-12">
        <Container>
          <Breadcrumb
            items={[{ label: 'Home', to: '/' }, { label: 'Sale' }]}
            className="mb-5"
          />
          <h1 className="font-instrument text-[56px] sm:text-[72px] leading-none text-[#111111] mb-3">
            Summer <span className="italic">sale</span>
          </h1>
          <p className="font-lume text-[15px] text-[#6B675F]">
            {loading
              ? 'Loading markdowns...'
              : `${products.length} marked-down essentials · While stocks last`}
          </p>
        </Container>
      </section>

      <SaleBanner />

      <section className="pb-24">
        <Container>
          {loading && (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
              {[1, 2, 3, 4].map((n) => (
                <div key={n} className="animate-pulse flex flex-col">
                  <div className="w-full aspect-[4/4.3] rounded-[28px] bg-[#E5E0D5]" />
                  <div className="mt-4 h-5 w-2/3 rounded-full bg-[#E5E0D5]" />
                </div>
              ))}
            </div>
          )}

          {!loading && error && (
            <p className="font-lume text-[#6B675F] text-center py-12">
              {error}
            </p>
          )}

          {!loading && !error && (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
              {products.map((product) => (
                <Products
                  key={product.id}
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
              ))}
            </div>
          )}
        </Container>
      </section>
    </div>
  )
}

export default Sale
