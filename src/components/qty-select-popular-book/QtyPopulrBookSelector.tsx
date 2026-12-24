
'use client';
import { useState, useImperativeHandle, forwardRef } from 'react';

interface Props {
  productId: number;
  onQtyChange?: (qty: number) => void;
}

const QtyPopulrBookSelector = forwardRef(({ productId, onQtyChange }: Props, ref) => {
  
  const [quantity, setQuantity] = useState(1);
  const clamp = (value: number) => Math.min(20, Math.max(1, value));

  const handleQtyChange = (newQty: number) => {
    const clamped = clamp(newQty);
    setQuantity(clamped);
    if (onQtyChange) onQtyChange(clamped);
  };

  useImperativeHandle(ref, () => ({
    getQuantity: () => quantity
  }));


  return (

    <div className='flex items-center justify-center border-[0.5px] border-green-600 bg-white rounded-lg ml-1 sm:ml-5 w-24 h-8 sm:w-24 xl:w-28 sm:h-10 xl:h-14'>
      <button
        className='flex justify-center items-center h-8 sm:w-4 sm:h-10 xl:w-8 xl:h-14 mx-auto'
        onClick={() => handleQtyChange(quantity - 1)}
      >
        <svg xmlns="http://www.w3.org/2000/svg" 
          className="w-3 h-3 text-green-800 hover:text-green-500" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
          <path strokeLinecap="round" strokeLinejoin="round" d="M20 12H4" />
        </svg>
      </button>
      <input type="number"
        min={1}
        max={20}
        className='text-center w-10 sm:w-8 sm:h-9 xl:w-12 xl:h-12 outline-none'
        value={quantity}
        onChange={(e) => {
          const val = Number(e.target.value);
          if (!isNaN(val)) handleQtyChange(val);
        }}
      />
      <button onClick={() => handleQtyChange(quantity + 1)}
        className='flex justify-center items-center h-8 sm:h-10 xl:w-8 xl:h-14 text-green-800 hover:text-green-500 mx-auto'
      >
        <svg xmlns="http://www.w3.org/2000/svg" 
          className="w-3 h-3" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
          <path strokeLinecap="round" strokeLinejoin="round" d="M12 4v16m8-8H4" />
        </svg>
      </button>
    </div>
  );
});

export default QtyPopulrBookSelector;
