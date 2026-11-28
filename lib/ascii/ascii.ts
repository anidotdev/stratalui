/* Deterministic ASCII generators. Everything is computed at build time
   so the browser only receives text, never a per-frame loop. */

export const DENSITY = ' .:-=+*#%@';

export function hashString(value: string): number {
  let h = 2166136261;
  for (let i = 0; i < value.length; i++) {
    h ^= value.charCodeAt(i);
    h = Math.imul(h, 16777619);
  }
  return h >>> 0;
}

export function rng(seed: number): () => number {
  let state = seed >>> 0;
  return () => {
    state = (state + 0x6d2b79f5) | 0;
    let t = Math.imul(state ^ (state >>> 15), 1 | state);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

export function sparkline(series: number[], width?: number): string {
  if (!series.length) return '';
  let data = series;
  if (width && width > 0 && series.length > width) {
    data = Array.from({ length: width }, (_, i) => {
      const start = Math.floor((i * series.length) / width);
      const end = Math.max(start + 1, Math.floor(((i + 1) * series.length) / width));
      return series.slice(start, end).reduce((a, b) => a + b, 0) / (end - start);
    });
  }
  const min = Math.min(...data);
  const max = Math.max(...data);
  const span = max - min || 1;
  return data
    .map((value) => DENSITY[Math.round(((value - min) / span) * (DENSITY.length - 1))])
    .join('');
}

export function bar(value: number, max: number, width = 20, fill = '#', empty = '.'): string {
  const ratio = max > 0 ? Math.max(0, Math.min(1, value / max)) : 0;
  const filled = Math.round(ratio * width);
  return fill.repeat(filled) + empty.repeat(width - filled);
}

export type FieldShape = 'descent' | 'neuron' | 'wave' | 'rings';

export function asciiField(options: {
  shape?: FieldShape;
  cols?: number;
  rows?: number;
  seed?: number;
} = {}): string {
  const { shape = 'descent', cols = 64, rows = 20, seed = 7 } = options;
  const random = rng(seed);
  const lines: string[] = [];

  for (let y = 0; y < rows; y++) {
    let line = '';
    for (let x = 0; x < cols; x++) {
      const u = (x / Math.max(1, cols - 1)) * 2 - 1;
      const v = (y / Math.max(1, rows - 1)) * 2 - 1;
      let z = 0;

      if (shape === 'descent') {
        z = 1 - Math.min(1, Math.sqrt(u * u * 0.75 + v * v * 1.35) * 0.95);
      } else if (shape === 'wave') {
        z = 0.5 + 0.5 * Math.sin(u * 3.1 + v * 1.3) * Math.cos(v * 2.7 - u * 1.2);
      } else if (shape === 'rings') {
        z = 0.5 + 0.5 * Math.cos(Math.hypot(u, v) * 9);
      } else {
        const blobs = [
          { x: -0.55, y: -0.1, r: 0.55 },
          { x: 0.15, y: -0.55, r: 0.45 },
          { x: 0.5, y: 0.45, r: 0.6 },
          { x: -0.2, y: 0.55, r: 0.4 },
        ];
        z = Math.max(
          0,
          ...blobs.map((b) => 1 - Math.hypot(u - b.x, v - b.y) / b.r),
        );
      }

      z = Math.max(0, Math.min(1, z + (random() - 0.5) * 0.07));
      line += DENSITY[Math.round(z * (DENSITY.length - 1))];
    }
    lines.push(line);
  }

  return lines.join('\n');
}

export function avatarArt(seed: string, size = 9): string {
  const random = rng(hashString(seed));
  const half = Math.ceil(size / 2);
  const cells: boolean[][] = [];
  for (let y = 0; y < size; y++) {
    const row: boolean[] = [];
    for (let x = 0; x < half; x++) row.push(random() > 0.42);
    cells.push(row);
  }

  const lines: string[] = [];
  for (let y = 0; y < size; y++) {
    const fade = y / Math.max(1, size - 1);
    let line = '';
    for (let x = 0; x < size; x++) {
      const source = cells[y][x < half ? x : size - 1 - x];
      if (!source) {
        line += ' ';
        continue;
      }
      if (fade > 0.82) line += '.';
      else if (fade > 0.62) line += ':';
      else if (fade > 0.4) line += '+';
      else line += '#';
    }
    lines.push(line);
  }
  return lines.join('\n');
}

export interface RainColumn {
  glyphs: string;
  left: number;
  duration: number;
  delay: number;
  signal: boolean;
}

export function rainColumns(count = 28, seed = 3, height = 16): RainColumn[] {
  const random = rng(seed);
  const chars = '01<>/\\|_-+=*#%:.';
  const columns: RainColumn[] = [];

  for (let i = 0; i < count; i++) {
    let column = '';
    for (let j = 0; j < height; j++) {
      column += random() > 0.82 ? ' ' : chars[Math.floor(random() * chars.length)];
      column += '\n';
    }
    columns.push({
      glyphs: column + column,
      left: (i / count) * 100 + random() * 1.2,
      duration: 7 + random() * 9,
      delay: -random() * 14,
      signal: random() > 0.86,
    });
  }

  return columns;
}

export function rule(kind: 'line' | 'double' | 'dot' | 'density' = 'line', width = 160): string {
  if (kind === 'double') return '='.repeat(width);
  if (kind === 'dot') return '.'.repeat(width);
  if (kind === 'density') return '.:-=+*#%'.repeat(Math.ceil(width / 8)).slice(0, width);
  return '-'.repeat(width);
}

export type DiagramPreset = 'mlp' | 'pipeline' | 'descent' | 'attention';

const diagrams: Record<DiagramPreset, string> = {
  mlp: [
    '  input        hidden 1      hidden 2      output',
    '   o ----------- o ----------- o ----------- o',
    '   o ----------- o ----------- o',
    '   o ----------- o ----------- o ----------- o',
    '                 o                           o',
    '',
    '   3             4             4             2',
  ].join('\n'),
  pipeline: [
    '  text --> [tokenize] --> [embed] --> [attention] --> [mlp] --> logits',
    '             |              |             |              |',
    '           ids          vectors        context        scores',
    '',
    '  one pass, no hidden framework: every box is a function you can read.',
  ].join('\n'),
  descent: [
    '  loss',
    '   |*',
    '   | *',
    '   |  *',
    '   |   **',
    '   |     ***',
    '   |        ****',
    '   |            *******',
    '   +---------------------- step',
    '                  ^',
    '               minimum',
  ].join('\n'),
  attention: [
    '        q ---+',
    '             |',
    '             v',
    '  k --> [ q.k / sqrt(d) ] --> [softmax] --> [weighted sum of v] --> out',
    '             ^',
    '             |',
    '           mask',
  ].join('\n'),
};

export function asciiDiagram(preset: DiagramPreset = 'mlp'): string {
  return diagrams[preset];
}
