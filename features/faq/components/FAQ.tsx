// features/faq/components/FAQSection.tsx
import LandingSectionHeading from '@/components/ui/SectionHeading'
import FAQList from './FAQList'
import type { FAQItem } from '../types'

interface FAQProps {
  faqs: FAQItem[]
}

const FAQ = ({ faqs }: FAQProps) => {
  return (
    <section className="bg-background pt-20 sm:pt-24 md:pt-28 pb-20 sm:pb-24 md:pb-28 px-4">
      <div className="text-center">
        <LandingSectionHeading eyebrow="FAQ" title="Common questions" />
      </div>
      <FAQList faqs={faqs} />
    </section>
  )
}

export default FAQ