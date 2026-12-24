
"use client"
import { useEffect, useState } from 'react'
import icon from '../../../public/image/tick-icon-icons.png'
import { useShopCartContext } from '../../Context/ContextProvider'
import axios from 'axios';
import EachItemPrice from './cart-value/EachItemPrice'
import AddAndRemoveButton from './cart-value/AddAndRemoveButton'

interface ICartSourceProps {
  id: number;
  qty: number;
  source: "products" | "popularBooks";
  price: number; 
}

interface IProductItemProps {
    id: number;
    imageUrl: string;
    title: string;
    author: string;
    narrated: string;
    price: number;
    description: string;
}

export default function BasketItem({ id, qty, price, source }: ICartSourceProps) {
  
  const { cartItems } = useShopCartContext();
  const [data, setData] = useState<IProductItemProps | null>(null);

  useEffect(() => {
    if (!source) {
      return;
    }
    const endpoint =
      source === 'popularBooks'
        ? `http://localhost:3001/popularBooks/${id}`
        : `http://localhost:3001/products/${id}`;

    axios(endpoint).then((result) => {
      setData(result.data);
    });
  }, [id, source]);

  if (!data) return null;

  return (

    <div className='sm:flex sm:flex-col justify-center mb-5 md:h-60 m-2 sm:items-center md:items-stretch md:grid md:grid-cols-12 sm:mb-12 md:mb-0 lg:bg-gray-50 rounded-md transition-transform translate-y-3 duration-500 hover:scale-105 mx-3 sm:mx-0'>
      <div className='w-52 h-52 mx-auto md:col-start-1 md:col-span-3 md:ml-1 lg:col-start-1 lg:col-span-3 xl:col-start-2 xl:col-span-2 sm:w-56 md:w-full md:h-60 rounded-lg'>
        <img 
          className='w-full h-full rounded-lg bg-gray-300 object-fill  border-2 border-orange-800' 
          src={data.imageUrl || '/image/img-book.jpg'} 
          alt={data.title} 
          loading="lazy"
          width={300}
          height={300}
        />
      </div>
      <div className='text-center sm:flex sm:flex-col sm:items-center sm:justify-center md:block md:col-start-4 md:col-span-4 lg:col-start-4 lg:col-span-5 xl:col-start-4 xl:col-span-3 bg-gray-300 md:ml-8 w-full space-y-0.5 rounded-t-md md:rounded-r-none md:rounded-l-md'>
        <p className='sm:text-lg text-blue-900 font-sans font-semibold line-clamp-1'>
          {data.title}
        </p>
        <p className='text-gray-600 text-xs'>BY <span className='text-sm sm:text-base text-yellow-600 ml-1'>
          {data.author}</span>
        </p>
        <p className='text-xs text-gray-600'>NARRATED <span className='text-sm sm:text-base text-yellow-600 ml-1 truncate'>{data.narrated}</span></p>

        <p className='text-xs sm:text-sm font-semibold'>
          <img src={icon.src} 
            alt="Available icon" 
            className="inline-block align-bottom w-4 h-4 sm:w-5 sm:h-5 mr-1" 
            loading="lazy"
            width={20}
            height={20}
          />
          AVAILABLE
        </p>
        <p className='text-gray-600 text-xs'>PRICE <span className='text-base sm:text-lg font-semibold text-blue-900 pl-10'>£{data.price}</span></p>
        <p className='text-gray-600 text-xs'>QUANTITY <span className='font-semibold text-base sm:text-lg text-pink-700 ml-8'>{qty}</span></p>
          <div className='flex justify-center p-1 md:pt-3 lg:pt-0'>
            <AddAndRemoveButton id={id} price={price} source={source} />
          </div>
        </div>
      <EachItemPrice id={id} qty={qty} source={source ?? "products"} price={price} />
    </div>

  );
}
