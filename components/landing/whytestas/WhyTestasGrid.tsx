import { Shield, Zap, Link2, BookOpen, TrendingUp, CheckCircle } from 'lucide-react'
import WhyTestasCard from './WhyTestasCard'

const features = [
  {
    icon: <Shield className="w-5 h-5" />,
    title: 'Real developer testers',
    description: 'Every tester is a developer. You get high-quality, technical feedback.',
  },
  {
    icon: <Zap className="w-5 h-5" />,
    title: 'Fast turnaround',
    description: 'Campaigns typically fill within 24-48 hours. Meet your 14-day requirement on schedule.',
  },
  {
    icon: <Link2 className="w-5 h-5" />,
    title: 'Self-sustaining economy',
    description: 'Test others to earn credits. Reinvest credits into your own campaigns.',
  },
  {
    icon: <BookOpen className="w-5 h-5" />,
    title: 'Structured feedback',
    description: 'Testers follow your instructions. Get the exact insights you need.',
  },
  {
    icon: <TrendingUp className="w-5 h-5" />,
    title: 'Track progress',
    description: 'Monitor tester submissions, approve feedback, and see campaign analytics.',
  },
  {
    icon: <CheckCircle className="w-5 h-5" />,
    title: 'Google Play compliant',
    description: 'Designed specifically to help meet Google Play closed testing requirements.',
  },
]

const WhyTestasGrid = () => {
  return (
    <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
      {features.map((feature) => (
        <WhyTestasCard key={feature.title} {...feature} />
      ))}
    </div>
  )
}

export default WhyTestasGrid