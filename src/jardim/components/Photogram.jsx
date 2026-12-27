// Impressões solares: silhuetas de plantas, geradas em SVG,
// que ocupam o lugar das fotografias enquanto estas não chegam.
import { useId, useMemo } from 'react';

const TONES = {
  lavender: { ground: '#9186AB', edge: '#776C93', ink: '#FFFFFF', vein: '#8478A0' },
  olive: { ground: '#868A66', edge: '#6A6E4C', ink: '#FFFFFF', vein: '#777B58' },
  pale: { ground: '#ECE9F2', edge: '#DDD8E7', ink: '#7A6E99', vein: '#ECE9F2' },
};

const rng = (seed) => {
  let s = seed * 7919 + 17;
  return () => {
    s = (s + 0x6d2b79f5) | 0;
    let t = Math.imul(s ^ (s >>> 15), 1 | s);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
};
const n = (v) => Math.round(v * 10) / 10;
const D = Math.PI / 180;
const at = (x, y, a, l) => [x + Math.cos(a * D) * l, y + Math.sin(a * D) * l];

// Folha entre a base e a ponta; belly define onde é mais larga.
const leaf = (x, y, a, len, w, belly = 0.45) => {
  const [tx, ty] = at(x, y, a, len);
  const [mx, my] = at(x, y, a, len * belly);
  const [lx, ly] = at(mx, my, a - 90, w);
  const [rx, ry] = at(mx, my, a + 90, w);
  return `M${n(x)} ${n(y)}Q${n(lx)} ${n(ly)} ${n(tx)} ${n(ty)}Q${n(rx)} ${n(ry)} ${n(x)} ${n(y)}Z`;
};
const disc = (x, y, r) => `M${n(x - r)} ${n(y)}a${n(r)} ${n(r)} 0 1 0 ${n(2 * r)} 0a${n(r)} ${n(r)} 0 1 0 ${n(-2 * r)} 0Z`;

// Caule curvo: devolve o traço e uma função que dá ponto e direção em t (0 base, 1 ponta).
const stem = (x, y, a, len, bend) => {
  const [tx, ty] = at(x, y, a + bend, len);
  const [cx, cy] = at(x, y, a, len * 0.55);
  return {
    d: `M${n(x)} ${n(y)}Q${n(cx)} ${n(cy)} ${n(tx)} ${n(ty)}`,
    p: (t) => {
      const u = 1 - t;
      const px = u * u * x + 2 * u * t * cx + t * t * tx;
      const py = u * u * y + 2 * u * t * cy + t * t * ty;
      const dx = 2 * u * (cx - x) + 2 * t * (tx - cx);
      const dy = 2 * u * (cy - y) + 2 * t * (ty - cy);
      return [px, py, Math.atan2(dy, dx) / D];
    },
  };
};

// Cada planta devolve { fill, line, lw, vein, vw }.
const lavenderStem = (r, x, y, a, len, bend) => {
  const s = stem(x, y, a, len, bend);
  let fill = '';
  const whorls = 9 + Math.floor(r() * 4);
  const k = len / 1000;
  for (let i = 0; i <= whorls; i++) {
    const t = i === 0 ? 0.6 : 0.68 + (i / whorls) * 0.32;
    const [px, py, pa] = s.p(t);
    const size = (i === 0 ? 26 : 38 - (i / whorls) * 17) * k;
    for (const o of [-78, -46, -16, 16, 46, 78]) {
      fill += leaf(px, py, pa + o + (r() - 0.5) * 16, size * (0.85 + r() * 0.4), size * 0.36, 0.6);
    }
  }
  for (const t of [0.12, 0.24, 0.37]) {
    const [px, py, pa] = s.p(t);
    for (const o of [-1, 1]) fill += leaf(px, py, pa + o * (22 + r() * 14), (120 + r() * 60) * k, 9 * k, 0.5);
  }
  return { fill, line: s.d, lw: 5 * k };
};
const rosemarySprig = (r, x, y, a, len, bend) => {
  const s = stem(x, y, a, len, bend);
  let fill = '';
  for (let i = 0; i < 46; i++) {
    const t = 0.1 + (i / 46) * 0.9;
    const [px, py, pa] = s.p(t);
    const l = len * 0.105 * (1.12 - Math.abs(t - 0.45)) * (0.8 + r() * 0.35);
    for (const o of [-1, 1]) fill += leaf(px, py, pa + o * (58 - t * 26 + r() * 14), l, l * 0.1, 0.6);
  }
  return { fill, line: s.d, lw: len * 0.007 };
};
const herbSprig = (r, x, y, a, len, bend, slim = 0.42) => {
  const s = stem(x, y, a, len, bend);
  let fill = '';
  let vein = '';
  const pairs = 7;
  for (let i = 0; i < pairs; i++) {
    const t = 0.24 + (i / pairs) * 0.74;
    const [px, py, pa] = s.p(t);
    const l = len * 0.235 * (1.08 - t * 0.72);
    for (const o of [-1, 1]) {
      const la = pa + o * (62 - t * 24 + r() * 12);
      fill += leaf(px, py, la, l, l * slim, 0.4);
      const [vx, vy] = at(px, py, la, l * 0.86);
      vein += `M${n(px)} ${n(py)}L${n(vx)} ${n(vy)}`;
    }
  }
  const [ex, ey, ea] = s.p(1);
  fill += leaf(ex, ey, ea, len * 0.1, len * 0.03);
  return { fill, line: s.d, lw: len * 0.007, vein, vw: len * 0.0035 };
};
const olivebranch = (r, x, y, a, len, bend) => {
  const g = herbSprig(r, x, y, a, len, bend, 0.17);
  const s = stem(x, y, a, len, bend);
  for (const t of [0.34, 0.5, 0.66]) {
    const [px, py, pa] = s.p(t);
    const [ox, oy] = at(px, py, pa + 80, len * 0.055);
    g.fill += leaf(px, py, pa + 80, len * 0.1, len * 0.05, 0.6) + disc(ox, oy, len * 0.012);
  }
  return g;
};
const petals = (x, y, count, r0, r1, w, turn = 0, belly = 0.55) => {
  let d = '';
  for (let i = 0; i < count; i++) {
    const a = turn + (360 / count) * i;
    const [px, py] = at(x, y, a, r0);
    d += leaf(px, py, a, r1 - r0, w, belly);
  }
  return d;
};
const daisy = (r, x, y, R, stemTo) => {
  const vein = Array.from({ length: 34 }, (_, i) => {
    const q = Math.sqrt(i / 34) * R * 0.27;
    const [px, py] = at(x, y, i * 137.5, q);
    return disc(px, py, R * 0.012);
  }).join('');
  const s = stemTo ? `M${n(x)} ${n(y)}Q${n(x + (r() - 0.5) * 60)} ${n((y + stemTo[1]) / 2)} ${n(stemTo[0])} ${n(stemTo[1])}` : '';
  return { fill: petals(x, y, 17, R * 0.25, R, R * 0.13, r() * 20, 0.72) + disc(x, y, R * 0.3), line: s, lw: R * 0.045, vein, vw: R * 0.012 };
};
const sunflower = (r, x, y, R, stemTo) => {
  let vein = '';
  for (let i = 4; i < 260; i++) {
    const [px, py] = at(x, y, i * 137.508, Math.sqrt(i / 260) * R * 0.43);
    vein += disc(px, py, R * 0.0045 + (i / 260) * R * 0.004);
  }
  const line = stemTo ? `M${n(x)} ${n(y)}Q${n(x + 30)} ${n((y + stemTo[1]) / 2)} ${n(stemTo[0])} ${n(stemTo[1])}` : '';
  return [
    { fill: petals(x, y, 21, R * 0.4, R, R * 0.13, 4 + r() * 8, 0.42), o: 0.55 },
    { fill: petals(x, y, 21, R * 0.38, R * 0.88, R * 0.12, 13 + r() * 8, 0.42) + disc(x, y, R * 0.47), line, lw: R * 0.05, vein, vw: R * 0.006 },
  ];
};
const slice = (r, x, y, R, count) => {
  const turn = r() * 60;
  let fill = '';
  for (let i = 0; i < count; i++) {
    const a = turn + (360 / count) * i;
    const g = 360 / count / 2 - 4;
    const [ax, ay] = at(x, y, a, R * 0.1);
    const [bx, by] = at(x, y, a - g, R * 0.8);
    const [cx, cy] = at(x, y, a + g, R * 0.8);
    fill += `M${n(ax)} ${n(ay)}L${n(bx)} ${n(by)}A${n(R * 0.83)} ${n(R * 0.83)} 0 0 1 ${n(cx)} ${n(cy)}Z`;
  }
  return [{ fill: disc(x, y, R), o: 0.42 }, { fill, o: 0.72 }];
};
const tomato = (r, x, y, R) => {
  const count = 5;
  const turn = r() * 70;
  let vein = '';
  let seeds = '';
  for (let i = 0; i < count; i++) {
    const a = turn + (360 / count) * i;
    const [px, py] = at(x, y, a, R * 0.24);
    vein += leaf(px, py, a, R * 0.6, R * 0.42, 0.62);
    for (const o of [-14, 0, 14]) {
      const [sx, sy] = at(x, y, a + o, R * (o ? 0.58 : 0.7));
      seeds += leaf(sx, sy, a, R * 0.09, R * 0.03);
    }
  }
  return [{ fill: disc(x, y, R), o: 0.75, cut: vein }, { fill: seeds, o: 0.9 }];
};
const jar = (r, x, base, w, h) => {
  const l = x - w / 2;
  const top = base - h;
  const c = w * 0.16;
  const body = `M${n(l + c)} ${n(top)}H${n(l + w - c)}Q${n(l + w)} ${n(top + c * 0.6)} ${n(l + w)} ${n(top + c * 1.8)}V${n(base - c * 0.5)}Q${n(l + w)} ${n(base)} ${n(l + w - c * 0.5)} ${n(base)}H${n(l + c * 0.5)}Q${n(l)} ${n(base)} ${n(l)} ${n(base - c * 0.5)}V${n(top + c * 1.8)}Q${n(l)} ${n(top + c * 0.6)} ${n(l + c)} ${n(top)}Z`;
  const lid = `M${n(l + c * 0.7)} ${n(top - h * 0.13)}H${n(l + w - c * 0.7)}V${n(top - h * 0.012)}H${n(l + c * 0.7)}Z`;
  let fruit = '';
  const q = w * 0.088;
  for (let row = 0; base - q * 1.7 - row * q * 1.85 > top + h * 0.24; row++) {
    for (let i = 0; i < 5; i++) {
      const fx = l + w * 0.13 + i * w * 0.18 + (row % 2 ? w * 0.02 : 0);
      fruit += disc(fx, base - q * 1.7 - row * q * 1.85, q * (0.86 + r() * 0.16));
    }
  }
  const [tx, ty] = [x + w * 0.24, top - h * 0.02];
  return [
    { fill: body, o: 0.42 },
    { fill: fruit, o: 0.5 },
    { fill: lid, o: 0.92 },
    { line: `M${n(l + c * 0.5)} ${n(top + h * 0.035)}H${n(l + w - c * 0.5)}M${n(tx)} ${n(ty + h * 0.05)}l${n(w * 0.1)} ${n(h * 0.16)}M${n(tx)} ${n(ty + h * 0.05)}l${n(-w * 0.05)} ${n(h * 0.17)}`, lw: w * 0.014, o: 0.95 },
  ];
};

const scenes = {
  lavender: (r, W, H) => {
    const count = Math.max(9, Math.round(W / 72));
    return Array.from({ length: count }, (_, i) => {
      const x = (W * (i + 0.5)) / count + (r() - 0.5) * 50;
      return { ...lavenderStem(r, x, H * 1.06, -90 + (r() - 0.5) * 14, H * (0.72 + r() * 0.36), (r() - 0.5) * 18), back: i % 3 === 1 };
    });
  },
  rosemary: (r, W, H) => Array.from({ length: 5 }, (_, i) =>
    ({ ...rosemarySprig(r, W * (0.14 + i * 0.18), H * (1.02 - (i % 2) * 0.05), -90 + (i - 2) * 5, H * (0.78 + r() * 0.16), (i - 2) * 4), back: i % 2 === 1 })),
  herb: (r, W, H) => [
    { ...herbSprig(r, W * 0.78, H * 1.04, -98, H * 0.82, -10), back: true },
    herbSprig(r, W * 0.3, H * 1.03, -88, H * 0.96, 8),
    herbSprig(r, W * 0.62, H * 1.05, -80, H * 0.66, 12, 0.3),
  ],
  olive: (r, W, H) => [
    { ...olivebranch(r, W * 1.02, H * 0.86, -140, H * 0.9, -14), back: true },
    olivebranch(r, W * 0.06, H * 0.98, -66, H * 1.02, 12),
  ],
  daisy: (r, W, H) => [[0.24, 0.3, 0.17], [0.68, 0.22, 0.21], [0.46, 0.55, 0.23], [0.84, 0.6, 0.15], [0.14, 0.72, 0.14]]
    .map(([x, y, s], i) => ({ ...daisy(r, W * x, H * y, Math.min(W, H) * s, [W * (0.36 + x * 0.3), H * 1.05]), back: i > 2 })),
  meadow: (r, W, H) => {
    const out = [];
    const count = Math.round(W / 95);
    for (let i = 0; i < count; i++) {
      const x = (W * (i + 0.5)) / count + (r() - 0.5) * 40;
      const k = i % 4;
      if (k === 0) out.push(lavenderStem(r, x, H * 1.05, -90 + (r() - 0.5) * 12, H * (0.7 + r() * 0.3), (r() - 0.5) * 16));
      else if (k === 1) out.push({ ...daisy(r, x, H * (0.24 + r() * 0.34), H * 0.13, [x + 20, H * 1.05]) });
      else if (k === 2) out.push({ ...herbSprig(r, x, H * 1.05, -90 + (r() - 0.5) * 16, H * (0.55 + r() * 0.3), 6), back: true });
      else out.push({ ...rosemarySprig(r, x, H * 1.05, -92, H * (0.6 + r() * 0.3), 8), back: r() > 0.5 });
    }
    return out;
  },
  sunflower: (r, W, H) => {
    const m = Math.min(W, H);
    return [
      { ...herbSprig(r, W * 0.9, H * 1.05, -100, H * 0.6, -8), back: true },
      ...sunflower(r, W * 0.47, H * 0.4, m * 0.43, [W * 0.55, H * 1.05]),
      leafy(W * 0.53, H * 0.87, -28, m * 0.34),
      leafy(W * 0.53, H * 0.94, -156, m * 0.36),
    ];
  },
  bouquet: (r, W, H) => {
    const m = Math.min(W, H * 0.8);
    const [tx, ty] = [W * 0.5, H * 0.73];
    const out = [];
    for (let i = 0; i < 13; i++) {
      const a = -90 + (i - 6) * 7.4;
      const l = H * (0.66 - Math.abs(i - 6) * 0.018) * (0.92 + r() * 0.1);
      out.push(i % 4 === 2
        ? { ...rosemarySprig(r, tx, ty, a, l * 0.86, (i - 6) * 1.2), back: true }
        : { ...lavenderStem(r, tx, ty, a, l, (i - 6) * 1.2), back: i % 4 === 0 });
    }
    let tails = '';
    for (let i = 0; i < 13; i++) {
      const [ex, ey] = at(tx, ty, 90 - (i - 6) * 4.6, H * (0.17 + r() * 0.04));
      tails += `M${n(tx)} ${n(ty)}L${n(ex)} ${n(ey)}`;
    }
    out.push({ line: tails, lw: m * 0.006 });
    out.push({ line: `M${n(tx - m * 0.045)} ${n(ty - 8)}h${n(m * 0.09)}M${n(tx - m * 0.045)} ${n(ty + 3)}h${n(m * 0.09)}M${n(tx - m * 0.045)} ${n(ty + 14)}h${n(m * 0.09)}M${n(tx)} ${n(ty + 4)}q${n(m * 0.16)} ${n(-m * 0.1)} ${n(m * 0.15)} ${n(m * 0.02)}t${n(-m * 0.15)} ${n(-m * 0.02)}q${n(m * 0.1)} ${n(m * 0.08)} ${n(m * 0.12)} ${n(m * 0.17)}`, lw: m * 0.009, o: 1 });
    return out;
  },
  hanging: (r, W, H) => {
    const out = [{ line: `M0 ${n(H * 0.1)}Q${n(W * 0.5)} ${n(H * 0.17)} ${W} ${n(H * 0.09)}`, lw: 7, o: 0.9 }];
    const count = Math.round(W / 290);
    for (let i = 0; i < count; i++) {
      const x = (W * (i + 0.5)) / count;
      const back = i % 2 === 1;
      const top = H * (back ? 0.13 : 0.15);
      const knot = top + H * 0.09;
      for (let k = 0; k < 7; k++) {
        out.push({ ...lavenderStem(r, x, knot, 90 + (k - 3) * 6.5, H * (back ? 0.56 : 0.68) * (0.9 + r() * 0.14), (k - 3) * 1.2), back });
      }
      out.push({ line: `M${n(x)} ${n(top)}V${n(knot)}M${n(x - 20)} ${n(knot + 6)}h40M${n(x - 20)} ${n(knot + 16)}h40`, lw: 5, o: 1, back });
    }
    return out;
  },
  sachet: (r, W, H) => {
    const one = (cx, base, w, h, back) => {
      const neck = base - h * 0.7;
      const bag = `M${n(cx - w * 0.42)} ${n(base)}Q${n(cx - w * 0.62)} ${n(base - h * 0.34)} ${n(cx - w * 0.13)} ${n(neck)}Q${n(cx - w * 0.2)} ${n(neck - h * 0.16)} ${n(cx - w * 0.36)} ${n(neck - h * 0.26)}Q${n(cx)} ${n(neck - h * 0.2)} ${n(cx + w * 0.36)} ${n(neck - h * 0.26)}Q${n(cx + w * 0.2)} ${n(neck - h * 0.16)} ${n(cx + w * 0.13)} ${n(neck)}Q${n(cx + w * 0.62)} ${n(base - h * 0.34)} ${n(cx + w * 0.42)} ${n(base)}Q${n(cx)} ${n(base + h * 0.05)} ${n(cx - w * 0.42)} ${n(base)}Z`;
      let buds = '';
      for (let i = 0; i < 90; i++) {
        const v = r();
        buds += leaf(cx + (r() - 0.5) * w * (0.78 - Math.abs(v - 0.35) * 0.5), base - h * (0.04 + v * 0.4), r() * 360, w * 0.045, w * 0.014);
      }
      return [
        { ...lavenderStem(r, cx, neck + h * 0.02, -98, h * 0.62, -6), back },
        { ...lavenderStem(r, cx, neck + h * 0.02, -82, h * 0.56, 8), back },
        { fill: bag, o: back ? 0.4 : 0.62 },
        { fill: buds, o: 0.6 },
        { line: `M${n(cx - w * 0.14)} ${n(neck)}h${n(w * 0.28)}M${n(cx)} ${n(neck)}q${n(w * 0.3)} ${n(-h * 0.12)} ${n(w * 0.28)} ${n(h * 0.02)}t${n(-w * 0.28)} ${n(-h * 0.02)}q${n(-w * 0.3)} ${n(-h * 0.12)} ${n(-w * 0.28)} ${n(h * 0.02)}t${n(w * 0.28)} ${n(-h * 0.02)}`, lw: w * 0.016, o: 1 },
      ];
    };
    return [...one(W * 0.7, H * 0.8, W * 0.46, H * 0.52, true), ...one(W * 0.36, H * 0.9, W * 0.54, H * 0.6, false)];
  },
  jars: (r, W, H) => {
    const m = Math.min(W, H);
    return [
      { ...herbSprig(r, W * 0.94, H * 1.02, -104, H * 0.8, -8), back: true },
      ...jar(r, W * 0.71, H * 0.86, m * 0.36, m * 0.44),
      ...jar(r, W * 0.33, H * 0.93, m * 0.46, m * 0.62),
      ...slice(r, W * 0.79, H * 0.93, m * 0.12, 9),
    ];
  },
  citrus: (r, W, H) => [[0.3, 0.27, 0.25], [0.76, 0.42, 0.21], [0.34, 0.72, 0.22], [0.8, 0.84, 0.19]]
    .flatMap(([x, y, s], i) => slice(r, W * x, H * y, Math.min(W, H) * s, 9 + (i % 2))),
  tomato: (r, W, H) => [
    { ...herbSprig(r, W * 0.95, H * 0.98, -118, H * 0.75, -8), back: true },
    ...[[0.32, 0.3, 0.24], [0.7, 0.54, 0.22], [0.3, 0.78, 0.2]].flatMap(([x, y, s]) => tomato(r, W * x, H * y, Math.min(W, H) * s)),
  ],
  parcel: (r, W, H) => {
    const m = Math.min(W, H);
    const [w, h] = [m * 0.74, m * 0.6];
    const [x, y] = [W / 2 - w / 2, H * 0.6 - h / 2];
    const [cx, cy] = [x + w * 0.42, y + h * 0.5];
    return [
      { fill: `M${n(x)} ${n(y)}h${n(w)}v${n(h)}h${n(-w)}Z`, o: 0.42 },
      { fill: `M${n(x)} ${n(y)}h${n(w)}v${n(h * 0.17)}L${n(x + w * 0.62)} ${n(y + h * 0.1)}L${n(x)} ${n(y + h * 0.22)}Z`, o: 0.22 },
      { line: `M${n(cx)} ${n(y)}v${n(h)}M${n(x)} ${n(cy)}h${n(w)}M${n(cx + 7)} ${n(y)}v${n(h)}M${n(x)} ${n(cy + 7)}h${n(w)}`, lw: m * 0.005, o: 0.95 },
      lavenderStem(r, cx - w * 0.3, cy + h * 0.42, -58, m * 0.92, 5),
      lavenderStem(r, cx - w * 0.24, cy + h * 0.46, -66, m * 0.98, 6),
      { ...rosemarySprig(r, cx - w * 0.34, cy + h * 0.34, -50, m * 0.74, 5), back: true },
      { line: `M${n(cx)} ${n(cy)}q${n(w * 0.22)} ${n(-h * 0.24)} ${n(w * 0.22)} ${n(h * 0.02)}t${n(-w * 0.22)} ${n(-h * 0.02)}q${n(-w * 0.22)} ${n(-h * 0.24)} ${n(-w * 0.22)} ${n(h * 0.02)}t${n(w * 0.22)} ${n(-h * 0.02)}`, lw: m * 0.008, o: 1 },
    ];
  },
  seedlings: (r, W, H) => {
    const out = [];
    for (let row = 0; row < 3; row++) {
      const y = H * (0.36 + row * 0.27);
      const count = Math.round(W / (150 - row * 6));
      for (let i = 0; i < count; i++) {
        const x = (W * (i + 0.5 + (row % 2) * 0.3)) / count + (r() - 0.5) * 24;
        const h = H * (0.11 + r() * 0.07);
        const s = stem(x, y, -90, h, (r() - 0.5) * 18);
        const [px, py] = s.p(1);
        const l = h * 0.62;
        out.push({ fill: leaf(px, py, -28 + r() * 12, l, l * 0.36) + leaf(px, py, -152 - r() * 12, l, l * 0.36) + (r() > 0.4 ? leaf(px, py, -90, l * 0.55, l * 0.18) : ''), line: s.d, lw: 4, back: row === 0 });
      }
      out.push({ line: `M0 ${n(y)}Q${n(W * 0.5)} ${n(y + (r() - 0.5) * 26)} ${W} ${n(y)}`, lw: 2.5, o: 0.6 });
    }
    return out;
  },
};
function leafy(x, y, a, l) {
  const [vx, vy] = at(x, y, a, l * 0.9);
  return { fill: leaf(x, y, a, l, l * 0.4), vein: `M${n(x)} ${n(y)}L${n(vx)} ${n(vy)}`, vw: l * 0.012, o: 0.8 };
}

export default function Photogram({ plant, tone = 'lavender', seed = 1, ratio = [4, 5] }) {
  const id = useId().replace(/[^a-zA-Z0-9]/g, '');
  const H = 1000;
  const W = Math.round((H * ratio[0]) / ratio[1]);
  const shapes = useMemo(() => scenes[plant](rng(seed), W, H), [plant, seed, W]);
  const t = TONES[tone];
  const draw = (s, i) => (
    <g key={i} opacity={s.o ?? 0.84}>
      {s.line && <path d={s.line} fill="none" stroke={t.ink} strokeWidth={s.lw} strokeLinecap="round" />}
      {s.fill && <path d={s.fill} fill={t.ink} />}
      {s.cut && <path d={s.cut} fill={t.vein} />}
      {s.vein && <path d={s.vein} fill="none" stroke={t.vein} strokeWidth={s.vw} />}
    </g>
  );
  return (
    <svg className="j-print" viewBox={`0 0 ${W} ${H}`} preserveAspectRatio="xMidYMid slice" aria-hidden="true">
      <defs>
        <radialGradient id={`g${id}`} cx="46%" cy="42%" r="78%">
          <stop offset="0.35" stopColor={t.ground} />
          <stop offset="1" stopColor={t.edge} />
        </radialGradient>
        <filter id={`b${id}`} x="-10%" y="-10%" width="120%" height="120%"><feGaussianBlur stdDeviation="5" /></filter>
      </defs>
      <rect width={W} height={H} fill={`url(#g${id})`} />
      <g className="j-print-ink">
        <g opacity="0.5" filter={`url(#b${id})`}>{shapes.filter((s) => s.back).map(draw)}</g>
        {shapes.filter((s) => !s.back).map(draw)}
      </g>
    </svg>
  );
}
