# 🗺️ Sutra-Flora — v2.0 Technical Roadmap

**Current Baseline:** `v1.0` (`Q8.8` Integer & Balanced Ternary Network · Belnap Four-Valued Gates · `6/6` CI Tests Passing)  
**Target Release:** `v2.0` (End-to-End Deterministic Geometry, Dual-Ledger Isolation & Expanded Logic Garden)

---

## Architectural Guardrails for v2.0

Every v2.0 milestone obeys four strict invariants adapted from [`Borealiscodes/ndh-game-dev-kit`](https://github.com):

1. **Pure `Q8.8` 32-Bit Safety (`ONE = 256`):** All core and geometric math stays inside 32-bit signed integer bounds ($|a \cdot b| < 2^{31}$). High-precision `Q16.16` (`BigInt64Array` / Rust `i64` WASM) remains isolated in a separate sister repository.
2. **End-to-End `FP_OPS = 0` (Engine + Geometry):** Eliminate `Math.cos`, `Math.sin`, `Math.PI`, and `ctx.rotate()` from `src/art/` by replacing floating-point radians with **256-brad integer trigonometry** (`SIN_LUT_Q8`).
3. **Dual-Ledger Separation:** Deterministic integer state and vertex generation (**Ledger 1**) remain strictly decoupled from HTML5 Canvas rasterization and Web Audio synthesis (**Ledger 2**).
4. **Sensory Regulation Envelope:** Maintain zero-strobe visual transitions, slew-limited motion (`1 brad` step cadence), and a hard `<= 850 Hz` frequency ceiling on all Web Audio chimes.

---

## Milestone 1: Deterministic 256-Brad Geometry (`src/art/int_trig.js`)

Replace browser-dependent floating-point trig and canvas rotation matrices with deterministic integer projections (adapted from `ndh-game-dev-kit` Toy 06 & Toy 12).

* **Deliverables:**
  * `src/art/int_trig.js`: 256-entry `Int16Array` sine lookup table (`SIN_LUT_Q8`, scaled `-256..+256`) with `sinBrad(b)` and `cosBrad(b)` (`sinBrad((b + 64) & 255)`).
  * **Integer Golden Angle:** Replace `2.399963229728653` radians with `GOLDEN_BRAD = 98` ($\frac{98}{256} \times 360^\circ = 137.8125^\circ$).
  * **Integer Vertex Projection:** Refactor `src/art/phyllotaxis.js` and `src/art/dendrites.js` to compute exact integer `(x, y)` coordinates (`cx + ((r * cosBrad(theta)) >> 8)`) instead of `ctx.rotate()`.
* **Exit Criteria:**
  * Identical `(x, y)` vertex coordinates produced across Node.js, mobile Chrome, and desktop browsers for any given epoch.

---

## Milestone 2: Expanded CI Static Audit & State Receipts (`tests/`)

Extend automated verification from the neural engine to the entire geometry pipeline and add deterministic state fingerprinting (adapted from `ndh-game-dev-kit` Toy 00).

* **Deliverables:**
  * Update `tests/test_zero_float.mjs` to scan **both** `src/engine/` and `src/art/` for decimal literals (`\b\d+\.\d+\b`) and forbidden float calls (`Math.sin`, `Math.cos`, `Math.sqrt`, `Math.exp`, `Math.random`).
  * Add `tests/test_determinism_receipt.mjs`: Computes a deterministic 32-bit FNV-1a integer hash over network weights (`wIH`, `wHO`) and generated floret coordinates at Epoch `600`, asserting bit-identical state receipts across runs.
* **Exit Criteria:**
  * `npm test` passes 100% in GitHub Actions with `FP_OPS = 0` enforced across both engine and art modules.

---

## Milestone 3: Ternary-Aware Training & Deeper Logic Gates (`src/engine/` & `src/puzzles/`)

Upgrade balanced ternary `{-1, 0, +1}` from post-training quantization to native straight-through integer training and expand the Belnap puzzle catalog.

* **Deliverables:**
  * **Native Ternary Mode:** Add optional ternary-aware forward/backward steps in `src/engine/ternary_net.js` so `Gate 03 (XOR)` and `Gate 04 (XNOR)` converge to `meanError <= 48` even when snapped to `{-256, 0, +256}`.
  * **New Belnap & Synergy Puzzles (`src/puzzles/gates_catalog.js`):**
    * `Gate 05 — Material Implication (A -> B)`
    * `Gate 06 — Mutual Exclusion (NAND)`
    * `Gate 07 — Asymmetric Evidence (Unsupported vs. Contradicted)`
    * `Gate 43 — Dual-Axis Paradox` (testing `truthMeet` vs. `infoJoin` resolution).
* **Exit Criteria:**
  * Every solvable gate in `GATES_CATALOG` passes both `Q8.8 Smooth` and `Ternary {-1, 0, +1}` convergence tests in CI.

---

## Milestone 4: New Morphogenesis Forms & Non-Visual Accessibility (`src/art/` & `index.html`)

Expand the visual garden and add calm, screen-reader-friendly telemetry (adapted from `ndh-game-dev-kit` Toy 07 & Toy 08).

* **Deliverables:**
  * **New Botanical Shaders:**
    * `src/art/nautilus.js`: Logarithmic integer shell spiral driven by hidden-layer weight ratios.
    * `src/art/coral.js`: Cellular growth lattice driven by Belnap truth-join consensus.
  * **Accessible Live Telemetry:** Add `aria-live="polite"` status announcements and ternary spatial cues (`{-1, 0, +1}` convergence drift indicators) so screen readers announce gate resolutions calmly without rapid DOM churn.
  * **Single-File Sync:** Bundle updated `src/` modules cleanly into `index.html` and verify via CI's `new Function(...)` check.
* **Exit Criteria:**
  * Zero browser console errors, verified `aria-live` updates, and smooth 60 FPS rendering on mobile devices.

---

## Milestone 5: Sister Repository Split (`sutra-flora-q16`)

Keep `Sutra-Flora` focused on fast, 32-bit safe `Q8.8` math while spinning up a separate repository for high-precision `Q16.16` experiments.

* **Scope of Separate `sutra-flora-q16` Repo:**
  * `BigInt64Array` (`(BigInt(a) * BigInt(b)) >> 16n`) or `#![no_std]` Rust `i64` compiled to WebAssembly.
  * Multi-layer networks (`8 -> 8 -> 4`) and spatial $16 \times 16$ grid inputs where `1/65536` sub-step precision prevents vanishing gradients without `error << 2` scaling.
  * Optional Lean 4 bounds proofs (`Q16Saturation.lean` style) verifying overflow safety.

---

## Release Schedule Summary

| Version | Focus | Key Verification Gate |
| :--- | :--- | :--- |
| **`v1.0` (Done)** | `Q8.8` core, Belnap 4-valued lattice, Canvas + Web Audio prototype | `6/6` `node --test` suites green |
| **`v1.1` (Next)** | `SIN_LUT_Q8` 256-brad integer trig & `src/art/` `FP_OPS = 0` audit | Zero `Math.sin`/`Math.cos` in `src/art/` |
| **`v1.2`** | Native ternary-aware training & `Gates 05–07, 43` | Ternary convergence test green |
| **`v2.0`** | Nautilus/coral shaders, `aria-live` accessibility & `Sprint2.md` | Full deterministic state receipt CI pass |
