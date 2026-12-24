
"use client"
import { useShopCartContext } from '../../Context/ContextProvider'
import ToastProps from '../toest/ToastProps';
import { useEffect, useState } from 'react';

interface IAddToCartProps {
  id: number;
  source: 'products' | 'popularBooks';
  price: number;
}


export default function AddToCartStoreItems({ id, source, price }: IAddToCartProps) {

  const { cartItems, handleIncreaseProductQty, 
    GetProductQty, handleDecreaseProductQty, 
    handleRemoveProduct } = useShopCartContext();

  const itemInCart = cartItems.find(item => 
    item.id === id
  );
  const [showToast, setShowToast] = useState(false);
  console.log(cartItems);


  useEffect(() => {
    if (showToast) {
      const timer = setTimeout(() => setShowToast(false), 3000);
      return () => clearTimeout(timer);
    }
  }, [showToast]);

    const handleAdd = () => {
      handleIncreaseProductQty(id, price, source);
      setShowToast(true);
    };


  return (

    <div>
      <ToastProps show={showToast} 
        message="Book added to basket!" 
        onClose={() => setShowToast(false)} 
      />
      <div className='flex justify-center'>
        <button onClick={() => handleDecreaseProductQty(id, source)} className='w-6 h-6 sm:w-7 sm:h-7 bg-sky-700 rounded font-extrabold text-white hover:bg-sky-800'>
          -
        </button>
        <p className="text-sm sm:text-base px-2 flex items-center">
          Add to basket&nbsp;       
          <span className={`py-0.5 sm:py-1 bg-gray-700 text-xs text-white rounded-full transition-all duration-200 min-w-5 sm:min-w-[24px] h-5 sm:h-6 ${itemInCart && GetProductQty(id, source) > 0 ? 'opacity-100' : 'opacity-0'} `}
          >
            {itemInCart ? GetProductQty(id, source) : ''}
          </span>
        </p>       
        <button onClick={() => {handleIncreaseProductQty(id, price , source ); setShowToast(true);}} 
          className='w-6 h-6 sm:w-7 sm:h-7 bg-sky-700 rounded font-extrabold text-white hover:bg-sky-800'
        >
          +
        </button>
      </div>   
      <div className="mt-2 sm:mt-4">
        <button className="text-xs sm:text-sm p-1.5 sm:p-2 bg-sky-700 text-white font-serif rounded hover:bg-sky-800 transform transition-colors duration-300"
          onClick={() => handleRemoveProduct(id, source)}
        >
          Delete basket
        </button>
      </div>
    </div>

  )
}
