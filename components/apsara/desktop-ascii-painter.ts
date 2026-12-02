// Port of InteractivePixelAsciiCanvas and _InteractivePixelAsciiPainter in
// Apsara-Agentic-Desktop/lib/ui/core/widgets/apsara_widgets.dart.
const SPARSE = ".:;,`~-_/\\|^";
const MEDIUM = "=+<>()[]{}?!*01abcdefx/\\:;";
const DENSE = "@%#&$!?{}[]<>=0179AFX~^*/\\";
const HOVER = "@%#&${}[]<>/\\=?!~^:;01afx*+|";
const BAYER = [
  [0, 8, 2, 10],
  [12, 4, 14, 6],
  [3, 11, 1, 9],
  [15, 7, 13, 5],
] as const;
const CELL_WIDTH = 11.5;
const CELL_HEIGHT = 15;
const [ZERO, ONE, THREE, FOUR, SIX] = [0, 1, 3, 4, 6].map(BigInt);
const COLUMN_HASH = BigInt(374761393);
const ROW_HASH = BigInt(668265263);
const HASH_MULTIPLIER = BigInt(1274126177);
const MIX_SHIFT = BigInt(13);
const FINAL_SHIFT = BigInt(16);
const GLYPHS = [...new Set(SPARSE + MEDIUM + DENSE + HOVER)];
const glyphIndices = new Map(GLYPHS.map((glyph, index) => [glyph, index]));
const pools = [SPARSE, MEDIUM, DENSE, HOVER].map((pool) =>
  [...pool].map((glyph) => glyphIndices.get(glyph)!),
);
const glyphCache = new Map<number, { sparse: number; medium: number; dense: number; hover: number; hue: number; gold: boolean; shimmers: boolean }>();

type Point = { x: number; y: number };
type TrailPoint = Point & { energy: number };

function clamp(value: number) {
  return Math.max(0, Math.min(1, value));
}

function smooth(value: number) {
  return value * value * (3 - 2 * value);
}

function cellPattern(column: number, row: number) {
  const key = row * 16384 + column;
  const cached = glyphCache.get(key);
  if (cached) return cached;

  // The Desktop VM hashes with signed 64-bit integers. Do it once per cell
  // so the glyph and color distribution match without BigInt in the ticker.
  let hash = (BigInt(column) * COLUMN_HASH) ^ (BigInt(row) * ROW_HASH);
  hash = BigInt.asIntN(64, (hash ^ (hash >> MIX_SHIFT)) * HASH_MULTIPLIER);
  hash ^= hash >> FINAL_SHIFT;
  if (hash < ZERO) hash = -hash;

  const index = (pool: string) => Number(hash % BigInt(pool.length));
  const pattern = {
    sparse: pools[0][index(SPARSE)],
    medium: pools[1][index(MEDIUM)],
    dense: pools[2][index(DENSE)],
    hover: index(HOVER),
    hue: hash % SIX === ONE ? 1 : 0,
    gold: hash % THREE === ZERO,
    shimmers: hash % FOUR === ZERO,
  };
  if (glyphCache.size >= 20000) glyphCache.clear();
  glyphCache.set(key, pattern);
  return pattern;
}

function buildGrid(width: number, height: number) {
  const columns = Math.ceil(width / CELL_WIDTH);
  const rows = Math.ceil(height / CELL_HEIGHT);
  const radiusX = Math.min(width * 0.36, 375);
  const radiusY = Math.min(height * 0.25, 165);
  const cells = Array.from({ length: columns * rows }, (_, index) => {
    const column = index % columns;
    const row = Math.floor(index / columns);
    const x = column * CELL_WIDTH;
    const y = row * CELL_HEIGHT;
    const cx = x + CELL_WIDTH / 2;
    const cy = y + CELL_HEIGHT / 2;
    const nx = cx / width;
    const ny = cy / height;
    const distance = Math.hypot((cx - width / 2) / radiusX, (cy - height / 2) / radiusY);

    return {
      x, y,
      wave1: nx * 5 + ny * 2.5,
      wave2: nx * 3 - ny * 4.6,
      wave3: (nx * 2.3 + ny * 3.5) * 2,
      bend: ny * 3.3,
      bias: 0.4 + ny ** 1.75 * 0.34 + (1 - ny) * 0.08 + Math.abs(nx - 0.5) * 0.40,
      sanctuary: smooth(clamp((distance - 0.72) / 0.62)),
      dither: (BAYER[row & 3][column & 3] / 16 - 0.5) * 0.14,
      ...cellPattern(column, row),
    };
  });

  return { columns, rows, cells, hover: new Float64Array(cells.length), painted: new Uint32Array(cells.length) };
}

function sampleHover(grid: ReturnType<typeof buildGrid>, point: Point, radius: number, strength: number) {
  const firstColumn = Math.max(0, Math.floor((point.x - radius) / CELL_WIDTH));
  const lastColumn = Math.min(grid.columns, Math.ceil((point.x + radius) / CELL_WIDTH));
  const firstRow = Math.max(0, Math.floor((point.y - radius) / CELL_HEIGHT));
  const lastRow = Math.min(grid.rows, Math.ceil((point.y + radius) / CELL_HEIGHT));
  for (let row = firstRow; row < lastRow; row++) {
    const dy = (row + 0.5) * CELL_HEIGHT - point.y;
    for (let column = firstColumn; column < lastColumn; column++) {
      const dx = (column + 0.5) * CELL_WIDTH - point.x;
      const squared = dx * dx + dy * dy;
      if (squared >= radius * radius) continue;
      const index = row * grid.columns + column;
      grid.hover[index] = Math.max(grid.hover[index], smooth(1 - Math.sqrt(squared) / radius) * strength);
    }
  }
}

export function attachDesktopAsciiPainter(canvas: HTMLCanvasElement, section: HTMLElement) {
  const context = canvas.getContext("2d");
  const atlas = document.createElement("canvas");
  const glyphContext = atlas.getContext("2d");
  if (!context || !glyphContext) return;

  const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)");
  const trail: TrailPoint[] = [];
  let target: Point | undefined;
  let pointer: Point | undefined;
  let presence = 0;
  let time = 0;
  let lastTime = 0;
  let frame = 0;
  let visible = false;
  let active = true;
  let dark = false;
  let tileWidth = 0;
  let tileHeight = 0;
  let colors: string[] = [];
  let grid: ReturnType<typeof buildGrid> | undefined;

  function draw() {
    if (!context || !grid) return;
    const { cells, hover, painted } = grid;
    const slowPhase = time * 0.26;
    const shimmerStep = Math.floor(time * 2.4);
    hover.fill(0);
    if (pointer && presence > 0.01) sampleHover(grid, pointer, 150, presence);
    for (const point of trail) sampleHover(grid, point, 104, point.energy * 0.72);

    for (let index = 0; index < cells.length; index++) {
      const cell = cells[index];
      const energy = hover[index] * (0.28 + 0.72 * cell.sanctuary);
      let glyph = 0;
      let hue = cell.hue;
      let opacity = 0;
      let tileOpacity = 0;

      if (energy >= 0.10) {
        const shift = energy > 0.65 && cell.shimmers ? shimmerStep : 0;
        glyph = pools[3][(cell.hover + shift) % HOVER.length];
        const band = Math.max(1, Math.min(16, Math.round(energy * 16))) / 16;
        opacity = (dark ? 0.14 + band * 0.66 : 0.12 + band * 0.58);
        if (energy > 0.28) tileOpacity = ((energy - 0.28) / 0.72) ** 2 * (dark ? 0.19 : 0.13);
      } else {
        const wave = Math.sin(cell.wave1 + slowPhase) * 0.32
          + Math.cos(cell.wave2 - slowPhase * 0.72) * 0.28
          + Math.sin(cell.wave3 + Math.cos(cell.bend + slowPhase * 0.5)) * 0.20;
        const field = wave * 0.5 + cell.bias;
        const density = clamp((field + cell.dither) * cell.sanctuary);
        if (density >= 0.22 || energy >= 0.06) {
          const strength = clamp((density - 0.22) / 0.78);
          const accent = hue !== 0 || cell.gold || field > 0.78;
          glyph = strength < 0.34 ? cell.sparse : strength < 0.68 ? cell.medium : cell.dense;
          const band = Math.max(1, Math.min(14, Math.round(strength * 14))) / 14;
          opacity = dark
            ? (accent ? 0.11 + band * 0.23 : 0.06 + band * 0.17)
            : (accent ? 0.13 + band * 0.25 : 0.08 + band * 0.19);
          if (!accent) hue = 2;
          if (strength > 0.84) tileOpacity = (strength - 0.84) / 0.16 * (dark ? 0.09 : 0.075);
        }
      }

      // A cell owns both its glyph and its highlight, so hover replaces the
      // ambient glyph. Skip identical cells and redraw only what has changed.
      const alpha = Math.round(opacity * 255);
      const tileAlpha = Math.round(tileOpacity * 255);
      const state = glyph | (hue << 6) | (alpha << 8) | (tileAlpha << 16);
      const signature = alpha ? state : 0;
      if (signature === painted[index]) continue;
      if (painted[index]) context.clearRect(cell.x, cell.y, CELL_WIDTH, CELL_HEIGHT);
      painted[index] = signature;
      if (!signature) continue;

      if (tileAlpha) {
        context.fillStyle = colors[cell.hue];
        context.globalAlpha = tileAlpha / 255;
        context.fillRect(cell.x + 1, cell.y + 1.5, CELL_WIDTH - 2, CELL_HEIGHT - 3);
      }

      context.globalAlpha = alpha / 255;
      context.drawImage(
        atlas, glyph * tileWidth, hue * tileHeight, tileWidth, tileHeight,
        cell.x, cell.y, CELL_WIDTH, CELL_HEIGHT,
      );
    }

    context.globalAlpha = 1;
  }

  function resize() {
    if (!active || !context || !glyphContext) return;
    const width = canvas.clientWidth;
    const height = canvas.clientHeight;
    if (!width || !height) return;

    const style = window.getComputedStyle(canvas);
    dark = style.colorScheme === "dark";
    colors = ["--brand-gold", "--brand-azure", "--ascii-ink"].map((name) => style.getPropertyValue(name).trim());
    const scale = Math.min(window.devicePixelRatio || 1, 2);
    canvas.width = Math.round(width * scale);
    canvas.height = Math.round(height * scale);
    context.setTransform(scale, 0, 0, scale, 0, 0);
    tileWidth = Math.ceil(CELL_WIDTH * scale);
    tileHeight = Math.ceil(CELL_HEIGHT * scale);
    atlas.width = tileWidth * GLYPHS.length;
    atlas.height = tileHeight * colors.length;
    glyphContext.font = `500 ${9 * scale}px ${style.getPropertyValue("--font-mono").trim() || "monospace"}`;
    glyphContext.textAlign = "center";
    glyphContext.textBaseline = "middle";

    for (const [row, color] of colors.entries()) {
      glyphContext.fillStyle = color;
      for (const [index, glyph] of GLYPHS.entries()) {
        glyphContext.fillText(glyph, tileWidth * (index + 0.5), tileHeight * (row + 0.5));
      }
    }

    grid = buildGrid(width, height);
    draw();
  }

  function tick(now: number) {
    if (!active) return;
    const delta = lastTime ? Math.max(0.001, Math.min((now - lastTime) / 1000, 0.05)) : 0.016;
    lastTime = now;
    time += delta;
    if (target) {
      pointer ??= { ...target };
      const follow = 1 - Math.exp(-delta * 18);
      pointer.x += (target.x - pointer.x) * follow;
      pointer.y += (target.y - pointer.y) * follow;
      presence = clamp(presence + delta * 5);
    } else {
      presence = clamp(presence - delta * 2.4);
      if (presence <= 0.005) pointer = undefined;
    }
    const decay = Math.exp(-delta * 2.1);
    for (let index = trail.length - 1; index >= 0; index--) {
      trail[index].energy *= decay;
      if (trail[index].energy <= 0.015) trail.splice(index, 1);
    }
    draw();
    frame = window.requestAnimationFrame(tick);
  }

  function motionAllowed() {
    return section.dataset.motionPaused !== "true" && !reducedMotion.matches;
  }

  function syncMotion() {
    if (!active) return;
    window.cancelAnimationFrame(frame);
    lastTime = 0;
    if (visible && !document.hidden && motionAllowed()) {
      frame = window.requestAnimationFrame(tick);
    } else {
      target = undefined;
      pointer = undefined;
      presence = 0;
      trail.length = 0;
      draw();
    }
  }

  function move(event: PointerEvent) {
    if (!motionAllowed() || event.pointerType === "touch") return;
    const bounds = canvas.getBoundingClientRect();
    target = { x: event.clientX - bounds.left, y: event.clientY - bounds.top };
    pointer ??= { ...target };
    const previous = trail.at(-1);
    if (previous && Math.hypot(target.x - previous.x, target.y - previous.y) < 10) {
      Object.assign(previous, target, { energy: 1 });
    } else {
      trail.push({ ...target, energy: 1 });
      if (trail.length > 22) trail.shift();
    }
  }

  function leave() {
    target = undefined;
  }

  const sizeObserver = new ResizeObserver(resize);
  const themeObserver = new MutationObserver(resize);
  const pauseObserver = new MutationObserver(syncMotion);
  const visibilityObserver = new IntersectionObserver(([entry]) => {
    visible = entry.isIntersecting;
    syncMotion();
  });

  resize();
  sizeObserver.observe(canvas);
  themeObserver.observe(document.documentElement, { attributes: true, attributeFilter: ["class"] });
  pauseObserver.observe(section, { attributes: true, attributeFilter: ["data-motion-paused"] });
  visibilityObserver.observe(section);
  document.fonts.addEventListener("loadingdone", resize);
  document.addEventListener("visibilitychange", syncMotion);
  reducedMotion.addEventListener("change", syncMotion);
  section.addEventListener("pointermove", move, { passive: true });
  section.addEventListener("pointerleave", leave);

  return () => {
    active = false;
    window.cancelAnimationFrame(frame);
    sizeObserver.disconnect();
    themeObserver.disconnect();
    pauseObserver.disconnect();
    visibilityObserver.disconnect();
    document.fonts.removeEventListener("loadingdone", resize);
    document.removeEventListener("visibilitychange", syncMotion);
    reducedMotion.removeEventListener("change", syncMotion);
    section.removeEventListener("pointermove", move);
    section.removeEventListener("pointerleave", leave);
  };
}
