import { Zap } from 'lucide-react'

const HeroEyebrowBadge = () => {
  return (
    <div
      className="flex items-center gap-2 border px-4 py-1.5 rounded-full mb-10 border-border-soft"
    >
      <Zap className="w-4 h-4 text-primary" />
      <p className='text-sm font-medium text-primary'>
        Built for Android developers
      </p>
    </div>
  )
}

export default HeroEyebrowBadge