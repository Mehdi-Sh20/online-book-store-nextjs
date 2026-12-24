
import { notFound } from "next/navigation";
import type { Metadata } from "next";
import Container from "../../../components/Container";
import RateInform from "../../../components/store-sections-explain/star-rate/RateInform";
import PromoFreeTrialBoxOption from "../../../components/store-sections-explain/promo-free-trial-box/PromoFreeTrialBoxOption";
import PrimeMembers from "../../../components/store-sections-explain/PrimeMembers/PrimeMembers";
import AddToCartStoreItems from "../../../components/store-sections-explain/AddToCartStoreItems";
import Image from "next/image";
import { bookBackgrounds } from "../../../utils/bookBackgrounds";              
import Members from "../../../components/store-sections-explain/PrimeMembers/Members";

export const dynamic = "force-dynamic";

interface IProductProps {
  params: Promise<{ id: string }>;                           
}

export async function generateMetadata({ params }: IProductProps): Promise<Metadata> {
  const { id } = await params; 

  try {
    const [productRes, popularRes] = await Promise.all([
      fetch(`http://localhost:3001/products/${id}`, { cache: "no-store" }),
      fetch(`http://localhost:3001/popularBooks/${id}`, { cache: "no-store" }),
    ]);

    const product = productRes.ok ? await productRes.json() : null;
    const popular = popularRes.ok ? await popularRes.json() : null;
    const data = product || popular;

    console.log("Data in StoreProductDetails:", data);

    if (!data) {
      return {
        title: "Product Not Found",
        description: "This audiobook could not be found.",
      };
    }

    return {
      title: `${data.title} by ${data.author}`,
      description: data.description,
      openGraph: { 
        title: `${data.title} by ${data.author}`, 
        description: data.description, 
        images: [data.imageUrl] 
      },
    };
  } 
  catch {
    return { 
      title: "Error", 
      description: "Unable to load product metadata." 
    };
  }

}

export default async function StoreProductDetails({ params }: IProductProps) {
  const { id } = await params;

  async function fetchSafe(url: string) {
    const res = await fetch(url, { cache: "no-store" });
    if (!res.ok) return null;
    return res.json();
  }

  const [product, popular] = await Promise.all([
    fetchSafe(`http://localhost:3001/products/${id}`),
    fetchSafe(`http://localhost:3001/popularBooks/${id}`),
  ]);

  const data = product || popular;
  const source: "products" | "popularBooks" | null = product ? "products" : popular ? "popularBooks" : null;

  if (!data) notFound();

  const backgroundClass = 
    bookBackgrounds[data.title] || bookBackgrounds.Default;

  const isBlockedDomain = data.imageUrl.includes("bookshop.org"); 

  console.log("StoreProductDetails is: ", { id, product, popular, });


  return (

    <div 
      className="w-full min-w-0 mt-40 min-h-screen bg-gradient-to-r from-gray-100 to-gray-200"
      >
      <div className={`pb-40 ${backgroundClass}`}>
        <Container>
          <div 
          className="w-full min-w-0 flex flex-col md:grid md:grid-cols-12 px-1"
          >
            <div 
              className="w-full min-w-0 col-start-1 col-span-7 space-y-4 p-3 sm:p-8 md:p-16 lg:p-24 order-2 md:order-none flex flex-col text-center"
            >
              <h1 className="text-sky-700 text-lg sm:text-2xl md:text-3xl lg:text-4xl font-bold">
                {data.title}
              </h1>
              <h2 className="sm:text-lg md:text-xl lg:text-2xl font-medium text-gray-700 line-clamp-1 px-2 sm:px-8 md:px-16 text-center"
              >
                {data.description}
              </h2>
              <div className="flex flex-col items-center gap-y-3">
                <p className="text-xs text-gray-500">By <span className="text-sm font-semibold text-textAuthor">
                  {data.author}
                  </span>
                </p>
                {data.narrated ? ( <p 
                  className="text-xs text-gray-500">NARRATED BY <span className="text-sm font-semibold text-textAuthor ">{data.narrated}
                  </span>
                </p>
                  ) : ( <p 
                    className="text-xs text-gray-500">NARRATED BY <span className="text-sm font-semibold text-textAuthor ">""</span></p>
                  )}

                <div className="text-center">
                  <p className="text-xs text-gray-500">PRICE <span className="text-base sm:text-lg font-semibold text-textAuthor">£{data.price}
                    </span>
                  </p>
                    <RateInform />
                    <p className="text-sm text-gray-500 mt-1">
                      Source: <strong>{source || "Unknown"}</strong>
                    </p>
                </div>
 
                <div className="flex justify-center">
                  <PromoFreeTrialBoxOption />
                </div>
                <div 
                  className="flex items-center justify-center w-full max-w-[340px] h-12  mx-auto bg-myorange rounded-full mt-1"
                >
                  <span>Try Premium Plus free</span>
                </div>
                <PrimeMembers />
              </div>
            </div>
          {/* ItemImage:  */}
          <div 
            className="w-full min-w-0 md:col-start-8 md:col-span-5 flex flex-col items-center lg:items-start mt-5 sm:mt-10 space-y-6 order-1 lg:order-none     bg-orange-  "
            >
            <div className="flex flex-col items-center mx-auto  md:items-center lg:items-start mt-1 sm:mt-7 lg:mt-16 space-y-4   bg-fuchsia-  ">
              <div 
                className="relative w-48 h-56 sm:w-64 sm:h-64 lg:w-72 lg:h-72 rounded-2xl overflow-hidden"
                >
                  <Image
                    src={data.imageUrl}
                    alt={data.title}
                    fill
                    unoptimized={isBlockedDomain}
                    className="object-fill rounded-2xl"
                    sizes="(min-width: 1024px) 288px, (min-width: 640px) 256px, 192px"
                    loading="eager"
                  />
              </div>
                <div className="w-full mt-4 text-center">
                  {source && (
                    <AddToCartStoreItems id={parseInt(id)} source={source} price={data.price} />
                  )}
                </div>
              </div>
            </div>
            {/* BannerSection:  */}
            <div className="hidden w-full sm:flex col-start-2 col-span-10 lg:col-start-2 lg:col-span-10 mt-0 sm:mt-10 order-3 sm:order-3 lg:order-none ">
              <Image 
                className="hidden sm:block w-full rounded-2xl h-16 sm:h-20"
                alt="Banner"
                src="https://m.media-amazon.com/images/G/02/Audible/global-promotion/Holiday2025/Row9_UKAudibleWeb_SkinnierbannerDTonlyDETAILPAGE-ROUNDEDEDGES_EN-GB_DSK_1000x70.png"
                loading="lazy"
                width={1000}
                height={70}
                sizes="(min-width: 640px) 76.65vw, 0px"
              />
            </div>
            <div 
              className="w-full min-w-0 mt-0 p-3 sm:p-8 md:p-10 flex flex-col sm:col-span-7 order-4 sm:order-4 lg:order-none     bg-teal-      "
            >
              <h2 className="text-lg sm:text-xl font-semibold">About this book:</h2>
              <p className="mt-2 sm:mt-4 indent-3 leading-7 whitespace-pre-line">{data.description}                
              </p>
            </div>
            {/* ListSection:  */}
            <div 
              className="w-full min-w-0 flex flex-col lg:col-start-9 col-span-3 mt-7 px-3 sm:px-8 md:px-10 order-5 sm:order-5"
            >
              <div className="flex flex-col items-start min-w-full">
                <h2 className="font-semibold sm:font-normal sm:text-lg">New Book Series 2025: </h2>
                <ul className="flex flex-col items-start justify-center pt-3 space-y-1 list-disc list-inside indent-3 text-gray-800">
                  <li>Real Stories</li>
                  <li>Fiction</li>
                  <li>Cultural</li>
                  <li>Biography</li>
                  <li>Creation</li>
                  <li>Horror</li>
                  <li>Comedy</li>
                  <li>Romance</li>
                  <li>Spiritual</li>
                  <li>Science</li>
                  <li>Mythological</li>
                </ul>
              </div>
            </div>
          </div>
        </Container>        
      </div>
      <div><Members /></div>  
    </div>

  );
}
