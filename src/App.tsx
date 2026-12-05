import { useCallback, useEffect, useMemo, useState } from 'react';
import { ArrowRight, RotateCcw } from 'lucide-react';
import { INDICATORS } from './data/indicators';
import type { CategoryId, ForecastIndicator } from './types/forecast';
import { AidbLogo } from './components/AidbLogo';
import { FilterBar, type SortMode, type ViewMode } from './components/FilterBar';
import { IndicatorCard } from './components/IndicatorCard';
import { IndicatorDetailModal } from './components/IndicatorDetailModal';
import { Masthead } from './components/Masthead';
import { MethodologyModal } from './components/MethodologyModal';
import { TimelineMatrixView } from './components/TimelineMatrixView';

const SURVEY_TAG = 'アンケート選出';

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
  const [onlySurveySelected, setOnlySurveySelected] = useState(false);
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
    let surveyCount = 0;

    for (const ind of INDICATORS) {
      if (ind.hasMultiPaperComparison) multiPaperCount++;
      if (ind.hasRetrospective) retrospectiveCount++;
      if (ind.tags.includes(SURVEY_TAG)) surveyCount++;
      for (const p of ind.papers) {
        uniquePapers.add(p.doi?.toLowerCase() || `${p.title.toLowerCase()}__${p.year}`);
      }
    }

    return {
      indicatorCount: INDICATORS.length,
      uniquePaperCount: uniquePapers.size,
      multiPaperCount,
      retrospectiveCount,
      surveyCount,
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
      if (onlySurveySelected && !ind.tags.includes(SURVEY_TAG)) return false;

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
    onlySurveySelected,
    searchQuery,
    sortMode,
  ]);

  const hasActiveFilters =
    selectedCategory !== 'all' ||
    onlyMultiPaper ||
    onlyUncertainty ||
    onlyRetrospective ||
    onlySurveySelected ||
    searchQuery.trim().length > 0;

  const resetFilters = () => {
    setSelectedCategory('all');
    setOnlyMultiPaper(false);
    setOnlyUncertainty(false);
    setOnlyRetrospective(false);
    setOnlySurveySelected(false);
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
    <div className="flex min-h-screen flex-col bg-white text-[#0a1a38]">
      {/* Masthead + Hero Spotlight */}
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
        onlySurveySelected={onlySurveySelected}
        onToggleSurveySelected={() => setOnlySurveySelected((v) => !v)}
        surveyCount={mastheadStats.surveyCount}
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
      <main className="mx-auto w-full max-w-6xl flex-1 px-4 py-10 sm:px-6 lg:px-8">
        {/* Clean Flat Retrospective Callout (shown when unfiltered) */}
        {!onlyRetrospective &&
          !onlySurveySelected &&
          !searchQuery &&
          selectedCategory === 'all' &&
          mastheadStats.retrospectiveCount > 0 && (
            <div className="mb-8 rounded-2xl border border-[#c3d2ea] bg-[#f2f6fc] px-6 py-5">
              <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
                <div>
                  <div className="flex flex-wrap items-center gap-x-2 gap-y-1 text-xs font-semibold text-[#4b5e80]">
                    <span>検証アーカイブ</span>
                    <span className="text-[#c3d2ea]" aria-hidden="true">
                      ·
                    </span>
                    <span className="font-tabular">{mastheadStats.retrospectiveCount}件収録</span>
                  </div>
                  <h2 className="display-heading mt-1 text-[16px] font-bold text-[#0a1a38]">
                    過去論文の予測と実測の照合
                  </h2>
                  <p className="mt-1 text-xs leading-[1.7] text-[#4b5e80]">
                    1981〜1990年の気候モデル予測や太陽光LCOEの過去見通し、ムーアの法則とゲノム解読コストの乖離を現在の実測データと同一グラフ上で検証できます。
                  </p>
                </div>

                <button
                  type="button"
                  onClick={() => setOnlyRetrospective(true)}
                  className="group inline-flex shrink-0 items-center gap-1.5 self-start rounded-xl border border-[#c3d2ea] bg-white px-4 py-2 text-xs font-semibold text-[#0a1a38] transition-colors hover:border-[#0a1a38] sm:self-center"
                >
                  <span>答え合わせ指標を見る</span>
                  <ArrowRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5" />
                </button>
              </div>
            </div>
          )}

        {/* Active Retrospective Filter Notice */}
        {onlyRetrospective && (
          <div className="mb-6 flex flex-wrap items-center justify-between gap-3 rounded-xl border border-[#c3d2ea] bg-[#f2f6fc] px-5 py-3.5 text-xs text-[#4b5e80]">
            <span>
              <strong className="text-[#0a1a38]">過去予測の答え合わせ</strong>で絞り込み中です（
              <span className="font-tabular font-semibold text-[#0a1a38]">
                {filteredIndicators.length}
              </span>
              件表示）。過去論文の予測曲線と観測実績の重なりを比較できます。
            </span>
            <button
              type="button"
              onClick={() => setOnlyRetrospective(false)}
              className="shrink-0 font-semibold text-[#0a1a38] transition-colors hover:text-[#3d7be0]"
            >
              すべて表示に戻す
            </button>
          </div>
        )}

        {/* Active Survey Filter Notice */}
        {onlySurveySelected && (
          <div className="mb-6 flex flex-wrap items-center justify-between gap-3 rounded-xl border border-[#c3d2ea] bg-[#f2f6fc] px-5 py-3.5 text-xs text-[#4b5e80]">
            <span>
              <strong className="text-[#0a1a38]">6ペルソナ調査から追加</strong>した指標を表示しています（
              <span className="font-tabular font-semibold text-[#0a1a38]">
                {filteredIndicators.length}
              </span>
              件表示）。
            </span>
            <button
              type="button"
              onClick={() => setOnlySurveySelected(false)}
              className="shrink-0 font-semibold text-[#0a1a38] transition-colors hover:text-[#3d7be0]"
            >
              すべて表示に戻す
            </button>
          </div>
        )}

        {/* Results Gallery or Timeline Matrix */}
        {filteredIndicators.length === 0 ? (
          <div className="flex flex-col items-center justify-center rounded-2xl border border-[#c3d2ea] bg-[#f2f6fc] px-6 py-16 text-center">
            <h3 className="display-heading text-base font-bold text-[#0a1a38]">
              条件に一致する未来予測グラフが見つかりませんでした
            </h3>
            <p className="mt-2 max-w-md text-xs leading-[1.7] text-[#4b5e80]">
              検索キーワードや分野、絞り込み条件を変更するか、条件をリセットして全指標を表示してください。
            </p>
            <button
              type="button"
              onClick={resetFilters}
              className="mt-5 inline-flex items-center gap-1.5 rounded-xl bg-[#0a1a38] px-4 py-2.5 text-xs font-semibold text-white transition-colors hover:bg-[#16315e]"
            >
              <RotateCcw className="h-3.5 w-3.5" />
              フィルターをリセット
            </button>
          </div>
        ) : viewMode === 'grid' ? (
          <div className="grid grid-cols-1 gap-6 lg:grid-cols-2">
            {filteredIndicators.map((indicator, idx) => (
              <IndicatorCard
                key={indicator.id}
                indicator={indicator}
                onSelect={openIndicator}
                index={idx}
                featured={idx === 0 && filteredIndicators.length >= 3}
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

      {/* AIDB Brand Footer */}
      <footer className="mt-16 border-t border-[#c3d2ea] bg-[#f2f6fc]">
        <div className="mx-auto max-w-6xl px-4 py-8 sm:px-6 lg:px-8">
          <div className="flex flex-col items-start justify-between gap-4 text-xs text-[#4b5e80] sm:flex-row sm:items-center">
            <div className="flex flex-wrap items-center gap-3">
              <div className="inline-flex items-center gap-2 text-[#0a1a38]">
                <AidbLogo className="h-6 w-auto text-[#0a1a38]" aria-label="AIDB" />
                <span className="text-[16px] font-bold tracking-tight text-[#0a1a38]">AIDB</span>
              </div>
              <span className="hidden h-3.5 w-px bg-[#c3d2ea] sm:inline-block" aria-hidden="true" />
              <span>
                査読論文と一次公開データに基づく未来予測グラフ一覧（一次数値から再描画）
              </span>
            </div>
            <button
              type="button"
              onClick={() => setMethodologyOpen(true)}
              className="shrink-0 font-semibold text-[#0a1a38] transition-colors hover:text-[#3d7be0]"
            >
              編集方針とデータ設計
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
