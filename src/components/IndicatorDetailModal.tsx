import React, { useEffect, useState } from 'react';
import {
  AlertCircle,
  BookOpen,
  Check,
  ChevronLeft,
  ChevronRight,
  Copy,
  ExternalLink,
  GitCompare,
  History,
  Info,
  Layers,
  Link2,
  ListChecks,
  Scale,
  ShieldCheck,
  X,
} from 'lucide-react';
import type { ForecastIndicator } from '../types/forecast';
import { CATEGORY_MAP } from '../utils/categories';
import { InteractiveForecastChart } from './InteractiveForecastChart';

interface IndicatorDetailModalProps {
  indicator: ForecastIndicator;
  currentIndex: number;
  totalCount: number;
  onClose: () => void;
  onPrev: () => void;
  onNext: () => void;
}

export const IndicatorDetailModal: React.FC<IndicatorDetailModalProps> = ({
  indicator,
  currentIndex,
  totalCount,
  onClose,
  onPrev,
  onNext,
}) => {
  const [copiedDoi, setCopiedDoi] = useState<string | null>(null);
  const [copiedUrl, setCopiedUrl] = useState(false);
  const cat = CATEGORY_MAP[indicator.category];

  useEffect(() => {
    setCopiedUrl(false);
    setCopiedDoi(null);
  }, [indicator.id]);

  useEffect(() => {
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        e.preventDefault();
        onClose();
      } else if (e.key === 'ArrowLeft' && totalCount > 1) {
        e.preventDefault();
        onPrev();
      } else if (e.key === 'ArrowRight' && totalCount > 1) {
        e.preventDefault();
        onNext();
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [onClose, onPrev, onNext, totalCount]);

  const handleCopyDoi = async (doi: string) => {
    try {
      await navigator.clipboard.writeText(doi);
      setCopiedDoi(doi);
      window.setTimeout(() => {
        setCopiedDoi((cur) => (cur === doi ? null : cur));
      }, 1800);
    } catch {
      // Clipboard API unavailable in non-secure context; ignore gracefully
    }
  };

  const handleCopyUrl = async () => {
    try {
      const shareUrl = `${window.location.origin}${window.location.pathname}${window.location.search}#indicator=${encodeURIComponent(indicator.id)}`;
      await navigator.clipboard.writeText(shareUrl);
      setCopiedUrl(true);
      window.setTimeout(() => {
        setCopiedUrl(false);
      }, 1800);
    } catch {
      // Clipboard API unavailable in non-secure context; ignore gracefully
    }
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-start justify-center overflow-y-auto bg-[#12161D]/62 p-2 backdrop-blur-[3px] sm:p-5 lg:p-8"
      onClick={onClose}
      role="dialog"
      aria-modal="true"
      aria-labelledby="indicator-modal-title"
    >
      <div
        className="animate-modal-in relative my-auto w-full max-w-5xl overflow-hidden rounded-2xl border border-[#D8D1C2] bg-[#F6F4EE] shadow-[0_28px_70px_-18px_rgba(18,22,29,0.45)]"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Top Category Accent Hairline */}
        <div className="h-[3px] w-full" style={{ backgroundColor: cat.accentBarHex }} />

        {/* Sticky Modal Navigation Bar */}
        <div className="sticky top-0 z-30 flex items-center justify-between gap-3 border-b border-[#E4DFD3] bg-white/95 px-4 py-3 backdrop-blur-md sm:px-6">
          <div className="flex items-center gap-2.5">
            <span
              className={`inline-flex items-center gap-1.5 rounded-full border px-2.5 py-0.5 text-[11px] font-semibold ${cat.badgeBg} ${cat.badgeText} ${cat.badgeBorder}`}
            >
              <span
                className="h-1.5 w-1.5 rounded-full"
                style={{ backgroundColor: cat.accentDot }}
              />
              {indicator.categoryLabel}
            </span>
            <span className="font-tabular text-xs font-medium text-[#78716C]">
              {currentIndex + 1} / {totalCount}
            </span>
          </div>

          <div className="flex items-center gap-1.5 sm:gap-2">
            {/* Deep-link Share Button */}
            <button
              type="button"
              onClick={handleCopyUrl}
              className={`inline-flex items-center gap-1.5 rounded-lg border px-2.5 py-1.5 text-xs font-medium transition-colors ${
                copiedUrl
                  ? 'border-emerald-300 bg-emerald-50 text-emerald-800'
                  : 'border-[#DDD6C7] bg-[#FAF8F3] text-[#4B5563] hover:border-[#12161D] hover:bg-white hover:text-[#12161D]'
              }`}
              title="この指標への直リンクURLをコピー"
            >
              {copiedUrl ? (
                <>
                  <Check className="h-3.5 w-3.5 text-emerald-600" />
                  <span>コピー済</span>
                </>
              ) : (
                <>
                  <Link2 className="h-3.5 w-3.5" />
                  <span className="hidden sm:inline">URLをコピー</span>
                </>
              )}
            </button>

            {totalCount > 1 && (
              <div className="inline-flex items-center rounded-lg border border-[#DDD6C7] bg-white">
                <button
                  type="button"
                  onClick={onPrev}
                  className="inline-flex items-center gap-1 rounded-l-lg px-2.5 py-1.5 text-xs font-medium text-[#4B5563] transition-colors hover:bg-[#FAF8F3] hover:text-[#12161D]"
                  title="前の指標 (←)"
                >
                  <ChevronLeft className="h-3.5 w-3.5" />
                  <span className="hidden sm:inline">前へ</span>
                </button>
                <span className="h-4 w-px bg-[#E4DFD3]" />
                <button
                  type="button"
                  onClick={onNext}
                  className="inline-flex items-center gap-1 rounded-r-lg px-2.5 py-1.5 text-xs font-medium text-[#4B5563] transition-colors hover:bg-[#FAF8F3] hover:text-[#12161D]"
                  title="次の指標 (→)"
                >
                  <span className="hidden sm:inline">次へ</span>
                  <ChevronRight className="h-3.5 w-3.5" />
                </button>
              </div>
            )}

            <button
              type="button"
              onClick={onClose}
              aria-label="モーダルを閉じる"
              className="inline-flex h-8 w-8 items-center justify-center rounded-lg border border-[#DDD6C7] bg-white text-[#57534E] transition-colors hover:border-[#12161D] hover:bg-[#FAF8F3] hover:text-[#12161D]"
            >
              <X className="h-4 w-4" />
            </button>
          </div>
        </div>

        {/* Scrollable Content */}
        <div className="p-4 sm:p-6 lg:p-8">
          {/* Editorial Header */}
          <div className="mb-6 grid grid-cols-1 gap-5 lg:grid-cols-12 lg:items-start">
            <div className="lg:col-span-8">
              <div className="mb-2.5 flex flex-wrap items-center gap-1.5">
                <span className="rounded-full border border-[#DDD6C7] bg-white px-2.5 py-0.5 font-tabular text-[11px] font-semibold text-[#57534E]">
                  予測ホライズン: 〜{indicator.horizonYear}年
                </span>
                {indicator.hasRetrospective && (
                  <span className="inline-flex items-center gap-1 rounded-full border border-[#F2D3A4] bg-[#FDF4E7] px-2.5 py-0.5 text-[11px] font-semibold text-[#92400E]">
                    <History className="h-3 w-3" />
                    過去予測の答え合わせ
                  </span>
                )}
                {indicator.hasMultiPaperComparison && (
                  <span className="inline-flex items-center gap-1 rounded-full border border-[#BFD3FA] bg-[#EDF3FE] px-2.5 py-0.5 text-[11px] font-semibold text-[#1E40AF]">
                    <GitCompare className="h-3 w-3" />
                    複数論文比較
                  </span>
                )}
                {indicator.hasUncertaintyBand && (
                  <span className="inline-flex items-center gap-1 rounded-full border border-[#E4DFD3] bg-[#FAF8F3] px-2.5 py-0.5 text-[11px] font-medium text-[#57534E]">
                    <Layers className="h-3 w-3" />
                    信頼区間・シナリオ幅あり
                  </span>
                )}
              </div>

              <h2
                id="indicator-modal-title"
                className="font-editorial text-2xl leading-[1.3] font-bold text-[#12161D] sm:text-[28px]"
              >
                {indicator.title}
              </h2>
              <p className="mt-2 text-sm leading-relaxed text-[#4B5563]">
                {indicator.subtitle}
              </p>

              {indicator.tags.length > 0 && (
                <div className="mt-3 flex flex-wrap gap-1.5">
                  {indicator.tags.map((tag) => (
                    <span
                      key={tag}
                      className="rounded border border-[#E4DFD3] bg-[#FAF8F3] px-2 py-0.5 text-[11px] font-medium text-[#57534E]"
                    >
                      #{tag}
                    </span>
                  ))}
                </div>
              )}
            </div>

            {/* Headline Stat Highlight Card */}
            <div className="rounded-xl border border-[#E4DFD3] border-l-[3.5px] bg-white p-4 shadow-[0_6px_18px_-14px_rgba(18,22,29,0.16)] lg:col-span-4" style={{ borderLeftColor: cat.accentBarHex }}>
              <div className="flex items-center justify-between text-[11px] font-semibold text-[#78716C]">
                <span>代表予測サマリー</span>
                <span className="font-tabular rounded border border-[#E4DFD3] bg-[#FAF8F3] px-1.5 py-0.5 text-[#12161D]">
                  {indicator.headlineStat.year}年
                </span>
              </div>
              <div className="mt-2 font-tabular text-[22px] leading-tight font-bold tracking-tight text-[#12161D]">
                {indicator.headlineStat.valueText}
              </div>
              <p className="mt-2 text-xs leading-relaxed text-[#4B5563]">
                {indicator.headlineStat.deltaText}
              </p>
            </div>
          </div>

          {/* Interactive SVG Forecast Chart */}
          <InteractiveForecastChart indicator={indicator} />

          {/* Editorial Analysis Section */}
          <section className="mt-7 space-y-5">
            <div className="grid grid-cols-1 gap-5 lg:grid-cols-12">
              {/* Summary */}
              <div className="rounded-xl border border-[#E4DFD3] bg-white p-5 lg:col-span-7">
                <h3 className="mb-3 flex items-center gap-2 border-b border-[#EFECE3] pb-2.5 text-sm font-bold text-[#12161D]">
                  <Info className="h-4 w-4 text-[#1D4ED8]" />
                  このグラフが示す未来
                </h3>
                <p className="text-sm leading-[1.9] text-[#374151]">{indicator.summary}</p>
              </div>

              {/* Assumptions */}
              <div className="rounded-xl border border-[#E4DFD3] bg-white p-5 lg:col-span-5">
                <h3 className="mb-3 flex items-center gap-2 border-b border-[#EFECE3] pb-2.5 text-sm font-bold text-[#12161D]">
                  <ListChecks className="h-4 w-4 text-[#57534E]" />
                  主な前提条件
                </h3>
                <ul className="space-y-2.5 text-[13px] leading-relaxed text-[#374151]">
                  {indicator.assumptions.map((item, idx) => (
                    <li key={idx} className="flex items-start gap-2.5">
                      <span
                        className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full"
                        style={{ backgroundColor: cat.accentDot }}
                      />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            {/* Nature News & Views Style Divergence Highlight Callout */}
            <div className="rounded-r-xl border border-[#E6D4B4] border-l-[4px] border-l-[#B45309] bg-gradient-to-r from-[#FDF7EB] via-[#FFFDF9] to-white p-5 sm:p-6">
              <div className="mb-1 font-tabular text-[10px] font-bold tracking-[0.14em] text-[#B45309] uppercase">
                MODEL DIVERGENCE · NEWS &amp; VIEWS
              </div>
              <h3 className="mb-2.5 flex items-center gap-2 font-editorial text-[15.5px] font-bold text-[#451A03]">
                <Scale className="h-4 w-4 text-[#B45309]" />
                なぜ予測が分かれるのか（論文・シナリオ間のズレ）
              </h3>
              <p className="text-sm leading-[1.88] text-[#451A03]/90">
                {indicator.divergenceNote}
              </p>
            </div>

            {/* Data Caveat Note */}
            <div className="flex items-start gap-2.5 rounded-lg border border-[#E4DFD3] bg-[#EFECE3]/65 px-4 py-3 text-xs leading-relaxed text-[#57534E]">
              <AlertCircle className="mt-0.5 h-4 w-4 shrink-0 text-[#78716C]" />
              <div>
                <span className="font-semibold text-[#12161D]">
                  データの読み方・補間に関する注記：
                </span>
                {indicator.caveat}
              </div>
            </div>
          </section>

          {/* Grounded Papers Section */}
          <section className="mt-8">
            <div className="mb-4">
              <div className="flex items-baseline justify-between gap-2 pb-2">
                <h3 className="flex items-center gap-2 font-editorial text-lg font-bold text-[#12161D]">
                  <BookOpen className="h-4.5 w-4.5 text-[#1D4ED8]" />
                  根拠論文・一次データ
                </h3>
                <span className="font-tabular text-xs font-medium text-[#78716C]">
                  PRIMARY SOURCES ({indicator.papers.length})
                </span>
              </div>
              <div className="editorial-rule-double-thin" />
            </div>

            <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
              {indicator.papers.map((paper) => (
                <article
                  key={paper.id}
                  className="flex flex-col justify-between rounded-xl border border-[#E4DFD3] bg-white p-5 transition-colors hover:border-[#BDB5A4]"
                >
                  <div>
                    {/* Paper Badges */}
                    <div className="mb-3 flex flex-wrap items-center gap-1.5">
                      {paper.peerReviewed ? (
                        <span className="inline-flex items-center gap-1 rounded-full border border-[#B5DFD9] bg-[#EAF6F4] px-2.5 py-0.5 text-[10.5px] font-semibold text-[#115E59]">
                          <ShieldCheck className="h-3 w-3" />
                          査読済論文
                        </span>
                      ) : (
                        <span className="inline-flex items-center gap-1 rounded-full border border-[#DDD6C7] bg-[#FAF8F3] px-2.5 py-0.5 text-[10.5px] font-medium text-[#57534E]">
                          プレプリント・国際報告
                        </span>
                      )}

                      <span className="rounded-full border border-[#BFD3FA] bg-[#EDF3FE] px-2.5 py-0.5 text-[10.5px] font-medium text-[#1E40AF]">
                        {paper.methodTag}
                      </span>

                      <span className="font-tabular ml-auto rounded border border-[#E4DFD3] bg-[#FAF8F3] px-2 py-0.5 text-[11px] font-bold text-[#12161D]">
                        {paper.year}
                      </span>
                    </div>

                    {/* Title & Authors */}
                    <h4 className="font-masthead text-[15px] leading-snug font-semibold text-[#12161D]">
                      {paper.title}
                    </h4>
                    <p className="mt-1.5 text-xs text-[#6B7280]">{paper.authors}</p>
                    <p className="mt-1 text-xs font-semibold text-[#374151] italic">
                      {paper.venue}
                    </p>

                    {/* Key Assumption */}
                    <div className="mt-3.5 rounded-lg border border-[#ECE7DC] bg-[#FAF8F3] px-3.5 py-2.5 text-xs leading-relaxed text-[#4B5563]">
                      <span className="font-semibold text-[#12161D]">モデル・前提の要旨：</span>
                      {paper.keyAssumption}
                    </div>
                  </div>

                  {/* DOI + External Link Footer */}
                  <div className="mt-4 flex flex-wrap items-center justify-between gap-2 border-t border-[#EFECE3] pt-3">
                    {paper.doi ? (
                      <button
                        type="button"
                        onClick={() => handleCopyDoi(paper.doi!)}
                        title="DOIをコピー"
                        className="inline-flex max-w-[235px] items-center gap-1.5 rounded border border-[#E4DFD3] bg-[#FAF8F3] px-2.5 py-1 font-tabular text-[10.5px] text-[#57534E] transition-colors hover:border-[#12161D] hover:bg-white hover:text-[#12161D]"
                      >
                        <span className="truncate">DOI: {paper.doi}</span>
                        {copiedDoi === paper.doi ? (
                          <Check className="h-3 w-3 shrink-0 text-emerald-600" />
                        ) : (
                          <Copy className="h-3 w-3 shrink-0 text-[#8C8577]" />
                        )}
                      </button>
                    ) : (
                      <span className="font-tabular text-[10.5px] text-[#8C8577]">
                        公式レポート / 公開データ
                      </span>
                    )}

                    <a
                      href={paper.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1 rounded-md border border-[#BFD3FA] bg-[#EDF3FE] px-2.5 py-1 text-xs font-semibold text-[#1D4ED8] transition-colors hover:border-[#1D4ED8] hover:bg-[#1D4ED8] hover:text-white"
                    >
                      <span>原論文を開く</span>
                      <ExternalLink className="h-3 w-3" />
                    </a>
                  </div>
                </article>
              ))}
            </div>
          </section>
        </div>
      </div>
    </div>
  );
};
