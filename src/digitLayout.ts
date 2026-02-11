export type Digit = 0 | 1 | 2 | 3 | 4 | 5 | 6 | 7 | 8 | 9;

// Absolute circle description, relative to the top-left origin of a digit column.
// All sizes/positions are in pixels, derived from your Figma export.
export type CircleShape = {
  left: number;
  top: number;
  width: number;
  height: number;
  className: string;
  /** Optional clip-path for shapes like semicircle (e.g. "inset(0 0 0 50%)" for right half) */
  clipPath?: string;
  /** Inline boxShadow for inner circles (deeply carved); applied via style, not Tailwind */
  boxShadow?: string;
};

// Drop shadow to the left and underneath for all inner circles including the 1 semicircle (no inset shadows)
const INNER_CIRCLE_BOX_SHADOW = "-6px 6px 10px rgba(0,0,0,0.4)";

export const DIGIT_SHAPES: Record<Digit, CircleShape[]> = {
  // 0: matches the first and third digits in your Figma (outer ring + inner highlight)
  0: [
    // Outer ring with drop + inset shadows
    {
      left: 0,
      top: 0,
      width: 128,
      height: 128,
      className:
        "bg-orange-200 rounded-full shadow-[ -6px_-1px_12.600000381469727px_0px_rgba(43,46,51,0.49), inset_-23px_2px_14.899999618530273px_0px_rgba(0,0,0,0.48) ]",
    },
    // Outer ring, inset-only layer
    {
      left: 0,
      top: 0,
      width: 128,
      height: 128,
      className:
        "bg-orange-200 rounded-full shadow-[inset_-23px_2px_14.899999618530273px_0px_rgba(0,0,0,0.48)]",
    },
    // Inner circle (fully inside 128x128, margin 8)
    {
      left: 24,
      top: 24,
      width: 80,
      height: 80,
      className: "bg-orange-200 rounded-full",
      boxShadow: INNER_CIRCLE_BOX_SHADOW,
    },
  ],

  // 1: raised circle + right-half debossed semicircle (the "1" is the recessed right half)
  1: [
    {
      left: 0,
      top: 0,
      width: 128,
      height: 128,
      className:
        "bg-orange-200 rounded-full shadow-[ -6px_-1px_12.600000381469727px_0px_rgba(43,46,51,0.49), inset_-23px_2px_14.899999618530273px_0px_rgba(0,0,0,0.48) ]",
    },
    {
      left: 0,
      top: 0,
      width: 128,
      height: 128,
      className:
        "bg-orange-200 rounded-full shadow-[inset_-23px_2px_14.899999618530273px_0px_rgba(0,0,0,0.48)]",
    },
    {
      left: 24,
      top: 24,
      width: 80,
      height: 80,
      clipPath: "inset(0 0 0 50%)",
      className: "bg-orange-200 rounded-full",
      boxShadow: INNER_CIRCLE_BOX_SHADOW,
    },
  ],

  // 2: ring with a top-right and bottom-left cutout
  2: [
    {
      left: 0,
      top: 0,
      width: 128,
      height: 128,
      className:
        "bg-orange-200 rounded-full shadow-[ -6px_-1px_12.600000381469727px_0px_rgba(43,46,51,0.49), inset_-23px_2px_14.899999618530273px_0px_rgba(0,0,0,0.48) ]",
    },
    {
      left: 0,
      top: 0,
      width: 128,
      height: 128,
      className:
        "bg-orange-200 rounded-full shadow-[inset_-23px_2px_14.899999618530273px_0px_rgba(0,0,0,0.48)]",
    },
    {
      left: 74,
      top: 8,
      width: 44,
      height: 44,
      className: "bg-orange-200 rounded-full",
      boxShadow: INNER_CIRCLE_BOX_SHADOW,
    },
    {
      left: 16,
      top: 80,
      width: 28,
      height: 28,
      className: "bg-orange-200 rounded-full",
      boxShadow: INNER_CIRCLE_BOX_SHADOW,
    },
  ],

  // 3: matches your right-most “3” digit (outer ring + three cutouts)
  3: [
    {
      left: 0,
      top: 0,
      width: 128,
      height: 128,
      className:
        "bg-orange-200 rounded-full shadow-[ -6px_-1px_12.600000381469727px_0px_rgba(43,46,51,0.49), inset_-23px_2px_14.899999618530273px_0px_rgba(0,0,0,0.48) ]",
    },
    {
      left: 0,
      top: 0,
      width: 128,
      height: 128,
      className:
        "bg-orange-200 rounded-full shadow-[inset_-23px_2px_14.899999618530273px_0px_rgba(0,0,0,0.48)]",
    },
    // Upper-right bite
    {
      left: 39,
      top: 8,
      width: 28,
      height: 28,
      className: "bg-orange-200 rounded-full",
      boxShadow: INNER_CIRCLE_BOX_SHADOW,
    },
    // Mid-right bite
    {
      left: 76,
      top: 39,
      width: 44,
      height: 44,
      className: "bg-orange-200 rounded-full",
      boxShadow: INNER_CIRCLE_BOX_SHADOW,
    },
    // Lower-left inner curve
    {
      left: 42,
      top: 96,
      width: 24,
      height: 24,
      className: "bg-orange-200 rounded-full",
      boxShadow: INNER_CIRCLE_BOX_SHADOW,
    },
  ],

  // 4: ring with upper-left and mid-right cutouts
  4: [
    {
      left: 0,
      top: 0,
      width: 128,
      height: 128,
      className:
        "bg-orange-200 rounded-full shadow-[ -6px_-1px_12.600000381469727px_0px_rgba(43,46,51,0.49), inset_-23px_2px_14.899999618530273px_0px_rgba(0,0,0,0.48) ]",
    },
    {
      left: 0,
      top: 0,
      width: 128,
      height: 128,
      className:
        "bg-orange-200 rounded-full shadow-[inset_-23px_2px_14.899999618530273px_0px_rgba(0,0,0,0.48)]",
    },
    {
      left: 10,
      top: 10,
      width: 32,
      height: 32,
      className: "bg-orange-200 rounded-full",
      boxShadow: INNER_CIRCLE_BOX_SHADOW,
    },
    {
      left: 80,
      top: 52,
      width: 32,
      height: 32,
      className: "bg-orange-200 rounded-full",
      boxShadow: INNER_CIRCLE_BOX_SHADOW,
    },
  ],

  // 5: ring with upper-left and lower-right cutouts
  5: [
    {
      left: 0,
      top: 0,
      width: 128,
      height: 128,
      className:
        "bg-orange-200 rounded-full shadow-[-6px_-1px_12.600000381469727px_0px_rgba(43,46,51,0.49)] shadow-[inset_-23px_2px_14.899999618530273px_0px_rgba(0,0,0,0.48)]",
    },
    {
      left: 0,
      top: 0,
      width: 128,
      height: 128,
      className:
        "bg-orange-200 rounded-full shadow-[inset_-23px_2px_14.899999618530273px_0px_rgba(0,0,0,0.48)]",
    },
    {
      left: 10,
      top: 10,
      width: 32,
      height: 32,
      className: "bg-orange-200 rounded-full",
      boxShadow: INNER_CIRCLE_BOX_SHADOW,
    },
    {
      left: 80,
      top: 84,
      width: 32,
      height: 32,
      className: "bg-orange-200 rounded-full",
      boxShadow: INNER_CIRCLE_BOX_SHADOW,
    },
  ],

  // 6: ring with two lower cutouts (forming loop + tail)
  6: [
    {
      left: 0,
      top: 0,
      width: 128,
      height: 128,
      className:
        "bg-orange-200 rounded-full shadow-[-6px_-1px_12.600000381469727px_0px_rgba(43,46,51,0.49)] shadow-[inset_-23px_2px_14.899999618530273px_0px_rgba(0,0,0,0.48)]",
    },
    {
      left: 0,
      top: 0,
      width: 128,
      height: 128,
      className:
        "bg-orange-200 rounded-full shadow-[inset_-23px_2px_14.899999618530273px_0px_rgba(0,0,0,0.48)]",
    },
    {
      left: 18,
      top: 80,
      width: 32,
      height: 32,
      className: "bg-orange-200 rounded-full",
      boxShadow: INNER_CIRCLE_BOX_SHADOW,
    },
    {
      left: 68,
      top: 88,
      width: 32,
      height: 32,
      className: "bg-orange-200 rounded-full",
      boxShadow: INNER_CIRCLE_BOX_SHADOW,
    },
  ],

  // 7: ring with top-right and upper-mid cutouts
  7: [
    {
      left: 0,
      top: 0,
      width: 128,
      height: 128,
      className:
        "bg-orange-200 rounded-full shadow-[-6px_-1px_12.600000381469727px_0px_rgba(43,46,51,0.49)] shadow-[inset_-23px_2px_14.899999618530273px_0px_rgba(0,0,0,0.48)]",
    },
    {
      left: 0,
      top: 0,
      width: 128,
      height: 128,
      className:
        "bg-orange-200 rounded-full shadow-[inset_-23px_2px_14.899999618530273px_0px_rgba(0,0,0,0.48)]",
    },
    {
      left: 78,
      top: 8,
      width: 32,
      height: 32,
      className: "bg-orange-200 rounded-full",
      boxShadow: INNER_CIRCLE_BOX_SHADOW,
    },
    {
      left: 56,
      top: 12,
      width: 32,
      height: 32,
      className: "bg-orange-200 rounded-full",
      boxShadow: INNER_CIRCLE_BOX_SHADOW,
    },
  ],

  // 8: recessed base circle + two stacked embossed circles (top smaller, bottom larger)
  8: [
    {
      left: 0,
      top: 0,
      width: 128,
      height: 128,
      className:
        "bg-orange-200 rounded-full shadow-[-6px_-1px_12.600000381469727px_0px_rgba(43,46,51,0.49)] shadow-[inset_-23px_2px_14.899999618530273px_0px_rgba(0,0,0,0.48)]",
    },
    {
      left: 0,
      top: 0,
      width: 128,
      height: 128,
      className:
        "bg-orange-200 rounded-full shadow-[inset_-23px_2px_14.899999618530273px_0px_rgba(0,0,0,0.48)]",
    },
    {
      left: 40,
      top: 10,
      width: 48,
      height: 48,
      className: "bg-orange-200 rounded-full",
      boxShadow: INNER_CIRCLE_BOX_SHADOW,
    },
    {
      left: 36,
      top: 62,
      width: 56,
      height: 56,
      className: "bg-orange-200 rounded-full",
      boxShadow: INNER_CIRCLE_BOX_SHADOW,
    },
  ],

  // 9: matches your second digit (outer ring + inner + small tail)
  9: [
    {
      left: 0,
      top: 0,
      width: 128,
      height: 128,
      className:
        "bg-orange-200 rounded-full shadow-[-6px_-1px_12.600000381469727px_0px_rgba(43,46,51,0.49)] shadow-[inset_-23px_2px_14.899999618530273px_0px_rgba(0,0,0,0.48)]",
    },
    {
      left: 0,
      top: 0,
      width: 128,
      height: 128,
      className:
        "bg-orange-200 rounded-full shadow-[inset_-23px_2px_14.899999618530273px_0px_rgba(0,0,0,0.48)]",
    },
    {
      left: 22,
      top: 8,
      width: 80,
      height: 80,
      className: "bg-orange-200 rounded-full",
      boxShadow: INNER_CIRCLE_BOX_SHADOW,
    },
    {
      left: 36,
      top: 100,
      width: 20,
      height: 20,
      className: "bg-orange-200 rounded-full",
      boxShadow: INNER_CIRCLE_BOX_SHADOW,
    },
  ],
};


