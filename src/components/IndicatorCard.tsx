import React from 'react';
import { ArrowRight, BookOpen, GitCompare, History, Layers } from 'lucide-react';
import type { ForecastIndicator } from '../types/forecast';
import { CATEGORY_MAP } from '../utils/categories';
import {
  formatVenueShort,
  resolveSeriesColor,
  resolveSeriesDashed,
} from '../utils/chartUtils';
import { SparklineChart } from './SparklineChart';

function compactSeriesLabel(label: string): string {
  const withoutParens = label.replace(/（.*?）/g, '').replace(/\(.*?\)/g, '').trim();
  const base = withoutParens.length >= 4 ? withoutParens : label;
  return base.length > 18 ? `${base.slice(0, 17)}…` : base;
}

interface IndicatorCardProps {
  indicator: ForecastIndicator;
  onSelect: (indicator: ForecastIndicator) => void;
  index?: number;
}

export const IndicatorCard: React.FC<IndicatorCardProps> = ({
  indicator,
  onSelect,
  index = 0,
}) => {
  const cat = CATEGORY_MAP[indicator.category];
  const legendSeries = indicator.series.slice(0, 3);
  const remainingSeriesCount = Math.max(0, indicator.series.length - legendSeries.length);

  return (
    <article
      onClick={() => onSelect(indicator)}
      onKeyDown={(e) => {
        if (e.key === 'Enter' || e.key === ' ') {
          e.preventDefault();
          onSelect(indicator);
        }
      }}
      role="button"
      tabIndex={0}
      style={{ animationDelay: `${Math.min(index * 35, 280)}ms` }}
      className="animate-card-up group relative flex cursor-pointer flex-col justify-between overflow-hidden rounded-xl border border-[#E4DFD3] bg-white transition-all duration-200 hover:-translate-y-0.5 hover:border-[#12161D]/75 hover:shadow-[0_14px_30px_-16px_rgba(18,22,29,0.2)] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#1D4ED8]/45"
    >
      {/* Crisp 3px Category Top Accent Bar */}
      <div
        className="h-[3px] w-full opacity-60 transition-opacity duration-200 group-hover:opacity-100"
        style={{ backgroundColor: cat.accentBarHex }}
      />

      <div className="flex flex-1 flex-col justify-between p-5">
        <div>
          {/* Top Meta Row: Category + Horizon + Compact Feature Badges */}
          <div className="mb-3 flex flex-wrap items-center justify-between gap-1.5">
            <div className="flex flex-wrap items-center gap-1.5">
              <span
                className={`inline-flex items-center gap-1.5 rounded-full border px-2.5 py-0.5 text-[10.5px] font-semibold ${cat.badgeBg} ${cat.badgeText} ${cat.badgeBorder}`}
              >
                <span
                  className="h-1.5 w-1.5 rounded-full"
                  style={{ backgroundColor: cat.accentDot }}
                />
                {indicator.categoryLabel}
              </span>

              <span className="inline-flex items-center rounded-full border border-[#E4DFD3] bg-[#FAF8F3] px-2 py-0.5 font-tabular text-[10.5px] font-semibold text-[#57534E]">
                → {indicator.horizonYear}
              </span>
            </div>

            <div className="flex items-center gap-1">
              {indicator.hasRetrospective && (
                <span
                  title="過去論文の予測と実績の答え合わせ"
                  className="inline-flex items-center gap-0.5 rounded border border-[#F2D3A4] bg-[#FDF4E7] px-1.5 py-0.5 text-[9.5px] font-bold text-[#92400E]"
                >
                  <History className="h-2.5 w-2.5" />
                  検証
                </span>
              )}
              {indicator.hasMultiPaperComparison && (
                <span
                  title="複数論文モデルの比較"
                  className="inline-flex items-center gap-0.5 rounded border border-[#BFD3FA] bg-[#EDF3FE] px-1.5 py-0.5 text-[9.5px] font-semibold text-[#1E40AF]"
                >
                  <GitCompare className="h-2.5 w-2.5" />
                  複数論文
                </span>
              )}
              {indicator.hasUncertaintyBand && (
                <span
                  title="不確実性・信頼区間バンドあり"
                  className="inline-flex items-center gap-0.5 rounded border border-[#E4DFD3] bg-[#F6F4EE] px-1.5 py-0.5 text-[9.5px] font-medium text-[#57534E]"
                >
                  <Layers className="h-2.5 w-2.5" />
                  区間
                </span>
              )}
            </div>
          </div>

          {/* Title & Subtitle */}
          <h3 className="font-editorial text-[17px] leading-[1.35] font-bold text-[#12161D] transition-colors group-hover:text-[#1D4ED8]">
            {indicator.title}
          </h3>
          <p className="mt-1.5 line-clamp-2 text-[12px] leading-relaxed text-[#6B7280]">
            {indicator.subtitle}
          </p>

          {/* Paper-Inset Sparkline Visualization + Compact Legend Strip */}
          <div className="mt-4 rounded-lg border border-[#ECE7DC] bg-[#FAF8F3] px-2.5 pt-2.5 pb-2 transition-colors group-hover:border-[#DDD6C7]">
            <SparklineChart indicator={indicator} />

            {/* Compact 2-3 Item Color Legend Strip */}
            <div className="mt-2 flex flex-wrap items-center gap-x-2.5 gap-y-1 border-t border-[#E8E3D8] px-1 pt-1.5">
              {legendSeries.map((s) => {
                const color = resolveSeriesColor(s);
                const dashed = resolveSeriesDashed(s);
                return (
                  <span
                    key={s.id}
                    className="inline-flex max-w-[46%] items-center gap-1 text-[10px] text-[#57534E]"
                    title={s.label}
                  >
                    <span
                      className="inline-block h-0 w-3 shrink-0"
                      style={{ borderTop: `2px ${dashed ? 'dashed' : 'solid'} ${color}` }}
                    />
                    <span className="truncate">{compactSeriesLabel(s.label)}</span>
                  </span>
                );
              })}
              {remainingSeriesCount > 0 && (
                <span className="font-tabular text-[9.5px] font-semibold text-[#78716C]">
                  +{remainingSeriesCount}
                </span>
              )}
            </div>
          </div>

          {/* Editorial Headline Stat Readout */}
          <div className="mt-3.5 border-l-2 border-[#12161D]/15 bg-[#FCFBF8] py-2 pr-2.5 pl-3 transition-colors group-hover:border-[#12161D]/55">
            <div className="flex flex-wrap items-baseline justify-between gap-x-2 gap-y-0.5">
              <span className="font-tabular text-[10.5px] font-semibold tracking-wide text-[#78716C]">
                {indicator.headlineStat.year}年 予測レンジ
              </span>
              <span className="font-tabular text-[15.5px] font-bold tracking-tight text-[#12161D]">
                {indicator.headlineStat.valueText}
              </span>
            </div>
            <p className="mt-1 line-clamp-1 text-[11.5px] text-[#4B5563]">
              {indicator.headlineStat.deltaText}
            </p>
          </div>
        </div>

        {/* Footer: Cited Journals + Gliding CTA */}
        <div className="mt-4 flex items-center justify-between gap-2 border-t border-[#EFECE3] pt-3">
          <div className="flex min-w-0 flex-wrap items-center gap-1.5">
            {indicator.papers.slice(0, 2).map((paper) => (
              <span
                key={paper.id}
                className="inline-flex max-w-[138px] items-center gap-1 truncate rounded border border-[#EAE5D9] bg-[#FAF8F3] px-2 py-0.5 font-tabular text-[10px] text-[#57534E]"
                title={`${paper.venue} (${paper.year}) — ${paper.title}`}
              >
                <BookOpen className="h-2.5 w-2.5 shrink-0 text-[#8C8577]" />
                <span className="truncate">{formatVenueShort(paper.venue, paper.year)}</span>
              </span>
            ))}
            {indicator.papers.length > 2 && (
              <span className="font-tabular text-[10px] font-semibold text-[#78716C]">
                +{indicator.papers.length - 2}
              </span>
            )}
          </div>

          <span className="inline-flex shrink-0 items-center gap-1 text-[11.5px] font-semibold text-[#12161D] transition-all duration-200 group-hover:translate-x-0.5 group-hover:text-[#1D4ED8]">
            <span>詳細・論文</span>
            <ArrowRight className="h-3.5 w-3.5 transition-transform duration-200 group-hover:translate-x-0.5" />
          </span>
        </div>
      </div>
    </article>
  );
};
