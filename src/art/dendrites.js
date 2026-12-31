import { clampInt } from '../engine/fixed_math.js';
import { getBelnapPalette } from './palette.js';

export function drawDendrites(ctx, cx, cy, net, evalResult) {
  const palette = getBelnapPalette(evalResult.belnapState, net.outputAct);
  const maxDepth = evalResult.solved ? 5 : 4;

  // Map hidden activations (0..256) to branch spread angle
  const spreadRad = 0.28 + (clampInt(net.hiddenAct[0], 0, 256) / 256) * 0.42;
  const twistRad = ((net.hiddenAct[1] - 128) / 256) * 0.25;
  const baseLen = 34 + (clampInt(net.outputAct, 0, 256) >> 3);

  ctx.save();
  ctx.translate(cx, cy);
  ctx.strokeStyle = palette.primary;
  ctx.lineCap = 'round';

  function branch(len, depth) {
    if (depth <= 0) return;

    ctx.lineWidth = Math.max(1, depth * 0.85);
    ctx.beginPath();
    ctx.moveTo(0, 0);
    ctx.lineTo(0, -len);
    ctx.stroke();

    ctx.translate(0, -len);

    // Left bough
    ctx.save();
    ctx.rotate(-spreadRad + twistRad);
    branch(len * 0.72, depth - 1);
    ctx.restore();

    // Right bough
    ctx.save();
    ctx.rotate(spreadRad + twistRad);
    branch(len * 0.72, depth - 1);
    ctx.restore();
  }

  // Draw 6-fold radial symmetry (snow-crystal / coral motif)
  for (let k = 0; k < 6; k++) {
    ctx.save();
    ctx.rotate((k * Math.PI) / 3);
    branch(baseLen, maxDepth);
    ctx.restore();
  }

  ctx.restore();
}

