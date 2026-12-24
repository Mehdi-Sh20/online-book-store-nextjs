
import Link from 'next/link'
import { FaInstagram, FaFacebookF, FaTwitter } from 'react-icons/fa'


export default function FooterPage() {

  return (

    <footer className='bg-footBack w-full'>
      <div className='flex flex-col items-center px-5 md:p-7 sm:flex-col sm:items-center sm:justify-center xl:items-start xl:flex-row '>
        <div className='w-20 h-20 sm:w-24 sm:h-24 mb-5 sm:mr-10'>
          <img src="/image/logo-design.jpg" alt="Footer logo" 
            className="w-full h-full object-contain"
            loading='lazy'
            width={120}
            height={100}
          />
        </div>
        <div className='flex-1'>
          <nav>
            <ul className="grid grid-cols-1 text-sm sm:text-base sm:grid-cols-2 lg:grid-cols-3 2xl:grid-cols-4 gap-y-2 gap-x-6 md:gap-x-20 sm:gap-y-5 text-gray-800 sm:font-semibold">
              <li><Link href="#about-us">About Us</Link></li>
              <li><Link href="#delivery-info">Delivery Info</Link></li>
              <li><Link href="#christian360">Library360.com</Link></li>
              <li><Link href="#our-white-label-ebook-app">Our white label ebook app</Link></li>
              <li><Link href="#app-development-for-charities">App Development for Charities</Link></li>
              <li><Link href="#privacy-policy">Privacy Policy</Link></li>
              <li><Link href="#return-info">Return Info</Link></li>
              <li><Link href="#christian-ebooks">Christian eBooks</Link></li>
              <li><Link href="#christian-events">Religious events</Link></li>
              <li><Link href="#payment-methods">Payment Methods</Link></li>
              <li><Link href="#help-support">Help & Support</Link></li>
              <li><Link href="#christian-audiobooks">Christian Audiobooks</Link></li>
              <li><Link href="#christian-jobs-volunteering">Christian Jobs and Volunteering</Link></li>
              <li><Link href="#eden-blog">Online Book shop Blog</Link></li>
              <li><Link href="#contact-us">Contact Us</Link></li>
              <li><Link href="#christian-audiobook-app">Christian Audiobook App</Link></li>
              <li><Link href="#app-development-for-publishers">App Development for Publishers</Link></li>
              <li><Link href="#suggestions-criticisms">Suggestions and criticisms</Link></li>
            </ul>
          </nav>
          <hr className='w-full mx-auto mt-4 sm:mt-10 border border-gray-300'/>
          <div className="flex items-center justify-around flex-col md:flex-row mt-4 sm:mt-10 gap-3 sm:gap-6">
            <img src="/image/Book-Shop.jpg" 
              alt="Living Wage Banner"
              className='w-20 h-20 sm:w-28 object-contain'
              loading='lazy'
              width={150}
              height={100}
            />
            <div className='text-gray-500 sm:space-y-2 text-center lg:text-left'>
              <p className='sm:text-xl'>20 years</p>
              <p className='text-xs sm:text-sm'>Serving Europ School</p>
            </div>
            <div className='text-gray-500 space-y-2 text-center lg:text-left'>
              <p className='sm:text-xl'>175,000</p>
              <p className='text-xs sm:text-sm'>Religious Products Available</p>
            </div>
          </div>
          <div className='border-t border-gray-300 py-4 mt-10 text-center text-gray-500 text-sm'>
            <p>© 2025 <span className='text-xs sm:text-sm text-gray-700'>Mehdi Sh</span>. All rights reserved.
            </p>
            <a href='mailto:mehdi.sh20@yahoo.com' 
              className='text-xs sm:text-sm text-gray-700 transition-colors duration-200 hover:underline hover:text-rose-800'>
              mehdi.sh20@yahoo.com
            </a>
          </div>
        </div>
        <div className='flex flex-col sm:flex-col items-center lg:items-start mt-5 mb-14'>
          <div className='flex items-center gap-5 mb-4'>
            <a href="https://facebook.com" 
              target="_blank" 
              rel="noopener noreferrer" 
              className='flex items-center justify-center w-10 h-10 rounded-full border-2 hover:bg-gray-300'>
              <FaFacebookF className="text-blue-600 w-6 h-6 hover:scale-110 transition-transform" 
            />
            </a>
            <a href="https://twitter.com" 
              target="_blank" 
              className='flex items-center justify-center w-10 h-10 rounded-full border-2 hover:bg-gray-300' 
              rel="noreferrer">
              <FaTwitter className="text-sky-500 w-6 h-6 hover:scale-110 transition-transform" 
            />
            </a>
            <a href="https://instagram.com" target="_blank" 
              className='flex items-center justify-center w-10 h-10 rounded-full border-2 hover:bg-gray-300' 
              rel="noreferrer"
            >
              <FaInstagram className="text-pink-500 w-6 h-6 hover:scale-110 transition-transform" />
            </a>
          </div>
          <p className='text-xs sm:text-sm text-gray-600 font-semibold'>Ucode: 100000000~</p>
        </div>
      </div>
    </footer>

  )
}
