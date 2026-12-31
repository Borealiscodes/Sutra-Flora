import { ONE } from '../engine/fixed_math.js';

const ZERO_PAIR = Object.freeze([0 | 0, 0 | 0]);

export const GATES_CATALOG = [
  {
    id: 'gate-01-conjunction',
    title: 'Gate 01 — Joint Presence (AND)',
    description: 'Requires both inputs active simultaneously to bloom.',
    floraStyle: 'phyllotaxis',
    isParadox: false,
    dataset: [
      { in: ZERO_PAIR, out: 0 },
      { in: [0, ONE], out: 0 },
      { in: [ONE, 0], out: 0 },
      { in: [ONE, ONE], out: ONE }
    ]
  },
  {
    id: 'gate-02-disjunction',
    title: 'Gate 02 — Open Receptivity (OR)',
    description: 'Blooms when either input provides signal.',
    floraStyle: 'rosette',
    isParadox: false,
    dataset: [
      { in: ZERO_PAIR, out: 0 },
      { in: [0, ONE], out: ONE },
      { in: [ONE, 0], out: ONE },
      { in: [ONE, ONE], out: ONE }
    ]
  },
  {
    id: 'gate-03-xor-synergy',
    title: 'Gate 03 — Contextual Synergy (XOR)',
    description: 'Single inputs tell you nothing alone; truth emerges only from their contrast.',
    floraStyle: 'dendrite',
    isParadox: false,
    dataset: [
      { in: ZERO_PAIR, out: 0 },
      { in: [0, ONE], out: ONE },
      { in: [ONE, 0], out: ONE },
      { in: [ONE, ONE], out: 0 }
    ]
  },
  {
    id: 'gate-04-equivalence',
    title: 'Gate 04 — Harmonic Mirror (XNOR)',
    description: 'Converges when both inputs share the same state.',
    floraStyle: 'phyllotaxis',
    isParadox: false,
    dataset: [
      { in: ZERO_PAIR, out: ONE },
      { in: [0, ONE], out: 0 },
      { in: [ONE, 0], out: 0 },
      { in: [ONE, ONE], out: ONE }
    ]
  },
  {
    id: 'gate-42-contradiction',
    title: 'Gate 42 — Scales of Anubis (Belnap Conflict)',
    description: 'Contains irreconcilable evidence ([1,0] -> 1 and [1,0] -> 0). Observe how the lattice holds tension without collapsing.',
    floraStyle: 'dendrite',
    isParadox: true,
    dataset: [
      { in: ZERO_PAIR, out: 0 },
      { in: [0, ONE], out: ONE },
      { in: [ONE, 0], out: ONE },
      { in: [ONE, 0], out: 0 }
    ]
  }
];
