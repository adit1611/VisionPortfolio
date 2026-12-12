"use client";

import { useState } from "react";
import Image from "next/image";
import { Menu, X } from "lucide-react";
import { Navbarlist } from "@/Constants/show";

function Navbar() {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <nav className="relative z-50 mt-4 w-full px-4 sm:px-6 lg:px-8">
      {/* ================= DESKTOP VIEW (Visible on lg & up) ================= */}
      <div className="mx-auto hidden w-full max-w-7xl items-center justify-between gap-12 lg:flex xl:gap-24">
        {/* Left Section */}
        <div className="left_attach flex items-center gap-6 font-BacasimeAntique text-xl font-bold text-lime-200 xl:gap-8">
          <p className="flex h-20 w-20 items-center justify-around rounded-3xl bg-none transition-all duration-300 hover:cursor-pointer hover:border-b-2 hover:border-b-green-400 hover:bg-mauve-500 active:text-purple-400">
            Profile
          </p>
          <p className="flex h-20 w-20 items-center justify-around rounded-3xl bg-none transition-all duration-300 hover:cursor-pointer hover:border-b-2 hover:border-b-green-400 hover:bg-mauve-500 active:text-purple-400">
            Switch
          </p>
          <div className="project_type flex h-20 w-40 items-center justify-around rounded-3xl bg-none transition-all duration-300 hover:cursor-pointer hover:border-b-2 hover:border-b-green-400 hover:bg-mauve-500 active:text-purple-400">
            Tech-Stack <span>List</span>
          </div>
        </div>

        {/* Center Logo */}
        <div className="bg-conic-120 flex h-36 w-36 shrink-0 items-center justify-center rounded-4xl bg-[#f84972] bg-clip-content bg-blend-luminosity shadow-lg shadow-[#3ecf53] drop-shadow-blue-500 xl:h-40 xl:w-40">
          <Image
            src="/enterprises.jpeg"
            alt="ComPanyLogo"
            width={144}
            height={144}
            className="h-32 w-32 rounded-3xl border-3 border-fuchsia-600 object-cover xl:h-36 xl:w-36"
            priority
          />
        </div>

        {/* Right Nav Links */}
        <div className="flex items-center gap-8 font-mono text-xl font-medium text-mauve-400 xl:gap-10">
          {Navbarlist.map((navl) => (
            <a
              key={navl.Navname}
              href={navl.Link}
              className="group relative cursor-pointer hover:text-2xl hover:font-bold hover:duration-300"
            >
              {navl.Navname}
              <span className="bg-linear-to-r absolute -bottom-1 left-0 h-1 w-0 rounded-lg from-blue-500 via-pink-500 via-5% to-green-500 transition-all duration-300 group-hover:w-full"></span>
            </a>
          ))}
        </div>
      </div>

      {/* ================= MOBILE & TABLET VIEW (< lg) ================= */}
      <div className="relative z-50 flex w-full items-center justify-between lg:hidden sm:z-auto">
        {/* Compact Mobile Logo */}
        <div className="bg-conic-120 flex h-16 w-16 shrink-0 items-center justify-center rounded-2xl bg-[#f84972] shadow-md shadow-[#3ecf53] drop-shadow-blue-500 sm:h-20 sm:w-20">
          <Image
            src="/enterprises.jpeg"
            alt="ComPanyLogo"
            width={72}
            height={72}
            className="h-14 w-14 rounded-xl border-2 border-fuchsia-600 object-cover sm:h-18 sm:w-18"
            priority
          />
        </div>

        {/* Hamburger Toggle Button */}
        <button
          type="button"
          onClick={() => setIsOpen((prev) => !prev)}
          aria-expanded={isOpen}
          aria-label="Toggle navigation menu"
          className="relative z-50 cursor-pointer touch-manipulation rounded-2xl border border-neutral-800 bg-neutral-900/90 p-3 text-lime-200 transition-all hover:border-green-400 hover:text-white active:scale-95"
        >
          {isOpen ? (
            <X className="h-7 w-7 text-lime-300" />
          ) : (
            <Menu className="h-7 w-7 text-lime-300" />
          )}
        </button>
      </div>

      {/* ================= MOBILE DROPDOWN DRAWER ================= */}
      {isOpen && (
        <div className="absolute left-4 right-4 top-full z-50 mt-3 flex flex-col gap-6 rounded-3xl border border-neutral-800 bg-neutral-950/95 p-6 shadow-2xl backdrop-blur-xl lg:hidden">
          {/* Quick Action Buttons */}
          <div className="flex flex-wrap items-center justify-center gap-3 font-BacasimeAntique text-base font-bold text-lime-200">
            <button
              type="button"
              onClick={() => setIsOpen(false)}
              className="cursor-pointer touch-manipulation rounded-2xl border border-neutral-800 px-5 py-2.5 transition-all hover:border-green-400 hover:bg-neutral-800 active:text-purple-400"
            >
              Profile
            </button>
            <button
              type="button"
              onClick={() => setIsOpen(false)}
              className="cursor-pointer touch-manipulation rounded-2xl border border-neutral-800 px-5 py-2.5 transition-all hover:border-green-400 hover:bg-neutral-800 active:text-purple-400"
            >
              Switch
            </button>
            <button
              type="button"
              onClick={() => setIsOpen(false)}
              className="flex cursor-pointer touch-manipulation items-center gap-2 rounded-2xl border border-neutral-800 px-5 py-2.5 transition-all hover:border-green-400 hover:bg-neutral-800 active:text-purple-400"
            >
              Tech-Stack{" "}
              <span className="rounded bg-lime-400/20 px-1.5 py-0.5 text-xs text-lime-300">
                List
              </span>
            </button>
          </div>

          <div className="h-px w-full bg-neutral-800/80" />

          {/* Navigation Links */}
          <div className="flex flex-col items-center gap-4 font-mono text-lg font-medium text-mauve-400">
            {Navbarlist.map((navl) => (
              <a
                key={navl.Navname}
                href={navl.Link}
                onClick={() => setIsOpen(false)}
                className="group relative cursor-pointer py-1 text-center transition-all hover:text-xl hover:font-bold"
              >
                {navl.Navname}
                <span className="bg-linear-to-r absolute -bottom-1 left-0 h-1 w-0 rounded-lg from-blue-500 via-pink-500 via-5% to-green-500 transition-all duration-300 group-hover:w-full"></span>
              </a>
            ))}
          </div>
        </div>
      )}
    </nav>
  );
}

export default Navbar;
