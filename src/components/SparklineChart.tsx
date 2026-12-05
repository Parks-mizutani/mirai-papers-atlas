import React, { useId, useMemo } from 'react';
import type { ForecastIndicator } from '../types/forecast';
import {
  buildLinePath,
  buildUncertaintyBandPath,
  computeChartBounds,
  formatAxisNumber,
  resolveSeriesColor,
  resolveSeriesDashed,
  resolveStrokeWidth,
  scaleX,
  scaleY,
} from '../utils/chartUtils';

interface SparklineChartProps {
  indicator: ForecastIndicator;
  compact?: boolean;
  variant?: 'card' | 'compact' | 'spotlight';
}

export const SparklineChart: React.FC<SparklineChartProps> = ({
  indicator,
  compact = false,
  variant,
}) => {
  const uid = useId().replace(/:/g, '');
  const resolvedVariant = variant ?? (compact ? 'compact' : 'card');
  const isCompact = resolvedVariant === 'compact';
  const isSpotlight = resolvedVariant === 'spotlight';

  const width = isCompact ? 220 : isSpotlight ? 480 : 360;
  const height = isCompact ? 64 : isSpotlight ? 204 : 156;
  const pad = isCompact
    ? { top: 8, right: 10, bottom: 16, left: 8 }
    : isSpotlight
      ? { top: 22, right: 22, bottom: 26, left: 52 }
      : { top: 18, right: 18, bottom: 24, left: 46 };

  const plotW = width - pad.left - pad.right;
  const plotH = height - pad.top - pad.bottom;

  const bounds = useMemo(
    () =>
      computeChartBounds(indicator.series, {
        logScale: Boolean(indicator.logScale),
        includeBands: true,
        desiredYTicks: isSpotlight ? 4 : 3,
        desiredXTicks: isSpotlight ? 4 : 3,
      }),
    [indicator.series, indicator.logScale, isSpotlight],
  );

  const mapX = (yr: number) => scaleX(yr, bounds.minYear, bounds.maxYear, pad.left, plotW);
  const mapY = (val: number) =>
    scaleY(val, bounds.minY, bounds.maxY, pad.top, plotH, bounds.effectiveLogScale);

  const showForecastDivider =
    indicator.forecastStartYear > bounds.minYear && indicator.forecastStartYear < bounds.maxYear;
  const forecastX = mapX(indicator.forecastStartYear);
  const forecastRegionW = Math.max(0, pad.left + plotW - forecastX);

  // Zero-collision rule: only display forecastStartYear X-axis label when >= 38px from both ends
  const canShowForecastYearLabel =
    !isCompact &&
    showForecastDivider &&
    forecastX - pad.left >= 38 &&
    pad.left + plotW - forecastX >= 38;

  // Show subtle FUTURE / 検証 micro-tag inside forecast zone when width > 55px
  const canShowForecastTag = !isCompact && showForecastDivider && forecastRegionW > 55;

  const crossesZero = !bounds.effectiveLogScale && bounds.minY < 0 && bounds.maxY > 0;
  const zeroY = crossesZero ? mapY(0) : null;

  // Order: non-historical first, historical on top for crisp visual reading
  const orderedSeries = useMemo(() => {
    const nonHist = indicator.series.filter((s) => s.kind !== 'historical');
    const hist = indicator.series.filter((s) => s.kind === 'historical');
    return [...nonHist, ...hist];
  }, [indicator.series]);

  const yAxisTicks = useMemo(() => {
    const targetCount = isSpotlight ? 4 : 3;
    if (bounds.yTicks.length <= targetCount) return bounds.yTicks;
    if (targetCount === 4) {
      const lastIdx = bounds.yTicks.length - 1;
      const i1 = Math.round(lastIdx / 3);
      const i2 = Math.round((lastIdx * 2) / 3);
      return Array.from(new Set([bounds.yTicks[0], bounds.yTicks[i1], bounds.yTicks[i2], bounds.yTicks[lastIdx]]));
    }
    const first = bounds.yTicks[0];
    const last = bounds.yTicks[bounds.yTicks.length - 1];
    const mid = bounds.yTicks[Math.floor(bounds.yTicks.length / 2)];
    return [first, mid, last];
  }, [bounds.yTicks, isSpotlight]);

  const hatchId = `forecast-hatch-${uid}`;

  return (
    <div className="relative w-full select-none">
      {!isCompact && bounds.effectiveLogScale && (
        <span className="pointer-events-none absolute top-0.5 right-1.5 z-10 rounded border border-[#E4DFD3] bg-white/95 px-1.5 py-0.5 font-tabular text-[8.5px] font-semibold tracking-wider text-[#57534E]">
          LOG
        </span>
      )}
      <svg
        viewBox={`0 0 ${width} ${height}`}
        className="block w-full overflow-visible"
        role="img"
        aria-label={`${indicator.title} の推移グラフ`}
      >
        <defs>
          <pattern
            id={hatchId}
            width="6"
            height="6"
            patternUnits="userSpaceOnUse"
            patternTransform="rotate(45)"
          >
            <line x1="0" y1="0" x2="0" y2="6" stroke="#12161D" strokeOpacity="0.045" strokeWidth="1" />
          </pattern>
        </defs>

        {/* Subtle forecast region tint + archival hatch */}
        {showForecastDivider && (
          <g>
            <rect
              x={forecastX}
              y={pad.top}
              width={forecastRegionW}
              height={plotH}
              fill={indicator.hasRetrospective ? '#FEF9EE' : '#F3F6FB'}
              opacity={0.85}
            />
            {!isCompact && (
              <rect
                x={forecastX}
                y={pad.top}
                width={forecastRegionW}
                height={plotH}
                fill={`url(#${hatchId})`}
              />
            )}
          </g>
        )}

        {/* Horizontal gridlines & Y labels */}
        {!isCompact &&
          yAxisTicks.map((tick, idx) => {
            const y = mapY(tick);
            if (!Number.isFinite(y)) return null;
            return (
              <g key={`${tick}-${idx}`}>
                <line
                  x1={pad.left}
                  x2={pad.left + plotW}
                  y1={y}
                  y2={y}
                  stroke={idx === 0 ? '#D8D1C2' : '#E7E2D6'}
                  strokeWidth={idx === 0 ? 1 : 0.8}
                  strokeDasharray={idx === 0 ? undefined : '2 2.5'}
                />
                <text
                  x={pad.left - 7}
                  y={y + 3}
                  textAnchor="end"
                  className={`fill-[#78716C] font-tabular ${isSpotlight ? 'text-[10.5px]' : 'text-[9.5px]'}`}
                >
                  {formatAxisNumber(tick, bounds.effectiveLogScale)}
                </text>
              </g>
            );
          })}

        {/* Zero baseline when domain crosses zero */}
        {zeroY !== null && Number.isFinite(zeroY) && (
          <line
            x1={pad.left}
            x2={pad.left + plotW}
            y1={zeroY}
            y2={zeroY}
            stroke="#78716C"
            strokeWidth={0.9}
          />
        )}

        {/* Forecast start vertical divider */}
        {showForecastDivider && (
          <g>
            <line
              x1={forecastX}
              x2={forecastX}
              y1={pad.top}
              y2={pad.top + plotH}
              stroke="#8C8577"
              strokeWidth={1}
              strokeDasharray="3 3"
            />
            {canShowForecastTag && (
              <text
                x={forecastX + 6}
                y={pad.top + 10}
                textAnchor="start"
                className={`font-tabular font-semibold tracking-wider ${
                  indicator.hasRetrospective ? 'fill-[#B45309]/80' : 'fill-[#475569]/75'
                } ${isSpotlight ? 'text-[9px]' : 'text-[8px]'}`}
              >
                {indicator.hasRetrospective ? '検証・予測 →' : 'FUTURE →'}
              </text>
            )}
            {canShowForecastYearLabel && (
              <text
                x={forecastX}
                y={pad.top + plotH + (isSpotlight ? 16 : 15)}
                textAnchor="middle"
                className={`fill-[#57534E] font-tabular font-semibold ${
                  isSpotlight ? 'text-[10.5px]' : 'text-[9.5px]'
                }`}
              >
                {indicator.forecastStartYear}
              </text>
            )}
          </g>
        )}

        {/* Uncertainty bands */}
        {orderedSeries.map((s) => {
          const bandPath = buildUncertaintyBandPath(
            s.points,
            mapX,
            mapY,
            bounds.minY,
            bounds.effectiveLogScale,
          );
          if (!bandPath) return null;
          const color = resolveSeriesColor(s);
          return (
            <path
              key={`band-${s.id}`}
              d={bandPath}
              fill={color}
              fillOpacity={isSpotlight ? 0.14 : 0.12}
              stroke="none"
            />
          );
        })}

        {/* Series lines & terminal halo markers */}
        {orderedSeries.map((s) => {
          const linePath = buildLinePath(s.points, mapX, mapY, bounds.effectiveLogScale);
          if (!linePath) return null;
          const color = resolveSeriesColor(s);
          const dashed = resolveSeriesDashed(s);
          const baseWidth = resolveStrokeWidth(s, isCompact);
          const strokeWidth = isSpotlight ? baseWidth + 0.25 : baseWidth;

          const validPts = [...s.points]
            .filter(
              (p) =>
                Number.isFinite(p.year) &&
                Number.isFinite(p.value) &&
                (!bounds.effectiveLogScale || p.value > 0),
            )
            .sort((a, b) => a.year - b.year);
          const lastPt = validPts[validPts.length - 1];

          return (
            <g key={`line-${s.id}`}>
              <path
                d={linePath}
                fill="none"
                stroke={color}
                strokeWidth={strokeWidth}
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeDasharray={dashed ? (isCompact ? '3 2.5' : isSpotlight ? '5.5 3.5' : '4.5 3') : undefined}
              />
              {lastPt && !isCompact && (
                <circle
                  cx={mapX(lastPt.year)}
                  cy={mapY(lastPt.value)}
                  r={isSpotlight ? 3.5 : s.kind === 'historical' ? 2.8 : 2.6}
                  fill={color}
                  stroke="#FFFFFF"
                  strokeWidth={isSpotlight ? 1.8 : 1.5}
                />
              )}
            </g>
          );
        })}

        {/* Start and end year axis labels */}
        <text
          x={pad.left}
          y={pad.top + plotH + (isCompact ? 12 : isSpotlight ? 16 : 15)}
          textAnchor="start"
          className={`fill-[#78716C] font-tabular ${isSpotlight ? 'text-[10.5px]' : 'text-[9.5px]'}`}
        >
          {bounds.minYear}
        </text>
        <text
          x={pad.left + plotW}
          y={pad.top + plotH + (isCompact ? 12 : isSpotlight ? 16 : 15)}
          textAnchor="end"
          className={`fill-[#12161D] font-tabular font-semibold ${
            isSpotlight ? 'text-[10.5px]' : 'text-[9.5px]'
          }`}
        >
          {bounds.maxYear}
        </text>
      </svg>
    </div>
  );
};
