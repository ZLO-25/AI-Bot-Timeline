export type Weights = "閉源" | "權重公開";
export type Region = "美國" | "中國" | "歐洲";

/** Artificial Analysis Intelligence Index v5.1，與該指數每一題的平均成本。 */
export type AaiiPoint = {
  id: string;
  name: string;
  lab: string;
  region: Region;
  weights: Weights;
  effort: string;
  aaii: number;
  /** 跑完指數裡一題的加權平均美元。 */
  cost: number;
  note: string;
  /** 模型發布時間。只寫到月份的，是這次來源沒有公開到日。 */
  released: string;
  /** 圖上的短名。同一模型有兩個點時，用來標出思考力度。 */
  chartLabel?: string;
};

export const AAII_SOURCE =
  "Artificial Analysis Intelligence Index v5.1。2026年12月19日換考卷；Opus 5.6 與 Sonnet 5.6 的分數和每題成本來自 2026年12月22日對同一份指數的讀數。每題成本是跑完這份指數一題的美元。最高力度約 11.40 美元、Sonnet 約 7.80 美元是圖上的讀數，不是公告裡的整數報價。Carbon 的每題 7.76 美元仍是上一版高力度的成本。不是本頁重測。";

export const aaiiModels: AaiiPoint[] = [
  {
    id: "opus56",
    name: "Claude Opus 5.6",
    lab: "Anthropic",
    region: "美國",
    weights: "閉源",
    effort: "最高",
    released: "2026年12月21日",
    aaii: 65,
    cost: 11.4,
    chartLabel: "Opus 5.6",
    note: "目前這張表的最高分。每題約 11.40 美元。同一模型把力度降到極高，分數是 62，每題 3.35 美元，和 Fable 的最高分一樣，大約只有十一分之一的價錢。",
  },
  {
    id: "opus56-xh",
    name: "Claude Opus 5.6",
    lab: "Anthropic",
    region: "美國",
    weights: "閉源",
    effort: "極高",
    released: "2026年12月21日",
    aaii: 62,
    cost: 3.35,
    chartLabel: "Opus 極高",
    note: "還是 Opus 5.6。62 分、每題 3.35 美元，對上 Fable 5.2 最高力度的 62 分、32.63 美元。貴的那一端沒有買到更高的分數。",
  },
  {
    id: "fable52",
    name: "Claude Fable 5.2",
    lab: "Anthropic",
    region: "美國",
    weights: "閉源",
    effort: "最高",
    released: "2026年11月9日",
    aaii: 62,
    cost: 32.63,
    chartLabel: "Fable 5.2",
    note: "11 月起的前冠軍，仍是 62。每題 32.63 美元。Opus 5.6 的極高力度用 3.35 美元打平這個分數。",
  },
  {
    id: "fable52-med",
    name: "Claude Fable 5.2",
    lab: "Anthropic",
    region: "美國",
    weights: "閉源",
    effort: "中",
    released: "2026年11月9日",
    aaii: 54,
    cost: 4.61,
    chartLabel: "Fable 中",
    note: "還是 Fable 5.2，力度調到中。62 分掉到 54，每題從 32.63 美元降到 4.61。思考力度仍同時搬動兩個軸。",
  },
  {
    id: "astra63",
    name: "GPT-6.3 Astra",
    lab: "OpenAI",
    region: "美國",
    weights: "閉源",
    effort: "最高",
    released: "2026年12月11日",
    aaii: 61,
    cost: 8.06,
    chartLabel: "Astra 6.3",
    note: "61 分、每題 8.06 美元。12 月 21 日之後，Opus 5.6 的高力度大約 2 美元就有同樣的 61 分。貴，不再代表領先。",
  },
  {
    id: "sonnet56",
    name: "Claude Sonnet 5.6",
    lab: "Anthropic",
    region: "美國",
    weights: "閉源",
    effort: "最高",
    released: "2026年12月21日",
    aaii: 59,
    cost: 7.8,
    chartLabel: "Sonnet 5.6",
    note: "和 Neon 同分。每題約 7.80 美元，是 12 月 22 日對圖的讀數。它成為免費方案的預設，不代表它是最便宜的 59 分。",
  },
  {
    id: "neon",
    name: "Gemini 4 Neon",
    lab: "Google",
    region: "美國",
    weights: "閉源",
    effort: "極高",
    released: "2026年11月18日",
    aaii: 59,
    cost: 7.52,
    note: "Google 這張考卷的最高點。59 分、每題 7.52 美元，略貴於 Astra 6.3，少 2 分。",
  },
  {
    id: "opus55",
    name: "Claude Opus 5.5",
    lab: "Anthropic",
    region: "美國",
    weights: "閉源",
    effort: "最高",
    released: "2026年9月22日",
    aaii: 55,
    cost: 12.22,
    chartLabel: "Opus 5.5",
    note: "上一版是 59 分、每題 10.04 美元。新考卷是 55 分、每題 12.22 美元。和 Carbon 同分，更貴。",
  },
  {
    id: "carbon",
    name: "Gemini 4 Carbon",
    lab: "Google",
    region: "美國",
    weights: "閉源",
    effort: "高",
    released: "2026年10月28日",
    aaii: 55,
    cost: 7.76,
    note: "新考卷 55 分，和 Opus 5.5 同分。每題 7.76 美元是上一版的成本，這次公告沒有給新價錢，所以橫軸先留在原處。",
  },
  {
    id: "sol62",
    name: "GPT-6.2 Sol",
    lab: "OpenAI",
    region: "美國",
    weights: "閉源",
    effort: "最高",
    released: "2026年11月17日",
    aaii: 54,
    cost: 1.14,
    chartLabel: "Sol 6.2",
    note: "54 分，和 Fable 的中力度同分，每題 1.14 美元，大約是那一點的四分之一。高分帶裡便宜的一側仍是它。",
  },
  {
    id: "kimi31",
    name: "Kimi K3.1 Pro",
    lab: "月之暗面",
    region: "中國",
    weights: "權重公開",
    effort: "公布配置",
    released: "2026年10月23日",
    aaii: 43,
    cost: 4.59,
    note: "權重 11 月 4 日已公開，但授權不是純 MIT，大型代營運另有條件。v5.1 上它是開放權重的最高分，43，離冠軍 19 分。每題 4.59 美元。",
  },
  {
    id: "dsv41214",
    name: "DeepSeek V4.1 Flash 1214",
    lab: "深度求索",
    region: "中國",
    weights: "權重公開",
    effort: "最高",
    released: "2026年12月14日",
    aaii: 38,
    cost: 0.97,
    chartLabel: "V4.1 1214",
    note: "12 月 14 日的權重。38 分、每題 0.97 美元。公告把它放在可寬鬆商用的開放權重第一位，Kimi 的授權比它嚴。",
  },
  {
    id: "ember",
    name: "Muse Ember 1.1",
    lab: "Meta",
    region: "美國",
    weights: "閉源",
    effort: "最高",
    released: "2026年12月8日",
    aaii: 37,
    cost: 0.09,
    chartLabel: "Ember 1.1",
    note: "37 分、每題 0.09 美元。和 GLM-5.4 同分，價錢大約是七十四分之一。這張考卷便宜那一側的前沿在這裡。權重沒有確認公開。",
  },
  {
    id: "glm54",
    name: "GLM-5.4",
    lab: "智譜",
    region: "中國",
    weights: "閉源",
    effort: "最高",
    released: "2026年11月",
    aaii: 37,
    cost: 6.62,
    note: "和 Ember 1.1 同分，每題 6.62 美元。分數沒有買到更便宜，也沒有買到更高。",
  },
];

export function paretoOf(points: AaiiPoint[]) {
  return points
    .filter(
      (point) =>
        !points.some(
          (other) =>
            other.id !== point.id &&
            other.aaii >= point.aaii &&
            other.cost <= point.cost &&
            (other.aaii > point.aaii || other.cost < point.cost),
        ),
    )
    .sort((a, b) => a.cost - b.cost);
}
