import { clampInt } from '../engine/fixed_math.js';

export function getBelnapPalette(belnapState, activationQ8) {
  const [t, f] = belnapState;
  const level = clampInt(activationQ8, 0, 255);

  // Conflicted (1,1): Warm amber/ochre tension
  if (t === 1 && f === 1) {
    return {
      primary: `rgba(${180 + (level >> 2)}, ${120 + (level >> 3)}, 70, 0.78)`,
      secondary: `rgba(220, 165, 95, 0.35)`,
      glow: '#d49a5a'
    };
  }

  // Entailed (1,0): Jade & botanical sage bloom
  if (t === 1 && f === 0) {
    return {
      primary: `rgba(${65 + (level >> 3)}, ${155 + (level >> 2)}, ${130 + (level >> 2)}, 0.82)`,
      secondary: `rgba(120, 210, 185, 0.32)`,
      glow: '#6fd1b5'
    };
  }

  // Contradicted (0,1): Calm twilight indigo
  if (t === 0 && f === 1) {
    return {
      primary: `rgba(${85 + (level >> 3)}, ${115 + (level >> 3)}, ${185 + (level >> 2)}, 0.78)`,
      secondary: `rgba(130, 155, 220, 0.30)`,
      glow: '#839be0'
    };
  }

  // Unsupported (0,0): Muted mist & slate
  return {
    primary: `rgba(${110 + (level >> 3)}, ${125 + (level >> 3)}, ${135 + (level >> 3)}, 0.65)`,
    secondary: `rgba(150, 165, 175, 0.22)`,
    glow: '#94a3b8'
  };
}

