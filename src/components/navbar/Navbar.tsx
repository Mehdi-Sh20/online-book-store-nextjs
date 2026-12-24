
"use client";
import Link from "next/link";
import { usePathname } from "next/navigation";
import Container from "../Container";
import { useShopCartContext } from "../../Context/ContextProvider";
import SearchItem from "../search/SearchItem";
import Image from "next/image";

export default function Navbar() {
  const pathname = usePathname();
  const { CountTotalQty } = useShopCartContext();
  const links = [
    { link: "/home", title: "Home" },
    { link: "/store", title: "Store" },
    { link: "/login", title: "Dashboard" },
    { link: "/orderList", title: "Order List" },
  ];

  return (
    <div className="w-full">
      <Container>
        <div className="flex flex-col items-center w-full gap-2  lg:flex-row text-center sm:text-left">
          <div 
            className="flex items-center w-full min-w-0 gap-1 sm:gap-5 order-2 md:order-none px-1 py-2"
          >
            <div className="hidden sm:inline relative w-0 max-w-0 sm:w-36 sm:min-w-36 md:w-40 lg:w-44 h-16 sm:h-16 md:h-20">
              <Image
                src="/image/shop-logo.jpg"
                alt="Website trademark"
                fill
                loading="eager"
                sizes="(min-width: 1024px) 176px, (min-width: 768px) 160px, (min-width: 640px) 144px"
                className="object-contain"
              />
            </div>
            <div 
              className="flex-1 min-w-0"
              >
              <SearchItem />
            </div>
          </div>
          <div 
            className="flex justify-between items-center w-full h-[54px] sm:px-2 pt-3 md:pt-0 lg:w-auto lg:gap-14 xl:gap-20 order-1 md:order-none"
          >
            <div 
              className="flex items-center w-full min-w-0 px-3 sm:px-4 text-sm sm:text-base"
              >
              <svg
                xmlns="http://www.w3.org/2000/svg"
                width="40"
                height="40"
                viewBox="0 0 42 42"
                fill="none"
                className="shrink-0"
              >
                <path
                  d="M26.1376 24.8459L25.4803 25.5041C25.4803 25.5041 23.916 27.0674 19.6477 22.7987C15.3794 18.5299 16.9437 16.9665 16.9437 16.9665L17.3568 16.551C18.3781 15.531 18.4748 13.8921 17.5836 12.6948L15.7636 10.2495C14.6601 8.7675 12.5295 8.57135 11.2657 9.83542L8.9979 12.102C8.37246 12.7297 7.95357 13.5404 8.00413 14.4413C8.13412 16.7471 9.17123 21.706 14.9547 27.4917C21.0893 33.6261 26.8453 33.8702 29.1983 33.6493C29.9436 33.5796 30.5908 33.1989 31.1122 32.6758L33.1633 30.6243C34.5499 29.2396 34.16 26.864 32.3862 25.8949L29.6273 24.3853C28.4631 23.7489 27.0476 23.9363 26.1376 24.8459Z"
                  fill="#205E1C"
                ></path>
              </svg>
              <div 
                className="flex flex-col flex-1 min-w-0 text-left ml-1 whitespace-nowrap my-1 pr-0 sm:pr-10"
              >
                <p className="font-semibold text-green-900">
                  0123 000 00 00
                </p>
                <p className="text-sm sm:text-base font-semibold text-green-900">
                  Weekdays 8.30 - 17.30
                </p>
              </div>
              <div 
                className="flex items-center justify-center w-[40px] shrink-0 ml-3"
              >
                <Link href="/cart"
                  className="flex flex-col items-center relative group"
                >
                  <svg
                    xmlns="http://www.w3.org/2000/svg"
                    className="w-6 h-6 text-green-800 group-hover:text-green-900 transition shrink-0"
                    fill="none"
                    viewBox="0 0 22 22"
                    stroke="currentColor"
                    strokeWidth={2}
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      d="M3 3h2l.4 2M7 13h10l4-8H5.4M7 13L5.4 7M7 13l-1.35 2.7a1 1 0 00.9 1.3h12.2M16 17a1 1 0 110 2 1 1 0 010-2zm-8 0a1 1 0 100 2 1 1 0 000-2z"
                    />
                  </svg>
                  <span className={`${pathname === "/cart"
                      ? "text-red-800 font-semibold border-b-2 border-red-700 text-sm"
                      : "text-black hover:text-green-900 font-semibold text-sm"
                  }`}>
                    Basket
                  </span>
                  {CountTotalQty > 0 && (
                    <span className="absolute -top-1 -right-2 rounded-full w-5 h-5 flex justify-center items-center text-xs bg-red-700 text-white">
                      {CountTotalQty}
                    </span>
                  )}
                </Link>
              </div>
            </div>
          </div>
        </div>
        <div className="flex items-center justify-start mb-1 mt-2 px-2 min-w-0">
          <div className="space-x-3 whitespace-nowrap sm:space-x-10">
            {links.map((item) => {
            const isActive = pathname === item.link || pathname.startsWith(item.link + "/") ||
            (item.link === "/home" &&
              pathname.startsWith("/explain-popular-books"));

          return (
            
            <Link key={item.link} href={item.link}
              className={`relative pb-1 transition-colors duration-300 text-sm font-semibold sm:font-normal sm:text-base mx-auto sm:mx-0 ${
                isActive
                  ? "text-red-700 font-semibold"
                  : "text-gray-800 hover:text-green-900"
              }`}
            >
              {item.title}
              <span className={`absolute left-0 bottom-0 h-[2px] w-full transition-all duration-300 ${
                  isActive ? "bg-red-700" : "bg-transparent hover:bg-green-800"
                }`}>
              </span>
            </Link>
            );
          })}
          </div>
        </div>
      </Container>
    </div>
    
  );
}
