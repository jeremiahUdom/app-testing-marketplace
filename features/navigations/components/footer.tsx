import AppLogo from "@/components/ui/app-logo"

const Footer = async () => {

  return (
    <footer className="border-t border-border px-5 py-8 sm:px-6">
      <div className="mx-auto flex max-w-6xl flex-col gap-6 sm:flex-row sm:items-center sm:justify-between">
        <div className="flex items-center gap-3">
          <AppLogo />
          <div>
            <p className="text-sm font-semibold text-foreground">TMA</p>
            <p className="text-xs text-muted-foreground">
              Android app testing, together.
            </p>
          </div>
        </div>
      </div>
    </footer>
  )
}

export default Footer
