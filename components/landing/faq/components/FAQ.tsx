import LandingSectionHeading from '@/components/ui/SectionHeading'
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion"
import { FAQs } from '../constants/mockfaqs'

const FAQ = () => {
  return (
    <section className="pt-20 sm:pt-24 md:pt-28 pb-20 sm:pb-24 md:pb-28 px-4">
      <div className="max-w-7xl mx-auto my-0">
        <div className="text-center">
          <LandingSectionHeading eyebrow="FAQ" title="Common questions" />
        </div>

        <Accordion multiple className="max-w-2xl mx-auto my-0">
          {
            FAQs.map((item) => (
              <AccordionItem key={item.id} value={item.id}>
                <AccordionTrigger>{item.question}</AccordionTrigger>
                <AccordionContent className="text-muted-foreground">
                  {item.answer}
                </AccordionContent>
              </AccordionItem>
            ))
          }
        </Accordion>
      </div>
    </section>
  )
}

export default FAQ