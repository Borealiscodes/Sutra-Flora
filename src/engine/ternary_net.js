import { ONE, mulFixed, sigmoidFixed, dSigmoidFixed, clampInt } from './fixed_math.js';

export class TernaryNet {
  constructor() {
    this.wIH = new Int32Array(6);        // 2 inputs x 3 hidden (Q8.8)
    this.bH = new Int32Array(3);         // 3 hidden biases (Q8.8)
    this.wHO = new Int32Array(3);        // 3 hidden x 1 output (Q8.8)
    this.bO = 0;

    this.hiddenAct = new Int32Array(3);
    this.outputAct = 0;
    this.epoch = 0;
    this.lr = 160;                       // 0.625 in Q8.8 to overcome >> 8 gradient truncation


    this.resetDeterministic(42);
  }

  // Deterministic SplitMix-style integer PRNG (zero Math.random floats)
  resetDeterministic(seed = 42) {
    let s = seed | 0;
    const nextInt = () => {
      s = (s + 0x9e3779b9) | 0;
      let t = Math.imul(s ^ (s >>> 16), 0x85ebca6b);
      t = Math.imul(t ^ (t >>> 13), 0xc2b2ae35);
      return ((t ^ (t >>> 16)) % 256); // -255..255 in Q8.8
    };

        for (let i = 0; i < 6; i++) this.wIH[i] = nextInt();
    for (let i = 0; i < 3; i++) {
      this.bH[i] = (i - 1) * 64; // Spread hidden thresholds (-64, 0, +64) for XOR/XNOR symmetry breaking
      this.wHO[i] = nextInt();
    }

    this.bO = 0;
    this.epoch = 0;
  }

  // Quantize any Q8.8 weight into balanced ternary {-256, 0, +256}
  quantizeTernary(wQ8) {
    if (wQ8 > 85) return ONE;
    if (wQ8 < -85) return -ONE;
    return 0;
  }

  forward(inputs, useTernary = false) {
    for (let h = 0; h < 3; h++) {
      let sum = this.bH[h];
      for (let i = 0; i < 2; i++) {
        const rawW = this.wIH[h * 2 + i];
        const w = useTernary ? this.quantizeTernary(rawW) : rawW;
        sum += mulFixed(inputs[i], w);
      }
      this.hiddenAct[h] = sigmoidFixed(sum);
    }

    let outSum = this.bO;
    for (let h = 0; h < 3; h++) {
      const rawW = this.wHO[h];
      const w = useTernary ? this.quantizeTernary(rawW) : rawW;
      outSum += mulFixed(this.hiddenAct[h], w);
    }
    this.outputAct = sigmoidFixed(outSum);
    return this.outputAct;
  }

  trainEpoch(dataset) {
    for (let s = 0; s < dataset.length; s++) {
      const sample = dataset[s];
      const pred = this.forward(sample.in, false);
      const error = sample.out - pred;
      const dOut = mulFixed(error, dSigmoidFixed(pred));

      for (let h = 0; h < 3; h++) {
        const dHidden = mulFixed(
          mulFixed(dOut, this.wHO[h]),
          dSigmoidFixed(this.hiddenAct[h])
        );
        this.wHO[h] = clampInt(
          this.wHO[h] + mulFixed(this.lr, mulFixed(dOut, this.hiddenAct[h])),
          -1024,
          1024
        );
        for (let i = 0; i < 2; i++) {
          const idx = h * 2 + i;
          this.wIH[idx] = clampInt(
            this.wIH[idx] + mulFixed(this.lr, mulFixed(dHidden, sample.in[i])),
            -1024,
            1024
          );
        }
        this.bH[h] = clampInt(this.bH[h] + mulFixed(this.lr, dHidden), -1024, 1024);
      }
      this.bO = clampInt(this.bO + mulFixed(this.lr, dOut), -1024, 1024);
    }
    this.epoch++;
  }
}
