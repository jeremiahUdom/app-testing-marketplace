"use client"

import { useEffect, useState } from 'react'
import Link from 'next/link'
import AppLogo from '@/components/ui/AppLogo'
import Button from '@/components/ui/Button'

const Navbar = () => {
  // const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false)
  const [isScrolled, setIsScrolled] = useState(false)

  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 20)
    handleScroll() // run once in case page loads mid-scroll
    window.addEventListener('scroll', handleScroll, { passive: true })
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])
  
  // useEffect(() => {
  //   document.body.style.overflow = isMobileMenuOpen ? 'hidden' : ''
  //   return () => {
  //     document.body.style.overflow = ''
  //   }
  // }, [isMobileMenuOpen])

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
            <Link href={"/auth"}>
              <Button>
                Get Started
              </Button>
            </Link>
          </div>

          {/* MIGHT DELETE LATER */}
          {/* <div className="md:flex items-center">
            <Actions />
          </div> */}
          {/* <div className="flex items-center gap-4">
            <Link
              href="/auth"
              className="
                rounded-lg
                bg-primary
                px-5
                py-2.5
                text-base
                font-medium
                text-foreground
                transition-all
                duration-200
                hover:scale-[1.02]
                hover:opacity-90
              "
            >
              Get Started
            </Link>
          </div> */}

          {/* will come back later */}
          {/* <div className="md:hidden"> */}
            {/* <MobileMenuButton 
              setIsOpen={setIsMobileMenuOpen}
            /> */}
          {/* </div> */}
        </nav>
      </header>
      
      {/* will come back later */}
      {/* <MobileMenu 
        isOpen={isMobileMenuOpen}
        setIsOpen={setIsMobileMenuOpen}
      /> */}
    </>
  )
}

export default Navbar