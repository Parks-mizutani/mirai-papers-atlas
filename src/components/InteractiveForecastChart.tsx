import React, { useEffect, useMemo, useRef, useState } from 'react';
import { Eye, EyeOff } from 'lucide-react';
import type { ForecastIndicator } from '../types/forecast';
import {
  buildLinePath,
  buildUncertaintyBandPath,
  canUseLogScale,
  computeChartBounds,
  formatAxisNumber,
  formatTooltipValue,
  getSeriesValueAtYear,
  hasAnyUncertaintyBounds,
  resolveSeriesColor,
  resolveSeriesDashed,
  resolveStrokeWidth,
  scaleX,
  scaleY,
} from '../utils/chartUtils';

interface InteractiveForecastChartProps {
  indicator: ForecastIndicator;
}

export const InteractiveForecastChart: React.FC<InteractiveForecastChartProps> = ({ indicator }) => {
  const containerRef = useRef<HTMLDivElement | null>(null);
  const [containerWidth, setContainerWidth] = useState<number>(720);

  // Interactive controls state (reset when indicator changes)
  const [hiddenSeriesIds, setHiddenSeriesIds] = useState<Set<string>>(new Set());
  const [hoveredSeriesId, setHoveredSeriesId] = useState<string | null>(null);
  const [showBands, setShowBands] = useState<boolean>(true);
  const [useLogScale, setUseLogScale] = useState<boolean>(Boolean(indicator.logScale));
  const [hoveredYear, setHoveredYear] = useState<number | null>(null);

  useEffect(() => {
    setHiddenSeriesIds(new Set());
    setHoveredSeriesId(null);
    setShowBands(true);
    setUseLogScale(Boolean(indicator.logScale));
    setHoveredYear(null);
  }, [indicator.id, indicator.logScale]);

  useEffect(() => {
    const el = containerRef.current;
    if (!el) return;
    const updateWidth = () => {
      const next = Math.max(280, Math.floor(el.getBoundingClientRect().width));
      setContainerWidth(next);
    };
    updateWidth();
    const observer = new ResizeObserver(updateWidth);
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  const visibleSeries = useMemo(
    () => indicator.series.filter((s) => !hiddenSeriesIds.has(s.id)),
    [indicator.series, hiddenSeriesIds],
  );

  const logAllowed = useMemo(() => canUseLogScale(visibleSeries), [visibleSeries]);
  const bandsAvailable = useMemo(
    () => hasAnyUncertaintyBounds(indicator.series),
    [indicator.series],
  );

  const effectiveRequestedLog = useLogScale && logAllowed;

  const bounds = useMemo(
    () =>
      computeChartBounds(visibleSeries.length > 0 ? visibleSeries : indicator.series, {
        logScale: effectiveRequestedLog,
        includeBands: showBands,
        desiredYTicks: 6,
        desiredXTicks: containerWidth < 520 ? 4 : 7,
      }),
    [visibleSeries, indicator.series, effectiveRequestedLog, showBands, containerWidth],
  );

  const chartHeight = containerWidth < 520 ? 296 : 368;
  const pad = {
    top: 36,
    right: 24,
    bottom: 42,
    left: containerWidth < 520 ? 52 : 66,
  };
  const plotW = Math.max(120, containerWidth - pad.left - pad.right);
  const plotH = chartHeight - pad.top - pad.bottom;

  const mapX = (yr: number) => scaleX(yr, bounds.minYear, bounds.maxYear, pad.left, plotW);
  const mapY = (val: number) =>
    scaleY(val, bounds.minY, bounds.maxY, pad.top, plotH, bounds.effectiveLogScale);

  // Deduplicate / space out X ticks so labels never collide even on narrow viewports
  const safeXTicks = useMemo(() => {
    const minGapPx = containerWidth < 520 ? 48 : 46;
    const kept: number[] = [];
    let lastX = -Infinity;
    for (const yr of bounds.xTicks) {
      const x = scaleX(yr, bounds.minYear, bounds.maxYear, pad.left, plotW);
      if (x - lastX >= minGapPx) {
        kept.push(yr);
        lastX = x;
      }
    }
    return kept;
  }, [bounds.xTicks, bounds.minYear, bounds.maxYear, pad.left, plotW, containerWidth]);

  // Unique sorted years across visible series for crisp hover snapping
  const allSnapYears = useMemo(() => {
    const yearSet = new Set<number>();
    for (const s of visibleSeries) {
      for (const p of s.points) {
        if (Number.isFinite(p.year) && Number.isFinite(p.value)) {
          if (!bounds.effectiveLogScale || p.value > 0) {
            yearSet.add(p.year);
          }
        }
      }
    }
    return Array.from(yearSet).sort((a, b) => a - b);
  }, [visibleSeries, bounds.effectiveLogScale]);

  const handlePointerMove = (clientX: number, svgEl: SVGSVGElement | null) => {
    if (!svgEl || allSnapYears.length === 0) return;
    const rect = svgEl.getBoundingClientRect();
    const relX = clientX - rect.left;
    if (relX < pad.left - 12 || relX > pad.left + plotW + 12) {
      setHoveredYear(null);
      return;
    }

    const clampedX = Math.max(pad.left, Math.min(pad.left + plotW, relX));
    const approxYear =
      bounds.minYear + ((clampedX - pad.left) / plotW) * (bounds.maxYear - bounds.minYear);

    let nearest = allSnapYears[0];
    let minDist = Math.abs(approxYear - nearest);
    for (let i = 1; i < allSnapYears.length; i++) {
      const dist = Math.abs(approxYear - allSnapYears[i]);
      if (dist < minDist) {
        minDist = dist;
        nearest = allSnapYears[i];
      }
    }
    setHoveredYear(nearest);
  };

  const toggleSeries = (id: string) => {
    setHiddenSeriesIds((prev) => {
      const next = new Set(prev);
      if (next.has(id)) {
        next.delete(id);
      } else {
        if (indicator.series.length - next.size <= 1) return prev;
        next.add(id);
      }
      return next;
    });
  };

  const hoveredPoints = useMemo(() => {
    if (hoveredYear === null) return [];
    return visibleSeries
      .map((s) => getSeriesValueAtYear(s, hoveredYear, bounds.effectiveLogScale))
      .filter((item): item is NonNullable<typeof item> => item !== null)
      .sort((a, b) => b.value - a.value);
  }, [hoveredYear, visibleSeries, bounds.effectiveLogScale]);

  const orderedVisibleSeries = useMemo(() => {
    const nonHist = visibleSeries.filter((s) => s.kind !== 'historical');
    const hist = visibleSeries.filter((s) => s.kind === 'historical');
    const base = [...nonHist, ...hist];
    if (hoveredSeriesId) {
      const others = base.filter((s) => s.id !== hoveredSeriesId);
      const focused = base.filter((s) => s.id === hoveredSeriesId);
      return [...others, ...focused];
    }
    return base;
  }, [visibleSeries, hoveredSeriesId]);

  const showForecastDivider =
    indicator.forecastStartYear >= bounds.minYear &&
    indicator.forecastStartYear <= bounds.maxYear;
  const forecastX = mapX(indicator.forecastStartYear);
  const forecastRegionW = Math.max(0, pad.left + plotW - forecastX);
  const historicalRegionW = Math.max(0, forecastX - pad.left);

  const crossesZero = !bounds.effectiveLogScale && bounds.minY < 0 && bounds.maxY > 0;
  const zeroY = crossesZero ? mapY(0) : null;

  const hoverX = hoveredYear !== null ? mapX(hoveredYear) : null;
  const tooltipWidth = containerWidth < 520 ? 256 : 296;
  const tooltipOnLeft = hoverX !== null && hoverX > pad.left + plotW * 0.54;

  const dividerLabelText = indicator.hasRetrospective
    ? `${indicator.forecastStartYear}年〜検証・予測`
    : `${indicator.forecastStartYear}年〜将来予測`;
  const dividerLabelWidth = 128;
  const dividerLabelX = Math.min(
    pad.left + plotW - dividerLabelWidth,
    Math.max(pad.left, forecastX - dividerLabelWidth / 2),
  );

  return (
    <div className="rounded-2xl border border-[#c3d2ea] bg-white p-5 sm:p-6">
      {/* Chart Controls Bar */}
      <div className="mb-5 flex flex-wrap items-center justify-between gap-3 border-b border-[#dce6f4] pb-4">
        <div className="flex flex-wrap items-baseline gap-1.5 text-xs">
          <span className="font-semibold text-[#0a1a38]">{indicator.yAxisLabel}</span>
          <span className="font-tabular text-[11px] text-[#6f87ad]">({indicator.unit})</span>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          {bandsAvailable && (
            <button
              type="button"
              onClick={() => setShowBands((v) => !v)}
              aria-pressed={showBands}
              className={`rounded-lg border px-3 py-1.5 text-xs font-semibold transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-[#3d7be0] ${
                showBands
                  ? 'border-[#0a1a38] bg-[#0a1a38] text-white'
                  : 'border-[#c3d2ea] bg-white text-[#4b5e80] hover:border-[#0a1a38] hover:text-[#0a1a38]'
              }`}
            >
              不確実性バンド
            </button>
          )}

          <div
            className="inline-flex rounded-lg border border-[#c3d2ea] bg-[#f2f6fc] p-0.5 text-xs"
            role="group"
            aria-label="Y軸スケール切替"
          >
            <button
              type="button"
              onClick={() => setUseLogScale(false)}
              className={`rounded-md px-3 py-1 font-semibold transition-colors ${
                !bounds.effectiveLogScale
                  ? 'bg-white text-[#0a1a38]'
                  : 'text-[#4b5e80] hover:text-[#0a1a38]'
              }`}
            >
              線形
            </button>
            <button
              type="button"
              disabled={!logAllowed}
              onClick={() => setUseLogScale(true)}
              title={
                logAllowed
                  ? '対数スケールに切り替え'
                  : '0以下の値を含むため対数スケールは使用できません'
              }
              className={`rounded-md px-3 py-1 font-semibold transition-colors ${
                bounds.effectiveLogScale
                  ? 'bg-white text-[#0a1a38]'
                  : logAllowed
                    ? 'text-[#4b5e80] hover:text-[#0a1a38]'
                    : 'cursor-not-allowed text-[#c3d2ea]'
              }`}
            >
              対数
            </button>
          </div>
        </div>
      </div>

      {/* Main Responsive SVG Chart */}
      <div ref={containerRef} className="relative w-full select-none">
        <svg
          width={containerWidth}
          height={chartHeight}
          className="block w-full touch-pan-y"
          onMouseMove={(e) => handlePointerMove(e.clientX, e.currentTarget)}
          onMouseLeave={() => setHoveredYear(null)}
          onTouchMove={(e) => {
            if (e.touches.length > 0) {
              handlePointerMove(e.touches[0].clientX, e.currentTarget);
            }
          }}
          onTouchEnd={() => setHoveredYear(null)}
          role="img"
          aria-label={`${indicator.title}のインタラクティブ予測グラフ`}
        >
          {/* Forecast region subtle flat tint */}
          {showForecastDivider && (
            <rect
              x={forecastX}
              y={pad.top}
              width={forecastRegionW}
              height={plotH}
              fill="#f2f6fc"
            />
          )}

          {/* Subtle retrospective label on historical validation region when space permits */}
          {indicator.hasRetrospective && showForecastDivider && historicalRegionW >= 150 && (
            <g className="pointer-events-none">
              <rect
                x={pad.left + 8}
                y={pad.top + 8}
                width={116}
                height={20}
                rx={6}
                fill="#ffffff"
                stroke="#c3d2ea"
                strokeWidth={0.9}
              />
              <text
                x={pad.left + 66}
                y={pad.top + 21.5}
                textAnchor="middle"
                className="fill-[#4b5e80] text-[10px] font-semibold"
              >
                過去予測の検証期間
              </text>
            </g>
          )}

          {/* Horizontal gridlines and Y axis labels */}
          {bounds.yTicks.map((tick, idx) => {
            const y = mapY(tick);
            if (!Number.isFinite(y)) return null;
            return (
              <g key={`y-${tick}-${idx}`}>
                <line
                  x1={pad.left}
                  x2={pad.left + plotW}
                  y1={y}
                  y2={y}
                  stroke={idx === 0 ? '#c3d2ea' : '#dce6f4'}
                  strokeWidth={1}
                  strokeDasharray={idx === 0 ? undefined : '3 3'}
                />
                <text
                  x={pad.left - 10}
                  y={y + 4}
                  textAnchor="end"
                  className="fill-[#6f87ad] font-tabular text-[11px]"
                >
                  {formatAxisNumber(tick, bounds.effectiveLogScale)}
                </text>
              </g>
            );
          })}

          {/* Zero baseline if crossing zero */}
          {zeroY !== null && Number.isFinite(zeroY) && (
            <line
              x1={pad.left}
              x2={pad.left + plotW}
              y1={zeroY}
              y2={zeroY}
              stroke="#4b5e80"
              strokeWidth={1.1}
            />
          )}

          {/* X Axis line & collision-free ticks */}
          <line
            x1={pad.left}
            x2={pad.left + plotW}
            y1={pad.top + plotH}
            y2={pad.top + plotH}
            stroke="#c3d2ea"
            strokeWidth={1}
          />
          {safeXTicks.map((yr) => {
            const x = mapX(yr);
            return (
              <g key={`x-${yr}`}>
                <line
                  x1={x}
                  x2={x}
                  y1={pad.top + plotH}
                  y2={pad.top + plotH + 5}
                  stroke="#c3d2ea"
                  strokeWidth={1}
                />
                <text
                  x={x}
                  y={pad.top + plotH + 20}
                  textAnchor="middle"
                  className="fill-[#4b5e80] font-tabular text-[11px]"
                >
                  {yr}
                </text>
              </g>
            );
          })}

          {/* Forecast start vertical divider + restrained rectangular label */}
          {showForecastDivider && (
            <g>
              <line
                x1={forecastX}
                x2={forecastX}
                y1={pad.top - 5}
                y2={pad.top + plotH}
                stroke="#6f87ad"
                strokeWidth={1.15}
                strokeDasharray="4 4"
              />
              <rect
                x={dividerLabelX}
                y={pad.top - 27}
                width={dividerLabelWidth}
                height={20}
                rx={6}
                fill="#f2f6fc"
                stroke="#c3d2ea"
                strokeWidth={0.9}
              />
              <text
                x={dividerLabelX + dividerLabelWidth / 2}
                y={pad.top - 13.5}
                textAnchor="middle"
                className="fill-[#0a1a38] text-[10px] font-semibold"
              >
                {dividerLabelText}
              </text>
            </g>
          )}

          {/* Uncertainty bands */}
          {showBands &&
            orderedVisibleSeries.map((s) => {
              const bandPath = buildUncertaintyBandPath(
                s.points,
                mapX,
                mapY,
                bounds.minY,
                bounds.effectiveLogScale,
              );
              if (!bandPath) return null;
              const color = resolveSeriesColor(s);
              const isDimmed = hoveredSeriesId !== null && hoveredSeriesId !== s.id;
              return (
                <path
                  key={`band-${s.id}`}
                  d={bandPath}
                  fill={color}
                  fillOpacity={isDimmed ? 0.04 : hoveredSeriesId === s.id ? 0.19 : 0.13}
                  stroke="none"
                  className="transition-opacity duration-150"
                />
              );
            })}

          {/* Lines & data points */}
          {orderedVisibleSeries.map((s) => {
            const path = buildLinePath(s.points, mapX, mapY, bounds.effectiveLogScale);
            if (!path) return null;
            const color = resolveSeriesColor(s);
            const dashed = resolveSeriesDashed(s);
            const baseWidth = resolveStrokeWidth(s, false);
            const isDimmed = hoveredSeriesId !== null && hoveredSeriesId !== s.id;
            const isFocused = hoveredSeriesId === s.id;
            const strokeWidth = isFocused ? baseWidth + 1 : baseWidth;

            const validPts = s.points.filter(
              (p) =>
                Number.isFinite(p.year) &&
                Number.isFinite(p.value) &&
                (!bounds.effectiveLogScale || p.value > 0),
            );

            return (
              <g
                key={`series-${s.id}`}
                style={{ opacity: isDimmed ? 0.22 : 1, transition: 'opacity 150ms ease' }}
              >
                <path
                  d={path}
                  fill="none"
                  stroke={color}
                  strokeWidth={strokeWidth}
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeDasharray={dashed ? '6 4' : undefined}
                />
                {validPts.length <= 22 &&
                  validPts.map((pt) => (
                    <circle
                      key={`${s.id}-${pt.year}`}
                      cx={mapX(pt.year)}
                      cy={mapY(pt.value)}
                      r={isFocused ? 3.2 : 2.5}
                      fill="#ffffff"
                      stroke={color}
                      strokeWidth={1.7}
                    />
                  ))}
              </g>
            );
          })}

          {/* Hover Crosshair & Active Point Highlights */}
          {hoveredYear !== null && hoverX !== null && (
            <g className="pointer-events-none">
              <line
                x1={hoverX}
                x2={hoverX}
                y1={pad.top}
                y2={pad.top + plotH}
                stroke="#0a1a38"
                strokeWidth={1}
                strokeOpacity={0.55}
                strokeDasharray="2.5 2.5"
              />
              {hoveredPoints.map((pt) => {
                const color = resolveSeriesColor(pt.series);
                const cy = mapY(pt.value);
                if (!Number.isFinite(cy)) return null;
                return (
                  <g key={`hover-dot-${pt.series.id}`}>
                    <circle cx={hoverX} cy={cy} r={7} fill={color} fillOpacity={0.18} />
                    <circle
                      cx={hoverX}
                      cy={cy}
                      r={4}
                      fill={pt.interpolated ? '#ffffff' : color}
                      stroke="#ffffff"
                      strokeWidth={1.5}
                    />
                    <circle
                      cx={hoverX}
                      cy={cy}
                      r={4}
                      fill="none"
                      stroke={color}
                      strokeWidth={1.7}
                    />
                  </g>
                );
              })}
            </g>
          )}
        </svg>

        {/* Solid AIDB Navy Floating Tooltip */}
        {hoveredYear !== null && hoverX !== null && hoveredPoints.length > 0 && (
          <div
            className="pointer-events-none absolute top-7 z-20 rounded-xl border border-[#16315e] bg-[#0a1a38] p-3.5 text-white"
            style={{
              width: `${tooltipWidth}px`,
              left: tooltipOnLeft
                ? `${Math.max(8, hoverX - tooltipWidth - 14)}px`
                : `${Math.min(containerWidth - tooltipWidth - 8, hoverX + 14)}px`,
            }}
          >
            <div className="mb-2.5 flex items-center justify-between border-b border-[#16315e] pb-2">
              <span className="font-tabular text-sm font-bold text-white">
                {hoveredYear}年
              </span>
              <span className="rounded-md bg-[#16315e] px-2 py-0.5 text-[10px] font-semibold text-[#c3d2ea]">
                {hoveredYear < indicator.forecastStartYear
                  ? indicator.hasRetrospective
                    ? '実績と過去予測の検証'
                    : '観測実績'
                  : '将来予測'}
              </span>
            </div>

            <div className="space-y-2">
              {hoveredPoints.map((pt) => {
                const color = resolveSeriesColor(pt.series);
                const dashed = resolveSeriesDashed(pt.series);
                return (
                  <div key={`tt-${pt.series.id}`} className="flex items-start justify-between gap-2.5">
                    <div className="flex min-w-0 items-center gap-2 pt-0.5">
                      <span
                        className="inline-block h-0 w-3.5 shrink-0"
                        style={{
                          borderTop: `2.2px ${dashed ? 'dashed' : 'solid'} ${
                            pt.series.kind === 'historical' ? '#ffffff' : color
                          }`,
                        }}
                      />
                      <span className="truncate text-[11px] leading-snug text-[#dce6f4]">
                        {pt.series.label}
                      </span>
                    </div>
                    <div className="shrink-0 text-right">
                      <div className="font-tabular text-xs font-bold text-white">
                        {formatTooltipValue(pt.value)}
                        <span className="ml-0.5 text-[10px] font-normal text-[#c3d2ea]">
                          {indicator.unit}
                        </span>
                        {pt.interpolated && (
                          <span className="ml-1 text-[9.5px] font-normal text-[#c3d2ea]">
                            (補間)
                          </span>
                        )}
                      </div>
                      {showBands &&
                        typeof pt.low === 'number' &&
                        typeof pt.high === 'number' && (
                          <div className="font-tabular text-[10px] text-[#c3d2ea]">
                            [{formatTooltipValue(pt.low)}–{formatTooltipValue(pt.high)}]
                          </div>
                        )}
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        )}
      </div>

      {/* Interactive Series Toggle Legend */}
      <div className="mt-5 border-t border-[#dce6f4] pt-4">
        <div className="mb-3 flex flex-wrap items-center justify-between gap-2 text-[11.5px] text-[#6f87ad]">
          <span>表示系列の切り替え（クリックで表示切替、ホバーで強調）</span>
          <span>実線は実績、破線は予測</span>
        </div>
        <div className="flex flex-wrap gap-2">
          {indicator.series.map((s) => {
            const isHidden = hiddenSeriesIds.has(s.id);
            const isHovered = hoveredSeriesId === s.id;
            const color = resolveSeriesColor(s);
            const dashed = resolveSeriesDashed(s);
            return (
              <button
                key={`legend-${s.id}`}
                type="button"
                onClick={() => toggleSeries(s.id)}
                onMouseEnter={() => {
                  if (!isHidden) setHoveredSeriesId(s.id);
                }}
                onMouseLeave={() => setHoveredSeriesId((cur) => (cur === s.id ? null : cur))}
                className={`inline-flex items-center gap-2 rounded-lg border px-3 py-1.5 text-xs transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-[#3d7be0] ${
                  isHidden
                    ? 'border-[#dce6f4] bg-[#f2f6fc] text-[#6f87ad] line-through'
                    : isHovered
                      ? 'border-[#3d7be0] bg-[#f2f6fc] text-[#0a1a38]'
                      : 'border-[#c3d2ea] bg-white text-[#0a1a38] hover:border-[#0a1a38]'
                }`}
              >
                <svg width="20" height="8" viewBox="0 0 20 8" className="shrink-0" aria-hidden="true">
                  <line
                    x1="1"
                    y1="4"
                    x2="19"
                    y2="4"
                    stroke={isHidden ? '#c3d2ea' : color}
                    strokeWidth="2.4"
                    strokeLinecap="round"
                    strokeDasharray={dashed ? '4 3' : undefined}
                  />
                  {!dashed && (
                    <circle cx="10" cy="4" r="2.1" fill={isHidden ? '#c3d2ea' : color} />
                  )}
                </svg>
                <span className="max-w-[260px] truncate font-medium">{s.label}</span>
                {isHidden ? (
                  <EyeOff className="h-3.5 w-3.5 shrink-0 text-[#6f87ad]" />
                ) : (
                  <Eye className="h-3.5 w-3.5 shrink-0 text-[#6f87ad]" />
                )}
              </button>
            );
          })}
        </div>
      </div>
    </div>
  );
};
