
"use client"
import HalfStar from "./HalfStar";
import StarRate from "./starRate";


export default function RateInform() {

  return (

    <div className="flex items-center justify-center gap-2 text-gray-800">
        <span className="text-base font-semibold">4.6</span>
        <div className="flex gap-1">
        {[...Array(4)].map((_, i) => (
            <StarRate key={i} />
        ))}
        </div>
        <HalfStar />
        <span className="text-sm font-semibold text-textAuthor">3,464 ratings</span>
    </div>

  )
}
