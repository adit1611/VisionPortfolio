
'use client'

import React from 'react'
import {
  Carousel,
  CarouselContent,
  CarouselItem,
  CarouselNext,
  CarouselPrevious,
} from '../ui/carousel'
import Image from 'next/image'
import Link from 'next/link'
import { projects } from '@/Constants/show'




const Projectlist = () => {
  return (
    <section className="flex w-full h-auto min-h-[85vh] sm:min-h-[95vh] md:min-h-[105vh] lg:h-[110vh] lg:min-h-[110vh] xl:h-[110vh] xl:min-h-[110vh] flex-col items-center justify-center overflow-hidden rounded-3xl border-2 border-gray-400 bg-neutral-400/10 p-4 sm:p-6">
      <Carousel
        opts={{
          align: 'start',
          loop: true,
        }}
        autoplayDelay={5000}
        className="w-full max-w-2xl sm:w-60 md:w-64 lg:w-full"
      >
        <CarouselContent>
          {projects.map((project) => (
            <CarouselItem key={project.title} className="basis-full">
              <article className="flex h-full min-h-160 flex-col justify-between gap-8 rounded-3xl p-6 text-white sm:min-h-140 sm:p-10">
                <div>
                  {project.image && (
                    <div className="relative mb-5 h-40 w-full overflow-hidden rounded-xl">
                      <Image
                        src={project.image}
                        alt={`${project.title} preview`}
                        width={10} height={10}
                        className="w-40 h-40 @max-xs:w-10 @max-xs:h-10"
                      />
                    </div>
                  )}

                  <h2 className="mb-5 text-2xl font-bold sm:text-3xl">
                    {project.title}
                  </h2>

                  <p className="mb-4 text-justify leading-relaxed">
                    {project.description}
                  </p>

                  <p className="text-justify leading-relaxed">
                    {project.details}
                  </p>
                </div>

                <div className="flex flex-col items-start gap-5">
                  <div className="flex flex-wrap gap-2">
                    {project.technologies.map((technology) => (
                      <span
                        key={technology}
                        className="rounded-full border border-white/40 bg-black/10 px-3 py-1 text-sm"
                      >
                        {technology}
                      </span>
                    ))}
                  </div>

                  <Link
                    href={project.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 rounded-lg border border-white px-4 py-2 text-sm font-medium transition-colors hover:bg-white hover:text-yellow-600"
                  >
                    Visit Project
                    <span aria-hidden="true">↗</span>
                  </Link>
                </div>
              </article>
            </CarouselItem>
          ))}
        </CarouselContent>

        <div className="-mt-3 lg:mt-1 sm:-mt-15 p-2 flex items-center justify-center gap-20 space-x-5 sm:gap-28 md:gap-29 lg:gap-53">
  <CarouselPrevious
    className="static translate-x-0 translate-y-0 w-20 h-20 before:mr-2 hover:h-16 hover:w-16"
  />

  <CarouselNext
    className="static translate-x-0 translate-y-0 w-20 h-20 after:ml-2 hover:h-16 hover:w-16"
  />
</div>
      </Carousel>
    </section>
  )
}

export default Projectlist
