interface HowItWorksCardProps {
  icon: React.ReactNode
  number: string
  description: string
}

const HowItWorksCard = ({ icon, number, description }: HowItWorksCardProps) => {
  return (
    <div className="bg-primary/5 border border-primary/20 rounded-2xl p-6 hover:bg-primary/10 transition-colors">
      <div className="flex items-center gap-3 mb-6">
        <div className="w-10 h-10 flex items-center justify-center rounded-lg bg-primary/10 text-primary">
          {icon}
        </div>
        <span className="text-sm font-mono text-muted-foreground">{number}</span>
      </div>
      <p className="text-sm text-muted-foreground leading-relaxed">
        {description}
      </p>
    </div>
  )
}

export default HowItWorksCard