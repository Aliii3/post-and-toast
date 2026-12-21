import React from "react";

interface BrandLogoProps {
  /** "dark" renders the original Black POST + #FF0E0E Red "and Toast" logo for light/white backgrounds.
   *  "light" renders the White POST + #FF0E0E Red "and Toast" logo for dark/black backgrounds. */
  variant?: "dark" | "light";
  className?: string;
}

export function BrandLogo({ variant = "dark", className = "h-11 w-auto" }: BrandLogoProps) {
  const src = variant === "dark" ? "/images/logo-dark.png" : "/images/logo-light.png";

  return (
    <img
      src={src}
      alt="Post & Toast"
      className={`object-contain select-none ${className}`}
      draggable={false}
    />
  );
}
