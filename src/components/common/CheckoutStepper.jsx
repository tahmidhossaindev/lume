import React from 'react'
import { Link } from 'react-router-dom'
import { FiCheck } from 'react-icons/fi'

const STEPS = [
  { id: 1, label: 'Bag', to: '/cart' },
  { id: 2, label: 'Information' },
  { id: 3, label: 'Shipping' },
  { id: 4, label: 'Payment' },
  { id: 5, label: 'Review' },
]

const CheckoutStepper = ({ currentStep = 4 }) => {
  return (
    <div className="flex items-center justify-center gap-2 sm:gap-4 flex-wrap font-lume mb-10">
      {STEPS.map((step, index) => {
        const isDone = step.id < currentStep
        const isActive = step.id === currentStep

        const content = (
          <div className="flex items-center gap-2">
            <span
              className={`flex items-center justify-center w-6 h-6 rounded-full text-[12px] font-semibold shrink-0 transition-colors ${
                isDone
                  ? 'bg-[#111111] text-white'
                  : isActive
                    ? 'bg-[#D2F25C] text-[#111111]'
                    : 'bg-transparent border border-[#CFCBC2] text-[#9A9488]'
              }`}
            >
              {isDone ? <FiCheck size={12} /> : step.id}
            </span>
            <span
              className={`text-[13px] ${
                isDone || isActive
                  ? 'font-semibold text-[#111111]'
                  : 'font-medium text-[#9A9488]'
              }`}
            >
              {step.label}
            </span>
          </div>
        )

        return (
          <React.Fragment key={step.id}>
            {step.to ? (
              <Link to={step.to} className="hover:opacity-75 transition-opacity">
                {content}
              </Link>
            ) : (
              content
            )}
            {index < STEPS.length - 1 && (
              <span className="hidden sm:block w-8 h-px bg-[#CFCBC2]" />
            )}
          </React.Fragment>
        )
      })}
    </div>
  )
}

export default CheckoutStepper
