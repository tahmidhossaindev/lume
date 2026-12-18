const BASE_URL = 'https://dummyjson.com/products'

const CARD_BACKGROUNDS = ['#DCE3D8', '#EADBC8', '#D7E3EC', '#F1DDE0']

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

const formatCategory = (raw = '') => {
  if (!raw) return 'Essentials'
  const text = raw.replace(/-/g, ' ')
  return text.charAt(0).toUpperCase() + text.slice(1)
}

const getBadge = (product) => {
  if (product.discountPercentage >= 10) {
    return {
      badgeText: `-${Math.round(product.discountPercentage)}%`,
      badgeVariant: 'sale',
    }
  }
  if (product.rating >= 4.5) {
    return {
      badgeText: 'Best seller',
      badgeVariant: 'lime',
    }
  }
  if (product.id % 3 === 0) {
    return {
      badgeText: 'New in',
      badgeVariant: 'lime',
    }
  }
  return {
    badgeText: '',
    badgeVariant: 'lime',
  }
}

// DummyJSON does not include size, color, or material fields.
// Assigning them deterministically from product.id keeps every filter consistent across reloads.
const getSizes = (id) => {
  const start = id % 3
  return FILTER_SIZES.slice(start, start + 3)
}

const getColors = (id) => {
  const primary = FILTER_COLORS[id % FILTER_COLORS.length]
  const secondary = FILTER_COLORS[(id + 1) % FILTER_COLORS.length]
  const tertiary = FILTER_COLORS[(id + 2) % FILTER_COLORS.length]
  return [primary, secondary, tertiary]
}

const getMaterial = (id) => {
  return FILTER_MATERIALS[id % FILTER_MATERIALS.length]
}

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

export const mapApiProductDetail = (product, index = 0) => {
  const base = mapApiProduct(product, index)
  const discount = Number(product.discountPercentage) || 0
  const originalPrice =
    discount > 0 ? base.rawPrice / (1 - discount / 100) : base.rawPrice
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
    warrantyInformation:
      product.warrantyInformation || '1 year quality warranty',
    shippingInformation:
      product.shippingInformation || 'Ships in 2–4 business days',
    returnPolicy: product.returnPolicy || '30-day easy returns',
    availabilityStatus:
      product.availabilityStatus || (base.inStock ? 'In Stock' : 'Out of Stock'),
    tags: Array.isArray(product.tags) ? product.tags : [],
    reviewsList: Array.isArray(product.reviews) ? product.reviews : [],
  }
}

export const fetchProducts = async ({ limit = 12, skip = 0, signal } = {}) => {
  const response = await fetch(`${BASE_URL}?limit=${limit}&skip=${skip}`, {
    signal,
  })

  if (!response.ok) {
    throw new Error(`Failed to load products (${response.status})`)
  }

  const data = await response.json()
  return (data.products || []).map((product, index) =>
    mapApiProduct(product, index)
  )
}

export const fetchProductById = async (id, { signal } = {}) => {
  const response = await fetch(`${BASE_URL}/${id}`, { signal })

  if (!response.ok) {
    throw new Error(`Failed to load product (${response.status})`)
  }

  const data = await response.json()
  return mapApiProductDetail(data, Number(id) || 0)
}
