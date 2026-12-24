

'use client'
import Image from 'next/image'
import React, { useState } from 'react'

const imageOne = "/slid-images/magic-of-blue.png";
const imageTwo = "/slid-images/magic-home.avif";
const newPassImageOne = "/recommend-images/passImageOne.jpg";
const newPassImageTwo = "/recommend-images/passImageTwo.jpg";

const ImageHoverSwap = () => {
    
  const [hovered, setHovered] = useState< null | 'image1' | 'image2' >(null)
  const [imageSrcOne, setImageSrcOne] = useState(imageOne);
  const [imageSrcTwo, setImageSrcTwo] = useState(imageTwo);

  return (

    <div className="flex w-full items-end justify-center">
      <div className={`relative transition-transform duration-500 ease-in-out w-2/5 min-w-2/4 sm:w-[60%] mt-10 overflow-hidden z-20 cursor-pointer rounded-t-xl sm:rounded-xl sm:hover:scale-110 rounded-b-xl
        ${hovered === 'image1' ? 'sm:scale-110' : hovered === 'image2' ? 'sm:scale-105 opacity-90' : 'sm:scale-110'}    
        `}
        style={{ transformOrigin: 'left center' }}
        onMouseEnter={() => setHovered('image1')}
        onMouseLeave={() => setHovered(null)}
      >
        <Image src={imageSrcOne}
          alt="Magic of Blue"
          loading="eager"
          priority
          width={700}
          height={500}
          sizes="(min-width: 640px) 60vw, 40vw"
          onError={() => setImageSrcOne(newPassImageOne)}
          className="w-full h-auto sm:h-[280px] md:h-[px] lg:h-[400px] object-cover rounded-b-none sm:rounded-xl"
        />
      </div>

      <div className={`relative transition-transform duration-500 ease-in-out sm:hover:scale-110 sm:hover:opacity-100 scale-100 z-10  rounded-t-xl sm:rounded-xl cursor-pointer w-1/4 sm:w-[50%] overflow-hidden rounded-b-xl
        ${hovered === 'image2' ? 'sm:scale-110' : hovered === 'image1' ? 'sm:scale-100 sm:opacity-90' : 'sm:scale-105'} 
        `}
        style={{ transformOrigin: 'right center' }}
          onMouseEnter={() => setHovered('image2')}
          onMouseLeave={() => setHovered(null)}
      >
        <Image src={imageSrcTwo}
          alt="magic home"
          loading='lazy'
          width={700}
          height={500}
          sizes="(min-width: 640px) 50vw, 30vw"
          onError={() => setImageSrcTwo(newPassImageTwo)}
          className="w-full h-auto sm:h-56 lg:h-72 object-cover rounded-b-none sm:rounded-3xl "
        /> 
      </div>
    </div>

  )
}

export default ImageHoverSwap
