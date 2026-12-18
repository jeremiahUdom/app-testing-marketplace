
import { ClipboardPlus, SearchCheck } from "lucide-react"

const howItWorks = [
  {
    icon: ClipboardPlus,
    title: "Publish a campaign",
    description:
      "Share your app, explain what needs testing, and provide clear instructions for people who want to try it."
  },
  {
    icon: SearchCheck,
    title: "Discover apps to test",
    description:
      "Browse available campaigns, find apps that interest you, and join a testing opportunity."
  }
]

const HowItWorks = () => {
  return (
    <section className="border-y border-border bg-muted/35 px-5 py-16 sm:px-6 sm:py-20">
      <div className="mx-auto max-w-6xl">
        <div className="max-w-xl">
          <p className="text-xs font-semibold tracking-[0.18em] text-primary uppercase">
            How it works
          </p>
          <h2 className="mt-3 text-2xl font-semibold tracking-tight text-foreground sm:text-3xl">
            Two clear ways to take part.
          </h2>
        </div>

        <div className="mt-9 grid gap-4 md:grid-cols-2">
          {howItWorks.map((item) => (
            <article
              key={item.title}
              className="border border-border bg-card p-6 sm:p-7"
            >
              <item.icon className="size-6 text-primary" aria-hidden="true" />
              <h3 className="mt-5 text-lg font-semibold text-foreground">
                {item.title}
              </h3>
              <p className="mt-2 max-w-md text-sm leading-6 text-muted-foreground">
                {item.description}
              </p>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}

export default HowItWorks
