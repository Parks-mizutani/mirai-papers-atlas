import React from 'react';
import { ArrowRight } from 'lucide-react';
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
  return base.length > 22 ? `${base.slice(0, 21)}…` : base;
}

interface IndicatorCardProps {
  indicator: ForecastIndicator;
  onSelect: (indicator: ForecastIndicator) => void;
  index?: number;
  featured?: boolean;
}

export const IndicatorCard: React.FC<IndicatorCardProps> = ({
  indicator,
  onSelect,
  index = 0,
  featured = false,
}) => {
  const cat = CATEGORY_MAP[indicator.category];
  const isSurveySelected = indicator.tags.includes('アンケート選出');
  const legendLimit = featured ? 4 : 3;
  const legendSeries = indicator.series.slice(0, legendLimit);
  const remainingSeriesCount = Math.max(0, indicator.series.length - legendSeries.length);

  const metaAttributes: string[] = [];
  if (indicator.hasRetrospective) metaAttributes.push('過去予測検証');
  if (indicator.hasMultiPaperComparison) metaAttributes.push('複数論文比較');
  if (indicator.hasUncertaintyBand) metaAttributes.push('信頼区間あり');

  if (featured) {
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
        className="animate-card-up group lg:col-span-2 cursor-pointer overflow-hidden rounded-2xl border border-[#c3d2ea] bg-white p-6 transition-colors duration-200 hover:border-[#0a1a38] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#3d7be0] sm:p-8"
      >
        <div className="grid grid-cols-1 items-center gap-7 lg:grid-cols-12 lg:gap-9">
          {/* Left Editorial Column */}
          <div className="flex flex-col justify-between lg:col-span-5">
            <div>
              {/* Unboxed Apple Newsroom Typographic Metadata */}
              <div className="flex flex-wrap items-center gap-x-2 gap-y-1 text-xs font-medium text-[#4b5e80]">
                <span className="font-semibold text-[#0a1a38]">
                  {cat?.label ?? indicator.categoryLabel}
                </span>
                <span className="text-[#c3d2ea]" aria-hidden="true">
                  ·
                </span>
                <span className="font-tabular">{indicator.horizonYear}年まで</span>
                {isSurveySelected && (
                  <>
                    <span className="text-[#c3d2ea]" aria-hidden="true">
                      ·
                    </span>
                    <span className="font-semibold text-[#7a5a00]">調査選出</span>
                  </>
                )}
              </div>

              <h3 className="display-heading mt-3 text-[22px] leading-[1.3] font-bold text-[#0a1a38] transition-colors group-hover:text-[#3d7be0] sm:text-[25px]">
                {indicator.title}
              </h3>

              <p className="mt-2.5 text-[13.5px] leading-[1.7] text-[#4b5e80]">
                {indicator.subtitle}
              </p>

              <p className="mt-3 line-clamp-3 text-[13px] leading-[1.75] text-[#4b5e80]">
                {indicator.summary}
              </p>

              {/* Uniform Tinted Readout Surface */}
              <div className="mt-5 rounded-xl bg-[#f2f6fc] px-4 py-3.5">
                <div className="flex flex-wrap items-baseline justify-between gap-2">
                  <span className="font-tabular text-[11px] font-semibold text-[#6f87ad]">
                    {indicator.headlineStat.year}年推計
                  </span>
                  <span className="font-tabular text-[16px] font-bold tracking-tight text-[#0a1a38]">
                    {indicator.headlineStat.valueText}
                  </span>
                </div>
                <p className="mt-1 text-xs leading-relaxed text-[#4b5e80]">
                  {indicator.headlineStat.deltaText}
                </p>
              </div>
            </div>

            <div className="mt-5 flex flex-wrap items-center justify-between gap-3 border-t border-[#dce6f4] pt-4">
              <div className="min-w-0 truncate font-tabular text-[11px] text-[#6f87ad]">
                {indicator.papers
                  .slice(0, 2)
                  .map((p) => formatVenueShort(p.venue, p.year))
                  .join(' · ')}
                {indicator.papers.length > 2 ? ` +${indicator.papers.length - 2}` : ''}
              </div>

              <span className="inline-flex shrink-0 items-center gap-1.5 text-xs font-semibold text-[#0a1a38] transition-colors group-hover:text-[#3d7be0]">
                <span>詳細と根拠論文を見る</span>
                <ArrowRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5" />
              </span>
            </div>
          </div>

          {/* Right Spacious Chart Plate */}
          <div className="lg:col-span-7">
            <div className="rounded-xl border border-[#dce6f4] bg-white px-4 pt-3.5 pb-3">
              <div className="mb-1.5 flex items-center justify-between px-1 text-[11px] text-[#6f87ad]">
                <span className="truncate font-medium">{indicator.yAxisLabel}</span>
                <span className="font-tabular shrink-0">{indicator.unit}</span>
              </div>

              <SparklineChart indicator={indicator} variant="spotlight" />

              <div className="mt-3 flex flex-wrap items-center gap-x-4 gap-y-1.5 border-t border-[#dce6f4] px-1 pt-2.5">
                {legendSeries.map((s) => {
                  const color = resolveSeriesColor(s);
                  const dashed = resolveSeriesDashed(s);
                  return (
                    <span
                      key={s.id}
                      className="inline-flex max-w-[46%] items-center gap-1.5 text-[11px] text-[#4b5e80]"
                      title={s.label}
                    >
                      <span
                        className="inline-block h-0 w-3.5 shrink-0"
                        style={{ borderTop: `2px ${dashed ? 'dashed' : 'solid'} ${color}` }}
                      />
                      <span className="truncate">{compactSeriesLabel(s.label)}</span>
                    </span>
                  );
                })}
                {remainingSeriesCount > 0 && (
                  <span className="font-tabular text-[10.5px] text-[#6f87ad]">
                    +{remainingSeriesCount}系列
                  </span>
                )}
              </div>
            </div>
          </div>
        </div>
      </article>
    );
  }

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
      style={{ animationDelay: `${Math.min(index * 30, 240)}ms` }}
      className="animate-card-up group flex cursor-pointer flex-col justify-between overflow-hidden rounded-2xl border border-[#c3d2ea] bg-white p-6 transition-colors duration-200 hover:border-[#0a1a38] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#3d7be0] sm:p-7"
    >
      <div>
        {/* Clean Unboxed Typographic Metadata Row */}
        <div className="flex flex-wrap items-center justify-between gap-2 text-xs">
          <div className="flex flex-wrap items-center gap-x-2 gap-y-0.5 text-[#4b5e80]">
            <span className="font-semibold text-[#0a1a38]">
              {cat?.label ?? indicator.categoryLabel}
            </span>
            <span className="text-[#c3d2ea]" aria-hidden="true">
              ·
            </span>
            <span className="font-tabular">{indicator.horizonYear}年まで</span>
            {isSurveySelected && (
              <>
                <span className="text-[#c3d2ea]" aria-hidden="true">
                  ·
                </span>
                <span className="font-semibold text-[#7a5a00]">調査選出</span>
              </>
            )}
          </div>

          {metaAttributes.length > 0 && (
            <div className="flex flex-wrap items-center gap-x-2 text-[11px] font-medium text-[#6f87ad]">
              {metaAttributes.slice(0, 2).map((attr) => (
                <span key={attr}>{attr}</span>
              ))}
            </div>
          )}
        </div>

        {/* Title & Subtitle */}
        <h3 className="display-heading mt-3 text-[18.5px] leading-[1.35] font-bold text-[#0a1a38] transition-colors group-hover:text-[#3d7be0]">
          {indicator.title}
        </h3>
        <p className="mt-1.5 line-clamp-2 text-[13px] leading-[1.68] text-[#4b5e80]">
          {indicator.subtitle}
        </p>

        {/* Chart Plate */}
        <div className="mt-5 rounded-xl border border-[#dce6f4] bg-white px-3 pt-3 pb-2.5 transition-colors group-hover:border-[#c3d2ea]">
          <div className="mb-1 flex items-center justify-between px-1 text-[10.5px] text-[#6f87ad]">
            <span className="truncate font-medium">{indicator.yAxisLabel}</span>
            <span className="font-tabular shrink-0">{indicator.unit}</span>
          </div>

          <SparklineChart indicator={indicator} />

          {/* Compact Series Legend */}
          <div className="mt-2.5 flex flex-wrap items-center gap-x-3 gap-y-1 border-t border-[#dce6f4] px-1 pt-2">
            {legendSeries.map((s) => {
              const color = resolveSeriesColor(s);
              const dashed = resolveSeriesDashed(s);
              return (
                <span
                  key={s.id}
                  className="inline-flex max-w-[46%] items-center gap-1.5 text-[10.5px] text-[#4b5e80]"
                  title={s.label}
                >
                  <span
                    className="inline-block h-0 w-3.5 shrink-0"
                    style={{ borderTop: `2px ${dashed ? 'dashed' : 'solid'} ${color}` }}
                  />
                  <span className="truncate">{compactSeriesLabel(s.label)}</span>
                </span>
              );
            })}
            {remainingSeriesCount > 0 && (
              <span className="font-tabular text-[10px] font-medium text-[#6f87ad]">
                +{remainingSeriesCount}
              </span>
            )}
          </div>
        </div>

        {/* Uniform Tinted Forecast Readout */}
        <div className="mt-4 rounded-xl bg-[#f2f6fc] px-4 py-3">
          <div className="flex flex-wrap items-baseline justify-between gap-x-2 gap-y-0.5">
            <span className="font-tabular text-[11px] font-semibold text-[#6f87ad]">
              {indicator.headlineStat.year}年推計
            </span>
            <span className="font-tabular text-[15px] font-bold tracking-tight text-[#0a1a38]">
              {indicator.headlineStat.valueText}
            </span>
          </div>
          <p className="mt-1 line-clamp-1 text-xs text-[#4b5e80]">
            {indicator.headlineStat.deltaText}
          </p>
        </div>
      </div>

      {/* Footer: Cited Venues + CTA */}
      <div className="mt-5 flex items-center justify-between gap-3 border-t border-[#dce6f4] pt-3.5">
        <div
          className="min-w-0 truncate font-tabular text-[11px] text-[#6f87ad]"
          title={indicator.papers.map((p) => `${p.venue} (${p.year})`).join(' / ')}
        >
          {indicator.papers
            .slice(0, 2)
            .map((p) => formatVenueShort(p.venue, p.year))
            .join(' · ')}
          {indicator.papers.length > 2 ? ` +${indicator.papers.length - 2}` : ''}
        </div>

        <span className="inline-flex shrink-0 items-center gap-1 text-xs font-semibold text-[#0a1a38] transition-colors group-hover:text-[#3d7be0]">
          <span>詳細と論文</span>
          <ArrowRight className="h-3.5 w-3.5 transition-transform duration-200 group-hover:translate-x-0.5" />
        </span>
      </div>
    </article>
  );
};
