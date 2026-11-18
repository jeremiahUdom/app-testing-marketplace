import React from 'react'

const EmailConfirmationMessage = ({
  message,
}: {
  message: string | undefined
}) => {
  return (
    <div
      className="rounded-lg border border-border bg-muted/40 p-5 text-center"
      role="status"
    >
      <h2 className="font-semibold">Check your email</h2>
      <p className="mt-2 text-sm text-muted-foreground">
        {message}
      </p>
      <p className="mt-3 text-xs text-muted-foreground">
        Didn&apos;t receive the email? Check your spam folder.
      </p>
    </div>
  )
}

export default EmailConfirmationMessage