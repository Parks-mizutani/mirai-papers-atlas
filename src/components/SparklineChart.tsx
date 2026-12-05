import React, { useMemo } from 'react';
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
  const resolvedVariant = variant ?? (compact ? 'compact' : 'card');
  const isCompact = resolvedVariant === 'compact';
  const isSpotlight = resolvedVariant === 'spotlight';

  const width = isCompact ? 220 : isSpotlight ? 500 : 420;
  const height = isCompact ? 64 : isSpotlight ? 210 : 172;
  const pad = isCompact
    ? { top: 8, right: 10, bottom: 16, left: 8 }
    : isSpotlight
      ? { top: 22, right: 20, bottom: 26, left: 52 }
      : { top: 18, right: 18, bottom: 24, left: 48 };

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

  // Zero-collision rule: only display forecastStartYear X-axis label when >= 40px from both ends
  const canShowForecastYearLabel =
    !isCompact &&
    showForecastDivider &&
    forecastX - pad.left >= 40 &&
    pad.left + plotW - forecastX >= 40;

  // Show subtle forecast label inside forecast zone when width > 60px
  const canShowForecastTag = !isCompact && showForecastDivider && forecastRegionW > 60;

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
      return Array.from(
        new Set([bounds.yTicks[0], bounds.yTicks[i1], bounds.yTicks[i2], bounds.yTicks[lastIdx]]),
      );
    }
    const first = bounds.yTicks[0];
    const last = bounds.yTicks[bounds.yTicks.length - 1];
    const mid = bounds.yTicks[Math.floor(bounds.yTicks.length / 2)];
    return [first, mid, last];
  }, [bounds.yTicks, isSpotlight]);

  return (
    <div className="relative w-full select-none">
      {!isCompact && bounds.effectiveLogScale && (
        <span className="pointer-events-none absolute top-0.5 right-1 z-10 rounded-md border border-[#c3d2ea] bg-white px-1.5 py-0.5 font-tabular text-[9px] font-semibold tracking-wider text-[#4b5e80]">
          LOG
        </span>
      )}
      <svg
        viewBox={`0 0 ${width} ${height}`}
        className="block w-full overflow-visible"
        role="img"
        aria-label={`${indicator.title}の推移グラフ`}
      >
        {/* Clean flat AIDB subtle tint for forecast region */}
        {showForecastDivider && (
          <rect
            x={forecastX}
            y={pad.top}
            width={forecastRegionW}
            height={plotH}
            fill="#f2f6fc"
          />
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
                  stroke={idx === 0 ? '#c3d2ea' : '#dce6f4'}
                  strokeWidth={idx === 0 ? 1 : 0.85}
                  strokeDasharray={idx === 0 ? undefined : '2.5 2.5'}
                />
                <text
                  x={pad.left - 8}
                  y={y + 3.5}
                  textAnchor="end"
                  className={`fill-[#6f87ad] font-tabular ${isSpotlight ? 'text-[10.5px]' : 'text-[10px]'}`}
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
            stroke="#6f87ad"
            strokeWidth={0.95}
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
              stroke="#6f87ad"
              strokeWidth={1}
              strokeDasharray="3 3"
            />
            {canShowForecastTag && (
              <text
                x={forecastX + 6}
                y={pad.top + 11}
                textAnchor="start"
                className={`fill-[#4b5e80] font-medium ${isSpotlight ? 'text-[9.5px]' : 'text-[9px]'}`}
              >
                {indicator.hasRetrospective ? '検証・予測 →' : '将来予測 →'}
              </text>
            )}
            {canShowForecastYearLabel && (
              <text
                x={forecastX}
                y={pad.top + plotH + (isSpotlight ? 17 : 15)}
                textAnchor="middle"
                className={`fill-[#4b5e80] font-tabular font-semibold ${
                  isSpotlight ? 'text-[10.5px]' : 'text-[10px]'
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
              fillOpacity={isSpotlight ? 0.13 : 0.11}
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
          const strokeWidth = isSpotlight ? baseWidth + 0.2 : baseWidth;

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
                strokeDasharray={
                  dashed ? (isCompact ? '3 2.5' : isSpotlight ? '5.5 3.5' : '4.5 3') : undefined
                }
              />
              {lastPt && !isCompact && (
                <circle
                  cx={mapX(lastPt.year)}
                  cy={mapY(lastPt.value)}
                  r={isSpotlight ? 3.5 : s.kind === 'historical' ? 2.9 : 2.7}
                  fill={color}
                  stroke="#ffffff"
                  strokeWidth={1.6}
                />
              )}
            </g>
          );
        })}

        {/* Start and end year axis labels */}
        <text
          x={pad.left}
          y={pad.top + plotH + (isCompact ? 12 : isSpotlight ? 17 : 15)}
          textAnchor="start"
          className={`fill-[#6f87ad] font-tabular ${isSpotlight ? 'text-[10.5px]' : 'text-[10px]'}`}
        >
          {bounds.minYear}
        </text>
        <text
          x={pad.left + plotW}
          y={pad.top + plotH + (isCompact ? 12 : isSpotlight ? 17 : 15)}
          textAnchor="end"
          className={`fill-[#0a1a38] font-tabular font-semibold ${
            isSpotlight ? 'text-[10.5px]' : 'text-[10px]'
          }`}
        >
          {bounds.maxYear}
        </text>
      </svg>
    </div>
  );
};
