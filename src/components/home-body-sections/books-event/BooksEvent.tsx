
interface BookEventProps {
  title: string;
  imageUrl: string;
}

export default function BooksEvent({ title, imageUrl }: BookEventProps) {

  return (

    <div className='max-w-80 h-36 lg:max-w-80 lg:h-48 bg-gray-100 sm:mb-5 relative rounded-md overflow-hidden shadow-md mx-auto sm:mx-5 whitespace-nowrap'>
        <p className='p-3 absolute font-semibold text-lg'>{title}<span className='text-3xl font-thin align-bottom ml-2'>&#8250;</span></p>
        <img src={imageUrl} alt={title} 
          loading="lazy" 
          className='w-full h-full object-cover'
          width={400}
          height={250}
        />
    </div>

  )
}
