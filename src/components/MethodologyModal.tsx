import React, { useEffect } from 'react';
import { X } from 'lucide-react';
import { AidbLogo } from './AidbLogo';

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
      className="fixed inset-0 z-50 flex items-center justify-center overflow-y-auto bg-[#0a1a38]/55 p-4"
      onClick={onClose}
      role="dialog"
      aria-modal="true"
      aria-labelledby="methodology-modal-title"
    >
      <div
        className="animate-modal-in relative my-auto w-full max-w-2xl overflow-hidden rounded-2xl border border-[#c3d2ea] bg-white"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header */}
        <div className="border-b border-[#c3d2ea] bg-[#f2f6fc] px-6 py-5">
          <div className="flex items-center justify-between gap-3">
            <div className="flex items-center gap-3">
              <AidbLogo className="h-6 w-auto text-[#0a1a38]" aria-label="AIDB" />
              <div>
                <p className="text-[11px] font-semibold text-[#4b5e80]">AIDB編集方針</p>
                <h2
                  id="methodology-modal-title"
                  className="display-heading text-lg font-bold text-[#0a1a38]"
                >
                  編集方針とデータ設計
                </h2>
              </div>
            </div>
            <button
              type="button"
              onClick={onClose}
              aria-label="閉じる"
              className="inline-flex h-8 w-8 items-center justify-center rounded-lg border border-[#c3d2ea] bg-white text-[#4b5e80] transition-colors hover:border-[#0a1a38] hover:text-[#0a1a38]"
            >
              <X className="h-4 w-4" />
            </button>
          </div>
        </div>

        {/* Body */}
        <div className="max-h-[76vh] space-y-6 overflow-y-auto p-6 text-sm leading-[1.75] text-[#4b5e80]">
          {/* Section 1 */}
          <section>
            <h3 className="text-[15px] font-bold text-[#0a1a38]">
              一次公表値からの再描画
            </h3>
            <p className="mt-2 text-[13.5px] leading-[1.8]">
              本サイトは査読論文や国際研究報告の本文、表、補足資料、公開データリポジトリに掲載された主要数値（ベンチマーク年、中央値、信頼区間）を抽出し、統一フォーマットで再描画しています。図版の転載は行わず、すべてのグラフに原論文の書誌情報、DOI、参照リンクを明記しています。
            </p>
          </section>

          {/* Section 2 */}
          <section className="border-t border-[#dce6f4] pt-6">
            <h3 className="text-[15px] font-bold text-[#0a1a38]">
              グラフ記号の統一ルール
            </h3>
            <p className="mt-2 text-[13.5px] leading-[1.8]">
              異なる分野の論文を一目で比較できるよう、すべてのグラフで以下の線種と色を統一しています。
            </p>

            <div className="mt-3.5 grid grid-cols-1 gap-3 rounded-xl border border-[#dce6f4] bg-[#f2f6fc] p-4 text-xs sm:grid-cols-2">
              <div className="flex items-center gap-2.5">
                <span className="inline-block w-7 border-t-[2.4px] border-solid border-[#0a1a38]" />
                <span>
                  <strong className="text-[#0a1a38]">実線（紺）</strong> 観測と統計の実績値
                </span>
              </div>
              <div className="flex items-center gap-2.5">
                <span className="inline-block w-7 border-t-[2.2px] border-dashed border-[#3d7be0]" />
                <span>
                  <strong className="text-[#0a1a38]">破線（青）</strong> ベースライン予測
                </span>
              </div>
              <div className="flex items-center gap-2.5">
                <span className="inline-block w-7 border-t-[2.1px] border-dashed border-[#b07d00]" />
                <span>
                  <strong className="text-[#0a1a38]">破線（黄土）</strong> 別論文モデルと過去予測
                </span>
              </div>
              <div className="flex items-center gap-2.5">
                <span className="inline-block h-3.5 w-7 rounded-sm border border-[#c3d2ea] bg-[#3d7be0]/15" />
                <span>
                  <strong className="text-[#0a1a38]">淡色帯</strong> 95%信頼区間と予測レンジ
                </span>
              </div>
              <div className="flex items-center gap-2.5">
                <span className="inline-block w-7 border-t-[2px] border-dashed border-[#1e6f78]" />
                <span>
                  <strong className="text-[#0a1a38]">破線（青緑）</strong> 楽観・低排出シナリオ
                </span>
              </div>
              <div className="flex items-center gap-2.5">
                <span className="inline-block w-7 border-t-[2px] border-dashed border-[#a63a3a]" />
                <span>
                  <strong className="text-[#0a1a38]">破線（臙脂）</strong> 悲観・高排出シナリオ
                </span>
              </div>
            </div>
          </section>

          {/* Section 3 */}
          <section className="border-t border-[#dce6f4] pt-6">
            <h3 className="text-[15px] font-bold text-[#0a1a38]">
              論文間の差と前提条件の読み方
            </h3>
            <p className="mt-2 text-[13.5px] leading-[1.8]">
              科学的な未来予測は、政策、技術の学習曲線、出生率の決定要因、物理フィードバックといった前提条件を置いたときに導かれる条件付きの経路です。各指標の詳細画面では、複数の査読論文で推計値が分かれる構造的な理由を「予測が分かれる理由」欄で整理しています。1970〜2000年代の過去予測を現在の観測実績と突き合わせた検証指標も収録しています。
            </p>
          </section>
        </div>

        {/* Footer */}
        <div className="flex items-center justify-end border-t border-[#dce6f4] bg-[#f2f6fc] px-6 py-4">
          <button
            type="button"
            onClick={onClose}
            className="rounded-xl bg-[#0a1a38] px-5 py-2 text-xs font-semibold text-white transition-colors hover:bg-[#16315e]"
          >
            閉じる
          </button>
        </div>
      </div>
    </div>
  );
};
