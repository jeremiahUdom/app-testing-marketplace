"use client"

import { AlertDestructive } from "@/components/ui/alert-destructive"

type ErrorStackProps = {
  errors: {
    id: string
    title: string
    message: string
  }[]
}

const ErrorStack = ({ errors }: ErrorStackProps) => {

  if (errors.length === 0) {
    return null
  }


  return (
    <div className="absolute top-4 left-6 right-6 z-50 flex flex-col gap-3 sm:left-auto sm:w-full sm:max-w-87.5">
      {errors.map((error) => (
        <AlertDestructive
          key={error.id}
          title={error.title}
          description={error.message}
        />
      ))}
    </div>
  )
}

export default ErrorStack