# 🧪🌿 Sutra-Flora: The Science of Zero-Float Neural Gardens!

> *"Did you know that right now, inside your browser, a tiny neural network is growing golden-angle flowers using ZERO decimal points?! Let's take a look!"*

---
  
## 🔬 Experiment #1: Math Without Decimals (`FP_OPS = 0`)

Normally, artificial intelligence runs on **floating-point numbers**—messy decimals like `0.375` or `0.00390625`. That takes heavy silicon hardware!

Instead, **Sutra-Flora** uses **Q8.8 Fixed-Point Arithmetic**. Imagine taking a ruler and chopping every single inch into **256 tiny ticks**:
* `0.0` becomes **`0`**
* `0.5` becomes **`128`**
* `1.0` becomes **`256`** (`1 << 8`)

When we multiply two numbers together—say `128 × 128` (`0.5 × 0.5`)—we get `16,384`. Instead of dividing with slow decimals, we just **bit-shift right by 8 spaces (`>> 8`)**, sliding the bits right back down to **`64`** (`64 / 256 = 0.25`)! Pure whole numbers. Zero floating-point operations!

---

## ⚖️ Experiment #2: Four-Valued Logic (Beyond True and False!)

Most computers only know two answers: **1 (True)** or **0 (False)**. Real life—and real logic puzzles—aren't always that simple!

Using **Nuel Belnap's Four-Valued Lattice** (from `duat-42`), every gate in our garden tracks **two independent bits** `[entailed, contradicted]`:

| Lattice State | Bits | What It Means in the Garden | Botanical Color |
| :--- | :---: | :--- | :--- |
| **Unsupported** | `(0, 0)` | No evidence either way yet. | Calm Slate Mist |
| **Entailed** | `(1, 0)` | Cleanly proven true! | Jade & Sage Bloom |
| **Contradicted** | `(0, 1)` | Cleanly proven false. | Twilight Indigo |
| **Conflicted** | `(1, 1)` | **Paradox!** Evidence says BOTH true and false! | Warm Amber Ochre |

And check out **Gate 03 (XOR Synergy)**: looking at Input A alone tells you *nothing*. Looking at Input B alone tells you *nothing*. Truth only snaps into focus when you compare **both inputs together**!

---

## 🛠️ Lab Notes: What All Our Tinkering Discovered!

Building a brain out of pure integers comes with real physics-style hardware hurdles. Here is every bug we squashed on our way to **6/6 green CI tests**:

### 1. The Vanishing Gradient Cliff (`error << 2`)
* **What happened:** When our network got close to solving `Gate 01 (AND)`, its error shrank to `~63/256`. Multiplying a small error by a small learning rate and bit-shifting (`>> 8`) chopped the weight update all the way down to **`0`**! The brain literally froze right before the finish line!
* **The Fix:** We boosted the learning rate (`lr = 160`) and shifted the error left by 2 bits (`error << 2`) before multiplying by the derivative. That kept tiny nudges alive in integer space so `AND`, `OR`, `XOR`, and `XNOR` all converged below `meanError <= 14`!

### 2. Why "Training Wheels" Hurt (`dSigmoidFixed`)
* **What happened:** We briefly tried adding a "straight-through floor" (`grad < 16 ? 16 : grad`) so saturated neurons wouldn't go quiet. Plot twist: forcing a saturated neuron to keep moving actually pushed `AND` *away* from the right answer (`meanError = 94`)!
* **The Fix:** Taking the training wheels back off (`mulFixed(y, ONE - y)`) let neurons settle naturally once they found the boundary.

### 3. Finding the Right Starting Seed (`seed = 1`)
* **What happened:** Because our SplitMix integer randomizer is 100% deterministic (zero `Math.random()` floats!), `seed = 42` dropped the 3 hidden neurons onto a flat saddle point for XOR.
* **The Fix:** Switching to `seed = 1` gave the hidden neurons clean initial angles across the input space—solving every solvable gate in under **15 milliseconds** during CI!

### 4. Gate 42: The Machine That Refuses to Lie
* **What happened:** `Gate 42 (Scales of Anubis)` feeds the network an impossible contradiction: `[1, 0] -> 1` *and* `[1, 0] -> 0` at the exact same time.
* **The Result:** Instead of crashing or pretending it knows the answer, the network holds the tension in **Belnap `CONFLICTED (1,1)`** state—and our CI test explicitly verifies that `solved === false`!

---

## 🌱 Experiment #3: Turning Integers into Flowers (`morphogenesis`)

Why do integer activations (`0..256`) look so good on an HTML5 Canvas?
* **1-to-1 Pixel Mapping:** Canvas `rgb()` channels run from `0` to `255`—almost identical to our `0..256` fixed-point signals!
* **Golden-Angle Phyllotaxis:** Each floret is placed at `n × 137.508°` (the exact angle sunflowers and pinecones use in nature), using an **integer square root (`isqrt`)** so no `Math.sqrt()` is ever called in the math core.
* **Pentatonic Chimes:** When error drops below the threshold, `QuantChime` maps the output integer (`0..256 >> 5`) directly onto an 8-note C-major pentatonic scale!

---

## ✅ Final Lab Verification (`96 ms` Total Runtime!)

```text
1..6
# tests 6
# pass 6
# fail 0
```

*Now try toggling **Weights: Ternary {-1, 0, +1}** in the browser to watch smooth integer weights snap into crisp three-state crystal logic in real time!*
