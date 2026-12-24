

import Container from "../../../components/Container";
import DescriptionsOfPopularBooks from "../../../components/explain-popular-book/DescriptionsOfPopularBooks";
import ImageHoverSwap from "../../../components/image-swap/ImageHoverSwap";
import ProductModalLightboxImage from "../../../components/modal-popup-image-explainbook/ProductModalLightboxImage";
import SvgStarIcon from "../../../components/svg-icon-star/SvgStarIcon";
import Table from "../../../components/table/Table";
import Link from "next/link";
import AddToCartPopularBooks from "../../../components/add-to-cart-popular-books/AddToCartPopularBooks";
import { IProductItemProps } from "../../../components/ProductItem";
import { notFound } from "next/navigation";
import { Metadata } from "next";


export async function generateMetadata({ params }: { params: { id: string }; }) : Promise<Metadata> {

  const { id } = await params;
  const response = await fetch(
    `${process.env.NEXT_PUBLIC_API_URL}/popularBooks/${id}`
  );

  if (!response.ok) {
    return {
      title: "Book Not Found",
      description: "This popular book could not be found!",
    };
  }

  const book = await response.json();

  return {

    title: `${book.title} by ${book.author}`,
    description: book.description,
    openGraph: {
      title: `${book.title} by ${book.author}`,
      description: book.description,
      images: [book.imageUrl],
    },
    twitter: {
      card: "summary_large_image",
      title: `${book.title} by ${book.author}`,
      description: book.description,
      images: [book.imageUrl],
    },
    
  };
}


export const dynamic = "force-dynamic";    

export default async function ExplainsPopularBooksDetails({ params }: { params: Promise<{ id: string }>; }) {               
  const { id } = await params;

  const response = await fetch(`http://localhost:3001/popularBooks/${id}`, {
    next: { revalidate: 60 },                             
  });

  if (!response.ok) {
    notFound();                        
  }

  const data = (await response.json()) as IProductItemProps;


  return (
    
    <div className="w-full min-w-0 p-1 pb-24">
      <nav 
        className="text-sm text-gray-600 mb-4 mx-2 sm:mx-9 p-1 min-w-0 break-words"
        >
        <em className="block">Back to home</em>
        <Link href="/home" className="text-blue-800 hover:underline">
          Home
        </Link>
        <span className="mx-1">/</span>
        <Link href="#" className="text-blue-800 hover:underline">
          Popular Books
        </Link>
        <span className="mx-1">/</span>
        <span className="text-base">Product title: {data.title}</span>
      </nav>
      <Container>
        <div 
          className="w-full min-w-0 px-2 sm:px-0 flex flex-col sm:flex-row"
        >
          <div className="flex flex-col gap-2 sm:gap-5">
            <ProductModalLightboxImage
              imageUrl={data.imageUrl ?? "/image/img-book.jpg"}
              title={data.title}
            />
            <div className="flex flex-col sm:mt-2 md:mt-3 xl:mt-5 sm:gap-2 text-sm sm:text-base gap-4">
              <div className="flex gap-1">
                <span>
                  <svg
                    xmlns="http://www.w3.org/2000/svg"
                    className="w-6 h-6 text-green-600 mr-1 sm:mr-2"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  >
                    <circle cx="12" cy="12" r="10" />
                    <path d="M9 12l2 2 4-4" />
                  </svg>
                </span>
                <p>Looking for an encouraging gift for men?</p>
              </div>
              <div className="flex items-center gap-1 sm:mt-3 xl:mt-5">
                <span>
                  <svg
                    xmlns="http://www.w3.org/2000/svg"
                    className="w-6 h-6 text-green-600 mr-1 sm:mr-2"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  >
                    <circle cx="12" cy="12" r="10" />
                    <path d="M9 12l2 2 4-4" />
                  </svg>
                </span>
                <p>These promised a tailored to speak to issues Christian men face</p>
              </div>
              <div className="flex items-center gap-1 sm:mt-3 xl:mt-5">
                <span>
                  <svg
                    xmlns="http://www.w3.org/2000/svg"
                    className="w-6 h-6 text-green-600 mr-1 sm:mr-2"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  >
                    <circle cx="12" cy="12" r="10" />
                    <path d="M9 12l2 2 4-4" />
                  </svg>
                </span>
                <p>A great way to help encourage the faith of men in a thoughtful way</p>
              </div>
            </div>
            <div className="w-full mt-2 lg:mt-10">
              <h1 className="text-2xl text-center sm:text-left md:text-2xl lg:text-3xl font-tinos text-blue-950 font-semibold">
                We recommend these great new books
              </h1>
            </div>
            <ImageHoverSwap />
            <div className="relative mb-5 sm:mb-32 w-full -mt-10 cursor-pointer z-20 px-5 sm:px-0">
              <Link href="/home">
                <div className="w-full text-center">
                  <button className="flex justify-center items-center w-3/4 mx-auto sm:w-full bg-sky-600 rounded-xl border-2 border-white hover:bg-sky-700 hover:border-transparent transition-all duration-200 ease-in-out text-white font-semibold h-9 sm:h-12 xl:h-14"
                  >
                    Information
                  </button>
                </div>
              </Link>
            </div>
          </div>
          <div 
            className="flex flex-1 sm:p-5 md:p-5 lg:p-2 sm:px-0 md:px-14 lg:px-10 w-full  "
            >
            <div 
              className="flex flex-col min-w-0 w-full ml-0 sm:ml-5 md:ml-5 lg:ml-16 xl:ml-24 mt-5"
              >
              <p className="text-base sm:text-base md:text-xl lg:text-2xl xl:text-3xl font-semibold block">
                {data.title}
              </p>
              <p className="text-base sm:text-lg leading-relaxed mt-2">{data.description}</p>
              <div className="flex mt-5">
                <div className="flex justify-center items-center 
                   w-36 
                h-9 sm:h-10 sm:w-36 md:w-40 xl:w-44 bg-white rounded-full shadow-sm">
                  {[...Array(5)].map((_, i) => (
                    <SvgStarIcon key={i} 
                      className="w-5 h-5 text-yellow-500" 
                    />
                  ))}
                  <span className="underline decoration-[1px] decoration-gray-500 underline-offset-2 font-semibold text-gray-800 ml-1 xl:text-lg lg:ml-2">
                    5.0
                  </span>
                </div>
                <div className="flex items-center">
                  <p className="ml-5 lg:text-lg text-gray-600">
                    by{" "}
                    <span className="lg:text-lg ml-1 text-black">
                      {data.author}
                    </span>
                  </p>
                </div>
              </div>
              <div>
                <ul className="flex flex-col lg:flex-row sm:flex-col mt-1 space-x-5 md:flex-wrap sm:text-sm md:text-base">
                  <li>
                    <span className="inline-flex items-center gap-1 mt-5 bg-yellow-400 text-yellow-950 px-3 py-1.5 sm:py-1.5 md:py-2 font-semibold rounded-full md:w-32">
                      <svg
                        xmlns="http://www.w3.org/2000/svg"
                        className="sm:w-5 sm-w-5 md:w-7 md:h-7 fill-yellow-900"
                        viewBox="0 0 24 24"
                      >
                        <path d="M12 2l2.09 4.26 4.71.68-3.4 3.32.8 4.67L12 13.77 7.8 15.93l.8-4.67-3.4-3.32 4.71-.68L12 2zm0 15.4l3.76 2.27-.99-4.3 3.32-3.14-4.38-.63L12 7.6l-1.71 3.6-4.38.63 3.32 3.14-.99 4.3L12 17.4z" />
                      </svg>
                      Bestseller
                    </span>
                  </li>
                  <li className="flex items-center mt-5">
                    <div className="flex items-center px-2 py-1.5 rounded-full text-gray-500 bg-white shadow-sm">
                      <img
                        className="w-4 h-4 sm:w-5 sm:h-5 xl:w-5 xl:h-6"
                        src="https://img.icons8.com/ios-filled/50/book.png"
                        alt="Book icon"
                        loading="lazy"
                        width={30}
                        height={30}
                      />
                      <p className="font-light text-sm ml-2">
                        Some text that can wrap and grow
                      </p>
                    </div>
                  </li>
                  <li className="flex items-center mt-3 xl:mt-5">
                    <div className="flex items-center px-2 py-1 sm:py-1.5 rounded-full text-gray-600 bg-white shadow-sm">
                      <svg
                        xmlns="http://www.w3.org/2000/svg"
                        className="w-4 h-4 sm:w-5 sm-h-5 xl:w-6 xl:h-6 shrink-0 text-gray-600"
                        viewBox="0 0 64 64"
                        fill="currentColor"
                      >
                        <path d="M22 2h32a4 4 0 0 1 4 4v52a4 4 0 0 1-4 4H22a2 2 0 0 1 0-4h32V6H22a2 2 0 0 1 0-4Z" />
                        <path d="M10 10h36a4 4 0 0 1 4 4v46a4 4 0 0 1-4 4H10a4 4 0 0 1-4-4V14a4 4 0 0 1 4-4Zm0 4v46h36V14H10Z" />
                        <path d="M16 18h24a2 2 0 0 1 0 4H16a2 2 0 0 1 0-4Zm0 10h24a2 2 0 0 1 0 4H16a2 2 0 0 1 0-4Zm0 10h24a2 2 0 0 1 0 4H16a2 2 0 0 1 0-4Z" />
                      </svg>
                      <p className="font-light text-sm ml-2">
                        Publisher: Frontline
                      </p>
                    </div>
                  </li>
                  <li className="flex items-center mt-3 xl:mt-5">
                    <div className="flex items-center px-2 py-1 rounded-full text-gray-600 bg-white shadow-sm">
                      <svg
                        xmlns="http://www.w3.org/2000/svg"
                        className="w-4 h-4 sm-w-6 sm:h-6 xl:w-7 xl:h-7 shrink-0 text-gray-600"
                        viewBox="0 0 24 24"
                        fill="none"
                        stroke="currentColor"
                        strokeWidth="2"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                      >
                        {/* Body Of Ruler: */}
                        <rect x="2" y="8" width="20" height="8" rx="1" ry="1" />
                        {/* Tick Marks: */}
                        <line x1="4" y1="8" x2="4" y2="16" />
                        <line x1="8" y1="8" x2="8" y2="16" />
                        <line x1="12" y1="8" x2="12" y2="16" />
                        <line x1="16" y1="8" x2="16" y2="16" />
                        <line x1="20" y1="8" x2="20" y2="16" />
                      </svg>
                      <p className="font-light text-sm ml-2">
                        15.6 × 23.3 × 2.1 cm
                      </p>
                    </div>
                  </li>
                </ul>
              </div>
              <div 
                className="mt-7 sm:mt-10 w-full min-w-0"
              >
                {/* <QtyPopulrBookSelector: /> */}
                <AddToCartPopularBooks
                  productId={Number(data.id)}
                  price={data.price}
                />
              </div>
              <div><Table /></div>
              <div className="sm:mt-10">
                <DescriptionsOfPopularBooks id={id}/>
              </div>
            </div>
          </div>
        </div>
      </Container>
    </div>

  );
}
