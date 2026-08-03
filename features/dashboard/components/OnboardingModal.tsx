import { ONBOARDING_STEPS } from "../constant/onboardingSteps"
import OnboardingStep from "./OnboardingStep"

const OnboardingModal = () => {
  return (
    <div className="gap-2 bg-card p-4 mt-10 rounded-lg border border-border-soft">
      <div className="mb-6">
        <h2 className='text-foreground font-semibold text-lg'>
          Get Started
        </h2>
        <p className="text-muted text-sm mt-2">Complete these steps to set up your account and start creating campaigns.</p>
      </div>
      <div className="flex flex-col gap-4">
        {
          ONBOARDING_STEPS.map((item) => (
            <OnboardingStep 
              key={item.id} 
              index={item.id}
              title={item.title}
              description={item.description}
              action={item.action}
              link={item.link}
            />
          ))
        }
      </div>
    </div>
  )
}

export default OnboardingModal