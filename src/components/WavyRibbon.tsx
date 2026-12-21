"use client";

import React, { useId } from "react";

interface WavyRibbonProps {
  text: string;
  bgColor?: string;
  textColor?: string;
  topBgColor?: string;
  bottomBgColor?: string;
}

/**
 * Rebel Riot signature animated curved sine-wave ticker ribbon
 * with smooth text flowing along an SVG <textPath>.
 */
export function WavyRibbon({
  text,
  bgColor = "#FF0E0E",
  textColor = "#FFFFFF",
  topBgColor = "#0A0A0A",
  bottomBgColor = "#FAF8F3",
}: WavyRibbonProps) {
  const uid = useId().replace(/:/g, "");
  const pathId = `wave-path-${uid}`;
  const repeated = Array.from({ length: 6 }, () => text).join("  ★  ");

  return (
    <div
      className="relative w-full overflow-hidden select-none leading-none"
      style={{
        background: `linear-gradient(to bottom, ${topBgColor} 0%, ${topBgColor} 50%, ${bottomBgColor} 50%, ${bottomBgColor} 100%)`,
      }}
      dir="ltr"
      aria-hidden="true"
    >
      <svg
        viewBox="0 0 1440 124"
        preserveAspectRatio="xMidYMid slice"
        className="block w-full h-[64px] sm:h-[82px] lg:h-[96px]"
      >
        {/* Solid Wavy Ribbon Band */}
        <path
          d="M -60 72 Q 180 18 420 62 T 900 62 T 1380 62 T 1560 52"
          fill="none"
          stroke={bgColor}
          strokeWidth="66"
          strokeLinecap="round"
        />
        {/* Invisible Guide Path for Text */}
        <defs>
          <path
            id={pathId}
            d="M -120 79 Q 180 24 420 69 T 900 69 T 1380 69 T 1620 59"
          />
        </defs>
        <text
          fill={textColor}
          fontSize="24"
          fontWeight="800"
          letterSpacing="3"
          style={{ fontFamily: "var(--font-jakarta), system-ui, sans-serif" }}
        >
          <textPath href={`#${pathId}`} startOffset="0%">
            {repeated}
            <animate
              attributeName="startOffset"
              from="0%"
              to="-35%"
              dur="18s"
              repeatCount="indefinite"
            />
          </textPath>
        </text>
      </svg>
    </div>
  );
}
