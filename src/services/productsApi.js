const BASE_URL = 'https://dummyjson.com/products'

// Soft card background colors cycled per product
const CARD_BACKGROUNDS = ['#DCE3D8', '#EADBC8', '#D7E3EC', '#F1DDE0']

// Shared filter options for Shop & Product Details
export const FILTER_SIZES = ['XS', 'S', 'M', 'L', 'XL']

export const FILTER_COLORS = [
  { name: 'White', hex: '#F7F6F2' },
  { name: 'Black', hex: '#111111' },
  { name: 'Sand', hex: '#D8C7AF' },
  { name: 'Clay', hex: '#8C6239' },
  { name: 'Sage', hex: '#7C9070' },
  { name: 'Sky', hex: '#A8C0D6' },
]

export const FILTER_MATERIALS = ['Cotton', 'Linen', 'Leather', 'Wood', 'Metal']

// Turn slugs like "home-decoration" into "Home decoration"
const formatCategory = (raw = '') => {
  if (!raw) return 'Essentials'
  const text = raw.replace(/-/g, ' ')
  return text.charAt(0).toUpperCase() + text.slice(1)
}

// Pick the badge label & style from product data
const getBadge = (product) => {
  if (product.discountPercentage >= 10) {
    return { badgeText: `-${Math.round(product.discountPercentage)}%`, badgeVariant: 'sale' }
  }
  if (product.rating >= 4.5) {
    return { badgeText: 'Best seller', badgeVariant: 'lime' }
  }
  if (product.id % 3 === 0) {
    return { badgeText: 'New in', badgeVariant: 'lime' }
  }
  return { badgeText: '', badgeVariant: 'lime' }
}

// DummyJSON doesn't return size/color/material, so assign them consistently by product id
const getSizes = (id) => {
  const start = id % 3
  return FILTER_SIZES.slice(start, start + 3)
}

const getColors = (id) => [
  FILTER_COLORS[id % FILTER_COLORS.length],
  FILTER_COLORS[(id + 1) % FILTER_COLORS.length],
  FILTER_COLORS[(id + 2) % FILTER_COLORS.length],
]

const getMaterial = (id) => FILTER_MATERIALS[id % FILTER_MATERIALS.length]

// Convert a DummyJSON product into the props used by <Products /> and <Shop />
export const mapApiProduct = (product, index = 0) => {
  const { badgeText, badgeVariant } = getBadge(product)
  const rawPrice = Number(product.price) || 0
  const ratingNumber = Number(product.rating) || 0
  const stock = Number(product.stock) || 0
  const productColors = getColors(product.id)

  return {
    id: product.id,
    title: product.title,
    price: Number.isInteger(rawPrice) ? rawPrice : rawPrice.toFixed(2),
    rawPrice,
    category: formatCategory(product.category),
    variantText: product.brand || (stock > 0 ? `${stock} in stock` : 'Out of stock'),
    rating: product.rating !== undefined ? ratingNumber.toFixed(1) : undefined,
    ratingNumber,
    reviews: Array.isArray(product.reviews) ? product.reviews.length : 0,
    discountPercentage: Number(product.discountPercentage) || 0,
    stock,
    inStock: stock > 0,
    badgeText,
    badgeVariant,
    image: product.thumbnail || product.images?.[0] || '',
    imageBg: CARD_BACKGROUNDS[index % CARD_BACKGROUNDS.length],
    description: product.description || '',
    sizes: getSizes(product.id),
    colorNames: productColors.map((c) => c.name),
    swatches: productColors.map((c) => c.hex),
    material: getMaterial(product.id),
    to: `/product/${product.id}`,
  }
}

// Add extra detail-page fields (gallery, pricing breakdown, shipping, reviews)
export const mapApiProductDetail = (product, index = 0) => {
  const base = mapApiProduct(product, index)
  const discount = Number(product.discountPercentage) || 0
  const originalPrice = discount > 0 ? base.rawPrice / (1 - discount / 100) : base.rawPrice
  const savings = discount > 0 ? originalPrice - base.rawPrice : 0
  const rawImages =
    Array.isArray(product.images) && product.images.length > 0
      ? product.images
      : [base.image].filter(Boolean)

  return {
    ...base,
    images: rawImages,
    originalPrice: originalPrice.toFixed(2),
    savings: Math.round(savings),
    hasDiscount: discount > 0 && savings >= 1,
    brand: product.brand || 'lumé Studio',
    sku: product.sku || `LM-${product.id}`,
    weight: product.weight || null,
    dimensions: product.dimensions || null,
    warrantyInformation: product.warrantyInformation || '1 year quality warranty',
    shippingInformation: product.shippingInformation || 'Ships in 2–4 business days',
    returnPolicy: product.returnPolicy || '30-day easy returns',
    availabilityStatus:
      product.availabilityStatus || (base.inStock ? 'In Stock' : 'Out of Stock'),
    reviewsList: Array.isArray(product.reviews) ? product.reviews : [],
  }
}

// Fetch a list of products
export const fetchProducts = async ({ limit = 12, skip = 0, signal } = {}) => {
  const response = await fetch(`${BASE_URL}?limit=${limit}&skip=${skip}`, { signal })
  if (!response.ok) throw new Error(`Failed to load products (${response.status})`)

  const data = await response.json()
  return (data.products || []).map((product, index) => mapApiProduct(product, index))
}

// Fetch one product by ID for ProductDetails
export const fetchProductById = async (id, { signal } = {}) => {
  const response = await fetch(`${BASE_URL}/${id}`, { signal })
  if (!response.ok) throw new Error(`Failed to load product (${response.status})`)

  const data = await response.json()
  return mapApiProductDetail(data, Number(id) || 0)
}

// Search products by keyword for SearchBar & Shop?search=
export const searchProducts = async (query, { limit = 6, signal } = {}) => {
  const trimmed = query.trim()
  if (!trimmed) return []

  const response = await fetch(
    `${BASE_URL}/search?q=${encodeURIComponent(trimmed)}&limit=${limit}`,
    { signal }
  )
  if (!response.ok) throw new Error(`Search failed (${response.status})`)

  const data = await response.json()
  return (data.products || []).map((product, index) => mapApiProduct(product, index))
}
