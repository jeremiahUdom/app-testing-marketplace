interface WhyTestasCardProps {
  icon: React.ReactNode
  title: string
  description: string
}

const WhyTestasCard = ({ icon, title, description }: WhyTestasCardProps) => {
  return (
    <div className="flex gap-4 p-6 rounded-2xl border border-border-soft hover:border-primary/40 hover:bg-surface/50 transition-colors">
      <div className="shrink-0 w-10 h-10 flex items-center justify-center rounded-lg bg-primary/10 text-primary">
        {icon}
      </div>
      <div>
        <h3 className="font-semibold text-foreground mb-1.5">
          {title}
        </h3>
        <p className="text-sm text-muted-foreground leading-relaxed">
          {description}
        </p>
      </div>
    </div>
  )
}

export default WhyTestasCard