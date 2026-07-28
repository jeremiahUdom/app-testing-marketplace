interface LandingSectionHeadingProps {
  eyebrow: string
  title: string
}

const LandingSectionHeading = ({ eyebrow, title }: LandingSectionHeadingProps) => {
  return (
    <div className="mb-10 sm:mb-12 md:mb-16 px-4">
      <p className="text-xs sm:text-sm font-semibold text-primary uppercase tracking-wider mb-2 sm:mb-3">
        {eyebrow}
      </p>
      <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold text-foreground leading-tight max-w-2xl mx-auto">
        {title}
      </h2>
    </div>
  )
}

export default LandingSectionHeading