import React from "react";
import Devman from "../Visual/Devman";
import Techart from "../Visual/Techart";
import UserLocationPage from "../Visual/Userloc";
import KeyBoardsvg from "../Visual/KeyBoardsvg";
import Projectlist from "./Projectlist";
import ClientView from "./ClientView";
import Image from "next/image";
import DailRing from "../Visual/DailRing";
import ProjectShow from "./ProjectShow";

const Work = () => {
  return (
    <div className="w-screen h-11/12 relative -top-24 sm:-top-5 md:-top-16">
      <h1 className="w-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-6 pb-8 sm:pb-12 text-3xl sm:text-4xl lg:text-5xl font-Robot font-semibold lg:font-medium text-center sm:text-left">
        About Me
      </h1>

      <div className="work_lookup mx-auto grid w-[95%] max-w-[1560px] grid-cols-1 items-start gap-6 py-10 sm:gap-8 md:grid-cols-2 lg:grid-cols-3">
        {/* Card 1: Devman */}
        <div className="flex h-auto min-h-145 sm:min-h-165 md:min-h-167.5 lg:h-155 lg:min-h-0 xl:h-180 w-full flex-col overflow-hidden rounded-3xl border-2 border-neutral-200 transition-transform duration-300 hover:scale-[1.01]">
          <Devman />
        </div>

        {/* Card 2: Techart */}
        <div className="flex h-auto min-h-145 sm:min-h-195 md:min-h-160 lg:h-155 lg:min-h-0 xl:h-180 w-full flex-col overflow-hidden rounded-3xl border-2 border-neutral-200 transition-transform duration-300 hover:scale-[1.01]">
          <Techart />
        </div>

        {/* Card 3: UserLocationPage */}
        <div className="flex h-auto min-h-165 w-full lg:w-94 xl:w-118 flex-col overflow-hidden rounded-3xl border-2 border-neutral-200 transition-transform duration-300 hover:scale-[1.01] sm:min-h-210 md:col-span-2 lg:col-span-1 lg:h-198 xl:h-205 md:min-h-190">
          <UserLocationPage />
        </div>
      </div>

      <div
        className="work_showup mx-auto w-[95%] max-w-[1560px] grid grid-cols-1 lg:grid-cols-12 sm:grid-cols-1 items-start gap-8 sm:gap-12 lg:gap-8 py-6 sm:py-10 -mt-7 sm:-mt-70 md:-mt-77 lg:-mt-6
    xl:mt-28 landscape:max-lg:-mt-1 landscape:max-lg:-py-6 landscape:max-lg:gap-6"
      >
        {/* Left Card: KeyBoardsvg + Bio (Preserves tall staggered desktop design) */}
        <div className="relative w-full sm:w-full md:w-full lg:w-184 xl:w-240 lg:col-span-7 h-160 sm:h-180 md:h-170 lg:h-140 xl:h-130 -top-6 sm:-top-48 md:-top-48 lg:-top-54 xl:-top-64 landscape:max-lg:top-0 landscape:max-lg:w-full landscape:max-lg:h-auto landscape:max-lg:min-h-105 flex flex-col justify-between overflow-hidden rounded-4xl border-2 border-mauve-200 bg-neutral-900/50 transition-transform duration-300 hover:scale-[1.01]">
          <div className="relative -top-2 sm:-top-4 landscape:max-lg:top-0 flex w-full flex-1 items-center justify-center overflow-hidden">
            <KeyBoardsvg />
          </div>

          <div className="relative w-full shrink-0 break-normal p-5 sm:p-6 font-poppins text-base sm:text-lg font-medium text-white">
            <h2 className="text-xl sm:text-2xl font-bold">
              My Passion for Technology &amp; Science
            </h2>
            <h5 className="mt-1 text-sm sm:text-base text-purple-200">
              I&apos;m here for Software based Technology and Coding
            </h5>
            <p className="mt-2">
              I adore to solving the problem and building product through{" "}
              <span className="font-Robot text-2xl">🅲🅾🅳🅸🅽🅶</span> and&nbsp;
              <span className="font-space-mono text-xl font-bold">
                Agentic-Models🟠AI🟠
              </span>
            </p>
          </div>
        </div>

        {/* Right Card: DailRing (Preserves staggered right position without overflowing viewport) */}
        <div className="relative w-full lg:w-94 xl:w-118 md:w-full sm:w-full left-0 sm:-left-6 md:-left-8 lg:left-24 xl:left-32 lg:col-span-5 h-135 sm:h-155 md:h-165 lg:h-97 xl:h-105 -top-8 lg:-top-12 xl:-top-40 sm:-top-96 md:-top-24 landscape:max-lg:top-0 landscape:max-lg:left-0 landscape:max-lg:w-full landscape:max-lg:h-95 flex items-center justify-center overflow-hidden rounded-4xl border-2 border-mauve-200 transition-transform duration-300 hover:scale-[1.01]">
          <DailRing />
        </div>
      </div>
      {/*//<<------------------------------------------------------------------------>>//*/}
      <div className="work section w-full  -mt-2 xl:-mt-10 lg:-mt-16 ">
        <h1 className="w-full max-w-7xl mx-auto px-4 sm:px-2 lg:px-8 pt-6 pb-8 sm:pb-12 text-3xl sm:text-2xl lg:text-5xl font-Robot font-semibold lg:font-medium text-center sm:text-left">
          MY WORK SECTION
        </h1>
        <div className="mx-auto grid w-full max-w-[1560px] grid-cols-1 items-stretch gap-6 px-4 py-6 sm:gap-8 sm:px-6 lg:grid-cols-2 lg:gap-10 lg:px-8">
          {/* Left / Top Section: Projectlist */}
          <div className="flex w-full flex-col overflow-hidden lg:overflow-visible p-0 sm:p-1 lg:p-2 min-h-60 sm:min-h-140 md:min-h-145 lg:h-auto lg:min-h-160 xl:h-auto xl:min-h-180 mt-2">
  <Projectlist />
</div>


          {/* Right / Bottom Section: ProjectShow */}
          <div className="mt-4 flex h-110 w-full flex-col items-center justify-center overflow-hidden rounded-3xl border-2 border-gray-400 bg-neutral-400/10 p-0  sm:h-116 sm:p-1 md:h-120 lg:h-160 xl:h-205">
            <ProjectShow />
          </div>
        </div>
      </div>
      <div className="w-screen relative">
        <ClientView />
      </div>
    </div>
  );
};

export default Work;

{
  /*
  <div className="flex gap-1 text-4xl font-black">
  <span className="bg-red-500 text-white px-3 py-2 rounded-lg">C</span>
  <span className="bg-orange-500 text-white px-3 py-2 rounded-lg">O</span>
  <span className="bg-yellow-400 text-black px-3 py-2 rounded-lg">D</span>
  <span className="bg-green-500 text-white px-3 py-2 rounded-lg">I</span>
  <span className="bg-blue-500 text-white px-3 py-2 rounded-lg">N</span>
  <span className="bg-purple-500 text-white px-3 py-2 rounded-lg">G</span>
</div>
  */
}

// w-120 h-100  xl:w-130 xl:h-110 lg:w-80 lg:h-60 md:h-40 md:w-50 @max-xs:w-screen @max-xs:h-fit bg-neutral-950
