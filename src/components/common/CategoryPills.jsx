import React from 'react'

const CategoryPills = ({
  categories = [],
  activeCategory,
  onSelect,
  className = '',
}) => {
  return (
    <div className={`flex items-center gap-2 flex-wrap ${className}`}>
      {categories.map((category) => {
        const isActive = activeCategory === category
        return (
          <button
            key={category}
            type="button"
            onClick={() => onSelect(category)}
            className={`rounded-full px-5 py-2.5 font-lume font-medium text-[14px] leading-none transition-colors duration-300 ease-in-out cursor-pointer border ${
              isActive
                ? 'bg-[#111111] text-white border-[#111111]'
                : 'bg-white text-[#111111] border-[#E2DDD2] hover:bg-[#111111] hover:text-white hover:border-[#111111]'
            }`}
          >
            {category}
          </button>
        )
      })}
    </div>
  )
}

export default CategoryPills
