
'use client';
import { useState } from 'react';

interface ProductImageModalProps {
  imageUrl: string;
  title: string;
}

export default function ProductModalLightboxImage({ imageUrl, title }: ProductImageModalProps) {

  const [isOpen, setIsOpen] = useState(false);
  const [isVisible, setIsVisible] = useState(false);

  const openModal = () => {
    setIsOpen(true);
    setTimeout(() => setIsVisible(true), 150);
  };

  const closeModal = () => {
    setIsVisible(false);
    setTimeout(() => setIsOpen(false), 300);
  };

  return (

    <>
      <div onClick={openModal}
        className="relative mx-auto mt-2 sm:mt-8 w-56 sm:w-72 md:w-72 lg:w-80 xl:w-96 aspect-[3/4] cursor-pointer overflow-hidden rounded-xl"
      >
        <img src={imageUrl} 
          alt={title}
          className="absolute inset-3 w-[calc(100%-1.5rem)] h-[calc(100%-1.5rem)] object-cover rounded-lg transition-all duration-300 ease-[cubic-bezier(0.16,1,0.3,1)] hover:inset-0 hover:w-full hover:h-full hover:rounded-xl"
          loading="lazy" 
          width={300}
          height={400}
        />
      </div>

      { isOpen && ( 
        <div onClick={closeModal}
          className={`fixed inset-0 z-40 flex items-center justify-center bg-black/60 backdrop-blur-sm p-6 sm:p-4 transition-opacity duration-300 ease-out ${isVisible ? 'opacity-100' : 'opacity-0'}`}
        >
          <div onClick={(e) => e.stopPropagation()}
            className={`relative w-full max-w-7xl max-h-[90vh] rounded-xl transform transition-all duration-300 ease-out ${isVisible ? 'scale-100 opacity-100' : 'scale-95 opacity-0'}`}
          >
            <img src={imageUrl} alt={title}
              className="w-full h-full max-h-[70vh] sm:max-h-[90vh] object-contain rounded-xl"
              loading="lazy" 
              width={300}
              height={400}
            />
            <button onClick={closeModal}
              className="absolute top-0 right-0 flex h-10 w-10 items-center justify-center rounded-full border-2 bg-white/90 text-black font-bold hover:text-white hover:bg-red-700 transition"
            >
              ✕
            </button>
          </div>
        </div>
      )}
    </>

  );
}
