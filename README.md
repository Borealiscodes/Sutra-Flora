# 🌿⚖ Sutra-Flora — Zero-Float Neural Morphogenesis & Logic Garden

**Live Demo:** [**https://borealiscodes.github.io/Sutra-Flora/**](https://borealiscodes.github.io/Sutra-Flora/) · **Sprint 1 Explainer:** [**`Explainers/Sprint1.md`**](Explainers/Sprint1.md)

**Status:** Active Prototype (`Q8.8` Integer & Balanced Ternary Runtime · `FP_OPS = 0`)

---

## Roadmap (`v2.0`)

**Sutra-Flora** is currently at **`v1.0`** (`Q8.8` integer neural core, Belnap four-valued gates, and `6/6` CI tests passing). The full technical plan for `v2.0` is tracked in [**`Roadmaps/Roadmapv2.md`**](Roadmaps/Roadmapv2.md):

* **`v1.1` — Deterministic 256-Brad Geometry:** Replace floating-point `Math.sin`/`Math.cos` and `ctx.rotate()` in `src/art/` with a 256-entry `Q8.8` integer sine lookup table (`SIN_LUT_Q8`) and pure integer `(x, y)` projections.
* **`v1.2` — Native Ternary Training & Expanded Gates:** Add ternary-aware `{-1, 0, +1}` training steps and new Belnap logic puzzles (`IMPLIES`, `NAND`, and dual-axis paradoxes).
* **`v2.0` — New Botanical Forms & Accessibility:** Add logarithmic nautilus/coral shaders, deterministic FNV-1a state receipts in CI, and calm `aria-live` screen-reader telemetry.
* **Sister Repo (`sutra-flora-q16`):** High-precision `Q16.16` (`BigInt64Array` / Rust `i64` WASM) remains scoped for a separate repository to keep this codebase strictly 32-bit safe.

## What We Built (In Plain English)

**Sutra-Flora** is a tiny, self-teaching digital brain that uses **zero decimal points** to solve logic riddles and paints calming flowers with its thoughts.

1. **The Brain (Left Side of Canvas):** Six interconnected circles (`In0`, `In1`, `H0`, `H1`, `H2`, `Out`) form a miniature neural network. Every second, it runs hundreds of practice rounds trying to solve whichever logic riddle you select (such as **XOR** or **XNOR**).
2. **Zero-Decimal Math:** Normal AI relies on heavy floating-point decimals (`0.38492...`). Sutra-Flora only uses plain whole numbers between `0` and `256`—and when you toggle **Weights: Ternary**, it snaps its own thoughts into just three discrete choices: **Yes (`+1`)**, **No (`-1`)**, or **Ignore (`0`)**.
3. **The Mood Garden (Right Side of Canvas):** As the network's mistakes shrink, its live integer activations drive a spinning golden-angle phyllotaxis flower or crystal dendrite that blooms outward and shifts to calm jade green (**ENTAILED**). If you feed it an impossible paradox (**Gate 42**), it refuses to lie and holds the contradiction in warm amber (**CONFLICTED**).
4. **Pentatonic Chimes:** When a gate converges, an optional Web Audio synthesizer maps the output integer onto an 8-note C-major pentatonic scale.

---

## Why This Matters

Modern AI typically assumes massive cloud GPUs, 32-bit floating-point units (FPUs), and opaque black-box scoring that flattens contradiction into a single confidence percentage. **Sutra-Flora** demonstrates three counter-principles in a single offline HTML5 file:

* **Hardware-Sympathetic Intelligence (`FP_OPS = 0`):** Proves that real-time neural learning and generative art can run strictly on integer addition, multiplication, and bitwise shifts—mirroring microcontrollers, FPGAs, and cellular automata.
* **Honest Logic Over Forced Consensus:** By replacing binary `true/false` scoring with **Nuel Belnap's four-valued lattice**, the system keeps paradoxes visible (`CONFLICTED (1,1)`) instead of averaging conflicting evidence into neutral noise.
* **Calm, Deterministic Aesthetics:** Every run starts from a deterministic SplitMix integer seed—no `Math.random()`, no telemetry, and no coercive timers.

---

## How Minecraft Redstone Neural Networks Inspired the Substrate

Building a neural network in `Q8.8` integer math is nearly identical to building one out of **Redstone dust, comparators, and repeaters** in Minecraft:

* **15-Level Signal Strength vs. Q8.8 Ticks:** Redstone dust carries an integer signal from `0` to `15` (4-bit precision), dropping by 1 per block. Sutra-Flora simply widens that bus from 4 bits (`0..15`) to 8 fractional bits (`0..256`).
* **Comparator Subtraction = Biases & Thresholds:** In Minecraft, a Redstone comparator in subtraction mode blocks signals below a reference chest's fill level. Our piecewise-linear activation (`(x >> 3) + 128`, clamped to `[0, 256]`) acts as a comparator bank with a clean linear ramp and hard floor/ceiling cutoffs—no `Math.exp()` curves required.
* **Ternary Torch Locking = `{-1, 0, +1}` Weights:** Flipping Sutra-Flora into **Ternary Mode** mimics Redstone torches and repeater locks: every synaptic connection either passes a positive signal (`+1`), inverts it (`-1`), or cuts the wire (`0`).
* **Why Redstone & Q8.8 Both Hit Vanishing Gradients:** If a Redstone circuit's error is smaller than `1` signal strength, the dust stays dark. Similarly, in `Q8.8` (`1/256` step size), small weight updates round down to `0` after a right-shift (`>> 8`)—requiring an explicit error shift (`error << 2`) during training so tiny corrections don't vanish.

---

## Mathematical & Computational Deep Dive: Why `Q8.8` and `Q16.16` Need Separate Repositories

While sibling repositories like [`Borealiscodes/duat-42`](https://github.com) and [`8b-is/tinyasr-spqt-pq`](https://github.com) use **`Q16.16`** (`1.0 = 65,536`) or **`Q24`** integer scaling, **Sutra-Flora** intentionally uses **`Q8.8`** (`1.0 = 256`) and leaves `Q16.16` for a dedicated sister repository (`sutra-flora-q16` / Rust/WASM). Here is the exact computational reason:

| Property | `Q8.8` (This Repository) | `Q16.16` (Requires Separate Repo) |
| :--- | :--- | :--- |
| **Scale Factor (`ONE`)** | $2^8 = 256$ | $2^{16} = 65,536$ |
| **Smallest Step Size** | $1 / 256 \approx 0.003906$ | $1 / 65,536 \approx 0.00001526$ |
| **Product of Two `1.0` Values** | $256 \times 256 = 65,536$ | $65,536 \times 65,536 = 4,294,967,296$ ($2^{32}$) |
| **32-Bit Signed Safe?** | **Yes** (stays well under $2^{31}-1 = 2,147,483,647$) | **No — Overflows 32-bit signed integers!** |
| **Native Runtime Target** | JavaScript `Int32Array` & bitwise `>> 8` | 64-bit `BigInt` (`>> 16n`) or Rust `i64` / WASM |
| **Gradient Dynamics** | Coarse steps; fast convergence on 2-input gates with `error << 2` | Fine sub-step precision; requires deeper networks & momentum |

### The 32-Bit Bitwise Overflow Wall in JavaScript
In JavaScript, all bitwise operators (`>>`, `<<`, `|`, `&`) coerce operands into **32-bit signed two's-complement integers** capped at $2^{31} - 1 = 2,147,483,647$:

$$\text{mulFixed}_{Q16.16}(1.0, 1.0) = (65536 \times 65536) \gg 16 = 4,294,967,296 \gg 16 \equiv 0 \pmod{2^{32}}$$

Any `Q16.16` multiplication where $|a \cdot b| \ge 2^{31}$ wraps silently into negative numbers or zero. Supporting `Q16.16` cleanly requires migrating the arithmetic core from `Int32Array` + `Number` shifts to `BigInt64Array` + `BigInt` shifts (`(BigInt(a) * BigInt(b)) >> 16n`) or compiling a `#![no_std]` Rust `i64` crate to WebAssembly—warranting a separate repository with its own benchmarks and type layout.

---

## Current Limitations

* **2-Input Topology (`2 -> 3 -> 1`):** The network currently trains on 2-input boolean/Belnap truth tables (`AND`, `OR`, `XOR`, `XNOR`, and `Gate 42`). Multi-layer or spatial grid inputs (such as a drawable $16 \times 16$ pixel canvas) are not yet wired in.
* **Post-Training Ternary Snapping:** Toggling **Weights: Ternary `{-1, 0, +1}`** quantizes trained `Q8.8` weights on the fly rather than running straight-through ternary-aware training, which can introduce slight residual error on non-linear gates like `XNOR`.
* **Canvas Rendering Uses Browser Floats:** While `src/engine/` enforces `FP_OPS = 0` (verified in CI), the HTML5 Canvas 2D renderer (`phyllotaxis.js` and `dendrites.js`) still uses floating-point `Math.cos`/`Math.sin` and canvas transforms for smooth radial drawing.
* **Self-Contained `index.html`:** To run reliably on GitHub Pages without bundler tooling, `index.html` currently inlines the engine, puzzles, and renderer alongside the modular `src/` files tested by CI.

---

## Core Architecture & Lineage

| Module | Source / Lineage | Role in the System |
| :--- | :--- | :--- |
| **`FixedNet` (`FP_OPS = 0`)** | [`8b-is/tinyasr-spqt-pq`](https://github.com/8b-is/tinyasr-spqt-pq) & (`sutra-abacus` zero-float runtime & Q8.8 Canvas XOR demo) | Runs forward passes, piecewise-linear activations, and integer/ternary weight updates using `Int32Array`, balanced ternary `{-1, 0, +1}`, and bitwise shifts (`>>`). |
| **`GatePuzzle` (4-Valued Logic)** | [`Borealiscodes/duat-42`](https://github.com/Borealiscodes/duat-42) (Flyxion, *The Distributed Conditions of Intelligence*, Ch. 12; after Nuel Belnap, 1977) | Evaluates circuits across Belnap's four-valued lattice (`entailed (1,0)`, `contradicted (0,1)`, `conflicted (1,1)`, `unsupported (0,0)`) and multi-input XOR synergies without collapsing tension into pass/fail scores. |
| **`FloraRenderer` (Canvas 2D)** | [`standardgalactic/morphogenesis`](https://github.com/standardgalactic/morphogenesis) (Flyxion) | Maps live fixed-point node activations (`0..256`) 1-to-1 to RGB luminescence, petal count, golden-angle phyllotaxis spirals, and dendritic crystal/coral growth. |
| **`QuantChime` (Web Audio)** | [`8b-is/tinyasr-spqt-pq`](https://github.com/8b-is/tinyasr-spqt-pq) (`QuantTern` zero-float acoustic prosody) | Synthesizes gentle Web Audio pentatonic tones scaled by integer output activations upon gate resolution. |

---

## Repository Scaffolding

```text
Sutra-Flora/
├── README.md                  # Project overview, math comparison, lineage & limitations
├── LICENSE                    # MIT
├── package.json               # Zero-dependency Node.js ES module configuration
├── index.html                 # Live single-file HTML5 Canvas + Web Audio app
├── Explainers/
│   └── Sprint1.md             # Accessible walkthrough of Q8.8 math, Belnap logic & debugging
├── .github/
│   └── workflows/
│       └── ci.yml             # Automated Node test runner & static FP_OPS = 0 audit
├── src/
│   ├── engine/
│   │   ├── fixed_math.js      # Q8.8 integer ops, bitwise shifts, isqrt & piecewise sigmoid
│   │   ├── ternary_net.js     # Balanced ternary {-1, 0, +1} & Int32Array forward/train loop
│   │   └── belnap_lattice.js  # Four-valued truth evaluation & XOR synergy verifier
│   ├── puzzles/
│   │   ├── gates_catalog.js   # Logic gates (AND, OR, XOR, XNOR) & Gate 42 paradox
│   │   └── validator.js       # Non-coercive circuit state & conflict detector
│   ├── art/
│   │   ├── phyllotaxis.js     # Golden-angle sunflower & rosette generators
│   │   ├── dendrites.js       # Recursive integer-driven crystal & coral branching
│   │   └── palette.js         # Low-glare botanical RGB mappings from Q8.8 activations
│   └── audio/
│       └── quant_chime.js     # Optional integer-scaled Web Audio pentatonic chimes
└── tests/
    ├── test_zero_float.mjs    # Verifies deterministic integer ops & audits FP_OPS = 0
    └── test_belnap.mjs        # Verifies four-valued lattice & gate convergence
```

---

## Running & Testing Locally

No build tools, bundlers, or external npm dependencies are required.

```bash
git clone https://github.com
cd Sutra-Flora

# Run the zero-float & Belnap test suite (Node.js >= 20):
npm test

# Serve locally or open index.html directly in any browser:
python3 -m http.server 8000
```

---

## Acknowledgements & Attribution

* **Zero-Float & Ternary Arithmetic:** Adapted from the zero-float (`FP_OPS = 0`) integer runtime, `Q16.16`/`Q24` fixed-point scaling, balanced ternary `{-1, 0, +1}` quantization, and `QuantTern` prosody routines in [**8b-is/tinyasr-spqt-pq**](https://github.com/8b-is/tinyasr-spqt-pq) (Apache-2.0) alongside [**Borealiscodes/sutra-abacus**](https://github.com/Borealiscodes/sutra-abacus).
* **Four-Valued Logic & Synergy Gates:** Adapted from [**Borealiscodes/duat-42**](https://github.com/Borealiscodes/duat-42) (MIT) and theoretical foundations by **Flyxion** (*The Distributed Conditions of Intelligence*, 2026) and **Borealis Serenity Hedling** (*Preprint 03*, 2026), building on **Nuel Belnap's** four-valued logic lattice (1977) and [**8b-is/marqant**](https://github.com/8b-is/marqant) non-correcting reflection structures.
* **Procedural Botanical Geometry:** Inspired by the algorithmic phyllotaxis, dendritic branching, and spatial construction frameworks in [**standardgalactic/morphogenesis**](https://github.com/standardgalactic/morphogenesis)  by **Flyxion**, as well as the Minecraft Redstone computational engineering community.
* **Disclaimer:** Built with LLM drafting assistance. This repository is an experimental creative, philosophical, and deterministic software artifact that runs entirely offline using integer arithmetic.
