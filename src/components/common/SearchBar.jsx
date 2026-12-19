import React, { useEffect, useRef, useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { FiArrowRight, FiSearch, FiX } from 'react-icons/fi'
import Image from './Image'
import { searchProducts } from '../../services/productsApi'

const POPULAR_SEARCHES = ['Beauty', 'Watch', 'Shoes', 'Fragrance', 'Furniture']

const SearchBar = ({ fullWidth = false, onNavigate }) => {
  const navigate = useNavigate()
  const wrapperRef = useRef(null)
  const inputRef = useRef(null)

  const [query, setQuery] = useState('')
  const [results, setResults] = useState([])
  const [loading, setLoading] = useState(false)
  const [isOpen, setIsOpen] = useState(false)

  // Close dropdown on outside click
  useEffect(() => {
    const handleClickOutside = (e) => {
      if (wrapperRef.current && !wrapperRef.current.contains(e.target)) {
        setIsOpen(false)
      }
    }
    document.addEventListener('mousedown', handleClickOutside)
    return () => document.removeEventListener('mousedown', handleClickOutside)
  }, [])

  // Debounced live API search
  useEffect(() => {
    const trimmed = query.trim()
    if (!trimmed) return

    const controller = new AbortController()

    const timer = setTimeout(async () => {
      setLoading(true)
      try {
        const items = await searchProducts(trimmed, {
          limit: 6,
          signal: controller.signal,
        })
        setResults(items)
      } catch (err) {
        if (err.name !== 'AbortError') {
          setResults([])
        }
      } finally {
        if (!controller.signal.aborted) {
          setLoading(false)
        }
      }
    }, 280)

    return () => {
      clearTimeout(timer)
      controller.abort()
    }
  }, [query])

  const handleSubmit = (e) => {
    e.preventDefault()
    const trimmed = query.trim()
    if (!trimmed) return
    setIsOpen(false)
    inputRef.current?.blur()
    navigate(`/shop?search=${encodeURIComponent(trimmed)}`)
    if (onNavigate) onNavigate()
  }

  const handleClear = () => {
    setQuery('')
    setResults([])
    inputRef.current?.focus()
  }

  const handlePickSuggestion = (term) => {
    setQuery(term)
    setLoading(true)
    inputRef.current?.focus()
  }

  const handleKeyDown = (e) => {
    if (e.key === 'Escape') {
      setIsOpen(false)
      inputRef.current?.blur()
    }
  }

  const trimmedQuery = query.trim()

  return (
    <div ref={wrapperRef} className="relative z-40 font-lume">
      {/* Search Input Pill */}
      <form onSubmit={handleSubmit} className="relative flex items-center">
        <FiSearch
          size={18}
          className={`absolute left-4 top-1/2 -translate-y-1/2 pointer-events-none transition-colors duration-300 ${
            isOpen ? 'text-[#111111]' : 'text-[#9A9488]'
          }`}
        />

        <input
          ref={inputRef}
          type="text"
          value={query}
          onFocus={() => setIsOpen(true)}
          onChange={(e) => {
            const next = e.target.value
            setQuery(next)
            setIsOpen(true)
            if (!next.trim()) {
              setResults([])
              setLoading(false)
            } else {
              setLoading(true)
            }
          }}
          onKeyDown={handleKeyDown}
          placeholder="Search products..."
          aria-label="Search products"
          className={`bg-white rounded-[99px] border py-3.5 pl-11 pr-10 text-[15px] text-[#111111] placeholder:text-[#9A9488] outline-none transition-all duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] ${
            fullWidth
              ? 'w-full'
              : isOpen
                ? 'w-64 lg:w-80'
                : 'w-52 lg:w-64'
          } ${
            isOpen
              ? 'border-[#111111] shadow-[0_8px_28px_rgba(17,17,17,0.08)]'
              : 'border-[#E2DDD2] hover:border-[#CFCBC2]'
          }`}
        />

        {/* Animated Clear Button */}
        <button
          type="button"
          onClick={handleClear}
          aria-label="Clear search"
          className={`absolute right-3 top-1/2 -translate-y-1/2 flex items-center justify-center w-6 h-6 rounded-full bg-[#F4F1EA] text-[#6B675F] hover:bg-[#111111] hover:text-white transition-all duration-200 cursor-pointer ${
            query
              ? 'opacity-100 scale-100 pointer-events-auto'
              : 'opacity-0 scale-75 pointer-events-none'
          }`}
        >
          <FiX size={13} />
        </button>
      </form>

      {/* Animated Results Dropdown */}
      <div
        className={`absolute mt-3 bg-white border border-[#E2DDD2] rounded-[26px] shadow-[0_20px_50px_rgba(17,17,17,0.12)] overflow-hidden transition-all duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] ${
          fullWidth
            ? 'left-0 right-0 w-full origin-top'
            : 'right-0 w-80 sm:w-[360px] origin-top-right'
        } ${
          isOpen
            ? 'opacity-100 translate-y-0 scale-100 pointer-events-auto'
            : 'opacity-0 -translate-y-2 scale-95 pointer-events-none'
        }`}
      >
        {/* Empty query → Popular searches */}
        {!trimmedQuery && (
          <div className="p-5">
            <p className="text-[11px] font-semibold uppercase tracking-wider text-[#9A9488] mb-3">
              Popular searches
            </p>
            <div className="flex flex-wrap gap-2">
              {POPULAR_SEARCHES.map((term, index) => (
                <button
                  key={term}
                  type="button"
                  onClick={() => handlePickSuggestion(term)}
                  style={{ animationDelay: `${index * 35}ms` }}
                  className="animate-search-item rounded-full bg-[#F4F1EA] px-3.5 py-1.5 text-[13px] font-medium text-[#111111] hover:bg-[#111111] hover:text-[#D2F25C] transition-colors duration-200 cursor-pointer"
                >
                  {term}
                </button>
              ))}
            </div>
          </div>
        )}

        {/* Loading shimmer */}
        {trimmedQuery && loading && (
          <div className="p-4 flex flex-col gap-3">
            {[1, 2, 3].map((n) => (
              <div
                key={n}
                className="flex items-center gap-3 p-2 animate-pulse"
              >
                <div className="w-12 h-12 rounded-xl bg-[#EFEBE2] shrink-0" />
                <div className="flex-1 flex flex-col gap-2">
                  <div className="h-3.5 w-3/4 rounded-full bg-[#EFEBE2]" />
                  <div className="h-3 w-1/2 rounded-full bg-[#EFEBE2]" />
                </div>
                <div className="h-4 w-10 rounded-full bg-[#EFEBE2]" />
              </div>
            ))}
          </div>
        )}

        {/* No results */}
        {trimmedQuery && !loading && results.length === 0 && (
          <div className="p-7 text-center">
            <p className="text-[15px] font-semibold text-[#111111] mb-1">
              No products found
            </p>
            <p className="text-[13px] text-[#6B675F] mb-4">
              Nothing matched “{trimmedQuery}”.
            </p>
            <Link
              to="/shop"
              onClick={() => setIsOpen(false)}
              className="inline-flex items-center gap-1.5 rounded-full bg-[#111111] text-white px-4 py-2 text-[13px] font-medium hover:bg-[#D2F25C] hover:text-[#111111] transition-colors duration-200"
            >
              <span>Browse all products</span>
              <FiArrowRight size={14} />
            </Link>
          </div>
        )}

        {/* Results list */}
        {trimmedQuery && !loading && results.length > 0 && (
          <div className="p-3">
            <p className="px-2.5 pt-1 pb-2 text-[11px] font-semibold uppercase tracking-wider text-[#9A9488]">
              Products ({results.length})
            </p>

            <div className="flex flex-col gap-1 max-h-80 overflow-y-auto">
              {results.map((item, index) => (
                <Link
                  key={item.id}
                  to={item.to}
                  onClick={() => {
                    setIsOpen(false)
                    if (onNavigate) onNavigate()
                  }}
                  style={{ animationDelay: `${index * 40}ms` }}
                  className="animate-search-item group flex items-center gap-3.5 p-2 rounded-2xl hover:bg-[#F4F1EA] transition-colors duration-200"
                >
                  <div
                    className="w-12 h-12 rounded-xl overflow-hidden shrink-0"
                    style={{ backgroundColor: item.imageBg }}
                  >
                    <Image
                      imageSrc={item.image}
                      imageAlt={item.title}
                      className="w-full h-full object-contain p-1.5 group-hover:scale-110 transition-transform duration-300"
                    />
                  </div>
                  <div className="flex-1 min-w-0">
                    <p className="text-[14px] font-semibold text-[#111111] truncate">
                      {item.title}
                    </p>
                    <p className="text-[12px] text-[#6B675F] truncate">
                      {item.category}
                      {item.variantText ? ` · ${item.variantText}` : ''}
                    </p>
                  </div>
                  <p className="text-[14px] font-semibold text-[#111111] shrink-0 tabular-nums">
                    ${item.price}
                  </p>
                </Link>
              ))}
            </div>

            <button
              type="button"
              onClick={handleSubmit}
              className="mt-2 w-full flex items-center justify-center gap-2 rounded-2xl bg-[#111111] text-white py-3 text-[13px] font-semibold hover:bg-[#D2F25C] hover:text-[#111111] transition-colors duration-300 cursor-pointer"
            >
              <span>View all results for “{trimmedQuery}”</span>
              <FiArrowRight size={14} />
            </button>
          </div>
        )}
      </div>
    </div>
  )
}

export default SearchBar
