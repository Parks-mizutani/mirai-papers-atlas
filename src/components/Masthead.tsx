import React from 'react';
import type { ForecastIndicator } from '../types/forecast';
import { AidbLogo } from './AidbLogo';
import { HeroSpotlight } from './HeroSpotlight';

interface MastheadProps {
  stats: {
    indicatorCount: number;
    uniquePaperCount: number;
    multiPaperCount: number;
    retrospectiveCount: number;
    surveyCount: number;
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
    <header className="bg-white">
      {/* Top Navigation Bar */}
      <div className="border-b border-[#dce6f4] bg-white">
        <div className="mx-auto flex max-w-6xl items-center justify-between gap-4 px-4 py-3.5 sm:px-6 lg:px-8">
          <div className="flex items-center gap-3">
            <a
              href="#"
              onClick={(e) => {
                e.preventDefault();
                window.scrollTo({ top: 0, behavior: 'smooth' });
              }}
              className="inline-flex items-center gap-2.5 text-[#0a1a38] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#3d7be0] focus-visible:ring-offset-2 rounded-lg"
            >
              <AidbLogo className="h-7 w-auto text-[#0a1a38]" aria-label="AIDB" />
              <span className="text-[19px] leading-none font-bold tracking-tight text-[#0a1a38]">
                AIDB
              </span>
            </a>
            <span className="hidden h-4 w-px bg-[#c3d2ea] sm:inline-block" aria-hidden="true" />
            <span className="hidden text-[13px] font-medium text-[#4b5e80] sm:inline">
              未来予測グラフ一覧
            </span>
          </div>

          <button
            type="button"
            onClick={onOpenMethodology}
            className="rounded-lg border border-[#c3d2ea] bg-white px-3.5 py-1.5 text-xs font-semibold text-[#0a1a38] transition-colors hover:border-[#0a1a38] hover:bg-[#f2f6fc] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#3d7be0]"
          >
            編集方針とデータの見方
          </button>
        </div>
      </div>

      {/* Hero Editorial Spread */}
      <div className="mx-auto max-w-6xl px-4 py-10 sm:px-6 sm:py-14 lg:px-8 lg:py-16">
        <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-12 lg:gap-12">
          {/* Left Column: Typography & Restrained Inline Spec */}
          <div className="lg:col-span-5">
            <p className="text-xs font-semibold tracking-[0.04em] text-[#4b5e80]">
              AIDB査読論文アーカイブ
            </p>

            <h1 className="display-heading mt-3 text-[34px] leading-[1.18] font-bold text-[#0a1a38] sm:text-[40px] lg:text-[44px]">
              論文で読む未来予測グラフ
            </h1>

            <p className="mt-5 text-[15px] leading-[1.75] text-[#4b5e80]">
              査読論文と主要国際機関が公表した長期推計、信頼区間、論文間の差を統一フォーマットで一覧比較できます。すべての曲線は一次公表値から再描画し、原論文のDOIリンクと前提条件に直結させています。
            </p>

            {/* Understated Inline Spec Line (No Giant KPI Tiles) */}
            <div className="mt-8 space-y-2 border-t border-[#dce6f4] pt-5 text-[13px] leading-relaxed text-[#4b5e80]">
              <p>
                収録指標
                <span className="font-tabular ml-1 font-semibold text-[#0a1a38]">
                  {stats.indicatorCount}件
                </span>
                <span className="mx-2 text-[#c3d2ea]" aria-hidden="true">
                  ·
                </span>
                査読論文と一次報告
                <span className="font-tabular ml-1 font-semibold text-[#0a1a38]">
                  {stats.uniquePaperCount}本
                </span>
              </p>
              <p>
                複数論文比較
                <span className="font-tabular ml-1 font-semibold text-[#0a1a38]">
                  {stats.multiPaperCount}件
                </span>
                <span className="mx-2 text-[#c3d2ea]" aria-hidden="true">
                  ·
                </span>
                過去予測の検証
                <span className="font-tabular ml-1 font-semibold text-[#0a1a38]">
                  {stats.retrospectiveCount}件
                </span>
                {stats.surveyCount > 0 && (
                  <>
                    <span className="mx-2 text-[#c3d2ea]" aria-hidden="true">
                      ·
                    </span>
                    調査選出
                    <span className="font-tabular ml-1 font-semibold text-[#0a1a38]">
                      {stats.surveyCount}件
                    </span>
                  </>
                )}
              </p>
            </div>

            {/* Quiet Chart Notation Legend */}
            <div className="mt-5 flex flex-wrap items-center gap-x-5 gap-y-2 text-xs text-[#6f87ad]">
              <span className="inline-flex items-center gap-2">
                <span className="inline-block w-5 border-t-[2.4px] border-solid border-[#0a1a38]" />
                観測実績
              </span>
              <span className="inline-flex items-center gap-2">
                <span className="inline-block w-5 border-t-[2.2px] border-dashed border-[#3d7be0]" />
                論文予測
              </span>
              <span className="inline-flex items-center gap-2">
                <span className="inline-block h-2.5 w-5 rounded-sm border border-[#c3d2ea] bg-[#3d7be0]/15" />
                信頼区間
              </span>
            </div>
          </div>

          {/* Right Column: Interactive Hero Spotlight */}
          <div className="lg:col-span-7">
            <HeroSpotlight
              indicators={indicators}
              onSelectIndicator={onSelectIndicator}
            />
          </div>
        </div>
      </div>
    </header>
  );
};
