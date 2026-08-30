"use client"
import { AlertCircleIcon, XIcon } from "lucide-react"
import {
  Alert,
  AlertDescription,
  AlertTitle,
} from "@/components/ui/alert"
import { useState } from "react"

export function AlertDestructive({
  title,
  description,
}:{
  title: string,
  description: string,
}) {
  const [visible, setVisible] = useState(true)

  if (!visible) return null

  return (
    <Alert variant="destructive" className="max-w-md">
      <AlertCircleIcon />
      <AlertTitle>{title}</AlertTitle>
      <AlertDescription>
        {description}
      </AlertDescription>
      <button
        type="button"
        onClick={() => setVisible(false)}
        className="absolute top-3 right-3"
        aria-label="Close"
      >
        <XIcon className="size-4" />
      </button>
    </Alert>
  )
}
