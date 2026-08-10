// components/form-field.tsx
import { Field, FieldDescription, FieldError, FieldLabel } from '@/components/ui/field'
import { ReactNode } from 'react'

type FormFieldProps = {
  label: string
  htmlFor: string
  error?: string
  children: ReactNode
  description?: string
}

export function FormField({ label, htmlFor, error, children, description }: FormFieldProps) {
  return (
    <Field>
      <FieldLabel htmlFor={htmlFor}>{label}</FieldLabel>
      {
        description &&
        <FieldDescription className='text-xs text-muted-foreground'>{description}</FieldDescription>
      }
      {children}
      {error && <FieldError className="text-xs text-destructive">{error}</FieldError>}
    </Field>
  )
}