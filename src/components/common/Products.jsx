import React, { useState } from 'react'
import { Link } from 'react-router-dom'
import { FaHeart, FaRegHeart, FaStar } from 'react-icons/fa'
import { FiPlus } from 'react-icons/fi'
import Image from './Image'

const Products = ({
  image,
  imageBg = '#EAE6DC',
  imageFit = 'cover',
  title,
  price,
  category,
  variantText,
  rating,
  reviews,
  badgeText,
  badgeVariant = 'lime',
  swatches = [],
  to = '/',
  onQuickAdd,
}) => {
  const [liked, setLiked] = useState(false)
  const [activeColor, setActiveColor] = useState(null)

  const badgeStyle =
    badgeVariant === 'sale'
      ? 'bg-[#E5484D] text-white'
      : 'bg-[#D2F25C] text-[#111111]'

  return (
    <div className="group flex flex-col">
      {/* Product Image */}
      <Link
        to={to}
        className="relative block w-full aspect-[4/4.3] rounded-[28px] overflow-hidden"
        style={{ backgroundColor: imageBg }}
      >
        <Image
          imageSrc={image}
          imageAlt={title}
          className={`w-full h-full transition-transform duration-500 ease-in-out group-hover:scale-105 ${
            imageFit === 'contain' ? 'object-contain p-5' : 'object-cover'
          }`}
        />

        {/* Badge (shows only if badgeText is passed) */}
        {badgeText && (
          <span
            className={`absolute top-4 left-4 rounded-full px-3.5 py-1.5 font-lume font-medium text-[13px] leading-none ${badgeStyle}`}
          >
            {badgeText}
          </span>
        )}

        {/* Wishlist Heart */}
        <button
          type="button"
          onClick={(e) => {
            e.preventDefault()
            setLiked(!liked)
          }}
          aria-label="Toggle wishlist"
          className="absolute top-4 right-4 flex items-center justify-center w-10 h-10 bg-white rounded-full text-[#111111] shadow-[0_4px_14px_rgba(0,0,0,0.06)] hover:bg-black hover:text-white transition-colors ease-in-out duration-400 cursor-pointer"
        >
          {liked ? (
            <FaHeart className="text-[16px] text-[#E5484D]" />
          ) : (
            <FaRegHeart className="text-[16px]" />
          )}
        </button>

        {/* Quick Add Button (shows on hover) */}
        <button
          type="button"
          onClick={(e) => {
            e.preventDefault()
            if (onQuickAdd) onQuickAdd()
          }}
          className="absolute bottom-4 left-4 flex items-center gap-1.5 bg-[#111111] text-white rounded-full px-4 py-2 font-lume font-medium text-[14px] leading-none opacity-0 translate-y-2 group-hover:opacity-100 group-hover:translate-y-0 hover:bg-[#D8F352] hover:text-[#111111] transition-all duration-300 cursor-pointer"
        >
          <FiPlus className="text-[15px]" />
          <span>Quick add</span>
        </button>
      </Link>

      {/* Product Info */}
      <div className="mt-4 flex flex-col gap-y-1">
        {/* Title Row */}
        <div className="flex items-center justify-between gap-2">
          <Link
            to={to}
            className="font-lume font-semibold text-[18px] text-[#111111] truncate hover:opacity-70 transition-opacity"
          >
            {title}
          </Link>
          <p className="font-lume font-semibold text-[18px] text-[#111111] shrink-0">
            ${price}
          </p>
        </div>

        {/* Category & Rating */}
        <div className="flex items-center justify-between gap-2">
          <p className="font-lume font-normal text-[14px] text-[#6B675F] truncate">
            {category}
            {variantText && ` · ${variantText}`}
          </p>

          {rating && (
            <div className="flex items-center gap-1.5 font-lume font-normal text-[14px] text-[#6B675F] shrink-0">
              <FaStar className="text-[#111111] text-[12px]" />
              <span>
                {rating}
                {reviews !== undefined && ` (${reviews})`}
              </span>
            </div>
          )}
        </div>

        {/* Color Swatches */}
        {swatches.length > 0 && (
          <div className="flex items-center gap-2 mt-1.5">
            {swatches.map((color, index) => (
              <button
                key={index}
                type="button"
                onClick={() => setActiveColor(index)}
                aria-label={`Color ${color}`}
                className={`w-4.5 h-4.5 rounded-full cursor-pointer ${
                  color.toUpperCase() === '#F7F6F2' || color.toUpperCase() === '#FFFFFF'
                    ? 'border border-[#DDD8CD]'
                    : ''
                } ${
                  activeColor === index
                    ? 'ring-1 ring-[#111111] ring-offset-2 ring-offset-[#F4F1EA]'
                    : ''
                }`}
                style={{ backgroundColor: color }}
              />
            ))}
          </div>
        )}
      </div>
    </div>
  )
}

export default Products
