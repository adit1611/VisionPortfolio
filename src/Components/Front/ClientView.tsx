import { clientReviews } from "@/Constants/show";
import Image from "next/image";
import React from "react";

const ClientView = () => {
  return (
    <div className="w-full h-full p-4 sm:p-6 md:p-8 lg:p-10 mt-5 sm:mt-10 lg:mt-36">
      <h1 className="w-full h-auto text-3xl sm:text-4xl lg:text-5xl font-bold text-left font-Robot ml-1 sm:ml-6 md:ml-2 lg:ml-16">
        MY WORK REVIEW
      </h1>
      <div className="grid w-full grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-5 lg:gap-6 p-4 sm:p-5 lg:p-6 bg-linear-210 from-15% from-fuchsia-400/25 via-40% via-rose-500/25 to-slate-700 border-2 border-mauve-400 rounded-3xl mt-6 sm:mt-8 lg:mt-10">
        {clientReviews.map((data) => (
          <div
            key={data.id}
            className="flex flex-col justify-between w-full h-auto min-h-72 sm:min-h-80 md:min-h-84 lg:h-fit rounded-lg border-2 border-black even:bg-rose-500 odd:bg-sky-400"
          >
            <p className="text-sm p-4 font-medium align-middle">
              {data.review}
            </p>
            <div className="w-full min-h-28 sm:min-h-32 grid grid-cols-3 items-start gap-x-2 sm:gap-x-4 md:gap-x-6 lg:gap-x-8 px-4 pb-4">
              <p className="text-xs sm:text-sm font-medium -mt-2 lg:-mt-5">
                {data.rating}
              </p>
              <p className="flex flex-wrap gap-x-0.5 text-xs sm:text-lg lg:text-xl font-semibold ml-6 -mt-2 lg:ml-20 lg:-mt-4 md:ml-11">
                {data.role},<span>{data.company}</span>
              </p>
              <img
                src={data.avatar}
                alt={data.name}
                className="w-16 h-16 sm:w-20 sm:h-20 rounded-full object-cover bg-neutral-900 justify-self-end mt-2 sm:mt-4 lg:mt-14 md:mt-16 ml-4"
                loading="lazy"
              />
              <h4 className="col-span-2 font-BubblegumSans font-medium rounded-full bg-white/10 text-white backdrop-blur-md border border-white/15 shadow-sm text-center text-sm sm:text-base -mt-4 sm:-mt-6 lg:-mt-4 p-2 w-36 sm:w-40 hover:cursor-pointer hover:transform-3d hover:scale-3d hover:scale-x-110 hover:scale-y-110 hover:scale-z-110 hover:-rotate-x-12 hover:rotate-y-6">
                {data.name}
              </h4>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default ClientView;
