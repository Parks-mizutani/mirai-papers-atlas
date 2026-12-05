import React from 'react';
import {
  ArrowDownWideNarrow,
  GitCompare,
  History,
  Layers,
  LayoutGrid,
  Search,
  TableProperties,
  X,
} from 'lucide-react';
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
    <div className="sticky top-0 z-30 border-b border-[#E4DFD3] bg-[#F6F4EE]/92 backdrop-blur-md">
      <div className="mx-auto max-w-7xl px-4 py-3 sm:px-6 lg:px-8">
        {/* Row 1: Category Tabs + Search */}
        <div className="flex flex-col gap-3 lg:flex-row lg:items-center lg:justify-between">
          {/* Horizontal-scroll-safe Category Tabs */}
          <div
            className="no-scrollbar -mx-1 flex items-center gap-1 overflow-x-auto px-1 pb-0.5 lg:pb-0"
            role="tablist"
            aria-label="研究分野フィルター"
          >
            <button
              type="button"
              role="tab"
              aria-selected={selectedCategory === 'all'}
              onClick={() => onSelectCategory('all')}
              className={`relative inline-flex shrink-0 items-center gap-1.5 rounded-lg px-3 py-1.5 text-xs font-semibold transition-all ${
                selectedCategory === 'all'
                  ? 'bg-[#12161D] text-white shadow-[0_2px_8px_-2px_rgba(18,22,29,0.35)]'
                  : 'text-[#4B5563] hover:bg-[#EAE5D9]/70 hover:text-[#12161D]'
              }`}
            >
              <span>すべて</span>
              <span
                className={`font-tabular text-[10.5px] ${
                  selectedCategory === 'all' ? 'text-[#CBD5E1]' : 'text-[#8C8577]'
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
                  className={`relative inline-flex shrink-0 items-center gap-1.5 rounded-lg px-3 py-1.5 text-xs font-semibold transition-all ${
                    active
                      ? 'bg-[#12161D] text-white shadow-[0_2px_8px_-2px_rgba(18,22,29,0.35)]'
                      : 'text-[#4B5563] hover:bg-[#EAE5D9]/70 hover:text-[#12161D]'
                  }`}
                >
                  <span
                    className="h-1.5 w-1.5 rounded-full"
                    style={{ backgroundColor: cat.accentDot }}
                  />
                  <span>{cat.label}</span>
                  <span
                    className={`font-tabular text-[10.5px] ${
                      active ? 'text-[#CBD5E1]' : 'text-[#8C8577]'
                    }`}
                  >
                    {categoryCounts[cat.id]}
                  </span>
                  {active && (
                    <span
                      className="absolute right-2.5 bottom-0 left-2.5 h-[2px] rounded-full"
                      style={{ backgroundColor: cat.accentBarHex }}
                    />
                  )}
                </button>
              );
            })}
          </div>

          {/* Search Input */}
          <div className="relative w-full lg:w-80">
            <Search className="pointer-events-none absolute top-1/2 left-3 h-3.5 w-3.5 -translate-y-1/2 text-[#8C8577]" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => onSearchChange(e.target.value)}
              placeholder="指標・論文タイトル・著者・誌名で検索..."
              className="w-full rounded-lg border border-[#DDD6C7] bg-white py-1.5 pr-8 pl-8 text-xs text-[#12161D] placeholder:text-[#9A9284] transition-colors focus:border-[#12161D] focus:ring-2 focus:ring-[#12161D]/10 focus:outline-none"
            />
            {searchQuery && (
              <button
                type="button"
                onClick={() => onSearchChange('')}
                aria-label="検索をクリア"
                className="absolute top-1/2 right-2.5 -translate-y-1/2 rounded p-0.5 text-[#78716C] hover:bg-[#F6F4EE] hover:text-[#12161D]"
              >
                <X className="h-3.5 w-3.5" />
              </button>
            )}
          </div>
        </div>

        {/* Row 2: Feature Toggle Pills + Sort + View Switcher */}
        <div className="mt-2.5 flex flex-wrap items-center justify-between gap-2.5 border-t border-[#E4DFD3]/90 pt-2.5">
          <div className="flex flex-wrap items-center gap-1.5">
            <button
              type="button"
              onClick={onToggleMultiPaper}
              className={`inline-flex items-center gap-1.5 rounded-full border px-2.5 py-1 text-[11px] font-medium transition-colors ${
                onlyMultiPaper
                  ? 'border-[#1D4ED8]/40 bg-[#EDF3FE] text-[#1E40AF]'
                  : 'border-[#DDD6C7] bg-white/90 text-[#4B5563] hover:border-[#BDB5A4] hover:text-[#12161D]'
              }`}
            >
              <GitCompare className="h-3 w-3" />
              複数論文比較
            </button>

            <button
              type="button"
              onClick={onToggleUncertainty}
              className={`inline-flex items-center gap-1.5 rounded-full border px-2.5 py-1 text-[11px] font-medium transition-colors ${
                onlyUncertainty
                  ? 'border-[#4F46E5]/40 bg-[#EEF0FF] text-[#3730A3]'
                  : 'border-[#DDD6C7] bg-white/90 text-[#4B5563] hover:border-[#BDB5A4] hover:text-[#12161D]'
              }`}
            >
              <Layers className="h-3 w-3" />
              信頼区間あり
            </button>

            <button
              type="button"
              onClick={onToggleRetrospective}
              className={`inline-flex items-center gap-1.5 rounded-full border px-2.5 py-1 text-[11px] font-medium transition-colors ${
                onlyRetrospective
                  ? 'border-[#B45309]/45 bg-[#FDF4E7] text-[#92400E]'
                  : 'border-[#DDD6C7] bg-white/90 text-[#4B5563] hover:border-[#BDB5A4] hover:text-[#12161D]'
              }`}
            >
              <History className="h-3 w-3" />
              過去予測の答え合わせ
            </button>

            {hasActiveFilters && (
              <button
                type="button"
                onClick={onResetFilters}
                className="ml-1 inline-flex items-center gap-1 text-[11px] font-medium text-[#78716C] underline decoration-[#C9C1B0] underline-offset-2 transition-colors hover:text-[#12161D]"
              >
                条件をリセット
              </button>
            )}
          </div>

          <div className="flex items-center gap-2.5">
            <span className="hidden font-tabular text-[11px] text-[#78716C] sm:inline-block">
              表示中 <strong className="font-semibold text-[#12161D]">{totalFiltered}</strong> 件
            </span>

            {/* Sort Select */}
            <div className="relative inline-flex items-center">
              <ArrowDownWideNarrow className="pointer-events-none absolute left-2.5 h-3.5 w-3.5 text-[#8C8577]" />
              <select
                value={sortMode}
                onChange={(e) => onSortChange(e.target.value as SortMode)}
                aria-label="並び替え"
                className="rounded-lg border border-[#DDD6C7] bg-white py-1 pr-7 pl-7 text-xs font-medium text-[#12161D] transition-colors focus:border-[#12161D] focus:outline-none"
              >
                <option value="featured">注目順（デフォルト）</option>
                <option value="horizon_desc">予測ホライズンが遠い順</option>
                <option value="papers_desc">引用論文数が多い順</option>
                <option value="newest_paper">最新論文順</option>
              </select>
            </div>

            {/* View Switcher */}
            <div
              className="inline-flex rounded-lg border border-[#DDD6C7] bg-white p-0.5"
              role="group"
              aria-label="表示形式切替"
            >
              <button
                type="button"
                onClick={() => onViewModeChange('grid')}
                className={`inline-flex items-center gap-1 rounded-md px-2.5 py-1 text-xs font-medium transition-colors ${
                  viewMode === 'grid'
                    ? 'bg-[#12161D] text-white'
                    : 'text-[#6B7280] hover:text-[#12161D]'
                }`}
                title="ギャラリー一覧"
              >
                <LayoutGrid className="h-3.5 w-3.5" />
                <span className="hidden sm:inline">ギャラリー</span>
              </button>
              <button
                type="button"
                onClick={() => onViewModeChange('timeline')}
                className={`inline-flex items-center gap-1 rounded-md px-2.5 py-1 text-xs font-medium transition-colors ${
                  viewMode === 'timeline'
                    ? 'bg-[#12161D] text-white'
                    : 'text-[#6B7280] hover:text-[#12161D]'
                }`}
                title="比較タイムライン"
              >
                <TableProperties className="h-3.5 w-3.5" />
                <span className="hidden sm:inline">比較タイムライン</span>
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
