
"use client"
import { useShopCartContext } from '../../../Context/ContextProvider'
import { useEffect, useState } from 'react';
import toast from 'react-hot-toast';

interface IAddToCartProps {
  id: number;
  source: 'products' | 'popularBooks';
  price: number;
}

export default function AddAndRemoveButton({ id, source, price }: IAddToCartProps) {

  const { cartItems, handleIncreaseProductQty, 
    GetProductQty, handleDecreaseProductQty, 
    handleRemoveProduct } = useShopCartContext();

    const qty = cartItems.find(item => item.id === id && item.source === source)?.qty || 0;

  const [showToast, setShowToast] = useState(false);

  useEffect(() => {
    if (showToast) {
      const timer = setTimeout(() => setShowToast(false), 3000);
      return () => clearTimeout(timer);
    }
  }, [showToast]);

  return (
    
    <div>
      <div className='flex justify-center'>
        <button 
          onClick={() => handleDecreaseProductQty(id, source)} className='w-6 h-6 bg-sky-700 rounded font-extrabold text-white hover:bg-sky-800'>
          -
        </button>
        <p className="text-sm px-2 flex items-center">
          Add to basket&nbsp;
          <span
            className={`py-0.5 sm:py-1 bg-gray-700 text-xs text-white rounded-full transition-all duration-200 w-5 sm:min-w-[24px] h-5 sm:h-6 ${qty > 0 ? 'opacity-100' : 'opacity-0'} `}
          >
            {qty || ''}
          </span>
        </p>
        <button 
          onClick={() => {
            handleIncreaseProductQty( id, price , source );
            toast.custom((t) => (
              <div className="fixed w-72 h-14 text-center top-40 right-5 bg-gray-800 text-white flex items-center justify-center text-lg border-2 border-blue-500 rounded-xl shadow-md z-50 transition-all duration-300">
                Book added to basket
                <button onClick={() => toast.dismiss(t.id)}
                  className="ml-4 text-lg font-bold"
                >
                  ×
                </button>
              </div>
            ));
          }} 
          className='w-6 h-6 bg-sky-700 rounded font-extrabold text-white hover:bg-sky-800'
        >
          +
        </button>
      </div>
      <div className="mt-1 lg:mt-3">
        <button 
          className="text-xs sm:text-sm p-1.5 bg-sky-700 text-white font-serif rounded hover:bg-sky-800 transform transition-colors duration-300"
          onClick={() => handleRemoveProduct(id, source)}
        >
          Delete basket
        </button>
      </div>
    </div>
  )
}
