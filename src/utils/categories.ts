import type { CategoryId } from '../types/forecast';

export interface CategoryMeta {
  id: CategoryId;
  label: string;
  shortLabel: string;
  englishKicker: string;
  description: string;
  badgeBg: string;
  badgeText: string;
  badgeBorder: string;
  accentDot: string;
  accentBarHex: string;
  accentSoftBg: string;
}

export const CATEGORIES: CategoryMeta[] = [
  {
    id: 'demographics',
    label: '人口・医療',
    shortLabel: '人口・医療',
    englishKicker: 'DEMOGRAPHICS & HEALTH',
    description: '世界人口・出生率・平均寿命・疾病負荷の長期モデル',
    badgeBg: 'bg-[#EEF0FF]',
    badgeText: 'text-[#3730A3]',
    badgeBorder: 'border-[#C7CEFA]',
    accentDot: '#4F46E5',
    accentBarHex: '#4F46E5',
    accentSoftBg: '#F5F6FF',
  },
  {
    id: 'climate',
    label: '気候・環境',
    shortLabel: '気候・環境',
    englishKicker: 'CLIMATE & BIOSPHERE',
    description: '気温上昇・海面水位・食料需要・海洋プラスチックのモデル比較',
    badgeBg: 'bg-[#EAF6F4]',
    badgeText: 'text-[#115E59]',
    badgeBorder: 'border-[#B5DFD9]',
    accentDot: '#0F766E',
    accentBarHex: '#0F766E',
    accentSoftBg: '#F2FAF8',
  },
  {
    id: 'energy',
    label: 'エネルギー・資源',
    shortLabel: 'エネルギー・資源',
    englishKicker: 'ENERGY & TRANSITION',
    description: '再エネ学習曲線・電池コスト・グリーン水素のコスト予測',
    badgeBg: 'bg-[#FDF4E7]',
    badgeText: 'text-[#92400E]',
    badgeBorder: 'border-[#F2D3A4]',
    accentDot: '#B45309',
    accentBarHex: '#B45309',
    accentSoftBg: '#FEF9F1',
  },
  {
    id: 'ai_economy',
    label: 'AI・経済・宇宙',
    shortLabel: 'AI・経済・宇宙',
    englishKicker: 'AI & MACROECONOMY',
    description: '計算量スケーリング・GDP影響・データ在庫の経済・技術モデル',
    badgeBg: 'bg-[#EDF3FE]',
    badgeText: 'text-[#1E40AF]',
    badgeBorder: 'border-[#BFD3FA]',
    accentDot: '#1D4ED8',
    accentBarHex: '#1D4ED8',
    accentSoftBg: '#F3F7FE',
  },
];

export const CATEGORY_MAP: Record<CategoryId, CategoryMeta> = CATEGORIES.reduce(
  (acc, item) => {
    acc[item.id] = item;
    return acc;
  },
  {} as Record<CategoryId, CategoryMeta>,
);
