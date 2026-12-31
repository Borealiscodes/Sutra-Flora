# 🌿⚖ Sutra-Flora — Zero-Float Neural Morphogenesis & Logic Garden

**🏗 UNDER CONSTRUCTION** — Experimental, single-file HTML5 prototype. Schemas, fixed-point kernels, puzzle gates, and botanical shaders are actively evolving.

---

## Overview

**Sutra-Flora** combines zero-float integer neural networks, four-valued logic puzzles, and procedural botanical geometry into a calm, offline-first HTML5 Canvas experience.

Instead of floating-point weights or competitive timers, the app runs pure `Q8.8` / `Q16.16` integer arithmetic and balanced ternary states (`{-1, 0, +1}`) to resolve **Belnap four-valued logic gates** and **XOR synergies**. As the network converges without contradiction, live integer activations drive **phyllotaxis spirals, dendritic branching, and woven shells** directly on the 2D Canvas.

---

## Core Architecture & Lineage

| Module | Source / Lineage | Role in the System |
| :--- | :--- | :--- |
| **`FixedNet` (`FP_OPS = 0`)** | [`8b-is/tinyasr-spqt-pq`](https://github.com) & [`Borealiscodes/tinyasr-spqt-pq`](https://github.com) (`sutra-abacus` zero-float runtime & Q8.8 Canvas XOR demo) | Runs forward passes, piecewise-linear activations, and integer/ternary weight updates using `Int32Array`, balanced ternary `{-1, 0, +1}`, and bitwise shifts (`>>`). |
| **`GatePuzzle` (4-Valued Logic)** | [`Borealiscodes/duat-42`](https://github.com) (Flyxion, *The Distributed Conditions of Intelligence*, Ch. 12; after Nuel Belnap, 1977) | Evaluates circuits across Belnap's four-valued lattice (`entailed (1,0)`, `contradicted (0,1)`, `conflicted (1,1)`, `unsupported (0,0)`) and multi-input XOR synergies without collapsing tension into pass/fail scores. |
| **`FloraRenderer` (Canvas 2D)** | [`standardgalactic/morphogenesis`](https://github.com) & [`Borealiscodes/morphogenesis`](https://github.com) (Flyxion) | Maps live fixed-point node activations (`0..256`) 1-to-1 to RGB luminescence, petal count, golden-angle phyllotaxis spirals, and dendritic crystal/coral growth. |
| **`QuantChime` (Planned)** | [`8b-is/tinyasr-spqt-pq`](https://github.com) (`QuantTern` zero-float acoustic prosody) | Synthesizes gentle Web Audio pentatonic tones scaled by integer pitch, centroid, and warmth values upon gate resolution. |

---

## Repository Scaffolding

```text
sutra-flora/
├── README.md                  # Project overview, lineage, scaffolding & roadmap
├── LICENSE                    # MIT / Apache-2.0
├── index.html                 # Zero-dependency single-file offline app (planned)
├── src/
│   ├── engine/
│   │   ├── fixed_math.js      # Q8.8 / Q16.16 integer ops, bitwise shifts & piecewise sigmoid
│   │   ├── ternary_net.js     # Balanced ternary {-1, 0, +1} & Int32Array forward/train loop
│   │   └── belnap_lattice.js  # Four-valued truth evaluation & XOR synergy verifier
│   ├── puzzles/
│   │   ├── gates_catalog.js   # Curated logic puzzles & contextual synergy challenges
│   │   └── validator.js       # Non-coercive circuit state & conflict detector
│   ├── art/
│   │   ├── phyllotaxis.js     # Golden-angle sunflower, pinecone & rosette generators
│   │   ├── dendrites.js       # Recursive integer-driven crystal & coral branching
│   │   └── palette.js         # Low-glare botanical RGB mappings from Q8.8 activations
│   └── audio/
│       └── quant_chime.js     # Optional integer-scaled Web Audio ambient feedback
└── tests/
    ├── test_zero_float.js     # Verifies deterministic integer-only state transitions
    └── test_belnap.js       # Verifies four-valued lattice & XOR synergy edge cases
```

---

## Phased Development Roadmap

* **Phase 1 — Scaffolding & Fixed-Point Core (Current 🏗):** Finalize the `Q8.8` / ternary integer math helpers, piecewise-linear activation ramps, and deterministic `Int32Array` network topology.
* **Phase 2 — Belnap Logic & Synergy Puzzles:** Implement interactive input toggles, ternary weight controls (`-1, 0, +1`), and visual indicators for `entailed`, `contradicted`, and `conflicted` states.
* **Phase 3 — Morphogenesis Canvas Renderer:** Bind neuron activations and epoch convergence to smooth botanical growth (rosettes, spirals, and dendrites) at 60 FPS.
* **Phase 4 — Single-File Bundle & Ambient Audio:** Inline all modules into a portable, zero-dependency `index.html` with optional integer-driven Web Audio chimes.

---

## Running Locally

No build tools, bundlers, or external dependencies are required.

```bash
git clone https://github.com
cd sutra-flora
# Once Phase 4 is complete, open directly in any modern browser:
open index.html
```

---

## Acknowledgements & Attribution

* **Zero-Float & Ternary Arithmetic:** Adapted from the zero-float (`FP_OPS = 0`) integer runtime, `Q16.16`/`Q24` fixed-point scaling, balanced ternary `{-1, 0, +1}` quantization, and `QuantTern` prosody routines in [**8b-is/tinyasr-spqt-pq**](https://github.com) (Apache-2.0) and [**Borealiscodes/tinyasr-spqt-pq**](https://github.com), alongside `Borealiscodes/sutra-abacus`.
* **Four-Valued Logic & Synergy Gates:** Adapted from [**Borealiscodes/duat-42**](https://github.com) (MIT) and theoretical foundations by **Flyxion** (*The Distributed Conditions of Intelligence*, 2026) and **Borealis Serenity Hedling** (*Preprint 03*, 2026), building on **Nuel Belnap's** four-valued logic lattice (1977) and **8b-is/marqant** non-correcting reflection structures.
* **Procedural Botanical Geometry:** Inspired by the algorithmic phyllotaxis, dendritic branching, and spatial construction frameworks in [**standardgalactic/morphogenesis**](https://github.com) and [**Borealiscodes/morphogenesis**](https://github.com) by **Flyxion**.
* **Disclaimer:** Built with LLM drafting assistance. This repository is an experimental creative, philosophical, and deterministic software artifact that runs entirely offline using integer arithmetic.

