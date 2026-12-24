
"use client"
import TickSign from "../../TickSign";


export default function PrimeMembers() {

  return (

    <div 
      className="flex flex-col justify-center items-center w-full max-w-[360px] min-w-0 mx-auto mt-10"
    >
      <h2 className="text-sm mb-4 px-6">Prime members: New to Audible? Get 2 free audiobooks during trial. </h2>
      <ul className="space-y-3 text-sm">
        <li className="flex items-start text-left"><TickSign />
        <span>Pick 1 audiobook a month from our unmatched collection - including bestsellers and new releases. </span></li>
        <li className="flex items-start text-left"><TickSign />
        <span>Listen all you want to thousands of included audiobooks, Originals, celeb exclusives, and podcasts.</span>
        </li>
        <li className="flex items-start text-left"><TickSign />
        <span>Access exclusive sales and deals.</span>
        </li>
        <li className="flex items-start text-left"><TickSign />
        <span>£8.99/month after 30 days. Renews automatically.</span>
        </li>
      </ul>
    </div>

  )
}
