import { Input } from "@/components/ui/input"
import { Button } from "@/components/ui/button"
import { Trash2 } from "lucide-react"
import type { UseFormReturn } from "react-hook-form"
import type { CreateCampaignInput } from "@/features/campaigns/schema/campaign-schema"

type TestingInstructionsFieldProps = {
  form: UseFormReturn<CreateCampaignInput>
  index: number
  removeInstruction: (index: number) => void
  canRemove: boolean
}

const TestingInstructionsField = ({
  form,
  index,
  removeInstruction,
  canRemove,
}: TestingInstructionsFieldProps) => {
  const error = form.formState.errors.instructions?.[index]

  return (
    <div className="flex items-center gap-2">
      <span
        className="flex size-8 shrink-0 items-center justify-center rounded-md bg-primary/10 text-sm font-medium text-primary"
        aria-hidden="true"
      >
        {index + 1}
      </span>

      <Input
        {...form.register(`instructions.${index}`)}
        placeholder={`e.g. Complete step ${index + 1} in the onboarding flow`}
        aria-label={`Testing instruction ${index + 1}`}
        aria-invalid={!!error}
        className="h-10"
      />

      <Button
        type="button"
        variant="ghost"
        size="icon"
        onClick={() => removeInstruction(index)}
        disabled={!canRemove}
        aria-label={`Remove testing instruction ${index + 1}`}
      >
        <Trash2 aria-hidden="true" />
      </Button>
    </div>
  )
}

export default TestingInstructionsField