import HeroStatItem from './HeroStatItem'

const heroStats = [
  '1,240+ campaigns run',
  '4,800+ testers',
  'Free to start',
]

const HeroStats = () => {
  return (
    <>
      {heroStats.map((label) => (
        <HeroStatItem key={label} label={label} />
      ))}
    </>
  )
}

export default HeroStats