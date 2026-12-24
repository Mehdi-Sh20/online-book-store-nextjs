
interface IPopularItemsProps {
    id: string,
    title: string,
    author: string,
    narrated?: string,
    imageUrl: string,
    description: string,
    price: number
}

export default function PopularItems({ title, author, narrated, imageUrl, description, price }: IPopularItemsProps) {

  return (
    <div className='flex flex-col flex-1 w-full h-full'>
      <div className='relative w-full h-52 sm:h-60 lg:h-60 overflow-hidden rounded-t-lg'>
        <img src={imageUrl} alt={title}
          className='absolute inset-0 w-full h-full object-cover transition-transform duration-300 ease-in-out md:hover:scale-105' 
          loading="lazy" 
          width={400}
          height={300}
        />
      </div>
      <div className='flex flex-col justify-between px-3 pt-1 bg-white rounded-b-lg shadow-md flex-1'>
        <div>
          <h3 className='text-sm font-semibold text-gray-800 line-clamp-1' aria-label={title}>
            {title}
          </h3>
          <p className='text-sm text-green-700 truncate' aria-label={author}>
            {author}
          </p>
          <p className='text-sm text-green-700 truncate' aria-label={narrated ?? "author"}
>
            <span className="text-xs text-gray-400">Narrated by </span>{narrated ?? "author"}
          </p>
          <p className='hidden sm:block text-sm text-gray-500 truncate'>
            <span className="text-xs text-green-700">
              {description}
            </span>
          </p>
        </div>
        <div className='flex justify-between'>
          <p className='text-xs text-gray-500'>Price:</p>
          <span className='text-gray-800 font-semibold text-sm'>£{price}</span>
        </div>
      </div>
    </div>

  );
}
