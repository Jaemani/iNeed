import React from "react";

/** Divider — horizontal (default) or vertical hairline. */
export function Divider({ orientation = "horizontal", inset = 0, style = {}, ...rest }) {
  const horizontal = orientation === "horizontal";
  return (
    <div
      role="separator"
      aria-orientation={orientation}
      style={
        horizontal
          ? { height: 1, background: "var(--color-border)", width: "100%", margin: `0 ${inset}px`, alignSelf: "stretch", ...style }
          : { width: 1, background: "var(--color-border)", alignSelf: "stretch", margin: `${inset}px 0`, ...style }
      }
      {...rest}
    />
  );
}
