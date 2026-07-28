// features/faq/components/FAQList.tsx
import FAQAccordionItem from './FAQAccordionItem'
import type { FAQItem } from '../types'

interface FAQListProps {
  faqs: FAQItem[]
}

const FAQList = ({ faqs }: FAQListProps) => {
  return (
    <div className="max-w-3xl mx-auto">
      {faqs.map((faq) => (
        <FAQAccordionItem key={faq.id} faq={faq} />
      ))}
    </div>
  )
}

export default FAQList