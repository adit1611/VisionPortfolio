import React from "react";
import Scene from "../Visual/Scene";
import Ring from "../Visual/Ring";
import PcCanvas from "../Visual/PcCanvas";
import ModelReact from "../Visual/React";
import Image from "next/image";
import ModelThree from "../Visual/Threejs";
import Modeljs from "../Visual/Javascript";
import ModelPython from "../Visual/Python";
import Fill from "../Visual/Fill";

function Hero() {
  return (
    <section className="relative w-full min-h-screen overflow-hidden flex flex-col justify-between py-8 sm:py-1 px-4 sm:px-4 lg:px-16">
      {/* Top Decorative Row (Fill + Top Scene) */}
      <div className="pointer-events-none relative w-full flex items-center justify-between z-0">
        <div className="-ml-6 sm:ml-0 scale-50 sm:scale-90 origin-top-left">
          <Fill />
        </div>
        <div className="rotate-180 w-10 h-10 sm:w-12 sm:h-8 md:w-16 md:h-16 mr-4 sm:mr-16 sm:mt-20">
          <Scene />
        </div>
      </div>

      {/* Floating Left/Right Visuals (Robo AI + React 3D Model) */}
      <div className="pointer-events-none absolute inset-x-0 top-20 sm:top-24 md:top-28 flex items-center justify-between px-3 sm:px-4 lg:px-20 z-0">
        <div className="w-24 sm:w-36 md:w-44 lg:w-48 opacity-90">
          <Image
            src="/assetsport/roboai.png"
            height={180}
            width={180}
            alt="Robo AI"
            className="w-full h-auto object-contain"
            priority
          />
        </div>

        <div className="w-24 h-24 sm:w-20 sm:h-20 md:w-48 md:h-48 lg:w-56 lg:h-56">
          <ModelReact />
        </div>
      </div>

      {/* Center Hero Content (Typography + Main 3D PC Canvas) */}
      <div className="relative z-10 flex flex-col items-center text-center  -mt-64  sm:-mt-110 @min-xs:-mt-96">
        <header className="max-w-4xl mx-auto space-y-3 sm:space-y-4">
          <h1 className="font-bitcount font-extrabold text-6xl @min-2xs:text-9xl sm:text-8xl md:text-6xl lg:text-7xl tracking-tight leading-tight sm:tracking-wide sm:leading-relaxed">
            Greeting you, Aditya Here
          </h1>

          <h3 className="font-play-ca font-bold text-xl sm:text-2xl md:text-3xl lg:text-4xl xl:text-5xl leading-[2.2] tracking-wide word-spacing-wide px-4 py-2">
            Building TECH product &amp; brand
          </h3>

          <p className="font-semibold font-space-mono text-lg sm:text-2xl md:text-xl pt-1 sm:pt-2 tracking-widest">
            Good to see you
          </p>
        </header>

        {/* Central Interactive 3D PC Canvas */}
        <div className="relative z-20 w-full h-[30vh] sm:h-[36vh] md:h-[40vh] lg:h-[45vh] my-8 sm:my-6 flex items-center justify-center max-[480px]:-top-28 max-sm:-top-5 sm:-top-2 xl:top-60">
          <PcCanvas />
        </div>
      </div>

      {/* Decorative Floating Ring */}
      <div className="pointer-events-none relative z-10 w-full flex justify-center md:justify-start pl-0 md:pl-160 lg:pl-[92%] xl:pl-[90%] -mt-20 sm:-mt-40 md:-mt-60 lg:-mt-60">
        <div className="w-20 h-20 sm:w-20 sm:h-10 md:w-28 md:h-28 lg:w-36 lg:h-36 xl:w-40 xl:h-40 rounded-full opacity-80">
          <Ring />
        </div>
      </div>

      {/* Bottom 3D Tech Stack Row (Three.js, Python, JavaScript) */}
      <div className="relative z-10 w-full max-w-6xl mx-auto grid grid-cols-3 items-center justify-items-center gap-12 sm:gap-16 my-14 sm:my-48 md:my-24 mt-2 sm:mt-12 sm:-bottom-6">
        <div className="w-20 h-20 sm:w-28 sm:h-28 md:w-36 md:h-36 flex items-center justify-center sm:-pt-20">
          <ModelThree scale={3} />
        </div>

        <div className="w-24 h-24 sm:w-32 sm:h-32 md:w-40 md:h-40 flex items-center justify-center translate-y-2 sm:translate-y-4">
          <ModelPython scale={3} />
        </div>

        <div className="w-20 h-20 sm:w-28 sm:h-28 md:w-36 md:h-36 flex items-center justify-center">
          <Modeljs scale={8} />
        </div>
      </div>

      {/* Bottom Decorative Row + CTA Invitation */}
      <div className="relative z-20 w-full flex flex-col items-center gap-4 pt-2 sm:pt-3">
        <div className="invitation text-center flex justify-center items-center">
          <h4 className="text-lg sm:text-2xl md:text-3xl flex items-center justify-center font-bold font-bacasime gap-x-3 sm:gap-x-4 text-mist-400">
            <span className="text-sm sm:text-lg flex items-center justify-center rounded-full shadow-lg shadow-green-400 ring-2 ring-green-300 p-0.5">
              🟢
            </span>
            <u className="italic">Let&apos;s Work Together</u>
          </h4>
        </div>

        {/* Bottom Fill & Scene Accent */}
        <div className="pointer-events-none relative w-full flex items-center opacity-80 -mt-12 sm:-mt-16 md:-mt-20 min-h-65 sm:min-h-85 md:min-h-105 lg:min-h-130">
          {/* Left Scene Accent */}
          <div className="w-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex items-center justify-center md:justify-start">
            <div className="mt-24 sm:mt-44 md:mt-48 lg:-mt-60 ml-0 md:ml-18 lg:ml-36 scale-50 min-[480px]:scale-65 sm:scale-75 md:scale-90 lg:scale-100 origin-top md:origin-top-left flex shrink-0 items-center justify-center">
              <Scene />
            </div>
          </div>

          {/* Outer wrapper: locks strictly to the right edge of the viewport on ALL screens */}
          <div className="pointer-events-none absolute -right-10 top-1/2 -translate-y-1/2 flex items-center justify-end">
            {/* Inner wrapper: scales from right edge cleanly without shifting position */}
            <div className="origin-right scale-45 min-[480px]:scale-60 sm:scale-75 md:scale-90 lg:scale-100">
              <div className="rotate-180">
                <Fill />
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

export default Hero;
