import React from 'react'
import { Link } from 'react-router-dom'

const Breadcrumb = ({ items = [], className = '' }) => {
  return (
    <nav
      aria-label="Breadcrumb"
      className={`flex items-center gap-2 font-lume text-[14px] text-[#6B675F] ${className}`}
    >
      {items.map((item, index) => {
        const isLast = index === items.length - 1
        return (
          <React.Fragment key={`${item.label}-${index}`}>
            {isLast ? (
              <span className="text-[#111111] font-medium">{item.label}</span>
            ) : (
              <Link
                to={item.to || '/'}
                onClick={item.onClick}
                className="hover:text-[#111111] transition-colors duration-200"
              >
                {item.label}
              </Link>
            )}
            {!isLast && <span className="text-[#B3ADA1]">/</span>}
          </React.Fragment>
        )
      })}
    </nav>
  )
}

export default Breadcrumb
