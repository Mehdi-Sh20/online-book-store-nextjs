
"use client"
import Container from '../../components/Container'
import { useShopCartContext } from '../../Context/ContextProvider'
import BasketItem from '../../components/basket-items/BasketItems'
import ItemsPrice from '../../components/basket-items/cart-value/ItemsPrice'
import { useState } from 'react'

interface IAddToCartProps {
  id: number;
  qty: number;
}

export default function CartBasket({ id, qty }: IAddToCartProps) {

  const { cartItems } = useShopCartContext();
  const [display, setDisplay] = useState(true);

  const handleOrder = () => {
    setDisplay((prev) => (!prev));
  }

  return (
    
    <Container>
      <div className='min-h-dvh mt-48 pb-16'>
          <div className='p-4 mb-1 text-sm sm:text-base bg-gray-700 sm:bg-gray-300 text-white sm:text-black rounded shadow-md mx-2'>
            <p className='sm:mt-3 pb-1 sm:pb-5'>
              You'll raise £3.00 for local Book Shops! 
            </p>
            <hr className="w-full max-w-[1200px] border-t border-gray-200 sm:border-gray-500 mx-auto"/>
            <p className='mt-1 sm:mt-4'><strong>Online Book Stores</strong> across the EU offset the carbon emissions from every delivery🍃</p>
            <div className='sm:mt-2 text-yellow-600 sm:text-black'>
              <p>Continue to checkout...</p>  
            </div>
          </div>
          <div className='my-3'>
            <label htmlFor="order" 
              className='mr-3 px-5 align-bottom font-semibold text-sky-900 text-sm sm:text-base'>
                Your order list:
            </label>
            <button onClick={handleOrder} 
              className='bg-fuchsia-800 hover:bg-fuchsia-900 transition-colors duration-300 w-12 py-0.5 sm:w-20 mx-3 sm:py-1.5 rounded text-white' id='order'>
              {display ? "Hide":"Show"}
            </button>
          </div>
          <div className='mb-5'>
            <ItemsPrice id={id} qty={qty}/>
          </div>
          {display && (
            <>
              {cartItems.length === 0 ? (
                <p className="text-center font-semibold sm:text-xl text-red-700 mt-3 sm:mt-16">
                  YOUR BASKET IS EMPTY 🛒 
                </p>  
              ):(
                cartItems.map((item) => (
                  <BasketItem key={`${item.source}-${item.id}`} {...item} />
                )
              )
              )}
            </>
          )}
      </div>
    </Container>
    
  )
}
