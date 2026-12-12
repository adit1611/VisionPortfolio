import Image from "next/image";
import React from "react";
import CyberNeonAvatar3D from "../Visual/CyberMechaAvatar";
import Link from "next/link";

const Experience = () => {
  return (
    <div className="w-screen h-11/12 mt-15 lg:mt-40 sm:mt-180">
      <h1 className="w-full justify-between text-5xl @max-xs:text-lg font-Robot font-semibold lg:font-medium ml-6 lg:ml-14 sm:ml-12 h-[10vh] mb-16 ">
        My Work Experience
      </h1>
      <div className="grid grid-cols-1 lg:grid-cols-2 justify-center items-center gap-10 w-full h-full lg:w-full lg:h-full sm:w-full sm:h-full">
        <div className="image flex w-full max-w-[320px] sm:max-w-110 md:max-w-130 lg:max-w-170 aspect-square items-center justify-center mx-auto my-4 p-2 sm:p-4">
          {/* <Image src={'/assetsport/lapcode.png'} alt='info_experience' width={240} height={160} className='bg-amber-300 flex justify-center items-center' /> */}
          <CyberNeonAvatar3D className="h-full w-full" />
        </div>
        <div className="content w-full max-w-full min-w-0 text-justify h-full ml-0 sm:ml-2 md:ml-2 lg:-ml-10 xl:-ml-12">
          {/* Entry 1: PW-Physics Wallah */}
          <div className="earlyone relative w-full pl-11 sm:pl-14 md:pl-16 lg:pl-18">
            {/* Vertical Progress Line */}
            <div
              aria-hidden="true"
              className="absolute left-2 sm:left-5 md:left-6 top-1 bottom-0 w-1 rounded-full bg-linear-to-b from-pink-400 via-purple-500 to-slate-600"
            />

            {/* Header Row */}
            <div className="relative flex w-full min-w-0 lg:w-4/5 items-start">
              <div className="worklogo1 absolute -left-11 sm:-left-14 md:-left-16 lg:-left-18 top-0 flex h-9 w-9 sm:h-11 sm:w-11 md:h-13 md:w-13 shrink-0 items-center justify-center">
                <Image
                  src="/assetsport/pw_work.png"
                  alt="pw"
                  height={52}
                  width={52}
                  className="h-full w-full rounded-full bg-pink-300 object-cover ring-4 ring-neutral-950"
                />
              </div>

              <div className="w-full min-w-0">
                <h3 className="text-lg sm:text-xl md:text-2xl lg:text-3xl font-extrabold font-bubblegum leading-snug wrap-break-word ">
                  PW-Physics Wallah || Ed Tech ||
                </h3>
                <p className="mt-1 text-base sm:text-lg md:text-xl font-space-mono leading-relaxed wrap-break-word ">
                  Intern-Full Stack Developer (MERN STACK) <br />
                  <span className="text-xs sm:text-sm md:text-base text-slate-400">
                    Feb 2024 - Jan 2025
                  </span>
                </p>
              </div>
            </div>

            {/* Description */}
            <div className="w-full max-w-full min-w-0 pt-3 pb-6 sm:pt-4 sm:pb-8 pr-2 sm:pr-4">
              <p className="w-full max-w-full whitespace-normal text-sm sm:text-base md:text-lg leading-relaxed text-neutral-200 wrap-break-word ">
                Developed and maintained advanced prototyping features, ensuring
                smooth user interaction and responsive design. Collaborated with
                designers to translate creative concepts into functional,
                high-performance web components.
              </p>
            </div>
          </div>

          {/* Entry 2: Devasish Enterprise & Fashion */}
          <div className="earlyone relative w-full pl-11 sm:pl-14 md:pl-16 lg:pl-18">
            {/* Vertical Progress Line */}
            <div
              aria-hidden="true"
              className="absolute left-2 sm:left-5 md:left-6 top-1 bottom-0 w-1 rounded-full bg-linear-to-b from-pink-400 via-purple-500 to-slate-600"
            />

            {/* Header Row */}
            <div className="relative flex w-full min-w-0 lg:w-4/5 items-start">
              <div className="worklogo1 absolute -left-11 sm:-left-14 md:-left-16 lg:-left-18 top-0 flex h-9 w-9 sm:h-11 sm:w-11 md:h-13 md:w-13 shrink-0 items-center justify-center">
                <Image
                  src="/mern.png"
                  alt="Devasish Enterprise & Fashion"
                  height={52}
                  width={52}
                  className="h-full w-full rounded-full bg-pink-600 object-cover ring-4 ring-neutral-950"
                />
              </div>

              <div className="w-full min-w-0">
                <h3 className="text-lg sm:text-xl md:text-2xl lg:text-3xl font-extrabold font-bubblegum leading-snug wrap-break-word ">
                  Devasish Enterprice &amp; Fashion || Shop Management ||
                </h3>
                <p className="mt-1 text-base sm:text-lg md:text-xl font-space-mono leading-relaxed wrap-break-word ">
                  Freelance-Full Stack Developer (MERN STACK) <br />
                  <span className="text-xs sm:text-sm md:text-base leading-relaxed text-slate-400">
                    JAN 2025 - JUN 2025
                  </span>
                </p>
              </div>
            </div>

            {/* Description */}
            <div className="w-full min-w-0 pt-3 pb-6 sm:pt-4 sm:pb-8">
              <p className="text-sm sm:text-base md:text-lg leading-relaxed text-neutral-200 wrap-break-word ">
                Developed and maintained advanced prototyping features, ensuring
                smooth user interaction and responsive design. Devasish
                Enterprise &amp; Fashion is a modern, full-stack shop management
                platform built to streamline daily retail and apparel
                operations. Designed for speed and accuracy, it centralizes
                multi-variant inventory tracking across sizes, styles, and
                seasonal collections with instant low-stock alerts. The system
                features a fast POS billing counter supporting GST-compliant
                invoicing, UPI payments, and automated discount rules. Store
                owners gain real-time visibility into daily revenue, profit
                margins, customer purchase history, and supplier ledgers through
                an intuitive, responsive analytics dashboard. By replacing
                manual registers with automated workflows, Devasish Enterprise
                &amp; Fashion reduces billing errors, prevents stockouts, and
                empowers growing retail businesses effortlessly.
              </p>
            </div>
          </div>

          {/* Entry 3: Lama & Sons Health Care */}
          <div className="earlyone relative w-full pl-11 sm:pl-14 md:pl-16 lg:pl-18">
            {/* Vertical Progress Line */}
            <div
              aria-hidden="true"
              className="absolute left-2 sm:left-5 md:left-6 top-1 bottom-0 w-1 rounded-full bg-linear-to-b from-pink-400 via-purple-500 to-slate-600"
            />

            {/* Header Row */}
            <div className="relative flex w-full min-w-0 lg:w-4/5 items-start">
              <div className="worklogo1 absolute -left-11 sm:-left-14 md:-left-16 lg:-left-18 top-0 flex h-9 w-9 sm:h-11 sm:w-11 md:h-13 md:w-13 shrink-0 items-center justify-center">
                <Image
                  src="/image11.png"
                  alt="healthwork"
                  height={80}
                  width={80}
                  className="h-full w-full rounded-full bg-pink-300 object-cover ring-4 ring-neutral-950"
                />
              </div>

              <div className="w-full min-w-0">
                <h3 className="text-lg sm:text-xl md:text-2xl lg:text-3xl font-extrabold font-bubblegum leading-snug wrap-break-word ">
                  Lama &amp; Sons Health Care || Health Tech ||
                </h3>
                <p className="mt-1 text-base sm:text-lg md:text-xl font-space-mono leading-relaxed wrap-break-word ">
                  Intern-Full Stack Developer (Next JS &amp; MERN STACK) <br />
                  <span className="text-xs sm:text-sm md:text-base text-slate-400">
                    JUL 2025 - MAY 2026
                  </span>
                </p>
              </div>
            </div>

            {/* Description */}
            <div className="w-full min-w-0 pt-3 pb-6 sm:pt-4 sm:pb-8">
              <p className="text-sm sm:text-base md:text-lg leading-relaxed text-neutral-200 wrap-break-word">
                Architected and maintained full-stack healthcare web
                applications using Next.js and the MERN stack, ensuring
                responsive design and low-latency patient interactions across
                devices. Collaborated closely with UI/UX designers to translate
                clinical workflows into modular, high-performance React
                components backed by scalable Node.js, Express, and MongoDB
                APIs.
              </p>
            </div>
          </div>
          <div className="earlyone relative w-full overflow-hidden pl-11 sm:pl-14 md:pl-16 lg:pl-18">
            {/* Vertical Progress Line (Aligned to center of logo at every breakpoint) */}
            <div
              aria-hidden="true"
              className="absolute left-2 sm:left-4 md:left-6 top-1 bottom-0 w-1 rounded-full bg-linear-to-b from-pink-400 via-purple-500 to-slate-600"
            />

            {/* Header Row */}
            <div className="relative flex w-full min-w-0 lg:w-4/5 items-start">
              {/* Logo Node (Centered over the vertical line) */}
              <div className="worklogo1 absolute -left-11 sm:-left-14 md:-left-16 lg:-left-18 top-0 flex h-9 w-9 sm:h-11 sm:w-11 md:h-13 md:w-13 shrink-0 items-center justify-center">
                <Image
                  src={"/assetsport/backerywork.svg"}
                  alt="The Bakery Shop"
                  height={80}
                  width={80}
                  className="h-full w-full rounded-full bg-pink-300 object-cover ring-4 ring-neutral-950"
                />
              </div>

              <div className="w-full min-w-0 ">
                <h3 className="text-lg sm:text-xl md:text-2xl lg:text-3xl font-extrabold font-bubblegum leading-snug wrap-break-word">
                  The Backery Shop || Shop Web and App Development ||
                </h3>
                <p className="mt-1 text-base sm:text-lg md:text-xl font-space-mono leading-relaxed wrap-break-word ">
                  Freelance-Full Stack Developer (Next JS + AI Agent
                  Integration) <br />
                  <span className="text-xs sm:text-sm md:text-base text-slate-400">
                    MAY 2026 - Oct 2026
                  </span>
                </p>
              </div>
            </div>

            {/* Description */}
            <div className="w-full min-w-0 pt-3 pb-6 sm:pt-4 sm:pb-8">
              <p className="wrap-break-word text-sm sm:text-base md:text-lg leading-relaxed text-neutral-200 break-word">
                Developed and maintained advanced prototyping features, ensuring
                smooth user interaction and responsive design. Collaborated with
                designers to translate creative concepts into functional,
                high-performance web &amp; app components.
              </p>
            </div>
          </div>

          <div className="earlyone">
            <div className="w-3/5 h-fit flex">
              <div className="worklogo1">
                <Image
                  src={"/assetsport/lapcode.png"}
                  height={80}
                  width={80}
                  alt="view"
                />
              </div>
              <Link
                href={"/biodata"}
                type="features"
                target="_blank"
                className="text-lg   lg:text-lg sm:text-xl underline-offset-1 flex justify-center items-center"
              >
                View all Projects
              </Link>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Experience;
