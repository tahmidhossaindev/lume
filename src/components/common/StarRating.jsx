import React from 'react'
import { FaRegStar, FaStar } from 'react-icons/fa'

const StarRating = ({ rating = 0, size = 13, className = '' }) => {
  const rounded = Math.round(Number(rating) || 0)

  return (
    <div className={`flex items-center gap-1 ${className}`}>
      {[1, 2, 3, 4, 5].map((star) =>
        star <= rounded ? (
          <FaStar
            key={star}
            style={{ fontSize: `${size}px` }}
            className="text-[#111111]"
          />
        ) : (
          <FaRegStar
            key={star}
            style={{ fontSize: `${size}px` }}
            className="text-[#B8B2A6]"
          />
        )
      )}
    </div>
  )
}

export default StarRating
