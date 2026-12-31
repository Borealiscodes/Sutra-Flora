// Q8.8 Fixed-Point Configuration (FP_OPS = 0)
export const SHIFT = 8;
export const ONE = 1 << SHIFT;          // 256
export const HALF = ONE >> 1;           // 128
export const FOUR = ONE << 2;           // 1024
export const NEG_FOUR = -FOUR;          // -1024

// Integer multiplication in Q8.8
export function mulFixed(a, b) {
  return (a * b) >> SHIFT;
}

// Clamp integer x to [minVal, maxVal]
export function clampInt(x, minVal, maxVal) {
  if (x < minVal) return minVal;
  if (x > maxVal) return maxVal;
  return x;
}

// Fast piecewise-linear Sigmoid approximation in Q8.8
export function sigmoidFixed(x) {
  if (x <= NEG_FOUR) return 0;
  if (x >= FOUR) return ONE;
  return (x >> 3) + HALF;
}

// Integer derivative approximation with straight-through floor (prevents dead Q8.8 units)
export function dSigmoidFixed(y) {
  const grad = mulFixed(y, ONE - y);
  return grad < 16 ? 16 : grad;
}

// Integer square root (floor) for radial/dendritic scaling without Math.sqrt
export function isqrt(n) {
  if (n <= 0) return 0;
  let x = n;
  let y = (x + 1) >> 1;
  while (y < x) {
    x = y;
    y = (x + ((n / x) | 0)) >> 1;
  }
  return x;
}
