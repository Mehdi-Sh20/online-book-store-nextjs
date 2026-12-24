
import { useState, useEffect } from 'react';
import axios from 'axios';
import { useShopCartContext } from '../../../Context/ContextProvider'
import { formatCurrency } from '../../../utils/formatCurrency'

interface ICartItemsProps {
  id: number;
  qty: number;
}

export interface IProductItemProps {
  id: number;
  imageUrl: string;
  title: string;
  author: string;
  Narrated: string;
  description: string;
  price: number;
}

interface IDiscountPriceProps {
  id: string;
  code: string;
  percentage: number;
  }
  
  
export default function ItemsPrice({id, qty}: ICartItemsProps) {
  const { cartItems } = useShopCartContext();
  const [data, setData] = useState<IProductItemProps[]>([]);
  const [discountCode, setDiscountCode] = useState("");
  const [finalPrice, setFinalPrice] = useState(0);
  const [discountPrice, setDiscountPrice] = useState(0);
  const [products, setProducts] = useState<IProductItemProps[]>([]);
  const [popularBooks, setPopularBooks] = useState<IProductItemProps[]>([]);

  useEffect(() => {
    const fetchData = async () => {
      try {
        const [productsRes, popularRes] = await Promise.all([
          axios('http://localhost:3001/products'),
          axios('http://localhost:3001/popularBooks'),
        ]);
          setProducts(productsRes.data);
          setPopularBooks(popularRes.data);
      } catch (err) {
        console.error("Error fetching data:", err);
      }
    };
    fetchData();
  }, []);

    const totalPrice = cartItems.reduce((sum, item) => {
    const found = item.source === "products"
      ? products.find(p => p.id == item.id)
      : popularBooks.find(p => p.id == item.id);

    const price = found?.price ?? 0;
    return sum + price * item.qty;
  }, 0);

  const handleDiscount = () => {
    axios(`http://localhost:3001/discountsCode?code=${discountCode}`).then((result) => {                                     
      console.log(result);
      const data = result.data as IDiscountPriceProps[];

      if(!result.data.length || result.data[0].code != discountCode ) {
        window.alert("Invalid discount code, Please try again!");
        setDiscountCode("");
        return;
      }

      const discountedPrice = totalPrice * data[0].percentage / 100;
      const finalPrice = totalPrice - discountedPrice;
      setFinalPrice(finalPrice);
      setDiscountPrice(discountedPrice);
    });
  };

  return (

    <div className='lg:flex-row lg:justify-between lg:items-center flex flex-col sm:px-5 bg-gradient-to-r from-[#a9e2da] to-[#67dfcf] rounded mx-2 text-center sm:text-left'>

      <div className='ml-3 mt-1 md:mb-2 lg:mb-3'>
        <div className='flex flex-col sm:flex-none'>
          <label htmlFor="discount" className='sm:text-base font-semibold'>Insert discount code</label>
          <input value={discountCode} 
            onChange={(e) => setDiscountCode(e.target.value)} type="text" 
            className='font-normal bg-slate-100 p-1 w-full sm:max-w-xs mt-2 border border-gray-300 transition focus:outline-none focus:ring-1 focus:ring-blue-400 focus:border-blue-400 rounded' 
            id='discount' 
            placeholder='Discount code....'
          />
          <button onClick={handleDiscount} 
            className='bg-blue-800 hover:bg-blue-900 text-white px-2 py-1 rounded transition-colors duration-300 m-3 sm:max-w-24 sm:flex-none sm:items-start sm:justify-start mx-auto sm:mx-0 w-full sm:w-auto'
          >
            Accept
          </button>
        </div>
        <div className="flex flex-col w-full gap-2 bg-zinc-100 sm:bg-inherit">
          <div className="flex flex-col sm:flex-row sm:justify-between sm:items-center mx-4 sm:mx-1 lg:mx-0 gap-1">
            <p className="text-sm sm:text-base font-semibold">
              Your profit from this purchase
            </p>
            <span className="block sm:text-lg font-semibold text-green-700 whitespace-nowrap">
              {formatCurrency(discountPrice)}
            </span>
          </div>
          <div className="flex flex-col sm:flex-row sm:justify-between sm:items-center mx-4 sm:mx-1 lg:mx-0 gap-1">
            <p className="text-sm sm:text-base font-semibold">
              Total price
            </p>
            <span className="sm:text-lg font-semibold text-blue-800 whitespace-nowrap">
              {formatCurrency(totalPrice)}
            </span>
          </div>
        </div>
        <hr className='w-56 mx-auto sm:mx-0 sm:w-96 my-3'/>
        <div className="flex flex-col sm:flex-row sm:justify-between sm:items-center mx-4 sm:mx-1 lg:mx-0 gap-1">
          <p className="text-xs sm:text-base font-semibold">
            DEBT BALANCE INCLUDING DISCOUNT
          </p>
          <span className="block sm:text-lg font-semibold text-red-900 whitespace-nowrap">
            {formatCurrency(finalPrice)}
          </span>
        </div>
      </div>
      <div className="mt-2 flex flex-col lg:w-[300px] text-gray-600 bg-gradient-to-r from-[#e9f1ff] to-[#d1f9fa] lg:mr-20 md:p-2 lg:p-5 rounded-lg md:ml-3 mb-2 pt-2 px-3 sm:p-3 mx-2">
        <p className="text-sm sm:text-base font-medium font-sans text-green-700">
          You can use these discount codes
        </p>
        <ul className="lg:flex lg:flex-wrap sm:mt-3 lg:gap-x-5 list-disc list-inside sm:pl-3 text-xs font-semibold sm:font-normal sm:text-sm columns-2 md:columns-2 leading-7 sm:leading-6 md:leading-7 lg:leading-9 sm:columns-2">
          <li>OFFA1</li>
          <li>OFFB2</li>
          <li>OFFC3</li>
          <li>OFFD4</li>
          <li>OFFE5</li>
          <li>OFFF6</li>
        </ul>
      </div>
    </div>

  )
}
