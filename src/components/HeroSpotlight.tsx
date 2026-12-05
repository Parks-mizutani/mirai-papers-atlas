import React, { useMemo, useState } from 'react';
import { ArrowRight } from 'lucide-react';
import type { ForecastIndicator } from '../types/forecast';
import { CATEGORY_MAP } from '../utils/categories';
import { resolveSeriesColor, resolveSeriesDashed } from '../utils/chartUtils';
import { SparklineChart } from './SparklineChart';

interface SpotlightSpec {
  key: string;
  primaryId: string;
  fallbackId?: string;
  tabLabel: string;
  hook: string;
  fallbackTabLabel?: string;
  fallbackHook?: string;
}

const SPOTLIGHT_SPECS: SpotlightSpec[] = [
  {
    key: 'lifespan',
    primaryId: 'life-expectancy-and-healthy-lifespan-2050',
    fallbackId: 'global-population-2100',
    tabLabel: '平均寿命と限界論争',
    hook: 'Olshansky対GBD2050の伸び率差',
    fallbackTabLabel: '世界人口2100',
    fallbackHook: 'Lancetと国連の14億人差',
  },
  {
    key: 'population',
    primaryId: 'global-population-2100',
    tabLabel: '世界人口2100',
    hook: 'Lancetと国連の14億人差',
  },
  {
    key: 'ai_gdp',
    primaryId: 'ai-macro-gdp-impact-2034',
    tabLabel: 'AIとGDP予測の差',
    hook: 'AcemogluとAghionの10倍差',
  },
  {
    key: 'retrospective',
    primaryId: 'climate-model-retrospective-1970-2030',
    tabLabel: '過去予測の答え合わせ',
    hook: '1981〜1990年論文と観測実績の照合',
  },
];

function shortenLegendLabel(label: string): string {
  const cleaned = label.replace(/（.*?）/g, '').replace(/\(.*?\)/g, '').trim();
  const base = cleaned.length >= 4 ? cleaned : label;
  return base.length > 22 ? `${base.slice(0, 21)}…` : base;
}

interface HeroSpotlightProps {
  indicators: ForecastIndicator[];
  onSelectIndicator: (indicator: ForecastIndicator) => void;
}

interface ResolvedTab {
  key: string;
  indicatorId: string;
  tabLabel: string;
  hook: string;
  indicator: ForecastIndicator;
}

export const HeroSpotlight: React.FC<HeroSpotlightProps> = ({
  indicators,
  onSelectIndicator,
}) => {
  const availableTabs = useMemo<ResolvedTab[]>(() => {
    const byId = new Map(indicators.map((ind) => [ind.id, ind]));
    const seenIds = new Set<string>();
    const resolved: ResolvedTab[] = [];

    for (const spec of SPOTLIGHT_SPECS) {
      const primary = byId.get(spec.primaryId);
      if (primary && !seenIds.has(primary.id)) {
        seenIds.add(primary.id);
        resolved.push({
          key: spec.key,
          indicatorId: primary.id,
          tabLabel: spec.tabLabel,
          hook: spec.hook,
          indicator: primary,
        });
        continue;
      }

      if (spec.fallbackId) {
        const fallback = byId.get(spec.fallbackId);
        if (fallback && !seenIds.has(fallback.id)) {
          seenIds.add(fallback.id);
          resolved.push({
            key: spec.key,
            indicatorId: fallback.id,
            tabLabel: spec.fallbackTabLabel ?? spec.tabLabel,
            hook: spec.fallbackHook ?? spec.hook,
            indicator: fallback,
          });
        }
      }
    }

    if (resolved.length === 0 && indicators[0]) {
      resolved.push({
        key: indicators[0].id,
        indicatorId: indicators[0].id,
        tabLabel: indicators[0].title.slice(0, 14),
        hook: indicators[0].headlineStat.deltaText,
        indicator: indicators[0],
      });
    }

    return resolved;
  }, [indicators]);

  const [activeKey, setActiveKey] = useState<string>(availableTabs[0]?.key ?? '');

  const activeEntry =
    availableTabs.find((t) => t.key === activeKey) ?? availableTabs[0] ?? null;

  if (!activeEntry) return null;

  const { indicator, hook } = activeEntry;
  const cat = CATEGORY_MAP[indicator.category];

  return (
    <div className="overflow-hidden rounded-2xl border border-[#c3d2ea] bg-white">
      {/* Plate Header + Tab Switcher */}
      <div className="border-b border-[#dce6f4] bg-[#f2f6fc] px-5 pt-4 pb-3.5 sm:px-6">
        <div className="flex items-center justify-between gap-2">
          <span className="text-xs font-semibold text-[#0a1a38]">
            注目の比較グラフ
          </span>
          <span className="font-tabular text-[11.5px] font-medium text-[#6f87ad]">
            一次ソース{indicator.papers.length}本
          </span>
        </div>

        <div
          className="no-scrollbar mt-3 flex items-center gap-1.5 overflow-x-auto pb-0.5"
          role="tablist"
          aria-label="注目グラフの切り替え"
        >
          {availableTabs.map((tab) => {
            const isActive = tab.key === activeEntry.key;
            return (
              <button
                key={tab.key}
                type="button"
                role="tab"
                aria-selected={isActive}
                onClick={() => setActiveKey(tab.key)}
                className={`shrink-0 rounded-lg border px-3 py-1.5 text-xs font-semibold whitespace-nowrap transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-[#3d7be0] ${
                  isActive
                    ? 'border-[#0a1a38] bg-[#0a1a38] text-white'
                    : 'border-[#c3d2ea] bg-white text-[#4b5e80] hover:border-[#0a1a38] hover:text-[#0a1a38]'
                }`}
              >
                {tab.tabLabel}
              </button>
            );
          })}
        </div>
      </div>

      {/* Showcase Chart Body */}
      <div className="p-5 sm:p-6">
        <div className="mb-4">
          <p className="text-xs font-medium text-[#4b5e80]">
            <span>{cat?.label ?? indicator.categoryLabel}</span>
            <span className="mx-1.5 text-[#c3d2ea]" aria-hidden="true">
              ·
            </span>
            <span className="font-tabular">{indicator.horizonYear}年まで</span>
            <span className="mx-1.5 text-[#c3d2ea]" aria-hidden="true">
              ·
            </span>
            <span>{hook}</span>
          </p>
          <h2 className="display-heading mt-1.5 text-[19px] leading-[1.32] font-bold text-[#0a1a38] sm:text-[21px]">
            {indicator.title}
          </h2>
        </div>

        {/* Chart Surface */}
        <div className="rounded-xl border border-[#dce6f4] bg-white px-3 pt-3 pb-2.5 sm:px-4">
          <div className="mb-1 flex items-center justify-between px-1 text-[11px] text-[#6f87ad]">
            <span className="truncate font-medium">{indicator.yAxisLabel}</span>
            <span className="font-tabular shrink-0">{indicator.unit}</span>
          </div>

          <SparklineChart indicator={indicator} variant="spotlight" />

          {/* Compact Series Legend */}
          <div className="mt-2.5 flex flex-wrap items-center gap-x-3.5 gap-y-1.5 border-t border-[#dce6f4] px-1 pt-2.5">
            {indicator.series.slice(0, 4).map((s) => {
              const color = resolveSeriesColor(s);
              const dashed = resolveSeriesDashed(s);
              return (
                <div
                  key={s.id}
                  className="inline-flex min-w-0 items-center gap-1.5 text-[11px] text-[#4b5e80]"
                  title={s.label}
                >
                  <span
                    className="inline-block h-0 w-4 shrink-0"
                    style={{ borderTop: `2px ${dashed ? 'dashed' : 'solid'} ${color}` }}
                  />
                  <span className="max-w-[156px] truncate">{shortenLegendLabel(s.label)}</span>
                </div>
              );
            })}
            {indicator.series.length > 4 && (
              <span className="font-tabular text-[11px] text-[#6f87ad]">
                +{indicator.series.length - 4}系列
              </span>
            )}
          </div>
        </div>

        {/* Takeaway + CTA */}
        <div className="mt-4 flex flex-col justify-between gap-3.5 border-t border-[#dce6f4] pt-4 sm:flex-row sm:items-center">
          <div className="min-w-0">
            <div className="flex flex-wrap items-baseline gap-x-2 gap-y-0.5">
              <span className="font-tabular text-xs font-semibold text-[#6f87ad]">
                {indicator.headlineStat.year}年
              </span>
              <span className="font-tabular text-[15px] font-bold tracking-tight text-[#0a1a38]">
                {indicator.headlineStat.valueText}
              </span>
            </div>
            <p className="mt-0.5 line-clamp-1 text-xs text-[#4b5e80]">
              {indicator.headlineStat.deltaText}
            </p>
          </div>

          <button
            type="button"
            onClick={() => onSelectIndicator(indicator)}
            className="group inline-flex shrink-0 items-center justify-center gap-1.5 rounded-xl bg-[#0a1a38] px-4 py-2.5 text-xs font-semibold text-white transition-colors hover:bg-[#16315e] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#3d7be0] focus-visible:ring-offset-2"
          >
            <span>詳細グラフと根拠論文を見る</span>
            <ArrowRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5" />
          </button>
        </div>
      </div>
    </div>
  );
};
