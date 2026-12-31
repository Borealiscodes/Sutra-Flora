import test from 'node:test';
import assert from 'node:assert/strict';
import { ONE } from '../src/engine/fixed_math.js';
import { BELNAP, evaluateBelnap, infoJoin, truthMeet, checkXorSynergy } from '../src/engine/belnap_lattice.js';
import { TernaryNet } from '../src/engine/ternary_net.js';
import { GATES_CATALOG } from '../src/puzzles/gates_catalog.js';
import { evaluateGate } from '../src/puzzles/validator.js';

test('Belnap four-valued lattice states and joins', () => {
  assert.deepEqual(evaluateBelnap(0, 0), BELNAP.UNSUPPORTED);
  assert.deepEqual(evaluateBelnap(240, 10), BELNAP.ENTAILED);
  assert.deepEqual(evaluateBelnap(10, 240), BELNAP.CONTRADICTED);
  assert.deepEqual(evaluateBelnap(240, 240), BELNAP.CONFLICTED);

  assert.deepEqual(infoJoin(BELNAP.ENTAILED, BELNAP.CONTRADICTED), BELNAP.CONFLICTED);
  assert.deepEqual(truthMeet(BELNAP.ENTAILED, BELNAP.CONTRADICTED), [0, 1]);
});

test('XOR synergy check distinguishes non-linear contrast from constant output', () => {
  assert.deepEqual(checkXorSynergy([10, 240, 240, 10]), BELNAP.ENTAILED);
  assert.deepEqual(checkXorSynergy([240, 10, 10, 240]), BELNAP.CONTRADICTED);
  assert.deepEqual(checkXorSynergy([240, 240, 10, 10]), BELNAP.CONFLICTED);
});

test('All non-paradox gates converge and Gate 42 preserves Belnap conflict', () => {
  for (const gate of GATES_CATALOG) {
    const net = new TernaryNet();
    net.resetDeterministic(42);

    for (let epoch = 0; epoch < 600; epoch++) {
      net.trainEpoch(gate.dataset);
    }

    const res = evaluateGate(net, gate, false);
    if (gate.isParadox) {
      assert.equal(res.solved, false);
      assert.deepEqual(res.belnapState, BELNAP.CONFLICTED);
    } else {
      assert.equal(res.solved, true, `Expected ${gate.id} to solve, got meanError=${res.meanError}`);
      assert.deepEqual(res.belnapState, BELNAP.ENTAILED);
    }
  }
});
