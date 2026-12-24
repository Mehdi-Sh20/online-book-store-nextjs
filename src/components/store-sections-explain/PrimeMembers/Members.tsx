
"use client"
import { useRouter } from "next/navigation";

export default function Members() {

  const router = useRouter();
  const handleClick = () => {
    router.push("/store");
};

  return (

    <div className='flex flex-col sm:flex-row justify-center items-center space-y-3 py-24 px-2 w-full leading-9'>                 
      <div 
        className='flex flex-col justify-center items-center sm:flex-row sm:items-center w-full max-w-[310px] sm:max-w-[600px] md:max-w-[800px] lg:max-w-[1000px] xl:max-w-[1300px] h-44 sm:h-24 px-3 lg:px-10 xl:px-12 bg-[linear-gradient(150deg,_#fae2cf_30%,_#f7d0d9_60%,_#f7d8be_100%)] rounded-3xl md:mx-40'
        >
        <div className='flex flex-col items-center justify-center sm:items-start sm:w-[500px] lg:w-[600px] space-y-1'>
          <p className='text-base sm:text-base md:text-lg font-semibold font-GreatVibes'>Join Audible today</p>
          <p className='text-sm'>Find a membership that’s right for you.</p>
        </div>
        <div className='flex flex-col sm:flex-row items-center sm:justify-between w-full'>
          <div className='flex items-center md:text-xl lg:text-xl xl:text-2xl font-semibold font-GreatVibes'>
            <p>What listeners say...</p>
          </div>
          <div onClick={handleClick} 
            className='flex items-center justify-center md:text-base font-semibold w-32 h-9 sm:h-10 bg-myorange rounded-full cursor-pointer'>
            <span>See all plans</span>
          </div>
        </div>
      </div>
    </div>

  )
}
