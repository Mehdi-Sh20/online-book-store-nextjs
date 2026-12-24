
import StoreProducts from "./StoreProducts";

export interface ISaveSearchProps {
  searchParams: {
    _page?: string;
    _per_page?: string;
    title?: string;
  };
}

export interface IProductItemProps {
  id: number;
  imageUrl: string;
  title: string;
  author: string;
  narrated: string;
  description: string;
  price: number;
}

export type ProductWithSource = IProductItemProps & {
  source: "products" | "popularBooks";
};

export default async function StoreProductsData({ searchParams }: ISaveSearchProps) {
  
  const [productsRes, popularRes] = await Promise.all([
    fetch("http://localhost:3001/products", { cache: "no-store" }),
    fetch("http://localhost:3001/popularBooks", { cache: "no-store" }),

  ]);

  const [productsData, popularData] = await Promise.all([
    productsRes.json(),
    popularRes.json(),
  ]);

  const allItems: ProductWithSource[] = [
    ...(productsData ?? []).map((product: IProductItemProps) => ({
      ...product,
      source: "products" as const,
    })),
    ...(popularData ?? []).map((product: IProductItemProps) => ({
      ...product,
      source: "popularBooks" as const,
    })),
  ];

  return (
    <>
      <StoreProducts initialItems={allItems} searchParams={searchParams} />
    </>

  );
}
