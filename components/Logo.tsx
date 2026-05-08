import React from "react";

export default function Logo({ className = "w-10 h-10" }: { className?: string }) {
  return (
    <div className={`${className} relative flex items-center justify-center`}>
      <svg
        viewBox="0 0 100 100"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className="w-full h-full"
      >
        {/* Eye Shape Outline */}
        <path
          d="M5 50C5 50 25 20 50 20C75 20 95 50 95 50C95 50 75 80 50 80C25 80 5 50 5 50Z"
          stroke="currentColor"
          strokeWidth="6"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        
        {/* The "Point" / Pupil */}
        <circle cx="50" cy="50" r="18" fill="currentColor" />
        
        {/* Stylized V in the Pupil */}
        <path
          d="M40 45L50 55L60 45"
          stroke="white"
          strokeWidth="6"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </svg>
    </div>
  );
}
