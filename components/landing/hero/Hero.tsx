import { Play } from 'lucide-react'
import HeroEyebrowBadge from './HeroEyebrowBadge'
import Button from '../../ui/Button'
import GoogleSignupButton from '../../ui/GoogleSignupButton'
import HeroStats from './HeroStats'
import { signIn } from '@/auth'
import Link from 'next/link'

const Hero = async () => {
  const handleAuth = async () => {
    "use server"
    await signIn("google", {redirectTo: "/dashboard"})
  }

  return (
    <section
      className="relative min-h-screen flex flex-col items-center overflow-hidden pt-32 px-6 text-center"
    >
      {/* w-full mx-auto relative */}
      <div className="max-w-7xl">

        {/* Grid pattern */}
        <div className="absolute inset-0 hero-grid" />

        {/* Radial glow */}
        <div
          className="absolute top-0 left-1/2 -translate-x-1/2 w-225 h-125 rounded-full blur-3xl opacity-20 bg-primary"
        />

        {/* Content */}
        <div className="relative z-0 flex flex-col items-center">
          {/* Eyebrow badge */}
          <HeroEyebrowBadge />

          {/* Headline */}
          <h1
            className="font-extrabold leading-tight text-4xl sm:text-5xl md:text-6xl max-w-4xl text-foreground"
          >
            Get Your Android App
            <br />
            <span className='text-primary'>Closed Tested Faster.</span>
          </h1>

          {/* Subtext */}
          <p
            className="text-base md:text-lg max-w-2xl mt-6 leading-relaxed text-muted"
          >
            Create testing campaigns, earn credits by testing other apps, and meet Google
            Play closed testing requirements — all in one place.
          </p>

          {/* CTAs */}
          <div className="flex flex-col sm:flex-row items-center gap-4 mt-10">
            <Link href={"/campaigns"}>
              <Button>
                <Play className="w-4 h-4 fill-foreground" />
                Browse Campaigns
              </Button>
            </Link>

            <form action={handleAuth}>
              <GoogleSignupButton fullWidth />
            </form>
          </div>

          {/* Stats */}
          <div
            className="flex flex-wrap items-center justify-center gap-x-8 gap-y-3 text-sm mt-12 text-muted"
          >
            <HeroStats />
          </div>
        </div>
      </div>
    </section>
  )
}

export default Hero