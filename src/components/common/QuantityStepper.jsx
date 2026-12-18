import React from 'react'
import { FiMinus, FiPlus } from 'react-icons/fi'

const QuantityStepper = ({
  value,
  onDecrease,
  onIncrease,
  min = 1,
  max = 99,
  size = 'sm',
}) => {
  const buttonClass = size === 'sm' ? 'w-8.5 h-8.5' : 'w-10 h-10'
  const iconSize = size === 'sm' ? 14 : 15
  const textSize = size === 'sm' ? 'text-[15px] w-9' : 'text-[15px] w-10'

  return (
    <div className="inline-flex items-center bg-white border border-[#E2DDD2] rounded-full p-1.5">
      <button
        type="button"
        onClick={onDecrease}
        disabled={value <= min}
        aria-label="Decrease quantity"
        className={`flex items-center justify-center rounded-full bg-[#F4F1EA] text-[#111111] hover:bg-[#111111] hover:text-white transition-colors duration-200 cursor-pointer disabled:opacity-45 disabled:cursor-not-allowed disabled:hover:bg-[#F4F1EA] disabled:hover:text-[#111111] ${buttonClass}`}
      >
        <FiMinus size={iconSize} />
      </button>
      <span
        className={`text-center font-lume font-semibold text-[#111111] tabular-nums ${textSize}`}
      >
        {value}
      </span>
      <button
        type="button"
        onClick={onIncrease}
        disabled={value >= max}
        aria-label="Increase quantity"
        className={`flex items-center justify-center rounded-full bg-[#F4F1EA] text-[#111111] hover:bg-[#111111] hover:text-white transition-colors duration-200 cursor-pointer disabled:opacity-45 disabled:cursor-not-allowed disabled:hover:bg-[#F4F1EA] disabled:hover:text-[#111111] ${buttonClass}`}
      >
        <FiPlus size={iconSize} />
      </button>
    </div>
  )
}

export default QuantityStepper
