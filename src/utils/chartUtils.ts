import type { DataPoint, ForecastSeries } from '../types/forecast';

export interface SeriesStyleMeta {
  color: string;
  labelJa: string;
  defaultDashed: boolean;
  strokeWidth: number;
}

export const SERIES_KIND_META: Record<ForecastSeries['kind'], SeriesStyleMeta> = {
  historical: {
    color: '#1E293B',
    labelJa: '実績データ',
    defaultDashed: false,
    strokeWidth: 2.3,
  },
  baseline: {
    color: '#2563EB',
    labelJa: 'ベースライン予測',
    defaultDashed: true,
    strokeWidth: 2.1,
  },
  alternative_paper: {
    color: '#D97706',
    labelJa: '別論文モデル',
    defaultDashed: true,
    strokeWidth: 2.1,
  },
  optimistic: {
    color: '#059669',
    labelJa: '楽観・低排出シナリオ',
    defaultDashed: true,
    strokeWidth: 1.9,
  },
  pessimistic: {
    color: '#DC2626',
    labelJa: '悲観・高排出シナリオ',
    defaultDashed: true,
    strokeWidth: 1.9,
  },
};

export function resolveSeriesColor(series: ForecastSeries): string {
  return series.color || SERIES_KIND_META[series.kind].color;
}

export function resolveSeriesDashed(series: ForecastSeries): boolean {
  if (typeof series.dashed === 'boolean') return series.dashed;
  return SERIES_KIND_META[series.kind].defaultDashed;
}

export function resolveStrokeWidth(series: ForecastSeries, compact = false): number {
  const base = SERIES_KIND_META[series.kind].strokeWidth;
  return compact ? Math.max(1.4, base - 0.5) : base;
}

/**
 * Checks whether log scale is mathematically valid for the given series.
 * Returns true if there is at least one finite point and all plotted `value`s are strictly > 0.
 */
export function canUseLogScale(seriesList: ForecastSeries[]): boolean {
  let count = 0;
  for (const s of seriesList) {
    for (const p of s.points) {
      if (!Number.isFinite(p.value)) continue;
      count++;
      if (p.value <= 0) return false;
    }
  }
  return count > 0;
}

/**
 * Checks whether any series in the list carries uncertainty bounds (low/high).
 */
export function hasAnyUncertaintyBounds(seriesList: ForecastSeries[]): boolean {
  return seriesList.some((s) =>
    s.points.some(
      (p) =>
        (typeof p.low === 'number' && Number.isFinite(p.low)) ||
        (typeof p.high === 'number' && Number.isFinite(p.high)),
    ),
  );
}

/**
 * Cleanly formats numbers for chart axes (compact) and tooltips (exact).
 */
export function formatAxisNumber(val: number, logScale = false): string {
  if (!Number.isFinite(val)) return '—';
  const abs = Math.abs(val);

  if (abs === 0) return '0';

  // Scientific notation for very large or tiny log values (e.g., FLOPs 1e25)
  if (abs >= 1e9 || (abs > 0 && abs < 1e-3)) {
    const exp = Math.floor(Math.log10(abs));
    const mantissa = val / Math.pow(10, exp);
    if (Math.abs(mantissa - 1) < 0.05) {
      return `10^${exp}`;
    }
    return `${mantissa.toFixed(1)}e${exp}`;
  }

  if (abs >= 1e6) {
    const m = val / 1e6;
    return `${Number.isInteger(m) ? m : m.toFixed(1)}M`;
  }

  if (abs >= 1e4) {
    const k = val / 1e3;
    return `${Number.isInteger(k) ? k : k.toFixed(0)}k`;
  }

  if (logScale && abs >= 1) {
    return val.toLocaleString('en-US', { maximumFractionDigits: 1 });
  }

  if (abs >= 100) {
    return val.toLocaleString('en-US', { maximumFractionDigits: 0 });
  }

  if (abs >= 10) {
    return val.toLocaleString('en-US', { maximumFractionDigits: 1 });
  }

  if (abs >= 1) {
    return val.toLocaleString('en-US', { maximumFractionDigits: 2 });
  }

  return val.toLocaleString('en-US', { maximumFractionDigits: 3 });
}

export function formatTooltipValue(val: number): string {
  if (!Number.isFinite(val)) return '—';
  const abs = Math.abs(val);
  if (abs === 0) return '0';

  if (abs >= 1e9 || (abs > 0 && abs < 1e-3)) {
    const exp = Math.floor(Math.log10(abs));
    const mantissa = val / Math.pow(10, exp);
    return `${mantissa.toFixed(2)} × 10^${exp}`;
  }

  if (abs >= 1000) {
    return val.toLocaleString('en-US', { maximumFractionDigits: 1 });
  }
  if (abs >= 100) {
    return val.toLocaleString('en-US', { maximumFractionDigits: 1 });
  }
  if (abs >= 10) {
    return val.toLocaleString('en-US', { maximumFractionDigits: 2 });
  }
  return val.toLocaleString('en-US', { maximumFractionDigits: 2 });
}

export interface ChartBounds {
  minYear: number;
  maxYear: number;
  minY: number;
  maxY: number;
  yTicks: number[];
  xTicks: number[];
  effectiveLogScale: boolean;
}

function niceNum(range: number, round: boolean): number {
  if (range <= 0 || !Number.isFinite(range)) return 1;
  const exponent = Math.floor(Math.log10(range));
  const fraction = range / Math.pow(10, exponent);
  let niceFraction: number;

  if (round) {
    if (fraction < 1.5) niceFraction = 1;
    else if (fraction < 3) niceFraction = 2;
    else if (fraction < 7) niceFraction = 5;
    else niceFraction = 10;
  } else {
    if (fraction <= 1) niceFraction = 1;
    else if (fraction <= 2) niceFraction = 2;
    else if (fraction <= 5) niceFraction = 5;
    else niceFraction = 10;
  }

  return niceFraction * Math.pow(10, exponent);
}

export function computeChartBounds(
  seriesList: ForecastSeries[],
  options: {
    logScale: boolean;
    includeBands: boolean;
    desiredYTicks?: number;
    desiredXTicks?: number;
  },
): ChartBounds {
  const { includeBands, desiredYTicks = 5, desiredXTicks = 6 } = options;

  let minYear = Infinity;
  let maxYear = -Infinity;

  const positiveValues: number[] = [];
  const allValues: number[] = [];

  for (const s of seriesList) {
    for (const p of s.points) {
      if (!Number.isFinite(p.year) || !Number.isFinite(p.value)) continue;
      if (p.year < minYear) minYear = p.year;
      if (p.year > maxYear) maxYear = p.year;

      allValues.push(p.value);
      if (p.value > 0) positiveValues.push(p.value);

      if (includeBands) {
        if (typeof p.low === 'number' && Number.isFinite(p.low)) {
          allValues.push(p.low);
          if (p.low > 0) positiveValues.push(p.low);
        }
        if (typeof p.high === 'number' && Number.isFinite(p.high)) {
          allValues.push(p.high);
          if (p.high > 0) positiveValues.push(p.high);
        }
      }
    }
  }

  if (!Number.isFinite(minYear) || !Number.isFinite(maxYear)) {
    return {
      minYear: 2000,
      maxYear: 2050,
      minY: 0,
      maxY: 100,
      yTicks: [0, 25, 50, 75, 100],
      xTicks: [2000, 2025, 2050],
      effectiveLogScale: false,
    };
  }

  if (minYear === maxYear) {
    minYear -= 5;
    maxYear += 5;
  }

  const effectiveLogScale = options.logScale && positiveValues.length > 0;

  let minY: number;
  let maxY: number;
  let yTicks: number[];

  if (effectiveLogScale) {
    const rawMin = Math.min(...positiveValues);
    const rawMax = Math.max(...positiveValues);
    const minExp = Math.floor(Math.log10(rawMin));
    const maxExp = Math.ceil(Math.log10(rawMax));
    const safeMaxExp = maxExp === minExp ? minExp + 1 : maxExp;

    minY = Math.pow(10, minExp);
    maxY = Math.pow(10, safeMaxExp);

    const span = safeMaxExp - minExp;
    const step = span <= 5 ? 1 : Math.ceil(span / 5);
    yTicks = [];
    for (let e = minExp; e <= safeMaxExp; e += step) {
      yTicks.push(Math.pow(10, e));
    }
    if (yTicks[yTicks.length - 1] !== maxY) {
      yTicks.push(maxY);
    }
  } else {
    let rawMin = allValues.length > 0 ? Math.min(...allValues) : 0;
    let rawMax = allValues.length > 0 ? Math.max(...allValues) : 100;

    if (rawMin === rawMax) {
      const pad = rawMin === 0 ? 1 : Math.abs(rawMin) * 0.2;
      rawMin -= pad;
      rawMax += pad;
    }

    // If all values are positive and reasonably close to zero, anchor at 0 for honest scale
    const shouldAnchorZero = rawMin > 0 && rawMin / rawMax < 0.35;
    const baseMin = shouldAnchorZero ? 0 : rawMin;
    const span = rawMax - baseMin;

    const niceRange = niceNum(span, false);
    const tickSpacing = niceNum(niceRange / Math.max(2, desiredYTicks - 1), true);

    minY = Math.floor(baseMin / tickSpacing) * tickSpacing;
    maxY = Math.ceil(rawMax / tickSpacing) * tickSpacing;

    // Avoid floating point drift
    yTicks = [];
    const maxLoop = 15;
    for (let i = 0; i <= maxLoop; i++) {
      const v = minY + i * tickSpacing;
      const rounded = Number(v.toPrecision(10));
      if (rounded > maxY + tickSpacing * 1e-6) break;
      yTicks.push(Math.abs(rounded) < 1e-10 ? 0 : rounded);
    }
  }

  // Compute crisp X ticks
  const yearSpan = maxYear - minYear;
  const xStep = niceNum(yearSpan / Math.max(2, desiredXTicks - 1), true);
  const cleanXStep = Math.max(1, Math.round(xStep));
  const xTicks: number[] = [];
  const firstTick = Math.ceil(minYear / cleanXStep) * cleanXStep;
  for (let y = firstTick; y <= maxYear; y += cleanXStep) {
    xTicks.push(y);
  }
  // Ensure bounds look informative if too few ticks
  if (xTicks.length < 2) {
    xTicks.length = 0;
    xTicks.push(minYear, maxYear);
  }

  return {
    minYear,
    maxYear,
    minY,
    maxY,
    yTicks,
    xTicks,
    effectiveLogScale,
  };
}

export function scaleX(year: number, minYear: number, maxYear: number, left: number, width: number): number {
  if (maxYear === minYear) return left + width / 2;
  return left + ((year - minYear) / (maxYear - minYear)) * width;
}

export function scaleY(
  value: number,
  minY: number,
  maxY: number,
  top: number,
  height: number,
  logScale: boolean,
): number {
  if (logScale) {
    const safeMin = Math.max(minY, 1e-12);
    const safeMax = Math.max(maxY, safeMin * 10);
    const safeVal = Math.max(value, safeMin);
    const logMin = Math.log10(safeMin);
    const logMax = Math.log10(safeMax);
    const ratio = (Math.log10(safeVal) - logMin) / (logMax - logMin);
    return top + height - Math.max(0, Math.min(1, ratio)) * height;
  }
  if (maxY === minY) return top + height / 2;
  const ratio = (value - minY) / (maxY - minY);
  return top + height - ratio * height;
}

export function buildLinePath(
  points: DataPoint[],
  mapX: (year: number) => number,
  mapY: (value: number) => number,
  logScale: boolean,
): string {
  const sorted = [...points]
    .filter((p) => Number.isFinite(p.year) && Number.isFinite(p.value) && (!logScale || p.value > 0))
    .sort((a, b) => a.year - b.year);

  if (sorted.length === 0) return '';

  return sorted
    .map((p, idx) => {
      const x = mapX(p.year);
      const y = mapY(p.value);
      return `${idx === 0 ? 'M' : 'L'} ${x.toFixed(2)} ${y.toFixed(2)}`;
    })
    .join(' ');
}

export function buildUncertaintyBandPath(
  points: DataPoint[],
  mapX: (year: number) => number,
  mapY: (value: number) => number,
  minY: number,
  logScale: boolean,
): string {
  const bandPoints = [...points]
    .filter(
      (p) =>
        Number.isFinite(p.year) &&
        typeof p.low === 'number' &&
        typeof p.high === 'number' &&
        Number.isFinite(p.low) &&
        Number.isFinite(p.high) &&
        (!logScale || p.high > 0),
    )
    .sort((a, b) => a.year - b.year);

  if (bandPoints.length < 2) return '';

  const clampLow = (v: number) => (logScale ? Math.max(v, minY) : v);

  const upper = bandPoints
    .map((p, idx) => {
      const x = mapX(p.year);
      const y = mapY(p.high!);
      return `${idx === 0 ? 'M' : 'L'} ${x.toFixed(2)} ${y.toFixed(2)}`;
    })
    .join(' ');

  const lower = [...bandPoints]
    .reverse()
    .map((p) => {
      const x = mapX(p.year);
      const y = mapY(clampLow(p.low!));
      return `L ${x.toFixed(2)} ${y.toFixed(2)}`;
    })
    .join(' ');

  return `${upper} ${lower} Z`;
}

export interface ResolvedSeriesPoint {
  series: ForecastSeries;
  value: number;
  low?: number;
  high?: number;
  interpolated: boolean;
  exactYear: number;
}

/**
 * Given a target year, finds either the exact data point or a clean linear/log interpolation
 * strictly within the series' observed [firstYear, lastYear] span.
 */
export function getSeriesValueAtYear(
  series: ForecastSeries,
  targetYear: number,
  logScale: boolean,
): ResolvedSeriesPoint | null {
  const sorted = [...series.points]
    .filter((p) => Number.isFinite(p.year) && Number.isFinite(p.value) && (!logScale || p.value > 0))
    .sort((a, b) => a.year - b.year);

  if (sorted.length === 0) return null;

  const exact = sorted.find((p) => p.year === targetYear);
  if (exact) {
    return {
      series,
      value: exact.value,
      low: exact.low,
      high: exact.high,
      interpolated: false,
      exactYear: exact.year,
    };
  }

  const first = sorted[0];
  const last = sorted[sorted.length - 1];
  if (targetYear < first.year || targetYear > last.year) {
    return null;
  }

  // Find bracketing points
  for (let i = 0; i < sorted.length - 1; i++) {
    const p0 = sorted[i];
    const p1 = sorted[i + 1];
    if (targetYear > p0.year && targetYear < p1.year) {
      const t = (targetYear - p0.year) / (p1.year - p0.year);
      const interp = (a: number, b: number) => {
        if (logScale && a > 0 && b > 0) {
          return Math.pow(10, Math.log10(a) + t * (Math.log10(b) - Math.log10(a)));
        }
        return a + t * (b - a);
      };

      const value = interp(p0.value, p1.value);
      const low =
        typeof p0.low === 'number' && typeof p1.low === 'number'
          ? interp(p0.low, p1.low)
          : undefined;
      const high =
        typeof p0.high === 'number' && typeof p1.high === 'number'
          ? interp(p0.high, p1.high)
          : undefined;

      return {
        series,
        value,
        low,
        high,
        interpolated: true,
        exactYear: targetYear,
      };
    }
  }

  return null;
}

/**
 * Extracts a short citation label (e.g. "The Lancet 2024") for card footer chips.
 */
export function formatVenueShort(venue: string, year: number): string {
  const cleaned = venue
    .replace(/\s*\(.*?\)\s*/g, ' ')
    .replace(/\s+/g, ' ')
    .trim();
  const short = cleaned.length > 26 ? `${cleaned.slice(0, 24)}…` : cleaned;
  return `${short} ${year}`;
}
