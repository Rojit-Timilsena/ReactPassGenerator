import React from "react";

export const LengthSlider = ({ length, setLength, min = 6, max = 32 }) => {
  return (
    <div className="flex flex-col items-center mt-15">
      <label className="text-white mb-2">
        Password Length: {length}
      </label>
      <input
        type="range"
        min={min}
        max={max}
        value={length}
        onChange={(e) => setLength(Number(e.target.value))}
        className="w-64"
      />
    </div>
  );
};

