import { footerLinks } from './constants/footerlinks'
import Link from 'next/link'

const FooterLinks = () => {
  return (
    <div className="flex gap-16">
      {Object.entries(footerLinks).map(([heading, links]) => (
        <div key={heading}>
          <h3 className="font-semibold text-foreground mb-4">{heading}</h3>
          <ul className="space-y-3">
            {links.map((link) => (
              <li key={link.label}>
                <Link
                  href={link.href}
                  className="text-sm text-muted-foreground hover:text-foreground transition-colors"
                >
                  {link.label}
                </Link>
              </li>
            ))}
          </ul>
        </div>
      ))}
    </div>
  )
}

export default FooterLinks