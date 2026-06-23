import React from "react";

/**
 * Skeleton placeholder for loading states. Shape via `variant`, or set
 * explicit width/height. Gentle shimmer (respects reduced-motion via CSS).
 */
export function Skeleton({ variant = "rect", width, height, style = {}, ...rest }) {
  const base = {
    text: { width: width || "100%", height: height || 12, borderRadius: "var(--radius-sm)" },
    rect: { width: width || "100%", height: height || 80, borderRadius: "var(--radius-md)" },
    card: { width: width || "100%", height: height || 120, borderRadius: "var(--radius-lg)" },
    circle: { width: width || 40, height: height || width || 40, borderRadius: "var(--radius-full)" },
  }[variant];

  return (
    <div
      aria-hidden="true"
      style={{
        ...base,
        background: "linear-gradient(90deg, var(--color-surface-sunken) 25%, var(--color-neutral-100) 37%, var(--color-surface-sunken) 63%)",
        backgroundSize: "400% 100%",
        animation: "ineedSkeleton 1.4s var(--ease-standard) infinite",
        ...style,
      }}
      {...rest}
    >
      <style>{`@keyframes ineedSkeleton{0%{background-position:100% 50%}100%{background-position:0 50%}}
        @media (prefers-reduced-motion: reduce){[aria-hidden="true"]{animation:none!important}}`}</style>
    </div>
  );
}
