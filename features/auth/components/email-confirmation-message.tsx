import Link from "next/link"

const EmailConfirmationMessage = () => {
  return (
    <div
      className="rounded-lg border border-border bg-muted/40 p-5 text-center"
      role="status"
    >
      <h2 className="font-semibold">Check your email</h2>
      <p className="mt-2 text-sm text-muted-foreground">
        We&apos;ve sent you a confirmation link. Click the link in your email to
        verify your address and activate your account.
      </p>
      <p className="mt-3 text-xs text-muted-foreground">
        Didn&apos;t receive the email? Check your spam or junk folder. You can also
        request another confirmation email.{" "}
        <Link
          href="/resend-confirmation"
          className="font-medium text-primary underline-offset-4 hover:underline"
        >
          Resend confirmation email
        </Link>
      </p>
      <p className="mt-3 text-xs text-muted-foreground">
        Already confirmed your email?{" "}
        <Link
          href="/login"
          className="font-medium text-primary underline-offset-4 hover:underline"
        >
          Log in
        </Link>
      </p>
    </div>
  )
}

export default EmailConfirmationMessage
