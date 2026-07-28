import LandingSectionHeading from '../../ui/SectionHeading'
import HowItWorksGrid from './HowItWorksGrid'

const HowItWorks = () => {
  return (
    <section className="bg-background pt-20 sm:pt-24 md:pt-28 px-4" id='how-it-works'>
      <div className="max-w-6xl mx-auto my-0">
        <div className="text-center">
          <LandingSectionHeading eyebrow="How it works" title="Simple credit economy" />  
        </div>
        <HowItWorksGrid />
      </div>
    </section>
  )
}

export default HowItWorks