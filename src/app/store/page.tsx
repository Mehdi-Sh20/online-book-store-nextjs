
import StoreProductsData from "../../components/store-sections-details/StoreProductsData";
import type { ISaveSearchProps } from "../../components/store-sections-details/StoreProductsData";

export default async function Store({ searchParams }: ISaveSearchProps) {
  const params = await searchParams;

  return (
    <>
      <StoreProductsData searchParams={params} />
    </>
  );
}
