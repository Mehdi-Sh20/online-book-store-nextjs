
'use client';
import { useShopCartContext } from '../../Context/ContextProvider';
import QtyPopulrBookSelector from '../qty-select-popular-book/QtyPopulrBookSelector';
import { useState, useRef, useEffect } from 'react';
import Toast from '../toest/ToastProps';

interface Props {
  productId: number;
  price: number;
}

export default function AddToCartPopularBooks({ productId, price }: Props) {
  
  const qtyRef = useRef<{ getQuantity: () => number }>(null);
  const { handleAddCustomQty } = useShopCartContext();
  const [showToast, setShowToast] = useState(false);

  const handleAddToCart = () => {
    const quantity = qtyRef.current?.getQuantity() || 1;
    handleAddCustomQty(productId, quantity, 'popularBooks');
    
    setShowToast(true);                                        
  };

  useEffect(() => {
    if (showToast) {
      const timer = setTimeout(() => {
        setShowToast(false);
      }, 3000);
      return () => clearTimeout(timer);
    }
  }, [showToast]);


  return (

    <div className="relative">
      <Toast
        message="Book added to basket!"
        show={showToast}
        onClose={() => setShowToast(false)}
      />
      <div className='flex flex-col bg-blueSky px-4 sm:px-0 py-3 sm:py-0 sm:p-0 rounded-xl mx-auto sm:flex-row'>
        <div className='flex flex-col pb-1 sm:pb-4'>
          <div className='p-1 sm:p-5'>
            <p className='text-sm text-gray-600'>Today‘s price</p>
            <p className='text-gray-600 mt-1 sm:mt-2 text-lg sm:text-base sm:text-center'>
              <span className='font-semibold text-blue-900 sm:text-xl xl:text-2xl'>${price}</span>
            </p>
          </div>
          <QtyPopulrBookSelector productId={productId} ref={qtyRef} />
        </div>
        <div className='flex flex-col p-1 sm:ml-10 sm:mt-3'>
          <span className='block font-semibold text-red-600 text-sm sm:text-sm xl:text-lg'>Free UK Delivery</span>
          <span className='hidden xl:text-base sm:block mt-3 font-semibold sm:text-sm'>170+ In Stock - Order before 7:30pm for same day dispatch</span>

          <div onClick={handleAddToCart}
            className="flex justify-center items-center w-36 h-10 sm:w-36 sm:h-10 md:w-40 md:h-10 xl:w-56 xl:h-14 bg-sky-600 mt-2 sm:mt-2 md:mt-2 lg:mt-7 xl:mt-5 rounded-lg cursor-pointer hover:bg-sky-700"
          >
            <button className="flex items-center gap-0 lg:gap-2 font-semibold text-base text-white">
              <svg xmlns="http://www.w3.org/2000/svg" fill="white" className="w-6 h-6 mr-3" viewBox="0 0 24 24">
                <path d="M7.293 9l1.147-4.588A1 1 0 0 1 9.41 4h5.18a1 1 0 0 1 .97.789L16.707 9H20a1 1 0 0 1 .993 1.12l-1.5 12A1 1 0 0 1 18.5 23h-13a1 1 0 0 1-.993-1.12l-1.5-12A1 1 0 0 1 4 9h3.293ZM9.82 6l-.75 3h5.86l-.75-3H9.82Zm2.18 8a1 1 0 1 0 0-2 1 1 0 0 0 0 2Zm-3 2a1 1 0 1 0 0-2 1 1 0 0 0 0 2Zm6 0a1 1 0 1 0 0-2 1 1 0 0 0 0 2Z" />
              </svg>
              <span className="translate-y-[1px] inline-block text-sm">Add to basket</span>
            </button>
          </div>
        </div>
      </div>
    </div>

  );
}
