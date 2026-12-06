import React from 'react'
import { RiGithubFill, RiLinkedinBoxFill } from "@remixicon/react";


const Section1 = () => {
  return (
    <div>
        {/* Section 1 */}
      <div id="home" className='bg-[#080708] text-[#F2EFEF] h-screen w-full relative overflow-hidden'>
        <div>
          <div aria-hidden="true" className="pointer-events-none absolute inset-0 z-10 flex flex-col items-center justify-center pt-12">
           {[0, 1, 2, 3].map((i) => (
              <span key={i} className="select-none whitespace-nowrap font-black uppercase leading-[0.88] tracking-tighter text-[#C81E3A] text-[clamp(4rem,13.5vw,12rem)]">
                ARNAV
              </span>
            ))}
          </div>
        </div>
        <div className="pointer-events-none absolute inset-x-0 bottom-10 z-20 flex justify-center">
        <img
          src="/images/arnav.webp"
          alt="Arnav Sharma, Full Stack Developer"
          className="h-screen w-auto object-contain grayscale contrast-125 brightness-95 mask-[linear-gradient(to_bottom,black_95%,transparent_100%)]"
        />
        </div>
        <div className="absolute bottom-5 left-5 z-30 max-w-xs sm:left-10">
          <p className="text-xs font-medium uppercase tracking-[0.2em] text-[#C81E3A]">
            Full Stack Developer
          </p>
          <h1 className="mt-1 text-xl font-semibold text-[#F2EFEF]">
            Arnav Sharma
          </h1>
          <p className="mt-2 text-sm leading-relaxed text-neutral-400">
            B.Tech CS undergrad building fast web apps, cloud architectures, and
            search-optimized digital experiences.
          </p>
        </div>
        <div className='absolute bottom-5 right-6 z-30 max-w-xl flex flex-col gap-3'>
          <div className=' border w-10 h-10 flex justify-center items-center hover:bg-[#262024]'>
            <a href="https://github.com/ARNAV-0105" target="_blank" rel="noreferrer" aria-label="GitHub profile">
              <RiGithubFill color="rgba(200,30,58,1)" size={36}  />
            </a>
          </div>
          <div className='border w-10 h-10 flex justify-center items-center hover:bg-[#262024]'>
            <a href="https://www.linkedin.com/in/arnavxsharma015/" target="_blank" rel="noreferrer" aria-label="LinkedIn profile">
              <RiLinkedinBoxFill size={36} color="rgba(200,30,58,1)" />
            </a>
          </div>
        </div>
      </div>
    </div>
  )
}

export default Section1