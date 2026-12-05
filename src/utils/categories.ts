import type { CategoryId } from '../types/forecast';

export interface CategoryMeta {
  id: CategoryId;
  label: string;
  shortLabel: string;
  description: string;
}

/**
 * AIDB brand rule: do not differentiate categories by color.
 * All 4 categories share the unified AIDB Navy surface & ink system
 * and are distinguished purely through typography, weight, and spacing.
 */
export const CATEGORIES: CategoryMeta[] = [
  {
    id: 'demographics',
    label: '人口・医療',
    shortLabel: '人口・医療',
    description: '世界と日本の人口、出生率、平均寿命、疾病負荷の長期モデル',
  },
  {
    id: 'climate',
    label: '気候・環境',
    shortLabel: '気候・環境',
    description: '気温上昇、海面水位、食料需要、海洋プラスチックの予測比較',
  },
  {
    id: 'energy',
    label: 'エネルギー・資源',
    shortLabel: 'エネルギー・資源',
    description: '再生可能エネルギーの学習曲線、電池コスト、水素価格の推計',
  },
  {
    id: 'ai_economy',
    label: 'AI・経済',
    shortLabel: 'AI・経済',
    description: '計算量スケーリング、GDPへの影響、データ在庫の経済・技術モデル',
  },
];

export const CATEGORY_MAP: Record<CategoryId, CategoryMeta> = CATEGORIES.reduce(
  (acc, item) => {
    acc[item.id] = item;
    return acc;
  },
  {} as Record<CategoryId, CategoryMeta>,
);
