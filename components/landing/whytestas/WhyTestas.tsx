import LandingSectionHeading from '../../ui/SectionHeading'
import WhyTestasGrid from './WhyTestasGrid'

const WhyTestas = () => {
  return (
    <div className='bg-background pt-20 sm:pt-24 md:pt-28 px-4'>
      <div className="max-w-6xl mx-auto my-0">
        <div className='text-center'>
          <LandingSectionHeading title='Why developers use Testas' eyebrow='Built for the Play Store journey' />
        </div>
        <WhyTestasGrid />
      </div>
    </div>
  )
}

export default WhyTestas