
"use client"

import { ChangeEvent, useEffect, useId, useRef, useState } from "react"
import { useForm, useWatch } from "react-hook-form"
import { zodResolver } from "@hookform/resolvers/zod"
import { Loader2, Plus } from "lucide-react"

import { Button } from "@/components/ui/button"
import {
  Field,
  FieldDescription,
  FieldError,
  FieldGroup,
  FieldLabel,
} from "@/components/ui/field"
import { Input } from "@/components/ui/input"
import { Textarea } from "@/components/ui/textarea"

import {
  createCampaignSchema,
  type CreateCampaignInput,
} from "@/features/campaigns/schema/campaign-schema"

import AppIconPicker from "@/features/campaigns/components/app-icon-picker"
import TestingInstructionsField from "@/features/campaigns/components/testing-instructions-field"

type CampaignFormProps = {
  defaultValues: CreateCampaignInput
  existingIconUrl?: string | null
  submitLabel: string
  onSubmit: (
    data: CreateCampaignInput,
    removeExistingIcon: boolean
  ) => Promise<void>
}

const CampaignForm = ({
  defaultValues,
  existingIconUrl = null,
  submitLabel,
  onSubmit,
}: CampaignFormProps) => {
  const fileInputRef = useRef<HTMLInputElement>(null)
  const descriptionHintId = useId()
  const [iconPreview, setIconPreview] = useState<string | null>(null)
  const [removeExistingIcon, setRemoveExistingIcon] = useState(false)

  const form = useForm<CreateCampaignInput>({
    resolver: zodResolver(createCampaignSchema),
    defaultValues,
  })

  const { isSubmitting, errors } = form.formState

  const instructions =
    useWatch({ control: form.control, name: "instructions" }) ??
    defaultValues.instructions

  const description =
    useWatch({ control: form.control, name: "description" }) ??
    defaultValues.description

  useEffect(() => {
    return () => {
      if (iconPreview) URL.revokeObjectURL(iconPreview)
    }
  }, [iconPreview])

  const selectIcon = (event: ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0]
    if (!file) return

    if (iconPreview) URL.revokeObjectURL(iconPreview)

    setIconPreview(URL.createObjectURL(file))
    setRemoveExistingIcon(false)

    form.setValue("appIcon", file, {
      shouldDirty: true,
      shouldValidate: true,
    })
  }

  const removeIcon = () => {
    if (iconPreview) URL.revokeObjectURL(iconPreview)

    setIconPreview(null)
    setRemoveExistingIcon(!!existingIconUrl)

    if (fileInputRef.current) {
      fileInputRef.current.value = ""
    }

    form.setValue("appIcon", null, {
      shouldDirty: true,
      shouldValidate: true,
    })
  }

  const removeInstruction = (index: number) => {
    if (instructions.length === 1) return

    form.setValue(
      "instructions",
      instructions.filter((_, itemIndex) => itemIndex !== index),
      { shouldDirty: true, shouldValidate: true }
    )
  }

  const addInstruction = () => {
    form.setValue("instructions", [...instructions, ""], {
      shouldDirty: true,
    })
  }

  return (
    <form
      onSubmit={form.handleSubmit((data) =>
        onSubmit(data, removeExistingIcon)
      )}
      className="rounded-lg border border-border bg-card p-4 sm:p-6"
    >
      <FieldGroup className="gap-7">
        <Field>
          <FieldLabel htmlFor="appName">
            App name <span aria-hidden="true" className="text-destructive">*</span>
          </FieldLabel>

          <Input
            id="appName"
            {...form.register("appName")}
            placeholder="e.g. Trackly — Habit Tracker"
            autoComplete="organization"
            required
            aria-invalid={!!errors.appName}
            aria-describedby={errors.appName ? "app-name-error" : undefined}
            className="h-10"
          />

          {errors.appName && (
            <FieldError id="app-name-error">
              {errors.appName.message}
            </FieldError>
          )}
        </Field>

        <Field>
          <FieldLabel htmlFor="appIcon">
            App icon <span className="font-normal text-muted-foreground">(optional)</span>
          </FieldLabel>

          <FieldDescription>
            Upload a square image to help testers recognize your app.
          </FieldDescription>

          <AppIconPicker
            iconPreview={iconPreview}
            existingIconUrl={
              removeExistingIcon ? null : existingIconUrl
            }
            fileInputRef={fileInputRef}
            selectIcon={selectIcon}
            removeIcon={removeIcon}
          />

          {errors.appIcon && (
            <FieldError>{errors.appIcon.message}</FieldError>
          )}
        </Field>

        <Field>
          <FieldLabel htmlFor="description">
            Description <span aria-hidden="true" className="text-destructive">*</span>
          </FieldLabel>

          <Textarea
            id="description"
            {...form.register("description")}
            placeholder="Briefly describe your app and what testers should know before getting started."
            maxLength={500}
            required
            aria-invalid={!!errors.description}
            aria-describedby={`${descriptionHintId}${errors.description ? " description-error" : ""}`}
            className="min-h-28 resize-y"
          />

          <div className="flex justify-between gap-4">
            <FieldDescription id={descriptionHintId}>
              Keep it clear and helpful.
            </FieldDescription>

            <span className="text-xs text-muted-foreground">
              {description.length}/500
            </span>
          </div>

          {errors.description && (
            <FieldError id="description-error">
              {errors.description.message}
            </FieldError>
          )}
        </Field>

        <Field>
          <FieldLabel>
            Testing instructions <span aria-hidden="true" className="text-destructive">*</span>
          </FieldLabel>

          <FieldDescription>
            List the actions you would like testers to complete.
          </FieldDescription>

          <div
            className="space-y-2"
            aria-describedby={errors.instructions ? "instructions-error" : undefined}
          >
            {instructions.map((instruction, index) => (
              <TestingInstructionsField
                key={index}
                form={form}
                index={index}
                removeInstruction={removeInstruction}
                canRemove={instructions.length > 1}
              />
            ))}
          </div>

          {errors.instructions?.message && (
            <FieldError id="instructions-error">
              {errors.instructions.message}
            </FieldError>
          )}

          <Button
            type="button"
            variant="outline"
            onClick={addInstruction}
            className="self-start"
          >
            <Plus data-icon="inline-start" aria-hidden="true" />
            Add instruction
          </Button>
        </Field>

        <div className="grid gap-7 sm:grid-cols-2">
          <Field>
            <FieldLabel htmlFor="testingLink">
              Testing link <span aria-hidden="true" className="text-destructive">*</span>
            </FieldLabel>

            <Input
              id="testingLink"
              type="url"
              inputMode="url"
              {...form.register("testingLink")}
              placeholder="https://play.google.com/..."
              required
              aria-invalid={!!errors.testingLink}
              aria-describedby={errors.testingLink ? "testing-link-error" : undefined}
              className="h-10"
            />

            {errors.testingLink && (
              <FieldError id="testing-link-error">
                {errors.testingLink.message}
              </FieldError>
            )}
          </Field>

          <Field>
            <FieldLabel htmlFor="contactEmail">
              Contact email <span aria-hidden="true" className="text-destructive">*</span>
            </FieldLabel>

            <Input
              id="contactEmail"
              type="email"
              inputMode="email"
              autoComplete="email"
              {...form.register("contactEmail")}
              placeholder="you@example.com"
              required
              aria-invalid={!!errors.contactEmail}
              aria-describedby={errors.contactEmail ? "contact-email-error" : undefined}
              className="h-10"
            />

            {errors.contactEmail && (
              <FieldError id="contact-email-error">
                {errors.contactEmail.message}
              </FieldError>
            )}
          </Field>
        </div>

        <div className="flex justify-end border-t border-border pt-5">
          <Button
            type="submit"
            size="lg"
            disabled={isSubmitting}
            aria-busy={isSubmitting}
          >
            {isSubmitting && (
              <Loader2
                data-icon="inline-start"
                className="animate-spin"
                aria-hidden="true"
              />
            )}

            {isSubmitting ? "Saving..." : submitLabel}
          </Button>
        </div>
      </FieldGroup>
    </form>
  )
}

export default CampaignForm
