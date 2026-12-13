"use client";

import React from "react";

export default function Loading() {
  return (
    <div
      className="fixed top-0 left-0 right-0 z-[99999] h-[2px] overflow-hidden pointer-events-none bg-transparent"
      aria-label="Loading"
    >
      <div
        className="h-full w-1/2 bg-gradient-to-r from-transparent via-indigo-300 to-rose-300"
        style={{ animation: "route-progress 1.1s ease-in-out infinite" }}
      />
      <style>{`
        @keyframes route-progress {
          0% { transform: translateX(-100%); }
          100% { transform: translateX(300%); }
        }
      `}</style>
    </div>
  );
}
