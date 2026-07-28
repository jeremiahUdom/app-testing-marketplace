import { X } from 'lucide-react'
import Link from 'next/link'

type MobileMenuProps = {
  isOpen: boolean;
  setIsOpen: React.Dispatch<React.SetStateAction<boolean>>;
}

const MobileMenu = ({ isOpen, setIsOpen }: MobileMenuProps) => {
  return (
    <div 
      className={`
        fixed inset-x-0 top-0 bottom-0 z-20 bg-background p-6 transition-all duration-300 ease-in-out md:hidden
        ${
          isOpen
            ? "translate-y-0 opacity-100"
            : "-translate-y-4 opacity-0 pointer-events-none"
        }
        `
      }
    >
      <div className="flex flex-col gap-6">
        <button 
          className="self-end"
          onClick={() => setIsOpen((prev) => !prev)}
        >
          <X className="h-6 w-6 text-foreground" />
        </button>

        {/* Actions */}
        <div className="flex flex-col gap-3">
          <Link
            href="/signup"
            className="rounded-lg bg-primary px-4 py-3 text-center font-medium text-white hover:bg-primary-hover"
          >
            Get Started
          </Link>

        </div>

      </div>
    </div>
  )
}

export default MobileMenu