"use client"

import { useEffect, useState } from 'react'
import Link from 'next/link'
import AppLogo from '@/components/ui/AppLogo'
import {Button} from '@/components/ui/button'

const Navbar = () => {
  const [isScrolled, setIsScrolled] = useState(false)

  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 20)
    handleScroll() // run once in case page loads mid-scroll
    window.addEventListener('scroll', handleScroll, { passive: true })
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  return (
    <>
      <header 
        className={`
          fixed top-0 left-0 w-full z-10 transition-all duration-300 ${
            isScrolled
              ? 'bg-background/70 backdrop-blur-md border-b border-border-soft shadow-sm'
              : 'bg-transparent border-b border-transparent'
          }
        `}
      >
        <nav className="mx-auto flex h-14 max-w-6xl items-center justify-between px-6 md:px-0">
          <Link href={"/"}>
            <div className="flex items-center gap-2">
              <AppLogo />
              <span className="text-xl font-bold text-foreground">
                Testas
              </span>
            </div>
          </Link>

          <div>
            <Link href={"/signup"}>
              <Button>
                Get Started
              </Button>
            </Link>
          </div>
        </nav>
      </header>
    </>
  )
}

export default Navbar