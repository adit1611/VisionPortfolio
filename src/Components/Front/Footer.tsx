import Link from "next/link";
import React from "react";
import Image from "next/image";
import { suggestmedias } from "@/Constants/show";

const Footer = () => {
  return (
    <footer className="footer  text-white w-screen ">
      <div className="footer-container flex max-sm:grid max-sm:grid-cols-3 max-sm:gap-y-20 max-md:grid max-md:grid-cols-3 ">
        <div className="w-80 flex justify-center items-center  p-2 text-lg max-sm:w-screen max-sm:h-10 max-sm:-mt-2 max-sm:text-xl max-lg:-ml-14 max-sm:ml-2 max-md:w-screen max-md:h-10 max-md:-mt-2 max-md:text-xl">
          <Link href={"/refblog.com"}>Visit my blog</Link>
        </div>

        <div className="-ml-3 max-sm:w-screen max-sm:h-60 max-sm:mt-2 max-sm:-ml-28 max-sm:grid max-sm:justify-center max-sm:items-center max-sm:gap-y-2 max-sm:text-xl max-lg:-ml-20 max-md:w-screen max-md:h-60 max-md:mt-2 max-md:-ml-64 max-md:grid max-md:justify-center max-md:items-center  max-md:text-xl">
          <p className="text-center max-sm:flex max-sm:justify-center max-sm:items-center max-md:flex max-md:justify-center max-md:items-center ">
            Feel free to connect via:
          </p>
          <div className="socials_contact relative    flex justify-center items-center gap-x-8 p-2 max-sm:-mt-22 max-md:-mt-18 ">
            {suggestmedias.map((connect) => (
              <div key={connect.name} className="flex">
                <a
                  href={connect.Connect_URL}
                  target={connect.target_URL}
                  className="flex gap-5"
                >
                  <Image
                    src={connect.Piclink}
                    alt={connect.name}
                    height={30}
                    width={40}
                  />
                </a>
              </div>
            ))}
          </div>
        </div>
        <div className="absolute right-0 flex w-110 items-center justify-center p-2 text-right max-lg:ml-10 max-md:ml-2 max-sm:inset-x-0 max-sm:ml-0 max-sm:mt-48 max-sm:w-full max-sm:text-lg  max-md:inset-x-0  max-md:mt-48 max-md:w-full max-md:text-lg">
          <p className="text-center md:text-end">
            ©️{new Date().getFullYear()} ADITYA{" "}
            <strong className="font-mono text-2xl font-semibold">|</strong>{" "}
            Zenith_World.
            <span className="max-sm:block max-lg:block">
              ®️ All Rights Reserved
            </span>
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
