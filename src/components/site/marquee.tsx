"use client";

import { ReactNode } from "react";

export function Marquee({
  items,
  speed = 30,
  className = "",
}: {
  items: ReactNode[];
  speed?: number;
  className?: string;
}) {
  return (
    <div
      className={`relative overflow-hidden ${className}`}
      style={
        {
          maskImage:
            "linear-gradient(90deg, transparent 0%, black 6%, black 94%, transparent 100%)",
        } as React.CSSProperties
      }
    >
      <div
        className="flex w-max gap-12 animate-marquee whitespace-nowrap"
        style={{ animationDuration: `${speed}s` }}
      >
        {[...items, ...items, ...items].map((item, i) => (
          <span key={i} className="flex items-center gap-12">
            {item}
            <span aria-hidden className="text-primary/40 select-none">✦</span>
          </span>
        ))}
      </div>

      <style jsx>{`
        @keyframes marquee {
          0% { transform: translateX(0); }
          100% { transform: translateX(calc(-100% / 3)); }
        }
        .animate-marquee {
          animation: marquee linear infinite;
        }
      `}</style>
    </div>
  );
}
