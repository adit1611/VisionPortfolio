"use client";

import React from "react";
import { BackgroundBeams } from "../ui/background-beams";
import FormContact from "../Visual/FormContact";
import Image from "next/image";
import CyberMechaAvatar from "../Visual/CyberMechaAvatar";

const Contact = () => {
  return (
    // @fireaditya_shine
    <div className="relative w-full min-h-screen overflow-hidden top-40 border-4 border-dashed border-l-rose-500 border-b-red-400 border-t-emerald-600 border-r-stone-500 bg-neutral-950 ">
      {/* Foreground Content - z-10 ensures form fields and buttons are clickable */}
      <div className="w-full p-10 text-rose-500 text-center grid justify-center items-center-safe gap-5">
        <h1 className="text-2xl font-semibold">Lets Seal The Deal</h1>
        <h4 className="text-4xl font-black">Connect to Me</h4>
        <p className="text-lg font-medium font-space-mono">
          Allow us to present our proposals
        </p>
        <CyberMechaAvatar className="w-48 h-48 ml-10 " />
      </div>
      <div className="relative z-10 flex h-full w-full items-center justify-center p-6 md:p-10 max-sm:grid max-sm:w-screen max-sm:p-0.5">
        <div className="w-3/4 h-full max-sm:w-screen max-sm:-ml-1 md:w-11/12">
          <FormContact />
        </div>

        <div className="qr-section w-1/2 h-full gap-5 relative  items-center grid grid-cols-1 justify-center ml-48 mt-14 max-sm:border-t-4  max-sm:border-t-olive-400 max-sm:-ml-1  max-sm:mt-2 max-sm:p-20 max-sm:w-screen max-sm:h-full rounded-4xl md:w-60">
          <Image
            src={"/duo.svg"}
            alt="duoqr"
            width={10}
            height={10}
            className="w-60 h-60 md:w-96 md:h-48"
          />
          <Image
            src={"/teleqr.svg"}
            alt="teleqr"
            width={10}
            height={10}
            className="w-60 h-60 md:w-104 md:h-48"
          />
          <Image
            src={"/discordqr.svg"}
            alt="cordqr"
            width={10}
            height={10}
            className="w-60 h-60 md:w-104 md:h-48"
          />
        </div>
      </div>

      {/* Background Beams - constrained to this component */}
      <BackgroundBeams />
    </div>
  );
};

export default Contact;
