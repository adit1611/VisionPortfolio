import React from 'react'
import ReactSvg from './Webtechlogo-svg/React'
import NextSvg from './Webtechlogo-svg/Next'
import GlassIcon from './Webtechlogo-svg/Vite'
import TypeSvg from './Webtechlogo-svg/Type'
import ThreejsSVG from './Webtechlogo-svg/Threejs'
import TailwindSvg from './Webtechlogo-svg/Tailwind'
import SunsetSynthwaveAvatar, { SunsetSynthwaveAvatar3D } from './SunsetSynthwaveAltAvatar'


interface TechStackOrbitProps {
  children?: React.ReactNode;
}

function Techart({ children }: TechStackOrbitProps) {
  return (
    <div>
    <div className="relative w-full max-w-130 aspect-square mx-auto flex items-center justify-center select-none overflow-hidden rounded-3xl -top-5">
      
      {/* ========================================================= */}
      {/* 1. BACKGROUND SVG (Orbit Track + Flared Spider Connectors) */}
      {/* ========================================================= */}
      <svg
        className="absolute inset-0 w-full h-full pointer-events-none"
        viewBox="0 0 500 500"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
      >
        <defs>
          {/* <!-- Ambient Center Radial Glow --> */}
          <radialGradient id="orbit-ambient-glow" cx="50%" cy="50%" r="50%">
            <stop offset="0%" stopColor="#38bdf8" stopOpacity="0.12" />
            <stop offset="40%" stopColor="#0284c7" stopOpacity="0.04" />
            <stop offset="85%" stopColor="#000000" stopOpacity="0" />
          </radialGradient>

          {/* <!-- Organic Flared Connector Bridge Template --> */}
          <path
            id="bridge-funnel"
            d="M 54 -24 Q 96 -8 136 -18 L 136 18 Q 96 8 54 24 Z"
            fill="#111319"
          />
        </defs>

        {/* <!-- Ambient Center Glow Behind Hub --> */}
        <circle cx="250" cy="250" r="145" fill="url(#orbit-ambient-glow)" />

        {/* <!-- Circular Orbit Ring Track --> */}
        <circle
          cx="250"
          cy="250"
          r="170"
          stroke="#1c202a"
          strokeWidth="1.2"
          strokeDasharray="4 4"
          opacity="0.55"
        />

        {/* <!-- Connecting Organic Membrane Bridges --> */}
        <g id="connector-bridges">
          <use href="#bridge-funnel" transform="translate(250, 250) rotate(0)" />    {/* To GlassIcon / Right */}
          <use href="#bridge-funnel" transform="translate(250, 250) rotate(60)" />   {/* To TypeScript / Bottom-Right */}
          <use href="#bridge-funnel" transform="translate(250, 250) rotate(120)" />  {/* To Three.js / Bottom-Left */}
          <use href="#bridge-funnel" transform="translate(250, 250) rotate(180)" />  {/* To React / Left */}
          <use href="#bridge-funnel" transform="translate(250, 250) rotate(240)" />  {/* To Next.js / Top-Left */}
          <use href="#bridge-funnel" transform="translate(250, 250) rotate(300)" />  {/* To Tailwind / Top-Right */}
        </g>

        {/* <!-- Subtle Spine Center Lines --> */}
        <g stroke="#090a0e" strokeWidth="4" strokeLinecap="round">
          <line x1="250" y1="250" x2="420" y2="250" />
          <line x1="250" y1="250" x2="335" y2="397" />
          <line x1="250" y1="250" x2="165" y2="397" />
          <line x1="250" y1="250" x2="80" y2="250" />
          <line x1="250" y1="250" x2="165" y2="103" />
          <line x1="250" y1="250" x2="335" y2="103" />
        </g>
      </svg>

      {/* ========================================================= */}
      {/* 2. THE 6 SATELLITE TECH NODES (Exact Radial Positions)     */}
      {/* ========================================================= */}

      {/* NODE 1: TOP-LEFT (Next.js) */}
      <div className="absolute top-[20.6%] left-[33%] -translate-x-1/2 -translate-y-1/2 flex items-center justify-center transition-transform hover:scale-110 duration-200 z-10">
        <NextSvg />
      </div>

      {/* NODE 2: TOP-RIGHT (Tailwind CSS) */}
      <div className="absolute top-[20.6%] left-[67%] -translate-x-1/2 -translate-y-1/2 flex items-center justify-center transition-transform hover:scale-110 duration-200 z-10">
        <TailwindSvg />
      </div>

      {/* NODE 3: MID-RIGHT (GlassIcon / Framer Motion) */}
      <div className="absolute top-[50%] left-[84%] -translate-x-1/2 -translate-y-1/2 flex items-center justify-center transition-transform hover:scale-110 duration-200 z-10">
        <GlassIcon />
      </div>

      {/* NODE 4: BOTTOM-RIGHT (TypeScript) */}
      <div className="absolute top-[79.4%] left-[67%] -translate-x-1/2 -translate-y-1/2 flex items-center justify-center transition-transform hover:scale-110 duration-200 z-10">
        <TypeSvg />
      </div>

      {/* NODE 5: BOTTOM-LEFT (Three.js) */}
      <div className="absolute top-[79.4%] left-[33%] -translate-x-1/2 -translate-y-1/2 flex items-center justify-center transition-transform hover:scale-110 duration-200 z-10">
        <ThreejsSVG />
      </div>

      {/* NODE 6: MID-LEFT (React) */}
      <div className="absolute top-[50%] left-[16%] -translate-x-1/2 -translate-y-1/2 flex items-center justify-center transition-transform hover:scale-110 duration-200 z-10 bg-none">
        <ReactSvg />
      </div>

      {/* ========================================================= */}
      {/* 3. CENTER SLOT: EMPTY DIV FOR YOUR DESIRED DESIGN         */}
      {/* ========================================================= */}
      <div
        id="center-slot"
        className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 size-28 sm:size-32 rounded-full flex items-center justify-center z-20"
      >
        {/* You can either pass your avatar as {children} or paste your boy-with-laptop component directly here */}
        {children ? (
          children
        ) : (
          <div className="">
            <SunsetSynthwaveAvatar3D/>
          </div>
        )}
      </div>

    </div>
     <div className='w-full h-fit relative break-normal p-5 -top-5'>
            <h2 className='text-justify font-bacasime font-black text-xl xs:text-5xl'>Tech Stack</h2>
            <p className='font-bubblegum text-justify text-lg xs:text-3xl'>I specialized in a variety of languages, fromworks,techstack and tools that allow me to build robust technology</p>
            <p className='m-2 font-bold underline underline-offset-1 font-space-mono text-fuchsia-500 text-xs italic xs:text-lg'>New Add-ons</p>
            <div className=' w-full xs:w-120 border-4  flex justify-center items-center text-center text-2xl font-semibold font-space-text mt-2 text-slate-400 rounded-4xl border-stone-500 hover:h-18 hover:animate-caret-blink hover:duration-500 xs:ml-36 xs:text-3xl'>
                <span className='py-2  '>👨‍💻EXPOLORING <br/>AGENTIC AI📖 </span>
            </div>
      </div>
    </div>
  )
}

export default Techart