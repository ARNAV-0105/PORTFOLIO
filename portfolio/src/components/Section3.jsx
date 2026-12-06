import React from 'react'

const lighthouseMetrics = [
  { label: 'Performance', score: '98' }, // Update with real Vercel Lighthouse scores
  { label: 'Accessibility', score: '100' },
  { label: 'Best Practices', score: '100' },
  { label: 'SEO', score: '100' },
]

const Section3 = () => {
  return (
    <section
      id="work"
      className="w-full bg-[#080708] px-6 py-24 text-[#F2EFEF] sm:px-10"
    >
      <div className="mx-auto max-w-6xl">
        {/* Section Heading */}
        <p className="text-xs font-medium uppercase tracking-[0.25em] text-neutral-500">
          Work
        </p>
        <h2 className="mt-2 text-3xl font-bold tracking-tight text-white sm:text-4xl">
          Featured Builds
        </h2>

        {/* 2-Column Case Study Grid */}
        <div className="mt-10 grid grid-cols-1 gap-6 lg:grid-cols-2">
          {/* PROJECT 1: LIVE PORTFOLIO CASE STUDY */}
          <article className="flex flex-col justify-between rounded-2xl border border-white/10 bg-[#91888C]/30 p-6 transition hover:border-white/25 sm:p-8">
            <div>
              <div className="flex items-center justify-between gap-4">
                <span className="font-mono text-xs text-neutral-500">01</span>
              </div>

              <h3 className="mt-4 text-xl font-semibold text-[#F2EFEF]">
                Performance-First Developer Portfolio
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-neutral-400">
                Engineered as a Technical SEO and Core Web Vitals case study, pairing
                an editorial dark UI with strict crawlability, zero layout shift,
                and accessibility compliance.
              </p>

              {/* Lighthouse Metrics Bar */}
              <div className="mt-6 grid grid-cols-4 gap-2 rounded-xl border border-white/10 bg-[#C81E3A]/50 p-3 text-center">
                {lighthouseMetrics.map((metric) => (
                  <div key={metric.label}>
                    <p className="font-mono text-lg font-bold text-white">
                      {metric.score}
                    </p>
                    <p className="mt-0.5 text-[10px] uppercase tracking-wider text-neutral-500">
                      {metric.label}
                    </p>
                  </div>
                ))}
              </div>

              {/* Engineering Highlights */}
              <ul className="mt-6 space-y-2 text-sm text-neutral-300">
                <li className="flex gap-2">
                  <span className="text-neutral-600">—</span>
                  <span>
                    Implemented <code className="text-[#C81E3A]">robots.txt</code>,{' '}
                    <code className="text-[#C81E3A]">sitemap.xml</code>, Open Graph
                    metadata, and validated <code className="text-[#C81E3A]">Person</code> JSON-LD.
                  </span>
                </li>
                <li className="flex gap-2">
                  <span className="text-neutral-600">—</span>
                  <span>
                    Optimized LCP & CLS via WebP assets, CSS image masking, fixed
                    aspect ratios, and lazy-loaded below-the-fold media.
                  </span>
                </li>
                <li className="flex gap-2">
                  <span className="text-neutral-600">—</span>
                  <span>
                    Built with semantic HTML5 and <code className="text-[#C81E3A]">prefers-reduced-motion</code> support.
                  </span>
                </li>
              </ul>
            </div>

            {/* Tech Stack & Links */}
            <div className="mt-8 border-t border-white/10 pt-5">
              <div className="flex flex-wrap gap-2">
                {['React', 'Vite', 'Tailwind CSS', 'JSON-LD', 'Lighthouse'].map((tag) => (
                  <span
                    key={tag}
                    className="rounded-md border border-white/10 bg-[#C81E3A] px-2.5 py-1 text-xs text-[#F2EFEF]"
                  >
                    {tag}
                  </span>
                ))}
              </div>

              <div className="mt-5 flex items-center gap-5 text-xs font-medium">
                <a
                  href="https://github.com/yourusername/portfolio"
                  target="_blank"
                  rel="noreferrer"
                  className="text-white underline decoration-white/30 underline-offset-4 transition hover:decoration-white"
                >
                  Source Code 
                </a>
                <a
                  href="#home"
                  className="text-neutral-400 transition hover:text-white"
                >
                  You're viewing it
                </a>
              </div>
            </div>
          </article>

          {/* PROJECT 2: FULL-STACK ACTIVE BUILD */}
          <article className="flex flex-col justify-between rounded-2xl border border-white/10 bg-[#91888C]/30 p-6 transition hover:border-white/25 sm:p-8">
            <div>
              <div className="flex items-center justify-between gap-4">
                <span className="font-mono text-xs text-neutral-500">02</span>
                <span className="inline-flex items-center gap-1.5 px-2.5 py-0.5 text-[11px] font-medium text-amber-300">
                  <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-amber-400" />
                  In Development
                </span>
              </div>

              <h3 className="mt-4 text-xl font-semibold text-[#F2EFEF]">
                Track Version & Feedback Manager
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-neutral-400">
                A private full-stack workspace for audio creators to upload track
                iterations (v1, v2, final), generate secure review links, and collect
                timestamped feedback directly on the playback timeline.
              </p>

              {/* Planned Architecture Spec */}
              <div className="mt-6 rounded-xl border border-white/10 bg-[#C81E3A]/50 p-4">
                <p className="font-mono text-[11px] uppercase tracking-wider text-[#F2EFEF]">
                  Core Architecture
                </p>
                <ul className="mt-3 space-y-2 text-sm text-neutral-300">
                  <li className="flex gap-2">
                    <span className="text-[#F2EFEF]">—</span>
                    <span>
                      Relational MongoDB schema linking Users, Projects, Versions,
                      and Timestamped Comments.
                    </span>
                  </li>
                  <li className="flex gap-2">
                    <span className="text-[#F2EFEF]">—</span>
                    <span>
                      JWT authentication plus tokenized read-only{' '}
                      <code className="text-neutral-200">/share/:token</code> routes for
                      private collaborator access.
                    </span>
                  </li>
                  <li className="flex gap-2">
                    <span className="text-[#F2EFEF]">—</span>
                    <span>
                      Multer + Cloudinary audio upload pipeline paired with
                      click-to-seek HTML5 audio synchronization.
                    </span>
                  </li>
                </ul>
              </div>
            </div>

            {/* Tech Stack & Links */}
            <div className="mt-8 border-t border-white/10 pt-5">
              <div className="flex flex-wrap gap-2">
                {['React', 'Node.js', 'Express', 'MongoDB', 'Cloudinary', 'JWT'].map(
                  (tag) => (
                    <span
                      key={tag}
                      className="rounded-md border border-white/10 bg-[#C81E3A] px-2.5 py-1 text-xs text-[#F2EFEF]"
                    >
                      {tag}
                    </span>
                  )
                )}
              </div>

              <div className="mt-5 flex items-center gap-5 text-xs font-medium">
                <a
                  href="https://github.com/yourusername"
                  target="_blank"
                  rel="noreferrer"
                  className="text-white underline decoration-white/30 underline-offset-4 transition hover:decoration-white"
                >
                  Track Progress on GitHub
                </a>
              </div>
            </div>
          </article>
        </div>
      </div>
    </section>
  )
}

export default Section3