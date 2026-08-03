import Link from 'next/link'

interface Props {
  index: string
  title: string
  description: string
  action: string
  link: string
}
const OnboardingStep = ({
  index,
  title,
  description,
  action,
  link,
}: Props) => {
  return (
    <div className='flex justify-between items-center border border-border-soft rounded-md bg-surface px-4 py-2'>
      <span>
          <p className='text-foreground text-base font-medium mb-2'>{title}</p>
          <p className='text-muted text-sm'>{description}</p>
        </span>
      <Link href={link}>
        <button>
          {action}
        </button>
      </Link>
    </div>
  )
}

export default OnboardingStep