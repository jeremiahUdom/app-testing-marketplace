import { errorContent, genericError } from "@/features/auth/constants/error-content"
import { isKnownErrorCode } from "@/features/auth/helpers/is-known-error-code"
import ErrorSection from "@/features/auth/components/error-section"
import AuthIntro from "@/features/auth/components/auth-intro"

type SearchParams = Promise<{ code?: string | string[] }>

const Page = async ({ searchParams }: { searchParams: SearchParams }) => {
  const { code } = await searchParams
  const error =
    typeof code === "string" && isKnownErrorCode(code)
      ? errorContent[code]
      : genericError

  return (
    <main className="relative min-h-screen overflow-hidden bg-background px-4 py-4 sm:p-6 lg:p-8">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_top_left,var(--primary)_0,transparent_26rem)] opacity-10"
      />
      <div className="relative mx-auto grid min-h-[calc(100vh-2rem)] w-full max-w-6xl overflow-hidden rounded-2xl border border-border/80 bg-card shadow-2xl shadow-primary/10 sm:min-h-[calc(100vh-3rem)] lg:grid-cols-[1.05fr_0.95fr]">
        <AuthIntro />
        <ErrorSection error={error} />
      </div>
    </main>
  )
}

export default Page
