
'use client';
import { useEffect, useState } from 'react';
import Image from 'next/image';

  const originalImages = [
    "/banner-images/banner1.jpg",
    "/banner-images/banner2.jpg",
    "/banner-images/banner3.svg",
    "/banner-images/banner4.jpg",
    "/banner-images/banner.jpg",
  ];

const images = [
  originalImages[originalImages.length - 1],   // last clone
  ...originalImages,
  originalImages[0],                           // first clone
];

export default function SlidingImage() {
  const [currentIndex, setCurrentIndex] = useState(1);
  const [isTransitioning, setIsTransitioning] = useState(true);

  const goToSlide = (index: number, withTransition = true) => {
    setIsTransitioning(withTransition);
    setCurrentIndex(index);
  };

  const handleTransitionEnd = () => {
    if (currentIndex === 0) {
      goToSlide(originalImages.length, false);  // jump to last real image
    } else if (currentIndex === images.length - 1) {
      goToSlide(1, false);                     // jump to first real image
    }
  };

  useEffect(() => {
    let interval: NodeJS.Timeout;

    const startSlideshow = () => {
      interval = setInterval(() => {
        goToSlide(currentIndex + 1);
      }, 5000);
    };

    const stopSlideshow = () => {
      clearInterval(interval);
    };

    const handleVisibilityChange = () => {
      if (document.visibilityState === 'visible') {
        stopSlideshow();
        goToSlide(currentIndex, false);          // Reset to current image
        startSlideshow();                        // Restart slideshow
      } else {
        stopSlideshow();
      }
    };

    startSlideshow();
    document.addEventListener('visibilitychange', handleVisibilityChange);

    return () => {
      stopSlideshow();
      document.removeEventListener('visibilitychange', handleVisibilityChange);
    };
  }, [currentIndex]);


  const nextSlide = () => {
    if (currentIndex >= images.length - 1) return;
    goToSlide(currentIndex + 1);
  };

  const prevSlide = () => {
    if (currentIndex <= 0) return;
    goToSlide(currentIndex - 1);
  };

  return (

    <div 
      className="relative w-full h-[260px] sm:h-72 lg:h-[400px] xl:h-[450px] overflow-hidden"
    >
      <div className="absolute inset-y-0 left-0 right-0 flex items-center justify-between z-20 px-5 sm:px-3 md:px-5 lg:px-24 pointer-events-none">
        <button onClick={prevSlide}
          className="pointer-events-auto bg-black/40 text-white text-2xl sm:text-3xl w-8 h-8 sm:w-10 sm:h-10 xl:w-12 xl:h-12 rounded-full hover:text-red-500"
        >
          &#8249;
        </button>
        <button onClick={nextSlide}
          className="pointer-events-auto bg-black/40 text-white text-2xl sm:text-3xl w-8 h-8 sm:w-10 sm:h-10 xl:w-12 xl:h-12 rounded-full hover:text-red-500"
        >
          &#8250;
        </button>
      </div>
      <div className="flex h-full"
        style={{
          transform: `translateX(-${currentIndex * 100}%)`,
          transition: isTransitioning ? 'transform 0.8s cubic-bezier(0.4, 0, 0.2, 1)' : 'none',
        }}
        onTransitionEnd={handleTransitionEnd}
      >
        {images.map((src, index) => (
          <div key={index} 
            className="relative w-full h-full flex-shrink-0 overflow-hidden ">
            <div className="relative w-full h-full overflow-hidden ">
              <div
                className={`absolute inset-0 transition-transform duration-[6000ms] ease-out ${
                  index === currentIndex ? 'scale-[1.15]' : 'scale-100'
                }`}
              >
                <Image
                  src={src}
                  alt={`Slide ${index + 1}`}
                  fill
                  loading="eager"
                  priority={index === 1}
                  className="object-cover transition-opacity duration-500 ease-in-out"
                  sizes="100vw"
                />
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
    
  );
}
