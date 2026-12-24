
import Image from "next/image";

interface IProductDataProps {
  comment: string;
  imageChristianSpecialist: string;
  descript: string;
  title: string;
  author: string;
}

export default async function DescriptionsOfPopularBooks({id,}: {
  id: string;
}) {
  
  const res = await fetch(
    `${process.env.NEXT_PUBLIC_API_URL || "http://localhost:3001"}/popularBooks/${id}`,
    { cache: "no-store" }
  );

  if (!res.ok) return <p>Failed to load explanation.</p>;

  const product: IProductDataProps = await res.json();

  const paragraphs = product.descript
    .split("\n")
    .filter(Boolean)
    .map((line, i) => (
      <p key={i} 
        className="pl-5 indent-2 mb-4 md:text-base lg:text-lg leading-5 sm:leading-6 lg:leading-6">
        {line.trim()}
      </p>
    ));


  return (

    <div>
      <div className="flex flex-col w-full mt-5 shadow-sm bg-white">
        <div className="flex text-gray-600 leading-snug text-lg italic font-serif m-5 text-center sm:text-left">
          <span className="text-green-600 text-xl sm:text-3xl font-semibold mr-1">“</span>
          <span className="text-base lg:text-lg">
            {product.comment}
            <span className="text-green-600 text-xl sm:text-3xl font-semibold ml-1">„</span>
          </span>
        </div>
        <div className="flex mt-2 pl-7 pb-5 items-center">
          <Image 
            // src={product.imageChristianSpecialist}
            src={product.imageChristianSpecialist}
            alt={product.title}
            loading="lazy"
            width={40}
            height={40}
            className="rounded-full border-2 border-green-400 object-cover"
            sizes="40px"
          />
          <div className="ml-3">
            <span className="text-sm font-semibold block">{product.author}</span>
            <span className="text-sm text-gray-600">
              Eden Christian Books Specialist
            </span>
          </div>
        </div>
      </div>
      <div className="mt-5 sm:mt-12 sm:mb-40">
        <p className="mb-3 sm:text-lg lg:text-xl xl:text-2xl font-semibold font-specialGothic text-gray-800">
          Description
        </p>
        <div className="text-sm sm:text-base text-justify">
          {paragraphs}
        </div>
      </div>
    </div>

  );
}
