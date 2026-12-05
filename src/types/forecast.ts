export type CategoryId = "demographics" | "climate" | "energy" | "ai_economy";

export interface PaperSource {
  id: string;
  title: string;
  authors: string;
  year: number;
  venue: string;
  peerReviewed: boolean;
  doi?: string;
  url: string;
  methodTag: string;
  keyAssumption: string;
}

export interface DataPoint {
  year: number;
  value: number;
  low?: number;
  high?: number;
}

export interface ForecastSeries {
  id: string;
  label: string;
  paperId: string;
  kind: "historical" | "baseline" | "optimistic" | "pessimistic" | "alternative_paper";
  color?: string;
  dashed?: boolean;
  points: DataPoint[];
}

export interface ForecastIndicator {
  id: string;
  category: CategoryId;
  categoryLabel: string;
  title: string;
  subtitle: string;
  unit: string;
  yAxisLabel: string;
  logScale?: boolean;
  forecastStartYear: number;
  horizonYear: number;
  headlineStat: {
    year: number;
    valueText: string;
    deltaText: string;
  };
  tags: string[];
  hasMultiPaperComparison: boolean;
  hasUncertaintyBand: boolean;
  hasRetrospective?: boolean;
  summary: string;
  divergenceNote: string;
  assumptions: string[];
  caveat: string;
  papers: PaperSource[];
  series: ForecastSeries[];
}
