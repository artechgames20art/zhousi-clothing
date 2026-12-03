const NAMED: [string, string[]][] = [
  ['#ffffff', ['White']],
  ['#f5f5f5', ['Off White']],
  ['#eeeeee', ['Off White']],
  ['#e6e6e6', ['Light Grey']],
  ['#d9d9d9', ['Light Grey']],
  ['#c9c9c9', ['Grey']],
  ['#b5b5b5', ['Grey']],
  ['#a6a6a6', ['Grey']],
  ['#999999', ['Grey']],
  ['#808080', ['Grey']],
  ['#737373', ['Dark Grey']],
  ['#5c5c5c', ['Dark Grey']],
  ['#4a4a4a', ['Charcoal']],
  ['#333333', ['Charcoal']],
  ['#262626', ['Black']],
  ['#1a1a1a', ['Black']],
  ['#111111', ['Black']],
  ['#000000', ['Black']],
  ['#7f0000', ['Wine']],
  ['#8b0000', ['Wine']],
  ['#a00000', ['Red']],
  ['#c00000', ['Red']],
  ['#d11621', ['Red']],
  ['#e41f29', ['Red']],
  ['#f03a3a', ['Red']],
  ['#ff5e10', ['Orange']],
  ['#ff7f00', ['Orange']],
  ['#e08020', ['Orange']],
  ['#f2a93b', ['Yellow']],
  ['#ffd21f', ['Yellow']],
  ['#f3dc52', ['Yellow']],
  ['#d9c37a', ['Khaki']],
  ['#b89d64', ['Khaki']],
  ['#9c7c3c', ['Khaki']],
  ['#6b5a2f', ['Olive']],
  ['#7a8450', ['Olive']],
  ['#4f6b2a', ['Green']],
  ['#3f7a3f', ['Green']],
  ['#2f6b3a', ['Dark Green']],
  ['#1f4a2a', ['Dark Green']],
  ['#7ec8a9', ['Mint']],
  ['#9fd8c8', ['Mint']],
  ['#1e6b6b', ['Teal']],
  ['#3b7d8c', ['Teal']],
  ['#1d4f91', ['Blue']],
  ['#1e3a84', ['Navy']],
  ['#2547a8', ['Royal Blue']],
  ['#5b8dd6', ['Light Blue']],
  ['#a8c4e8', ['Light Blue']],
  ['#6b7fa3', ['Dusty Blue']],
  ['#8f9fb5', ['Dusty Blue']],
  ['#4a5a75', ['Slate Blue']],
  ['#2f3a52', ['Navy']],
  ['#6b4a7a', ['Purple']],
  ['#8e5aa8', ['Purple']],
  ['#5b3a8e', ['Purple']],
  ['#b48cd0', ['Lavender']],
  ['#d8b4e0', ['Lilac']],
  ['#f0a8c0', ['Pink']],
  ['#e8a0b4', ['Pink']],
  ['#d33568', ['Rose Red']],
  ['#e05a7a', ['Rose Red']],
  ['#c97b8c', ['Dusty Pink']],
  ['#e8c8c4', ['Blush']],
  ['#efd3c8', ['Blush']],
  ['#8b5a3c', ['Brown']],
  ['#a3703f', ['Brown']],
  ['#c08a5a', ['Tan']],
  ['#d9b48a', ['Beige']],
  ['#e8d8bc', ['Beige']],
  ['#f0e6d2', ['Cream']],
  ['#5b3a28', ['Coffee']],
  ['#6b4a37', ['Coffee']],
  ['#8a6a52', ['Light Brown']],
  ['#b9a893', ['Stone']],
];

function hexToRgb(hex: string): [number, number, number] {
  const h = hex.replace('#', '');
  return [
    parseInt(h.slice(0, 2), 16),
    parseInt(h.slice(2, 4), 16),
    parseInt(h.slice(4, 6), 16),
  ];
}

function distance(a: [number, number, number], b: [number, number, number]) {
  return Math.sqrt((a[0] - b[0]) ** 2 + (a[1] - b[1]) ** 2 + (a[2] - b[2]) ** 2);
}

/** Best-effort human name for a hex colour, using nearest known swatch. */
export function colorName(hex: string): string {
  const rgb = hexToRgb(hex);
  let best = '';
  let bestD = Infinity;
  for (const [known, names] of NAMED) {
    const d = distance(rgb, hexToRgb(known));
    if (d < bestD) {
      bestD = d;
      best = names[0];
    }
  }
  return bestD < 90 ? best : 'Assorted';
}
