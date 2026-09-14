import { ProgressAnimated } from '@/components/ui/progress-animated'
import { getTestingProgress } from '@/features/campaigns/lib/helpers/getTestingProgress'

interface TestingProgressProps {
  joinedAt: Date
  testDeadline: Date
}

const TestingProgress = ({
  joinedAt,
  testDeadline,
}: TestingProgressProps) => {
  const progress = getTestingProgress(joinedAt, testDeadline)
  const progressPercentage = (progress.currentDay / progress.totalDays) * 100

  return (
    <div className="flex flex-col gap-2 w-full p-4 bg-card rounded-lg border border-border">
      <p className="text-foreground font-semibold text-lg lg:text-2xl">
        Day {progress.currentDay} of {progress.totalDays}
      </p>

      <div>
        <ProgressAnimated value={progressPercentage} />

        <div className="flex justify-between text-sm text-muted-foreground mt-2">
          <p className="text-xs">
            {joinedAt.toLocaleDateString('en-US', {
              month: 'short',
              day: 'numeric',
            })}
          </p>

          <p className="text-warning font-semibold">
            {progress.totalDays - progress.currentDay} Days Left
          </p>

          <p className="text-xs">
            {testDeadline.toLocaleDateString('en-US', {
              month: 'short',
              day: 'numeric',
            })}
          </p>
        </div>
      </div>
    </div>
  )
}

export default TestingProgress