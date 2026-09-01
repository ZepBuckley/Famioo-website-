import React from "react";

interface FamiooMarkProps {
  small?: boolean;
  size?: number;
  className?: string;
}

export function FamiooMark({ small = false, size, className = "" }: FamiooMarkProps) {
  const pixelSize = size || (small ? 20 : 36);

  return (
    <svg
      width={pixelSize}
      height={pixelSize}
      viewBox="0 0 48 48"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={`shrink-0 inline-block ${className}`}
      aria-label="Famioo brand logo"
      role="img"
    >
      {/* Left Sage Leaf */}
      <path
        d="M20 30C20 18 10 14 6 21C2 28 12 36 20 30Z"
        fill="#8AAA8F"
        fillOpacity="0.95"
      />
      {/* Right Darker Sage Leaf */}
      <path
        d="M18 26C25 14 36 12 39 20C41 28 29 34 18 26Z"
        fill="#5A7A61"
      />
      {/* Curved Stem */}
      <path
        d="M15 40C18 31 22 22 25 14"
        stroke="#46634C"
        strokeWidth="2.5"
        strokeLinecap="round"
      />
    </svg>
  );
}

