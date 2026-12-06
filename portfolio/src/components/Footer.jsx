import React, { useState } from 'react'

const EMAIL = 'arnavsh015@gmail.com' // Replace with your email

const Footer = () => {
  const [copied, setCopied] = useState(false)

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(EMAIL)
      setCopied(true)
      setTimeout(() => setCopied(false), 2000)
    } catch {
      window.location.href = `mailto:${EMAIL}`
    }
  }

  return (
    <footer id="contact" className="w-full bg-[#080708] text-[#F2EFEF]">
      <div className="min-h-45 w-full bg-linear-to-t from-[#262024] to-transparent px-6 pt-12 pb-6 sm:px-10">
        <div className="mx-auto flex max-w-6xl flex-col justify-between gap-8">
          {/* Top Row: Heading + Direct Actions */}
          <div className="flex flex-col justify-between gap-6 sm:flex-row sm:items-end">
            <div>
              <h2 className="text-3xl font-bold tracking-tight text-[#F2EFEF]">
                Get in Touch
              </h2>
              <p className="mt-2 flex items-center gap-2 text-xs text-neutral-400">
                <span className="h-1.5 w-1.5 rounded-full bg-emerald-400" />
                Open to 2027 Internships & Full-Time Roles (Remote / On-Site)
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-3">
              <a
                href={`mailto:${EMAIL}`}
                className="text-sm font-medium text-[#F2EFEF] underline decoration-white/25 underline-offset-4 transition hover:decoration-white"
              >
                {EMAIL}
              </a>

              <button
                type="button"
                onClick={handleCopy}
                aria-live="polite"
                className="cursor-pointer rounded-full bg-[#F2EFEF] px-4 py-1.5 text-xs font-semibold text-[#080708] transition hover:bg-neutral-300"
              >
                {copied ? 'Copied ✓' : 'Copy Email'}
              </button>

              <a
                href="/Resume/Resume_1.pdf"
                target="_blank"
                rel="noreferrer"
                className="rounded-full border border-white/20 px-4 py-1.5 text-xs font-medium text-[#F2EFEF] transition hover:border-white/50"
              >
                Resume
              </a>
            </div>
          </div>

          {/* Bottom Strip: Copyright + Social Links */}
          <div className="flex flex-col items-start justify-between gap-3 border-t border-white/10 pt-4 text-xs text-neutral-400 sm:flex-row sm:items-center">
            <p>© 2026 Arnav Sharma • India (IST)</p>

            <div className="flex items-center gap-6">
              <a
                href="https://github.com/ARNAV-0105"
                target="_blank"
                rel="noreferrer"
                className="transition hover:text-[#F2EFEF]"
              >
                GitHub
              </a>
              <a
                href="https://www.linkedin.com/in/arnavxsharma015/"
                target="_blank"
                rel="noreferrer"
                className="transition hover:text-[#F2EFEF]"
              >
                LinkedIn
              </a>
              <a href="#home" className="transition hover:text-[#F2EFEF]">
                Top
              </a>
            </div>
          </div>
        </div>
      </div>
    </footer>
  )
}

export default Footer