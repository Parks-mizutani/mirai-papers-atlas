import React, { useEffect, useId, useMemo, useRef, useState } from 'react';
import { Eye, EyeOff, Layers, Scale } from 'lucide-react';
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
  const uid = useId().replace(/:/g, '');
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

  const chartHeight = containerWidth < 520 ? 292 : 364;
  const pad = {
    top: 34,
    right: 26,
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
    const minGapPx = containerWidth < 520 ? 48 : 44;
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
    // Bring hovered legend series to top of z-order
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
  const tooltipWidth = containerWidth < 520 ? 252 : 292;
  const tooltipOnLeft = hoverX !== null && hoverX > pad.left + plotW * 0.54;

  const hatchId = `detail-hatch-${uid}`;
  const dividerPillText = indicator.hasRetrospective
    ? `${indicator.forecastStartYear}年〜 検証・将来予測`
    : `${indicator.forecastStartYear}年〜 将来予測ゾーン`;
  const dividerPillWidth = indicator.hasRetrospective ? 136 : 138;
  const dividerPillX = Math.min(
    pad.left + plotW - dividerPillWidth,
    Math.max(pad.left, forecastX - dividerPillWidth / 2),
  );

  return (
    <div className="rounded-xl border border-[#E4DFD3] bg-white p-4 shadow-[0_6px_22px_-16px_rgba(18,22,29,0.16)] sm:p-5">
      {/* Chart Controls Bar */}
      <div className="mb-4 flex flex-wrap items-center justify-between gap-2.5 border-b border-[#EFECE3] pb-3.5">
        <div className="flex flex-wrap items-baseline gap-1.5 text-xs">
          <span className="font-semibold text-[#12161D]">{indicator.yAxisLabel}</span>
          <span className="font-tabular text-[11px] text-[#78716C]">({indicator.unit})</span>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          {bandsAvailable && (
            <button
              type="button"
              onClick={() => setShowBands((v) => !v)}
              className={`inline-flex items-center gap-1.5 rounded-md border px-2.5 py-1 text-xs font-medium transition-colors ${
                showBands
                  ? 'border-[#1D4ED8]/35 bg-[#EDF3FE] text-[#1E40AF]'
                  : 'border-[#DDD6C7] bg-white text-[#6B7280] hover:border-[#BDB5A4] hover:text-[#12161D]'
              }`}
            >
              <Layers className="h-3.5 w-3.5" />
              不確実性バンド
            </button>
          )}

          <div
            className="inline-flex rounded-md border border-[#DDD6C7] bg-[#F6F4EE] p-0.5 text-xs"
            role="group"
            aria-label="Y軸スケール切替"
          >
            <button
              type="button"
              onClick={() => setUseLogScale(false)}
              className={`rounded px-2.5 py-0.5 font-medium transition-colors ${
                !bounds.effectiveLogScale
                  ? 'bg-white text-[#12161D] shadow-2xs'
                  : 'text-[#6B7280] hover:text-[#12161D]'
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
              className={`inline-flex items-center gap-1 rounded px-2.5 py-0.5 font-medium transition-colors ${
                bounds.effectiveLogScale
                  ? 'bg-white text-[#12161D] shadow-2xs'
                  : logAllowed
                    ? 'text-[#6B7280] hover:text-[#12161D]'
                    : 'cursor-not-allowed text-[#C9C1B0]'
              }`}
            >
              <Scale className="h-3 w-3" />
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
          aria-label={`${indicator.title} のインタラクティブ予測グラフ`}
        >
          <defs>
            <pattern
              id={hatchId}
              width="7"
              height="7"
              patternUnits="userSpaceOnUse"
              patternTransform="rotate(45)"
            >
              <line x1="0" y1="0" x2="0" y2="7" stroke="#12161D" strokeOpacity="0.04" strokeWidth="1" />
            </pattern>
          </defs>

          {/* Forecast area subtle shading + archival hatch */}
          {showForecastDivider && (
            <g>
              <rect
                x={forecastX}
                y={pad.top}
                width={forecastRegionW}
                height={plotH}
                fill={indicator.hasRetrospective ? '#FEF9EE' : '#F4F7FC'}
              />
              <rect
                x={forecastX}
                y={pad.top}
                width={forecastRegionW}
                height={plotH}
                fill={`url(#${hatchId})`}
              />
            </g>
          )}

          {/* Subtle retrospective badge on historical validation region when space permits */}
          {indicator.hasRetrospective && showForecastDivider && historicalRegionW >= 150 && (
            <g className="pointer-events-none">
              <rect
                x={pad.left + 8}
                y={pad.top + 8}
                width={118}
                height={19}
                rx={4}
                fill="#FDF4E7"
                stroke="#E9CA96"
                strokeWidth={0.75}
              />
              <text
                x={pad.left + 67}
                y={pad.top + 21}
                textAnchor="middle"
                className="fill-[#92400E] text-[9.5px] font-semibold"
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
                  stroke={idx === 0 ? '#D2CBB9' : '#EAE5D9'}
                  strokeWidth={1}
                  strokeDasharray={idx === 0 ? undefined : '3 3'}
                />
                <text
                  x={pad.left - 10}
                  y={y + 4}
                  textAnchor="end"
                  className="fill-[#78716C] font-tabular text-[11px]"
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
              stroke="#57534E"
              strokeWidth={1.15}
            />
          )}

          {/* X Axis line & collision-free ticks */}
          <line
            x1={pad.left}
            x2={pad.left + plotW}
            y1={pad.top + plotH}
            y2={pad.top + plotH}
            stroke="#C9C1B0"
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
                  stroke="#9E9583"
                  strokeWidth={1}
                />
                <text
                  x={x}
                  y={pad.top + plotH + 20}
                  textAnchor="middle"
                  className="fill-[#57534E] font-tabular text-[11px]"
                >
                  {yr}
                </text>
              </g>
            );
          })}

          {/* Forecast start marker line + pill badge */}
          {showForecastDivider && (
            <g>
              <line
                x1={forecastX}
                x2={forecastX}
                y1={pad.top - 5}
                y2={pad.top + plotH}
                stroke="#64748B"
                strokeWidth={1.2}
                strokeDasharray="4 4"
              />
              <rect
                x={dividerPillX}
                y={pad.top - 26}
                width={dividerPillWidth}
                height={19}
                rx={9.5}
                fill={indicator.hasRetrospective ? '#FDF4E7' : '#FAF8F3'}
                stroke={indicator.hasRetrospective ? '#DFC79C' : '#D2CBB9'}
                strokeWidth={0.9}
              />
              <text
                x={dividerPillX + dividerPillWidth / 2}
                y={pad.top - 13}
                textAnchor="middle"
                className={`text-[10px] font-semibold ${
                  indicator.hasRetrospective ? 'fill-[#92400E]' : 'fill-[#12161D]'
                }`}
              >
                {dividerPillText}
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
                  fillOpacity={isDimmed ? 0.04 : hoveredSeriesId === s.id ? 0.2 : 0.14}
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
                      fill="#FFFFFF"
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
                stroke="#12161D"
                strokeWidth={1}
                strokeOpacity={0.5}
                strokeDasharray="2 2"
              />
              {hoveredPoints.map((pt) => {
                const color = resolveSeriesColor(pt.series);
                const cy = mapY(pt.value);
                if (!Number.isFinite(cy)) return null;
                return (
                  <g key={`hover-dot-${pt.series.id}`}>
                    <circle cx={hoverX} cy={cy} r={7} fill={color} fillOpacity={0.2} />
                    <circle
                      cx={hoverX}
                      cy={cy}
                      r={4}
                      fill={pt.interpolated ? '#FFFFFF' : color}
                      stroke="#FFFFFF"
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

        {/* Dark-Ink Editorial Floating Tooltip Card */}
        {hoveredYear !== null && hoverX !== null && hoveredPoints.length > 0 && (
          <div
            className="pointer-events-none absolute top-7 z-20 rounded-xl border border-white/12 bg-[#12161D]/96 p-3.5 text-[#F6F4EE] shadow-[0_18px_40px_-12px_rgba(18,22,29,0.55)] backdrop-blur-sm"
            style={{
              width: `${tooltipWidth}px`,
              left: tooltipOnLeft
                ? `${Math.max(8, hoverX - tooltipWidth - 14)}px`
                : `${Math.min(containerWidth - tooltipWidth - 8, hoverX + 14)}px`,
            }}
          >
            <div className="mb-2.5 flex items-center justify-between border-b border-white/12 pb-2">
              <span className="font-tabular text-sm font-bold text-white">
                {hoveredYear}年
              </span>
              <span
                className={`rounded-full px-2 py-0.5 text-[10px] font-semibold ${
                  hoveredYear < indicator.forecastStartYear
                    ? 'bg-white/12 text-[#E5E7EB]'
                    : 'bg-[#3B82F6]/25 text-[#93C5FD]'
                }`}
              >
                {hoveredYear < indicator.forecastStartYear
                  ? indicator.hasRetrospective
                    ? '実績・過去予測検証'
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
                        className="h-2 w-2 shrink-0 rounded-full ring-1 ring-white/25"
                        style={{
                          backgroundColor: dashed ? 'transparent' : color,
                          border: dashed ? `2px solid ${color}` : undefined,
                        }}
                      />
                      <span className="truncate text-[11px] leading-snug text-[#D6D3CD]">
                        {pt.series.label}
                      </span>
                    </div>
                    <div className="shrink-0 text-right">
                      <div className="font-tabular text-xs font-bold text-white">
                        {formatTooltipValue(pt.value)}
                        <span className="ml-0.5 text-[10px] font-normal text-[#A8A29E]">
                          {indicator.unit}
                        </span>
                        {pt.interpolated && (
                          <span className="ml-1 text-[9px] font-normal text-[#A8A29E]">
                            (補間)
                          </span>
                        )}
                      </div>
                      {showBands &&
                        typeof pt.low === 'number' &&
                        typeof pt.high === 'number' && (
                          <div className="font-tabular text-[10px] text-[#A8A29E]">
                            [{formatTooltipValue(pt.low)} – {formatTooltipValue(pt.high)}]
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

      {/* Interactive Series Toggle Legend with Solid/Dashed Swatch + Hover Emphasis */}
      <div className="mt-4 border-t border-[#EFECE3] pt-3.5">
        <div className="mb-2.5 flex flex-wrap items-center justify-between gap-2 text-[11px] text-[#78716C]">
          <span>表示系列の切り替え（クリックでON / OFF・ホバーで強調）</span>
          <span className="font-tabular text-[10.5px]">実線＝実績 / 破線＝予測</span>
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
                className={`inline-flex items-center gap-2 rounded-full border px-3 py-1.5 text-xs transition-all ${
                  isHidden
                    ? 'border-[#E4DFD3] bg-[#FAF8F3] text-[#9A9284] line-through decoration-[#C9C1B0] opacity-75 hover:opacity-100'
                    : isHovered
                      ? 'border-[#12161D] bg-[#FAF8F3] text-[#12161D] shadow-2xs'
                      : 'border-[#DDD6C7] bg-white text-[#12161D] hover:border-[#9E9583]'
                }`}
              >
                <svg width="20" height="8" viewBox="0 0 20 8" className="shrink-0" aria-hidden="true">
                  <line
                    x1="1"
                    y1="4"
                    x2="19"
                    y2="4"
                    stroke={isHidden ? '#C9C1B0' : color}
                    strokeWidth="2.4"
                    strokeLinecap="round"
                    strokeDasharray={dashed ? '4 3' : undefined}
                  />
                  {!dashed && (
                    <circle cx="10" cy="4" r="2.1" fill={isHidden ? '#C9C1B0' : color} />
                  )}
                </svg>
                <span className="max-w-[260px] truncate font-medium">{s.label}</span>
                {isHidden ? (
                  <EyeOff className="h-3 w-3 shrink-0 text-[#9A9284]" />
                ) : (
                  <Eye className="h-3 w-3 shrink-0 text-[#8C8577]" />
                )}
              </button>
            );
          })}
        </div>
      </div>
    </div>
  );
};
