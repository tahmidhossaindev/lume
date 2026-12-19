import React, { useEffect, useMemo, useState } from 'react'
import { Link, useSearchParams } from 'react-router-dom'
import {
  FiCheck,
  FiGrid,
  FiList,
  FiPlus,
  FiSliders,
  FiX,
} from 'react-icons/fi'
import { FaStar } from 'react-icons/fa'
import Container from '../components/Container'
import Flex from '../components/Flex'
import Image from '../components/common/Image'
import Breadcrumb from '../components/common/Breadcrumb'
import CategoryPills from '../components/common/CategoryPills'
import Products from '../components/common/Products'
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from '../components/ui/accordion'
import {
  FILTER_COLORS,
  FILTER_MATERIALS,
  FILTER_SIZES,
  fetchProducts,
  searchProducts,
} from '../services/productsApi'
import useCartStore from '../store/useCartStore'

const PAGE_SIZE = 9
const RATING_OPTIONS = [
  { label: 'All ratings', value: 0 },
  { label: '4.5 & up', value: 4.5 },
  { label: '4.0 & up', value: 4.0 },
  { label: '3.0 & up', value: 3.0 },
]

const SORT_OPTIONS = [
  { label: 'Featured', value: 'featured' },
  { label: 'Price: Low to High', value: 'price-asc' },
  { label: 'Price: High to Low', value: 'price-desc' },
  { label: 'Top Rated', value: 'rating-desc' },
  { label: 'Biggest Discount', value: 'discount-desc' },
]

const Shop = () => {
  const addToCart = useCartStore((state) => state.addToCart)
  const [searchParams, setSearchParams] = useSearchParams()
  const initialCategory = searchParams.get('category')
  const searchQuery = searchParams.get('search') || ''
  const viewParam = searchParams.get('view') || ''
  const [products, setProducts] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState(null)
  const [retryKey, setRetryKey] = useState(0)

  // Filters
  const [selectedCategories, setSelectedCategories] = useState(
    initialCategory ? [initialCategory] : []
  )
  const [priceRange, setPriceRange] = useState([0, 2000])
  const [selectedSizes, setSelectedSizes] = useState([])
  const [selectedColors, setSelectedColors] = useState([])
  const [minRating, setMinRating] = useState(0)
  const [selectedMaterials, setSelectedMaterials] = useState([])
  const [inStockOnly, setInStockOnly] = useState(false)

  // UI controls
  const [sortBy, setSortBy] = useState('featured')
  const [viewMode, setViewMode] = useState('grid')
  const [visibleCount, setVisibleCount] = useState(PAGE_SIZE)
  const [mobileFiltersOpen, setMobileFiltersOpen] = useState(false)

  useEffect(() => {
    const controller = new AbortController()

    const loadProducts = async () => {
      setLoading(true)
      setError(null)
      try {
        const items = searchQuery.trim()
          ? await searchProducts(searchQuery, {
              limit: 36,
              signal: controller.signal,
            })
          : await fetchProducts({
              limit: 36,
              signal: controller.signal,
            })
        setProducts(items)

        if (items.length > 0) {
          const prices = items.map((p) => p.rawPrice)
          const minP = Math.floor(Math.min(...prices))
          const maxP = Math.ceil(Math.max(...prices))
          setPriceRange([minP, maxP])
        }
      } catch (err) {
        if (err.name !== 'AbortError') {
          setError(err.message || 'Could not load products right now.')
        }
      } finally {
        if (!controller.signal.aborted) {
          setLoading(false)
        }
      }
    }

    loadProducts()
    return () => controller.abort()
  }, [retryKey, searchQuery])

  // Price bounds derived from API data
  const priceBounds = useMemo(() => {
    if (products.length === 0) return { min: 0, max: 2000 }
    const prices = products.map((p) => p.rawPrice)
    return {
      min: Math.floor(Math.min(...prices)),
      max: Math.ceil(Math.max(...prices)),
    }
  }, [products])

  // Categories and counts derived from API data
  const categoryStats = useMemo(() => {
    const counts = {}
    products.forEach((item) => {
      counts[item.category] = (counts[item.category] || 0) + 1
    })
    return Object.entries(counts).map(([name, count]) => ({ name, count }))
  }, [products])

  const pillCategories = useMemo(() => {
    return ['All', ...categoryStats.map((c) => c.name)]
  }, [categoryStats])

  const activePill =
    selectedCategories.length === 0
      ? 'All'
      : selectedCategories.length === 1
        ? selectedCategories[0]
        : ''

  // Toggle helpers
  const toggleInList = (setter, value) => {
    setter((prev) =>
      prev.includes(value)
        ? prev.filter((item) => item !== value)
        : [...prev, value]
    )
    setVisibleCount(PAGE_SIZE)
  }

  const handlePillSelect = (category) => {
    if (category === 'All') {
      setSelectedCategories([])
    } else {
      setSelectedCategories([category])
    }
    setVisibleCount(PAGE_SIZE)
  }

  const handleMinPriceChange = (value) => {
    const num = Number(value)
    if (Number.isNaN(num)) return
    const clamped = Math.max(priceBounds.min, Math.min(num, priceRange[1]))
    setPriceRange([clamped, priceRange[1]])
    setVisibleCount(PAGE_SIZE)
  }

  const handleMaxPriceChange = (value) => {
    const num = Number(value)
    if (Number.isNaN(num)) return
    const clamped = Math.min(priceBounds.max, Math.max(num, priceRange[0]))
    setPriceRange([priceRange[0], clamped])
    setVisibleCount(PAGE_SIZE)
  }

  const clearAllFilters = () => {
    setSelectedCategories([])
    setPriceRange([priceBounds.min, priceBounds.max])
    setSelectedSizes([])
    setSelectedColors([])
    setMinRating(0)
    setSelectedMaterials([])
    setInStockOnly(false)
    setVisibleCount(PAGE_SIZE)
    if (searchQuery) {
      const next = new URLSearchParams(searchParams)
      next.delete('search')
      setSearchParams(next)
    }
  }

  // Apply all filters & sorting
  const filteredProducts = useMemo(() => {
    const list = products.filter((item) => {
      if (
        selectedCategories.length > 0 &&
        !selectedCategories.includes(item.category)
      ) {
        return false
      }
      if (item.rawPrice < priceRange[0] || item.rawPrice > priceRange[1]) {
        return false
      }
      if (
        selectedSizes.length > 0 &&
        !selectedSizes.some((size) => item.sizes.includes(size))
      ) {
        return false
      }
      if (
        selectedColors.length > 0 &&
        !selectedColors.some((color) => item.colorNames.includes(color))
      ) {
        return false
      }
      if (minRating > 0 && item.ratingNumber < minRating) {
        return false
      }
      if (
        selectedMaterials.length > 0 &&
        !selectedMaterials.includes(item.material)
      ) {
        return false
      }
      if (inStockOnly && !item.inStock) {
        return false
      }
      return true
    })

    const sorted = [...list]
    if (sortBy === 'price-asc') sorted.sort((a, b) => a.rawPrice - b.rawPrice)
    if (sortBy === 'price-desc') sorted.sort((a, b) => b.rawPrice - a.rawPrice)
    if (sortBy === 'rating-desc')
      sorted.sort((a, b) => b.ratingNumber - a.ratingNumber)
    if (sortBy === 'discount-desc')
      sorted.sort((a, b) => b.discountPercentage - a.discountPercentage)

    return sorted
  }, [
    products,
    selectedCategories,
    priceRange,
    selectedSizes,
    selectedColors,
    minRating,
    selectedMaterials,
    inStockOnly,
    sortBy,
  ])

  const displayedProducts = filteredProducts.slice(0, visibleCount)
  const progressPercent =
    filteredProducts.length > 0
      ? Math.min(100, (displayedProducts.length / filteredProducts.length) * 100)
      : 0

  const isPriceFiltered =
    products.length > 0 &&
    (priceRange[0] > priceBounds.min || priceRange[1] < priceBounds.max)

  // Active filter chips
  const activeChips = []
  if (searchQuery.trim()) {
    activeChips.push({
      key: 'search',
      label: `Search: “${searchQuery.trim()}”`,
      onRemove: () => {
        const next = new URLSearchParams(searchParams)
        next.delete('search')
        setSearchParams(next)
      },
    })
  }
  selectedCategories.forEach((cat) =>
    activeChips.push({
      key: `cat-${cat}`,
      label: cat,
      onRemove: () => toggleInList(setSelectedCategories, cat),
    })
  )
  if (isPriceFiltered) {
    activeChips.push({
      key: 'price',
      label: `$${priceRange[0]} – $${priceRange[1]}`,
      onRemove: () => setPriceRange([priceBounds.min, priceBounds.max]),
    })
  }
  selectedSizes.forEach((size) =>
    activeChips.push({
      key: `size-${size}`,
      label: `Size ${size}`,
      onRemove: () => toggleInList(setSelectedSizes, size),
    })
  )
  selectedColors.forEach((color) =>
    activeChips.push({
      key: `color-${color}`,
      label: color,
      onRemove: () => toggleInList(setSelectedColors, color),
    })
  )
  if (minRating > 0) {
    activeChips.push({
      key: 'rating',
      label: `${minRating}★ & up`,
      onRemove: () => setMinRating(0),
    })
  }
  selectedMaterials.forEach((mat) =>
    activeChips.push({
      key: `mat-${mat}`,
      label: mat,
      onRemove: () => toggleInList(setSelectedMaterials, mat),
    })
  )
  if (inStockOnly) {
    activeChips.push({
      key: 'stock',
      label: 'In stock',
      onRemove: () => setInStockOnly(false),
    })
  }

  // Dynamic breadcrumb items
  const breadcrumbItems =
    selectedCategories.length === 1
      ? [
          { label: 'Home', to: '/' },
          {
            label: 'Shop',
            to: '/shop',
            onClick: () => setSelectedCategories([]),
          },
          { label: selectedCategories[0] },
        ]
      : [{ label: 'Home', to: '/' }, { label: 'Shop' }]

  const headingTitle =
    selectedCategories.length === 1
      ? selectedCategories[0]
      : viewParam === 'new-in'
        ? 'New arrivals'
        : viewParam === 'collections'
          ? 'All'
          : 'Shop'

  const priceSpan = Math.max(1, priceBounds.max - priceBounds.min)
  const minTrackPercent = ((priceRange[0] - priceBounds.min) / priceSpan) * 100
  const maxTrackPercent = ((priceRange[1] - priceBounds.min) / priceSpan) * 100

  return (
    <section className="bg-[#F4F1EA] pt-6 pb-24">
      <Container>
        {/* Breadcrumbs */}
        <Breadcrumb items={breadcrumbItems} className="mb-5" />

        {/* Heading & Sort / View Controls */}
        <Flex className="justify-between items-end gap-6 flex-wrap mb-7">
          <div>
            <h1 className="font-instrument text-[56px] sm:text-[72px] leading-none text-[#111111] mb-3">
              {headingTitle} <span className="italic">collection</span>
            </h1>
            <p className="font-lume text-[15px] text-[#6B675F]">
              {loading
                ? 'Loading products...'
                : `${filteredProducts.length} products · Curated essentials, made to last`}
            </p>
          </div>

          <div className="flex items-center gap-3 flex-wrap">
            {/* Sort dropdown */}
            <div className="flex items-center gap-2 bg-white border border-[#E2DDD2] rounded-full px-5 py-2.5 font-lume text-[14px]">
              <span className="text-[#6B675F]">Sort by:</span>
              <select
                value={sortBy}
                onChange={(e) => setSortBy(e.target.value)}
                className="bg-transparent font-medium text-[#111111] outline-none border-none focus:outline-none focus-visible:outline-none focus:ring-0 cursor-pointer pr-1"
              >
                {SORT_OPTIONS.map((option) => (
                  <option key={option.value} value={option.value}>
                    {option.label}
                  </option>
                ))}
              </select>
            </div>

            {/* Grid / List toggle */}
            <div className="flex items-center gap-1 bg-white border border-[#E2DDD2] rounded-full p-1">
              <button
                type="button"
                onClick={() => setViewMode('grid')}
                aria-label="Grid view"
                className={`flex items-center justify-center w-9 h-9 rounded-full transition-colors duration-300 cursor-pointer ${
                  viewMode === 'grid'
                    ? 'bg-[#111111] text-white'
                    : 'text-[#6B675F] hover:text-[#111111]'
                }`}
              >
                <FiGrid size={16} />
              </button>
              <button
                type="button"
                onClick={() => setViewMode('list')}
                aria-label="List view"
                className={`flex items-center justify-center w-9 h-9 rounded-full transition-colors duration-300 cursor-pointer ${
                  viewMode === 'list'
                    ? 'bg-[#111111] text-white'
                    : 'text-[#6B675F] hover:text-[#111111]'
                }`}
              >
                <FiList size={16} />
              </button>
            </div>
          </div>
        </Flex>

        {/* Top Category Pills (shared component) */}
        <CategoryPills
          categories={pillCategories}
          activeCategory={activePill}
          onSelect={handlePillSelect}
          className="mb-8"
        />

        {/* Two-column layout: Sidebar + Products */}
        <div className="flex flex-col lg:flex-row gap-6 lg:gap-8 items-start">
          {/* Mobile / Tablet Filters Toggle */}
          <button
            type="button"
            onClick={() => setMobileFiltersOpen((prev) => !prev)}
            className="flex lg:hidden items-center justify-between w-full bg-white border border-[#E2DDD2] rounded-2xl px-5 py-3.5 font-lume text-[14px] font-semibold text-[#111111] cursor-pointer"
          >
            <span className="inline-flex items-center gap-2">
              <FiSliders size={16} />
              <span>
                {mobileFiltersOpen ? 'Hide filters' : 'Show filters'}
                {activeChips.length > 0 ? ` (${activeChips.length})` : ''}
              </span>
            </span>
            <span className="text-[12px] text-[#6B675F] underline">
              {mobileFiltersOpen ? 'Close' : 'Open'}
            </span>
          </button>

          {/* Left Filters Sidebar */}
          <aside
            className={`${
              mobileFiltersOpen ? 'block' : 'hidden'
            } lg:block w-full lg:w-64 shrink-0 font-lume`}
          >
            <div className="flex items-center justify-between pb-4 border-b border-[#E2DDD2]">
              <div className="flex items-center gap-2 text-[#111111] font-semibold text-[16px]">
                <FiSliders size={16} />
                <span>Filters</span>
              </div>
              <button
                type="button"
                onClick={clearAllFilters}
                className="text-[13px] text-[#6B675F] underline hover:text-[#111111] transition-colors cursor-pointer"
              >
                Clear all
              </button>
            </div>

            <Accordion
              type="multiple"
              defaultValue={['category', 'price', 'size', 'color']}
            >
              {/* Category filter */}
              <AccordionItem value="category">
                <AccordionTrigger>Category</AccordionTrigger>
                <AccordionContent>
                  <div className="flex flex-col gap-3">
                    {categoryStats.map((cat) => {
                      const checked = selectedCategories.includes(cat.name)
                      return (
                        <label
                          key={cat.name}
                          className="flex items-center gap-3 cursor-pointer text-[14px] text-[#111111]"
                        >
                          <input
                            type="checkbox"
                            checked={checked}
                            onChange={() =>
                              toggleInList(setSelectedCategories, cat.name)
                            }
                            className="sr-only"
                          />
                          <span
                            className={`flex items-center justify-center w-4.5 h-4.5 rounded-[5px] border transition-colors ${
                              checked
                                ? 'bg-[#111111] border-[#111111] text-white'
                                : 'bg-white border-[#D6D0C4]'
                            }`}
                          >
                            {checked && <FiCheck size={12} />}
                          </span>
                          <span className="flex-1">{cat.name}</span>
                          <span className="text-[#6B675F] text-[13px]">
                            ({cat.count})
                          </span>
                        </label>
                      )
                    })}
                  </div>
                </AccordionContent>
              </AccordionItem>

              {/* Price filter */}
              <AccordionItem value="price">
                <AccordionTrigger>Price</AccordionTrigger>
                <AccordionContent>
                  {/* Dual range slider */}
                  <div className="relative h-6 flex items-center mb-4">
                    <div className="w-full h-1 rounded-full bg-[#DDD8CD]" />
                    <div
                      className="absolute h-1 rounded-full bg-[#111111]"
                      style={{
                        left: `${minTrackPercent}%`,
                        right: `${100 - maxTrackPercent}%`,
                      }}
                    />
                    <input
                      type="range"
                      min={priceBounds.min}
                      max={priceBounds.max}
                      value={priceRange[0]}
                      onChange={(e) => handleMinPriceChange(e.target.value)}
                      className="price-range-input absolute inset-0 w-full"
                    />
                    <input
                      type="range"
                      min={priceBounds.min}
                      max={priceBounds.max}
                      value={priceRange[1]}
                      onChange={(e) => handleMaxPriceChange(e.target.value)}
                      className="price-range-input absolute inset-0 w-full"
                    />
                  </div>

                  {/* Numeric inputs */}
                  <div className="flex items-center gap-3">
                    <div className="flex-1 flex items-center bg-white border border-[#E2DDD2] rounded-xl px-3 py-2 text-[14px]">
                      <span className="text-[#6B675F] mr-1">$</span>
                      <input
                        type="number"
                        value={priceRange[0]}
                        min={priceBounds.min}
                        max={priceRange[1]}
                        onChange={(e) => handleMinPriceChange(e.target.value)}
                        className="w-full bg-transparent text-[#111111] focus:outline-none"
                      />
                    </div>
                    <div className="flex-1 flex items-center bg-white border border-[#E2DDD2] rounded-xl px-3 py-2 text-[14px]">
                      <span className="text-[#6B675F] mr-1">$</span>
                      <input
                        type="number"
                        value={priceRange[1]}
                        min={priceRange[0]}
                        max={priceBounds.max}
                        onChange={(e) => handleMaxPriceChange(e.target.value)}
                        className="w-full bg-transparent text-[#111111] focus:outline-none"
                      />
                    </div>
                  </div>
                </AccordionContent>
              </AccordionItem>

              {/* Size filter */}
              <AccordionItem value="size">
                <AccordionTrigger>Size</AccordionTrigger>
                <AccordionContent>
                  <div className="flex items-center gap-2 flex-wrap">
                    {FILTER_SIZES.map((size) => {
                      const isSelected = selectedSizes.includes(size)
                      return (
                        <button
                          key={size}
                          type="button"
                          onClick={() => toggleInList(setSelectedSizes, size)}
                          className={`min-w-10 h-10 px-3 rounded-xl font-medium text-[13px] border transition-colors cursor-pointer ${
                            isSelected
                              ? 'bg-[#111111] text-white border-[#111111]'
                              : 'bg-white text-[#111111] border-[#E2DDD2] hover:border-[#111111]'
                          }`}
                        >
                          {size}
                        </button>
                      )
                    })}
                  </div>
                </AccordionContent>
              </AccordionItem>

              {/* Color filter */}
              <AccordionItem value="color">
                <AccordionTrigger>Color</AccordionTrigger>
                <AccordionContent>
                  <div className="flex items-center gap-3 flex-wrap py-1">
                    {FILTER_COLORS.map((color) => {
                      const isSelected = selectedColors.includes(color.name)
                      return (
                        <button
                          key={color.name}
                          type="button"
                          title={color.name}
                          aria-label={color.name}
                          onClick={() =>
                            toggleInList(setSelectedColors, color.name)
                          }
                          className={`w-7 h-7 rounded-full cursor-pointer transition-all ${
                            color.name === 'White'
                              ? 'border border-[#D6D0C4]'
                              : ''
                          } ${
                            isSelected
                              ? 'ring-2 ring-[#111111] ring-offset-2 ring-offset-[#F4F1EA]'
                              : 'hover:scale-105'
                          }`}
                          style={{ backgroundColor: color.hex }}
                        />
                      )
                    })}
                  </div>
                </AccordionContent>
              </AccordionItem>

              {/* Rating filter */}
              <AccordionItem value="rating">
                <AccordionTrigger>Rating</AccordionTrigger>
                <AccordionContent>
                  <div className="flex flex-col gap-2.5">
                    {RATING_OPTIONS.map((option) => {
                      const active = minRating === option.value
                      return (
                        <button
                          key={option.label}
                          type="button"
                          onClick={() => {
                            setMinRating(option.value)
                            setVisibleCount(PAGE_SIZE)
                          }}
                          className={`flex items-center gap-2 text-left text-[14px] transition-colors cursor-pointer ${
                            active
                              ? 'text-[#111111] font-semibold'
                              : 'text-[#6B675F] hover:text-[#111111]'
                          }`}
                        >
                          {option.value > 0 && (
                            <FaStar className="text-[#111111] text-[12px]" />
                          )}
                          <span>{option.label}</span>
                        </button>
                      )
                    })}
                  </div>
                </AccordionContent>
              </AccordionItem>

              {/* Material filter */}
              <AccordionItem value="material">
                <AccordionTrigger>Material</AccordionTrigger>
                <AccordionContent>
                  <div className="flex flex-col gap-3">
                    {FILTER_MATERIALS.map((mat) => {
                      const checked = selectedMaterials.includes(mat)
                      return (
                        <label
                          key={mat}
                          className="flex items-center gap-3 cursor-pointer text-[14px] text-[#111111]"
                        >
                          <input
                            type="checkbox"
                            checked={checked}
                            onChange={() =>
                              toggleInList(setSelectedMaterials, mat)
                            }
                            className="sr-only"
                          />
                          <span
                            className={`flex items-center justify-center w-4.5 h-4.5 rounded-[5px] border transition-colors ${
                              checked
                                ? 'bg-[#111111] border-[#111111] text-white'
                                : 'bg-white border-[#D6D0C4]'
                            }`}
                          >
                            {checked && <FiCheck size={12} />}
                          </span>
                          <span>{mat}</span>
                        </label>
                      )
                    })}
                  </div>
                </AccordionContent>
              </AccordionItem>
            </Accordion>

            {/* In stock only toggle */}
            <div className="py-5 flex items-center justify-between">
              <span className="font-semibold text-[14px] text-[#111111]">
                In stock only
              </span>
              <button
                type="button"
                role="switch"
                aria-checked={inStockOnly}
                onClick={() => {
                  setInStockOnly((prev) => !prev)
                  setVisibleCount(PAGE_SIZE)
                }}
                className={`relative w-12 h-6.5 rounded-full transition-colors duration-300 cursor-pointer ${
                  inStockOnly ? 'bg-[#111111]' : 'bg-[#DDD8CD]'
                }`}
              >
                <span
                  className={`absolute top-1 left-1 w-4.5 h-4.5 rounded-full transition-transform duration-300 ${
                    inStockOnly
                      ? 'translate-x-5.5 bg-[#D2F25C]'
                      : 'translate-x-0 bg-white'
                  }`}
                />
              </button>
            </div>
          </aside>

          {/* Right Products Column */}
          <div className="flex-1 min-w-0 w-full">
            {/* Active filter chips */}
            {activeChips.length > 0 && (
              <div className="flex items-center gap-2 flex-wrap mb-6 font-lume text-[13px]">
                <span className="text-[#6B675F] mr-1">Active:</span>
                {activeChips.map((chip) => (
                  <button
                    key={chip.key}
                    type="button"
                    onClick={chip.onRemove}
                    className="flex items-center gap-1.5 bg-white border border-[#E2DDD2] rounded-full px-3.5 py-1.5 text-[#111111] hover:border-[#111111] transition-colors cursor-pointer"
                  >
                    <span>{chip.label}</span>
                    <FiX size={13} className="text-[#6B675F]" />
                  </button>
                ))}
              </div>
            )}

            {/* Loading skeletons */}
            {loading && (
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
                {[1, 2, 3, 4, 5, 6, 7, 8, 9].map((n) => (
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

            {/* Error state */}
            {!loading && error && (
              <div className="bg-white rounded-3xl p-10 text-center shadow-[0_8px_30px_rgb(0,0,0,0.04)]">
                <p className="font-lume text-[16px] text-[#6B675F] mb-5">
                  {error}
                </p>
                <button
                  type="button"
                  onClick={() => setRetryKey((prev) => prev + 1)}
                  className="rounded-full bg-[#111111] text-white px-6 py-2.5 font-lume font-medium text-[14px] hover:bg-[#D8F352] hover:text-[#111111] transition-colors duration-300 cursor-pointer"
                >
                  Try again
                </button>
              </div>
            )}

            {/* Empty state */}
            {!loading && !error && filteredProducts.length === 0 && (
              <div className="bg-white rounded-3xl p-12 text-center shadow-[0_8px_30px_rgb(0,0,0,0.04)]">
                <p className="font-instrument text-[36px] text-[#111111] mb-2">
                  No products found
                </p>
                <p className="font-lume text-[15px] text-[#6B675F] mb-6">
                  Try removing some filters to see more essentials.
                </p>
                <button
                  type="button"
                  onClick={clearAllFilters}
                  className="rounded-full bg-[#111111] text-white px-6 py-2.5 font-lume font-medium text-[14px] hover:bg-[#D8F352] hover:text-[#111111] transition-colors duration-300 cursor-pointer"
                >
                  Clear all filters
                </button>
              </div>
            )}

            {/* Grid view (uses Products.jsx) */}
            {!loading &&
              !error &&
              filteredProducts.length > 0 &&
              viewMode === 'grid' && (
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
                  {displayedProducts.map((product) => (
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

            {/* List view */}
            {!loading &&
              !error &&
              filteredProducts.length > 0 &&
              viewMode === 'list' && (
                <div className="flex flex-col gap-5">
                  {displayedProducts.map((product) => (
                    <div
                      key={product.id}
                      className="group flex flex-col sm:flex-row gap-6 bg-white rounded-[28px] p-4 shadow-[0_8px_30px_rgb(0,0,0,0.04)]"
                    >
                      <Link
                        to={product.to}
                        className="relative w-full sm:w-52 aspect-[4/3.6] sm:aspect-square rounded-[20px] overflow-hidden shrink-0"
                        style={{ backgroundColor: product.imageBg }}
                      >
                        <Image
                          imageSrc={product.image}
                          imageAlt={product.title}
                          className="w-full h-full object-contain p-4 transition-transform duration-500 group-hover:scale-105"
                        />
                        {product.badgeText && (
                          <span
                            className={`absolute top-3 left-3 rounded-full px-3 py-1 font-lume font-medium text-[12px] leading-none ${
                              product.badgeVariant === 'sale'
                                ? 'bg-[#E5484D] text-white'
                                : 'bg-[#D2F25C] text-[#111111]'
                            }`}
                          >
                            {product.badgeText}
                          </span>
                        )}
                      </Link>

                      <div className="flex-1 flex flex-col justify-between py-2 pr-2 font-lume">
                        <div>
                          <div className="flex items-start justify-between gap-4 mb-1">
                            <Link
                              to={product.to}
                              className="font-semibold text-[20px] text-[#111111] hover:opacity-70 transition-opacity"
                            >
                              {product.title}
                            </Link>
                            <p className="font-semibold text-[20px] text-[#111111] shrink-0">
                              ${product.price}
                            </p>
                          </div>

                          <div className="flex items-center gap-4 text-[14px] text-[#6B675F] mb-3">
                            <span>
                              {product.category}
                              {product.variantText &&
                                ` · ${product.variantText}`}
                            </span>
                            <span className="flex items-center gap-1">
                              <FaStar className="text-[#111111] text-[12px]" />
                              {product.rating} ({product.reviews})
                            </span>
                          </div>

                          <p className="text-[14px] text-[#6B675F] line-clamp-2 max-w-xl">
                            {product.description}
                          </p>
                        </div>

                        <div className="flex items-center justify-between gap-4 mt-4 flex-wrap">
                          <div className="flex items-center gap-2">
                            {product.swatches.map((color, idx) => (
                              <span
                                key={idx}
                                className={`w-4.5 h-4.5 rounded-full ${
                                  color.toUpperCase() === '#F7F6F2'
                                    ? 'border border-[#DDD8CD]'
                                    : ''
                                }`}
                                style={{ backgroundColor: color }}
                              />
                            ))}
                          </div>

                          <button
                            type="button"
                            onClick={() => addToCart(product)}
                            className="flex items-center gap-1.5 bg-[#111111] text-white rounded-full px-5 py-2.5 text-[14px] font-medium hover:bg-[#D8F352] hover:text-[#111111] transition-colors duration-300 cursor-pointer"
                          >
                            <FiPlus size={15} />
                            <span>Quick add</span>
                          </button>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              )}

            {/* Load more pagination */}
            {!loading && !error && filteredProducts.length > 0 && (
              <div className="mt-12 flex flex-col items-center gap-3 font-lume">
                <p className="text-[13px] text-[#6B675F]">
                  Showing {displayedProducts.length} of{' '}
                  {filteredProducts.length} products
                </p>
                <div className="w-44 h-1 rounded-full bg-[#E2DDD2] overflow-hidden">
                  <div
                    className="h-full bg-[#111111] rounded-full transition-all duration-300"
                    style={{ width: `${progressPercent}%` }}
                  />
                </div>
                {displayedProducts.length < filteredProducts.length && (
                  <button
                    type="button"
                    onClick={() => setVisibleCount((prev) => prev + PAGE_SIZE)}
                    className="mt-2 rounded-full bg-white border border-[#E2DDD2] text-[#111111] px-6 py-2.5 text-[14px] font-medium hover:bg-[#111111] hover:text-white hover:border-[#111111] transition-colors duration-300 cursor-pointer"
                  >
                    Load more products
                  </button>
                )}
              </div>
            )}
          </div>
        </div>
      </Container>
    </section>
  )
}

export default Shop
