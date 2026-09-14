"use client"
import { Checkbox } from "@/components/ui/checkbox"

export function TaskCompletionCheckbox({
  checked, 
  isPending, 
  onCompletedChange,
}:{
  checked: boolean,
  isPending: boolean,
  onCompletedChange: (completed: boolean) => void
}) {

  return (
    <Checkbox
      checked={checked}
      disabled={isPending}
      onCheckedChange={(value) => onCompletedChange(value === true) }
      className="
        size-5
        rounded-full
      "
    />
  )
}