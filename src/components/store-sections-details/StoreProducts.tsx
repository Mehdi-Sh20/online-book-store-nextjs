
"use client";
import { useSearchParams } from "next/navigation";
import Container from "../Container";
import ProductItem from "../ProductItem";
import Pagination from "../pagination/Pagination";
import SearchPageDesign from "../search/search-item-design/SearchPageDesign";
import Link from "next/link";
import { useMemo } from "react";
import type { ProductWithSource, ISaveSearchProps } from "./StoreProductsData";
import TrustpilotOurCustomer from "../home-body-sections/TrustpilotOurCustomer";

interface StoreProductsClientProps {
  initialItems: ProductWithSource[];
  searchParams: ISaveSearchProps["searchParams"];
}


export default function StoreProducts({ initialItems }: StoreProductsClientProps) {
  
  const searchParams = useSearchParams();
  const page = Number(searchParams.get("_page") ?? "1");
  const perPage = Number(searchParams.get("_per_page") ?? "6");
  const searchTitle = searchParams.get("title")?.trim().toLowerCase() ?? "";

  const filtered = useMemo(() => {
    const query = searchTitle.toLowerCase();
      if (query) {
        return initialItems.filter((item) =>
          item.title.toLowerCase().includes(query)
        );
      }
    return initialItems.filter((item) => item.source === "products");
  }, [initialItems, searchTitle]);

  const start = (page - 1) * perPage;
  const currentPageItems = filtered.slice(start, start + perPage);
  const pageCount = Math.ceil(filtered.length / perPage);

  
  return (
    
    <div>
      <TrustpilotOurCustomer />
      <div className="bg-gray-50 min-h-svh">
        <Container>
          {searchTitle ? (
            <SearchPageDesign title={searchTitle} products={filtered.slice(start, start + perPage)} />
          ) : (
            <div className="grid grid-cols-2 gap-x-2 gap-y-2 sm:gap-y-0 px-2
                sm:grid-cols-3 sm:gap-8
                md:grid-cols-4
                lg:grid-cols-5
                xl:grid-cols-6">
              {currentPageItems.length === 0 ? (
                <p className="col-span-full text-red-500 text-center text-xl font-semibold">
                  &lt; No products found, try again &gt;
                </p>
              ) : (
                currentPageItems.map((item) => (
                  <div key={`${item.source}-${item.id}`} 
                      className="min-w-0 w-full mt-4 md:mt-6 lg:mt-12 justify-center">
                    <Link href={`/store/${item.id}`}>
                      <ProductItem {...item} />
                    </Link>
                  </div>
                ))
              )}
            </div>
          )}
            {searchTitle ? (
              <div className="flex flex-col items-center gap-4 pb-32">
                <Pagination pageCount={pageCount} />
                  {pageCount > 1 && (
                    <p className="text-sm text-gray-500 font-medium">
                    Page{" "}
                      <span className="text-blue-600 font-semibold">{page}</span> of{" "}     
                      <span className="text-blue-600 font-semibold">{pageCount}</span>
                    </p>
                  )}
              </div>
              ) : (
            <div className="flex flex-col items-center gap-4 mt-32 pb-12">
              <Pagination pageCount={pageCount} />
              {pageCount > 1 && (
                <p className="text-sm text-gray-500 font-medium">
                Page{" "}
                  <span className="text-blue-600 font-semibold">{page}</span> of{" "}     
                  <span className="text-blue-600 font-semibold">{pageCount}</span>
                </p>
              )}
            </div>
            )
          }
        </Container>
      </div>
    </div>

  );
}
