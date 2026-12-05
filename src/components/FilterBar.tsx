import React from 'react';
import { Search, X } from 'lucide-react';
import type { CategoryId } from '../types/forecast';
import { CATEGORIES } from '../utils/categories';

export type SortMode = 'featured' | 'horizon_desc' | 'papers_desc' | 'newest_paper';
export type ViewMode = 'grid' | 'timeline';

interface FilterBarProps {
  selectedCategory: CategoryId | 'all';
  onSelectCategory: (cat: CategoryId | 'all') => void;
  categoryCounts: Record<CategoryId | 'all', number>;

  onlyMultiPaper: boolean;
  onToggleMultiPaper: () => void;
  onlyUncertainty: boolean;
  onToggleUncertainty: () => void;
  onlyRetrospective: boolean;
  onToggleRetrospective: () => void;
  onlySurveySelected: boolean;
  onToggleSurveySelected: () => void;
  surveyCount: number;

  searchQuery: string;
  onSearchChange: (q: string) => void;

  sortMode: SortMode;
  onSortChange: (mode: SortMode) => void;

  viewMode: ViewMode;
  onViewModeChange: (mode: ViewMode) => void;

  totalFiltered: number;
  hasActiveFilters: boolean;
  onResetFilters: () => void;
}

export const FilterBar: React.FC<FilterBarProps> = ({
  selectedCategory,
  onSelectCategory,
  categoryCounts,
  onlyMultiPaper,
  onToggleMultiPaper,
  onlyUncertainty,
  onToggleUncertainty,
  onlyRetrospective,
  onToggleRetrospective,
  onlySurveySelected,
  onToggleSurveySelected,
  surveyCount,
  searchQuery,
  onSearchChange,
  sortMode,
  onSortChange,
  viewMode,
  onViewModeChange,
  totalFiltered,
  hasActiveFilters,
  onResetFilters,
}) => {
  return (
    <div className="sticky top-0 z-30 border-y border-[#c3d2ea] bg-[#f2f6fc]">
      <div className="mx-auto max-w-6xl px-4 py-3.5 sm:px-6 lg:px-8">
        {/* Row 1: Unified AIDB Navy Category Tabs + Search */}
        <div className="flex flex-col gap-3 lg:flex-row lg:items-center lg:justify-between">
          <div
            className="no-scrollbar -mx-1 flex items-center gap-1.5 overflow-x-auto px-1 pb-0.5 lg:pb-0"
            role="tablist"
            aria-label="研究分野フィルター"
          >
            <button
              type="button"
              role="tab"
              aria-selected={selectedCategory === 'all'}
              onClick={() => onSelectCategory('all')}
              className={`inline-flex shrink-0 items-center gap-1.5 rounded-lg border px-3.5 py-1.5 text-xs font-semibold transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-[#3d7be0] ${
                selectedCategory === 'all'
                  ? 'border-[#0a1a38] bg-[#0a1a38] text-white'
                  : 'border-[#c3d2ea] bg-white text-[#0a1a38] hover:border-[#0a1a38]'
              }`}
            >
              <span>すべて</span>
              <span
                className={`font-tabular text-[11px] ${
                  selectedCategory === 'all' ? 'text-[#c3d2ea]' : 'text-[#6f87ad]'
                }`}
              >
                {categoryCounts.all}
              </span>
            </button>

            {CATEGORIES.map((cat) => {
              const active = selectedCategory === cat.id;
              return (
                <button
                  key={cat.id}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  onClick={() => onSelectCategory(cat.id)}
                  className={`inline-flex shrink-0 items-center gap-1.5 rounded-lg border px-3.5 py-1.5 text-xs font-semibold transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-[#3d7be0] ${
                    active
                      ? 'border-[#0a1a38] bg-[#0a1a38] text-white'
                      : 'border-[#c3d2ea] bg-white text-[#0a1a38] hover:border-[#0a1a38]'
                  }`}
                >
                  <span>{cat.label}</span>
                  <span
                    className={`font-tabular text-[11px] ${
                      active ? 'text-[#c3d2ea]' : 'text-[#6f87ad]'
                    }`}
                  >
                    {categoryCounts[cat.id]}
                  </span>
                </button>
              );
            })}
          </div>

          {/* Search Input */}
          <div className="relative w-full lg:w-80">
            <Search className="pointer-events-none absolute top-1/2 left-3 h-3.5 w-3.5 -translate-y-1/2 text-[#6f87ad]" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => onSearchChange(e.target.value)}
              placeholder="指標・論文タイトル・著者・誌名で検索"
              className="w-full rounded-lg border border-[#c3d2ea] bg-white py-1.5 pr-8 pl-8.5 text-xs text-[#0a1a38] placeholder:text-[#6f87ad] transition-colors focus:border-[#3d7be0] focus:ring-2 focus:ring-[#3d7be0]/25 focus:outline-none"
            />
            {searchQuery && (
              <button
                type="button"
                onClick={() => onSearchChange('')}
                aria-label="検索をクリア"
                className="absolute top-1/2 right-2 -translate-y-1/2 rounded-md p-1 text-[#6f87ad] transition-colors hover:bg-[#f2f6fc] hover:text-[#0a1a38]"
              >
                <X className="h-3.5 w-3.5" />
              </button>
            )}
          </div>
        </div>

        {/* Row 2: Unified Filter Toggles + Count + Sort + View Switcher */}
        <div className="mt-3 flex flex-wrap items-center justify-between gap-2.5 border-t border-[#dce6f4] pt-3">
          <div className="flex flex-wrap items-center gap-1.5">
            <button
              type="button"
              onClick={onToggleMultiPaper}
              aria-pressed={onlyMultiPaper}
              className={`rounded-lg border px-3 py-1.5 text-[11.5px] font-semibold transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-[#3d7be0] ${
                onlyMultiPaper
                  ? 'border-[#0a1a38] bg-[#0a1a38] text-white'
                  : 'border-[#c3d2ea] bg-white text-[#4b5e80] hover:border-[#0a1a38] hover:text-[#0a1a38]'
              }`}
            >
              複数論文比較
            </button>

            <button
              type="button"
              onClick={onToggleUncertainty}
              aria-pressed={onlyUncertainty}
              className={`rounded-lg border px-3 py-1.5 text-[11.5px] font-semibold transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-[#3d7be0] ${
                onlyUncertainty
                  ? 'border-[#0a1a38] bg-[#0a1a38] text-white'
                  : 'border-[#c3d2ea] bg-white text-[#4b5e80] hover:border-[#0a1a38] hover:text-[#0a1a38]'
              }`}
            >
              信頼区間あり
            </button>

            <button
              type="button"
              onClick={onToggleRetrospective}
              aria-pressed={onlyRetrospective}
              className={`rounded-lg border px-3 py-1.5 text-[11.5px] font-semibold transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-[#3d7be0] ${
                onlyRetrospective
                  ? 'border-[#0a1a38] bg-[#0a1a38] text-white'
                  : 'border-[#c3d2ea] bg-white text-[#4b5e80] hover:border-[#0a1a38] hover:text-[#0a1a38]'
              }`}
            >
              過去予測の答え合わせ
            </button>

            <button
              type="button"
              onClick={onToggleSurveySelected}
              aria-pressed={onlySurveySelected}
              className={`rounded-lg border px-3 py-1.5 text-[11.5px] font-semibold transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-[#3d7be0] ${
                onlySurveySelected
                  ? 'border-[#0a1a38] bg-[#0a1a38] text-white'
                  : 'border-[#c3d2ea] bg-white text-[#4b5e80] hover:border-[#0a1a38] hover:text-[#0a1a38]'
              }`}
            >
              6ペルソナ調査から追加
              {surveyCount > 0 && (
                <span
                  className={`font-tabular ml-1 text-[10.5px] ${
                    onlySurveySelected ? 'text-[#c3d2ea]' : 'text-[#6f87ad]'
                  }`}
                >
                  {surveyCount}
                </span>
              )}
            </button>

            {hasActiveFilters && (
              <button
                type="button"
                onClick={onResetFilters}
                className="ml-1 rounded-lg px-2 py-1 text-[11.5px] font-semibold text-[#4b5e80] transition-colors hover:text-[#0a1a38]"
              >
                条件をリセット
              </button>
            )}
          </div>

          <div className="flex items-center gap-2.5">
            <span className="hidden font-tabular text-xs text-[#6f87ad] sm:inline-block">
              表示中
              <strong className="ml-0.5 font-semibold text-[#0a1a38]">{totalFiltered}</strong>
              件
            </span>

            {/* Sort Select */}
            <select
              value={sortMode}
              onChange={(e) => onSortChange(e.target.value as SortMode)}
              aria-label="並び替え"
              className="rounded-lg border border-[#c3d2ea] bg-white px-3 py-1.5 text-xs font-medium text-[#0a1a38] transition-colors focus:border-[#3d7be0] focus:ring-2 focus:ring-[#3d7be0]/25 focus:outline-none"
            >
              <option value="featured">注目順</option>
              <option value="horizon_desc">予測年が遠い順</option>
              <option value="papers_desc">引用論文数が多い順</option>
              <option value="newest_paper">最新論文順</option>
            </select>

            {/* View Switcher */}
            <div
              className="inline-flex rounded-lg border border-[#c3d2ea] bg-white p-0.5"
              role="group"
              aria-label="表示形式切替"
            >
              <button
                type="button"
                onClick={() => onViewModeChange('grid')}
                className={`rounded-md px-3 py-1 text-xs font-semibold transition-colors ${
                  viewMode === 'grid'
                    ? 'bg-[#0a1a38] text-white'
                    : 'text-[#4b5e80] hover:text-[#0a1a38]'
                }`}
              >
                ギャラリー
              </button>
              <button
                type="button"
                onClick={() => onViewModeChange('timeline')}
                className={`rounded-md px-3 py-1 text-xs font-semibold transition-colors ${
                  viewMode === 'timeline'
                    ? 'bg-[#0a1a38] text-white'
                    : 'text-[#4b5e80] hover:text-[#0a1a38]'
                }`}
              >
                タイムライン
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
