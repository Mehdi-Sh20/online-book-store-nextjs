
'use client';
import { useState } from "react";
import { Range } from "react-range";

export default function PriceRate() {
  const [values, setValues] = useState([0, 100]);

  return (
    <div className="ml-3">
      <div className="px-3">
        <Range
          step={1}
          min={0}
          max={100}
          values={values}
          onChange={setValues}
          renderTrack={({ props, children }) => {
            const { key, ...restProps } = props as any;

            return (
              <div
                key={key}
                {...restProps}
                style={{
                  ...restProps.style,
                  height: "3px",
                  width: "50%",
                  background: "#d1d5db",
                  borderRadius: "9999px",
                }}
              >
                <div
                  style={{
                    position: "absolute",
                    height: "3px",
                    backgroundColor: "#2563eb",
                    borderRadius: "9999px",
                    left: `${(values[0] / 100) * 100}%`,
                    width: `${((values[1] - values[0]) / 100) * 100}%`,
                  }}
                />
                {children}
              </div>
            );
          }}
          renderThumb={({ props }) => {
            const { key, ...restProps } = props as any;

            return (
              <div
                key={key}
                {...restProps}
                style={{
                  ...restProps.style,
                  height: "16px",
                  width: "16px",
                  borderRadius: "50%",
                  backgroundColor: "#2563eb",
                  boxShadow: "0 0 6px rgba(47, 69, 200, 0.8)",
                }}
              />
            );
          }}
        />
      </div>
      <div className="flex justify-between max-w-36 text-sm text-gray-600 font-medium mt-6 px-1 select-none">
        <span>£{values[0]}</span>
        <span>£{values[1] === 1000 ? "100+" : values[1]}</span>
      </div>
    </div>
  );
}
