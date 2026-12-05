import React, { useMemo } from 'react';
import { ArrowUpRight } from 'lucide-react';
import type { ForecastIndicator } from '../types/forecast';
import { CATEGORY_MAP } from '../utils/categories';
import { SparklineChart } from './SparklineChart';

const PRESENT_YEAR = 2026;

interface TimelineMatrixViewProps {
  indicators: ForecastIndicator[];
  onSelect: (indicator: ForecastIndicator) => void;
}

export const TimelineMatrixView: React.FC<TimelineMatrixViewProps> = ({
  indicators,
  onSelect,
}) => {
  const globalSpan = useMemo(() => {
    let minY = 1970;
    let maxY = 2100;
    for (const ind of indicators) {
      if (ind.horizonYear > maxY) maxY = ind.horizonYear;
      for (const s of ind.series) {
        for (const p of s.points) {
          if (p.year < minY) minY = p.year;
          if (p.year > maxY) maxY = p.year;
        }
      }
    }
    return { minY: Math.floor(minY / 10) * 10, maxY: Math.ceil(maxY / 10) * 10 };
  }, [indicators]);

  const toPct = (year: number) => {
    const ratio = (year - globalSpan.minY) / Math.max(1, globalSpan.maxY - globalSpan.minY);
    return Math.max(0, Math.min(100, ratio * 100));
  };

  const presentPct = toPct(PRESENT_YEAR);

  const markerYears = useMemo(() => {
    const candidates = [1950, 1980, 2000, 2025, 2050, 2075, 2100, 2150];
    return candidates.filter((y) => y >= globalSpan.minY && y <= globalSpan.maxY);
  }, [globalSpan]);

  return (
    <div className="overflow-hidden rounded-2xl border border-[#c3d2ea] bg-white">
      {/* Matrix Header */}
      <div className="hidden grid-cols-[minmax(240px,1.55fr)_190px_minmax(220px,1.35fr)_165px_76px] items-center gap-4 border-b border-[#c3d2ea] bg-[#f2f6fc] px-6 py-3.5 text-xs font-semibold text-[#4b5e80] lg:grid">
        <div>指標と分野</div>
        <div>推移の概形</div>
        <div className="flex items-center justify-between gap-2">
          <span>実績と予測対象年</span>
          <span className="inline-flex items-center gap-1.5 font-tabular text-[11px] font-semibold text-[#7a5a00]">
            <span className="h-2.5 w-0.5 bg-[#e6a700]" />
            {PRESENT_YEAR}年現在
          </span>
        </div>
        <div className="text-right">代表推計</div>
        <div className="text-right">論文数</div>
      </div>

      {/* Rows */}
      <div className="divide-y divide-[#dce6f4]">
        {indicators.map((ind) => {
          const cat = CATEGORY_MAP[ind.category];
          const isSurveySelected = ind.tags.includes('アンケート選出');
          let indMinYear = ind.forecastStartYear;
          let indMaxYear = ind.horizonYear;
          for (const s of ind.series) {
            for (const p of s.points) {
              if (p.year < indMinYear) indMinYear = p.year;
              if (p.year > indMaxYear) indMaxYear = p.year;
            }
          }

          const histLeft = toPct(indMinYear);
          const splitPos = toPct(ind.forecastStartYear);
          const endPos = toPct(indMaxYear);

          return (
            <div
              key={ind.id}
              onClick={() => onSelect(ind)}
              role="button"
              tabIndex={0}
              onKeyDown={(e) => {
                if (e.key === 'Enter' || e.key === ' ') {
                  e.preventDefault();
                  onSelect(ind);
                }
              }}
              className="group grid cursor-pointer grid-cols-1 items-center gap-3.5 px-6 py-4.5 transition-colors hover:bg-[#f2f6fc] focus:outline-none focus-visible:bg-[#f2f6fc] lg:grid-cols-[minmax(240px,1.55fr)_190px_minmax(220px,1.35fr)_165px_76px] lg:gap-4"
            >
              {/* Col 1: Title & Unboxed Meta */}
              <div className="min-w-0">
                <div className="mb-1 flex flex-wrap items-center gap-x-2 gap-y-0.5 text-[11px] text-[#6f87ad]">
                  <span className="font-semibold text-[#0a1a38]">
                    {cat?.label ?? ind.categoryLabel}
                  </span>
                  {ind.hasRetrospective && (
                    <>
                      <span className="text-[#c3d2ea]" aria-hidden="true">
                        ·
                      </span>
                      <span>過去予測検証</span>
                    </>
                  )}
                  {ind.hasMultiPaperComparison && (
                    <>
                      <span className="text-[#c3d2ea]" aria-hidden="true">
                        ·
                      </span>
                      <span>複数論文</span>
                    </>
                  )}
                  {isSurveySelected && (
                    <>
                      <span className="text-[#c3d2ea]" aria-hidden="true">
                        ·
                      </span>
                      <span className="font-semibold text-[#7a5a00]">調査選出</span>
                    </>
                  )}
                </div>
                <div className="display-heading text-[15px] leading-snug font-bold text-[#0a1a38] transition-colors group-hover:text-[#3d7be0]">
                  {ind.title}
                </div>
                <div className="mt-0.5 line-clamp-1 text-xs text-[#4b5e80]">{ind.subtitle}</div>
              </div>

              {/* Col 2: Compact Sparkline */}
              <div className="hidden rounded-lg border border-[#dce6f4] bg-white px-2 py-1 lg:block">
                <SparklineChart indicator={ind} compact />
              </div>

              {/* Col 3: Temporal Horizon Bar */}
              <div>
                <div className="relative h-7 w-full rounded-lg border border-[#dce6f4] bg-[#f2f6fc]">
                  {markerYears.map((yr) => (
                    <span
                      key={yr}
                      className="absolute top-0 bottom-0 w-px bg-[#dce6f4]"
                      style={{ left: `${toPct(yr)}%` }}
                    />
                  ))}

                  {/* Present year vertical guide line */}
                  <span
                    className="pointer-events-none absolute top-0 bottom-0 z-10 w-[1.5px] bg-[#e6a700]"
                    style={{ left: `${presentPct}%` }}
                    title={`${PRESENT_YEAR}年現在`}
                  />

                  {/* Historical segment (AIDB Navy) */}
                  {splitPos > histLeft && (
                    <div
                      className="absolute top-2.5 h-2 rounded-l bg-[#0a1a38]"
                      style={{
                        left: `${histLeft}%`,
                        width: `${Math.max(1.2, splitPos - histLeft)}%`,
                      }}
                      title={`実績期間 ${indMinYear}–${ind.forecastStartYear}`}
                    />
                  )}

                  {/* Forecast segment (AIDB Accent Blue) */}
                  {endPos > splitPos && (
                    <div
                      className="absolute top-2.5 h-2 rounded-r bg-[#3d7be0]"
                      style={{
                        left: `${splitPos}%`,
                        width: `${Math.max(1.2, endPos - splitPos)}%`,
                      }}
                      title={`予測期間 ${ind.forecastStartYear}–${indMaxYear}`}
                    />
                  )}

                  {/* Split transition marker */}
                  <div
                    className="absolute top-2 z-10 h-3 w-1 rounded-sm bg-white ring-1 ring-[#0a1a38]"
                    style={{ left: `calc(${splitPos}% - 2px)` }}
                  />
                </div>
                <div className="mt-1 flex justify-between font-tabular text-[10.5px] text-[#6f87ad]">
                  <span>{indMinYear}</span>
                  <span className="font-semibold text-[#0a1a38]">
                    {ind.horizonYear}年まで
                  </span>
                </div>
              </div>

              {/* Col 4: Headline Stat */}
              <div className="flex items-baseline justify-between lg:block lg:text-right">
                <div className="font-tabular text-[11px] font-medium text-[#6f87ad]">
                  {ind.headlineStat.year}年
                </div>
                <div className="font-tabular text-[13.5px] font-bold text-[#0a1a38]">
                  {ind.headlineStat.valueText}
                </div>
              </div>

              {/* Col 5: Papers Count + Action */}
              <div className="flex items-center justify-between lg:justify-end lg:gap-1.5">
                <span className="font-tabular text-xs font-semibold text-[#4b5e80]">
                  {ind.papers.length}本
                </span>
                <ArrowUpRight className="h-4 w-4 text-[#6f87ad] transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-[#3d7be0]" />
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
};
