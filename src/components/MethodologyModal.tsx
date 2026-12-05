import React, { useEffect } from 'react';
import { BookOpenCheck, FileCheck2, GitCompare, Layers, X } from 'lucide-react';

interface MethodologyModalProps {
  onClose: () => void;
}

export const MethodologyModal: React.FC<MethodologyModalProps> = ({ onClose }) => {
  useEffect(() => {
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKey);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', handleKey);
    };
  }, [onClose]);

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center overflow-y-auto bg-[#12161D]/60 p-4 backdrop-blur-[3px]"
      onClick={onClose}
      role="dialog"
      aria-modal="true"
      aria-labelledby="methodology-modal-title"
    >
      <div
        className="animate-modal-in relative my-auto w-full max-w-2xl overflow-hidden rounded-2xl border border-[#D8D1C2] bg-white shadow-[0_28px_70px_-18px_rgba(18,22,29,0.45)]"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Top Archival Ink Bar */}
        <div className="h-[3px] w-full bg-[#12161D]" />

        {/* Header */}
        <div className="border-b border-[#E4DFD3] bg-[#F6F4EE] px-6 py-4">
          <div className="flex items-center justify-between gap-3">
            <div>
              <div className="font-tabular text-[10px] font-semibold tracking-[0.14em] text-[#78716C] uppercase">
                EDITORIAL POLICY &amp; METHODOLOGY
              </div>
              <div className="mt-1 flex items-center gap-2">
                <BookOpenCheck className="h-5 w-5 text-[#1D4ED8]" />
                <h2
                  id="methodology-modal-title"
                  className="font-editorial text-lg font-bold text-[#12161D]"
                >
                  編集方針・データ設計
                </h2>
              </div>
            </div>
            <button
              type="button"
              onClick={onClose}
              aria-label="閉じる"
              className="inline-flex h-8 w-8 items-center justify-center rounded-lg border border-[#DDD6C7] bg-white text-[#57534E] transition-colors hover:border-[#12161D] hover:text-[#12161D]"
            >
              <X className="h-4 w-4" />
            </button>
          </div>
        </div>

        {/* Body */}
        <div className="max-h-[76vh] space-y-6 overflow-y-auto p-6 text-sm leading-relaxed text-[#374151]">
          {/* Section A */}
          <div className="flex items-start gap-3.5">
            <div className="mt-0.5 flex h-8 w-8 shrink-0 items-center justify-center rounded-lg border border-[#BFD3FA] bg-[#EDF3FE] text-[#1D4ED8]">
              <FileCheck2 className="h-4 w-4" />
            </div>
            <div>
              <h3 className="font-editorial font-bold text-[#12161D]">
                1. 一次公表値からの再プロット原則（無断転載の回避）
              </h3>
              <p className="mt-1.5 text-[13.5px] leading-[1.8] text-[#4B5563]">
                本サイトは査読論文や国際研究報告の図版（PDF・画像）を無断転載するのではなく、原論文の本文・表・補足資料・公開データリポジトリに公表された主要数値（ベンチマーク年・中央値・信頼区間等）を抽出し、統一的なビジュアル言語で再描画しています。すべてのグラフには原論文の書誌情報・DOI・リンクを明記しています。
              </p>
            </div>
          </div>

          {/* Section B */}
          <div className="flex items-start gap-3.5">
            <div className="mt-0.5 flex h-8 w-8 shrink-0 items-center justify-center rounded-lg border border-[#E4DFD3] bg-[#FAF8F3] text-[#12161D]">
              <Layers className="h-4 w-4" />
            </div>
            <div className="w-full">
              <h3 className="font-editorial font-bold text-[#12161D]">
                2. グラフ記号の見方（実績・予測・不確実性バンド）
              </h3>
              <p className="mt-1.5 text-[13.5px] leading-[1.8] text-[#4B5563]">
                異なる分野の論文を一目で比較できるよう、すべてのグラフで以下の視覚ルールを統一しています。
              </p>

              <div className="mt-3 grid grid-cols-1 gap-2.5 rounded-xl border border-[#E4DFD3] bg-[#FAF8F3] p-4 text-xs sm:grid-cols-2">
                <div className="flex items-center gap-2.5">
                  <span className="inline-block w-7 border-t-[2.5px] border-solid border-[#1E293B]" />
                  <span>
                    <strong className="text-[#12161D]">実線（濃紺）</strong>：観測・統計の実績値
                  </span>
                </div>
                <div className="flex items-center gap-2.5">
                  <span className="inline-block w-7 border-t-[2.5px] border-dashed border-[#2563EB]" />
                  <span>
                    <strong className="text-[#12161D]">破線（青）</strong>：標準・ベースライン予測
                  </span>
                </div>
                <div className="flex items-center gap-2.5">
                  <span className="inline-block w-7 border-t-[2.5px] border-dashed border-[#D97706]" />
                  <span>
                    <strong className="text-[#12161D]">破線（琥珀）</strong>：別論文モデル / 過去予測
                  </span>
                </div>
                <div className="flex items-center gap-2.5">
                  <span className="inline-block h-3.5 w-7 rounded bg-[#2563EB]/20 ring-1 ring-[#2563EB]/30" />
                  <span>
                    <strong className="text-[#12161D]">半透明の帯</strong>：95%信頼区間・予測レンジ
                  </span>
                </div>
                <div className="flex items-center gap-2.5">
                  <span className="inline-block w-7 border-t-[2.5px] border-dashed border-[#059669]" />
                  <span>
                    <strong className="text-[#12161D]">破線（緑）</strong>：楽観・低排出シナリオ
                  </span>
                </div>
                <div className="flex items-center gap-2.5">
                  <span className="inline-block w-7 border-t-[2.5px] border-dashed border-[#DC2626]" />
                  <span>
                    <strong className="text-[#12161D]">破線（赤）</strong>：悲観・高排出シナリオ
                  </span>
                </div>
              </div>
            </div>
          </div>

          {/* Section C */}
          <div className="flex items-start gap-3.5">
            <div className="mt-0.5 flex h-8 w-8 shrink-0 items-center justify-center rounded-lg border border-[#F2D3A4] bg-[#FDF4E7] text-[#B45309]">
              <GitCompare className="h-4 w-4" />
            </div>
            <div>
              <h3 className="font-editorial font-bold text-[#12161D]">
                3. 論文間の「ズレ」と前提条件の読み方
              </h3>
              <p className="mt-1.5 text-[13.5px] leading-[1.8] text-[#4B5563]">
                科学的な未来予測は「予言」ではなく、「特定の前提条件（政策・技術学習曲線・出生率要因・物理フィードバック）を置いた場合に導かれる条件付き経路」です。本サイトでは単一の数値を鵜呑みにせず、複数論文のズレが生じる構造的理由を各詳細パネルの
                <strong className="text-[#12161D]">「なぜ予測が分かれるのか」</strong>
                欄で解説しています。また、1970〜2000年代の過去予測を現在の観測実績と突き合わせた
                <strong className="text-[#12161D]">「過去予測の答え合わせ」</strong>
                指標も収録しています。
              </p>
            </div>
          </div>
        </div>

        {/* Footer */}
        <div className="flex items-center justify-end border-t border-[#E4DFD3] bg-[#F6F4EE] px-6 py-3.5">
          <button
            type="button"
            onClick={onClose}
            className="rounded-lg bg-[#12161D] px-4 py-1.5 text-xs font-semibold text-white transition-colors hover:bg-[#1D4ED8]"
          >
            閉じる
          </button>
        </div>
      </div>
    </div>
  );
};
