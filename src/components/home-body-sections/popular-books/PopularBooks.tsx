
"use client";
import axios from 'axios';
import React, { useEffect, useState } from 'react';
import PopularItems from './PopularItems';
import Link from 'next/link';
import { useSearchParams } from 'next/navigation';


interface IPopularBook {
  id: string;
  title: string;
  author: string;
  narrated?: string;
  imageUrl: string;
  description: string;
  price: number;
}

export default function PopularBooks() {

  const [products, setProducts] = useState<IPopularBook[]>([]);
  const searchParams = useSearchParams();
  const searchTitle = searchParams.get("title")?.toLowerCase() || "";
  const scrollRef = React.useRef<HTMLDivElement>(null);
  const scrollLeft = () => {
    scrollRef.current?.scrollBy({ left: -300, behavior: "smooth" });
  };
  const scrollRight = () => {
    scrollRef.current?.scrollBy({ left: 300, behavior: "smooth" });
  };


  useEffect(() => {
    axios
      .get("http://localhost:3001/popularBooks")
      .then((response) => {
        const filtered = response.data.filter((b: IPopularBook) =>
          b.title?.toLowerCase().includes(searchTitle)
        );
        setProducts(filtered);
      })
      .catch((error: unknown) => {
        console.error("Fetch error:", error);
      });
  }, [searchTitle]);


  return (

    <div className="text-xl mt-7 px-7 sm:px-2 md:px-3 relative">
      <p className="font-caveat text-3xl font-semibold">
        Our Most Popular Books
      </p>

      <button onClick={scrollLeft}
        className="absolute left-10 top-1/2 z-20 bg-stone-200 opacity-70 text-red-700 hover:text-green-700 text-lg md:text-xl font-bold shadow-lg rounded-full w-8 h-8 md:w-10 md:h-10 lg:hidden"
      >
        &lt;
      </button>

      <button onClick={scrollRight}
        className="absolute right-10 top-1/2 z-20 bg-stone-200 opacity-70 text-red-700 hover:text-green-700 text-lg md:text-xl font-bold shadow-lg rounded-full w-8 h-8 md:w-10 md:h-10 lg:hidden"
      >
        &gt;
      </button>
      <div ref={scrollRef}
        className="mt-7 pb-3 flex gap-6 overflow-x-auto sm:overflow-x-hidden px-2 sm:flex md:flex lg:grid lg:grid-cols-5 lg:gap-8 xl:grid-cols-6 2xl:grid-cols-7"
      >
        {products.length > 0 ? (
           products.map((item) => (
             <Link href={`/explain-popular-books/${item.id}`} 
                key={item.id}
                className="block"
              >
               <div className="w-[160px] sm:w-[200px] lg:w-full">
                 <PopularItems {...item} />
               </div>
             </Link>
           ))
         ) : (
            <p className="col-span-full text-gray-600 text-xl">
              No matching books found.
            </p>
         )
        }
      </div>
    </div>

  );
}
