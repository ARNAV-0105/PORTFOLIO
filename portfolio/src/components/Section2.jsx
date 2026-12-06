import React, { useState, useEffect } from 'react'

const certificates = [
  {
    name: 'AWS Certified Solutions Architect',
    issuer: 'Amazon Web Services',
    image: '/images/Certificates/aws.png',
    verifyUrl: 'https://aws.amazon.com/verification',
  },
  {
    name: 'Google IT Support Professional',
    issuer: 'Google • Coursera',
    image: '/images/Certificates/itsupp.png',
    verifyUrl: 'https://www.credly.com/go/8ztVbEVO',
  },
  {
    name: 'The Bits and Bytes of Computer Networking',
    issuer: 'Google • Coursera',
    image: '/images/Certificates/bnb.png',
    verifyUrl: 'https://coursera.org/verify/18PDTNPA6UVP',
  },
]

const techGroups = [
  { label: 'Frontend', items: ['React', 'Tailwind CSS', 'Vite', 'HTML5', 'CSS3'] },
  { label: 'Backend', items: ['Node.js', 'Express', 'REST APIs', 'MongoDB', 'Mongoose'] },
  { label: 'Cloud & SEO', items: ['AWS', 'Core Web Vitals', 'JSON-LD', 'Lighthouse'] },
  { label: 'Core', items: ['JavaScript (ES6+)', 'Java', 'Python', 'Git', 'Postman'] },
]

const Section2 = () => {
  const [activeIndex, setActiveIndex] = useState(0)
  const [isPaused, setIsPaused] = useState(false)

  useEffect(() => {
    const prefersReducedMotion = window.matchMedia(
      '(prefers-reduced-motion: reduce)'
    ).matches
    if (isPaused || prefersReducedMotion) return

    const timer = setInterval(() => {
      setActiveIndex((prev) => (prev + 1) % certificates.length)
    }, 3500)

    return () => clearInterval(timer)
  }, [isPaused])

  const currentCert = certificates[activeIndex]

  return (
    <section
      id="about"
      className="w-full bg-[#080708] px-6 py-24 text-[#F2EFEF] sm:px-10"
    >
      <div className="mx-auto max-w-6xl">
        {/* Section Heading */}
        <p className="text-xs font-medium uppercase tracking-[0.25em] text-neutral-500">
         About
        </p>
        <h2 className="mt-2 text-3xl font-bold tracking-tight text-white sm:text-4xl">
          Engineering & Credentials
        </h2>

        <div className="mt-10 grid grid-cols-1 gap-5 lg:grid-cols-12">
          {/* LEFT COLUMN: 3 Stacked Cards */}
          <div className="flex flex-col gap-5 lg:col-span-6">
            {/* 1. Engineering Focus */}
            <div className="rounded-2xl border border-white/10 bg-[#91888C]/30 p-6 transition hover:border-white/25">
              <h3 className="text-xs font-semibold uppercase tracking-[0.2em] text-[#C81E3A]">
                Engineering Focus
              </h3>
              <p className="mt-3 text-sm leading-relaxed text-neutral-300">
                B.Tech CS undergrad at VIT Bhopal University focused on building responsive
                full-stack applications, clean REST architectures, and
                high-performance web experiences, combining cloud fundamentals
                with Technical SEO and Core Web Vitals optimization.
              </p>
            </div>

            {/* 2. Tech Stack */}
            <div className="rounded-2xl border border-white/10 bg-[#C81E3A] p-6 transition hover:border-white/25">
              <h3 className="text-xs font-semibold uppercase tracking-[0.2em] text-[#F2EFEF]">
                Tech Stack
              </h3>
              <div className="mt-4 space-y-3">
                {techGroups.map((group) => (
                  <div key={group.label} className="flex flex-wrap items-center gap-2">
                    <span className="w-24 shrink-0 text-xs font-medium text-[#F2EFEF]">
                      {group.label}
                    </span>
                    {group.items.map((skill) => (
                      <span
                        key={skill}
                        className="rounded-md border border-white/10 bg-[#91888C]/50 px-2.5 py-1 text-xs text-neutral-200"
                      >
                        {skill}
                      </span>
                    ))}
                  </div>
                ))}
              </div>
            </div>

            {/* 3. Beyond Code */}
            <div className="rounded-2xl border border-white/10 bg-[#91888C]/30 p-6 transition hover:border-white/25">
              <h3 className="text-xs font-semibold uppercase tracking-[0.2em] text-[#C81E3A]">
                Beyond Code
              </h3>
              <p className="mt-3 text-sm leading-relaxed text-neutral-300">
                Outside software engineering, I spend my time producing,
                mixing, and mastering music, sharpening the same ear for
                structure, detail, and iteration that I bring to UI and system
                design.
              </p>
            </div>
          </div>

          {/* RIGHT COLUMN */}
          <div
            onMouseEnter={() => setIsPaused(true)}
            onMouseLeave={() => setIsPaused(false)}
            className="flex flex-col justify-between rounded-2xl border border-white/10 bg-[#C81E3A] p-6 transition hover:border-white/25 lg:col-span-6"
          >
            <div className="flex items-center justify-between">
              <h3 className="text-xs font-semibold uppercase tracking-[0.2em] text-[#F2EFEF]">
                Certificates
              </h3>
              <span className="font-mono text-xs text-neutral-500">
                0{activeIndex + 1} / 0{certificates.length}
              </span>
            </div>

            <div className="my-6 overflow-hidden rounded-xl border border-white/10 bg-black/60">
              <div className="aspect-4/3 w-full overflow-hidden">
                <img
                  key={currentCert.name}
                  src={currentCert.image}
                  alt={`${currentCert.name} certificate`}
                  loading="lazy"
                  className="h-full w-full object-contain p-3 transition-opacity duration-500 scroll-smooth"
                />
              </div>
            </div>

            {/* Scroller Dots + Dynamic Certificate Name */}
            <div className="flex flex-col items-center text-center">
              <div
                className="flex items-center gap-2"
                role="tablist"
                aria-label="Certificate slides"
              >
                {certificates.map((cert, idx) => (
                  <button
                    key={cert.name}
                    type="button"
                    onClick={() => setActiveIndex(idx)}
                    aria-label={`View ${cert.name}`}
                    aria-selected={idx === activeIndex}
                    className={`h-2 rounded-full transition-all duration-300 ${
                      idx === activeIndex
                        ? 'w-6 bg-white'
                        : 'w-2 bg-white/25 hover:bg-white/50'
                    }`}
                  />
                ))}
              </div>

              <h4 className="mt-4 text-lg font-semibold text-white">
                {currentCert.name}
              </h4>
              <p className="mt-1 text-xs text-neutral-400">
                {currentCert.issuer}
              </p>

              <a
                href={currentCert.verifyUrl}
                target="_blank"
                rel="noreferrer"
                className="mt-4 inline-flex items-center gap-1 text-xs font-medium text-neutral-300 underline decoration-white/30 underline-offset-4 transition hover:text-white hover:decoration-white"
              >
                Verify Credential
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

export default Section2