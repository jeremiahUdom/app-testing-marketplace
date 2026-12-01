
import { Check, ClipboardCheck } from "lucide-react"

type CampaignInstructionsProps = {
  instructions: string[] | null
}

const CampaignInstructions = ({
  instructions,
}: CampaignInstructionsProps) => {
  const steps = instructions ?? []

  return (
    <section className="rounded-2xl border border-border bg-card px-5 py-7 sm:mt-8 sm:px-8 sm:py-9">
      <div className="max-w-2xl">
        <div className="flex items-center gap-3">
          <div className="flex size-9 items-center justify-center rounded-xl bg-accent text-accent-foreground">
            <ClipboardCheck className="size-4" aria-hidden="true" />
          </div>
          <div>
            <p className="text-xs font-medium tracking-[0.18em] text-primary uppercase">
              Getting started
            </p>
            <h2 className="mt-1 text-xl font-semibold text-foreground">
              Testing instructions
            </h2>
          </div>
        </div>

        <ol className="mt-7 space-y-0">
          {steps.map((instruction, index) => (
            <li
              key={`${index}-${instruction}`}
              className="grid grid-cols-[2.5rem_minmax(0,1fr)] gap-4 pb-6 last:pb-0"
            >
              <div className="relative flex justify-center">
                {index < steps.length - 1 && (
                  <span
                    className="absolute top-10 bottom-0 w-px bg-border"
                    aria-hidden="true"
                  />
                )}
                <span className="z-10 flex size-9 items-center justify-center rounded-full border border-primary/20 bg-primary/10 text-sm font-semibold text-primary">
                  {index + 1}
                </span>
              </div>
              <div className="pt-1.5">
                <p className="text-sm leading-6 text-foreground sm:text-base">
                  {instruction}
                </p>
              </div>
            </li>
          ))}
        </ol>

        <div className="mt-7 flex items-start gap-3 rounded-xl bg-muted/60 p-4 text-sm leading-6 text-muted-foreground">
          <Check
            className="mt-0.5 size-4 shrink-0 text-primary"
            aria-hidden="true"
          />
          Follow each step in order so your testing experience is consistent and helpful.
        </div>
      </div>
    </section>
  )
}

export default CampaignInstructions
