import React from "react";
import type { CircleDef } from "./digitLayout";

type Props = CircleDef & {
  digitSize: number;
};

export const NeumorphicCircle: React.FC<Props> = ({
  cx,
  cy,
  size,
  variant,
  digitSize,
}) => {
  const diameterPx = (size / 100) * digitSize;
  const leftPx = (cx / 100) * digitSize - diameterPx / 2;
  const topPx = (cy / 100) * digitSize - diameterPx / 2;

  const common: React.CSSProperties = {
    position: "absolute",
    width: `${diameterPx}px`,
    height: `${diameterPx}px`,
    left: `${leftPx}px`,
    top: `${topPx}px`,
    borderRadius: "9999px",
    background: "var(--sand)",
    // Carved-in look: softer + warmer + lower contrast.
    boxShadow:
      "inset 18px 18px 42px var(--carve-dark), inset -18px -18px 42px var(--carve-light)",
  };

  if (variant === "ring") {
    const innerScale = 0.58;
    const innerDiameter = diameterPx * innerScale;
    const insetOffset = (diameterPx - innerDiameter) / 2;

    return (
      <div style={common}>
        <div
          style={{
            position: "absolute",
            inset: insetOffset,
            borderRadius: "9999px",
            background: "var(--sand)",
            boxShadow:
              "inset 14px 14px 34px var(--carve-dark), inset -14px -14px 34px var(--carve-light)",
          }}
        />
      </div>
    );
  }

  return <div style={common} />;
};

