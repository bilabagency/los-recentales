"use client";

import { memo } from "react";

export const LiveDot = memo(function LiveDot() {
  return (
    <span className="relative inline-flex h-2.5 w-2.5">
      <span
        className="absolute inline-flex h-full w-full rounded-full bg-emerald-500 opacity-40"
        style={{ animation: "breathe 2s ease-in-out infinite" }}
      />
      <span className="relative inline-flex h-2.5 w-2.5 rounded-full bg-emerald-500" />
    </span>
  );
});
