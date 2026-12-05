import type { ForecastIndicator } from '../types/forecast';

// Auto-assembled from verified academic paper research in research/*.json
export const INDICATORS: ForecastIndicator[] = [
  {
    "id": "life-expectancy-and-healthy-lifespan-2050",
    "category": "demographics",
    "categoryLabel": "人口・医療",
    "title": "世界の平均寿命と健康寿命の推移予測と21世紀の寿命限界論争(1990–2050)",
    "subtitle": "GBD 2021による2050年予測とOlshanskyら(2024)の寿命延伸鈍化論",
    "unit": "歳",
    "yAxisLabel": "平均余命（歳）",
    "logScale": false,
    "forecastStartYear": 2022,
    "horizonYear": 2050,
    "headlineStat": {
      "year": 2050,
      "valueText": "平均寿命78.2歳 / 健康寿命66.8歳",
      "deltaText": "2022年比 平均寿命+4.6年・健康寿命+3.1年（不健康期間11.4年）"
    },
    "tags": [
      "アンケート選出",
      "複数論文比較",
      "信頼区間あり"
    ],
    "hasMultiPaperComparison": true,
    "hasUncertaintyBand": true,
    "hasRetrospective": false,
    "summary": "GBD 2021予測共同研究（The Lancet, 2024）によると、世界の出生時平均寿命は2022年の73.6歳（95%UI: 72.7–74.4）から2050年には78.2歳（75.2–80.3）へ延伸する。一方で健康寿命（HALE）は同期間に63.7歳から66.8歳（男女平均）への上昇にとどまり、平均寿命との差である不健康期間は2050年に11年超へ拡大する見通しとなる。",
    "divergenceNote": "GBD 2021と国連WPP 2024（2050年77.2歳）はいずれも低・中所得国の感染症死亡減少による世界平均の収斂を見込む。対照的にOlshanskyら（Nature Aging, 2024）は日本を含む長寿上位10地域（1990–2019年）の統計から、1990年以降の平均寿命の伸びが平均約6.5年に鈍化していると報告し、老化そのものを遅らせる介入なしに100歳到達率は女性15%・男性5%を超えにくいと結論づけた。",
    "assumptions": [
      "GBD 2021基準シナリオでは感染症・母子・栄養疾患（CMNN）の死亡率低下が続き、サブサハラアフリカなど低寿命地域で最大の延伸が生じる。",
      "疾病構造の転換に伴い世界全体の障害調整生存年（DALYs）に占める障害生存年（YLDs）の割合は2022年の33.8%から2050年の41.1%へ上昇し、非感染性疾患（NCDs）が主流となる。",
      "長寿先端国の日本（GBD 2021推計で2022年85.2歳→2050年86.7歳）では死亡率が極限まで圧縮され、従来の医療進歩による伸び幅は限定的となる。"
    ],
    "caveat": "世界平均寿命の実績値（1990–2021年）はGBD 2021実績推計、2022–2050年予測はGBD 2021 Forecasting Collaborators（2024）The Lancet本文記載の男女計公表値（73.6 [72.7–74.4]→78.2 [75.2–80.3]；一部広報資料では78.1年と表記）に基づく。世界HALE（63.7→66.8歳；広報資料では64.8→67.4歳）および日本の2022–2050年推移（85.2→86.7歳）は同論文Table 1の男女別公表値の算術平均であり、1990–2019年の日本実績は厚生労働省簡易生命表を参照した。2040年の値は2030年と2050年の間の滑らかな補間値である。",
    "papers": [
      {
        "id": "p1",
        "title": "Burden of disease scenarios for 204 countries and territories, 2022–2050: a forecasting analysis for the Global Burden of Disease Study 2021",
        "authors": "GBD 2021 Forecasting Collaborators",
        "year": 2024,
        "venue": "The Lancet",
        "peerReviewed": true,
        "doi": "10.1016/S0140-6736(24)00685-8",
        "url": "https://doi.org/10.1016/S0140-6736(24)00685-8",
        "methodTag": "死因別混合効果・ARIMA予測",
        "keyAssumption": "社会人口指標（SDI）と359疾病のリスク要因推移から204か国・地域の死因別死亡率と障害生存年（YLDs）を2050年まで統合推計。"
      },
      {
        "id": "p2",
        "title": "Implausibility of radical life extension in humans in the twenty-first century",
        "authors": "Olshansky SJ, Willcox BJ, Demetrius L, Beltrán-Sánchez H",
        "year": 2024,
        "venue": "Nature Aging",
        "peerReviewed": true,
        "doi": "10.1038/s43587-024-00702-3",
        "url": "https://doi.org/10.1038/s43587-024-00702-3",
        "methodTag": "長寿上位国生命表の動向解析",
        "keyAssumption": "日本など長寿上位10地域の1990–2019年生命表を解析し、死亡圧縮と寿命格差縮小により21世紀の急激な寿命延長は生じにくいと仮定。"
      },
      {
        "id": "p3",
        "title": "World Population Prospects 2024: Summary of Results",
        "authors": "United Nations Department of Economic and Social Affairs (UN DESA), Population Division",
        "year": 2024,
        "venue": "United Nations",
        "peerReviewed": false,
        "doi": "10.18356/9789211065138",
        "url": "https://population.un.org/wpp/",
        "methodTag": "ベイズ階層・確率的生命表予測",
        "keyAssumption": "237の国・地域の歴史的死亡データに基づくベイズ階層モデルで世界平均寿命の2050年中位推計（77.2歳）を算出。"
      }
    ],
    "series": [
      {
        "id": "s1",
        "label": "世界平均寿命（実績1990–2022）",
        "paperId": "p1",
        "kind": "historical",
        "dashed": false,
        "points": [
          {
            "year": 1990,
            "value": 65.0
          },
          {
            "year": 2000,
            "value": 67.2
          },
          {
            "year": 2010,
            "value": 70.6
          },
          {
            "year": 2019,
            "value": 73.4
          },
          {
            "year": 2021,
            "value": 71.7
          },
          {
            "year": 2022,
            "value": 73.6
          }
        ]
      },
      {
        "id": "s2",
        "label": "GBD 2021世界平均寿命予測（95%UI）",
        "paperId": "p1",
        "kind": "baseline",
        "dashed": true,
        "points": [
          {
            "year": 2022,
            "value": 73.6,
            "low": 72.7,
            "high": 74.4
          },
          {
            "year": 2030,
            "value": 75.8,
            "low": 74.5,
            "high": 76.9
          },
          {
            "year": 2040,
            "value": 77.0,
            "low": 74.9,
            "high": 78.6
          },
          {
            "year": 2050,
            "value": 78.2,
            "low": 75.2,
            "high": 80.3
          }
        ]
      },
      {
        "id": "s3",
        "label": "GBD 2021世界健康寿命HALE（95%UI）",
        "paperId": "p1",
        "kind": "pessimistic",
        "dashed": true,
        "points": [
          {
            "year": 2022,
            "value": 63.7,
            "low": 60.8,
            "high": 66.3
          },
          {
            "year": 2030,
            "value": 65.3,
            "low": 62.2,
            "high": 68.1
          },
          {
            "year": 2040,
            "value": 66.1,
            "low": 62.6,
            "high": 69.3
          },
          {
            "year": 2050,
            "value": 66.8,
            "low": 63.0,
            "high": 70.5
          }
        ]
      },
      {
        "id": "s4",
        "label": "国連WPP 2024世界平均寿命（中位推計）",
        "paperId": "p3",
        "kind": "alternative_paper",
        "dashed": true,
        "points": [
          {
            "year": 2022,
            "value": 73.0
          },
          {
            "year": 2024,
            "value": 73.3
          },
          {
            "year": 2030,
            "value": 74.4
          },
          {
            "year": 2040,
            "value": 75.8
          },
          {
            "year": 2050,
            "value": 77.2
          }
        ]
      },
      {
        "id": "s5",
        "label": "日本の平均寿命推移と延伸鈍化（1990–2050）",
        "paperId": "p2",
        "kind": "optimistic",
        "dashed": false,
        "points": [
          {
            "year": 1990,
            "value": 78.8
          },
          {
            "year": 2000,
            "value": 81.1
          },
          {
            "year": 2010,
            "value": 82.8
          },
          {
            "year": 2019,
            "value": 84.4
          },
          {
            "year": 2022,
            "value": 85.2
          },
          {
            "year": 2030,
            "value": 86.0
          },
          {
            "year": 2040,
            "value": 86.4
          },
          {
            "year": 2050,
            "value": 86.7
          }
        ]
      }
    ]
  },
  {
    "id": "japan-aging-dependency-ratio-2070",
    "category": "demographics",
    "categoryLabel": "人口・医療",
    "title": "日本の現役世代1人あたりで支える高齢者構造の推移予測(2000–2070)",
    "subtitle": "国立社会保障・人口問題研究所(2023)令和5年推計と国連WPP 2024・IHME(2020)の比較",
    "unit": "人(現役世代/高齢者1人)",
    "yAxisLabel": "高齢者1人を支える現役世代（人）",
    "logScale": false,
    "forecastStartYear": 2020,
    "horizonYear": 2070,
    "headlineStat": {
      "year": 2070,
      "valueText": "1.35人（低位1.21–高位1.50人）",
      "deltaText": "2000年3.91人・2020年2.08人から縮小"
    },
    "tags": [
      "アンケート選出",
      "複数論文比較",
      "信頼区間あり"
    ],
    "hasMultiPaperComparison": true,
    "hasUncertaintyBand": true,
    "hasRetrospective": false,
    "summary": "国立社会保障・人口問題研究所の『日本の将来推計人口（令和5年推計）』によると、高齢者（65歳以上）1人を支える生産年齢人口（15–64歳）の比率は2000年の3.91人から2020年に2.08人へ低下し、2070年（出生中位）には1.35人まで縮小する。65歳以上人口は2043年の3,953万人で頭打ちになるものの、生産年齢人口が2020年比で約4割減の4,535万人へ縮むため支え手比率の低下が続く。",
    "divergenceNote": "社人研（令和5年推計）は出生中位（長期TFR 1.36）で2070年の比率が1.35人まで低下し続けると見込む一方、国連WPP 2024は2050年に1.36人で底を打った後、2070年に1.42人へわずかに持ち直す軌道を示す。IHME（Vollset et al., 2020）は教育・避妊要因から日本の総人口が2017–2100年に半減超（約1.28億人→約6,000万人）すると推計しており、社会保障制度への圧力はさらに強いと評価している。",
    "assumptions": [
      "社人研の出生中位（死亡中位）推計では長期的な合計特殊出生率1.36、平均寿命は2070年に男性85.89歳・女性91.94歳を想定している。",
      "出生率仮定による分岐として、2035年以降の出生動向が低位（TFR 1.13）なら2070年の生産年齢人口は4,087万人（比率1.21人）、高位（TFR 1.64）なら5,067万人（同1.50人）となる。",
      "年齢区分の定義は国際比較可能な標準基準を採用し、15–64歳を現役世代（生産年齢人口）、65歳以上を高齢者として潜在的扶養比率（100÷老年人口指数）を算出している。"
    ],
    "caveat": "社人研（令和5年推計）の2000–2020年実績および2030–2070年出生中位値は、公表された年齢3区分人口（2000年: 8,622万/2,204万、2010年: 8,173万/2,948万、2020年: 7,509万/3,603万、2030年: 7,075万/3,700万、2040年: 6,213万/3,928万）と老年人口指数（2020年47.98、2030年52.24、2040年63.23、2050年70.17、2060年71.75、2070年74.25）の逆数から算出した。2070年の低位（1.21人）と高位（1.50人）は各仮定の2070年生産年齢人口（4,087万人・5,067万人）と65歳以上人口（3,367万人）に基づく公表値であり、2040–2060年の低位・高位幅は2035年分岐から2070年値へ向けて線形補間した。国連WPP 2024の2020・2024・2050・2070年値も公表された老年人口指数（48.2、50.7、73.8、70.4）の逆数である。",
    "papers": [
      {
        "id": "p1",
        "title": "日本の将来推計人口（令和5年推計）",
        "authors": "国立社会保障・人口問題研究所（IPSS）",
        "year": 2023,
        "venue": "国立社会保障・人口問題研究所",
        "peerReviewed": false,
        "url": "https://www.ipss.go.jp/pp-zenkoku/j/zenkoku2023/pp-zenkoku2023.asp",
        "methodTag": "コーホート要因法・公式推計",
        "keyAssumption": "2020年国勢調査確定数を基準に、出生中位（TFR 1.36）・低位（1.13）・高位（1.64）の3仮定と死亡中位仮定で2070年まで推計。"
      },
      {
        "id": "p2",
        "title": "World Population Prospects 2024: Summary of Results",
        "authors": "United Nations Department of Economic and Social Affairs (UN DESA), Population Division",
        "year": 2024,
        "venue": "United Nations",
        "peerReviewed": false,
        "doi": "10.18356/9789211065138",
        "url": "https://population.un.org/wpp/",
        "methodTag": "ベイズ階層・確率的人口予測",
        "keyAssumption": "日本の将来出生率・死亡率・国際移動を国際統一モデルで推計し、2050年に老年人口指数73.8、2070年に70.4を見込む。"
      },
      {
        "id": "p3",
        "title": "Fertility, mortality, migration, and population scenarios for 195 countries and territories from 2017 to 2100: a forecasting analysis for the Global Burden of Disease Study",
        "authors": "Vollset SE, Goren E, Yuan CW, et al.",
        "year": 2020,
        "venue": "The Lancet",
        "peerReviewed": true,
        "doi": "10.1016/S0140-6736(20)30677-2",
        "url": "https://doi.org/10.1016/S0140-6736(20)30677-2",
        "methodTag": "教育・避妊組込人口モデル",
        "keyAssumption": "教育到達水準と避妊普及を織り込み、日本の総人口が2017年ピーク約1.28億人から2100年に約6,000万人（50%超減）へ縮小すると予測。"
      }
    ],
    "series": [
      {
        "id": "s1",
        "label": "実績値（国勢調査2000–2020）",
        "paperId": "p1",
        "kind": "historical",
        "dashed": false,
        "points": [
          {
            "year": 2000,
            "value": 3.91
          },
          {
            "year": 2010,
            "value": 2.77
          },
          {
            "year": 2020,
            "value": 2.08
          }
        ]
      },
      {
        "id": "s2",
        "label": "社人研 令和5年推計（出生中位・低位〜高位幅）",
        "paperId": "p1",
        "kind": "baseline",
        "dashed": true,
        "points": [
          {
            "year": 2020,
            "value": 2.08,
            "low": 2.08,
            "high": 2.08
          },
          {
            "year": 2030,
            "value": 1.91,
            "low": 1.91,
            "high": 1.91
          },
          {
            "year": 2040,
            "value": 1.58,
            "low": 1.55,
            "high": 1.61
          },
          {
            "year": 2050,
            "value": 1.43,
            "low": 1.36,
            "high": 1.49
          },
          {
            "year": 2060,
            "value": 1.39,
            "low": 1.29,
            "high": 1.49
          },
          {
            "year": 2070,
            "value": 1.35,
            "low": 1.21,
            "high": 1.5
          }
        ]
      },
      {
        "id": "s3",
        "label": "国連WPP 2024（中位推計）",
        "paperId": "p2",
        "kind": "alternative_paper",
        "dashed": true,
        "points": [
          {
            "year": 2020,
            "value": 2.07
          },
          {
            "year": 2024,
            "value": 1.97
          },
          {
            "year": 2030,
            "value": 1.84
          },
          {
            "year": 2040,
            "value": 1.54
          },
          {
            "year": 2050,
            "value": 1.36
          },
          {
            "year": 2060,
            "value": 1.39
          },
          {
            "year": 2070,
            "value": 1.42
          }
        ]
      }
    ]
  },
  {
    "id": "ai-macro-gdp-impact-2034",
    "category": "ai_economy",
    "categoryLabel": "AI・経済",
    "title": "生成AIによる10年間の米国GDP累計押し上げ効果の論文間比較(2024–2034)",
    "subtitle": "2024〜2034年の累計GDP押し上げ幅は、慎重派(+1.1%)から強気派(+7%〜+10.5%)まで約7〜10倍乖離",
    "unit": "%増 (累計GDP押し上げ)",
    "yAxisLabel": "累計GDP押し上げ効果 (%)",
    "logScale": false,
    "forecastStartYear": 2024,
    "horizonYear": 2034,
    "headlineStat": {
      "year": 2034,
      "valueText": "+1.1% vs +7.0〜+10.5%",
      "deltaText": "論文間で約7〜10倍の予測差"
    },
    "tags": [
      "複数論文比較",
      "予測ギャップ大",
      "マクロ経済"
    ],
    "hasMultiPaperComparison": true,
    "hasUncertaintyBand": true,
    "hasRetrospective": false,
    "summary": "生成AIが向こう10年間のマクロ経済成長をどれだけ押し上げるかについて、経済学研究間で約7〜10倍もの劇的な見解の対立が存在する。MITのDaron Acemoglu (2025)はタスクベースモデルとHultenの定理に基づき、10年間の米国GDP累計押し上げを約1.1%（TFP上昇0.53〜0.71%）と極めて慎重に推計。一方、Philippe Aghion & Simon Bunel (2024)は汎用技術（GPT）の歴史的類推から年0.8〜1.3%ポイント（10年累計約8〜13%）、Goldman SachsのBriggs & Kodnani (2023)は広範な普及を前提に10年で約7%のGDP押し上げを試算している。",
    "divergenceNote": "予測が約10倍乖離する最大の理由は「10年以内に採算の合う形で自動化可能なタスク割合」と「タスク当たりのコスト削減率」の前提差にある。Acemogluは実際に経済的採算の合う自動化タスクを全労働タスクの約4.6〜5%程度と厳しく見積もり「学習が難しい文脈依存タスク」の摩擦を考慮する。対照的にAghion & BunelやGoldman Sachsは、AI曝露タスクの約半数が利益ある形で自動化され、過去の電力・IT革命に匹敵する波及効果や労働再配分が起きると想定している。",
    "assumptions": [
      "Acemoglu (2025): 全労働タスクのうちAI曝露は約20%、10年以内に採算よく自動化可能なタスクは約4.6〜5%と仮定し、資本蓄積を含めてGDP +0.93〜1.16%（投資ブーム上限+1.56%）を算出",
      "Aghion & Bunel (2024): 過去の電力・IT革命に基づく歴史的類推から年+0.8〜1.3%ポイントの成長押し上げ（10年累計8.0〜13.0%、中央値10.5%）を試算（独自タスクモデル版はTFP年+0.68%ポイント）",
      "Briggs & Kodnani (2023): 先進国雇用の約3分の2がAIに一部曝露し業務の約25%が代替可能と仮定、広範普及後10年間で年間世界GDP +7%（米国労働生産性 年+1.5%ポイント）を試算"
    ],
    "caveat": "各研究が報告する10年後の累計押し上げ水準（Acemoglu: 米国GDP +1.1%前後［レンジ0.9〜1.56%］、Aghion & Bunel: 年+0.8〜1.3%ポイントの10年累計相当+8.0〜+13.0%、Goldman Sachs: 広範普及後10年で世界GDP +7.0%・米国生産性年+1.5%ポイント）を2024年を起点0%とする10年パス（2024〜2034年）として比較描画している。2025〜2033年の中間年は導入普及のS字カーブを想定した補間値。",
    "papers": [
      {
        "id": "p1",
        "title": "The Simple Macroeconomics of AI",
        "authors": "Daron Acemoglu",
        "year": 2025,
        "venue": "Economic Policy, Vol. 40, Issue 121 (NBER WP 32487, 2024)",
        "peerReviewed": true,
        "doi": "10.1093/epolic/eiae042",
        "url": "https://academic.oup.com/economicpolicy/article/40/121/13/7726580",
        "methodTag": "タスクベース・マクロ経済モデル",
        "keyAssumption": "Hultenの定理に基づき、10年以内に採算合う自動化タスクを全タスクの約5%弱、コスト削減率を約27%前後と推計し、GDP累計押上げ約1.1%（TFP ≤0.66%）と算出。"
      },
      {
        "id": "p2",
        "title": "AI and Growth: Where Do We Stand?",
        "authors": "Philippe Aghion, Simon Bunel",
        "year": 2024,
        "venue": "Federal Reserve Bank of San Francisco (FRBSF) Policy Note",
        "peerReviewed": false,
        "doi": "",
        "url": "https://www.frbsf.org/wp-content/uploads/AI-and-Growth-Aghion-Bunel.pdf",
        "methodTag": "汎用技術（GPT）歴史比較＋タスクモデル",
        "keyAssumption": "電力・IT革命との歴史的類推から年0.8〜1.3%ポイントの生産性押上げを推計。タスクモデル再計算でも露出60%×採算50%×削減40%で年0.68%ポイントのTFP上昇を算出。"
      },
      {
        "id": "p3",
        "title": "The Potentially Large Effects of Artificial Intelligence on Economic Growth",
        "authors": "Joseph Briggs, Devesh Kodnani, Jan Hatzius, Giovanni Pierdomenico",
        "year": 2023,
        "venue": "Goldman Sachs Global Economics Analyst",
        "peerReviewed": false,
        "doi": "",
        "url": "https://www.gspublishing.com/content/research/en/reports/2023/03/27/d64e052b-0f6e-45d7-967b-d7be35fabd16.html",
        "methodTag": "職業別タスク自動化・マクロ推計",
        "keyAssumption": "米欧職業の約3分の2がAIに曝露し現行業務の最大25%が代替可能と推計。代替労働の他部門再配分と普及拡大により10年間でGDP +7%（米国生産性年+1.5%pt）を予測。"
      }
    ],
    "series": [
      {
        "id": "s1",
        "label": "Acemoglu (2025)慎重推計（米国GDP・難学習タスク〜投資上限帯）",
        "paperId": "p1",
        "kind": "baseline",
        "dashed": true,
        "points": [
          {
            "year": 2024,
            "value": 0.0,
            "low": 0.0,
            "high": 0.0
          },
          {
            "year": 2025,
            "value": 0.06,
            "low": 0.04,
            "high": 0.09
          },
          {
            "year": 2026,
            "value": 0.14,
            "low": 0.1,
            "high": 0.21
          },
          {
            "year": 2027,
            "value": 0.25,
            "low": 0.19,
            "high": 0.36
          },
          {
            "year": 2028,
            "value": 0.38,
            "low": 0.3,
            "high": 0.54
          },
          {
            "year": 2029,
            "value": 0.52,
            "low": 0.42,
            "high": 0.74
          },
          {
            "year": 2030,
            "value": 0.66,
            "low": 0.54,
            "high": 0.94
          },
          {
            "year": 2031,
            "value": 0.8,
            "low": 0.65,
            "high": 1.13
          },
          {
            "year": 2032,
            "value": 0.92,
            "low": 0.75,
            "high": 1.3
          },
          {
            "year": 2033,
            "value": 1.02,
            "low": 0.83,
            "high": 1.44
          },
          {
            "year": 2034,
            "value": 1.1,
            "low": 0.9,
            "high": 1.56
          }
        ]
      },
      {
        "id": "s2",
        "label": "Aghion & Bunel (2024)汎用技術類推（年0.8〜1.3%ptの10年累計）",
        "paperId": "p2",
        "kind": "optimistic",
        "dashed": true,
        "points": [
          {
            "year": 2024,
            "value": 0.0,
            "low": 0.0,
            "high": 0.0
          },
          {
            "year": 2025,
            "value": 0.5,
            "low": 0.35,
            "high": 0.65
          },
          {
            "year": 2026,
            "value": 1.3,
            "low": 0.95,
            "high": 1.65
          },
          {
            "year": 2027,
            "value": 2.35,
            "low": 1.75,
            "high": 2.95
          },
          {
            "year": 2028,
            "value": 3.6,
            "low": 2.7,
            "high": 4.5
          },
          {
            "year": 2029,
            "value": 5.0,
            "low": 3.8,
            "high": 6.2
          },
          {
            "year": 2030,
            "value": 6.4,
            "low": 4.85,
            "high": 7.95
          },
          {
            "year": 2031,
            "value": 7.7,
            "low": 5.85,
            "high": 9.55
          },
          {
            "year": 2032,
            "value": 8.85,
            "low": 6.75,
            "high": 10.95
          },
          {
            "year": 2033,
            "value": 9.8,
            "low": 7.45,
            "high": 12.15
          },
          {
            "year": 2034,
            "value": 10.5,
            "low": 8.0,
            "high": 13.0
          }
        ]
      },
      {
        "id": "s3",
        "label": "Briggs & Kodnani (2023) Goldman Sachs推計（10年累計+7.0%）",
        "paperId": "p3",
        "kind": "alternative_paper",
        "dashed": true,
        "points": [
          {
            "year": 2024,
            "value": 0.0
          },
          {
            "year": 2025,
            "value": 0.4
          },
          {
            "year": 2026,
            "value": 1.05
          },
          {
            "year": 2027,
            "value": 1.95
          },
          {
            "year": 2028,
            "value": 3.05
          },
          {
            "year": 2029,
            "value": 4.2
          },
          {
            "year": 2030,
            "value": 5.25
          },
          {
            "year": 2031,
            "value": 6.05
          },
          {
            "year": 2032,
            "value": 6.55
          },
          {
            "year": 2033,
            "value": 6.85
          },
          {
            "year": 2034,
            "value": 7.0
          }
        ]
      }
    ]
  },
  {
    "id": "ai-datacenter-electricity-2035",
    "category": "energy",
    "categoryLabel": "エネルギー・資源",
    "title": "世界のデータセンターとAI消費電力の推移予測(2015–2035)",
    "subtitle": "IEA「Energy and AI」基本予測とシナリオ分岐およびde Vries・LBNL推計の比較",
    "unit": "TWh/年",
    "yAxisLabel": "年間消費電力(TWh/年)",
    "logScale": false,
    "forecastStartYear": 2025,
    "horizonYear": 2035,
    "headlineStat": {
      "year": 2035,
      "valueText": "約1,200TWh/年(幅700–1,700超)",
      "deltaText": "2024年実績415TWh比で約2.9倍(基本予測)"
    },
    "tags": [
      "複数論文比較",
      "信頼区間あり",
      "アンケート選出"
    ],
    "hasMultiPaperComparison": true,
    "hasUncertaintyBand": true,
    "hasRetrospective": false,
    "summary": "国際エネルギー機関(IEA)の2025年特別報告書「Energy and AI」によると、世界のデータセンター消費電力は2024年に約415TWh(世界総電力需要の約1.5%)へ達した。基本シナリオ(Base Case)では2030年に日本の年間総消費電力を上回る約945TWh(約3%)へ倍増し、2035年には約1,200TWhまで拡大する。一方で計算効率の改善や電力網の接続遅延次第で、2035年の消費電力は700TWh台から1,700TWh超まで大きく分岐する。",
    "divergenceNote": "予測値が機関・論文間で大きく分かれる主因は対象範囲と制約条件の違いにある。IEA(2024)の「Electricity 2024」は暗号資産マイニングを含め2022年を460TWh・2026年を620–1,050TWhと見積もったが、IEA(2025)は暗号資産を除外し電力網ボトルネック(Headwinds)から積極普及(Lift-Off)まで長期シナリオを分離した。またde Vries(2023)はAI専用GPUサーバー単体の2027年消費電力を85.4–134.0TWhとボトムアップで算出し、Shehabiら(2024)は世界需要の約45%を占める米国データセンター単独で2023年176TWhから2028年325–580TWhへ急増すると見通している。",
    "assumptions": [
      "IEA(2025)Base Caseは2024年実績415TWhを出発点に、AIサーバー増設と一定のチップ省電力化・送電網整備を織り込み2030年945TWh・2035年約1,200TWhを算出する。",
      "IEA(2025)感度レンジは系統接続遅延等を想定したHeadwinds(2035年約700–942TWh)、モデル蒸留や冷却革新が進むHigh Efficiency(同約1,013TWh)、AI導入が加速するLift-Off(同1,700TWh超)で構成される。",
      "de Vries(2023)はAIサーバー出荷台数と消費電力からAI専用ハードウェア単体の増分(2027年85.4–134.0TWh)を推計しており、従来型サーバーや暗号資産を含まない。",
      "Shehabiら(2024)LBNL報告書は米国内データセンター(2023年176TWh・米国総電力の4.4%)のみを対象とし、2028年に325–580TWh(同6.7%–12.0%)へ拡大すると試算している。"
    ],
    "caveat": "IEA(2025)の2024年実績415TWh・2025年約485TWh・2030年945TWh・2035年約1,200TWh(700–1,700超)、IEA(2024)の2022年460TWh・2026年620–1,050TWh、de Vries(2023)の2027年85.4–134.0TWh、LBNL(2024)の2018年76TWh・2023年176TWh・2028年325–580TWhは各文献公表値に基づく。2015–2022年の世界データセンター実績曲線は2018年205TWh基準と過去5年年率約12%成長から整合的にアンカー補間し、中間年ポイントも滑らかに補間している。",
    "papers": [
      {
        "id": "p1",
        "title": "Energy and AI",
        "authors": "International Energy Agency (IEA)",
        "year": 2025,
        "venue": "IEA Special Report",
        "peerReviewed": false,
        "url": "https://www.iea.org/reports/energy-and-ai",
        "methodTag": "世界エネルギー・電力網モデル",
        "keyAssumption": "2024年世界データセンター消費電力415TWhを起点に、AI向け計算需要・チップ効率・系統制約を組み合わせBase Caseと3種の感度シナリオを2035年まで分析。"
      },
      {
        "id": "p2",
        "title": "Electricity 2024: Analysis and forecast to 2026",
        "authors": "International Energy Agency (IEA)",
        "year": 2024,
        "venue": "IEA Annual Electricity Market Report",
        "peerReviewed": false,
        "url": "https://www.iea.org/reports/electricity-2024",
        "methodTag": "短期市場・暗号資産合算推計",
        "keyAssumption": "従来型データセンター・AI・暗号資産を合算した2022年実績460TWhを基準に、2026年の世界消費電力を620–1,050TWhと推計。"
      },
      {
        "id": "p3",
        "title": "The growing energy footprint of artificial intelligence",
        "authors": "Alex de Vries",
        "year": 2023,
        "venue": "Joule",
        "peerReviewed": true,
        "doi": "10.1016/j.joule.2023.09.004",
        "url": "https://doi.org/10.1016/j.joule.2023.09.004",
        "methodTag": "GPU出荷台数ボトムアップ推計",
        "keyAssumption": "NVIDIA製などAIサーバーの年間出荷台数拡大と学習・推論稼働率から、AI専用サーバー単体の消費電力を2027年に85.4–134.0TWhと算出。"
      },
      {
        "id": "p4",
        "title": "2024 United States Data Center Energy Usage Report",
        "authors": "Arman Shehabi, Sarah J. Smith, Alex Hubbard, Alex Newkirk, Nuoa Lei, Md Abu Bakar Siddik, Billie Holecek, Jonathan Koomey, Eric Masanet, Dale Sartor",
        "year": 2024,
        "venue": "Lawrence Berkeley National Laboratory (LBNL)",
        "peerReviewed": false,
        "doi": "10.71468/P1WC7Q",
        "url": "https://escholarship.org/uc/item/32d6m0d1",
        "methodTag": "米国機器・冷却積上げモデル",
        "keyAssumption": "米国内の汎用サーバーとAI向けGPUサーバー導入量およびPUE改善を積み上げ、2023年176TWhから2028年325–580TWhへの増加を推計。"
      }
    ],
    "series": [
      {
        "id": "s1",
        "label": "世界実績(データセンター全体・IEA推計基準)",
        "paperId": "p1",
        "kind": "historical",
        "dashed": false,
        "points": [
          {
            "year": 2015,
            "value": 200
          },
          {
            "year": 2018,
            "value": 205
          },
          {
            "year": 2020,
            "value": 260
          },
          {
            "year": 2022,
            "value": 330
          },
          {
            "year": 2024,
            "value": 415
          }
        ]
      },
      {
        "id": "s2",
        "label": "IEA(2025) Base Caseと感度レンジ(Headwinds–Lift-Off)",
        "paperId": "p1",
        "kind": "baseline",
        "dashed": false,
        "points": [
          {
            "year": 2024,
            "value": 415,
            "low": 415,
            "high": 415
          },
          {
            "year": 2025,
            "value": 485,
            "low": 450,
            "high": 520
          },
          {
            "year": 2030,
            "value": 945,
            "low": 670,
            "high": 1150
          },
          {
            "year": 2035,
            "value": 1200,
            "low": 700,
            "high": 1700
          }
        ]
      },
      {
        "id": "s3",
        "label": "IEA(2025) High Efficiency(省電力・冷却革新シナリオ)",
        "paperId": "p1",
        "kind": "optimistic",
        "dashed": true,
        "points": [
          {
            "year": 2024,
            "value": 415
          },
          {
            "year": 2025,
            "value": 465
          },
          {
            "year": 2030,
            "value": 820
          },
          {
            "year": 2035,
            "value": 1013
          }
        ]
      },
      {
        "id": "s4",
        "label": "IEA(2024) Electricity 2024(暗号資産合算レンジ)",
        "paperId": "p2",
        "kind": "alternative_paper",
        "dashed": true,
        "points": [
          {
            "year": 2022,
            "value": 460,
            "low": 460,
            "high": 460
          },
          {
            "year": 2024,
            "value": 630,
            "low": 530,
            "high": 730
          },
          {
            "year": 2026,
            "value": 835,
            "low": 620,
            "high": 1050
          }
        ]
      },
      {
        "id": "s5",
        "label": "LBNL(2024)米国データセンター単体推計",
        "paperId": "p4",
        "kind": "alternative_paper",
        "dashed": true,
        "points": [
          {
            "year": 2018,
            "value": 76
          },
          {
            "year": 2023,
            "value": 176,
            "low": 176,
            "high": 176
          },
          {
            "year": 2025,
            "value": 250,
            "low": 220,
            "high": 290
          },
          {
            "year": 2028,
            "value": 452,
            "low": 325,
            "high": 580
          }
        ]
      },
      {
        "id": "s6",
        "label": "de Vries(2023) AI専用サーバー単体(世界増分)",
        "paperId": "p3",
        "kind": "pessimistic",
        "dashed": true,
        "points": [
          {
            "year": 2023,
            "value": 10,
            "low": 8,
            "high": 12
          },
          {
            "year": 2025,
            "value": 55,
            "low": 42,
            "high": 68
          },
          {
            "year": 2027,
            "value": 110,
            "low": 85.4,
            "high": 134
          }
        ]
      }
    ]
  },
  {
    "id": "global-population-2100",
    "category": "demographics",
    "categoryLabel": "人口・医療",
    "title": "世界人口の長期推移(2000–2100)",
    "subtitle": "国連WPP 2024とIHME人口予測モデル（Vollset et al., 2020）の比較",
    "unit": "億人",
    "yAxisLabel": "世界人口（億人）",
    "logScale": false,
    "forecastStartYear": 2024,
    "horizonYear": 2100,
    "headlineStat": {
      "year": 2100,
      "valueText": "87.9億人（IHME） / 101.8億人（国連）",
      "deltaText": "ピーク時期：2064年（IHME）vs 2084年（国連）"
    },
    "tags": [
      "複数論文比較",
      "信頼区間あり"
    ],
    "hasMultiPaperComparison": true,
    "hasUncertaintyBand": true,
    "hasRetrospective": false,
    "summary": "世界人口が今世紀中にピークアウトして減少に転じるという見通しでは主要研究が一致しつつあるが、その時期と規模には約20年・14億人の差がある。国連（WPP 2024）は2084年頃に約102.9億人で頂点に達し2100年に101.8億人になると予測する一方、IHME（Vollset et al., 2020）は女性の教育普及と避妊アクセス改善を織り込み、2064年に97.3億人でピークを迎えた後、2100年には87.9億人へ減少すると予測している。",
    "divergenceNote": "国連WPP 2024は過去の合計特殊出生率（TFR）推移をベイズ階層モデルで外挿するのに対し、IHMEモデルは女性の教育年数上昇と近代的避妊の充足率を説明変数に組み込むため、出生率低下がより速く進み、ピークが約20年早く・約5.6億人低くなる。さらに2024年のGBD 2021出生率研究では2100年の世界TFRが1.59まで低下すると報告され、人口減少の早期化を示唆している。",
    "assumptions": [
      "IHME基準シナリオ：女性の教育年数と避妊アクセスが過去の趨勢に沿って改善し、2100年の世界TFRが1.66まで低下する。",
      "IHME SDGsシナリオ：2030年までに女子教育と避妊ニーズのSDGs目標を完全達成した場合、2100年の世界人口は62.9億人となる。",
      "国連WPP 2024中位推計：出生率低下を反映しつつも、サハラ以南アフリカなどの人口増加が今世紀後半まで持続すると見込む。"
    ],
    "caveat": "2000–2024年実績値（UN WPP 2024）、国連2030/2050/2084/2100年公表値と95%予測区間（2050年: 94.2–99.0億人、2100年: 90.5–114.4億人）、およびIHME論文の2064年ピーク（97.3億人, 95%UI: 88.4–109.0）・2100年値（87.9億人, 95%UI: 68.3–118.0；SDGsシナリオ62.9億人）は原典公表値に基づく。中間年の10年刻み数値および上下限バンドは公表された傾向曲線に沿って滑らかに補間している。",
    "papers": [
      {
        "id": "p1",
        "title": "Fertility, mortality, migration, and population scenarios for 195 countries and territories from 2017 to 2100: a forecasting analysis for the Global Burden of Disease Study",
        "authors": "Vollset SE, Goren E, Yuan CW, et al.",
        "year": 2020,
        "venue": "The Lancet",
        "peerReviewed": true,
        "doi": "10.1016/S0140-6736(20)30677-2",
        "url": "https://doi.org/10.1016/S0140-6736(20)30677-2",
        "methodTag": "教育・避妊普及組込モデル",
        "keyAssumption": "女性の教育到達水準と避妊ニーズ充足率の向上が出生率低下を加速させ、195か国中183か国が2100年までに人口置換水準2.1を下回ると仮定。"
      },
      {
        "id": "p2",
        "title": "World Population Prospects 2024: Summary of Results",
        "authors": "United Nations Department of Economic and Social Affairs (UN DESA), Population Division",
        "year": 2024,
        "venue": "United Nations",
        "peerReviewed": false,
        "doi": "10.18356/9789211065138",
        "url": "https://population.un.org/wpp/",
        "methodTag": "ベイズ階層・確率的人口予測",
        "keyAssumption": "237の国・地域の歴史的出生・死亡・移動データからベイズ階層モデルで将来の確率的軌道を算出（中位推計および95%予測区間）。"
      },
      {
        "id": "p3",
        "title": "Global fertility in 204 countries and territories, 1950–2021, with forecasts to 2100: a comprehensive demographic analysis for the Global Burden of Disease Study 2021",
        "authors": "GBD 2021 Fertility and Forecasting Collaborators",
        "year": 2024,
        "venue": "The Lancet",
        "peerReviewed": true,
        "doi": "10.1016/S0140-6736(24)00550-6",
        "url": "https://doi.org/10.1016/S0140-6736(24)00550-6",
        "methodTag": "GBD 2021出生率予測",
        "keyAssumption": "世界TFRが2021年の2.23から2050年に1.83（95%UI: 1.59–2.08）、2100年に1.59（1.25–1.96）へ低下し、97%超の国・地域が置換水準未満になると予測。"
      }
    ],
    "series": [
      {
        "id": "s1",
        "label": "実績値（UN WPP 2024）",
        "paperId": "p2",
        "kind": "historical",
        "dashed": false,
        "points": [
          {
            "year": 2000,
            "value": 61.7
          },
          {
            "year": 2010,
            "value": 70.2
          },
          {
            "year": 2020,
            "value": 79.0
          },
          {
            "year": 2024,
            "value": 81.6
          }
        ]
      },
      {
        "id": "s2",
        "label": "国連WPP 2024（中位推計・95%予測区間）",
        "paperId": "p2",
        "kind": "alternative_paper",
        "dashed": true,
        "points": [
          {
            "year": 2024,
            "value": 81.6,
            "low": 81.6,
            "high": 81.6
          },
          {
            "year": 2030,
            "value": 85.7,
            "low": 85.0,
            "high": 86.4
          },
          {
            "year": 2040,
            "value": 92.0,
            "low": 90.4,
            "high": 93.6
          },
          {
            "year": 2050,
            "value": 96.6,
            "low": 94.2,
            "high": 99.0
          },
          {
            "year": 2060,
            "value": 100.0,
            "low": 95.8,
            "high": 104.2
          },
          {
            "year": 2070,
            "value": 102.0,
            "low": 95.6,
            "high": 108.4
          },
          {
            "year": 2080,
            "value": 102.8,
            "low": 94.4,
            "high": 111.5
          },
          {
            "year": 2084,
            "value": 102.9,
            "low": 93.8,
            "high": 112.4
          },
          {
            "year": 2090,
            "value": 102.7,
            "low": 92.6,
            "high": 113.4
          },
          {
            "year": 2100,
            "value": 101.8,
            "low": 90.5,
            "high": 114.4
          }
        ]
      },
      {
        "id": "s3",
        "label": "IHME基準シナリオ（Vollset et al., 2020・95%UI）",
        "paperId": "p1",
        "kind": "baseline",
        "dashed": true,
        "points": [
          {
            "year": 2024,
            "value": 81.6,
            "low": 81.6,
            "high": 81.6
          },
          {
            "year": 2030,
            "value": 85.0,
            "low": 83.2,
            "high": 86.9
          },
          {
            "year": 2040,
            "value": 90.6,
            "low": 86.6,
            "high": 94.8
          },
          {
            "year": 2050,
            "value": 94.6,
            "low": 88.2,
            "high": 101.8
          },
          {
            "year": 2060,
            "value": 97.0,
            "low": 88.5,
            "high": 107.2
          },
          {
            "year": 2064,
            "value": 97.3,
            "low": 88.4,
            "high": 109.0
          },
          {
            "year": 2070,
            "value": 96.9,
            "low": 86.4,
            "high": 111.0
          },
          {
            "year": 2080,
            "value": 95.0,
            "low": 81.8,
            "high": 114.0
          },
          {
            "year": 2090,
            "value": 91.8,
            "low": 75.4,
            "high": 116.4
          },
          {
            "year": 2100,
            "value": 87.9,
            "low": 68.3,
            "high": 118.0
          }
        ]
      },
      {
        "id": "s4",
        "label": "IHME SDGs達成シナリオ（2100年62.9億人）",
        "paperId": "p1",
        "kind": "optimistic",
        "dashed": true,
        "points": [
          {
            "year": 2024,
            "value": 81.6
          },
          {
            "year": 2030,
            "value": 84.2
          },
          {
            "year": 2040,
            "value": 87.8
          },
          {
            "year": 2050,
            "value": 88.9
          },
          {
            "year": 2060,
            "value": 87.2
          },
          {
            "year": 2070,
            "value": 82.6
          },
          {
            "year": 2080,
            "value": 76.4
          },
          {
            "year": 2090,
            "value": 69.5
          },
          {
            "year": 2100,
            "value": 62.9
          }
        ]
      }
    ]
  },
  {
    "id": "ai-automation-timeline-2100",
    "category": "ai_economy",
    "categoryLabel": "AI・経済",
    "title": "AI研究者2,778人が予測する人間業務の自動化到達確率(2025–2100)",
    "subtitle": "Graceら(2024/2025)による2022年・2023年調査のHLMI/FAOL確率分布とEloundouらタスク露出分析",
    "unit": "%(到達予測確率)",
    "yAxisLabel": "累積到達予測確率(%)",
    "logScale": false,
    "forecastStartYear": 2025,
    "horizonYear": 2100,
    "headlineStat": {
      "year": 2047,
      "valueText": "HLMI到達確率50%(2047年)",
      "deltaText": "2022年調査の2060年予測から13年前倒し"
    },
    "tags": [
      "複数論文比較",
      "信頼区間あり",
      "アンケート選出"
    ],
    "hasMultiPaperComparison": true,
    "hasUncertaintyBand": true,
    "hasRetrospective": false,
    "summary": "Graceら(2024/2025)がトップAI国際会議の採択論文著者2,778名を対象に実施した2023年調査では、あらゆるタスクで単独の機械が人間より安く優れた成果を出す高水準機械知能(HLMI)の到達確率が2027年に10%、2047年に50%に達すると予測された。これは2022年調査の50%予測(2060年)から13年の大幅な前倒しにあたる。全職業の完全自動化(FAOL)も2037年に10%、2116年に50%へ前倒しされ(2022年調査は2164年)、Eloundouら(2024)が示す現代労働市場の高いタスク露出度と響き合う。",
    "divergenceNote": "同じ研究者コミュニティ内でも「能力面の汎用到達(HLMI)」と「全職業の完全代替(FAOL)」の予測中央値には69年の開き(2047年対2116年)がある。また質問の聞き方(特定年までの確率を問う形式か、一定確率に達する年を問う形式か)で累積確率分布が大きく動く。さらにEloundouら(2024)が指摘する通り、LLM単体で業務の過半が露出する職種は1.8%にとどまる一方、周辺ソフトウェア統合を含めると米国労働者の約19%で業務の半数以上が、約80%で少なくとも1割の業務が影響を受けるため、技術的露出の広がりと完全雇用代替の間には制度・経済面の厚い緩衝帯が存在する。",
    "assumptions": [
      "Graceら(2024/2025)の予測は「科学技術の研究が大きな中断なく継続する」という条件下での研究者2,778名の集約分布に基づく。",
      "HLMIは「補助なしの機械が全タスクを人間の労働者より高品質かつ低コストで遂行できる段階」、FAOLは「人間の全職業が完全に自動化可能になる段階」と定義される。",
      "Eloundouら(2024)のタスク露出度は米国O*NET職業データの全業務に対し、人間評価者とGPT-4がLLM支援による作業時間50%以上短縮の可否を判定した指標であり、即時の雇用喪失率を意味しない。"
    ],
    "caveat": "グラフのアンカー点はGraceら(2024/2025)公表の主要パーセンタイル(2023年調査HLMI:2027年10%・2047年50%、2022年調査HLMI:2029年10%・2060年50%、2023年調査FAOL:2037年10%・2116年50%、2022年調査FAOL:2050年10%・2164年50%)に厳密に一致させ、表示上限2100年まで滑らかな累積分布曲線で補間している。2023年HLMIの帯域は質問フレーミング差等に伴う調査内ばらつきを示す参考幅である。",
    "papers": [
      {
        "id": "p1",
        "title": "Thousands of AI Authors on the Future of AI",
        "authors": "Katja Grace, Julia Fabienne Sandkühler, Harlan Stewart, Benjamin Weinstein-Raun, Stephen Thomas, Zach Stein-Perlman, John Salvatier, Jan Brauner, Rick Korzekwa",
        "year": 2024,
        "venue": "arXiv:2401.02843 / Journal of Artificial Intelligence Research (2025)",
        "peerReviewed": true,
        "doi": "10.1613/jair.1.19087",
        "url": "https://arxiv.org/abs/2401.02843",
        "methodTag": "大規模AI研究者調査(2,778名)",
        "keyAssumption": "NeurIPS等の採択著者2,778名へ2023年秋に調査を実施し、2022年調査と比較しながらHLMI(50%到達2047年)およびFAOL(50%到達2116年)の累積確率を算出。"
      },
      {
        "id": "p2",
        "title": "GPTs are GPTs: Labor market impact potential of LLMs",
        "authors": "Tyna Eloundou, Sam Manning, Pamela Mishkin, Daniel Rock",
        "year": 2024,
        "venue": "Science",
        "peerReviewed": true,
        "doi": "10.1126/science.adj0998",
        "url": "https://doi.org/10.1126/science.adj0998",
        "methodTag": "職業タスク露出度マッピング",
        "keyAssumption": "汎用技術(GPT)としてのLLMと関連ソフトウェアが米国労働市場の約80%の労働者で10%以上、約19%の労働者で50%以上の業務を加速し得ることを定量化。"
      }
    ],
    "series": [
      {
        "id": "s1",
        "label": "2023年調査HLMI累積到達確率(全タスク人間超え・2,778名)",
        "paperId": "p1",
        "kind": "baseline",
        "dashed": false,
        "points": [
          {
            "year": 2025,
            "value": 5,
            "low": 3,
            "high": 9
          },
          {
            "year": 2027,
            "value": 10,
            "low": 6,
            "high": 16
          },
          {
            "year": 2035,
            "value": 26,
            "low": 18,
            "high": 36
          },
          {
            "year": 2047,
            "value": 50,
            "low": 38,
            "high": 62
          },
          {
            "year": 2060,
            "value": 69,
            "low": 56,
            "high": 80
          },
          {
            "year": 2075,
            "value": 82,
            "low": 70,
            "high": 91
          },
          {
            "year": 2100,
            "value": 92,
            "low": 82,
            "high": 98
          }
        ]
      },
      {
        "id": "s2",
        "label": "2022年調査HLMI累積到達確率(前回比較・50%は2060年)",
        "paperId": "p1",
        "kind": "alternative_paper",
        "dashed": true,
        "points": [
          {
            "year": 2025,
            "value": 3
          },
          {
            "year": 2029,
            "value": 10
          },
          {
            "year": 2040,
            "value": 24
          },
          {
            "year": 2047,
            "value": 34
          },
          {
            "year": 2060,
            "value": 50
          },
          {
            "year": 2075,
            "value": 66
          },
          {
            "year": 2100,
            "value": 81
          }
        ]
      },
      {
        "id": "s3",
        "label": "2023年調査FAOL累積到達確率(全職業完全自動化・50%は2116年)",
        "paperId": "p1",
        "kind": "pessimistic",
        "dashed": false,
        "points": [
          {
            "year": 2025,
            "value": 1
          },
          {
            "year": 2037,
            "value": 10
          },
          {
            "year": 2050,
            "value": 18
          },
          {
            "year": 2075,
            "value": 31
          },
          {
            "year": 2100,
            "value": 43
          }
        ]
      },
      {
        "id": "s4",
        "label": "2022年調査FAOL累積到達確率(前回比較・50%は2164年)",
        "paperId": "p1",
        "kind": "alternative_paper",
        "dashed": true,
        "points": [
          {
            "year": 2025,
            "value": 0.5
          },
          {
            "year": 2037,
            "value": 4
          },
          {
            "year": 2050,
            "value": 10
          },
          {
            "year": 2075,
            "value": 19
          },
          {
            "year": 2100,
            "value": 29
          }
        ]
      }
    ]
  },
  {
    "id": "solar-pv-lcoe-2050",
    "category": "energy",
    "categoryLabel": "エネルギー・資源",
    "title": "太陽光発電コスト(LCOE)の学習曲線予測と過去予測の答え合わせ(2010–2050)",
    "subtitle": "経験曲線（Wrightの法則）による確率的予測と過去のIEA・IAM保守的フロア想定との乖離（2010–2050）",
    "unit": "USD/MWh",
    "yAxisLabel": "均等化発電原価 LCOE (USD/MWh)",
    "logScale": false,
    "forecastStartYear": 2024,
    "horizonYear": 2050,
    "headlineStat": {
      "year": 2050,
      "valueText": "約$10 /MWh (95%CI: $2–$40)",
      "deltaText": "2010年実績$460/MWh比で約98%低下"
    },
    "tags": [
      "複数論文比較",
      "信頼区間あり",
      "答え合わせあり"
    ],
    "hasMultiPaperComparison": true,
    "hasUncertaintyBand": true,
    "hasRetrospective": true,
    "summary": "太陽光発電の均等化発電原価（LCOE）は、2010年の世界加重平均$460/MWhから2023年には$44/MWhへと10分の1以下に急落した。Wayら（2022）は50以上の技術で検証した確率的学習曲線（Wrightの法則）を用い、急速移行シナリオでは2030年に$15–$30/MWh、2050年には$3–$15/MWh程度（95%信頼区間$2–$40/MWh）まで低下すると予測している。一方、過去のIEA World Energy Outlook（WEO）や統合評価モデル（IAM）はコスト下限（フロア）を高く固定し線形的な低下しか想定しなかったため、実績より大幅に割高な将来コストを予測し続けてきた。",
    "divergenceNote": "実証的な経験曲線モデル（Wayら2022）は累積導入量の倍増に伴う指数関数的なコスト低下を織り込むのに対し、2010–2014年代のIEA WEOや従来型IAM（Xiaoら2021・Creutzigら2017が指摘）は硬直的なボトムアップの下限値と高い資本コスト（WACC）を仮定したため、2020–2050年のLCOE水準に数倍以上の乖離が生じた。",
    "assumptions": [
      "Wayら（2022）の急速移行（Fast Transition）シナリオは、太陽光・風力・蓄電池・水電解が過去10年間の指数関数的導入成長率をさらに10年継続することを前提とする。",
      "実績値のアンカーにはIRENAの事業用太陽光発電・世界加重平均LCOE（2010年$460、2015年$103、2020年$57、2022年$49、2023年$44/MWh）を採用している。",
      "過去の保守的予測（答え合わせ）系列は、Xiaoら（2021）およびWayら（2022）が整理した2010年代前半のIEA WEO・IAMにおける高止まりフロア想定（2020–2030年に$100/MWh超を維持）を再現している。"
    ],
    "caveat": "2010–2023年の実績アンカー（IRENA）およびWayら（2022）の公表レンジ（2030年$15–$30/MWh、2050年$3–$15/MWh・95%CI $2–$40/MWh）は文献公表値に基づくが、中間の各年ポイントおよび過去IEA/IAMのスタイル化された比較曲線は可視化のため滑らかに補間・集約している。",
    "papers": [
      {
        "id": "p1",
        "title": "Empirically grounded technology forecasts and the energy transition",
        "authors": "Way, R., Ives, M. C., Mealy, P., & Farmer, J. D.",
        "year": 2022,
        "venue": "Joule",
        "peerReviewed": true,
        "doi": "10.1016/j.joule.2022.08.009",
        "url": "https://doi.org/10.1016/j.joule.2022.08.009",
        "methodTag": "確率的学習曲線",
        "keyAssumption": "過去50技術超でバックテストした確率的Wrightの法則を適用し、急速な再エネ拡大が継続した場合の2050年までのコスト分布を算出。"
      },
      {
        "id": "p2",
        "title": "Plummeting costs of renewables – Are energy scenarios lagging?",
        "authors": "Xiao, M., Junne, T., Haas, J., & Klein, M.",
        "year": 2021,
        "venue": "Energy Strategy Reviews",
        "peerReviewed": true,
        "doi": "10.1016/j.esr.2021.100636",
        "url": "https://doi.org/10.1016/j.esr.2021.100636",
        "methodTag": "シナリオ横断レビュー",
        "keyAssumption": "世界・地域のエネルギーシナリオ（IEA WEO等）のCAPEX/LCOE前提を実際の市場・入札実績と比較し、技術経済パラメータの陳腐化を検証。"
      },
      {
        "id": "p3",
        "title": "The underestimated potential of solar energy to mitigate climate change",
        "authors": "Creutzig, F., Ágoston, P., Goldschmidt, J. C., Luderer, G., Nemet, G. F., & Pietzcker, R. C.",
        "year": 2017,
        "venue": "Nature Energy",
        "peerReviewed": true,
        "doi": "10.1038/nenergy.2017.140",
        "url": "https://doi.org/10.1038/nenergy.2017.140",
        "methodTag": "IAM批判的評価",
        "keyAssumption": "IPCC AR5等の統合評価モデルがBECCSや原子力を偏重し太陽光の学習効果と資金調達改善を過小評価していた構造を分析。"
      }
    ],
    "series": [
      {
        "id": "s1",
        "label": "実績値（IRENA世界加重平均LCOE）",
        "paperId": "p1",
        "kind": "historical",
        "dashed": false,
        "points": [
          {
            "year": 2010,
            "value": 460
          },
          {
            "year": 2015,
            "value": 103
          },
          {
            "year": 2020,
            "value": 57
          },
          {
            "year": 2022,
            "value": 49
          },
          {
            "year": 2023,
            "value": 44
          }
        ]
      },
      {
        "id": "s2",
        "label": "Wayら(2022)急速移行・確率的学習曲線（中央値・95%CI）",
        "paperId": "p1",
        "kind": "optimistic",
        "dashed": false,
        "points": [
          {
            "year": 2023,
            "value": 44,
            "low": 38,
            "high": 52
          },
          {
            "year": 2025,
            "value": 34,
            "low": 24,
            "high": 46
          },
          {
            "year": 2030,
            "value": 21,
            "low": 15,
            "high": 30
          },
          {
            "year": 2035,
            "value": 16,
            "low": 9,
            "high": 28
          },
          {
            "year": 2040,
            "value": 13,
            "low": 6,
            "high": 30
          },
          {
            "year": 2045,
            "value": 11,
            "low": 4,
            "high": 34
          },
          {
            "year": 2050,
            "value": 10,
            "low": 2,
            "high": 40
          }
        ]
      },
      {
        "id": "s3",
        "label": "【答え合わせ】2010年代初期IEA WEO / 保守的IAM想定",
        "paperId": "p2",
        "kind": "pessimistic",
        "dashed": true,
        "points": [
          {
            "year": 2010,
            "value": 460
          },
          {
            "year": 2015,
            "value": 240
          },
          {
            "year": 2020,
            "value": 165
          },
          {
            "year": 2025,
            "value": 135
          },
          {
            "year": 2030,
            "value": 115
          },
          {
            "year": 2040,
            "value": 95
          },
          {
            "year": 2050,
            "value": 85
          }
        ]
      },
      {
        "id": "s4",
        "label": "修正後IAM・漸進シナリオ（Creutzig 2017 / Xiao 2021）",
        "paperId": "p3",
        "kind": "alternative_paper",
        "dashed": true,
        "points": [
          {
            "year": 2020,
            "value": 57,
            "low": 48,
            "high": 72
          },
          {
            "year": 2025,
            "value": 42,
            "low": 33,
            "high": 56
          },
          {
            "year": 2030,
            "value": 32,
            "low": 24,
            "high": 45
          },
          {
            "year": 2040,
            "value": 24,
            "low": 16,
            "high": 38
          },
          {
            "year": 2050,
            "value": 19,
            "low": 12,
            "high": 32
          }
        ]
      }
    ]
  },
  {
    "id": "extreme-heat-exposure-2100",
    "category": "climate",
    "categoryLabel": "気候・環境",
    "title": "致死的暑熱ストレスにさらされる世界人口割合の推移予測(2000–2100)",
    "subtitle": "Moraら(2017)の致死的暑熱日数予測とLentonら(2023)の気候ニッチ逸脱人口予測の比較",
    "unit": "%(世界人口比)",
    "yAxisLabel": "世界人口比(%)",
    "logScale": false,
    "forecastStartYear": 2017,
    "horizonYear": 2100,
    "headlineStat": {
      "year": 2100,
      "valueText": "48%〜74%",
      "deltaText": "2000年比+18〜+44ポイント(RCP2.6対RCP8.5)"
    },
    "tags": [
      "アンケート選出",
      "シナリオ比較",
      "複数論文比較",
      "信頼区間あり"
    ],
    "hasMultiPaperComparison": true,
    "hasUncertaintyBand": true,
    "hasRetrospective": false,
    "summary": "Moraら(2017)は世界36か国164都市における783件の熱関連超過死亡事例を解析し、人間の体温調節限界を超える気温と湿度の致死的閾値に年間20日以上さらされる世界人口割合を推計した。2000年時点で既に約30%が該当しており、2100年には大幅な排出削減経路(RCP2.6)でも約48%、高排出経路(RCP8.5)では約74%へ拡大すると予測される。一方、Lentonら(2023)は歴史的な人類気候ニッチからの逸脱人口を評価し、現在約9%(6億人超)の逸脱割合が現行政策相当の約2.7°C温暖化では2080–2100年に22%〜39%(中心約33%)へ増え、1.5°C抑制で年平均気温29°C以上の前例のない暑熱への曝露人口が約5分の1に減ることを示した。",
    "divergenceNote": "両論文で割合の水準が異なるのは暑熱指標の定義差による。Moraら(2017)は「気温と相対湿度の組み合わせで年間20日以上致死的閾値を超える地域」の人口比率を測るため、温帯の季節性熱波も含み2000年時点で約30%と高い水準になる。対照的にLentonら(2023)は「年平均気温(MAT)の歴史的人口分布に基づく気候ニッチからの逸脱」および「MAT29°C以上の通年極端高温」を基準とするため、現在約9%から2.7°C経路で22%〜39%へ推移する。",
    "assumptions": [
      "Moraら(2017)：1980–2014年の致死的熱波783事例から気温と湿度の経験的境界を導出し、CMIP5気候モデル群のRCP2.6・RCP4.5・RCP8.5経路で年間20日以上の超過日数を算出。",
      "Lentonら(2023)：SSP2人口推計(今世紀末約95億人)を前提に、温暖化1.5°C経路と現行政策相当2.7°C経路で気候ニッチ外人口割合(22%〜39%)およびMAT29°C以上人口を比較。",
      "両研究とも大規模な国境越え移住や屋外活動の完全な機械代替による人口分布の急変を織り込まない条件付き曝露評価。"
    ],
    "caveat": "Moraら(2017)の2000年値(約30%)および2100年公表値(RCP2.6で約48%、RCP8.5で約74%)、ならびにLentonら(2023)の現在値(約9%、6億人超)・2080–2100年現行政策2.7°C経路の気候ニッチ外人口幅(22%〜39%、中心約33%)・1.5°C経路におけるMAT29°C以上人口の約5分の1への抑制(約4±2%)は原典公表値に基づく。MoraらのRCP4.5中間軌道および2010–2090年の10年刻み中間点は公表シナリオ軌道に沿って滑らかに補間している。",
    "papers": [
      {
        "id": "p1",
        "title": "Global risk of deadly heat",
        "authors": "Mora, C., Dousset, B., Caldwell, I. R., et al.",
        "year": 2017,
        "venue": "Nature Climate Change",
        "peerReviewed": true,
        "doi": "10.1038/nclimate3322",
        "url": "https://doi.org/10.1038/nclimate3322",
        "methodTag": "気温・湿度閾値モデル(CMIP5)",
        "keyAssumption": "164都市783件の致死的熱波データから気温・湿度の致死的境界を定義し、RCPシナリオ別に年間20日以上の曝露人口比率を算出。"
      },
      {
        "id": "p2",
        "title": "Quantifying the human cost of global warming",
        "authors": "Lenton, T. M., Xu, C., Abrams, J. F., et al.",
        "year": 2023,
        "venue": "Nature Sustainability",
        "peerReviewed": true,
        "doi": "10.1038/s41893-023-01132-6",
        "url": "https://doi.org/10.1038/s41893-023-01132-6",
        "methodTag": "人類気候ニッチ空間解析",
        "keyAssumption": "歴史的人口密度と年平均気温の分布から気候ニッチを定義し、1.5°C抑制時と現行政策2.7°C到達時のニッチ外人口・MAT29°C以上曝露人口を比較。"
      }
    ],
    "series": [
      {
        "id": "s_mora_rcp26",
        "label": "Moraら(2017)RCP2.6(大幅排出削減・致死的暑熱20日以上)",
        "paperId": "p1",
        "kind": "optimistic",
        "dashed": true,
        "points": [
          {
            "year": 2000,
            "value": 30.0
          },
          {
            "year": 2010,
            "value": 32.0
          },
          {
            "year": 2020,
            "value": 34.5
          },
          {
            "year": 2030,
            "value": 37.5
          },
          {
            "year": 2040,
            "value": 40.5
          },
          {
            "year": 2050,
            "value": 43.0
          },
          {
            "year": 2060,
            "value": 44.8
          },
          {
            "year": 2070,
            "value": 46.2
          },
          {
            "year": 2080,
            "value": 47.0
          },
          {
            "year": 2090,
            "value": 47.6
          },
          {
            "year": 2100,
            "value": 48.0
          }
        ]
      },
      {
        "id": "s_mora_rcp45",
        "label": "Moraら(2017)RCP4.5(中間安定化経路・補間)",
        "paperId": "p1",
        "kind": "baseline",
        "dashed": true,
        "points": [
          {
            "year": 2000,
            "value": 30.0
          },
          {
            "year": 2010,
            "value": 32.5
          },
          {
            "year": 2020,
            "value": 35.5
          },
          {
            "year": 2030,
            "value": 39.0
          },
          {
            "year": 2040,
            "value": 43.0
          },
          {
            "year": 2050,
            "value": 47.0
          },
          {
            "year": 2060,
            "value": 50.5
          },
          {
            "year": 2070,
            "value": 53.5
          },
          {
            "year": 2080,
            "value": 56.0
          },
          {
            "year": 2090,
            "value": 58.0
          },
          {
            "year": 2100,
            "value": 59.5
          }
        ]
      },
      {
        "id": "s_mora_rcp85",
        "label": "Moraら(2017)RCP8.5(高排出経路・致死的暑熱20日以上)",
        "paperId": "p1",
        "kind": "pessimistic",
        "dashed": true,
        "points": [
          {
            "year": 2000,
            "value": 30.0
          },
          {
            "year": 2010,
            "value": 33.0
          },
          {
            "year": 2020,
            "value": 36.8
          },
          {
            "year": 2030,
            "value": 41.5
          },
          {
            "year": 2040,
            "value": 46.8
          },
          {
            "year": 2050,
            "value": 52.5
          },
          {
            "year": 2060,
            "value": 58.0
          },
          {
            "year": 2070,
            "value": 63.2
          },
          {
            "year": 2080,
            "value": 67.5
          },
          {
            "year": 2090,
            "value": 71.0
          },
          {
            "year": 2100,
            "value": 74.0
          }
        ]
      },
      {
        "id": "s_lenton_27c",
        "label": "Lentonら(2023)現行政策2.7°C・気候ニッチ外人口(不確実性幅)",
        "paperId": "p2",
        "kind": "alternative_paper",
        "dashed": true,
        "points": [
          {
            "year": 2020,
            "value": 9.0,
            "low": 8.0,
            "high": 10.0
          },
          {
            "year": 2030,
            "value": 12.0,
            "low": 9.5,
            "high": 15.0
          },
          {
            "year": 2040,
            "value": 15.5,
            "low": 11.5,
            "high": 20.0
          },
          {
            "year": 2050,
            "value": 19.5,
            "low": 13.5,
            "high": 25.0
          },
          {
            "year": 2060,
            "value": 23.5,
            "low": 16.0,
            "high": 29.5
          },
          {
            "year": 2070,
            "value": 27.5,
            "low": 18.5,
            "high": 33.5
          },
          {
            "year": 2080,
            "value": 30.5,
            "low": 20.5,
            "high": 36.5
          },
          {
            "year": 2090,
            "value": 33.0,
            "low": 22.0,
            "high": 39.0
          },
          {
            "year": 2100,
            "value": 33.0,
            "low": 22.0,
            "high": 39.0
          }
        ]
      },
      {
        "id": "s_lenton_15c",
        "label": "Lentonら(2023)1.5°C目標・MAT29°C以上曝露人口(不確実性幅)",
        "paperId": "p2",
        "kind": "alternative_paper",
        "color": "#7C3AED",
        "dashed": true,
        "points": [
          {
            "year": 2020,
            "value": 1.0,
            "low": 0.5,
            "high": 1.5
          },
          {
            "year": 2030,
            "value": 1.6,
            "low": 0.8,
            "high": 2.5
          },
          {
            "year": 2040,
            "value": 2.3,
            "low": 1.1,
            "high": 3.5
          },
          {
            "year": 2050,
            "value": 3.0,
            "low": 1.4,
            "high": 4.5
          },
          {
            "year": 2060,
            "value": 3.5,
            "low": 1.7,
            "high": 5.2
          },
          {
            "year": 2070,
            "value": 3.8,
            "low": 1.9,
            "high": 5.7
          },
          {
            "year": 2080,
            "value": 4.0,
            "low": 2.0,
            "high": 6.0
          },
          {
            "year": 2090,
            "value": 4.0,
            "low": 2.0,
            "high": 6.0
          },
          {
            "year": 2100,
            "value": 4.0,
            "low": 2.0,
            "high": 6.0
          }
        ]
      }
    ]
  },
  {
    "id": "global-myopia-prevalence-2050",
    "category": "demographics",
    "categoryLabel": "人口・医療",
    "title": "世界の近視と強度近視の人口割合予測(2000–2050)",
    "subtitle": "Holdenら(2016)の全年齢近視・強度近視予測とLiangら(2024)の小児・思春期メタ分析の比較",
    "unit": "%(人口比)",
    "yAxisLabel": "人口割合(%)",
    "logScale": false,
    "forecastStartYear": 2020,
    "horizonYear": 2050,
    "headlineStat": {
      "year": 2050,
      "valueText": "49.8%(近視) / 9.8%(強度近視)",
      "deltaText": "2000年比 近視+26.9ポイント・強度近視約3.6倍"
    },
    "tags": [
      "アンケート選出",
      "複数論文比較",
      "信頼区間あり"
    ],
    "hasMultiPaperComparison": true,
    "hasUncertaintyBand": true,
    "hasRetrospective": false,
    "summary": "Holdenら(2016)が145研究・約210万人を統合したメタ分析では、世界の近視有病率は2000年の22.9%(約14.1億人)から2020年に33.9%へ上昇し、2050年には世界人口の約半数にあたる49.8%(約47.6億人、95%信頼区間43.4%–55.7%)に達すると予測された。失明リスクの高い強度近視も2000年の2.7%(約1.63億人)から2020年に5.2%、2050年に9.8%(約9.38億人、95%信頼区間5.7%–19.4%)へ急増する。さらに50か国276研究・541万人超を解析したLiangら(2024)は、小児・思春期の近視率が1990年の24.32%から2023年に35.81%へ上昇し、2050年には39.80%(7.4億人超)に達する見通しを示した。",
    "divergenceNote": "Holdenら(2016)は全年齢の世界人口を対象に2050年49.8%と予測するのに対し、Liangら(2024)は小児・思春期集団に対象を絞った時系列モデルで2040年36.59%、2050年39.80%を算出している。若年層はすでに東アジアや都市部を中心に高水準へ達しており、コホート効果が成人に波及する全年齢予測のほうが2050年時点の上昇幅が大きくなる。",
    "assumptions": [
      "Holdenら(2016)：近視を等価球面度数-0.50D以下、強度近視を-5.00D以下と定義し、都市化や教育環境の変化を含む過去トレンドを2050年まで外挿。",
      "Liangら(2024)：6大陸50か国の小児・思春期調査(1990–2023年)を統合し、COVID-19パンデミック後の近視加速を含めて2040年・2050年を予測。",
      "両研究とも点眼薬・特殊眼鏡・屋外活動拡大などの大規模公衆衛生介入が世界全体で劇的に普及するシナリオは含まない。"
    ],
    "caveat": "Holdenら(2016)の2000–2050年10年刻み中央値(近視22.9%・28.3%・33.9%・39.9%・45.2%・49.8%、強度近視2.7%・4.0%・5.2%・6.6%・8.2%・9.8%)、2000年と2050年の95%信頼区間(近視15.2–31.5%と43.4–55.7%、強度近視1.4–6.3%と5.7–19.4%)、およびLiangら(2024)の全点(1990年24.32%[15.23–33.40%]、2023年35.81%[31.70–39.91%]、2040年36.59%、2050年39.80%)は原典公表値に基づく。Holdenらの中間年2010–2040年の信頼区間上下限のみ2000年値と2050年値の間を滑らかに補間している。",
    "papers": [
      {
        "id": "p1",
        "title": "Global Prevalence of Myopia and High Myopia and Temporal Trends from 2000 through 2050",
        "authors": "Holden, B. A., Fricke, T. R., Wilson, D. A., et al.",
        "year": 2016,
        "venue": "Ophthalmology",
        "peerReviewed": true,
        "doi": "10.1016/j.ophtha.2016.01.006",
        "url": "https://doi.org/10.1016/j.ophtha.2016.01.006",
        "methodTag": "系統的レビュー・メタ分析(145研究)",
        "keyAssumption": "世界145研究・約210万人の屈折異常データを年齢・都市・地域別に統合し、2000–2050年の近視(-0.50D以下)および強度近視(-5.00D以下)を推計。"
      },
      {
        "id": "p2",
        "title": "Global prevalence, trend and projection of myopia in children and adolescents from 1990 to 2050: a comprehensive systematic review and meta-analysis",
        "authors": "Liang, J., Pu, Y., Chen, J., et al.",
        "year": 2024,
        "venue": "British Journal of Ophthalmology",
        "peerReviewed": true,
        "doi": "10.1136/bjo-2024-325427",
        "url": "https://doi.org/10.1136/bjo-2024-325427",
        "methodTag": "小児・思春期メタ分析(276研究)",
        "keyAssumption": "50か国276研究・541万人超の小児・思春期データを時系列解析し、パンデミック後の推移を含む2050年までの有病率を予測。"
      }
    ],
    "series": [
      {
        "id": "s_holden_myopia",
        "label": "世界全体・近視(Holdenら2016・95%CI)",
        "paperId": "p1",
        "kind": "baseline",
        "dashed": true,
        "points": [
          {
            "year": 2000,
            "value": 22.9,
            "low": 15.2,
            "high": 31.5
          },
          {
            "year": 2010,
            "value": 28.3,
            "low": 20.3,
            "high": 36.6
          },
          {
            "year": 2020,
            "value": 33.9,
            "low": 25.8,
            "high": 41.8
          },
          {
            "year": 2030,
            "value": 39.9,
            "low": 31.8,
            "high": 46.8
          },
          {
            "year": 2040,
            "value": 45.2,
            "low": 37.6,
            "high": 51.5
          },
          {
            "year": 2050,
            "value": 49.8,
            "low": 43.4,
            "high": 55.7
          }
        ]
      },
      {
        "id": "s_holden_high_myopia",
        "label": "世界全体・強度近視(Holdenら2016・95%CI)",
        "paperId": "p1",
        "kind": "pessimistic",
        "color": "#7C3AED",
        "dashed": true,
        "points": [
          {
            "year": 2000,
            "value": 2.7,
            "low": 1.4,
            "high": 6.3
          },
          {
            "year": 2010,
            "value": 4.0,
            "low": 2.1,
            "high": 8.5
          },
          {
            "year": 2020,
            "value": 5.2,
            "low": 2.9,
            "high": 11.0
          },
          {
            "year": 2030,
            "value": 6.6,
            "low": 3.7,
            "high": 13.7
          },
          {
            "year": 2040,
            "value": 8.2,
            "low": 4.7,
            "high": 16.5
          },
          {
            "year": 2050,
            "value": 9.8,
            "low": 5.7,
            "high": 19.4
          }
        ]
      },
      {
        "id": "s_liang_children_hist",
        "label": "小児・思春期・実績推計(Liangら2024・95%CI)",
        "paperId": "p2",
        "kind": "historical",
        "dashed": false,
        "points": [
          {
            "year": 1990,
            "value": 24.32,
            "low": 15.23,
            "high": 33.4
          },
          {
            "year": 2023,
            "value": 35.81,
            "low": 31.7,
            "high": 39.91
          }
        ]
      },
      {
        "id": "s_liang_children_proj",
        "label": "小児・思春期・将来予測(Liangら2024)",
        "paperId": "p2",
        "kind": "alternative_paper",
        "dashed": true,
        "points": [
          {
            "year": 2023,
            "value": 35.81
          },
          {
            "year": 2040,
            "value": 36.59
          },
          {
            "year": 2050,
            "value": 39.8
          }
        ]
      }
    ]
  },
  {
    "id": "climate-model-retrospective-1970-2030",
    "category": "climate",
    "categoryLabel": "気候・環境",
    "title": "1970–2007年の気候モデル予測と観測実績の答え合わせ(1970–2030)",
    "subtitle": "Hausfather et al. (2020)が検証した歴史的モデル群（Hansen 1981 / Hansen 1988 / IPCC FAR）とNASA GISTEMP実績・AR6近未来予測",
    "unit": "°C (1970年基準変化量)",
    "yAxisLabel": "1970年比の世界平均気温変化 (°C)",
    "logScale": false,
    "forecastStartYear": 2025,
    "horizonYear": 2030,
    "headlineStat": {
      "year": 2024,
      "valueText": "14 / 17モデル一致",
      "deltaText": "実排出量補正後、過去50年のモデル群は観測値（2024年+1.25°C）と統計的に整合"
    },
    "tags": [
      "答え合わせあり",
      "複数論文比較",
      "信頼区間あり"
    ],
    "hasMultiPaperComparison": true,
    "hasUncertaintyBand": true,
    "hasRetrospective": true,
    "summary": "Hausfather et al. (2020)は、1970〜2007年に公表された17の歴史的気候モデル予測（Hansen 1981・1988、IPCC第一次評価報告書FAR等）をNASA GISTEMPやHadCRUT等の観測記録と事後検証した。生の時間軸比較でも17本中10本が観測と一致し、さらに実際に排出された温室効果ガス強制力の差異を補正した検証（implied TCR評価）では、17本中14本が実測の温暖化トレンドと統計的に区別できない高い予測精度を示していたことが判明した。2024年までの観測実績（1970年比+1.25°C）はこれらの歴史的モデルの延長線上に位置し、IPCC AR6（SSP2-4.5）でも2030年前後に同+1.25°C（産業革命前比約+1.5°C）へ達すると見込まれている。",
    "divergenceNote": "Hansen et al. (1988) Scenario BやIPCC FAR (1990)の生予測が観測（約0.18–0.19°C/10年）よりやや高め（約0.26–0.30°C/10年）に推移した主因は、気候感度の過大評価ではなく、モントリオール議定書によるCFC規制やメタン増加鈍化など「想定した将来の排出・強制力シナリオ」と現実とのズレにある。一方、Hansen et al. (1981)の約0.15–0.17°C/10年トレンドは観測実績と極めて近接した軌跡を描いた。",
    "assumptions": [
      "観測実績はNASA GISTEMP v4の1951–1980年基準年平均偏差から1970年値（+0.03°C）を差し引き、1970年=0.00°C基準に統一。",
      "各過去論文の予測曲線は、Hausfather et al. (2020)等で評価された10年あたり昇温率（Hansen 1981: 約0.16°C/10年、Hansen 1988 Scenario B: 約0.26°C/10年、IPCC FAR BAU: 約0.30°C/10年［範囲0.20–0.50°C］）を各論文の公表年観測水準に接続して算出。",
      "2025–2030年の将来予測はIPCC AR6 WG1（SSP2-4.5）の2021–2040年評価値（産業革命前比+1.5°C、90%範囲1.2–1.8°C）から1970年基準へのオフセット（-0.25°C）を差し引いて連続化。"
    ],
    "caveat": "NASA GISTEMP v4の特定年値（1970, 1975, 1980, 1985, 1990, 1995, 2000, 2005, 2010, 2015, 2020, 2022, 2023, 2024）は実測値に基づく。各過去モデルのプロット点は公表トレンド率に基づく線形再構成であり、2025〜2030年はIPCC AR6の20年平均評価値（2030年中央）へ向けた滑らかな補間である。また2023–2024年の観測急騰にはエルニーニョ現象等の自然変動が含まれる。",
    "papers": [
      {
        "id": "p1",
        "title": "Evaluating the Performance of Past Climate Model Projections",
        "authors": "Hausfather, Z., Drake, H. F., Abbott, T., & Schmidt, G. A.",
        "year": 2020,
        "venue": "Geophysical Research Letters",
        "peerReviewed": true,
        "doi": "10.1029/2019GL085378",
        "url": "https://doi.org/10.1029/2019GL085378",
        "methodTag": "過去予測17本の事後検証",
        "keyAssumption": "時間対気温トレンド（ΔT/Δt）および強制力あたり昇温率（implied TCR: ΔT/ΔF）の両指標で1970–2007年のモデル群を観測データと統計比較。"
      },
      {
        "id": "p2",
        "title": "Climate Impact of Increasing Atmospheric Carbon Dioxide",
        "authors": "Hansen, J., Johnson, D., Lacis, A., Lebedeff, S., Lee, P., Rind, D., & Russell, G.",
        "year": 1981,
        "venue": "Science",
        "peerReviewed": true,
        "doi": "10.1126/science.213.4511.957",
        "url": "https://doi.org/10.1126/science.213.4511.957",
        "methodTag": "1次元放射対流気候モデル",
        "keyAssumption": "エネルギー消費成長シナリオ（低成長〜高成長）に基づくCO2増加と、それに伴う約0.13–0.17°C/10年の長期的昇温を予測。"
      },
      {
        "id": "p3",
        "title": "Global climate changes as forecast by Goddard Institute for Space Studies three-dimensional model",
        "authors": "Hansen, J., Fung, I., Lacis, A., Rind, D., Lebedeff, S., Ruedy, R., Russell, G., & Stone, P.",
        "year": 1988,
        "venue": "Journal of Geophysical Research: Atmospheres",
        "peerReviewed": true,
        "doi": "10.1029/JD093iD08p09341",
        "url": "https://doi.org/10.1029/JD093iD08p09341",
        "methodTag": "3次元大気大循環モデル (GISS Model II)",
        "keyAssumption": "Scenario Bは温室効果ガスの線形増加と大規模火山噴火を想定し、1988–2017年にかけて約0.26°C/10年の昇温を見積もった。"
      },
      {
        "id": "p4",
        "title": "Climate Change: The IPCC Scientific Assessment (First Assessment Report, Working Group I)",
        "authors": "IPCC (Houghton, J. T., Jenkins, G. J., & Ephraums, J. J., eds.)",
        "year": 1990,
        "venue": "Cambridge University Press / IPCC",
        "peerReviewed": true,
        "doi": "",
        "url": "https://www.ipcc.ch/report/ar1/wg1/",
        "methodTag": "エネルギーバランスモデル統合評価",
        "keyAssumption": "Business-as-Usual（SA90）排出経路において、21世紀にかけて約0.3°C/10年（不確実性幅0.2–0.5°C/10年）の気温上昇を予測。"
      },
      {
        "id": "p5",
        "title": "Climate Change 2021: The Physical Science Basis (AR6 WG1)",
        "authors": "IPCC (Masson-Delmotte, V. et al., eds.)",
        "year": 2021,
        "venue": "Cambridge University Press / IPCC",
        "peerReviewed": true,
        "doi": "10.1017/9781009157896",
        "url": "https://doi.org/10.1017/9781009157896",
        "methodTag": "CMIP6マルチモデル統合評価",
        "keyAssumption": "SSP2-4.5中間シナリオのもとで2021–2040年の世界平均気温が産業革命前比+1.5°C（1.2–1.8°C）に達すると評価。"
      }
    ],
    "series": [
      {
        "id": "s_gistemp_obs",
        "label": "観測実績（NASA GISTEMP v4、1970年基準）",
        "paperId": "p1",
        "kind": "historical",
        "dashed": false,
        "points": [
          {
            "year": 1970,
            "value": 0.0
          },
          {
            "year": 1975,
            "value": -0.04
          },
          {
            "year": 1980,
            "value": 0.23
          },
          {
            "year": 1985,
            "value": 0.09
          },
          {
            "year": 1990,
            "value": 0.42
          },
          {
            "year": 1995,
            "value": 0.42
          },
          {
            "year": 2000,
            "value": 0.39
          },
          {
            "year": 2005,
            "value": 0.65
          },
          {
            "year": 2010,
            "value": 0.68
          },
          {
            "year": 2015,
            "value": 0.87
          },
          {
            "year": 2020,
            "value": 0.98
          },
          {
            "year": 2022,
            "value": 0.86
          },
          {
            "year": 2023,
            "value": 1.14
          },
          {
            "year": 2024,
            "value": 1.25
          }
        ]
      },
      {
        "id": "s_hansen_1981",
        "label": "1981年論文予測（Hansen et al., 1981）",
        "paperId": "p2",
        "kind": "optimistic",
        "dashed": true,
        "points": [
          {
            "year": 1981,
            "value": 0.23
          },
          {
            "year": 1990,
            "value": 0.37
          },
          {
            "year": 2000,
            "value": 0.53
          },
          {
            "year": 2010,
            "value": 0.69
          },
          {
            "year": 2020,
            "value": 0.85
          },
          {
            "year": 2024,
            "value": 0.91
          },
          {
            "year": 2030,
            "value": 1.01
          }
        ]
      },
      {
        "id": "s_hansen_1988_b",
        "label": "1988年論文予測（Hansen Scenario B）",
        "paperId": "p3",
        "kind": "alternative_paper",
        "dashed": true,
        "points": [
          {
            "year": 1988,
            "value": 0.3
          },
          {
            "year": 1995,
            "value": 0.48
          },
          {
            "year": 2000,
            "value": 0.61
          },
          {
            "year": 2005,
            "value": 0.74
          },
          {
            "year": 2010,
            "value": 0.87
          },
          {
            "year": 2015,
            "value": 1.0
          },
          {
            "year": 2020,
            "value": 1.13
          },
          {
            "year": 2024,
            "value": 1.24
          },
          {
            "year": 2030,
            "value": 1.39
          }
        ]
      },
      {
        "id": "s_ipcc_far_1990",
        "label": "1990年予測（IPCC FAR BAU）",
        "paperId": "p4",
        "kind": "pessimistic",
        "dashed": true,
        "points": [
          {
            "year": 1990,
            "value": 0.42
          },
          {
            "year": 2000,
            "value": 0.72,
            "low": 0.62,
            "high": 0.92
          },
          {
            "year": 2010,
            "value": 1.02,
            "low": 0.82,
            "high": 1.42
          },
          {
            "year": 2020,
            "value": 1.32,
            "low": 1.02,
            "high": 1.92
          },
          {
            "year": 2030,
            "value": 1.62,
            "low": 1.22,
            "high": 2.42
          }
        ]
      },
      {
        "id": "s_ipcc_ar6_forward",
        "label": "最新予測（IPCC AR6 SSP2-4.5）",
        "paperId": "p5",
        "kind": "baseline",
        "dashed": true,
        "points": [
          {
            "year": 2020,
            "value": 0.98
          },
          {
            "year": 2025,
            "value": 1.12,
            "low": 0.85,
            "high": 1.4
          },
          {
            "year": 2030,
            "value": 1.25,
            "low": 0.95,
            "high": 1.55
          }
        ]
      }
    ]
  },
  {
    "id": "genome-sequencing-cost-2030",
    "category": "demographics",
    "categoryLabel": "人口・医療",
    "title": "ヒトゲノム解読コスト推移とムーアの法則との乖離(2001–2030)",
    "subtitle": "NHGRI実測コストvsムーアの法則（仮定基準線）および超高スループット世代による2030年予測",
    "unit": "USD",
    "yAxisLabel": "ヒトゲノム1件あたりの解読コスト (USD・対数)",
    "logScale": true,
    "forecastStartYear": 2025,
    "horizonYear": 2030,
    "headlineStat": {
      "year": 2022,
      "valueText": "$525 (2001年比1/180,000)",
      "deltaText": "2008年以降のNGS革新でムーアの法則から約87倍以上下方乖離し、試薬コストは100ドル圏へ"
    },
    "tags": [
      "答え合わせあり",
      "対数スケール",
      "複数論文比較"
    ],
    "hasMultiPaperComparison": true,
    "hasUncertaintyBand": true,
    "hasRetrospective": true,
    "summary": "米国NHGRI（国立ヒトゲノム研究所）のWetterstrandによる長期追跡データでは、ヒトゲノム1件の解読コストは2001年9月の約9,526万ドルから2007年10月の約715万ドルまで半導体集積度の経験則（ムーアの法則）とほぼ同等のペースで低下していた。しかし2008年の次世代シーケンシング（NGS）本格導入を機にコストは指数関数的に急落し、2015年に約1,245ドル、2022年5月に525ドルへとムーアの法則予測値（約4.56万ドル）を大きく引き離した。Stephens et al. (2015)はこの超ムーアの法則的な価格破壊が2025年までに年間最大40エクサバイト級のデータ爆発を招くと予測し、Harlé et al. (2026)は複数プラットフォームの競合によって30×ヒトゲノムの試薬コストが100ドル未満に迫る新局面を分析している。",
    "divergenceNote": "試薬・消耗品単価のヘッドライン（NovaSeq Xの約200ドルや新興プラットフォームの約100ドル）と、臨床現場の「総所有コスト（TCO）」には依然として大きな開きがある。Schwarze et al. (2020)のマイクロコスティング研究は、検体前処理・バイオインフォマティクス解析・人件費・臨床報告までを含めた英国NHSでの完全臨床原価が1症例あたり約6,841〜7,050ポンドに達し、1,000ドル試薬水準を大きく上回ることを実証した。2030年に向けても「試薬100ドル」と「研究コア・臨床全工程コスト」の二重構造が続く。",
    "assumptions": [
      "NHGRI実測系列（2001–2022年）はWetterstrand (NHGRI GSP)が公表した各年代表月（主に9–10月、2022年は5月最終値）の生産センター実コストを使用。",
      "ムーアの法則仮定基準線はNHGRIの標準定義に従い、NGS転換直前の2007年10月実績（$7,147,571）を起点に24か月ごとにコストが半減する軌道として算出。",
      "2023–2030年予測は、Harlé et al. (2026)報告の30×ゲノム消耗品価格（$100–$200）と研究・臨床生産の全工程コスト（装置償却・前処理・解析含む）を区別して構成。"
    ],
    "caveat": "2001–2022年のNHGRI実績値は公表データ点の直接プロットである（2013–2021年の一部年次は年次代表値）。NHGRIは2022年5月（$525）をもって同系列の定期更新を終了したため、2023–2030年の軌道は近年の論文・技術報告に基づく予測および試薬価格ベンチマーク（$100–$200）に向けた滑らかな補間を含み、臨床診断の解釈・人件費を含む完全原価（Schwarze et al., 2020水準）とは定義が異なる。",
    "papers": [
      {
        "id": "p1",
        "title": "DNA Sequencing Costs: Data from the NHGRI Genome Sequencing Program (GSP)",
        "authors": "Wetterstrand, K. A.",
        "year": 2022,
        "venue": "National Human Genome Research Institute (NHGRI)",
        "peerReviewed": false,
        "doi": "",
        "url": "https://www.genome.gov/sequencingcostsdata",
        "methodTag": "長期生産コスト追跡データセット",
        "keyAssumption": "NHGRI助成の大規模シーケンスセンターにおける試薬・人件費・機器償却等を含む実生産コストをヒトゲノム換算（3,000 Mb）で集計し、ムーアの法則基準線と比較。"
      },
      {
        "id": "p2",
        "title": "Big Data: Astronomical or Genomical?",
        "authors": "Stephens, Z. D. et al.",
        "year": 2015,
        "venue": "PLOS Biology",
        "peerReviewed": true,
        "doi": "10.1371/journal.pbio.1002195",
        "url": "https://doi.org/10.1371/journal.pbio.1002195",
        "methodTag": "データスケーリング予測分析",
        "keyAssumption": "シーケンスコストがムーアの法則を上回る速度で低下し、2025年までにゲノム関連データ取得・保存需要が最大40エクサバイト規模へ到達すると予測。"
      },
      {
        "id": "p3",
        "title": "The complete costs of genome sequencing: a microcosting study in cancer and rare diseases from a single center in the United Kingdom",
        "authors": "Schwarze, K., Buchanan, J., Fermont, J. M. et al.",
        "year": 2020,
        "venue": "Genetics in Medicine",
        "peerReviewed": true,
        "doi": "10.1038/s41436-019-0618-7",
        "url": "https://doi.org/10.1038/s41436-019-0618-7",
        "methodTag": "臨床全工程マイクロコスティング",
        "keyAssumption": "試薬単価だけでなくDNA抽出・ライブラリ調製・バイオインフォマティクス解析・報告人件費まで全工程を積算し、がん£6,841・希少疾患£7,050と算出。"
      },
      {
        "id": "p4",
        "title": "The $100 genome: three platforms reshaping clinical genomics",
        "authors": "Harlé, A., Witz, A., & Merlin, J.-L.",
        "year": 2026,
        "venue": "Trends in Biotechnology",
        "peerReviewed": true,
        "doi": "10.1016/j.tibtech.2026.09.020",
        "url": "https://doi.org/10.1016/j.tibtech.2026.09.020",
        "methodTag": "次世代プラットフォーム技術・経済評価",
        "keyAssumption": "複数ベンダー間の競争により30×ヒトゲノムの消耗品コストが100ドル未満に接近する一方、総所有コスト（TCO）との乖離や小バッチ臨床応用の意義を評価。"
      }
    ],
    "series": [
      {
        "id": "s_nhgri_actual",
        "label": "NHGRI実測コスト（1ゲノムあたりUSD）",
        "paperId": "p1",
        "kind": "historical",
        "dashed": false,
        "points": [
          {
            "year": 2001,
            "value": 95263072
          },
          {
            "year": 2002,
            "value": 61448422
          },
          {
            "year": 2003,
            "value": 40157554
          },
          {
            "year": 2004,
            "value": 18519312
          },
          {
            "year": 2005,
            "value": 13801124
          },
          {
            "year": 2006,
            "value": 10474556
          },
          {
            "year": 2007,
            "value": 7147571
          },
          {
            "year": 2008,
            "value": 342502
          },
          {
            "year": 2009,
            "value": 70333
          },
          {
            "year": 2010,
            "value": 29092
          },
          {
            "year": 2011,
            "value": 7743
          },
          {
            "year": 2012,
            "value": 6618
          },
          {
            "year": 2013,
            "value": 5096
          },
          {
            "year": 2014,
            "value": 4008
          },
          {
            "year": 2015,
            "value": 1245
          },
          {
            "year": 2016,
            "value": 1176
          },
          {
            "year": 2017,
            "value": 1015
          },
          {
            "year": 2018,
            "value": 1232
          },
          {
            "year": 2019,
            "value": 993
          },
          {
            "year": 2020,
            "value": 645
          },
          {
            "year": 2021,
            "value": 552
          },
          {
            "year": 2022,
            "value": 525
          }
        ]
      },
      {
        "id": "s_moores_law",
        "label": "ムーアの法則（2007年基準・2年ごと半減の仮定線）",
        "paperId": "p1",
        "kind": "alternative_paper",
        "dashed": true,
        "points": [
          {
            "year": 2007,
            "value": 7147571
          },
          {
            "year": 2009,
            "value": 3573786
          },
          {
            "year": 2011,
            "value": 1786893
          },
          {
            "year": 2013,
            "value": 893446
          },
          {
            "year": 2015,
            "value": 446723
          },
          {
            "year": 2017,
            "value": 223362
          },
          {
            "year": 2019,
            "value": 111681
          },
          {
            "year": 2021,
            "value": 55840
          },
          {
            "year": 2022,
            "value": 45600
          },
          {
            "year": 2025,
            "value": 13960
          },
          {
            "year": 2030,
            "value": 2468
          }
        ]
      },
      {
        "id": "s_production_forecast",
        "label": "生産・解析統合コスト予測（ラボ全原価ベース）",
        "paperId": "p3",
        "kind": "baseline",
        "dashed": true,
        "points": [
          {
            "year": 2022,
            "value": 525
          },
          {
            "year": 2024,
            "value": 350,
            "low": 220,
            "high": 500
          },
          {
            "year": 2026,
            "value": 250,
            "low": 150,
            "high": 400
          },
          {
            "year": 2028,
            "value": 180,
            "low": 110,
            "high": 300
          },
          {
            "year": 2030,
            "value": 150,
            "low": 90,
            "high": 250
          }
        ]
      },
      {
        "id": "s_reagent_100_forecast",
        "label": "消耗品・試薬単価ベース（100ドルゲノム軌道）",
        "paperId": "p4",
        "kind": "optimistic",
        "dashed": true,
        "points": [
          {
            "year": 2022,
            "value": 525
          },
          {
            "year": 2023,
            "value": 200
          },
          {
            "year": 2025,
            "value": 120,
            "low": 100,
            "high": 200
          },
          {
            "year": 2027,
            "value": 100,
            "low": 75,
            "high": 150
          },
          {
            "year": 2030,
            "value": 80,
            "low": 50,
            "high": 120
          }
        ]
      }
    ]
  },
  {
    "id": "global-temperature-2100",
    "category": "climate",
    "categoryLabel": "気候・環境",
    "title": "世界平均気温の上昇予測(1980–2100・産業革命前比)",
    "subtitle": "IPCC AR6（SSP1-1.9 / SSP2-4.5 / SSP5-8.5）とパリ協定誓約達成時の経路比較",
    "unit": "°C",
    "yAxisLabel": "産業革命前（1850–1900年）比の気温上昇 (°C)",
    "logScale": false,
    "forecastStartYear": 2021,
    "horizonYear": 2100,
    "headlineStat": {
      "year": 2100,
      "valueText": "+1.4°C 〜 +4.4°C",
      "deltaText": "SSP1-1.9は1.4°C（1.0–1.8°C）、現行中間経路SSP2-4.5は2.7°C（2.1–3.5°C）"
    },
    "tags": [
      "シナリオ比較",
      "信頼区間あり",
      "複数論文比較"
    ],
    "hasMultiPaperComparison": true,
    "hasUncertaintyBand": true,
    "hasRetrospective": false,
    "summary": "IPCC第6次評価報告書（AR6 WG1）およびCMIP6（ScenarioMIP）の統合予測では、2081–2100年の世界平均気温上昇（1850–1900年比）は排出経路により大きく分岐する。超低排出のSSP1-1.9では今世紀末に+1.4°C（非常に可能性が高い範囲: 1.0–1.8°C）へ収束する一方、中間経路SSP2-4.5では+2.7°C（2.1–3.5°C）、高排出SSP5-8.5では+4.4°C（3.3–5.7°C）に達する。またMeinshausenら（2022）は、COP26までのパリ協定NDCおよび長期ネットゼロ誓約をすべて期限通りに完全履行できれば、ピーク気温上昇を1.9–2.0°C（5–95%範囲: 1.4–2.8°C）と2°C未満に抑えうることを示した。",
    "divergenceNote": "2040年頃までは過去の累積排出と気候慣性により全シナリオが+1.5°C前後で重なるが、今世紀後半の脱炭素速度（ネガティブエミッション導入や化石燃料依存度）によって2100年に向けて最大3°C以上の差が開く。またMeinshausenら（2022）が示す「誓約ベースの約1.9°C」と、実行ギャップを含む現行政策ベース（約2.7°C近傍）との間には依然として大きな乖離が存在する。",
    "assumptions": [
      "基準期間は産業革命前（1850–1900年平均）とし、2011–2020年の観測平均温暖化は+1.09°C（0.95–1.20°C）。",
      "IPCC AR6 Table SPM.1の評価値（CMIP6モデル群と観測的制約・平衡気候感度評価の統合）を主要アンカーとして使用。",
      "Meinshausen et al. (2022)はCOP26時点で提出された条件付き・無条件NDCと長期ネットゼロ目標の完全・適時履行を前提とする。"
    ],
    "caveat": "IPCC AR6 Table SPM.1は単年値ではなく20年移動平均（2021–2040年、2041–2060年、2081–2100年）を報告しているため、グラフ上の各期間中央年（2030年、2050年、2090年）に評価値を配置し、2020年・2040年・2060–2080年・2100年の各点は公表曲線に沿って滑らかに補間している。また1980–2010年の観測値はAR6第2章の10年平均（HadCRUT5等）に基づく。",
    "papers": [
      {
        "id": "p1",
        "title": "Climate Change 2021: The Physical Science Basis. Contribution of Working Group I to the Sixth Assessment Report of the Intergovernmental Panel on Climate Change",
        "authors": "IPCC (Masson-Delmotte, V. et al., eds.)",
        "year": 2021,
        "venue": "Cambridge University Press / IPCC",
        "peerReviewed": true,
        "doi": "10.1017/9781009157896",
        "url": "https://doi.org/10.1017/9781009157896",
        "methodTag": "マルチモデル統合・観測制約評価",
        "keyAssumption": "5つの主要SSPシナリオに基づく温室効果ガス・エアロゾル排出経路と観測に基づく気候感度評価の統合。"
      },
      {
        "id": "p2",
        "title": "Realization of Paris Agreement pledges may limit warming just below 2 °C",
        "authors": "Meinshausen, M. et al.",
        "year": 2022,
        "venue": "Nature",
        "peerReviewed": true,
        "doi": "10.1038/s41586-022-04553-z",
        "url": "https://doi.org/10.1038/s41586-022-04553-z",
        "methodTag": "確率的気候モデル (MAGICC)",
        "keyAssumption": "COP26までに提出された全ての条件付き・無条件NDCおよび長期ネットゼロ誓約が期限通りに完全実行されると仮定。"
      },
      {
        "id": "p3",
        "title": "Climate model projections from the Scenario Model Intercomparison Project (ScenarioMIP) of CMIP6",
        "authors": "Tebaldi, C. et al.",
        "year": 2021,
        "venue": "Earth System Dynamics",
        "peerReviewed": true,
        "doi": "10.5194/esd-12-253-2021",
        "url": "https://doi.org/10.5194/esd-12-253-2021",
        "methodTag": "CMIP6マルチモデルアンサンブル",
        "keyAssumption": "CMIP6に参加する全球気候モデル群によるScenarioMIP統一実験プロトコルに基づく将来気温応答。"
      }
    ],
    "series": [
      {
        "id": "s_hist",
        "label": "観測値（1850–1900年比）",
        "paperId": "p1",
        "kind": "historical",
        "dashed": false,
        "points": [
          {
            "year": 1985,
            "value": 0.46
          },
          {
            "year": 1995,
            "value": 0.58
          },
          {
            "year": 2005,
            "value": 0.71
          },
          {
            "year": 2015,
            "value": 1.09,
            "low": 0.95,
            "high": 1.2
          },
          {
            "year": 2020,
            "value": 1.15,
            "low": 1.0,
            "high": 1.28
          }
        ]
      },
      {
        "id": "s_ssp119",
        "label": "SSP1-1.9（1.5°C目標・超低排出）",
        "paperId": "p1",
        "kind": "optimistic",
        "dashed": false,
        "points": [
          {
            "year": 2020,
            "value": 1.15,
            "low": 1.0,
            "high": 1.28
          },
          {
            "year": 2030,
            "value": 1.5,
            "low": 1.2,
            "high": 1.7
          },
          {
            "year": 2040,
            "value": 1.58,
            "low": 1.2,
            "high": 1.9
          },
          {
            "year": 2050,
            "value": 1.6,
            "low": 1.2,
            "high": 2.0
          },
          {
            "year": 2060,
            "value": 1.55,
            "low": 1.15,
            "high": 1.95
          },
          {
            "year": 2070,
            "value": 1.5,
            "low": 1.1,
            "high": 1.9
          },
          {
            "year": 2080,
            "value": 1.45,
            "low": 1.05,
            "high": 1.85
          },
          {
            "year": 2090,
            "value": 1.4,
            "low": 1.0,
            "high": 1.8
          },
          {
            "year": 2100,
            "value": 1.4,
            "low": 1.0,
            "high": 1.8
          }
        ]
      },
      {
        "id": "s_ssp245",
        "label": "SSP2-4.5（中間・現行政策近傍）",
        "paperId": "p1",
        "kind": "baseline",
        "dashed": false,
        "points": [
          {
            "year": 2020,
            "value": 1.15,
            "low": 1.0,
            "high": 1.28
          },
          {
            "year": 2030,
            "value": 1.5,
            "low": 1.2,
            "high": 1.8
          },
          {
            "year": 2040,
            "value": 1.75,
            "low": 1.4,
            "high": 2.15
          },
          {
            "year": 2050,
            "value": 2.0,
            "low": 1.6,
            "high": 2.5
          },
          {
            "year": 2060,
            "value": 2.2,
            "low": 1.75,
            "high": 2.75
          },
          {
            "year": 2070,
            "value": 2.4,
            "low": 1.9,
            "high": 3.0
          },
          {
            "year": 2080,
            "value": 2.55,
            "low": 2.0,
            "high": 3.25
          },
          {
            "year": 2090,
            "value": 2.7,
            "low": 2.1,
            "high": 3.5
          },
          {
            "year": 2100,
            "value": 2.75,
            "low": 2.15,
            "high": 3.6
          }
        ]
      },
      {
        "id": "s_ssp585",
        "label": "SSP5-8.5（化石燃料依存・高排出）",
        "paperId": "p1",
        "kind": "pessimistic",
        "dashed": false,
        "points": [
          {
            "year": 2020,
            "value": 1.15,
            "low": 1.0,
            "high": 1.28
          },
          {
            "year": 2030,
            "value": 1.6,
            "low": 1.3,
            "high": 1.9
          },
          {
            "year": 2040,
            "value": 2.0,
            "low": 1.6,
            "high": 2.45
          },
          {
            "year": 2050,
            "value": 2.4,
            "low": 1.9,
            "high": 3.0
          },
          {
            "year": 2060,
            "value": 2.9,
            "low": 2.25,
            "high": 3.65
          },
          {
            "year": 2070,
            "value": 3.4,
            "low": 2.6,
            "high": 4.35
          },
          {
            "year": 2080,
            "value": 3.9,
            "low": 2.95,
            "high": 5.05
          },
          {
            "year": 2090,
            "value": 4.4,
            "low": 3.3,
            "high": 5.7
          },
          {
            "year": 2100,
            "value": 4.65,
            "low": 3.5,
            "high": 6.0
          }
        ]
      },
      {
        "id": "s_meinshausen_pledges",
        "label": "パリ協定NDC＋ネットゼロ完全履行（Meinshausen 2022）",
        "paperId": "p2",
        "kind": "alternative_paper",
        "dashed": true,
        "points": [
          {
            "year": 2020,
            "value": 1.15,
            "low": 1.0,
            "high": 1.28
          },
          {
            "year": 2030,
            "value": 1.5,
            "low": 1.2,
            "high": 1.8
          },
          {
            "year": 2040,
            "value": 1.7,
            "low": 1.3,
            "high": 2.2
          },
          {
            "year": 2050,
            "value": 1.85,
            "low": 1.35,
            "high": 2.5
          },
          {
            "year": 2060,
            "value": 1.95,
            "low": 1.4,
            "high": 2.7
          },
          {
            "year": 2070,
            "value": 1.95,
            "low": 1.4,
            "high": 2.8
          },
          {
            "year": 2080,
            "value": 1.95,
            "low": 1.4,
            "high": 2.8
          },
          {
            "year": 2090,
            "value": 1.9,
            "low": 1.4,
            "high": 2.8
          },
          {
            "year": 2100,
            "value": 1.9,
            "low": 1.4,
            "high": 2.8
          }
        ]
      }
    ]
  },
  {
    "id": "ai-public-text-data-stock-2032",
    "category": "ai_economy",
    "categoryLabel": "AI・経済",
    "title": "AI学習用公開テキストデータ在庫と消費量の交差時期予測(2020–2032)",
    "subtitle": "人間由来の高品質公開テキスト在庫（中央値300兆トークン）は2026〜2032年に消費量と交差",
    "unit": "log10(トークン)",
    "yAxisLabel": "トークン数 (log10 トークン)",
    "logScale": false,
    "forecastStartYear": 2025,
    "horizonYear": 2032,
    "headlineStat": {
      "year": 2028,
      "valueText": "2028年(14.48 = 300兆トークン)",
      "deltaText": "90%信頼区間: 2026〜2032年"
    },
    "tags": [
      "信頼区間あり",
      "データ枯渇点",
      "スケーリング則"
    ],
    "hasMultiPaperComparison": false,
    "hasUncertaintyBand": true,
    "hasRetrospective": false,
    "summary": "Villalobos et al. (2024, ICML)はインターネット上の公開テキスト在庫とLLM学習データセットの拡大速度（年約2.4倍 / +0.38桁/年）を比較した。品質フィルタリングとマルチエポック反復学習を考慮した有効人間テキスト在庫の中央値は約300兆トークン（90%信頼区間: 100兆〜1,000兆トークン）と推計され、計算最適スケーリングの下で2026〜2032年（中央値2028年）に消費量が在庫へ到達すると予測している。",
    "divergenceNote": "2022年プレプリント初版では2026年以前の枯渇が見込まれていたが、2024年ICML改訂版ではマルチエポック学習への耐性やWebフィルタリング改善を織り込み、中央値を2028年へ後倒しした。ただし推論コスト削減のため小規模モデルを大量トークンで過学習（オーバートレーニング）させる開発競争が続けば、2026年前後に早期到達するリスクがある。",
    "assumptions": [
      "有効公開テキスト在庫は品質選別と反復学習（最大数エポック）の実効倍率を含み中央値約300兆トークン（10¹⁴〜10¹⁵の範囲）と推計",
      "標準需要予測は2010〜2024年のLLMデータセット拡大トレンド（年約2.4倍）および計算最適スケーリング則に基づく",
      "データ到達後は合成データ生成・マルチモーダル学習・データ効率改善への移行が進むと論文内で議論されている"
    ],
    "caveat": "値は10を底とする対数トークン数（11.48 = 3,000億、13.18 = 15兆、14.00 = 100兆、14.48 = 300兆、15.00 = 1,000兆）。2020〜2024年の消費実績は代表モデル（GPT-3、Chinchilla、Llama 3等）の公表値に基づき、2025年以降は論文の年約2.4倍拡大率と枯渇到達ウィンドウ（2026〜2032年、中央値2028年）に整合するよう補間している。",
    "papers": [
      {
        "id": "p1",
        "title": "Position: Will we run out of data? Limits of LLM scaling based on human-generated data",
        "authors": "Pablo Villalobos, Anson Ho, Jaime Sevilla, Tamay Besiroglu, Lennart Heim, Marius Hobbhahn",
        "year": 2024,
        "venue": "Proceedings of the 41st International Conference on Machine Learning (ICML 2024, PMLR 235)",
        "peerReviewed": true,
        "doi": "10.48550/arXiv.2211.04325",
        "url": "https://proceedings.mlr.press/v235/villalobos24a.html",
        "methodTag": "データ在庫推計・需要外挿",
        "keyAssumption": "公開Web・書籍・論文等の人間由来テキストに品質フィルタと複数エポック学習効率を適用し、年+0.38桁（約2.4倍）で増大する学習データ需要との交差時期を確率分布で推計。"
      }
    ],
    "series": [
      {
        "id": "s1",
        "label": "人間由来の有効公開テキスト在庫（中央値・90%信頼区間）",
        "paperId": "p1",
        "kind": "baseline",
        "dashed": false,
        "points": [
          {
            "year": 2020,
            "value": 14.4,
            "low": 13.92,
            "high": 14.92
          },
          {
            "year": 2022,
            "value": 14.44,
            "low": 13.96,
            "high": 14.96
          },
          {
            "year": 2024,
            "value": 14.48,
            "low": 14.0,
            "high": 15.0
          },
          {
            "year": 2026,
            "value": 14.5,
            "low": 14.02,
            "high": 15.02
          },
          {
            "year": 2028,
            "value": 14.52,
            "low": 14.04,
            "high": 15.04
          },
          {
            "year": 2030,
            "value": 14.54,
            "low": 14.06,
            "high": 15.06
          },
          {
            "year": 2032,
            "value": 14.56,
            "low": 14.08,
            "high": 15.08
          }
        ]
      },
      {
        "id": "s2",
        "label": "フロンティアLLM学習データ量（実績: GPT-3〜Llama 3）",
        "paperId": "p1",
        "kind": "historical",
        "dashed": false,
        "points": [
          {
            "year": 2020,
            "value": 11.48
          },
          {
            "year": 2022,
            "value": 12.15
          },
          {
            "year": 2024,
            "value": 13.18
          }
        ]
      },
      {
        "id": "s3",
        "label": "計算最適スケーリング時データ需要予測（中央値2028年交差）",
        "paperId": "p1",
        "kind": "optimistic",
        "dashed": true,
        "points": [
          {
            "year": 2024,
            "value": 13.18,
            "low": 13.18,
            "high": 13.18
          },
          {
            "year": 2026,
            "value": 13.94,
            "low": 13.65,
            "high": 14.25
          },
          {
            "year": 2028,
            "value": 14.52,
            "low": 14.05,
            "high": 14.95
          },
          {
            "year": 2030,
            "value": 15.1,
            "low": 14.55,
            "high": 15.6
          },
          {
            "year": 2032,
            "value": 15.68,
            "low": 15.02,
            "high": 16.2
          }
        ]
      },
      {
        "id": "s4",
        "label": "過学習（オーバートレーニング）継続シナリオ",
        "paperId": "p1",
        "kind": "pessimistic",
        "dashed": true,
        "points": [
          {
            "year": 2024,
            "value": 13.18
          },
          {
            "year": 2026,
            "value": 14.42
          },
          {
            "year": 2028,
            "value": 15.1
          },
          {
            "year": 2030,
            "value": 15.65
          },
          {
            "year": 2032,
            "value": 16.15
          }
        ]
      }
    ]
  },
  {
    "id": "ai-training-compute-2030",
    "category": "ai_economy",
    "categoryLabel": "AI・経済",
    "title": "フロンティアAIモデルの学習計算量推移と2030年予測(2018–2030)",
    "subtitle": "年約4倍（+0.6桁/年）の歴史的スケーリングは2030年の電力・半導体制約下でも持続するか",
    "unit": "log10(FLOP)",
    "yAxisLabel": "学習計算量 (log10 FLOP)",
    "logScale": false,
    "forecastStartYear": 2025,
    "horizonYear": 2030,
    "headlineStat": {
      "year": 2030,
      "valueText": "29.3 (2×10²⁹ FLOP)",
      "deltaText": "GPT-4比 約10,000倍"
    },
    "tags": [
      "複数論文比較",
      "信頼区間あり",
      "計算スケーリング"
    ],
    "hasMultiPaperComparison": true,
    "hasUncertaintyBand": true,
    "hasRetrospective": false,
    "summary": "Sevilla et al. (2022)は機械学習の歴史を3時代に分類し、2015年末以降の「大規模時代」で学習計算量が約6か月ごとに倍増（年約4倍）してきたことを示した。続くEpoch AIの2024年研究では、電力供給・半導体製造能力・データ在庫・通信遅延の4大ボトルネックを定量評価し、2030年までに単一学習ランで2×10²⁹ FLOP（log10で29.3）の実行が技術的・経済的に実現可能と結論付けている。",
    "divergenceNote": "Sevilla et al. (2022)の歴史トレンド単純外挿では2030年に約10²⁹·⁵ FLOPに達する一方、Sevilla et al. (2024)はギガワット級データセンターの電力確保が最初の実質的制約になると指摘。単一拠点の電力上限（1〜5GW）で頭打ちになる慎重シナリオ（~10²⁸·⁷ FLOP）と、地理的分散学習や大規模投資が続く上限シナリオ（~10³⁰ FLOP）で1桁以上の幅が生じる。",
    "assumptions": [
      "歴史的トレンド（Sevilla et al., 2022）は2016〜2024年の大規模フロンティアモデル実績に基づく対数線形外挿",
      "Epoch AI (2024)ベースラインは2030年時点の複数GW級電力網・先端半導体パッケージング供給能力・数千億ドル規模の資本投資を前提",
      "電力・供給網制約シナリオは単一サイト電力上限やサプライチェーン遅延により年率成長が鈍化するケースを想定"
    ],
    "caveat": "値は10を底とする対数（23.5 = 3.14×10²³ FLOP、25.32 = 2.1×10²⁵ FLOP、29.3 = 2×10²⁹ FLOP）。2018〜2024年の実績点はEpoch AI公開データセットの代表モデル（GPT-3、PaLM、GPT-4等）を基準とし、2025〜2029年の中間年は論文報告の2030年到達水準（2×10²⁹ FLOP、不確実性レンジ10²⁹〜10³⁰ FLOP）へ向けて滑らかに補間している。",
    "papers": [
      {
        "id": "p1",
        "title": "Compute Trends Across Three Eras of Machine Learning",
        "authors": "Jaime Sevilla, Lennart Heim, Anson Ho, Tamay Besiroglu, Marius Hobbhahn, Pablo Villalobos",
        "year": 2022,
        "venue": "2022 International Joint Conference on Neural Networks (IJCNN)",
        "peerReviewed": true,
        "doi": "10.1109/IJCNN55064.2022.9891914",
        "url": "https://arxiv.org/abs/2202.05924",
        "methodTag": "歴史的計量分析（123モデル）",
        "keyAssumption": "Pre-DL（倍増20か月）、DL時代（倍増6か月）、大規模時代（2015年末以降に10〜100倍ジャンプし約6か月倍増を継続）の3時代区分でトレンドを抽出。"
      },
      {
        "id": "p2",
        "title": "Can AI Scaling Continue Through 2030?",
        "authors": "Jaime Sevilla, Tamay Besiroglu, Ben Cottier, Jiahai You, Edu Roldán, Pablo Villalobos, Ege Erdil",
        "year": 2024,
        "venue": "Epoch AI Research Report",
        "peerReviewed": false,
        "doi": "",
        "url": "https://epoch.ai/blog/can-ai-scaling-continue-through-2030",
        "methodTag": "物理・経済ボトルネック分析",
        "keyAssumption": "電力（1〜5GW単一拠点〜45GW分散）、先端半導体製造・HBM供給、データ制約、通信遅延の4制約を個別に定量評価し、2030年の2×10²⁹ FLOP到達可否を検証。"
      }
    ],
    "series": [
      {
        "id": "s1",
        "label": "歴史実績（Epoch AIフロンティアモデル）",
        "paperId": "p1",
        "kind": "historical",
        "dashed": false,
        "points": [
          {
            "year": 2018,
            "value": 21.2
          },
          {
            "year": 2019,
            "value": 22.2
          },
          {
            "year": 2020,
            "value": 23.5
          },
          {
            "year": 2021,
            "value": 24.1
          },
          {
            "year": 2022,
            "value": 24.5
          },
          {
            "year": 2023,
            "value": 25.32
          },
          {
            "year": 2024,
            "value": 25.9
          }
        ]
      },
      {
        "id": "s2",
        "label": "Epoch AI (2024)実現可能ベースライン（4制約考慮）",
        "paperId": "p2",
        "kind": "baseline",
        "dashed": true,
        "points": [
          {
            "year": 2024,
            "value": 25.9,
            "low": 25.9,
            "high": 25.9
          },
          {
            "year": 2025,
            "value": 26.5,
            "low": 26.35,
            "high": 26.65
          },
          {
            "year": 2026,
            "value": 27.1,
            "low": 26.85,
            "high": 27.35
          },
          {
            "year": 2027,
            "value": 27.7,
            "low": 27.35,
            "high": 28.05
          },
          {
            "year": 2028,
            "value": 28.25,
            "low": 27.85,
            "high": 28.7
          },
          {
            "year": 2029,
            "value": 28.8,
            "low": 28.35,
            "high": 29.35
          },
          {
            "year": 2030,
            "value": 29.3,
            "low": 28.8,
            "high": 30.0
          }
        ]
      },
      {
        "id": "s3",
        "label": "制約なし外挿トレンド（Sevilla et al., 2022年4倍継続）",
        "paperId": "p1",
        "kind": "alternative_paper",
        "dashed": true,
        "points": [
          {
            "year": 2024,
            "value": 25.9
          },
          {
            "year": 2025,
            "value": 26.5
          },
          {
            "year": 2026,
            "value": 27.1
          },
          {
            "year": 2027,
            "value": 27.7
          },
          {
            "year": 2028,
            "value": 28.3
          },
          {
            "year": 2029,
            "value": 28.9
          },
          {
            "year": 2030,
            "value": 29.5
          }
        ]
      },
      {
        "id": "s4",
        "label": "電力・供給網厳格制約シナリオ",
        "paperId": "p2",
        "kind": "pessimistic",
        "dashed": true,
        "points": [
          {
            "year": 2024,
            "value": 25.9
          },
          {
            "year": 2025,
            "value": 26.4
          },
          {
            "year": 2026,
            "value": 26.9
          },
          {
            "year": 2027,
            "value": 27.4
          },
          {
            "year": 2028,
            "value": 27.85
          },
          {
            "year": 2029,
            "value": 28.3
          },
          {
            "year": 2030,
            "value": 28.7
          }
        ]
      }
    ]
  },
  {
    "id": "ev-battery-pack-cost-2050",
    "category": "energy",
    "categoryLabel": "エネルギー・資源",
    "title": "リチウムイオン電池パック価格の長期推移予測(2010–2050)",
    "subtitle": "学習曲線アプローチとボトムアップ工学的原価積算モデルによる2050年価格見通し（2010–2050）",
    "unit": "USD/kWh",
    "yAxisLabel": "電池パック価格 (USD/kWh)",
    "logScale": false,
    "forecastStartYear": 2024,
    "horizonYear": 2050,
    "headlineStat": {
      "year": 2050,
      "valueText": "$71 /kWh (次世代系 <$70)",
      "deltaText": "2010年比で約94%低下（学習曲線予測ではさらに下振れ）"
    },
    "tags": [
      "複数論文比較",
      "信頼区間あり"
    ],
    "hasMultiPaperComparison": true,
    "hasUncertaintyBand": true,
    "hasRetrospective": false,
    "summary": "リチウムイオン電池パックの体積加重平均価格は、2010年の約$1,150/kWhから2020年に$137/kWhへと急落し、2022年の原材料高騰による一時的反発（$151/kWh）を経て2023年には$139/kWhへ再び低下した。Maulerら（2021）は53本の予測論文（360データ点）を統合し、全手法の集約トレンドとして2030年に約$132/kWh、2040年に約$92/kWh、2050年に約$71/kWh（次世代リチウム金属系は$70/kWh未満）と整理している。一方、Ziegler & Trancik（2021）やWayら（2022）が示した20–28%の急峻な学習率を急速電動化に外挿すると、2030年代以降さらに低い水準へ到達する可能性が示される。",
    "divergenceNote": "学習曲線（トップダウン）型モデルは累積生産量の倍増ごとに20–28%のコスト低下が継続するとみるため楽観的な低価格（2050年に$30–$50/kWh台）になりやすいのに対し、ボトムアップ工学的積算モデルや専門家聴取を含むMaulerら（2021）のメタ分析は原材料コスト下限や工場規模制約を織り込むため2050年で約$70/kWh前後に収斂する。",
    "assumptions": [
      "実績値はBloombergNEF（BNEF）の年次調査による実質ベースの世界平均電池パック価格（2010年$1,100–$1,220、2012年$726、2014年$592、2016年$295、2018年$181、2020年$137、2021年$132、2022年$151、2023年$139/kWh）に基づく。",
      "Ziegler & Trancik（2021）は容量単価ベースで年率13%・学習率20%（エネルギー密度改善を含めたサービス単位では年率17%・学習率27%）、Wayら（2022）は電池学習率約28%を実証値として報告している。",
      "Maulerら（2021）は既存リチウムイオン改良系で$90/kWh未満、リチウム金属・全固体・Li-S系等で$70/kWh未満のコストポテンシャルを想定している。"
    ],
    "caveat": "BNEF実績値およびMaulerら（2021）の集約マイルストーン（2030年$132、2040年$92、2050年$71/kWh、先端系<$90〜<$70/kWh）は公表報告値だが、Ziegler & Trancik（2021）とWayら（2022）は主に歴史的学習率を提示しているため、学習曲線外挿系列は2023年実績$139/kWhを起点とした代表的シナリオ補間値として表示している。",
    "papers": [
      {
        "id": "p1",
        "title": "Battery cost forecasting: a review of methods and results with an outlook to 2050",
        "authors": "Mauler, L., Duffner, F., Zeier, W. G., & Leker, J.",
        "year": 2021,
        "venue": "Energy & Environmental Science",
        "peerReviewed": true,
        "doi": "10.1039/D1EE01530C",
        "url": "https://doi.org/10.1039/D1EE01530C",
        "methodTag": "53論文メタ分析",
        "keyAssumption": "技術学習・ボトムアップ・専門家聴取・文献調査の4手法を網羅し、2050年までのパック価格統合軌道（約$70–$71/kWh）を算出。"
      },
      {
        "id": "p2",
        "title": "Re-examining rates of lithium-ion battery technology improvement and cost decline",
        "authors": "Ziegler, M. S., & Trancik, J. E.",
        "year": 2021,
        "venue": "Energy & Environmental Science",
        "peerReviewed": true,
        "doi": "10.1039/D0EE02681F",
        "url": "https://doi.org/10.1039/D0EE02681F",
        "methodTag": "経験曲線・性能補正",
        "keyAssumption": "1991–2016年のデータ統合により容量単価学習率20%、エネルギー密度向上を加味したサービス単位学習率27%を実証。"
      },
      {
        "id": "p3",
        "title": "Empirically grounded technology forecasts and the energy transition",
        "authors": "Way, R., Ives, M. C., Mealy, P., & Farmer, J. D.",
        "year": 2022,
        "venue": "Joule",
        "peerReviewed": true,
        "doi": "10.1016/j.joule.2022.08.009",
        "url": "https://doi.org/10.1016/j.joule.2022.08.009",
        "methodTag": "確率的学習曲線",
        "keyAssumption": "過去の電池学習率（約28%）と急速なEV・系統用蓄電池の導入拡大に基づき、伝統的IAMより急速なコスト低下を予測。"
      }
    ],
    "series": [
      {
        "id": "s1",
        "label": "実績値（BNEFリチウムイオン電池パック平均価格）",
        "paperId": "p1",
        "kind": "historical",
        "dashed": false,
        "points": [
          {
            "year": 2010,
            "value": 1150
          },
          {
            "year": 2012,
            "value": 726
          },
          {
            "year": 2014,
            "value": 592
          },
          {
            "year": 2016,
            "value": 295
          },
          {
            "year": 2018,
            "value": 181
          },
          {
            "year": 2020,
            "value": 137
          },
          {
            "year": 2021,
            "value": 132
          },
          {
            "year": 2022,
            "value": 151
          },
          {
            "year": 2023,
            "value": 139
          }
        ]
      },
      {
        "id": "s2",
        "label": "Maulerら(2021)全手法集約トレンド（中央値・論文幅）",
        "paperId": "p1",
        "kind": "baseline",
        "dashed": false,
        "points": [
          {
            "year": 2023,
            "value": 139,
            "low": 125,
            "high": 155
          },
          {
            "year": 2025,
            "value": 135,
            "low": 100,
            "high": 150
          },
          {
            "year": 2030,
            "value": 132,
            "low": 70,
            "high": 145
          },
          {
            "year": 2040,
            "value": 92,
            "low": 60,
            "high": 115
          },
          {
            "year": 2050,
            "value": 71,
            "low": 50,
            "high": 90
          }
        ]
      },
      {
        "id": "s3",
        "label": "Wayら(2022) / Ziegler & Trancik (2021)学習曲線外挿",
        "paperId": "p3",
        "kind": "optimistic",
        "dashed": true,
        "points": [
          {
            "year": 2023,
            "value": 139,
            "low": 120,
            "high": 155
          },
          {
            "year": 2025,
            "value": 108,
            "low": 88,
            "high": 132
          },
          {
            "year": 2030,
            "value": 72,
            "low": 52,
            "high": 98
          },
          {
            "year": 2040,
            "value": 44,
            "low": 28,
            "high": 70
          },
          {
            "year": 2050,
            "value": 32,
            "low": 18,
            "high": 58
          }
        ]
      },
      {
        "id": "s4",
        "label": "Maulerら(2021)次世代系（リチウム金属・全固体ポテンシャル）",
        "paperId": "p1",
        "kind": "alternative_paper",
        "dashed": true,
        "points": [
          {
            "year": 2030,
            "value": 90,
            "low": 70,
            "high": 110
          },
          {
            "year": 2040,
            "value": 75,
            "low": 58,
            "high": 95
          },
          {
            "year": 2050,
            "value": 65,
            "low": 48,
            "high": 70
          }
        ]
      }
    ]
  },
  {
    "id": "global-dementia-2050",
    "category": "demographics",
    "categoryLabel": "人口・医療",
    "title": "世界の認知症患者数予測(2019–2050)",
    "subtitle": "GBD 2019予測とWHO推計、修正可能リスク要因の相殺効果",
    "unit": "百万人",
    "yAxisLabel": "認知症患者数（百万人）",
    "logScale": false,
    "forecastStartYear": 2019,
    "horizonYear": 2050,
    "headlineStat": {
      "year": 2050,
      "valueText": "1億5,280万人（152.8百万人）",
      "deltaText": "2019年比+166%（約2.7倍）"
    },
    "tags": [
      "複数論文比較",
      "信頼区間あり"
    ],
    "hasMultiPaperComparison": true,
    "hasUncertaintyBand": true,
    "hasRetrospective": false,
    "summary": "GBD 2019認知症予測共同研究（The Lancet Public Health, 2022）は、世界の認知症患者数が2019年の5,740万人（95%UI: 5,040万–6,510万人）から2050年には1億5,280万人（95%UI: 1億3,080万–1億7,590万人）へと約2.7倍に急増すると予測している。年齢標準化有病率自体はほぼ横ばい（+0.1%）であるにもかかわらず、世界的な人口増加と高齢化が患者数激増の主因となる。",
    "divergenceNote": "GBD 2019予測（2050年152.8百万人）とWHO報告書（2050年139.0百万人）は約1,380万人の差がある。GBD 2019は最新の国別疫学データに加え、教育年数上昇による減少効果（-620万人）と高BMI・高空腹時血糖・喫煙による増加効果（+680万人）の相殺を明示的に回帰モデルへ組み込んでいる点に特徴がある。",
    "assumptions": [
      "人口増加と高齢化が認知症患者数増加の最大ドライバーであり、特にサハラ以南アフリカや北アフリカ・中東で急増する。",
      "教育水準の改善は2050年までに世界全体で約620万人の認知症患者を減少させる保護要因として働く。",
      "高BMI・高血糖・喫煙の悪化傾向は2050年までに約680万人の追加患者を生み、教育改善の効果をほぼ相殺する。"
    ],
    "caveat": "GBD 2019公表値（2019年: 57.4百万人 [50.4–65.1]、2050年: 152.8百万人 [130.8–175.9]、代謝・喫煙リスク要因寄与+6.8百万人）およびWHO公表値（2019–2021年基準 約55.2百万人、2030年78.0百万人、2050年139.0百万人）は原典に基づき、2030年・2040年の中間点および不確実性区間は人口高齢化曲線に沿って補間している。また「代謝・喫煙リスク増加抑制シナリオ（2050年146.0百万人）」は原論文の要因分解値（+6.8百万人）を差し引いた仮想比較線である。",
    "papers": [
      {
        "id": "p1",
        "title": "Estimation of the global prevalence of dementia in 2019 and forecasted prevalence in 2050: an analysis for the Global Burden of Disease Study 2019",
        "authors": "GBD 2019 Dementia Forecasting Collaborators",
        "year": 2022,
        "venue": "The Lancet Public Health",
        "peerReviewed": true,
        "doi": "10.1016/S2468-2667(21)00249-8",
        "url": "https://doi.org/10.1016/S2468-2667(21)00249-8",
        "methodTag": "修正可能リスク・人口動態回帰",
        "keyAssumption": "教育・高BMI・高空腹時血糖・喫煙の4要因の将来トレンドと国連人口推計を組み合わせ、204か国・地域の有病数を予測。"
      },
      {
        "id": "p2",
        "title": "Global status report on the public health response to dementia",
        "authors": "World Health Organization (WHO)",
        "year": 2021,
        "venue": "World Health Organization",
        "peerReviewed": false,
        "doi": "ISBN 978-92-4-003324-5",
        "url": "https://www.who.int/publications/i/item/9789240033245",
        "methodTag": "WHO国際疫学統合推計",
        "keyAssumption": "Global Health Estimates 2019および地域別有病率データに国連人口予測を適用し、2030年7,800万人・2050年1億3,900万人と推計。"
      }
    ],
    "series": [
      {
        "id": "s1",
        "label": "GBD 2019基準予測（95%不確実性区間）",
        "paperId": "p1",
        "kind": "baseline",
        "dashed": true,
        "points": [
          {
            "year": 2019,
            "value": 57.4,
            "low": 50.4,
            "high": 65.1
          },
          {
            "year": 2030,
            "value": 83.2,
            "low": 72.5,
            "high": 95.1
          },
          {
            "year": 2040,
            "value": 115.6,
            "low": 99.8,
            "high": 132.8
          },
          {
            "year": 2050,
            "value": 152.8,
            "low": 130.8,
            "high": 175.9
          }
        ]
      },
      {
        "id": "s2",
        "label": "WHOグローバル報告書（2021年推計）",
        "paperId": "p2",
        "kind": "alternative_paper",
        "dashed": true,
        "points": [
          {
            "year": 2019,
            "value": 55.2
          },
          {
            "year": 2030,
            "value": 78.0
          },
          {
            "year": 2040,
            "value": 106.5
          },
          {
            "year": 2050,
            "value": 139.0
          }
        ]
      },
      {
        "id": "s3",
        "label": "代謝・喫煙リスク増加抑制時（+6.8百万人を回避）",
        "paperId": "p1",
        "kind": "optimistic",
        "dashed": true,
        "points": [
          {
            "year": 2019,
            "value": 57.4
          },
          {
            "year": 2030,
            "value": 81.4
          },
          {
            "year": 2040,
            "value": 111.5
          },
          {
            "year": 2050,
            "value": 146.0
          }
        ]
      }
    ]
  },
  {
    "id": "global-food-demand-2050",
    "category": "climate",
    "categoryLabel": "気候・環境",
    "title": "2050年の世界食料需要の増加率予測(2010年比)",
    "subtitle": "57本の国際食料安全保障研究のメタ分析によるSSP別・気候変動影響別の需要増予測",
    "unit": "%増 (2010年比)",
    "yAxisLabel": "2010年比の総食料需要増加率 (%)",
    "logScale": false,
    "forecastStartYear": 2020,
    "horizonYear": 2050,
    "headlineStat": {
      "year": 2050,
      "valueText": "+35% 〜 +56%",
      "deltaText": "気候変動影響を加味すると+30% 〜 +62%に幅が拡大（2010年比）"
    },
    "tags": [
      "シナリオ比較",
      "信頼区間あり",
      "メタ分析"
    ],
    "hasMultiPaperComparison": false,
    "hasUncertaintyBand": true,
    "hasRetrospective": false,
    "summary": "van Dijkら（2021）がNature Food誌で発表した57本の主要食料需給予測研究のメタ分析によれば、2010年から2050年にかけて世界の総食料需要は、気候変動を考慮しない標準的な社会経済シナリオ（SSP）全体で+35%〜+56%増加すると予測される。特に人口増加が抑制され持続可能な食生活へ移行するSSP1では+41%にとどまる一方、中道シナリオSSP2では+51%に達する。さらに気候変動による収量や価格への影響を加味した場合、研究間の予測レンジは+30%〜+62%へと上下に拡大する。",
    "divergenceNote": "かつて広く引用された「2050年までに食料生産を2倍（+100%）にする必要がある」という通説とは異なり、近年の統合的メタ分析では+35%〜+56%（気候変動込みで+30%〜+62%）が中心レンジとなる。予測幅を生む最大の要因は人口増加率と1人当たり所得・食生活（動物性食品比率）の変化であり、気候変動は全体レンジを広げるものの統計的には社会経済経路の差が支配的である。",
    "assumptions": [
      "2010年を基準（0%増）として、2050年までの総食料消費量（カロリーベース等の調和済み指標）の累積増加率を比較。",
      "57本の査読付き研究および主要機関モデル（IMPACT、GLOBIOM、MAGNET等）をSSP枠組みに沿って調和・統合。",
      "気候変動ありレンジ（+30%〜+62%）は、SSPとRCP（代表的な気候シナリオ）を組み合わせたモデル群の広がりを反映。"
    ],
    "caveat": "van Dijk et al. (2021)の主たる報告値は2010年比での2050年累積変化率（気候変動なし+35%〜+56%、気候変動あり+30%〜+62%、SSP1:+41%、SSP2:+51%）であり、途中の2020年・2030年・2040年の各点は2010年（0%）と2050年公表値の間を滑らかに補間した軌道である。また気候変動込みレンジ系列の中央値は上下限（+30%・+62%）の中点（+46%）として表現している。",
    "papers": [
      {
        "id": "p1",
        "title": "A meta-analysis of projected global food demand and population at risk of hunger for the period 2010–2050",
        "authors": "van Dijk, M., Morley, T., Rau, M. L., & Saghai, Y.",
        "year": 2021,
        "venue": "Nature Food",
        "peerReviewed": true,
        "doi": "10.1038/s43016-021-00322-9",
        "url": "https://doi.org/10.1038/s43016-021-00322-9",
        "methodTag": "系統的レビュー・メタ分析 (57研究)",
        "keyAssumption": "人口・GDP・1人当たりカロリー摂取量・気候変動シナリオ（SSP×RCP）で57件の食料モデル予測を標準化・回帰統合。"
      }
    ],
    "series": [
      {
        "id": "s_ssp1",
        "label": "SSP1（持続可能社会・気候変動なし）",
        "paperId": "p1",
        "kind": "optimistic",
        "dashed": false,
        "points": [
          {
            "year": 2010,
            "value": 0
          },
          {
            "year": 2020,
            "value": 10
          },
          {
            "year": 2030,
            "value": 21
          },
          {
            "year": 2040,
            "value": 31
          },
          {
            "year": 2050,
            "value": 41
          }
        ]
      },
      {
        "id": "s_ssp2",
        "label": "SSP2（中道シナリオ・気候変動なし基準）",
        "paperId": "p1",
        "kind": "baseline",
        "dashed": false,
        "points": [
          {
            "year": 2010,
            "value": 0
          },
          {
            "year": 2020,
            "value": 13,
            "low": 9,
            "high": 14
          },
          {
            "year": 2030,
            "value": 26,
            "low": 18,
            "high": 28
          },
          {
            "year": 2040,
            "value": 39,
            "low": 26,
            "high": 42
          },
          {
            "year": 2050,
            "value": 51,
            "low": 35,
            "high": 56
          }
        ]
      },
      {
        "id": "s_climate_range",
        "label": "気候変動影響込み・全SSP統合レンジ（+30%〜+62%）",
        "paperId": "p1",
        "kind": "pessimistic",
        "dashed": true,
        "points": [
          {
            "year": 2010,
            "value": 0
          },
          {
            "year": 2020,
            "value": 11,
            "low": 7,
            "high": 15
          },
          {
            "year": 2030,
            "value": 23,
            "low": 15,
            "high": 31
          },
          {
            "year": 2040,
            "value": 35,
            "low": 22,
            "high": 47
          },
          {
            "year": 2050,
            "value": 46,
            "low": 30,
            "high": 62
          }
        ]
      }
    ]
  },
  {
    "id": "green-hydrogen-cost-2050",
    "category": "energy",
    "categoryLabel": "エネルギー・資源",
    "title": "グリーン水素(水電解)製造コストの将来予測(2020–2050)",
    "subtitle": "学習曲線による急速な低価格化と供給スケーリング制約・グレー水素均衡との比較（2019–2050）",
    "unit": "USD/kg",
    "yAxisLabel": "均等化水素製造原価 LCOH (USD/kg)",
    "logScale": false,
    "forecastStartYear": 2024,
    "horizonYear": 2050,
    "headlineStat": {
      "year": 2050,
      "valueText": "$0.85–$1.50 /kg",
      "deltaText": "2020年頃($3–$6/kg)比で70–80%低下しグレー水素均衡圏へ"
    },
    "tags": [
      "複数論文比較",
      "信頼区間あり"
    ],
    "hasMultiPaperComparison": true,
    "hasUncertaintyBand": true,
    "hasRetrospective": false,
    "summary": "再生可能エネルギー電力と水電解装置で製造するグリーン水素のコスト（LCOH）は、2020年時点で約$3.0–$6.0/kgと天然ガス由来のグレー水素（$1.0–$2.0/kg）の2〜3倍であった。Glenk & Reichelstein（2019）は風力ハイブリッド型水電解によりドイツ（€3.23/kg）・テキサス（$3.53/kg）でニッチ用途の採算性を実証し、10年程度で€2.50/kg前後まで低下すると試算した。Wayら（2022）はPEM水電解装置の学習率（約10–21%）と急速な太陽・風力コスト低下の相乗効果により急速なコストパリティ到達を示唆する一方、Odenwellerら（2022）は設備スケーリングの物理的制約から2030–2035年までの供給不足と投資ボトルネックを警告している。",
    "divergenceNote": "Wayら（2022）の急速移行モデルは指数関数的な電解槽導入によるCAPEX急減と安価な再エネ電力を前提に2030年代でのコストパリティを予測する。これに対しOdenwellerら（2022）は過去の太陽光・風力の最大拡散速度を当てはめても2035年まで世界の最終エネルギーに占める割合が1%未満（確率75%以上）にとどまる希少性を指摘しており、供給制約下ではコスト低下が2040年代へ後ろ倒しになるリスクを示す。",
    "assumptions": [
      "Wayら（2022）はPEM水電解装置と太陽光・風力（50:50構成）の組み合わせにおける確率的Wrightの法則を適用している。",
      "Glenk & Reichelstein（2019）の2019年基準値（テキサス$3.53/kg、ドイツ€3.23/kg）および約10年後の見通し（€2.50/kg）を参照し、標準的なグレー水素コスト均衡帯（$1.0–$2.0/kg）と比較している。",
      "グリーン水素の将来コストには電力価格（LCOE）と電解槽設備費（CAPEX $/kW）の双方が大きく寄与するため、好立地（優良日射・風況地域）と世界平均で幅広い不確実性が生じる。"
    ],
    "caveat": "Glenk & Reichelstein（2019）の公表値（$3.53/kg・€3.23/kg→€2.50/kg）およびIRENA（2020）の基準レンジ（2020年$3–$6/kg、2030年$1.5–$2.0/kg、2050年最適地<$1.0/kg）をアンカーとしている。Wayら（2022）は主に電解槽CAPEX($/kW)とP2X燃料($/MWh)、Odenwellerら（2022）は供給シェア(%)を報告しているため、それぞれのモデルが示唆するLCOH($/kg)軌道を整合的に補間換算している。",
    "papers": [
      {
        "id": "p1",
        "title": "Empirically grounded technology forecasts and the energy transition",
        "authors": "Way, R., Ives, M. C., Mealy, P., & Farmer, J. D.",
        "year": 2022,
        "venue": "Joule",
        "peerReviewed": true,
        "doi": "10.1016/j.joule.2022.08.009",
        "url": "https://doi.org/10.1016/j.joule.2022.08.009",
        "methodTag": "確率的学習曲線",
        "keyAssumption": "PEM水電解の経験曲線（学習率10–21%）と安価な再エネ（太陽光・風力50:50）の急速拡大により2030–2050年に大幅な低廉化を達成。"
      },
      {
        "id": "p2",
        "title": "Economics of converting renewable power to hydrogen",
        "authors": "Glenk, G., & Reichelstein, S.",
        "year": 2019,
        "venue": "Nature Energy",
        "peerReviewed": true,
        "doi": "10.1038/s41560-019-0326-1",
        "url": "https://doi.org/10.1038/s41560-019-0326-1",
        "methodTag": "投資採算LCOHモデル",
        "keyAssumption": "ドイツとテキサスの風力・電解ハイブリッド設備の損益分岐価格を算出し、約10年後に€2.50/kg前後で大規模産業用途の競争力を獲得すると試算。"
      },
      {
        "id": "p3",
        "title": "Probabilistic feasibility space of scaling up green hydrogen supply",
        "authors": "Odenweller, A., Ueckerdt, F., Nemet, G. F., Jensterle, M., & Luderer, G.",
        "year": 2022,
        "venue": "Nature Energy",
        "peerReviewed": true,
        "doi": "10.1038/s41560-022-01097-4",
        "url": "https://doi.org/10.1038/s41560-022-01097-4",
        "methodTag": "確率的技術普及モデル",
        "keyAssumption": "過去の太陽光・風力拡大速度を上限とした確率的普及モデルにより、2035年までの供給希少性とインフラボトルネックのリスクを定量化。"
      }
    ],
    "series": [
      {
        "id": "s1",
        "label": "実績・初期基準値（2019–2023年 産業用グリーン水素LCOH）",
        "paperId": "p2",
        "kind": "historical",
        "dashed": false,
        "points": [
          {
            "year": 2019,
            "value": 4.5
          },
          {
            "year": 2020,
            "value": 4.5
          },
          {
            "year": 2022,
            "value": 4.2
          },
          {
            "year": 2023,
            "value": 4.0
          }
        ]
      },
      {
        "id": "s2",
        "label": "Wayら(2022)急速移行・PEM学習曲線シナリオ",
        "paperId": "p1",
        "kind": "optimistic",
        "dashed": false,
        "points": [
          {
            "year": 2023,
            "value": 4.0,
            "low": 3.2,
            "high": 5.0
          },
          {
            "year": 2025,
            "value": 3.1,
            "low": 2.4,
            "high": 4.0
          },
          {
            "year": 2030,
            "value": 1.8,
            "low": 1.3,
            "high": 2.5
          },
          {
            "year": 2040,
            "value": 1.1,
            "low": 0.75,
            "high": 1.6
          },
          {
            "year": 2050,
            "value": 0.85,
            "low": 0.55,
            "high": 1.35
          }
        ]
      },
      {
        "id": "s3",
        "label": "Glenk & Reichelstein (2019)ハイブリッド電源モデル",
        "paperId": "p2",
        "kind": "baseline",
        "dashed": false,
        "points": [
          {
            "year": 2020,
            "value": 3.53,
            "low": 3.1,
            "high": 4.2
          },
          {
            "year": 2025,
            "value": 2.95,
            "low": 2.4,
            "high": 3.6
          },
          {
            "year": 2030,
            "value": 2.5,
            "low": 2.0,
            "high": 3.0
          },
          {
            "year": 2040,
            "value": 1.85,
            "low": 1.4,
            "high": 2.4
          },
          {
            "year": 2050,
            "value": 1.5,
            "low": 1.1,
            "high": 2.0
          }
        ]
      },
      {
        "id": "s4",
        "label": "Odenwellerら(2022)供給スケーリング制約・慎重シナリオ",
        "paperId": "p3",
        "kind": "pessimistic",
        "dashed": true,
        "points": [
          {
            "year": 2023,
            "value": 4.0,
            "low": 3.3,
            "high": 5.2
          },
          {
            "year": 2030,
            "value": 3.2,
            "low": 2.5,
            "high": 4.2
          },
          {
            "year": 2040,
            "value": 2.3,
            "low": 1.7,
            "high": 3.2
          },
          {
            "year": 2050,
            "value": 1.8,
            "low": 1.3,
            "high": 2.6
          }
        ]
      }
    ]
  },
  {
    "id": "global-amr-deaths-2050",
    "category": "demographics",
    "categoryLabel": "人口・医療",
    "title": "薬剤耐性菌(AMR)による世界の年間死亡数予測(1990–2050)",
    "subtitle": "GBD 2021 / GRAM研究による直接起因死・関連死と介入シナリオ",
    "unit": "万人/年",
    "yAxisLabel": "年間死亡数（万人/年）",
    "logScale": false,
    "forecastStartYear": 2021,
    "horizonYear": 2050,
    "headlineStat": {
      "year": 2050,
      "valueText": "直接起因191万人/年（関連822万人/年）",
      "deltaText": "2021年比 直接起因+67.5%（関連+74.5%）"
    },
    "tags": [
      "介入シナリオあり",
      "信頼区間あり"
    ],
    "hasMultiPaperComparison": false,
    "hasUncertaintyBand": true,
    "hasRetrospective": false,
    "summary": "GBD 2021薬剤耐性共同研究（The Lancet, 2024）によると、細菌性AMRに直接起因する世界の年間死亡数は2021年の114万人（95%UI: 100万–128万人）から2050年には191万人（95%UI: 156万–226万人）へ急増し、AMRが関与した関連死亡数は471万人から822万人（95%UI: 685万–965万人）に達すると予測されている。一方で、重症感染症への医療アクセス改善やグラム陰性菌向け新薬開発によって数千万人の命を救えることも示された。",
    "divergenceNote": "1990年から2021年にかけて5歳未満児のAMR死亡は半減以上した一方、70歳以上の高齢者では80%以上増加しており、2050年に向けた急増は高齢化と重症感染症増加が牽引する。基準シナリオ（2025–2050年累計で直接起因死3,910万人・関連死1億6,900万人）に対し、医療ケア改善シナリオでは累計9,200万人（95%UI: 8,280万–1億200万人）、グラム陰性菌新薬シナリオでは累計1,110万人の死亡回避が可能と試算されている。",
    "assumptions": [
      "基準シナリオ：過去の抗菌薬耐性率・人口高齢化・感染症死亡率のトレンドが2050年まで継続する。",
      "医療ケア改善シナリオ：重症感染症の標準治療・診断・適切な抗菌薬アクセスを世界規模で改善する（2025–2050年累計9,200万人回避）。",
      "グラム陰性菌新薬シナリオ：カルバペネム耐性菌など主要グラム陰性菌に有効な新規抗菌薬パイプラインが継続的に実用化される（同累計1,110万人回避）。"
    ],
    "caveat": "1990年（直接起因106万人 [84.1–127], 関連478万人 [400–555]）、2021年（直接起因114万人 [100–128], 関連471万人 [423–519]）、および2050年基準シナリオ（直接起因191万人 [156–226], 関連822万人 [685–965]）は原論文公表値である。2000・2010・2030・2040年の中間値は傾向に沿って補間している。また原論文は2つの介入シナリオについて2025–2050年累計回避死亡数（医療改善: 9,200万人, 新薬: 1,110万人）を公表しているため、各介入系列の年次推移は基準累計値（関連死1億6,900万人・起因死3,910万人）からの累計回避数と面積が整合する漸減曲線として推計表示している。",
    "papers": [
      {
        "id": "p1",
        "title": "Global burden of bacterial antimicrobial resistance 1990–2021: a systematic analysis with forecasts to 2050",
        "authors": "GBD 2021 Antimicrobial Resistance Collaborators",
        "year": 2024,
        "venue": "The Lancet",
        "peerReviewed": true,
        "doi": "10.1016/S0140-6736(24)01867-1",
        "url": "https://doi.org/10.1016/S0140-6736(24)01867-1",
        "methodTag": "GRAM多段階統計・反事実予測",
        "keyAssumption": "204か国・地域の22病原体・84の病原体×薬剤組合せをモデル化し、2025–2050年の基準軌道と2つの介入シナリオを比較。"
      }
    ],
    "series": [
      {
        "id": "s1",
        "label": "実績：AMR直接起因死亡（1990–2021・95%UI）",
        "paperId": "p1",
        "kind": "historical",
        "dashed": false,
        "points": [
          {
            "year": 1990,
            "value": 106,
            "low": 84.1,
            "high": 127
          },
          {
            "year": 2000,
            "value": 109,
            "low": 89,
            "high": 128
          },
          {
            "year": 2010,
            "value": 112,
            "low": 95,
            "high": 128
          },
          {
            "year": 2021,
            "value": 114,
            "low": 100,
            "high": 128
          }
        ]
      },
      {
        "id": "s2",
        "label": "基準予測：AMR直接起因死亡（2050年191万人・95%UI）",
        "paperId": "p1",
        "kind": "baseline",
        "dashed": true,
        "points": [
          {
            "year": 2021,
            "value": 114,
            "low": 100,
            "high": 128
          },
          {
            "year": 2030,
            "value": 135,
            "low": 116,
            "high": 155
          },
          {
            "year": 2040,
            "value": 162,
            "low": 135,
            "high": 190
          },
          {
            "year": 2050,
            "value": 191,
            "low": 156,
            "high": 226
          }
        ]
      },
      {
        "id": "s3",
        "label": "AMR関連死亡（実績＋基準予測：2050年822万人・95%UI）",
        "paperId": "p1",
        "kind": "pessimistic",
        "dashed": true,
        "points": [
          {
            "year": 1990,
            "value": 478,
            "low": 400,
            "high": 555
          },
          {
            "year": 2000,
            "value": 475,
            "low": 408,
            "high": 542
          },
          {
            "year": 2010,
            "value": 473,
            "low": 416,
            "high": 530
          },
          {
            "year": 2021,
            "value": 471,
            "low": 423,
            "high": 519
          },
          {
            "year": 2030,
            "value": 565,
            "low": 495,
            "high": 640
          },
          {
            "year": 2040,
            "value": 688,
            "low": 585,
            "high": 798
          },
          {
            "year": 2050,
            "value": 822,
            "low": 685,
            "high": 965
          }
        ]
      },
      {
        "id": "s4",
        "label": "グラム陰性菌新薬シナリオ（直接起因・累計1,110万人回避）",
        "paperId": "p1",
        "kind": "optimistic",
        "dashed": true,
        "points": [
          {
            "year": 2021,
            "value": 114
          },
          {
            "year": 2030,
            "value": 112
          },
          {
            "year": 2040,
            "value": 107
          },
          {
            "year": 2050,
            "value": 102
          }
        ]
      },
      {
        "id": "s5",
        "label": "医療ケア改善シナリオ（AMR関連・累計9,200万人回避）",
        "paperId": "p1",
        "kind": "optimistic",
        "dashed": true,
        "points": [
          {
            "year": 2021,
            "value": 471
          },
          {
            "year": 2030,
            "value": 365
          },
          {
            "year": 2040,
            "value": 255
          },
          {
            "year": 2050,
            "value": 195
          }
        ]
      }
    ]
  },
  {
    "id": "global-plastic-waste-2040",
    "category": "climate",
    "categoryLabel": "気候・環境",
    "title": "世界の海洋と水圏への年間プラスチック流出量予測(2016–2040)",
    "subtitle": "なりゆき（BAU）・現行誓約・システム変革シナリオの比較（Lau et al., 2020）",
    "unit": "百万トン/年",
    "yAxisLabel": "水圏・海洋への年間プラスチック流出量 (百万トン/年)",
    "logScale": false,
    "forecastStartYear": 2020,
    "horizonYear": 2040,
    "headlineStat": {
      "year": 2040,
      "valueText": "5.8 〜 29百万トン/年",
      "deltaText": "システム変革でBAU比約78–80%削減可能（現行誓約のみでは約7%減にとどまる）"
    },
    "tags": [
      "シナリオ比較",
      "物質フローモデル"
    ],
    "hasMultiPaperComparison": false,
    "hasUncertaintyBand": true,
    "hasRetrospective": false,
    "summary": "Lauら（2020）がScience誌で発表したグローバル物質フローモデル（Plastics-to-Oceanモデル）によると、追加対策を行わないなりゆき（BAU）シナリオでは、世界の海洋・水圏への年間プラスチック流出量は2016年の1,100万トンから2040年には約3倍の2,900万トン/年へと急増する。現在各国政府や企業が掲げている「現行の誓約（Current Commitments）」をすべて達成しても2040年の流出量は約2,700万トン/年（BAU比約7%減）にとどまるが、プラスチック削減・代替・回収拡大・リサイクル・安全処分を同時実行する「システム変革（System Change）」シナリオでは、2040年の流出量をBAU比約78–80%減（2016年比40%減の約5〜6.6百万トン/年）まで抑えられる。",
    "divergenceNote": "単一の対策（リサイクル拡大のみ、あるいは規制のみ）ではなく、生産・消費の削減（上流）と廃棄物回収・再生インフラ（下流）を同時に推進した場合のみ約80%削減が実現する。一方で、陸上環境も含めた総流出量はBAUで2016年約3,000万トン→2040年約8,000万トンに達し、システム変革を行っても2040年までの累積7億1,000万トンが環境中に流出するため、ゼロ汚染にはさらなる技術革新が不可欠とされる。",
    "assumptions": [
      "2016年の水圏（海洋・淡水）への年間プラスチック流出量1,100万トンをモデル基準値とする。",
      "Current Commitmentsは2019年時点の各国政府・主要企業の既存公約が完全達成されるケースを想定。",
      "System Change Scenarioは削減・代替・設計変更・回収拡大・リサイクル・適正処分の全介入を2020年代から即時・世界規模で導入する想定。"
    ],
    "caveat": "Lau et al. (2020)は主に2016年基準値（1,100万トン/年）と2040年予測値（BAU: 2,900万トン/年、Current Commitments: BAU比約7%減の約2,700万トン/年、System Change: BAU比78–82%減・2016年比40%減の約5〜6.6百万トン/年）を報告している。グラフではSystem Changeの2040年代表値を5.8百万トン/年（BAU比80%減、下限5.0〜上限6.6百万トン/年）とし、2020–2035年の各5年刻み点は公表トレンドに沿って滑らかに補間した。",
    "papers": [
      {
        "id": "p1",
        "title": "Evaluating scenarios toward zero plastic pollution",
        "authors": "Lau, W. W. Y., Shiran, Y., Bailey, R. M., et al.",
        "year": 2020,
        "venue": "Science",
        "peerReviewed": true,
        "doi": "10.1126/science.aba9475",
        "url": "https://doi.org/10.1126/science.aba9475",
        "methodTag": "グローバル物質フロー・経済モデル",
        "keyAssumption": "世界各国の自治体廃棄物・マイクロプラスチック発生および回収・処理・漏出フローを2016–2040年で動的シミュレーション。"
      }
    ],
    "series": [
      {
        "id": "s_bau",
        "label": "なりゆきシナリオ(BAU)",
        "paperId": "p1",
        "kind": "pessimistic",
        "dashed": false,
        "points": [
          {
            "year": 2016,
            "value": 11.0
          },
          {
            "year": 2020,
            "value": 13.3
          },
          {
            "year": 2025,
            "value": 16.5
          },
          {
            "year": 2030,
            "value": 20.3
          },
          {
            "year": 2035,
            "value": 24.5
          },
          {
            "year": 2040,
            "value": 29.0
          }
        ]
      },
      {
        "id": "s_commitments",
        "label": "現行の誓約シナリオ(Current Commitments・約7%減)",
        "paperId": "p1",
        "kind": "baseline",
        "dashed": true,
        "points": [
          {
            "year": 2016,
            "value": 11.0
          },
          {
            "year": 2020,
            "value": 13.1
          },
          {
            "year": 2025,
            "value": 15.9
          },
          {
            "year": 2030,
            "value": 19.3
          },
          {
            "year": 2035,
            "value": 23.0
          },
          {
            "year": 2040,
            "value": 27.0
          }
        ]
      },
      {
        "id": "s_system_change",
        "label": "システム変革シナリオ(System Change・約80%減)",
        "paperId": "p1",
        "kind": "optimistic",
        "dashed": false,
        "points": [
          {
            "year": 2016,
            "value": 11.0
          },
          {
            "year": 2020,
            "value": 11.0,
            "low": 10.5,
            "high": 11.5
          },
          {
            "year": 2025,
            "value": 9.8,
            "low": 9.0,
            "high": 10.6
          },
          {
            "year": 2030,
            "value": 8.2,
            "low": 7.4,
            "high": 9.1
          },
          {
            "year": 2035,
            "value": 6.8,
            "low": 6.0,
            "high": 7.7
          },
          {
            "year": 2040,
            "value": 5.8,
            "low": 5.0,
            "high": 6.6
          }
        ]
      }
    ]
  }
];
