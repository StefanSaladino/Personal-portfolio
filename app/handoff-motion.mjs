// A reversible film gate, independent of the original WebGL projection.
const clamp = v => Math.max(0, Math.min(1, Number.isFinite(v) ? v : 1));
const smooth = v => { const p = clamp(v); return p * p * (3 - 2 * p); };
export function handoffFrame(progress) {
  const p = clamp(progress);
  const opening = smooth(p / .86);
  return { gate: 1 - opening, exposure: 1 - smooth((p - .08) / .6), settle: 1 - smooth((p - .1) / .9) };
}
