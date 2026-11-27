// Two small SVG helpers for the budget site: ranked horizontal
// bars and a three-way donut. Written for yen amounts and
// percent shares; no library, no network.

export function yen(n) {
  return '¥' + Math.round(n).toLocaleString('en-US');
}

/** Ranked horizontal bars: rows = [{label, value, color}]. */
export function rankBars(rows, { width = 660, rowH = 36 } = {}) {
  const labelW = 168, valueW = 96, top = 4;
  const height = top * 2 + rows.length * rowH;
  const max = Math.max(...rows.map((r) => r.value), 1);
  let out = `<svg viewBox="0 0 ${width} ${height}" class="chart" role="img">`;
  rows.forEach((r, i) => {
    const y = top + i * rowH;
    const w = Math.max(2, ((width - labelW - valueW) * r.value) / max);
    out += `<text x="${labelW - 10}" y="${y + rowH / 2 + 4}" text-anchor="end" class="cl">${r.label}</text>`;
    out += `<rect x="${labelW}" y="${y + 6}" width="${w.toFixed(1)}" height="${rowH - 14}" rx="4" fill="${r.color}"/>`;
    out += `<text x="${labelW + w + 8}" y="${y + rowH / 2 + 4}" class="cv">${yen(r.value)}</text>`;
  });
  return out + '</svg>';
}

/** Donut from shares: parts = [{label, share, color}]. */
export function shareDonut(parts, { size = 250 } = {}) {
  const c = size / 2, r = c - 6, inner = r * 0.6;
  let a = -Math.PI / 2;
  let out = `<svg viewBox="0 0 ${size} ${size}" class="chart donut" role="img">`;
  for (const p of parts) {
    const sweep = (p.share / 100) * Math.PI * 2;
    const a0 = a, a1 = a + sweep, large = sweep > Math.PI ? 1 : 0;
    const P = (rad, ang) => `${(c + rad * Math.cos(ang)).toFixed(1)},${(c + rad * Math.sin(ang)).toFixed(1)}`;
    out += `<path d="M${P(r, a0)} A${r},${r} 0 ${large} 1 ${P(r, a1)} L${P(inner, a1)} A${inner},${inner} 0 ${large} 0 ${P(inner, a0)} Z" fill="${p.color}"/>`;
    a = a1;
  }
  return out + '</svg>';
}
