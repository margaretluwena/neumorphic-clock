import React, { useEffect, useState } from "react";

function getTimeDigits(): number[] {
  const now = new Date();
  const hh = now.getHours().toString().padStart(2, "0");
  const mm = now.getMinutes().toString().padStart(2, "0");
  return (hh + mm).split("").map(Number);
}

export const Clock: React.FC = () => {
  const [digits, setDigits] = useState<number[]>(getTimeDigits);

  useEffect(() => {
    const id = setInterval(() => setDigits(getTimeDigits()), 1000);
    return () => clearInterval(id);
  }, []);

  return (
    <div className="flex items-center gap-2 bg-sand">
      {digits.map((digit, index) => (
        <img
          key={index}
          src={`/digits/digit-${digit}.png`}
          alt={String(digit)}
          className="h-32 w-32 object-contain"
        />
      ))}
    </div>
  );
};
