import { isqrt, clampInt } from '../engine/fixed_math.js';
import { getBelnapPalette } from './palette.js';

// Golden angle in radians (~137.508 deg) for Canvas 2D geometry
const GOLDEN_ANGLE = 2.399963229728653;

export function drawPhyllotaxis(ctx, cx, cy, net, evalResult, style = 'phyllotaxis') {
  const palette = getBelnapPalette(evalResult.belnapState, net.outputAct);
  const h0 = clampInt(net.hiddenAct[0], 16, 256);
  const h1 = clampInt(net.hiddenAct[1], 16, 256);
  const h2 = clampInt(net.hiddenAct[2], 16, 256);

  // Seed count scales smoothly with convergence (36..144 florets)
  const errorPenalty = clampInt(evalResult.meanError >> 1, 0, 96);
  const count = clampInt(144 - errorPenalty, 36, 144);
  const spread = style === 'rosette' ? 7.5 : 6.2;

  ctx.save();
  ctx.translate(cx, cy);

  // Subtle slow breath rotation driven by integer epoch
  const breathAngle = ((net.epoch % 1440) / 1440) * Math.PI * 2;
  ctx.rotate(breathAngle * 0.25);

  for (let n = 1; n <= count; n++) {
    const r = spread * (isqrt(n << 8) / 16);
    const theta = n * GOLDEN_ANGLE;
    const x = r * Math.cos(theta);
    const y = r * Math.sin(theta);

    // Modulate petal radius with hidden neuron activations
    const mod = (n % 3 === 0 ? h0 : n % 3 === 1 ? h1 : h2) >> 5;
    const petalRadius = Math.max(2, 2.5 + mod * 0.45);

    ctx.beginPath();
    if (style === 'rosette') {
      ctx.ellipse(x, y, petalRadius * 1.4, petalRadius * 0.7, theta, 0, Math.PI * 2);
    } else {
      ctx.arc(x, y, petalRadius, 0, Math.PI * 2);
    }
    ctx.fillStyle = n % 2 === 0 ? palette.primary : palette.secondary;
    ctx.fill();
  }

  ctx.restore();
}

