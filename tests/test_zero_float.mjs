import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import { ONE, HALF, mulFixed, sigmoidFixed, dSigmoidFixed, isqrt } from '../src/engine/fixed_math.js';
import { TernaryNet } from '../src/engine/ternary_net.js';

test('Q8.8 fixed-point arithmetic stays strictly integer', () => {
  assert.equal(ONE, 256);
  assert.equal(HALF, 128);
  assert.equal(mulFixed(HALF, HALF), 64); // 0.5 * 0.5 = 0.25 (64/256)
  assert.equal(sigmoidFixed(0), HALF);
  assert.equal(sigmoidFixed(-2000), 0);
  assert.equal(sigmoidFixed(2000), ONE);
  assert.equal(dSigmoidFixed(HALF), 64);
  assert.equal(isqrt(256), 16);
  assert.equal(isqrt(255), 15);
});

test('TernaryNet runs deterministically with integer-only outputs', () => {
  const netA = new TernaryNet();
  const netB = new TernaryNet();
  netA.resetDeterministic(99);
  netB.resetDeterministic(99);

  const xorData = [
    { in:, out: 0 },
    { in: [0, ONE], out: ONE },
    { in: [ONE, 0], out: ONE },
    { in: [ONE, ONE], out: 0 }
  ];

  for (let i = 0; i < 50; i++) {
    netA.trainEpoch(xorData);
    netB.trainEpoch(xorData);
  }

  assert.deepEqual(Array.from(netA.wIH), Array.from(netB.wIH));
  assert.deepEqual(Array.from(netA.wHO), Array.from(netB.wHO));

  const outSmooth = netA.forward([0, ONE], false);
  const outTernary = netA.forward([0, ONE], true);
  assert.equal(Number.isInteger(outSmooth), true);
  assert.equal(Number.isInteger(outTernary), true);
});

test('Static FP_OPS = 0 audit on src/engine/', () => {
  const engineDir = path.resolve('src/engine');
  const files = fs.readdirSync(engineDir).filter((f) => f.endsWith('.js'));

  for (const file of files) {
    const raw = fs.readFileSync(path.join(engineDir, file), 'utf8');
    // Strip single-line comments before scanning for decimal literals
    const codeOnly = raw.replace(/\/\/.*$/gm, '');
    assert.equal(
      /\b\d+\.\d+\b/.test(codeOnly),
      false,
      `Floating-point literal detected in src/engine/${file}`
    );
    assert.equal(
      /\bMath\.(exp|sin|cos|sqrt|random|pow|log)\b/.test(codeOnly),
      false,
      `Forbidden float Math call detected in src/engine/${file}`
    );
  }
});
