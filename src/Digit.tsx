import React from "react";
import type { Digit } from "./digitLayout";
import { DIGIT_SHAPES } from "./digitLayout";

type Props = {
  digit: Digit;
  index: number; // position within the 4-digit clock
};

// Equal spacing: left pair and right pair match (same gap between digits 0–1 and 2–3).
// 4×128px digits + 3 gaps in 558px → gap ≈ 15px. Origins: 0, 143, 287, 430.
const DIGIT_ORIGINS_X = [0, 143, 287, 430];
const BASE_TOP = 109;

export const DigitGlyph: React.FC<Props> = ({ digit, index }) => {
  const originX = DIGIT_ORIGINS_X[index] ?? DIGIT_ORIGINS_X[0];

  return (
    <>
      {DIGIT_SHAPES[digit].map((shape, i) => (
        <div
          key={i}
          className={`absolute ${shape.className}`}
          style={{
            left: originX + shape.left,
            top: BASE_TOP + shape.top,
            width: shape.width,
            height: shape.height,
            ...(shape.clipPath && { clipPath: shape.clipPath }),
            ...(shape.boxShadow && { boxShadow: shape.boxShadow }),
          }}
        />
      ))}
    </>
  );
};

