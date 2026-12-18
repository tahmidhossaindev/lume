import React from 'react'
import * as AccordionPrimitive from '@radix-ui/react-accordion'
import { ChevronDown, Minus, Plus } from 'lucide-react'

const Accordion = AccordionPrimitive.Root

const AccordionItem = ({ className = '', ...props }) => (
  <AccordionPrimitive.Item
    className={`border-b border-[#E2DDD2] ${className}`}
    {...props}
  />
)

const AccordionTrigger = ({
  className = '',
  icon = 'chevron',
  children,
  ...props
}) => (
  <AccordionPrimitive.Header className="flex">
    <AccordionPrimitive.Trigger
      className={`group flex flex-1 items-center justify-between py-5 text-left font-lume text-[14px] font-semibold text-[#111111] transition-all cursor-pointer outline-none focus:outline-none focus-visible:outline-none ${
        icon === 'chevron' ? '[&[data-state=open]>svg]:rotate-180' : ''
      } ${className}`}
      {...props}
    >
      {children}
      {icon === 'plus' ? (
        <>
          <Plus className="h-4 w-4 shrink-0 text-[#6B675F] group-data-[state=open]:hidden" />
          <Minus className="h-4 w-4 shrink-0 text-[#6B675F] hidden group-data-[state=open]:block" />
        </>
      ) : (
        <ChevronDown className="h-4 w-4 shrink-0 text-[#6B675F] transition-transform duration-200" />
      )}
    </AccordionPrimitive.Trigger>
  </AccordionPrimitive.Header>
)

const AccordionContent = ({ className = '', children, ...props }) => (
  <AccordionPrimitive.Content
    className="overflow-hidden text-[14px] data-[state=closed]:animate-accordion-up data-[state=open]:animate-accordion-down"
    {...props}
  >
    <div className={`px-1 pb-5 pt-0 ${className}`}>{children}</div>
  </AccordionPrimitive.Content>
)

export { Accordion, AccordionItem, AccordionTrigger, AccordionContent }
