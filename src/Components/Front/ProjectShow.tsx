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
import { projectshow } from '@/Constants/show'

function ProjectShow() {
  return (
     <section className="flex h-[105vh] min-h-[180vh] max-sm:min-h-40 w-full flex-col items-center justify-center overflow-hidden rounded-3xl   bg-neutral-400/10 p-4 sm:p-6">
      <Carousel
        opts={{
          align: 'start',
          loop: true,
        }}
        autoplayDelay={5000}
        className="w-full max-w-2xl"
      >
        <CarouselContent>
          {projectshow.map((show) => (
            <CarouselItem key={show.name} className='w-full h-full'>
                    <Image src={show.Imgl} alt={show.name} width={50} height={50} className='w-full h-full p-10' />
            </CarouselItem>
          ))}
        </CarouselContent>

        <div className="mt-6 flex items-center justify-center gap-20 space-x-5 sm:gap-28 md:gap-29 lg:gap-53">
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

export default ProjectShow