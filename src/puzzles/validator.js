import { BELNAP, infoJoin, labelBelnap } from '../engine/belnap_lattice.js';

const CONVERGENCE_TOLERANCE = 64; // 0.25 in Q8.8 (matches Belnap HIGH/LOW thresholds)

export function evaluateGate(net, gate, useTernary = false) {
  let totalAbsError = 0;
  let latticeState = BELNAP.UNSUPPORTED;
  const rowResults = [];

  for (let i = 0; i < gate.dataset.length; i++) {
    const sample = gate.dataset[i];
    const pred = net.forward(sample.in, useTernary);
    const diff = sample.out - pred;
    const absErr = diff < 0 ? -diff : diff;
    totalAbsError += absErr;

    const matched = absErr <= CONVERGENCE_TOLERANCE;
    let rowBelnap = BELNAP.UNSUPPORTED;

    if (matched && sample.out > 128) {
      rowBelnap = BELNAP.ENTAILED;
    } else if (matched && sample.out <= 128) {
      rowBelnap = BELNAP.CONTRADICTED;
    } else if (!matched && gate.isParadox) {
      rowBelnap = BELNAP.CONFLICTED;
    }

    latticeState = infoJoin(latticeState, rowBelnap);
    rowResults.push({
      input: sample.in,
      target: sample.out,
      prediction: pred,
      absError: absErr,
      matched
    });
  }

  const meanError = (totalAbsError / gate.dataset.length) | 0;
  const solved = !gate.isParadox && meanError <= CONVERGENCE_TOLERANCE;

  if (gate.isParadox) {
    latticeState = BELNAP.CONFLICTED;
  } else if (solved) {
    latticeState = BELNAP.ENTAILED;
  }

  return {
    solved,
    meanError,
    belnapState: latticeState,
    belnapLabel: labelBelnap(latticeState),
    rows: rowResults
  };
}

