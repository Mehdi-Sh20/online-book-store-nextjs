
"use client"
import { createContext, useContext, useEffect, useState } from "react";

interface ICartProviderProps {
  children: React.ReactNode;
}

interface ICartItemsProps {
  id: number;
  qty: number;
  source:'products' | 'popularBooks';
  price: number;
}

interface IcartContextProps {
  cartItems: ICartItemsProps[];
  handleIncreaseProductQty: (id: number, price: number, source: 'products' | 'popularBooks') => void;
  GetProductQty: (id: number, source: 'products' | 'popularBooks') => (number);
  CountTotalQty: number;
  handleDecreaseProductQty: (id: number, source: 'products' | 'popularBooks') => void;
  handleRemoveProduct: (id: number, source: 'products' | 'popularBooks') => void;
  handleAddCustomQty: (id: number, qty: number, source: 'products' | 'popularBooks', price?: number) => void;
}


const CartProviderProps = createContext({} as IcartContextProps);

export const useShopCartContext = () => {
  return useContext(CartProviderProps);
}


export function ContextProvider({children}: ICartProviderProps){

  const [cartItems, setCartItems] = useState<ICartItemsProps[]>([]);

  const handleIncreaseProductQty = ((id: number, price: number,  source: 'products' | 'popularBooks') => {
    setCartItems((prev) => {
      const iaNotProductExist = prev.find((item) => (
        item.id === id && item.source === source)) == null; 

        if(iaNotProductExist) {
            return  [ ...prev,  { id: id, qty: 1, source, price }]
        }
        else{
          return prev.map((item)=>{
            if(item.id == id && item.source === source){
                return { ...item,  qty: item.qty + 1 };
            }    
            else {
              return item;
            }
          });
        }
    })
  });


  const GetProductQty = (id: number, source: 'products' | 'popularBooks')=>{
    return cartItems.find((item) => (item.id == id && item.source === source))?.qty || 0;
  };


  const CountTotalQty = cartItems.reduce((totalQty, item)=>{
    return totalQty + item.qty
  }, 0);


  const handleDecreaseProductQty = (id: number, source: 'products' | 'popularBooks') => {
    
    setCartItems((prev) => {
      const existingItem = prev.find((item) => item.id === id && item.source === source);

      if (!existingItem) return prev;

      if (existingItem.qty === 1) {
        return prev.filter((item) => !(item.id === id && item.source === source));
      }

      return prev.map((item) =>
        item.id === id && item.source === source
          ? { ...item, qty: item.qty - 1 }
          : item
      );
    });
  };


  const handleRemoveProduct = (id: number, source: 'products' | 'popularBooks') => {
    setCartItems((prevEvent) => { 
      return prevEvent.filter((item) => !(item.id === id && item.source === source));
    }); 
  };


  const handleAddCustomQty = (id: number, qty: number, source: 'products' | 'popularBooks', price: number = 0) => {
    setCartItems(prev => {
      const existingItem = prev.find(item => item.id === id && item.source === source);
      if (existingItem) {
        return prev.map(item =>
          item.id === id && item.source === source
            ? { ...item, qty: item.qty + qty }
            : item
        );
      } 
      else {
        return [...prev, { id, qty, source, price: price || 0}];
      }
    });
  };


  useEffect(() => {
    const storeCartItems = localStorage.getItem("cartItems");
    if(storeCartItems) {
      setCartItems(JSON.parse(storeCartItems));
    }
  }, []);

  useEffect(() => {
     if (cartItems.length === 0) {
      localStorage.removeItem("cartItems");
      } 
      else {
        localStorage.setItem("cartItems", JSON.stringify(cartItems));
      }

  }, [cartItems]);


  return(

    <CartProviderProps.Provider value={{ cartItems, handleIncreaseProductQty, GetProductQty, CountTotalQty, handleDecreaseProductQty, handleRemoveProduct, handleAddCustomQty, }}>
      {children}
    </CartProviderProps.Provider>

  )
}
