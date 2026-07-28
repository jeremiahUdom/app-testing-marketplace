// features/faq/components/FAQAccordionItem.tsx
"use client"

import { useState } from 'react'
import { ChevronDown } from 'lucide-react'
import type { FAQItem } from '../types'

interface FAQAccordionItemProps {
  faq: FAQItem
}

const FAQAccordionItem = ({ faq }: FAQAccordionItemProps) => {
  const [isOpen, setIsOpen] = useState(false)

  return (
    <div className="border-b border-border-soft">
      <button
        onClick={() => setIsOpen(!isOpen)}
        className="w-full flex items-center justify-between gap-4 py-5 text-left"
      >
        <span className="font-semibold text-foreground">{faq.question}</span>
        <ChevronDown
          className={`w-5 h-5 shrink-0 text-muted transition-transform duration-300 ${
            isOpen ? 'rotate-180' : ''
          }`}
        />
      </button>

      <div
        className={`grid transition-all duration-300 ease-in-out ${
          isOpen ? 'grid-rows-[1fr] opacity-100' : 'grid-rows-[0fr] opacity-0'
        }`}
      >
        <div className="overflow-hidden">
          <p className="text-sm text-muted leading-relaxed pb-5">
            {faq.answer}
          </p>
        </div>
      </div>
    </div>
  )
}

export default FAQAccordionItem