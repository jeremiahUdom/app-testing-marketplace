import Link from "next/link"
import { ArrowLeft, Home, SearchX } from "lucide-react"

import { Button } from "@/components/ui/button"

const NotFound = () => {
  return (
    <main className="flex min-h-[70vh] flex-1 items-center justify-center px-5 py-16">
      <div className="flex w-full max-w-md flex-col items-center text-center">
        <div className="flex size-16 items-center justify-center rounded-2xl bg-muted text-muted-foreground">
          <SearchX className="size-8" aria-hidden="true" />
        </div>

        <p className="mt-8 text-sm font-semibold tracking-[0.2em] text-primary">
          ERROR 404
        </p>

        <h1 className="mt-3 text-3xl font-bold tracking-tight text-foreground sm:text-4xl">
          Page not found
        </h1>

        <p className="mt-4 text-sm leading-6 text-muted-foreground">
          Sorry, we couldn&apos;t find the page you&apos;re looking for. It may have
          been moved, deleted, or never existed.
        </p>

        <div className="mt-8 flex w-full flex-col gap-3 sm:flex-row sm:justify-center">
          <Button render={<Link href="/" />} nativeButton={false}>
            <Home className="size-4" aria-hidden="true" />
            Go home
          </Button>

          <Button variant="outline" render={<Link href="/campaigns" />} nativeButton={false}>
            <ArrowLeft className="size-4" aria-hidden="true" />
            Browse campaigns
          </Button>
        </div>
      </div>
    </main>
  )
}

export default NotFound