import React, { useMemo, useState } from 'react';
import { ArrowRight, Sparkles } from 'lucide-react';
import type { ForecastIndicator } from '../types/forecast';
import { CATEGORY_MAP } from '../utils/categories';
import { resolveSeriesColor, resolveSeriesDashed } from '../utils/chartUtils';
import { SparklineChart } from './SparklineChart';

interface SpotlightTab {
  id: string;
  tabLabel: string;
  hook: string;
}

const SPOTLIGHT_TABS: SpotlightTab[] = [
  {
    id: 'global-population-2100',
    tabLabel: '人口 2100',
    hook: 'Lancet vs 国連の14億人差',
  },
  {
    id: 'ai-macro-gdp-impact-2034',
    tabLabel: 'AI×GDP 10倍差',
    hook: 'Acemoglu vs Aghion & Bunel',
  },
  {
    id: 'climate-model-retrospective-1970-2030',
    tabLabel: '気候予測の答え合わせ',
    hook: '1981–1990論文 vs 観測実績',
  },
];

function shortenLegendLabel(label: string): string {
  const cleaned = label.replace(/（.*?）/g, '').replace(/\(.*?\)/g, '').trim();
  const base = cleaned.length >= 4 ? cleaned : label;
  return base.length > 20 ? `${base.slice(0, 19)}…` : base;
}

interface HeroSpotlightProps {
  indicators: ForecastIndicator[];
  onSelectIndicator: (indicator: ForecastIndicator) => void;
}

export const HeroSpotlight: React.FC<HeroSpotlightProps> = ({
  indicators,
  onSelectIndicator,
}) => {
  const availableTabs = useMemo(() => {
    return SPOTLIGHT_TABS.map((tab) => ({
      ...tab,
      indicator: indicators.find((ind) => ind.id === tab.id) ?? null,
    })).filter(
      (item): item is SpotlightTab & { indicator: ForecastIndicator } => item.indicator !== null,
    );
  }, [indicators]);

  const [activeId, setActiveId] = useState<string>(
    availableTabs[0]?.id ?? indicators[0]?.id ?? '',
  );

  const activeEntry =
    availableTabs.find((t) => t.id === activeId) ?? availableTabs[0] ?? null;

  if (!activeEntry) return null;

  const { indicator, hook } = activeEntry;
  const cat = CATEGORY_MAP[indicator.category];

  return (
    <div className="relative overflow-hidden rounded-xl border border-[#DDD6C7] bg-white shadow-[0_14px_34px_-20px_rgba(18,22,29,0.22)]">
      {/* Category top hairline accent */}
      <div
        className="h-[3px] w-full transition-colors duration-300"
        style={{ backgroundColor: cat.accentBarHex }}
      />

      {/* Plate Header + Switcher Tabs */}
      <div className="border-b border-[#EAE5D9] bg-[#FAF8F3] px-4 pt-3 pb-0 sm:px-5">
        <div className="flex items-center justify-between gap-2 pb-2.5">
          <div className="flex items-center gap-1.5">
            <Sparkles className="h-3.5 w-3.5 text-[#B45309]" />
            <span className="text-[11px] font-bold tracking-wide text-[#12161D]">
              編集部ピックアップ
            </span>
            <span className="hidden font-tabular text-[10px] tracking-[0.12em] text-[#78716C] uppercase sm:inline">
              · EDITOR&apos;S SPOTLIGHT
            </span>
          </div>
          <span className="font-tabular text-[10.5px] font-medium text-[#78716C]">
            {indicator.papers.length}本の一次ソース
          </span>
        </div>

        {/* 3 Switcher Tabs */}
        <div
          className="-mx-1 flex items-stretch gap-1 overflow-x-auto px-1 no-scrollbar"
          role="tablist"
          aria-label="編集部ピックアップ指標の切り替え"
        >
          {availableTabs.map((tab) => {
            const isActive = tab.id === activeEntry.id;
            const tabCat = CATEGORY_MAP[tab.indicator.category];
            return (
              <button
                key={tab.id}
                type="button"
                role="tab"
                aria-selected={isActive}
                onClick={() => setActiveId(tab.id)}
                className={`relative shrink-0 rounded-t-lg border-x border-t px-3 py-2 text-left transition-all ${
                  isActive
                    ? '-mb-px border-[#EAE5D9] bg-white text-[#12161D]'
                    : 'border-transparent bg-transparent text-[#6B7280] hover:bg-white/60 hover:text-[#12161D]'
                }`}
              >
                <div className="flex items-center gap-1.5">
                  <span
                    className="h-1.5 w-1.5 rounded-full"
                    style={{
                      backgroundColor: isActive ? tabCat.accentBarHex : '#BDB5A4',
                    }}
                  />
                  <span className="text-[11.5px] font-bold whitespace-nowrap">
                    {tab.tabLabel}
                  </span>
                </div>
              </button>
            );
          })}
        </div>
      </div>

      {/* Showcase Chart Body */}
      <div className="p-4 sm:p-5">
        {/* Title + Hook */}
        <div className="mb-3 flex items-start justify-between gap-3">
          <div className="min-w-0">
            <div className="mb-1 flex flex-wrap items-center gap-1.5">
              <span
                className={`inline-flex items-center gap-1 rounded-full border px-2 py-0.5 text-[10px] font-semibold ${cat.badgeBg} ${cat.badgeText} ${cat.badgeBorder}`}
              >
                <span
                  className="h-1.5 w-1.5 rounded-full"
                  style={{ backgroundColor: cat.accentDot }}
                />
                {indicator.categoryLabel}
              </span>
              <span className="text-[11px] font-semibold text-[#57534E]">{hook}</span>
            </div>
            <h2 className="font-editorial text-[16.5px] leading-snug font-bold text-[#12161D] sm:text-[18px]">
              {indicator.title}
            </h2>
          </div>
          <span className="shrink-0 rounded border border-[#E4DFD3] bg-[#FAF8F3] px-2 py-0.5 font-tabular text-[10.5px] font-semibold text-[#57534E]">
            → {indicator.horizonYear}年
          </span>
        </div>

        {/* Chart Plate */}
        <div className="rounded-lg border border-[#ECE7DC] bg-[#FCFBF8] px-2.5 pt-2.5 pb-2">
          <div className="mb-1 flex items-center justify-between px-1 text-[10px] text-[#78716C]">
            <span className="truncate font-medium">{indicator.yAxisLabel}</span>
            <span className="font-tabular shrink-0">{indicator.unit}</span>
          </div>

          <SparklineChart indicator={indicator} variant="spotlight" />

          {/* Compact Series Legend Strip */}
          <div className="mt-2 flex flex-wrap items-center gap-x-3 gap-y-1 border-t border-[#EFECE3] px-1 pt-2">
            {indicator.series.slice(0, 4).map((s) => {
              const color = resolveSeriesColor(s);
              const dashed = resolveSeriesDashed(s);
              return (
                <div
                  key={s.id}
                  className="inline-flex min-w-0 items-center gap-1.5 text-[10.5px] text-[#4B5563]"
                  title={s.label}
                >
                  <span
                    className="inline-block h-0 w-3.5 shrink-0"
                    style={{ borderTop: `2px ${dashed ? 'dashed' : 'solid'} ${color}` }}
                  />
                  <span className="max-w-[140px] truncate">{shortenLegendLabel(s.label)}</span>
                </div>
              );
            })}
            {indicator.series.length > 4 && (
              <span className="font-tabular text-[10px] text-[#78716C]">
                +{indicator.series.length - 4}系列
              </span>
            )}
          </div>
        </div>

        {/* Divergence Takeaway + CTA */}
        <div className="mt-3.5 flex flex-col justify-between gap-3 border-t border-[#EFECE3] pt-3.5 sm:flex-row sm:items-center">
          <div className="min-w-0">
            <div className="flex items-baseline gap-2">
              <span className="font-tabular text-[10.5px] font-semibold tracking-wide text-[#78716C] uppercase">
                {indicator.headlineStat.year}年
              </span>
              <span className="font-tabular truncate text-[15px] font-bold tracking-tight text-[#12161D]">
                {indicator.headlineStat.valueText}
              </span>
            </div>
            <p className="mt-0.5 line-clamp-1 text-[11.5px] text-[#4B5563]">
              {indicator.headlineStat.deltaText}
            </p>
          </div>

          <button
            type="button"
            onClick={() => onSelectIndicator(indicator)}
            className="group inline-flex shrink-0 items-center justify-center gap-1.5 rounded-lg bg-[#12161D] px-3.5 py-2 text-xs font-semibold text-white transition-all hover:bg-[#1D4ED8] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#1D4ED8]/40"
          >
            <span>詳細グラフと根拠論文を開く</span>
            <ArrowRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5" />
          </button>
        </div>
      </div>
    </div>
  );
};
