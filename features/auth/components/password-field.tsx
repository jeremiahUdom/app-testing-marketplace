
"use client"

import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { EyeOff, Eye } from "lucide-react"
import { useState } from "react"

const PasswordField = ({
  id,
  name,
  label,
  error,
  autoComplete,
}: {
  id: string
  name: string
  label: string
  error?: string
  autoComplete?: string
}) => {
  const [isVisible, setIsVisible] = useState(false)

  return (
    <div className="space-y-2">
      <Label htmlFor={id}>{label}</Label>

      <div className="relative">
        <Input
          id={id}
          name={name}
          type={isVisible ? "text" : "password"}
          placeholder="Enter your password"
          autoComplete={autoComplete}
          className="h-11 pr-11"
          aria-invalid={!!error}
          aria-describedby={error ? `${id}-error` : undefined}
        />

        <Button
          type="button"
          variant="ghost"
          size="icon"
          className="absolute inset-y-0 right-0 my-auto size-10 text-muted-foreground hover:bg-transparent hover:text-foreground"
          onClick={() => setIsVisible((visible) => !visible)}
          aria-label={isVisible ? "Hide password" : "Show password"}
          aria-pressed={isVisible}
        >
          {isVisible ? (
            <EyeOff aria-hidden="true" />
          ) : (
            <Eye aria-hidden="true" />
          )}
        </Button>
      </div>

      {error && (
        <p
          id={`${id}-error`}
          className="text-xs text-destructive"
          role="alert"
        >
          {error}
        </p>
      )}
    </div>
  )
}

export default PasswordField
