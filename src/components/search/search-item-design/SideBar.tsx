
import Author from "../Author";
import PriceRate from "../PriceRate";

export default function SideBar() {

  const values = ["Christian Books", "2025 Bestsellers", "2024 Bestsellers", "Bestsellers", "Suggestion"];

  return (

    <div className="flex flex-col p-6 w-80 space-y-3 bg-gray-50 pb-14 shadow-md">
      <h1 className="font-semibold mb-3 text-gray-600">Categories</h1>
      <ul className="space-y-3 mx-5">
        {values.map((item, index) => (
            <li key={index} className="flex items-center text-sm text-gray-500 cursor-pointer">
              <label htmlFor={`check-${index}`} 
            >
              <input type="checkbox" id={`check-${index}`} className="mr-2 accent-blue-600 cursor-pointer"
              />
                {item}
              </label>
            </li> 
          ))
        }
      </ul>
      <div className="space-y-5">
        <h2 className="font-semibold text-gray-600 mt-4">Price</h2>
        <PriceRate />
      </div>
      <Author />
      <div>
        <p className="font-semibold mt-4 mb-3 text-gray-600">Publisher</p>

        <ul className="mb-7 space-y-3 ml-5">
          <li className="flex items-center text-sm text-gray-500 cursor-pointer">
            <label htmlFor="Eden"
            >
              <input type="checkbox" id="Eden" className="mr-2 accent-blue-600 cursor-pointer"
              />
              Eden bundles (1)
            </label>
          </li>
          <li className="flex items-center text-sm text-gray-500 cursor-pointer">
            <label htmlFor="Book Company"
            >
              <input type="checkbox" id="Book Company" className="mr-2 accent-blue-600 cursor-pointer"
              />
              The Good Book Company (2)
            </label>
          </li>
        </ul>
        <h2 className="font-semibold text-gray-600 mb-3">Language barrier</h2>
        <ul className="space-y-3 ml-5">
          <li className="flex items-center text-sm text-gray-500 cursor-pointer">
            <label htmlFor="eng"
            >
              <input type="radio" id="eng" name="lan" value="lane" className="mr-2 cursor-pointer"
              />
              English
            </label>
          </li>
          <li className="flex items-center text-sm text-gray-500 cursor-pointer">
            <label htmlFor="fre"
            >
              <input type="radio" id="fre" name="lan" value="lanf" className="w-4 h-4 mr-2 accent-blue-600 cursor-pointer"
              />
              French
            </label>
          </li>
          <li className="flex items-center text-sm text-gray-500 cursor-pointer">
            <label htmlFor="ger"
            >
              <input type="radio" id="ger" name="lan" value="lang" className="w-4 h-4 mr-2 accent-blue-600 cursor-pointer"
              />
              German
            </label>
          </li>
        </ul>
      </div>
    </div>

  );
}
