
"use client";
import { useState, useEffect } from "react";
import axios from "axios";
import { useShopCartContext } from "../../../Context/ContextProvider";
import { ICartSourceProps } from "../../types-cart/TypeCart";

export interface IProductItemProps {
  id: string | number;
  title: string;
  author: string;
  narrated: string;
  imageUrl: string;
  description: string;
  price: number;
}

interface IdataDiscount {
  id: number;
  code: string;
  percentage: number;
}

export default function EachItemPrice({ id, qty, source }: ICartSourceProps) {
  
  const { cartItems } = useShopCartContext();
  const [products, setProducts] = useState<IProductItemProps[]>([]);
  const [popularBooks, setPopularBooks] = useState<IProductItemProps[]>([]);
  const [discountCode, setDiscountCode] = useState("");
  const [discountPrice, setDiscountPrice] = useState(0);
  const [finalPrice, setFinalPrice] = useState(0);

  useEffect(() => {
    const fetchData = async () => {
      try {
        const [prodRes, popRes] = await Promise.all([
          axios.get("http://localhost:3001/products"),
          axios.get("http://localhost:3001/popularBooks"),
        ]);
        setProducts(prodRes.data);
        setPopularBooks(popRes.data);
      } catch (err) {
        console.error("Error fetching data:", err);
      }
    };
    fetchData();
  }, []);

  if (products.length === 0 && popularBooks.length === 0) {
    return <p>Loading...</p>;
  }

  const dataSource = source === "products" ? products : popularBooks;
  const selectedItem = dataSource.find((item) => Number(item.id) === Number(id));

  if (!selectedItem) return <p>Item not found.</p>;

  const itemPrice = Number(selectedItem.price);      
  const itemTotal = itemPrice * qty;         

  if (itemPrice === 0) {
    console.warn("Price is zero for item:", selectedItem);
  }

  const TotalPriceAll = cartItems.reduce((sum, item) => {
    const found = item.source === "products"
      ? products.find((p) => String(p.id) === String(item.id))
      : popularBooks.find((p) => String(p.id) === String(item.id));
    const price = found ? Number(found.price) : 0;
    return sum + price * item.qty;
  }, 0);

  const handleEachDiscount = async () => {
    if (itemTotal === 0) {
      window.alert("Cannot apply discount to item with zero price.");
      return;
    }

    try {
      const res = await axios.get(`http://localhost:3001/discountsCode?code=${discountCode}`);
      const data = res.data as IdataDiscount[];

      if (!data.length || data[0].code !== discountCode) {
        window.alert("Invalid discount code!");
        setDiscountCode("");
        return;
      }

      const percent = data[0].percentage;
      const discountValue = (itemTotal * percent) / 100;
      const newFinal = itemTotal - discountValue;

      setDiscountPrice(discountValue);
      setFinalPrice(newFinal);

    } catch (err) {
      console.error("Error applying discount:", err);
    }
  };

  return (

    <div 
      className="text-center pb-1 sm:w-full md:w-auto sm:text-center md:text-none md:grid md:col-star-9 md:col-span-5 md:mr-1 lg:col-start-9 lg:col-span-4 md:py-3 bg-gray-300 rounded-md rounded-t-none md:rounded-tr-md md:rounded-l-none md:ml-7"
    >
      <div>
        <label 
          className="block text-sm sm:text-base font-sans font-semibold">
          Discount code for each product
          <input onChange={(e) => setDiscountCode(e.target.value)}
            name="discount"
            value={discountCode}
            type="text"
            className='mx-auto block mt-2 bg-slate-200 p-0.5 sm:p-1 border border-gray-300 transition focus:outline-none focus:ring-1 focus:ring-blue-400 focus:border-blue-400 font-normal rounded-md'
            placeholder="Discount code..."
          />
        </label>
        <button onClick={handleEachDiscount}
          className="text-sm sm:text-base text-white px-2 py-0.5 bg-yellow-700 hover:bg-yellow-600 mt-3 rounded transition-colors duration-300"
        >
          Accept
        </button>
      </div>
      <div className="mt-1 sm:mt-0 text-sm sm:text-base space-y-2">
        <p className="">Your profit from this purchase<span className={`block sm:block font-semibold sm:ml-0 lg:ml-2 ${discountPrice > 0 ? "text-green-700" : "text-blue-900"}`}
          >
            £{discountPrice.toFixed(2)}
            </span>
        </p> 
        <p className="">Total price for this item <span className="block sm:block lg:block font-semibold text-red-700 sm:ml-0 md:ml-2 ">
          £{finalPrice > 0 ? finalPrice.toFixed(2) : itemTotal.toFixed(2)}
          </span>
        </p>
      </div>
    </div>
    
  );
}
