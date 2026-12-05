import React, { useEffect, useState } from 'react';
import {
  Check,
  ChevronLeft,
  ChevronRight,
  Copy,
  ExternalLink,
  Link2,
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
  const isSurveySelected = indicator.tags.includes('アンケート選出');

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

  const metaItems: string[] = [`${indicator.horizonYear}年まで予測`];
  if (indicator.hasRetrospective) metaItems.push('過去予測の答え合わせ');
  if (indicator.hasMultiPaperComparison) metaItems.push('複数論文比較');
  if (indicator.hasUncertaintyBand) metaItems.push('信頼区間あり');

  return (
    <div
      className="fixed inset-0 z-50 flex items-start justify-center overflow-y-auto bg-[#0a1a38]/55 p-3 sm:p-6 lg:p-8"
      onClick={onClose}
      role="dialog"
      aria-modal="true"
      aria-labelledby="indicator-modal-title"
    >
      <div
        className="animate-modal-in relative my-auto w-full max-w-5xl overflow-hidden rounded-2xl border border-[#c3d2ea] bg-white"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Solid Sticky Modal Navigation Bar */}
        <div className="sticky top-0 z-30 flex items-center justify-between gap-3 border-b border-[#dce6f4] bg-white px-5 py-3.5 sm:px-7">
          <div className="flex items-center gap-2.5 text-xs">
            <span className="font-semibold text-[#0a1a38]">
              {cat?.label ?? indicator.categoryLabel}
            </span>
            <span className="text-[#c3d2ea]" aria-hidden="true">
              ·
            </span>
            <span className="font-tabular font-medium text-[#6f87ad]">
              {currentIndex + 1} / {totalCount}
            </span>
          </div>

          <div className="flex items-center gap-2">
            {/* Deep-link Share Button */}
            <button
              type="button"
              onClick={handleCopyUrl}
              className={`inline-flex items-center gap-1.5 rounded-lg border px-3 py-1.5 text-xs font-semibold transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-[#3d7be0] ${
                copiedUrl
                  ? 'border-[#0a1a38] bg-[#0a1a38] text-white'
                  : 'border-[#c3d2ea] bg-white text-[#4b5e80] hover:border-[#0a1a38] hover:text-[#0a1a38]'
              }`}
              title="この指標への直リンクURLをコピー"
            >
              {copiedUrl ? (
                <>
                  <Check className="h-3.5 w-3.5" />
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
              <div className="inline-flex items-center rounded-lg border border-[#c3d2ea] bg-white">
                <button
                  type="button"
                  onClick={onPrev}
                  className="inline-flex items-center gap-1 rounded-l-lg px-2.5 py-1.5 text-xs font-semibold text-[#4b5e80] transition-colors hover:bg-[#f2f6fc] hover:text-[#0a1a38]"
                  title="前の指標 (←)"
                >
                  <ChevronLeft className="h-3.5 w-3.5" />
                  <span className="hidden sm:inline">前へ</span>
                </button>
                <span className="h-4 w-px bg-[#dce6f4]" />
                <button
                  type="button"
                  onClick={onNext}
                  className="inline-flex items-center gap-1 rounded-r-lg px-2.5 py-1.5 text-xs font-semibold text-[#4b5e80] transition-colors hover:bg-[#f2f6fc] hover:text-[#0a1a38]"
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
              className="inline-flex h-8 w-8 items-center justify-center rounded-lg border border-[#c3d2ea] bg-white text-[#4b5e80] transition-colors hover:border-[#0a1a38] hover:bg-[#f2f6fc] hover:text-[#0a1a38]"
            >
              <X className="h-4 w-4" />
            </button>
          </div>
        </div>

        {/* Scrollable Content */}
        <div className="p-5 sm:p-7 lg:p-9">
          {/* Editorial Header */}
          <div className="mb-7 grid grid-cols-1 gap-6 lg:grid-cols-12 lg:items-start">
            <div className="lg:col-span-8">
              <div className="mb-2.5 flex flex-wrap items-center gap-x-2 gap-y-1 text-xs font-medium text-[#4b5e80]">
                {metaItems.map((label, idx) => (
                  <React.Fragment key={label}>
                    {idx > 0 && (
                      <span className="text-[#c3d2ea]" aria-hidden="true">
                        ·
                      </span>
                    )}
                    <span>{label}</span>
                  </React.Fragment>
                ))}
                {isSurveySelected && (
                  <>
                    <span className="text-[#c3d2ea]" aria-hidden="true">
                      ·
                    </span>
                    <span className="font-semibold text-[#7a5a00]">6ペルソナ調査選出</span>
                  </>
                )}
              </div>

              <h2
                id="indicator-modal-title"
                className="display-heading text-2xl leading-[1.28] font-bold text-[#0a1a38] sm:text-[28px]"
              >
                {indicator.title}
              </h2>
              <p className="mt-2.5 text-sm leading-[1.7] text-[#4b5e80]">
                {indicator.subtitle}
              </p>

              {indicator.tags.length > 0 && (
                <div className="mt-3.5 flex flex-wrap gap-1.5">
                  {indicator.tags.map((tag) => (
                    <span
                      key={tag}
                      className="rounded-md bg-[#f2f6fc] px-2.5 py-1 text-[11px] font-medium text-[#4b5e80]"
                    >
                      #{tag}
                    </span>
                  ))}
                </div>
              )}
            </div>

            {/* Uniform Tinted Headline Stat Panel */}
            <div className="rounded-2xl border border-[#c3d2ea] bg-[#f2f6fc] p-5 lg:col-span-4">
              <div className="flex items-center justify-between text-xs font-semibold text-[#4b5e80]">
                <span>代表推計サマリー</span>
                <span className="font-tabular text-[#0a1a38]">
                  {indicator.headlineStat.year}年
                </span>
              </div>
              <div className="mt-2.5 font-tabular text-[21px] leading-tight font-bold tracking-tight text-[#0a1a38]">
                {indicator.headlineStat.valueText}
              </div>
              <p className="mt-2 text-xs leading-relaxed text-[#4b5e80]">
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
              <div className="rounded-2xl border border-[#c3d2ea] bg-white p-6 lg:col-span-7">
                <h3 className="mb-3 border-b border-[#dce6f4] pb-2.5 text-sm font-bold text-[#0a1a38]">
                  このグラフが示す未来
                </h3>
                <p className="text-sm leading-[1.82] text-[#0a1a38]">{indicator.summary}</p>
              </div>

              {/* Assumptions */}
              <div className="rounded-2xl border border-[#c3d2ea] bg-white p-6 lg:col-span-5">
                <h3 className="mb-3 border-b border-[#dce6f4] pb-2.5 text-sm font-bold text-[#0a1a38]">
                  主な前提条件
                </h3>
                <ul className="space-y-3 text-[13px] leading-[1.7] text-[#4b5e80]">
                  {indicator.assumptions.map((item, idx) => (
                    <li key={idx} className="flex items-start gap-2.5">
                      <span
                        className="mt-2 h-1.5 w-1.5 shrink-0 rounded-xs bg-[#0a1a38]"
                        aria-hidden="true"
                      />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            {/* Uniform Tinted Divergence Analysis Panel */}
            <div className="rounded-2xl border border-[#c3d2ea] bg-[#f2f6fc] p-6">
              <p className="text-xs font-semibold text-[#4b5e80]">論文とシナリオの比較</p>
              <h3 className="display-heading mt-1 text-[17px] font-bold text-[#0a1a38]">
                予測が分かれる理由
              </h3>
              <p className="mt-2.5 text-sm leading-[1.82] text-[#0a1a38]">
                {indicator.divergenceNote}
              </p>
            </div>

            {/* Data Caveat Note */}
            <div className="rounded-xl border border-[#dce6f4] bg-white px-5 py-4 text-xs leading-[1.75] text-[#4b5e80]">
              <div className="font-semibold text-[#0a1a38]">データの読み方と補間</div>
              <p className="mt-1">{indicator.caveat}</p>
            </div>
          </section>

          {/* Grounded Papers Section */}
          <section className="mt-9">
            <div className="mb-5 flex items-baseline justify-between gap-2 border-b border-[#c3d2ea] pb-3">
              <h3 className="display-heading text-lg font-bold text-[#0a1a38]">
                根拠論文と一次データ
              </h3>
              <span className="font-tabular text-xs font-medium text-[#6f87ad]">
                一次ソース{indicator.papers.length}件
              </span>
            </div>

            <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
              {indicator.papers.map((paper) => (
                <article
                  key={paper.id}
                  className="flex flex-col justify-between rounded-2xl border border-[#c3d2ea] bg-white p-5 transition-colors hover:border-[#0a1a38]"
                >
                  <div>
                    {/* Paper Metadata Row */}
                    <div className="mb-3 flex flex-wrap items-center justify-between gap-2 text-[11.5px]">
                      <div className="flex flex-wrap items-center gap-x-2 gap-y-0.5 text-[#4b5e80]">
                        <span className="font-semibold text-[#0a1a38]">
                          {paper.peerReviewed ? '査読済論文' : 'プレプリント・国際報告'}
                        </span>
                        <span className="text-[#c3d2ea]" aria-hidden="true">
                          ·
                        </span>
                        <span>{paper.methodTag}</span>
                      </div>

                      <span className="font-tabular font-bold text-[#0a1a38]">
                        {paper.year}
                      </span>
                    </div>

                    {/* Title & Authors */}
                    <h4 className="text-[15px] leading-snug font-bold text-[#0a1a38]">
                      {paper.title}
                    </h4>
                    <p className="mt-1.5 text-xs text-[#4b5e80]">{paper.authors}</p>
                    <p className="mt-1 text-xs font-semibold text-[#4b5e80]">{paper.venue}</p>

                    {/* Key Assumption */}
                    <div className="mt-4 rounded-xl bg-[#f2f6fc] px-4 py-3 text-xs leading-[1.7] text-[#4b5e80]">
                      <div className="font-semibold text-[#0a1a38]">モデルの前提</div>
                      <p className="mt-1">{paper.keyAssumption}</p>
                    </div>
                  </div>

                  {/* DOI + External Link Footer */}
                  <div className="mt-4 flex flex-wrap items-center justify-between gap-2 border-t border-[#dce6f4] pt-3.5">
                    {paper.doi ? (
                      <button
                        type="button"
                        onClick={() => handleCopyDoi(paper.doi!)}
                        title="DOIをコピー"
                        className="inline-flex max-w-[235px] items-center gap-1.5 rounded-lg border border-[#c3d2ea] bg-white px-2.5 py-1.5 font-tabular text-[11px] text-[#4b5e80] transition-colors hover:border-[#0a1a38] hover:text-[#0a1a38]"
                      >
                        <span className="truncate">DOI {paper.doi}</span>
                        {copiedDoi === paper.doi ? (
                          <Check className="h-3.5 w-3.5 shrink-0 text-[#3d7be0]" />
                        ) : (
                          <Copy className="h-3.5 w-3.5 shrink-0 text-[#6f87ad]" />
                        )}
                      </button>
                    ) : (
                      <span className="font-tabular text-[11px] text-[#6f87ad]">
                        公式レポート・公開データ
                      </span>
                    )}

                    <a
                      href={paper.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 rounded-lg bg-[#0a1a38] px-3 py-1.5 text-xs font-semibold text-white transition-colors hover:bg-[#16315e]"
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
