
"use client";
import { useState } from "react";

export default function PromoFreeTrialBoxOption() {

  const [selected, setSelected] = useState("plan1");

  return (
    <div className="flex flex-col space-y-4 w-full max-w-[340px] min-w-0">
      <label
        className={`flex items-center justify-between p-4 border-2 rounded-2xl cursor-pointer transition-transform duration-200 transform-gpu
            ${selected === "plan1" ? "border-blue-500 ring-2 ring-blue-400 bg-blue-50 transition-transform duration-300 hover:scale-105 will-change-transform" : "border-2 border-gray-100"}`}
      >
        <div className="flex items-center space-x-3 h-9">
          <input
            type="radio"
            name="plan"
            value="plan1"
            checked={selected === "plan1"}
            onChange={() => setSelected("plan1")}
            className="w-5 h-5 border-gray-300 focus:ring-1"
          />
          <div className="scale-[0.952] transform-gpu">
            <span className="text-base scale-100">£0.00 for first 30 days</span>
          </div>
        </div>
      </label>
      <label
        className={`flex flex-col p-4 border rounded-2xl cursor-pointer transition 
            ${selected === "plan2" ? "border-blue-500 ring-2 ring-blue-400 bg-blue-50 transform transition-transform duration-300 hover:scale-105" : "border-1 border-gray-100"}
            `}
      >
        <div className="flex items-center space-x-3 h-16">
          <input
            type="radio"
            name="plan"
            value="plan2"
            checked={selected === "plan2"}
            onChange={() => setSelected("plan2")}
            className="w-5 h-5 border-gray-300 focus:ring-1"
          />
          <div className="flex justify-start flex-col scale-[0.952] transform-gpu">
            <span className="text-xs text-gray-700 border-2 border-blue-100 py-0.5 w-36 rounded-md">
              LIMITED TIME OFFER
            </span>
            <p className="text-lg font-fontoutfit text-gray-800 mt-1">
              Get 3 months for £0.99/mo
            </p>
          </div>
        </div>
      </label>
    </div>
  );
}
