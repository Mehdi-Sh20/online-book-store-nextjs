

"use client"
import ReactPaginate from 'react-paginate';
import { useSearchParams, useRouter } from 'next/navigation';

function Pagination ({ pageCount }: {pageCount: number }) {
  
  const router = useRouter();
  const searchParams = useSearchParams();        

  const handlePageChange = (e: { selected: number }) => {
    const _page = e.selected + 1;

    const currentSearchParams = new URLSearchParams(searchParams?.toString());
    currentSearchParams.set("_page", _page.toString());
    currentSearchParams.set("_per_page", "6");

    router.push(`/store?${currentSearchParams.toString()}`);
    router.refresh(); 
  };

  const currentPage = Number(searchParams.get("_page") || "1");
  const currentPageIndex = currentPage - 1;

  const safePageIndex = pageCount > 0 ? Math.min(Math.max(currentPageIndex, 0), pageCount - 1) : 0;

  if (pageCount <= 1) return null;

  
  return (

    <ReactPaginate
      forcePage={safePageIndex}
      previousLabel="< Previous"
      nextLabel="Next >"
      breakLabel="..."
      pageCount={pageCount}
      pageRangeDisplayed={5}
      onPageChange={handlePageChange}
      renderOnZeroPageCount={null}
      containerClassName="flex flex-wrap justify-center items-center mt-4 gap-2 sm:gap-3"

      pageClassName="bg-white border border-gray-300 rounded px-1 hover:bg-gray-400"
      pageLinkClassName="block w-full h-full px-1 py-0.5 sm:px-2 sm:py-1 text-center"

      activeClassName="bg-gray-100 text-blue-600 font-bold"

      previousClassName="sm:px-2 hover:text-red-600"
      previousLinkClassName="block w-full h-full px-1 sm:px-3 py-1 text-sm font-semibold sm:text-base sm:font-normal text-center"

      nextClassName="sm:px-2 hover:text-red-600"
      nextLinkClassName="block w-full h-full px-1 sm:px-3 py-1 text-sm font-semibold sm:text-base sm:font-normal text-center"

      breakClassName="px-3"
      breakLinkClassName="block w-full h-full px-3 py-1 text-center"

    />

  );
};

export default Pagination;
