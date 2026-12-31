// Belnap Four-Valued Truth Lattice: [entailedBit, contradictedBit]
export const BELNAP = Object.freeze({
  UNSUPPORTED:  Object.freeze([0, 0]), // Neither true nor false
  ENTAILED:     Object.freeze([1, 0]), // True only
  CONTRADICTED: Object.freeze([0, 1]), // False only
  CONFLICTED:   Object.freeze([1, 1])  // Both true and false simultaneously
});

// Thresholds in Q8.8 (0..256)
const HIGH_THRESH = 192; // >= 0.75
const LOW_THRESH = 64;   // <= 0.25

// Map positive/negative evidence signals (Q8.8) into a Belnap state
export function evaluateBelnap(supportQ8, opposeQ8) {
  const t = supportQ8 >= HIGH_THRESH ? 1 : 0;
  const f = opposeQ8 >= HIGH_THRESH ? 1 : 0;
  return [t, f];
}

// Truth-join (consensus) and information-join (bilattice merge)
export function infoJoin(a, b) {
  return [a[0] | b[0], a[1] | b[1]];
}

export function truthMeet(a, b) {
  return [a[0] & b[0], a[1] | b[1]];
}

export function labelBelnap(state) {
  const [t, f] = state;
  if (t === 1 && f === 0) return 'ENTAILED (1,0)';
  if (t === 0 && f === 1) return 'CONTRADICTED (0,1)';
  if (t === 1 && f === 1) return 'CONFLICTED (1,1)';
  return 'UNSUPPORTED (0,0)';
}

// Checks whether a 2-input network exhibits XOR synergy (non-linearly separable)
export function checkXorSynergy(outputsQ8) {
  // outputsQ8 for, [0,1], [1,0], [1,1]
  const low00 = outputsQ8[0] <= LOW_THRESH;
  const high01 = outputsQ8[1] >= HIGH_THRESH;
  const high10 = outputsQ8[2] >= HIGH_THRESH;
  const low11 = outputsQ8[3] <= LOW_THRESH;

  if (low00 && high01 && high10 && low11) return BELNAP.ENTAILED;
  if (!low00 && !high01 && !high10 && !low11) return BELNAP.CONTRADICTED;
  if ((high01 || high10) && (!low00 || !low11)) return BELNAP.CONFLICTED;
  return BELNAP.UNSUPPORTED;
}
