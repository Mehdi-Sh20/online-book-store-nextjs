 
"use client";
import { useEffect, useState } from "react";
import axios from "axios";
import Container from "../../components/Container";

interface IBook {
  id: number | string;
  title: string;
  author: string;
  narrated: string;
  imageUrl: string;
  description: string;
  price: string | number;
}

export default function OrderListClient() {

  const [books, setBooks] = useState<IBook[]>([]);
  const getBooks = async () => {
    try {
      const response = await axios.get(`${process.env.NEXT_PUBLIC_API_URL}/orderList`);
      setBooks(response.data);
    } 
    catch (error) {
      console.error("Error fetching books:", error);
    }
  };

  useEffect(() => {
    getBooks();
    
  }, []);


  return (

    <div className="bg-neutral-50 pb-52">
      <Container>
        <h1 className="text-lg p-1 sm:p-0 sm:pt-5 font-SpecialGothic font-normal sm:mb-2 flex items-center sm:text-3xl">
          Book List Dashboard
        </h1>
        <h2 className="bg-gradient-to-r from-[#0808bb] via-[#059d9a] to-[#c70a69] bg-[length:25%_100%] animate-gradient bg-clip-text text-transparent mb-3 sm:mb-10 flex items-center gap-1 px-1 sm:px-0">        
          <svg
            xmlns="http://www.w3.org/2000/svg"
            viewBox="0 0 512 512"
            width="40"
            height="44"
          >
            <rect x="50" y="100" width="90" height="240" fill="#1E90FF" rx="10" />
            <rect x="50" y="100" width="90" height="240" fill="none" stroke="#000" strokeWidth="5" rx="10" />
            
            <rect x="140" y="120" width="90" height="240" fill="#FF4500" rx="10" />
            <rect x="140" y="120" width="90" height="240" fill="none" stroke="#000" strokeWidth="5" rx="10" />

            <rect x="240" y="140" width="90" height="240" fill="#32CD32" rx="10" />
            <rect x="240" y="140" width="90" height="240" fill="none" stroke="#000" strokeWidth="5" rx="10" />

          </svg>
          <span className="text-lg font-SpecialGothic sm:text-3xl font-normal">
            View list of books added by users
          </span>
        </h2>
        <div className="grid grid-cols-2 mx-3 sm:mx-0 gap-2 sm:gap-8 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 xl:grid-cols-6 2xl:grid-cols-7">

          {books.map((book) => (
            <div key={book.id}                             
              className="w-full p-1 rounded-xl bg-white border shadow-md transition duration-300 ease-in-out md:hover:scale-105 md:hover:-translate-y-1 hover:shadow-lg hover:bg-gray-50 hover:border-transparent sm:mx-3 will-change-transform"
            >

            <img src={book.imageUrl || "/image/img-book.jpg"} 
              alt={book.title} 
              className="w-full  sm:pt-1 h-[180px] sm:h-[210px] md:h-[210px] xl:h-[220px] object-contain sm:object-cover rounded-t-xl overflow-hidden sm:bg-gray-100 sm:bg-none" 
              loading="lazy"
              width={300}
              height={300}
            />

            <div className="flex flex-col mx-2 mt-1">
              <h3 className="text-xs font-semibold sm:text-sm line-clamp-1">  
                {book.title}
              </h3>
              <p className="text-left text-xs text-gray-500 flex items-center">
                Author 
                <span className="text-left ml-1 sm:ml-2 text-xs sm:text-sm text-gray-800 truncate">
                  {book.author}
                </span>
              </p>
              <p className="hidden md:flex text-left text-xs text-gray-500 items-center">
                Narrated 
                <span className="hidden sm:block text-left ml-1 sm:ml-2 text-xs sm:text-sm text-gray-800 truncate">
                  {book.narrated ? book.narrated : "Author"}
                </span>
              </p>
              <p className="text-xs truncate text-gray-700 mt-1">
                {book.description}
              </p>
              <p className="text-xs text-gray-800 mt-1">
                Price 
                <span className="text-sm font-semibold text-blue-900 ml-4 sm:ml-8">
                  ${book.price}
                </span>
              </p>
            </div>
          </div>
          ))}         
        </div>
      </Container>
    </div>
  );
}
