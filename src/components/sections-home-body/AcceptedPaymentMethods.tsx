

import { FaLock, FaCookieBite } from 'react-icons/fa'

export default function AcceptedPaymentMethods() {

  return (

    <div className="text-center md:text-left bg-slate-100 px-5 md:px-12 lg:px-16 py-7 lg:py-5">
      <p className="text-xs italic mb-1">Accepted Payment Methods</p>
      <div className="flex flex-col items-center md:items-start lg:flex-row justify-between gap-8">
        <ul className="flex flex-wrap items-center gap-6">
          <li>
            <img src="/payment-logo/paypal-pay.png" 
              alt="Paypal" className="w-16 h-14 object-contain"
              loading='lazy'
              width={80}
              height={70}
            />
          </li>
          <li>
            <img src="/payment-logo/google-pay.png"
              alt="Google Pay" className="w-14 h-7 object-contain"
              loading='lazy'
              width={70}
              height={40}
            />
          </li>
          <li>
            <img src="/payment-logo/apple-pay.png"
              alt="Apple Pay" className="w-12 h-10 object-contain" 
              loading='lazy'
              width={55}
              height={50}
            />
          </li>
          <li className=''>
            <img src="/payment-logo/visa-pay.png"
              alt="Visa" className="w-10 h-7 object-contain" 
              loading='lazy'
              width={50}
              height={40}
            />
          </li>
          <li>
            <img src="/payment-logo/mastercard.webp"
              alt="Mastercard" className="w-12 h-8 object-contain"
              loading='lazy'
              width={55}
              height={40}
            />
          </li>
          <li>
            <img src="/payment-logo/creditcard-pay.png"
              alt="Amex" className="w-14 h-12 object-contain" 
              loading='lazy'
              width={65}
              height={55}
            />
          </li>
        </ul>
        <div className="flex flex-col justify-center md:justify-start sm:flex-row flex-wrap gap-8 2xl:gap-24 xl:gap-10">
          <div className="flex items-start gap-3 max-w-xs">
            <FaLock className="text-gray-500 w-6 h-6" />
            <div>
              <h3 className="text-sm font-medium">We Keep Your Information Secure</h3>
              <p className="text-gray-600 text-xs">
                We use enterprise level encryption and 256-bit SSL.
              </p>
            </div>
          </div>
          <div className="flex items-start gap-3 max-w-xs">
            <FaCookieBite className="text-gray-500 w-6 h-6" />
            <div>
              <h3 className="text-sm font-medium">We use cookies to enhance your shopping</h3>
              <p className="text-gray-600 text-xs">
                experience • Consent Preferences
              </p>
            </div>
          </div>
        </div>
      </div>      
    </div>
  )
}
