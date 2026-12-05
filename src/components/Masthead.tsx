import React from 'react';
import { Info } from 'lucide-react';
import type { ForecastIndicator } from '../types/forecast';
import { HeroSpotlight } from './HeroSpotlight';

interface MastheadProps {
  stats: {
    indicatorCount: number;
    uniquePaperCount: number;
    multiPaperCount: number;
    retrospectiveCount: number;
  };
  indicators: ForecastIndicator[];
  onSelectIndicator: (indicator: ForecastIndicator) => void;
  onOpenMethodology: () => void;
}

export const Masthead: React.FC<MastheadProps> = ({
  stats,
  indicators,
  onSelectIndicator,
  onOpenMethodology,
}) => {
  return (
    <header className="paper-grid-bg border-b border-[#E4DFD3] bg-[#F6F4EE]">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Top Thin Archival Issue Bar */}
        <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[#E4DFD3] py-2.5 text-[11px]">
          <div className="flex items-center gap-2 font-tabular tracking-[0.12em] text-[#78716C] uppercase">
            <span className="font-semibold text-[#12161D]">VOL. 01</span>
            <span className="text-[#C9C1B0]">·</span>
            <span className="hidden sm:inline">PEER-REVIEWED FORECAST ARCHIVE</span>
            <span className="sm:hidden">FORECAST ARCHIVE</span>
            <span className="hidden text-[#C9C1B0] md:inline">·</span>
            <span className="hidden md:inline">PRIMARY DATA RE-PLOTTED</span>
          </div>

          <button
            type="button"
            onClick={onOpenMethodology}
            className="inline-flex items-center gap-1.5 rounded-full border border-[#D8D1C2] bg-white/90 px-3 py-1 text-[11.5px] font-medium text-[#12161D] transition-colors hover:border-[#12161D] hover:bg-white"
          >
            <Info className="h-3.5 w-3.5 text-[#1D4ED8]" />
            <span>編集方針・データの見方</span>
          </button>
        </div>

        {/* Masthead Brand Plate + Double Hairline Editorial Rule */}
        <div className="pt-4 pb-3">
          <div className="flex flex-wrap items-baseline justify-between gap-x-4 gap-y-1">
            <div className="flex items-center gap-3">
              {/* Custom Editorial Geometric Mark */}
              <svg
                viewBox="0 0 32 32"
                className="h-7 w-7 shrink-0"
                aria-hidden="true"
              >
                <rect width="32" height="32" rx="6" fill="#12161D" />
                <line
                  x1="15.5"
                  y1="6"
                  x2="15.5"
                  y2="25"
                  stroke="#F59E0B"
                  strokeOpacity="0.7"
                  strokeWidth="1"
                  strokeDasharray="2 2"
                />
                <path
                  d="M6 22 C10 21, 12.5 18.5, 15.5 15.5"
                  stroke="#F6F4EE"
                  strokeWidth="2"
                  strokeLinecap="round"
                  fill="none"
                />
                <path
                  d="M15.5 15.5 C19 12.5, 22 10.5, 26 8"
                  stroke="#60A5FA"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeDasharray="2.5 2"
                  fill="none"
                />
                <path
                  d="M15.5 15.5 C19 15, 22 16.5, 26 19"
                  stroke="#F59E0B"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeDasharray="2.5 2"
                  fill="none"
                />
                <circle cx="26" cy="8" r="1.8" fill="#60A5FA" />
                <circle cx="26" cy="19" r="1.8" fill="#F59E0B" />
              </svg>

              <div className="flex flex-wrap items-baseline gap-x-3 gap-y-0.5">
                <span className="font-masthead text-[22px] leading-none font-semibold tracking-[0.04em] text-[#12161D] sm:text-[26px]">
                  MIRAI PAPERS
                </span>
                <span className="hidden h-4 w-px bg-[#D2CBB9] sm:inline-block" />
                <span className="font-editorial text-xs font-medium tracking-wide text-[#57534E] sm:text-[13px]">
                  論文で読む未来予測アトラス
                </span>
              </div>
            </div>

            <div className="hidden items-center gap-3 font-tabular text-[10.5px] text-[#78716C] lg:flex">
              <span className="inline-flex items-center gap-1.5">
                <span className="inline-block w-4 border-t-2 border-solid border-[#1E293B]" />
                観測実績
              </span>
              <span className="inline-flex items-center gap-1.5">
                <span className="inline-block w-4 border-t-2 border-dashed border-[#2563EB]" />
                論文予測
              </span>
              <span className="inline-flex items-center gap-1.5">
                <span className="inline-block h-2.5 w-4 rounded-xs bg-[#2563EB]/18 ring-1 ring-[#2563EB]/30" />
                信頼区間
              </span>
            </div>
          </div>

          <div className="editorial-rule-double mt-3.5" />
        </div>

        {/* Two-Column Hero Editorial Spread */}
        <div className="py-7 sm:py-9 lg:py-10">
          <div className="grid grid-cols-1 items-center gap-8 lg:grid-cols-12 lg:gap-10">
            {/* Left Column: Headline, Pitch, Hairline Typographic KPI Strip */}
            <div className="lg:col-span-6">
              <p className="mb-3 font-tabular text-[11px] font-semibold tracking-[0.14em] text-[#1D4ED8] uppercase">
                Peer-Reviewed Forecast Atlas
              </p>

              <h1 className="font-editorial text-[30px] leading-[1.2] font-bold tracking-tight text-[#12161D] sm:text-[38px] lg:text-[42px]">
                論文で読む、
                <br className="hidden sm:inline" />
                未来予測グラフ一覧
              </h1>

              <p className="mt-4 max-w-xl text-[14px] leading-[1.85] text-[#4B5563] sm:text-[15px]">
                国際機関の統計だけでなく、査読論文の予測モデル・シナリオ・信頼区間・論文間のズレを統一フォーマットで一覧比較するデータギャラリー。すべての曲線は一次公表値から再プロットし、原論文のDOIと前提条件に直結しています。
              </p>

              {/* Hairline-Divided Typographic KPI Strip */}
              <div className="mt-7 border-y border-[#DDD6C7] py-4">
                <dl className="grid grid-cols-2 gap-y-4 sm:grid-cols-4 sm:divide-x sm:divide-[#DDD6C7]">
                  <div className="pr-3 sm:pr-4">
                    <dt className="text-[11px] font-medium text-[#78716C]">収録指標</dt>
                    <dd className="mt-1 flex items-baseline gap-1">
                      <span className="font-tabular text-[26px] leading-none font-bold tracking-tight text-[#12161D]">
                        {stats.indicatorCount}
                      </span>
                      <span className="text-[11px] text-[#78716C]">指標</span>
                    </dd>
                  </div>

                  <div className="border-l border-[#DDD6C7] pl-3 sm:px-4">
                    <dt className="text-[11px] font-medium text-[#78716C]">査読論文・一次報告</dt>
                    <dd className="mt-1 flex items-baseline gap-1">
                      <span className="font-tabular text-[26px] leading-none font-bold tracking-tight text-[#1D4ED8]">
                        {stats.uniquePaperCount}
                      </span>
                      <span className="text-[11px] text-[#78716C]">本</span>
                    </dd>
                  </div>

                  <div className="pr-3 sm:px-4">
                    <dt className="text-[11px] font-medium text-[#78716C]">複数論文比較</dt>
                    <dd className="mt-1 flex items-baseline gap-1">
                      <span className="font-tabular text-[26px] leading-none font-bold tracking-tight text-[#4F46E5]">
                        {stats.multiPaperCount}
                      </span>
                      <span className="text-[11px] text-[#78716C]">件</span>
                    </dd>
                  </div>

                  <div className="border-l border-[#DDD6C7] pl-3 sm:pl-4">
                    <dt className="text-[11px] font-medium text-[#78716C]">過去予測の答え合わせ</dt>
                    <dd className="mt-1 flex items-baseline gap-1">
                      <span className="font-tabular text-[26px] leading-none font-bold tracking-tight text-[#B45309]">
                        {stats.retrospectiveCount}
                      </span>
                      <span className="text-[11px] text-[#78716C]">件</span>
                    </dd>
                  </div>
                </dl>
              </div>
            </div>

            {/* Right Column: Live Interactive Hero Spotlight */}
            <div className="lg:col-span-6">
              <HeroSpotlight
                indicators={indicators}
                onSelectIndicator={onSelectIndicator}
              />
            </div>
          </div>
        </div>
      </div>
    </header>
  );
};
