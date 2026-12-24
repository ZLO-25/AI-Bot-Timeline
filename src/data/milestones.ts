export type DomainId =
  | "foundation"
  | "perception"
  | "language"
  | "generative"
  | "science"
  | "agents";

export type ScoreKey = "reach" | "capability" | "infrastructure" | "civilization";

export type Reading = {
  title: string;
  href: string;
  note: string;
};

export type Milestone = {
  id: string;
  y: number;
  m: number;
  d: number;
  dateLabel: string;
  name: string;
  chartLabel: string;
  domain: DomainId;
  /** 當時有多少人真正用到或看見。0–25 */
  reach: number;
  /** 機器新學會的那一類事。0–25 */
  capability: number;
  /** 後來的系統有多依賴它。0–25 */
  infrastructure: number;
  /** 知識、科學、勞動或制度被改寫的程度。0–25 */
  civilization: number;
  /** 全史視窗不標，短視窗才標，避免擠在一起 */
  anchor: boolean;
  /** 標籤相對圓點的位置。預設在上方。 */
  labelPlace?: "above" | "below" | "left";
  summary: string;
  source: string;
  /** 還沒發生。分數是「若發生」，不是機率。 */
  forecast?: boolean;
  /** 低是年份不確定，不是影響小。 */
  confidence?: "高" | "中" | "低";
  /** 預測才有：怎麼讀這一格，以及怎麼反駁。 */
  lesson?: string[];
  readings?: Reading[];
};

export const DOMAIN_LABEL: Record<DomainId, string> = {
  foundation: "奠基",
  perception: "感知",
  language: "語言",
  generative: "生成",
  science: "科學",
  agents: "代理人",
};

export const SCORE_META: { key: ScoreKey; label: string; hint: string }[] = [
  { key: "reach", label: "觸及", hint: "當時有多少人真正用到或看見" },
  { key: "capability", label: "能力", hint: "機器新學會的那一類事" },
  { key: "infrastructure", label: "鎖定", hint: "後來的系統有多依賴它" },
  { key: "civilization", label: "後果", hint: "知識、科學、勞動或制度被改寫的程度" },
];

export const milestones: Milestone[] = [
  {
    id: "mcculloch",
    y: 1943,
    m: 7,
    d: 1,
    dateLabel: "1943年",
    name: "麥卡洛克－皮茨神經元",
    chartLabel: "神經元模型",
    domain: "foundation",
    reach: 2,
    capability: 10,
    infrastructure: 8,
    civilization: 4,
    anchor: false,
    summary:
      "沃倫·麥卡洛克與沃爾特·皮茨把神經元寫成可以做邏輯的單位。沒有可訓練的權重，實驗室以外也幾乎沒人碰到它，但「用網路做計算」這條路從這裡分支出去。",
    source: "McCulloch & Pitts，《Bulletin of Mathematical Biophysics》，1943",
  },
  {
    id: "turing",
    y: 1950,
    m: 10,
    d: 1,
    dateLabel: "1950年10月",
    name: "圖靈的提問",
    chartLabel: "圖靈",
    domain: "foundation",
    reach: 8,
    capability: 6,
    infrastructure: 8,
    civilization: 18,
    anchor: true,
    summary:
      "《心智》刊出〈運算機器與智能〉。圖靈沒有交出會思考的機器，他把「機器能思考嗎」改成可以認真吵的模仿遊戲。這個問法本身進了之後一世紀的文明想像。",
    source: "A. M. Turing，《Mind》，1950年10月",
  },
  {
    id: "dartmouth",
    y: 1956,
    m: 7,
    d: 13,
    dateLabel: "1956年夏",
    name: "達特茅斯會議",
    chartLabel: "達特茅斯",
    domain: "foundation",
    reach: 6,
    capability: 4,
    infrastructure: 14,
    civilization: 16,
    anchor: false,
    summary:
      "麥卡錫、明斯基、羅徹斯特與香農把一個尚未存在的領域命名為人工智慧。會議沒有交出智慧，它交出研究計畫、經費語言，以及一個此後不再消失的名字。",
    source: "Dartmouth Summer Research Project，1956",
  },
  {
    id: "perceptron",
    y: 1958,
    m: 7,
    d: 7,
    dateLabel: "1958年7月7日",
    name: "感知機",
    chartLabel: "感知機",
    domain: "foundation",
    reach: 8,
    capability: 10,
    infrastructure: 6,
    civilization: 4,
    anchor: false,
    summary:
      "羅森布拉特向美國海軍展示感知機，報紙把它寫成即將走路、說話、有意識的機器。它是第一個被廣泛看見的可訓練神經模型；誇大的承諾也幫著鋪了後來的寒冬。",
    source: "Rosenblatt 公開展示，1958年7月7日",
  },
  {
    id: "eliza",
    y: 1966,
    m: 1,
    d: 1,
    dateLabel: "1966年1月",
    name: "ELIZA",
    chartLabel: "ELIZA",
    domain: "foundation",
    reach: 12,
    capability: 8,
    infrastructure: 2,
    civilization: 8,
    anchor: false,
    summary:
      "魏岑鮑姆用句子模板讓程式扮演心理治療師。人們對一段腳本產生情感，這比程式本身更要緊：對話的錯覺，很早就被證明足以改變人的行為。",
    source: "Weizenbaum，《Communications of the ACM》，1966年1月",
  },
  {
    id: "backprop",
    y: 1986,
    m: 10,
    d: 9,
    dateLabel: "1986年10月9日",
    name: "反向傳播",
    chartLabel: "反向傳播",
    domain: "foundation",
    reach: 4,
    capability: 14,
    infrastructure: 16,
    civilization: 4,
    anchor: false,
    summary:
      "魯梅爾哈特、辛頓與威廉斯在《自然》把反向傳播講成可以重複的方法。多層網路因此在原則上訓得動。公眾無感，之後的深度學習卻離不開這一步。",
    source: "Rumelhart, Hinton & Williams，《Nature》，1986年10月9日",
  },
  {
    id: "deepblue",
    y: 1997,
    m: 5,
    d: 11,
    dateLabel: "1997年5月11日",
    name: "深藍擊敗卡斯帕羅夫",
    chartLabel: "深藍",
    domain: "foundation",
    reach: 20,
    capability: 10,
    infrastructure: 4,
    civilization: 10,
    anchor: true,
    summary:
      "深藍在重賽第六局贏下卡斯帕羅夫。倒下的是西洋棋，方法是搜索與專用硬體，不是通用智慧。全球觀眾仍第一次同時看見：機器贏了我們認定的智力冠軍。",
    source: "IBM Deep Blue 對卡斯帕羅夫，第六局，1997年5月11日",
  },
  {
    id: "alexnet",
    y: 2012,
    m: 9,
    d: 30,
    dateLabel: "2012年9月30日",
    name: "AlexNet",
    chartLabel: "AlexNet",
    domain: "perception",
    reach: 10,
    capability: 20,
    infrastructure: 20,
    civilization: 16,
    anchor: true,
    summary:
      "AlexNet 在 ImageNet 把前五錯誤率從約 26% 拉到約 15%。差距大到不能再把深度網路當興趣。圖像、晶片與整個產業的路線在這一年改道，街上的人還要再等很久才感覺到。",
    source: "ImageNet 大規模視覺辨識挑戰，2012年9月30日",
  },
  {
    id: "gan",
    y: 2014,
    m: 6,
    d: 10,
    dateLabel: "2014年6月10日",
    name: "生成對抗網路",
    chartLabel: "GAN",
    domain: "generative",
    reach: 6,
    capability: 16,
    infrastructure: 12,
    civilization: 10,
    anchor: false,
    summary:
      "古德費洛提出生成對抗網路：一個網路造假，一個網路抓假。它還不是後來的圖像產品，但它讓「生成讓人相信的新樣本」變成可以訓練的遊戲。",
    source: "Goodfellow 等，arXiv:1406.2661，2014年6月10日",
  },
  {
    id: "alphago",
    y: 2016,
    m: 3,
    d: 15,
    dateLabel: "2016年3月15日",
    name: "AlphaGo 對李世乭",
    chartLabel: "AlphaGo",
    domain: "science",
    reach: 22,
    capability: 16,
    infrastructure: 8,
    civilization: 16,
    anchor: false,
    summary:
      "AlphaGo 在首爾以 4 比 1 擊敗李世乭。第二局第 37 手被職業棋士稱為不像人會下的一手。圍棋的盤面大到暴力搜索無效，這場比賽改的是「直覺是否為人類獨有」的公共信念。",
    source: "AlphaGo 對李世乭，首爾，2016年3月9–15日",
  },
  {
    id: "transformer",
    y: 2017,
    m: 6,
    d: 12,
    dateLabel: "2017年6月12日",
    name: "Transformer",
    chartLabel: "Transformer",
    domain: "language",
    reach: 10,
    capability: 22,
    infrastructure: 24,
    civilization: 20,
    anchor: true,
    summary:
      "八位作者貼出〈Attention Is All You Need〉。自注意力取代循環，訓練可以平行。發表時幾乎沒有公眾，之後的語言模型、多模態與代理人幾乎都站在這個結構上。",
    source: "Vaswani 等，arXiv:1706.03762，2017年6月12日",
  },
  {
    id: "bert",
    y: 2018,
    m: 10,
    d: 11,
    dateLabel: "2018年10月11日",
    name: "BERT",
    chartLabel: "BERT",
    domain: "language",
    reach: 12,
    capability: 14,
    infrastructure: 14,
    civilization: 10,
    anchor: false,
    summary:
      "BERT 用雙向 Transformer 把一批語言任務同時拉高，並很快進到搜尋等產品。多數人沒有「我在用 BERT」的記憶，卻在搜尋結果裡碰到了它。",
    source: "Devlin 等，BERT，2018年10月",
  },
  {
    id: "gpt3",
    y: 2020,
    m: 5,
    d: 28,
    dateLabel: "2020年5月28日",
    name: "GPT-3",
    chartLabel: "GPT-3",
    domain: "language",
    reach: 14,
    capability: 20,
    infrastructure: 16,
    civilization: 16,
    anchor: false,
    summary:
      "GPT-3 不必為每個任務重新訓練，給幾個例子就會寫、譯、答。少樣本提示看起來像一種通用介面。它仍主要是 API 與論文，還沒有變成普通人的日常工具。",
    source: "Brown 等，arXiv:2005.14165，2020年5月28日",
  },
  {
    id: "alphafold",
    y: 2020,
    m: 11,
    d: 30,
    dateLabel: "2020年11月30日",
    name: "AlphaFold 2",
    chartLabel: "AlphaFold 2",
    domain: "science",
    reach: 12,
    capability: 24,
    infrastructure: 22,
    civilization: 24,
    anchor: true,
    summary:
      "AlphaFold 2 在 CASP14 把蛋白質摺疊這個約五十年的問題做到可實用。結構預測接著覆蓋幾乎全部已知蛋白質，2024 年得到諾貝爾化學獎。改寫的是科學基礎設施，不是聊天視窗。",
    source: "DeepMind，CASP14 結果，2020年11月30日",
  },
  {
    id: "dalle2",
    y: 2022,
    m: 4,
    d: 6,
    dateLabel: "2022年4月6日",
    name: "DALL·E 2",
    chartLabel: "DALL·E 2",
    domain: "generative",
    reach: 16,
    capability: 16,
    infrastructure: 8,
    civilization: 12,
    anchor: false,
    summary:
      "一句話可以換成一張還看得過去的圖，並開放排隊試用。它仍封閉、仍限額，但視覺文化第一次大規模感覺到：文字可以兌換圖像。",
    source: "OpenAI，DALL·E 2，2022年4月6日",
  },
  {
    id: "copilot",
    y: 2022,
    m: 6,
    d: 21,
    dateLabel: "2022年6月21日",
    name: "GitHub Copilot",
    chartLabel: "Copilot",
    domain: "agents",
    reach: 14,
    capability: 14,
    infrastructure: 16,
    civilization: 16,
    anchor: false,
    summary:
      "GitHub Copilot 對訂閱者正式開放。程式寫作是第一個把生成模型嵌進日常工具、並按月收費的主要職業。人仍在寫，模型補下一行。把整件工作交出去，要到 2025 年的 Harness。",
    source: "GitHub Copilot 正式版，2022年6月21日",
  },
  {
    id: "sd",
    y: 2022,
    m: 8,
    d: 22,
    dateLabel: "2022年8月22日",
    name: "Stable Diffusion",
    chartLabel: "穩定擴散",
    domain: "generative",
    reach: 20,
    capability: 16,
    infrastructure: 14,
    civilization: 16,
    anchor: false,
    summary:
      "Stable Diffusion 以開放權重釋出。圖像生成離開等待名單，進到個人電腦與無數衍生產品。版權、創作者生計，以及「什麼算一張圖」，同時被撕開。",
    source: "CompVis，Stable Diffusion 公開釋出，2022年8月22日",
  },
  {
    id: "chatgpt",
    y: 2022,
    m: 11,
    d: 30,
    dateLabel: "2022年11月30日",
    name: "ChatGPT",
    chartLabel: "ChatGPT",
    domain: "language",
    reach: 25,
    capability: 18,
    infrastructure: 22,
    civilization: 25,
    anchor: true,
    labelPlace: "left",
    summary:
      "模型不是當時的研究極限，介面卻是。數週之內，寫作、搜尋、功課與草稿的預設做法被改掉。文明影響主要來自有多少人改了自己做事的方式，不單是榜單分數。",
    source: "OpenAI，ChatGPT，2022年11月30日",
  },
  {
    id: "sora",
    y: 2024,
    m: 2,
    d: 15,
    dateLabel: "2024年2月15日",
    name: "Sora 示範",
    chartLabel: "Sora",
    domain: "generative",
    reach: 18,
    capability: 16,
    infrastructure: 6,
    civilization: 12,
    anchor: false,
    summary:
      "OpenAI 以示範影片公布 Sora。多數人當時還用不到，但「一段文字換成一段還站得住的影片」被放上公共議程。影響先發生在預期與影像產業的焦慮。",
    source: "OpenAI，Sora 發表，2024年2月15日",
  },
  {
    id: "nobel",
    y: 2024,
    m: 10,
    d: 8,
    dateLabel: "2024年10月8日",
    name: "諾貝爾承認 AI",
    chartLabel: "諾貝爾",
    domain: "science",
    reach: 18,
    capability: 2,
    infrastructure: 8,
    civilization: 20,
    anchor: false,
    summary:
      "物理獎給了霍普菲爾德與辛頓；次日化學獎的一半給了哈薩比斯與江珀的蛋白質結構預測。這不是新能力，是科學正典把已經發生的事寫進去。制度承認會改經費、教育，以及什麼算正經科學。",
    source: "諾貝爾物理獎 2024年10月8日；化學獎 10月9日",
  },
  {
    id: "computer-use",
    y: 2024,
    m: 10,
    d: 22,
    dateLabel: "2024年10月22日",
    name: "Claude 電腦操作",
    chartLabel: "電腦操作",
    domain: "agents",
    reach: 10,
    capability: 18,
    infrastructure: 12,
    civilization: 16,
    anchor: false,
    summary:
      "Claude 3.5 Sonnet 以公開測試提供電腦操作：看螢幕、移動游標、點擊、打字。它仍慢、仍會出錯，卻是前沿模型第一次以人使用電腦的方式開放給開發者。",
    source: "Anthropic，computer use 公開測試，2024年10月22日",
  },
  {
    id: "operator",
    y: 2025,
    m: 1,
    d: 23,
    dateLabel: "2025年1月23日",
    name: "Operator",
    chartLabel: "Operator",
    domain: "agents",
    reach: 14,
    capability: 18,
    infrastructure: 12,
    civilization: 18,
    anchor: false,
    summary:
      "OpenAI 向美國 Pro 用戶推出 Operator：電腦使用代理人在自己的瀏覽器裡點、打、捲動。它仍是研究預覽，地區有限。一個月後 Claude Code 把「交出去直到做完」做成寫程式的人會天天用的外殼。Operator 是能動手的預覽，不是那第二層本身。",
    source: "OpenAI，Introducing Operator，2025年1月23日",
  },
  {
    id: "grokbot",
    y: 2026,
    m: 8,
    d: 11,
    dateLabel: "2026年8月11日",
    name: "Grok Bot 公開測試",
    chartLabel: "Grok Bot",
    domain: "agents",
    reach: 20,
    capability: 14,
    infrastructure: 14,
    civilization: 18,
    anchor: true,
    labelPlace: "below",
    summary:
      "Grok Bot 從內部原型開放為公開測試。程式工作裡，把任務交出去的那層在 2025 年 2 月就有了。這裡是同一層走到程式以外：跨工具把任務做完，而不只是回答。到 2026 年 12 月它仍早期。分數不再把「工作可以交出去」算成這一天才出現。",
    source: "xAI，Grok Bot 公開測試，2026年8月11日",
  },
  {
    id: "harness",
    y: 2025,
    m: 2,
    d: 24,
    dateLabel: "2025年2月24日",
    name: "Harness",
    chartLabel: "Harness",
    domain: "agents",
    reach: 16,
    capability: 14,
    infrastructure: 20,
    civilization: 18,
    anchor: true,
    summary:
      "ChatGPT 之後，人使用 AI 做事的第二層。模型仍只吐文字；包在外面的迴圈去讀檔、改檔、跑指令，直到這件工作做完。Claude Code 這天以研究預覽開放。當時還不常叫 Harness。",
    source: "Anthropic，Claude Code 研究預覽，2025年2月24日，與 Claude 3.7 Sonnet 同一天。",
    lesson: [
      "第一層是聊天：人問，模型答，人再決定要不要拿去用。Copilot 仍是這一層的近親，人在寫，模型補上下一行。第二層是把目標交出去。模型提出要做的事，外殼才去執行，再把結果送回，直到做完或被停下。這層後來被叫做 Harness：迴圈、工具、權限、上下文。",
      "點放在 2025 年 2 月 24 日，因為這是這層軟體開始被拿來做日常程式工作的日子，不是這個詞流行的日子。名字要到 2025 年 9 月，Anthropic 把 Claude Code SDK 改成 Agent SDK，正式文字才寫 agent harness。2026 年這個詞才變常用。Codex 的終端版在 2025 年 4 月跟上，是另一套外殼。",
      "12 月 7 日的 Coding Agent Index 只是事後測量：同一顆 GLM-5.3-Flash，Claude Code 38.9、Codex 27.8，差 11 分。GPT-6 Luna 則是 Codex 最高。沒有一套外殼對所有模型都最好。所以分數不該只記在模型上。",
      "觸及只有 16，因為打開它的是寫程式的人，不是所有會開聊天窗的人。能力 14，機器沒有新學會一門學問，新的是使用方式。鎖定 20，是因為後來的 Codex、Cursor、Antigravity 都站在「模型加外殼」上，外殼卻可以換。後果 18，低於 ChatGPT：改的是一種職業的工作單位，不是所有人的起點。若大多數知識工作也改成這樣開始，那仍是 2027 的預測。",
      "怎麼反駁：若 Claude Code 之後，多數程式工作仍是人在編輯器裡逐行接受建議，這一格就只是一個終端產品，不該高過 Copilot。",
    ],
    readings: [
      {
        title: "Claude Code 的公開沿革（研究預覽 2025年2月24日）",
        href: "https://www.taskade.com/blog/claude-code-history",
        note: "研究預覽與 Claude 3.7 Sonnet 同一天。一般可用是 2025 年 5 月 22 日。用它對日期，不把它當唯一出處。",
      },
      {
        title: "同一模型、十四種 Harness（2026年12月7日讀數）",
        href: "https://benchgen.com/blog/coding-agent-harness-benchmark-2026",
        note: "Artificial Analysis Coding Agent Index v2.1。外殼可以讓同一顆模型差 11 分，這是後到的證據，不是出現的日期。",
      },
    ],
  },
  {
    id: "agents-daily",
    y: 2027,
    m: 6,
    d: 1,
    dateLabel: "2027年中（預測）",
    name: "代理人成為工作起點",
    chartLabel: "工作起點",
    domain: "agents",
    reach: 22,
    capability: 18,
    infrastructure: 20,
    civilization: 22,
    anchor: true,
    forecast: true,
    confidence: "高",
    summary:
      "若多數知識工作從交出去開始，而不是從空白文件或搜尋框開始，使用方式會再改一次。程式工作在 2025 年已經這樣。這一格是那一層若走出程式。",
    source: "情節，不是已公布的產品時程。出處用來對照現況，不替 2027 背書。",
    lesson: [
      "這一格問的不是「有沒有 Harness」。寫程式的人從 2025 年 2 月就能把一件工作交出去。這一格問的是知識工作的起點有沒有換掉：多數人是否不再從空白文件、收件匣或搜尋框開始。",
      "已經看得到的證據，和「已經發生」差很遠。Anthropic 用 Claude 的真實對話做經濟指數：使用集中在寫程式和技術寫作，而且多數仍是人機一起做，不是把整件事交出去。2026 年 12 月，GPT-6.3 可以在一次請求裡做上數小時、有時超過一天；那表示一次執行可以長過人的注視，不表示工作的起點已經換掉。到 12 月，公開測試的代理人仍是早期。信心高，高在方向看得到；2027 只是這條線若走完的位置。",
      "分數這樣拆：觸及高，是因為「若發生」時用的人會很多，而且會鋪開的多半不是最貴的那一端。2026 年 12 月的智力指數上，最高分每題 32.63 美元，少 1 分的旗艦 8.06 美元，54 分的 Sol 是 1.14 美元。觸及若發生，走的是後面這種價錢。能力沒有給滿，因為跨工具把事情做完，在 2025–2026 已經開始，不是全新的一類。鎖定高，是工作流一旦改了起點，就很難退回空白文件。後果高，是勞動過程改了，不是因為多了一個更會聊天的模型。",
      "怎麼反駁：若接下來代理人仍是側邊欄，打開才用，這一格就不該算發生，也不該事後把分數補上。",
    ],
    readings: [
      {
        title: "Stanford HAI，2025 AI Index",
        href: "https://hai.stanford.edu/ai-index/2025-ai-index-report",
        note: "史丹佛以數據整理能力、採用與社會影響。看趨勢，不看口號。",
      },
      {
        title: "Anthropic Economic Index（2025）",
        href: "https://www.anthropic.com/news/the-anthropic-economic-index",
        note: "用真實對話看 AI 現在做哪些工作。目前偏協作，還不是把工作交出去。",
      },
      {
        title: "Artificial Analysis，智力指數 v5.1（2026年12月19日）",
        href: "https://artificialanalysis.ai/articles/artificial-analysis-intelligence-index-v5-1",
        note: "同一份考卷上，最高分和少一分的旗艦，每題成本可以差四倍。用來看什麼價錢才有機會鋪開，不替 2027 背書。",
      },
    ],
  },
  {
    id: "score-as-credential",
    y: 2028,
    m: 3,
    d: 1,
    dateLabel: "2028年（預測）",
    name: "排名被當成資格",
    chartLabel: "排名當資格",
    domain: "agents",
    reach: 16,
    capability: 4,
    infrastructure: 12,
    civilization: 16,
    anchor: false,
    forecast: true,
    confidence: "中",
    summary:
      "若採購、聘用或規定開始引用一份會換的排名，資格會先被一個站不穩的數字卡住。這不是模型變強，是數字被拿去當證明。",
    source: "情節。2026 年 12 月看得到考卷在換，看不到哪一條規定已經這樣寫。",
    lesson: [
      "2026 年 10 月智力指數換成 v5，12 月 19 日再換成 v5.1。同一批模型平均少了約 3 分，冠軍從 65 記成 62。考卷換了，不是模型退步。若有人把這個落差讀成「變弱了」，他讀的是尺子，不是能力。",
      "這一格問的是下一步：採購、聘用或規定若寫進「指數高於某分」，資格就綁在一份幾週會改的考卷上。今天還止於有人會誤讀。若發生，指的是那個數字開始決定誰能交差、誰能得標。",
      "分數故意不高。能力只有 4，因為機器沒有新學會一種事。鎖定只有 12，因為尺子自己在動，反而不容易鎖死在一個舊分數上；會留下的是「用當下的排名做決定」這個習慣。後果 16，低於後面的制度改寫：被搞混的是證明，還不是學校、證照和事務所的分工。總分 48，就是要讓它矮一截。",
      "沒有另立「開放權重會永遠落後」。換一次考卷後，開放權重的最高分仍落後冠軍約 19 分，這只說明差距這一次沒縮小，不夠當成未來的一格。",
      "怎麼反駁：若排名始終只是愛好者的表，沒有進採購和聘用，這一格就不算發生。",
    ],
    readings: [
      {
        title: "Artificial Analysis，智力指數 v5.1（2026年12月19日）",
        href: "https://artificialanalysis.ai/articles/artificial-analysis-intelligence-index-v5-1",
        note: "寫明分數平均下降，是因為換了 FrontierPhysics，前三名的次序沒有換。",
      },
      {
        title: "Artificial Analysis，智力指數 v5（2026年10月27日）",
        href: "https://artificialanalysis.ai/articles/artificial-analysis-intelligence-index-v5",
        note: "兩個月前的上一次換卷。用來說明尺子移動已經不是單次意外。",
      },
    ],
  },
  {
    id: "science-loop",
    y: 2028,
    m: 9,
    d: 1,
    dateLabel: "2028年（預測）",
    name: "科學發現的合作者",
    chartLabel: "科學合作",
    domain: "science",
    reach: 14,
    capability: 23,
    infrastructure: 20,
    civilization: 24,
    anchor: false,
    forecast: true,
    confidence: "中",
    summary:
      "若多個學科裡，系統能提出假設、設計實驗，再把結果收回來，科學發現的節奏會改。AlphaFold 解決的是結構；這一格說的是發現本身變成常規合作。",
    source: "情節，不是已公布的產品時程。年份是粗的。",
    lesson: [
      "AlphaFold 把「一個蛋白質長什麼樣」從實驗瓶頸變成可查。這一格更進一步：假設、實驗設計、結果收回來、下一個假設，若在多個學科變成常規合作，發現的節奏才算改掉。只做文獻摘要或作圖，不夠。",
      "2023 年《自然》的綜述把 AI 放進科學流程的每一步，也寫明還沒走完的部分。2025 年 Google 的 AI co-scientist，以及 2026 年發表在《自然》的後續，是多個代理人互相辯仮説、再送到實驗室檢驗的早期例子。那是工具進了實驗室，不是科學已經改由機器主持。2026 年 12 月的新考卷加了 FrontierPhysics：最高分大約答對三成五，領先的開放權重大約 5%。新的物理題還大量不會，所以這一格的年份不往前移，能力也不補到滿。",
      "信心中等，因為方法已有論文和實驗，研究制度還沒換。能力給得高，是新學會「提出可檢驗的假設」。觸及故意不高，因為用得到的仍是少數實驗室。",
      "怎麼反駁：若它停在搜尋文獻，沒有把新假設送進實驗並改下一輪，這一格就不算。",
    ],
    readings: [
      {
        title: "Wang 等，《自然》2023：AI 時代的科學發現",
        href: "https://www.nature.com/articles/s41586-023-06221-2",
        note: "綜述 AI 在假設、實驗與資料裡各自走到哪，以及還沒走到的地方。",
      },
      {
        title: "Google Research，AI co-scientist（2025）",
        href: "https://research.google/blog/accelerating-scientific-breakthroughs-with-an-ai-co-scientist",
        note: "多代理人產生假設，並在藥物與抗藥性題目上做過實驗室檢驗。是例子，不是常規。",
      },
      {
        title: "Artificial Analysis，智力指數 v5.1（2026年12月19日）",
        href: "https://artificialanalysis.ai/articles/artificial-analysis-intelligence-index-v5-1",
        note: "FrontierPhysics 上，GPT-6.3 Astra 最高力度約 35%，領先的開放權重約 5%。是新題的答對率，不是發現已經變成常規。",
      },
    ],
  },
  {
    id: "general-learn",
    y: 2030,
    m: 6,
    d: 1,
    dateLabel: "2030年（預測）",
    name: "通用學習系統",
    chartLabel: "通用學習？",
    domain: "language",
    reach: 20,
    capability: 25,
    infrastructure: 24,
    civilization: 25,
    anchor: true,
    labelPlace: "left",
    forecast: true,
    confidence: "低",
    summary:
      "「能學會任何熟練的人學得會的新領域」若被做出來，影響會高過聊天介面。2030 只是實驗室公開時程裡常被提到的窗口，不是承諾。",
    source: "情節。信心低在年份與定義，不在「若發生會很大」。",
    lesson: [
      "這裡的定義很窄：系統能學會一個熟練的人學得會的新領域，而不是同一張考卷再高幾分。聊天變強、程式變強，都還不是這一格。",
      "2030 不是測量出來的。它是實驗室公開說法裡常出現的窗口。國際 AI 安全報告由 Bengio 主持，三十多國與聯合國、OECD、歐盟提名專家，整理的是通用系統現在做得到什麼、風險證據到哪，不替任何一家的年份背書。報告能當對照，不能當成行程表。2026 年 12 月指數的頂端只差 1 到 3 分，開放權重仍落後約 19 分。那是同一種模型的差距，不是「學會任何新領域」已經近了，所以不因這張表把年份拉前，也不另立一格說差距會永遠在。",
      "四項都高，是因為這個定義本身就是斷裂：用法會跟著走，後面的系統與制度都會站上去。若你認為這個定義只是口號，正確的反對是整格拿掉，不是把總分平均調低。",
    ],
    readings: [
      {
        title: "International AI Safety Report（2025、2026）",
        href: "https://internationalaisafetyreport.org/publications",
        note: "Bengio 主持，百餘位專家執筆。寫能力與風險的證據，不寫某年一定達成。",
      },
      {
        title: "2025 年報告全文（arXiv）",
        href: "https://arxiv.org/abs/2501.17805",
        note: "同一份報告的公開文本，方便查它實際寫了什麼、沒寫什麼。",
      },
    ],
  },
  {
    id: "institutions",
    y: 2032,
    m: 6,
    d: 1,
    dateLabel: "2032年（預測）",
    name: "專業制度改寫",
    chartLabel: "制度改寫",
    domain: "agents",
    reach: 20,
    capability: 10,
    infrastructure: 16,
    civilization: 24,
    anchor: false,
    forecast: true,
    confidence: "低",
    summary:
      "若代理人做掉大量例行的認知工作，學校、證照、事務所與公司的分工會被迫改。這不是新模型，是制度跟上。",
    source: "情節。年份比技術節點更軟。",
    lesson: [
      "這一格沒有新模型。它問的是學校、證照、事務所和公司的分工，會不會因為例行的認知工作被做掉而改寫。工具換了、證書和組織還在，就不算。",
      "國際貨幣基金 2024 年的研究：先進經濟體因為工作偏認知，會更早感受到；暴露於 AI 不等於失業，和人互補時收入可以上升。Autor 在 NBER 的論點不是預言，而是一種可能：若 AI 把專家的判斷交到更多人手上，中階工作可以被重建；若判斷權更集中，制度會往另一邊改。兩種方向都算改寫。",
      "能力項故意低：制度改寫不需要機器再學會一種新技能。後果高，因為改的是誰有資格做決定。更早的「排名當資格」只處理證明被一個會換的數字卡住；這一格是工作本身改了之後，學校和證照才改。信心低，低在哪一年，不低在這件事一旦發生就很大。",
    ],
    readings: [
      {
        title: "IMF：生成式 AI 與工作的未來（2024）",
        href: "https://www.imf.org/en/Publications/staff-discussion-notes/Issues/2024/01/14/Gen-AI-Artificial-Intelligence-and-the-Future-of-Work-542379",
        note: "先進經濟體暴露較高。暴露不是失業名單，互補時收入也可以上升。",
      },
      {
        title: "David Autor，NBER 32140（2024）",
        href: "https://www.nber.org/papers/w32140",
        note: "論點是 AI 有可能把專業判斷擴到更多工作者。作者寫明這不是預測。",
      },
    ],
  },
  {
    id: "embodied",
    y: 2035,
    m: 6,
    d: 1,
    dateLabel: "2035年（預測）",
    name: "日常機器人",
    chartLabel: "日常機器人",
    domain: "agents",
    reach: 16,
    capability: 20,
    infrastructure: 14,
    civilization: 20,
    anchor: true,
    labelPlace: "below",
    forecast: true,
    confidence: "低",
    summary:
      "倉庫裡的機器人已經有了。這一格是通用的身體：家庭與一般工廠裡，機器能在沒有為每個動作寫腳本的情況下做事。",
    source: "情節。硬體週期比模型發布慢，年份的信心低。",
    lesson: [
      "倉庫和產線上的機器人已經在做事，而且多半是為每個動作寫好的。這一格是通用的身體：家裡和一般工廠裡，沒有為每個動作寫腳本也能做。演示影片不算。",
      "Open X-Embodiment 集合二十一個機構、二十二種機器人的操作數據，想訓練能跨機器遷移的策略。它說明研究方向是「一個政策、很多身體」，也說明現在仍主要在實驗室的操作任務，不是家庭。機器人基礎模型的綜述把缺口寫清楚：感知和規劃進步了，數據、安全與可靠度還沒有。2026 年 12 月，旗艦模型開始直接接收聲音和動作。那是聊天裡的感知，不是家裡一台沒有腳本的身體，所以不把這一格的分數往上加。",
      "後果低於通用學習：身體若可靠，改的是體力勞動的現場，不會自動改寫知識制度。觸及留在中間，是因為離開實驗室之前，用到的人不會多。",
    ],
    readings: [
      {
        title: "Open X-Embodiment（arXiv:2310.08864）",
        href: "https://arxiv.org/abs/2310.08864",
        note: "跨二十二種機器人的操作數據與 RT-X。實驗室裡的通用，不是家用機器人已經普及。",
      },
      {
        title: "Foundation Models in Robotics（arXiv:2312.07843）",
        href: "https://arxiv.org/abs/2312.07843",
        note: "綜述基礎模型進機器人的進展，以及數據、安全、即時控制這些還沒解的部分。",
      },
    ],
  },
];

export function impactOf(m: Milestone): number {
  return m.reach + m.capability + m.infrastructure + m.civilization;
}

export function yearOf(m: Milestone): number {
  const start = Date.UTC(m.y, 0, 1);
  const end = Date.UTC(m.y + 1, 0, 1);
  const t = Date.UTC(m.y, m.m - 1, m.d);
  return m.y + (t - start) / (end - start);
}

/** 2026-12-24，非閏年的第 358 天。 */
export const TODAY_YEAR = 2026 + 357 / 365;

export const YEAR_MIN = 1943;
export const YEAR_MAX = 2036;

for (const m of milestones) {
  for (const n of [m.reach, m.capability, m.infrastructure, m.civilization]) {
    if (n < 0 || n > 25 || !Number.isInteger(n)) {
      throw new Error(`bad score on ${m.id}`);
    }
  }
  if (impactOf(m) > 100) throw new Error(`impact overflow ${m.id}`);
  if (m.forecast && !m.confidence) throw new Error(`forecast needs confidence ${m.id}`);
  if (m.forecast && (!m.lesson?.length || !m.readings?.length)) {
    throw new Error(`forecast needs a lesson ${m.id}`);
  }
}
