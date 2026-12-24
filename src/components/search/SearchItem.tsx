
"use client"
import { useRouter, useSearchParams } from 'next/navigation';
import { useEffect, useState } from 'react'

export default function SearchItem() {
  
  const [searchItem, setSearchItem] = useState("");
  const router = useRouter()
  const searchParams = useSearchParams();

  useEffect(() => {
    const title = searchParams.get("");
    if(!title) {
      setSearchItem("");
    }
  }, [searchParams]);

  const handleSearch = () => {
    console.log("SearchParams is: ", searchParams.toString())  
      
    const currentSearchParams = new URLSearchParams(searchParams.toString());

    currentSearchParams.set('title', searchItem.trim().toLowerCase());
    console.log("Search result: ", currentSearchParams.toString());

    currentSearchParams.set("_page", "1"); 

    router.push(`/store?${currentSearchParams.toString()}`);
    router.refresh();

  }


  return (

    <div className="relative flex-1 min-w-0 w-full max-w-full">
      <input type="text"
        className="w-full rounded-lg py-3 sm:text-lg pl-3 sm:pl-3 bg-white text-gray-900 placeholder:text-gray-400 shadow-sm border border-gray-400 transition-all duration-200 ease-in-out focus:border-green-500 focus:ring-2 focus:ring-green-700/60 focus:outline-none"      
        id="lab"
        value={searchItem}
        placeholder="Search by book title..."
        onChange={(e) => setSearchItem(e.target.value)}
        onKeyDown={(e) => e.key === "Enter" && handleSearch()}
      />
      <div className="absolute top-1/2 right-1 sm:right-3 transform -translate-y-1/2 text-green-800 cursor-pointer mx-auto" onClick={handleSearch}>
        <svg
          xmlns="http://www.w3.org/2000/svg"
          fill="none"
          stroke="currentColor"
          strokeWidth={2}
          viewBox="0 0 24 24"
          className="w-6 h-6 sm:w-7 sm:h-7"
        >
          <circle cx={11} cy={11} r={7} />
          <line x1={21} y1={21} x2={16.65} y2={16.65} />
        </svg>
      </div>
    </div>

  )
}
