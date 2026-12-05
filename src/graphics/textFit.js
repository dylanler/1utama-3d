// ============================================================================
// LEAF CANVAS2D AUTO-FIT TEXT HELPERS (Round-32 Contract #3)
// Zero imports -> 0 circular Rollup chunk dependencies across core, graphics/fidelity & world/fidelity.
// ============================================================================

/**
 * Scales down the current ctx.font px proportionally whenever measured width > maxW,
 * calls ctx.fillText(text, x, y, maxW), and restores the original ctx.font.
 */
export function fitFillText(ctx, text, x, y, maxW, minPx = 9) {
  const str = String(text ?? '');
  if (!str) return;
  const origFont = ctx.font;
  if (typeof maxW === 'number' && maxW > 0) {
    const measured = ctx.measureText(str).width;
    if (measured > maxW) {
      const m = origFont.match(/(\d+(?:\.\d+)?)px/);
      if (m) {
        const origPx = parseFloat(m[1]);
        const scaledPx = Math.max(minPx, Math.floor(origPx * (maxW / measured)));
        ctx.font = origFont.replace(/(\d+(?:\.\d+)?)px/, `${scaledPx}px`);
      }
    }
    ctx.fillText(str, x, y, maxW);
    ctx.font = origFont;
    return;
  }
  ctx.fillText(str, x, y);
}

/**
 * Auto-fitting counterpart for ctx.strokeText (for outlined kiosk/banner display titles).
 */
export function fitStrokeText(ctx, text, x, y, maxW, minPx = 9) {
  const str = String(text ?? '');
  if (!str) return;
  const origFont = ctx.font;
  if (typeof maxW === 'number' && maxW > 0) {
    const measured = ctx.measureText(str).width;
    if (measured > maxW) {
      const m = origFont.match(/(\d+(?:\.\d+)?)px/);
      if (m) {
        const origPx = parseFloat(m[1]);
        const scaledPx = Math.max(minPx, Math.floor(origPx * (maxW / measured)));
        ctx.font = origFont.replace(/(\d+(?:\.\d+)?)px/, `${scaledPx}px`);
      }
    }
    ctx.strokeText(str, x, y, maxW);
    ctx.font = origFont;
    return;
  }
  ctx.strokeText(str, x, y);
}
