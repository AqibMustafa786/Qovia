"use client";

import React from "react";

interface QoviaLogoProps {
  className?: string;
  size?: number;
  variant?: "sage" | "white" | "dark";
  showWordmark?: boolean;
}

export function QoviaLogo({
  className = "",
  size = 32,
  variant = "sage",
  showWordmark = true,
}: QoviaLogoProps) {
  const strokeColor =
    variant === "white"
      ? "#FFFFFF"
      : variant === "dark"
      ? "#1B201C"
      : "#6B7D5C";

  const textColor =
    variant === "white" ? "text-white" : "text-[#1B201C]";

  return (
    <div className={`inline-flex items-center gap-2.5 select-none ${className}`}>
      <svg
        width={size}
        height={size}
        viewBox="0 0 100 100"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        aria-label="QOVIA emblem"
        className="shrink-0"
      >
        <circle
          cx="48"
          cy="48"
          r="33"
          stroke={strokeColor}
          strokeWidth="13.5"
        />
        <line
          x1="56"
          y1="56"
          x2="83"
          y2="83"
          stroke={strokeColor}
          strokeWidth="13.5"
          strokeLinecap="butt"
        />
      </svg>
      {showWordmark && (
        <span
          className={`font-bold tracking-[-0.04em] text-xl leading-none ${textColor}`}
        >
          QOVIA
        </span>
      )}
    </div>
  );
}
