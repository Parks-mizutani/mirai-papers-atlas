import { useCallback, useEffect, useMemo, useState } from 'react';
import { ArrowRight, BookOpen, History, RotateCcw, SearchX } from 'lucide-react';
import { INDICATORS } from './data/indicators';
import type { CategoryId, ForecastIndicator } from './types/forecast';
import { FilterBar, type SortMode, type ViewMode } from './components/FilterBar';
import { IndicatorCard } from './components/IndicatorCard';
import { IndicatorDetailModal } from './components/IndicatorDetailModal';
import { Masthead } from './components/Masthead';
import { MethodologyModal } from './components/MethodologyModal';
import { TimelineMatrixView } from './components/TimelineMatrixView';

function readIndicatorIdFromHash(): string | null {
  if (typeof window === 'undefined') return null;
  const hash = window.location.hash;
  if (!hash) return null;
  const match = hash.match(/^#indicator=([^&]+)/);
  return match ? decodeURIComponent(match[1]) : null;
}

export function App() {
  const [selectedCategory, setSelectedCategory] = useState<CategoryId | 'all'>('all');
  const [onlyMultiPaper, setOnlyMultiPaper] = useState(false);
  const [onlyUncertainty, setOnlyUncertainty] = useState(false);
  const [onlyRetrospective, setOnlyRetrospective] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  const [sortMode, setSortMode] = useState<SortMode>('featured');
  const [viewMode, setViewMode] = useState<ViewMode>('grid');

  const [activeIndicatorId, setActiveIndicatorId] = useState<string | null>(() => {
    const id = readIndicatorIdFromHash();
    return id && INDICATORS.some((ind) => ind.id === id) ? id : null;
  });
  const [methodologyOpen, setMethodologyOpen] = useState(false);

  // Sync URL hash <-> active modal
  useEffect(() => {
    const onHashChange = () => {
      const id = readIndicatorIdFromHash();
      if (id && INDICATORS.some((ind) => ind.id === id)) {
        setActiveIndicatorId(id);
      } else {
        setActiveIndicatorId(null);
      }
    };
    window.addEventListener('hashchange', onHashChange);
    return () => window.removeEventListener('hashchange', onHashChange);
  }, []);

  const openIndicator = useCallback((indicator: ForecastIndicator) => {
    setActiveIndicatorId(indicator.id);
    const nextHash = `#indicator=${encodeURIComponent(indicator.id)}`;
    if (typeof window !== 'undefined' && window.location.hash !== nextHash) {
      window.history.pushState(null, '', nextHash);
    }
  }, []);

  const closeIndicator = useCallback(() => {
    setActiveIndicatorId(null);
    if (typeof window !== 'undefined' && window.location.hash.startsWith('#indicator=')) {
      window.history.pushState(null, '', window.location.pathname + window.location.search);
    }
  }, []);

  // Live top-level editorial stats
  const mastheadStats = useMemo(() => {
    const uniquePapers = new Set<string>();
    let multiPaperCount = 0;
    let retrospectiveCount = 0;

    for (const ind of INDICATORS) {
      if (ind.hasMultiPaperComparison) multiPaperCount++;
      if (ind.hasRetrospective) retrospectiveCount++;
      for (const p of ind.papers) {
        uniquePapers.add(p.doi?.toLowerCase() || `${p.title.toLowerCase()}__${p.year}`);
      }
    }

    return {
      indicatorCount: INDICATORS.length,
      uniquePaperCount: uniquePapers.size,
      multiPaperCount,
      retrospectiveCount,
    };
  }, []);

  // Category counts (computed across all indicators)
  const categoryCounts = useMemo(() => {
    const counts: Record<CategoryId | 'all', number> = {
      all: INDICATORS.length,
      demographics: 0,
      climate: 0,
      energy: 0,
      ai_economy: 0,
    };
    for (const ind of INDICATORS) {
      counts[ind.category] = (counts[ind.category] || 0) + 1;
    }
    return counts;
  }, []);

  // Filter + Sort
  const filteredIndicators = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();

    const filtered = INDICATORS.filter((ind) => {
      if (selectedCategory !== 'all' && ind.category !== selectedCategory) return false;
      if (onlyMultiPaper && !ind.hasMultiPaperComparison) return false;
      if (onlyUncertainty && !ind.hasUncertaintyBand) return false;
      if (onlyRetrospective && !ind.hasRetrospective) return false;

      if (q) {
        const haystack = [
          ind.title,
          ind.subtitle,
          ind.categoryLabel,
          ind.summary,
          ...ind.tags,
          ...ind.papers.flatMap((p) => [p.title, p.authors, p.venue, p.methodTag, p.doi || '']),
        ]
          .join(' ')
          .toLowerCase();

        if (!haystack.includes(q)) return false;
      }

      return true;
    });

    if (sortMode === 'featured') return filtered;

    return [...filtered].sort((a, b) => {
      if (sortMode === 'horizon_desc') {
        return b.horizonYear - a.horizonYear;
      }
      if (sortMode === 'papers_desc') {
        return b.papers.length - a.papers.length;
      }
      if (sortMode === 'newest_paper') {
        const maxA = Math.max(...a.papers.map((p) => p.year), 0);
        const maxB = Math.max(...b.papers.map((p) => p.year), 0);
        return maxB - maxA;
      }
      return 0;
    });
  }, [
    selectedCategory,
    onlyMultiPaper,
    onlyUncertainty,
    onlyRetrospective,
    searchQuery,
    sortMode,
  ]);

  const hasActiveFilters =
    selectedCategory !== 'all' ||
    onlyMultiPaper ||
    onlyUncertainty ||
    onlyRetrospective ||
    searchQuery.trim().length > 0;

  const resetFilters = () => {
    setSelectedCategory('all');
    setOnlyMultiPaper(false);
    setOnlyUncertainty(false);
    setOnlyRetrospective(false);
    setSearchQuery('');
  };

  // Resolve active indicator & Prev/Next navigation within current filtered list (or fallback to all)
  const navPool = useMemo(() => {
    if (!activeIndicatorId) return filteredIndicators;
    if (filteredIndicators.some((ind) => ind.id === activeIndicatorId)) {
      return filteredIndicators;
    }
    return INDICATORS;
  }, [activeIndicatorId, filteredIndicators]);

  const activeIndex = activeIndicatorId
    ? navPool.findIndex((ind) => ind.id === activeIndicatorId)
    : -1;
  const activeIndicator = activeIndex >= 0 ? navPool[activeIndex] : null;

  const handlePrevIndicator = useCallback(() => {
    if (navPool.length <= 1 || activeIndex < 0) return;
    const prevIdx = (activeIndex - 1 + navPool.length) % navPool.length;
    openIndicator(navPool[prevIdx]);
  }, [navPool, activeIndex, openIndicator]);

  const handleNextIndicator = useCallback(() => {
    if (navPool.length <= 1 || activeIndex < 0) return;
    const nextIdx = (activeIndex + 1) % navPool.length;
    openIndicator(navPool[nextIdx]);
  }, [navPool, activeIndex, openIndicator]);

  return (
    <div className="flex min-h-screen flex-col bg-[#F6F4EE] text-[#12161D]">
      {/* Magazine-Cover Masthead + Hero Spotlight */}
      <Masthead
        stats={mastheadStats}
        indicators={INDICATORS}
        onSelectIndicator={openIndicator}
        onOpenMethodology={() => setMethodologyOpen(true)}
      />

      {/* Sticky Discovery & Filter Bar */}
      <FilterBar
        selectedCategory={selectedCategory}
        onSelectCategory={setSelectedCategory}
        categoryCounts={categoryCounts}
        onlyMultiPaper={onlyMultiPaper}
        onToggleMultiPaper={() => setOnlyMultiPaper((v) => !v)}
        onlyUncertainty={onlyUncertainty}
        onToggleUncertainty={() => setOnlyUncertainty((v) => !v)}
        onlyRetrospective={onlyRetrospective}
        onToggleRetrospective={() => setOnlyRetrospective((v) => !v)}
        searchQuery={searchQuery}
        onSearchChange={setSearchQuery}
        sortMode={sortMode}
        onSortChange={setSortMode}
        viewMode={viewMode}
        onViewModeChange={setViewMode}
        totalFiltered={filteredIndicators.length}
        hasActiveFilters={hasActiveFilters}
        onResetFilters={resetFilters}
      />

      {/* Main Gallery Area */}
      <main className="mx-auto w-full max-w-7xl flex-1 px-4 py-8 sm:px-6 lg:px-8">
        {/* Archival-Gold Retrospective Spotlight Callout */}
        {!onlyRetrospective &&
          !searchQuery &&
          selectedCategory === 'all' &&
          mastheadStats.retrospectiveCount > 0 && (
            <div className="mb-7 overflow-hidden rounded-xl border border-[#DFC79C] border-l-[3.5px] border-l-[#B45309] bg-gradient-to-r from-[#FDF7EB] via-[#FFFDF8] to-white px-5 py-4 shadow-[0_6px_18px_-14px_rgba(180,83,9,0.28)]">
              <div className="flex flex-col justify-between gap-3.5 sm:flex-row sm:items-center">
                <div className="flex items-start gap-3.5">
                  <div className="mt-0.5 flex h-9 w-9 shrink-0 items-center justify-center rounded-lg border border-[#EED3A7] bg-[#FCEFD8] text-[#92400E]">
                    <History className="h-4.5 w-4.5" />
                  </div>
                  <div>
                    <div className="flex flex-wrap items-center gap-2">
                      <span className="font-tabular text-[10px] font-bold tracking-[0.14em] text-[#B45309] uppercase">
                        RETROSPECTIVE ARCHIVE
                      </span>
                      <span className="h-3 w-px bg-[#E5CFA7]" />
                      <span className="font-editorial text-[13.5px] font-bold text-[#451A03]">
                        特集：過去論文の予測はどれほど当たったか？（答え合わせ）
                      </span>
                      <span className="font-tabular rounded-full border border-[#E9CA96] bg-[#FAE8C8] px-2 py-0.5 text-[10px] font-bold text-[#92400E]">
                        {mastheadStats.retrospectiveCount}件収録
                      </span>
                    </div>
                    <p className="mt-1 text-xs leading-relaxed text-[#78350F]/85">
                      1981–1990年の気候モデル予測や太陽光LCOEの過去見通し、ムーアの法則とゲノム解読コストの乖離を、現在の実測データと同一グラフ上で検証できます。
                    </p>
                  </div>
                </div>

                <button
                  type="button"
                  onClick={() => setOnlyRetrospective(true)}
                  className="group inline-flex shrink-0 items-center gap-1.5 self-start rounded-lg border border-[#D8B476] bg-white px-3.5 py-2 text-xs font-semibold text-[#78350F] transition-all hover:border-[#B45309] hover:bg-[#FDF4E7] sm:self-center"
                >
                  <span>答え合わせ指標だけを見る</span>
                  <ArrowRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5" />
                </button>
              </div>
            </div>
          )}

        {/* Active Retrospective Banner when filtered */}
        {onlyRetrospective && (
          <div className="mb-6 flex flex-wrap items-center justify-between gap-3 rounded-xl border border-[#DFC79C] border-l-[3.5px] border-l-[#B45309] bg-[#FDF7EB] px-4 py-3 text-xs text-[#451A03]">
            <div className="flex items-center gap-2">
              <History className="h-4 w-4 shrink-0 text-[#B45309]" />
              <span>
                <strong>「過去予測の答え合わせ」</strong>で絞り込み中です（
                <span className="font-tabular font-semibold">{filteredIndicators.length}</span>
                件表示）。過去論文の予測曲線と観測実績の重なりを比較できます。
              </span>
            </div>
            <button
              type="button"
              onClick={() => setOnlyRetrospective(false)}
              className="shrink-0 font-semibold text-[#92400E] underline underline-offset-2 hover:text-[#451A03]"
            >
              すべて表示に戻す
            </button>
          </div>
        )}

        {/* Results Grid or Timeline Matrix */}
        {filteredIndicators.length === 0 ? (
          <div className="flex flex-col items-center justify-center rounded-2xl border border-dashed border-[#D2CBB9] bg-white/85 px-6 py-16 text-center">
            <SearchX className="h-10 w-10 text-[#C9C1B0]" />
            <h3 className="mt-3 font-editorial text-base font-bold text-[#12161D]">
              条件に一致する未来予測グラフが見つかりませんでした
            </h3>
            <p className="mt-1 max-w-md text-xs leading-relaxed text-[#6B7280]">
              検索キーワードやカテゴリ・機能フィルターを変更するか、条件をリセットして全指標を表示してください。
            </p>
            <button
              type="button"
              onClick={resetFilters}
              className="mt-4 inline-flex items-center gap-1.5 rounded-lg bg-[#12161D] px-4 py-2 text-xs font-semibold text-white transition-colors hover:bg-[#1D4ED8]"
            >
              <RotateCcw className="h-3.5 w-3.5" />
              フィルターをリセット
            </button>
          </div>
        ) : viewMode === 'grid' ? (
          <div className="grid grid-cols-1 gap-5 md:grid-cols-2 xl:grid-cols-3">
            {filteredIndicators.map((indicator, idx) => (
              <IndicatorCard
                key={indicator.id}
                indicator={indicator}
                onSelect={openIndicator}
                index={idx}
              />
            ))}
          </div>
        ) : (
          <TimelineMatrixView
            indicators={filteredIndicators}
            onSelect={openIndicator}
          />
        )}
      </main>

      {/* Editorial Footer */}
      <footer className="mt-14 border-t border-[#E4DFD3] bg-[#FAF8F3]">
        <div className="mx-auto max-w-7xl px-4 py-7 sm:px-6 lg:px-8">
          <div className="editorial-rule-double-thin mb-5" />
          <div className="flex flex-col items-start justify-between gap-4 text-xs text-[#6B7280] sm:flex-row sm:items-center">
            <div className="flex flex-wrap items-center gap-2.5">
              <BookOpen className="h-4 w-4 text-[#78716C]" />
              <span className="font-masthead text-[15px] font-semibold tracking-wide text-[#12161D]">
                MIRAI PAPERS
              </span>
              <span className="text-[#C9C1B0]">|</span>
              <span>
                査読論文・一次公開データに基づく未来予測アトラス（図版の無断転載を行わず一次数値から再プロット）
              </span>
            </div>
            <button
              type="button"
              onClick={() => setMethodologyOpen(true)}
              className="shrink-0 font-semibold text-[#12161D] underline decoration-[#C9C1B0] underline-offset-4 transition-colors hover:text-[#1D4ED8] hover:decoration-[#1D4ED8]"
            >
              編集方針・データ設計を確認する
            </button>
          </div>
        </div>
      </footer>

      {/* Detail Modal */}
      {activeIndicator && (
        <IndicatorDetailModal
          indicator={activeIndicator}
          currentIndex={activeIndex}
          totalCount={navPool.length}
          onClose={closeIndicator}
          onPrev={handlePrevIndicator}
          onNext={handleNextIndicator}
        />
      )}

      {/* Methodology Modal */}
      {methodologyOpen && (
        <MethodologyModal onClose={() => setMethodologyOpen(false)} />
      )}
    </div>
  );
}

export default App;
