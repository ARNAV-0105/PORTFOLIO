import React from 'react'

const navLinks = [
  { label: 'Home', href: '#home' },
  { label: 'About', href: '#about' },
  { label: 'Work', href: '#work' },
  { label: 'Contact', href: '#contact' },
]

const Navbar = () => {
  return (
    <header className="fixed inset-x-0 top-3 z-50 flex justify-center px-4">
      <nav
        aria-label="Primary navigation"
        className="flex w-full max-w-xl items-center justify-around rounded-full border border-white/10 bg-linear-to-b from-[#262024]/90 to-[#080708]/75 px-4 py-3 backdrop-blur-md sm:w-auto sm:justify-center sm:gap-12 sm:px-10 md:gap-16"
      >
        {navLinks.map((link) => (
          <a
            key={link.href}
            href={link.href}
            className="text-sm font-semibold text-[#F2EFEF]/90 transition hover:text-white sm:text-base md:text-lg"
          >
            {link.label}
          </a>
        ))}
      </nav>
    </header>
  )
}

export default Navbar