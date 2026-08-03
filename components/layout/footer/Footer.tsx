import FooterLinks from "./FooterLinks";

const Footer = () => {
  return (
    <footer className="bg-surface border-t border-border-soft px-6 pt-16 pb-8">
      <div className="max-w-6xl mx-auto">
        {/* Top row: brand + link columns */}
        <div className="flex flex-col md:flex-row md:justify-between gap-10 mb-12">
          {/* Brand */}
          <div className="max-w-sm">
            <div className="flex items-center gap-2 mb-4">
              <div className="w-8 h-8 flex items-center justify-center rounded-lg bg-primary text-white font-bold">
                T
              </div>
              <span className="font-bold text-foreground text-lg">Testas</span>
            </div>
            <p className="text-sm text-muted-foreground leading-relaxed">
              The credit economy for Android closed testing. Built by developers, for developers.
            </p>
          </div>

          {/* Link columns */}
          <FooterLinks />
        </div>

        {/* Bottom bar */}
        <div className="pt-8 border-t border-border-soft">
          <p className="text-sm text-muted-foreground text-center md:text-left">
            © {new Date().getFullYear()} Testas. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  )
}

export default Footer