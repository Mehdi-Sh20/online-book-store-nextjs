
"use client";
import Container from "../../Container";
import { useSearchParams } from "next/navigation";
import SideBar from "./SideBar";
import ProductItem from "../../ProductItem";
import Link from "next/link";
import type { ProductWithSource } from "../../store-sections-details/StoreProductsData";


interface SearchPageDesignProps {
  title: string;
  products: ProductWithSource[];
}

export default function SearchPageDesign({ title, products }: SearchPageDesignProps) {
  
  const searchParams = useSearchParams();
  const searchTitle = searchParams.get("title")?.toLowerCase() || "";
  const filteredProducts = products;
  const isSearchEmpty = searchTitle && filteredProducts.length === 0;
  

  return (

    <div className="overflow-auto w-full min-h-screen bg-neutral-50">
      <Container>
        <div className="flex flex-col justify-between items-center sm:items-center md:flex-row py-2 md:py-3 px-14 rounded-lg md:mb-8">
          {searchParams && (
            <div className="order-2 text-center md:text-left">
              <p className="md:mb-3 text-xl md:text-2xl xl:text-3xl font-SpecialGothic font-semibold text-zinc-700">
                <span className="font-tinos text-darkgreenB">Search result for this item</span>
              </p>
              <p className="text-darkgreenB text-lg md:text-xl xl:text-3xl font-SpecialGothic font-tinos md:w-[500px] lg:w-[800px] xl:w-full">
                Product name:&nbsp;<span className="text-green-700 font-bold">{searchTitle}</span>
              </p>
            </div>
          )}
          <div className="flex order-1 sm:order-1 md:order-2 sm:mb-0">
            <img src="/image/book-search.png" 
              alt="website tradmark" 
              className="w-14 h-14 sm:w-16 sm:h-16 md:w-24 md:h-24 rounded-full mx-auto md:mx-0"
              loading="lazy" 
              width={105}
              height={100}
            />
          </div>
        </div>
        <div className="flex flex-col sm:flex-col w-full md:flex-row gap-5 xl:gap-8">
          <div className="order-1 sm:order-1 md:order-none pb-14 w-full flex justify-center md:block md:w-80 shrink-0">
            <SideBar />
          </div>
          <div className="flex md:flex-1 md:pt-6">
            {isSearchEmpty ? (
              <div className="flex flex-col items-center text-center gap-6 w-full">
                <p className="text-blue-800 text-sm sm:text-xl font-semibold transition-opacity duration-300 animate-pulse">
                  NO BOOKS FOUND FOR
                  <span className="block text-2xl text-rose-700 py-3">
                    “{searchTitle}”
                  </span>
                  Please try another book name.
                </p>
                <div className="flex flex-col sm:flex-row gap-4 mt-4">
                  <Link href="/home"
                    className="px-2 sm:px-3 md:px-5 py-2 text-sm md:text-base rounded-lg bg-green-800 text-white hover:bg-green-700 transition duration-300 ease-out"
                  >
                    Back to Home
                  </Link>
                  <Link href="/store"
                    className="px-2 sm:px-4 md:px-6 py-2 text-sm md:text-base  rounded-lg text-white bg-blue-900 hover:bg-blue-800 transition duration-300 ease-out"
                  >
                    Go to Store
                  </Link>
                </div>
              </div>            
            ) : (
              <div className="flex flex-col sm:flex-row justify-center w-full order-2 sm:order-2 sm:grid sm:grid-cols- md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5 gap-6 px-14 sm:py-1 md:py-5">
                {filteredProducts.map((item) => (
                  <div key={`${item.source}-${item.id}`}
                    className="flex flex-col items-center"
                  >
                    {item.source === "products" ? (
                      <Link key={item.id} 
                        href={`/store/${item.id}`}
                        className="transition-all duration-300 hover:scale-105 hover:shadow-xl hover:opacity-95"
                      >
                        <ProductItem {...item} />
                      </Link>
                    ) : (
                      <Link key={item.id} href={`/explain-popular-books/${item.id}`}>
                        <ProductItem {...item} />
                      </Link>
                    )}                 
                    <div className="flex justify-center w-max md:mt-5">
                      <span
                        className={`inline-block px-3 py-0.5 mt-3  rounded-full text-xs font-medium ${
                          item.source === "popularBooks"
                            ? "bg-yellow-200 text-orange-700"
                            : "bg-blue-200 text-fuchsia-700"
                        }`}
                      >
                        Source: {item.source === "popularBooks" ? "Popular Books" : "Products"}
                      </span>
                    </div>
                  </div>
                ))}
              </div>             
            )}
          </div>
        </div>
      </Container>    
    </div>
  );
}
