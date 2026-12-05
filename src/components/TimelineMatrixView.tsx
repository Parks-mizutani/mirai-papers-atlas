import React, { useMemo } from 'react';
import { ArrowUpRight, GitCompare, History, Layers } from 'lucide-react';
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
    <div className="overflow-hidden rounded-xl border border-[#E4DFD3] bg-white shadow-[0_6px_20px_-14px_rgba(18,22,29,0.14)]">
      {/* Matrix Header */}
      <div className="hidden grid-cols-[minmax(250px,1.55fr)_190px_minmax(230px,1.35fr)_160px_84px] items-center gap-4 border-b border-[#DDD6C7] bg-[#FAF8F3] px-5 py-3 text-[11px] font-semibold tracking-wide text-[#78716C] uppercase lg:grid">
        <div>指標・分野</div>
        <div>トレンド概形</div>
        <div>
          <div className="flex items-center justify-between gap-2">
            <span>実績 〜 予測ホライズン</span>
            <span className="inline-flex items-center gap-1.5 font-tabular text-[10px] font-semibold text-[#B45309]">
              <span className="h-2 w-0.5 rounded-full bg-[#B45309]" />
              {PRESENT_YEAR} 現在
            </span>
          </div>
        </div>
        <div className="text-right">代表予測値</div>
        <div className="text-right">論文数</div>
      </div>

      {/* Rows */}
      <div className="divide-y divide-[#EFECE3]">
        {indicators.map((ind) => {
          const cat = CATEGORY_MAP[ind.category];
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
              className="group grid cursor-pointer grid-cols-1 items-center gap-3 px-5 py-4 transition-colors hover:bg-[#FAF8F3] lg:grid-cols-[minmax(250px,1.55fr)_190px_minmax(230px,1.35fr)_160px_84px] lg:gap-4"
            >
              {/* Col 1: Title & Badges */}
              <div className="min-w-0">
                <div className="mb-1.5 flex flex-wrap items-center gap-1.5">
                  <span
                    className={`inline-flex items-center gap-1 rounded-full border px-2 py-0.5 text-[10px] font-semibold ${cat.badgeBg} ${cat.badgeText} ${cat.badgeBorder}`}
                  >
                    <span
                      className="h-1.5 w-1.5 rounded-full"
                      style={{ backgroundColor: cat.accentDot }}
                    />
                    {ind.categoryLabel}
                  </span>
                  {ind.hasRetrospective && (
                    <span className="inline-flex items-center gap-0.5 rounded border border-[#F2D3A4] bg-[#FDF4E7] px-1.5 py-0.5 text-[9.5px] font-bold text-[#92400E]">
                      <History className="h-2.5 w-2.5" />
                      答え合わせ
                    </span>
                  )}
                  {ind.hasMultiPaperComparison && (
                    <GitCompare className="h-3 w-3 text-[#1D4ED8]" aria-label="複数論文比較" />
                  )}
                  {ind.hasUncertaintyBand && (
                    <Layers className="h-3 w-3 text-[#8C8577]" aria-label="信頼区間あり" />
                  )}
                </div>
                <div className="font-editorial text-[14.5px] leading-snug font-bold text-[#12161D] transition-colors group-hover:text-[#1D4ED8]">
                  {ind.title}
                </div>
                <div className="mt-0.5 line-clamp-1 text-xs text-[#6B7280]">{ind.subtitle}</div>
              </div>

              {/* Col 2: Compact Sparkline */}
              <div className="hidden rounded-md border border-[#ECE7DC] bg-[#FCFBF8] px-1.5 py-1 lg:block">
                <SparklineChart indicator={ind} compact />
              </div>

              {/* Col 3: Temporal Horizon Bar with 2026 Present Guide */}
              <div>
                <div className="relative h-7 w-full rounded-md border border-[#ECE7DC] bg-[#F6F4EE]/85">
                  {/* Tick reference hairlines */}
                  {markerYears.map((yr) => (
                    <span
                      key={yr}
                      className="absolute top-0 bottom-0 w-px bg-[#E4DFD3]"
                      style={{ left: `${toPct(yr)}%` }}
                    />
                  ))}

                  {/* Present year (2026) vertical guide line */}
                  <span
                    className="pointer-events-none absolute top-0 bottom-0 z-10 w-[1.5px] bg-[#B45309]/70"
                    style={{ left: `${presentPct}%` }}
                    title={`現在 (${PRESENT_YEAR}年)`}
                  />

                  {/* Historical segment */}
                  {splitPos > histLeft && (
                    <div
                      className="absolute top-2.5 h-2 rounded-l bg-[#12161D]/80"
                      style={{
                        left: `${histLeft}%`,
                        width: `${Math.max(1.2, splitPos - histLeft)}%`,
                      }}
                      title={`実績期間: ${indMinYear}–${ind.forecastStartYear}`}
                    />
                  )}

                  {/* Forecast segment */}
                  {endPos > splitPos && (
                    <div
                      className="absolute top-2.5 h-2 rounded-r opacity-85"
                      style={{
                        left: `${splitPos}%`,
                        width: `${Math.max(1.2, endPos - splitPos)}%`,
                        backgroundColor: cat.accentBarHex,
                      }}
                      title={`予測期間: ${ind.forecastStartYear}–${indMaxYear}`}
                    />
                  )}

                  {/* Split transition marker */}
                  <div
                    className="absolute top-2 z-10 h-3 w-1 rounded-full bg-white ring-1 ring-[#12161D]/70"
                    style={{ left: `calc(${splitPos}% - 2px)` }}
                  />
                </div>
                <div className="mt-1 flex justify-between font-tabular text-[10px] text-[#78716C]">
                  <span>{indMinYear}</span>
                  <span className="font-semibold text-[#12161D]">
                    予測 〜{ind.horizonYear}年
                  </span>
                </div>
              </div>

              {/* Col 4: Headline Stat */}
              <div className="flex items-baseline justify-between lg:block lg:text-right">
                <div className="font-tabular text-[10.5px] font-medium text-[#78716C]">
                  {ind.headlineStat.year}年
                </div>
                <div className="font-tabular text-[13.5px] font-bold text-[#12161D]">
                  {ind.headlineStat.valueText}
                </div>
              </div>

              {/* Col 5: Papers Count + Action */}
              <div className="flex items-center justify-between lg:justify-end lg:gap-2">
                <span className="font-tabular text-xs font-semibold text-[#4B5563]">
                  {ind.papers.length}本
                </span>
                <ArrowUpRight className="h-4 w-4 text-[#8C8577] transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-[#1D4ED8]" />
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
};
