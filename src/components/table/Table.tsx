
import React from 'react';

const Table: React.FC = () => {

  
  return (

    <div className="mt-5 sm:mt-10 w-full min-w-0 overflow-x-auto">      
      <table className="min-w-60 table-auto border-separate border-spacing-y-[1px]">
        <thead>
          <tr 
            className='flex justify-evenly w-full min-w-0 h-8 border-[0.5px] rounded-xl bg-white mb-[3px] border-none pl-3'
            >
            <th className="px-4 py-2 font-semibold text-xs md:text-sm text-blue-950">
              Amount
            </th>
            <th className="px-4 py-2 font-semibold text-xs md:text-sm text-blue-950">
              Discount percentage
            </th>
          </tr>         
        </thead>
        <tbody>
          <tr 
            className="flex justify-around w-full min-w-0 border-[0.5px] rounded-xl bg-gray-200 mb-[2px] border-none"
            >
            <td className="pr-5 py-1 text-xs md:text-sm">2 - 4</td>
            <td className="pr-5 py-1 text-xs md:text-sm">%10</td>
          </tr>
          <tr 
            className="flex justify-around w-full min-w-0 border-[0.5px] rounded-xl mb-[2px] border-none">
            <td className="pr-5 py-1 text-xs md:text-sm">5 - 7</td>
            <td className="pr-5 py-1 text-xs md:text-sm">%20</td>
          </tr>
          <tr 
            className="flex justify-around w-full min-w-0 border-[0.5px] rounded-xl bg-gray-200 mb-[2px]">
            <td className="pr-5 py-1 text-xs md:text-sm">8 - 10</td>
            <td className="pr-5 py-1 text-xs md:text-sm">%30</td>
          </tr>
          <tr 
            className="flex justify-around w-full min-w-0 border-[0.5px] rounded-xl mb-[2px] border-none">
            <td className="pr-5 py-1 text-xs md:text-sm">11 - 14</td>
            <td className="pr-5 py-1 text-xs md:text-sm">%40</td>
          </tr>
          <tr 
            className="flex justify-around w-full min-w-0 border-[0.5px] rounded-xl bg-gray-200">
            <td className="pr-5 py-1 text-xs md:text-sm">20 +</td>
            <td className="pr-5 py-1 text-xs md:text-sm">%50</td>
          </tr>
        </tbody>
      </table>
    </div>

  );
};

export default Table;
