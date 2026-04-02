import { mkdir, readFile, writeFile } from "node:fs/promises";
import path from "node:path";
import { read, utils } from "xlsx";

export type ProgramPriority = "S" | "A" | "B" | "C";

export type ProgramRecord = {
  no: number | null;
  category: string;
  advertiser: string;
  programName: string;
  reward: string;
  epcRaw: string;
  epc: number | null;
  approvalRateRaw: string;
  approvalRate: number | null;
  priority: ProgramPriority;
  articleCandidate: string | null;
};

export type GenerationOptions = {
  sourcePath: string;
  templatePath: string;
  outputRoot: string;
  priorities?: ProgramPriority[];
  limit?: number;
  generatedDate?: string;
};

export type PromptArtifact = {
  program: ProgramRecord;
  fileName: string;
  filePath: string;
  internalLinkThemes: string[];
  prompt: string;
};

export type GenerationResult = {
  outputDir: string;
  indexPath: string;
  artifacts: PromptArtifact[];
};

type ColumnName =
  | "No."
  | "カテゴリ"
  | "広告主"
  | "プログラム名"
  | "成果報酬"
  | "EPC"
  | "確定率"
  | "収益優先度"
  | "記事化候補";

const COLUMN_NAMES: readonly ColumnName[] = [
  "No.",
  "カテゴリ",
  "広告主",
  "プログラム名",
  "成果報酬",
  "EPC",
  "確定率",
  "収益優先度",
  "記事化候補",
];

const PRIORITY_ORDER: Record<ProgramPriority, number> = {
  S: 0,
  A: 1,
  B: 2,
  C: 3,
};

const JAPAN_TIMEZONE = "Asia/Tokyo";

const CATEGORY_LINK_THEMES: Record<
  string,
  {
    same: string[];
    cross: string[];
  }
> = {
  通信回線: {
    same: [
      "一人暮らしの回線比較（ドコモ光 / GMO光アクセス / WiMAX）",
      "光回線と工事なし回線の使い分け（生活スタイル別）",
    ],
    cross: [
      "通信費を下げた次にやる電力会社乗り換え（ドコモでんき / アルカナエナジー）",
    ],
  },
  格安SIM: {
    same: [
      "格安SIM比較で月額を下げる手順（Y!mobile / DTI / BB.excite）",
      "格安SIMに乗り換える前に確認すべき3条件（速度・通話・データ量）",
    ],
    cross: ["スマホ代の次に効く固定費見直し（電力・ガス）"],
  },
  "電力・ガス": {
    same: [
      "電力会社乗り換え比較（ドコモでんき / アルカナエナジー）",
      "ガス代節約の始め方（ガス屋の窓口の使い方）",
    ],
    cross: ["電力・ガスの次に見る通信費見直し（光回線 / WiMAX）"],
  },
  "金融・投資": {
    same: [
      "NISA口座の選び方（ひふみ / DMM株）",
      "固定費改善後に始める投資の順番（クレカ導線→証券口座）",
    ],
    cross: ["支払い導線を整えるクレジットカード比較（エポス中心）"],
  },
  エンタメ: {
    same: [
      "サブスク費用の見直し基準（満足度と固定費のバランス）",
      "動画サービスを使い分けて月額課金を抑える方法",
    ],
    cross: ["エンタメ費の次に見直す通信費（回線・SIM）"],
  },
  Webサービス: {
    same: [
      "ポイントサイトの使い分けと注意点（アメフリ / ちょびリッチ）",
      "副収入系サービスを選ぶときの見極め基準",
    ],
    cross: ["Webサービス活用後に固定費を落とす通信・電力導線"],
  },
  その他: {
    same: ["固定費削減ピラー記事から始める全体最適ルート"],
    cross: ["通信費→電力・ガス→クレカの順で進める見直し導線"],
  },
};

const SPECIFIC_PROGRAM_THEMES: Array<{
  keywords: string[];
  theme: string;
}> = [
  {
    keywords: ["ドコモ光", "GMOとくとくBB"],
    theme: "ドコモ光をGMO経由で選ぶべきかを料金・特典で比較する",
  },
  {
    keywords: ["GMO光アクセス", "とくとくBB光"],
    theme: "GMO光アクセスの評判と向いている人を実例で整理する",
  },
  {
    keywords: ["WiMAX"],
    theme: "工事なしネット（WiMAX）が向いている人・向かない人",
  },
  {
    keywords: ["ガス屋の窓口"],
    theme: "ガス屋の窓口で電気・ガスをまとめて見直す手順",
  },
  {
    keywords: ["ドコモでんき"],
    theme: "ドコモユーザーが電気をまとめるときの判断基準",
  },
  {
    keywords: ["アルカナエナジー"],
    theme: "アルカナエナジーに乗り換える前に確認する料金条件",
  },
  {
    keywords: ["エポスカード"],
    theme: "大学生・若手社会人の最初の1枚としてエポスカードを選ぶ基準",
  },
  {
    keywords: ["ひふみ", "NISA"],
    theme: "NISA口座をひふみで始めるべき人の特徴と注意点",
  },
  {
    keywords: ["DMM 株", "DMM株"],
    theme: "DMM株（NISA対応）のメリットと他社比較",
  },
  {
    keywords: ["DMM FX"],
    theme: "DMM FXを始める前に押さえるリスク管理の基本",
  },
];

const REQUIRED_PROMPT_RULES = [
  {
    fragment: "PR」「広告",
    line: "「PR」「広告」表記の必要性を冒頭に注記として入れること",
  },
  {
    fragment: "薬機法・景表法",
    line: "薬機法・景表法に抵触しないよう、断定しすぎない表現も適宜使う",
  },
  {
    fragment: "※2026年4月時点の情報です",
    line: "料金は「※2026年4月時点の情報です」と注記する",
  },
];

function normalizeText(value: unknown): string {
  if (typeof value === "string") {
    return value.trim();
  }

  if (typeof value === "number") {
    return Number.isFinite(value) ? String(value) : "";
  }

  if (value === null || value === undefined) {
    return "";
  }

  return String(value).trim();
}

function parseNumericValue(raw: string): number | null {
  const normalized = raw.replaceAll(",", "").trim();

  if (normalized.length === 0 || normalized === "-") {
    return null;
  }

  const match = normalized.match(/-?\d+(?:\.\d+)?/);
  if (!match) {
    return null;
  }

  const parsed = Number(match[0]);
  return Number.isFinite(parsed) ? parsed : null;
}

function parsePriority(raw: string): ProgramPriority {
  const normalized = raw.trim().toUpperCase();

  if (normalized === "S" || normalized === "A" || normalized === "B" || normalized === "C") {
    return normalized;
  }

  throw new Error(`Unknown priority value: "${raw}"`);
}

function compareNullableDesc(a: number | null, b: number | null): number {
  if (a === null && b === null) {
    return 0;
  }

  if (a === null) {
    return 1;
  }

  if (b === null) {
    return -1;
  }

  return b - a;
}

function getTodayInTokyoIsoDate(reference = new Date()): string {
  return new Intl.DateTimeFormat("en-CA", {
    timeZone: JAPAN_TIMEZONE,
    year: "numeric",
    month: "2-digit",
    day: "2-digit",
  }).format(reference);
}

function toDateStamp(isoDate: string): string {
  if (!/^\d{4}-\d{2}-\d{2}$/.test(isoDate)) {
    throw new Error(`Invalid generatedDate format: "${isoDate}". Expected YYYY-MM-DD.`);
  }

  return isoDate.replaceAll("-", "");
}

function toSafeSlug(input: string): string {
  const base = input
    .normalize("NFKC")
    .toLowerCase()
    .replace(/[^\p{Letter}\p{Number}]+/gu, "-")
    .replace(/^-+|-+$/g, "");

  return base.length > 0 ? base : "program";
}

function replaceOrAppendLine(content: string, pattern: RegExp, line: string): string {
  if (pattern.test(content)) {
    return content.replace(pattern, line);
  }

  return `${content}\n${line}`;
}

function ensurePromptRules(prompt: string): string {
  let result = prompt.trimEnd();

  for (const rule of REQUIRED_PROMPT_RULES) {
    if (!result.includes(rule.fragment)) {
      result = `${result}\n- ${rule.line}`;
    }
  }

  if (!result.includes("[CTA]")) {
    if (result.includes("【CTA】")) {
      result = result.replace(/【CTA】/g, "【CTA】（[CTA]）");
    } else {
      result = `${result}\n- CTAは設置ポイントを [CTA] で明示する`;
    }
  }

  return result;
}

function getSpecificTheme(programName: string): string | undefined {
  return SPECIFIC_PROGRAM_THEMES.find((item) =>
    item.keywords.some((keyword) => programName.includes(keyword)),
  )?.theme;
}

export async function readProgramRecordsFromXlsx(
  sourcePath: string,
): Promise<ProgramRecord[]> {
  const sourceBuffer = await readFile(sourcePath);
  const workbook = read(sourceBuffer, {
    type: "buffer",
    raw: false,
    cellDates: false,
  });

  const firstSheetName = workbook.SheetNames[0];
  if (!firstSheetName) {
    throw new Error("Workbook has no sheets.");
  }

  const firstSheet = workbook.Sheets[firstSheetName];
  if (!firstSheet) {
    throw new Error(`Sheet "${firstSheetName}" was not found.`);
  }

  const matrix = utils.sheet_to_json<unknown[]>(firstSheet, {
    header: 1,
    raw: false,
    defval: "",
  });

  const headerRow = (matrix[0] ?? []).map((cell) => normalizeText(cell));
  const missingColumns = COLUMN_NAMES.filter((name) => !headerRow.includes(name));
  if (missingColumns.length > 0) {
    throw new Error(`Missing required columns: ${missingColumns.join(", ")}`);
  }

  const rows = utils.sheet_to_json<Record<ColumnName, unknown>>(firstSheet, {
    raw: false,
    defval: "",
  });

  const programs = rows
    .map((row, index) => {
      const category = normalizeText(row["カテゴリ"]);
      const advertiser = normalizeText(row["広告主"]);
      const programName = normalizeText(row["プログラム名"]);
      const reward = normalizeText(row["成果報酬"]);
      const epcRaw = normalizeText(row["EPC"]);
      const approvalRateRaw = normalizeText(row["確定率"]);
      const priorityRaw = normalizeText(row["収益優先度"]);
      const noRaw = normalizeText(row["No."]);

      const isEmptyRow =
        category.length === 0 &&
        advertiser.length === 0 &&
        programName.length === 0 &&
        reward.length === 0 &&
        epcRaw.length === 0 &&
        approvalRateRaw.length === 0 &&
        priorityRaw.length === 0;

      if (isEmptyRow) {
        return null;
      }

      if (!category || !advertiser || !programName || !reward || !priorityRaw) {
        throw new Error(
          `Row ${index + 2} has missing required values (カテゴリ/広告主/プログラム名/成果報酬/収益優先度).`,
        );
      }

      const no = noRaw.length > 0 ? Number.parseInt(noRaw, 10) : null;
      if (noRaw.length > 0 && Number.isNaN(no)) {
        throw new Error(`Row ${index + 2} has invalid No. value: "${noRaw}"`);
      }

      return {
        no: no && Number.isFinite(no) ? no : null,
        category,
        advertiser,
        programName,
        reward,
        epcRaw: epcRaw.length > 0 ? epcRaw : "-",
        epc: parseNumericValue(epcRaw),
        approvalRateRaw: approvalRateRaw.length > 0 ? approvalRateRaw : "-",
        approvalRate: parseNumericValue(approvalRateRaw),
        priority: parsePriority(priorityRaw),
        articleCandidate: normalizeText(row["記事化候補"]) || null,
      } satisfies ProgramRecord;
    })
    .filter((program): program is ProgramRecord => Boolean(program));

  return programs;
}

export function sortProgramRecords(programs: ProgramRecord[]): ProgramRecord[] {
  return programs
    .map((program, index) => ({ program, index }))
    .sort((left, right) => {
      const priorityDiff = PRIORITY_ORDER[left.program.priority] - PRIORITY_ORDER[right.program.priority];
      if (priorityDiff !== 0) {
        return priorityDiff;
      }

      const epcDiff = compareNullableDesc(left.program.epc, right.program.epc);
      if (epcDiff !== 0) {
        return epcDiff;
      }

      const rateDiff = compareNullableDesc(left.program.approvalRate, right.program.approvalRate);
      if (rateDiff !== 0) {
        return rateDiff;
      }

      const noLeft = left.program.no ?? Number.POSITIVE_INFINITY;
      const noRight = right.program.no ?? Number.POSITIVE_INFINITY;
      if (noLeft !== noRight) {
        return noLeft - noRight;
      }

      return left.index - right.index;
    })
    .map((item) => item.program);
}

export function buildInternalLinkThemes(program: ProgramRecord): string[] {
  const bucket = CATEGORY_LINK_THEMES[program.category] ?? {
    same: ["固定費削減まとめ記事（ピラー）"],
    cross: ["通信費・電力・クレカを順に見直す横断導線"],
  };

  const suggestions: string[] = [];
  const specificTheme = getSpecificTheme(program.programName);

  if (specificTheme) {
    suggestions.push(specificTheme);
  }

  if (bucket.same[0]) {
    suggestions.push(bucket.same[0]);
  }

  if (bucket.cross[0]) {
    suggestions.push(bucket.cross[0]);
  }

  if (bucket.same[1]) {
    suggestions.push(bucket.same[1]);
  }

  if (bucket.cross[1]) {
    suggestions.push(bucket.cross[1]);
  }

  const unique = Array.from(new Set(suggestions));

  if (unique.length < 2) {
    unique.push("固定費削減まとめ記事（ピラー）");
    unique.push("次に読むべき比較記事への導線");
  }

  return unique.slice(0, 3);
}

export function extractPromptTemplateFromMarkdown(templateMarkdown: string): string {
  const match = templateMarkdown.match(/##\s*プロンプト本体[\s\S]*?```(?:\w+)?\n([\s\S]*?)```/u);

  if (!match?.[1]) {
    throw new Error("Prompt body code block was not found in template markdown.");
  }

  return match[1].trim();
}

export function renderProgramPrompt(
  program: ProgramRecord,
  templatePromptBody: string,
  internalLinkThemes: string[],
): string {
  let prompt = templatePromptBody;

  prompt = replaceOrAppendLine(prompt, /^-\s*案件名:.*$/m, `- 案件名: ${program.programName}`);
  prompt = replaceOrAppendLine(prompt, /^-\s*広告主:.*$/m, `- 広告主: ${program.advertiser}`);
  prompt = replaceOrAppendLine(prompt, /^-\s*成果報酬:.*$/m, `- 成果報酬: ${program.reward}`);
  prompt = replaceOrAppendLine(
    prompt,
    /^-\s*確定率:.*$/m,
    `- 確定率: ${program.approvalRateRaw}`,
  );
  prompt = replaceOrAppendLine(prompt, /^-\s*カテゴリ:.*$/m, `- カテゴリ: ${program.category}`);

  prompt = ensurePromptRules(prompt);

  const internalLinkGuide = [
    "",
    "# 参考: この案件で優先する内部リンクテーマ",
    ...internalLinkThemes.map((theme, index) => `- 候補${index + 1}: ${theme}`),
    "- ⑤ 内部リンク候補では上記テーマに沿って提案すること",
  ].join("\n");

  return `${prompt}\n${internalLinkGuide}`.trim();
}

function buildArtifactMarkdown(
  generatedDate: string,
  artifact: PromptArtifact,
  sourcePath: string,
  templatePath: string,
): string {
  const { program, prompt, internalLinkThemes } = artifact;

  return [
    `# ${program.programName}｜A8記事生成プロンプト`,
    "",
    `- 生成日: ${generatedDate}`,
    `- カテゴリ: ${program.category}`,
    `- 広告主: ${program.advertiser}`,
    `- 成果報酬: ${program.reward}`,
    `- EPC: ${program.epcRaw}`,
    `- 確定率: ${program.approvalRateRaw}`,
    `- 収益優先度: ${program.priority}`,
    `- ソース: ${sourcePath}`,
    `- テンプレート: ${templatePath}`,
    "",
    "## 内部リンク候補（自動提案）",
    ...internalLinkThemes.map((theme, index) => `${index + 1}. ${theme}`),
    "",
    "## Claude投入用プロンプト",
    "```txt",
    prompt,
    "```",
    "",
  ].join("\n");
}

function buildIndexMarkdown(
  generatedDate: string,
  sourcePath: string,
  templatePath: string,
  artifacts: PromptArtifact[],
): string {
  const priorityCounts = artifacts.reduce<Record<ProgramPriority, number>>(
    (accumulator, artifact) => {
      accumulator[artifact.program.priority] += 1;
      return accumulator;
    },
    { S: 0, A: 0, B: 0, C: 0 },
  );

  const prioritySummary = Object.entries(priorityCounts)
    .filter(([, count]) => count > 0)
    .map(([priority, count]) => `${priority}:${count}`)
    .join(" / ");

  const rows = artifacts.map(
    (artifact, index) =>
      `| ${index + 1} | ${artifact.program.priority} | ${artifact.program.programName} | ${artifact.program.category} | ${artifact.program.reward} | ${artifact.program.epcRaw} | ${artifact.program.approvalRateRaw} | [開く](./${artifact.fileName}) |`,
  );

  return [
    "# A8案件ベース記事生成プロンプト一覧",
    "",
    `- 生成日: ${generatedDate}`,
    `- ソース: ${sourcePath}`,
    `- テンプレート: ${templatePath}`,
    `- 対象件数: ${artifacts.length}件`,
    `- 優先度内訳: ${prioritySummary || "なし"}`,
    "",
    "## 生成キュー",
    "",
    "| # | 優先度 | 案件名 | カテゴリ | 報酬 | EPC | 確定率 | プロンプト |",
    "| ---: | :---: | --- | --- | --- | ---: | ---: | --- |",
    ...rows,
    "",
  ].join("\n");
}

export async function generateA8PromptArtifacts(
  options: GenerationOptions,
): Promise<GenerationResult> {
  const generatedDate = options.generatedDate ?? getTodayInTokyoIsoDate();
  const dateStamp = toDateStamp(generatedDate);
  const outputDir = path.resolve(options.outputRoot, dateStamp);

  const [templateMarkdown, programs] = await Promise.all([
    readFile(options.templatePath, "utf8"),
    readProgramRecordsFromXlsx(options.sourcePath),
  ]);

  const templatePromptBody = extractPromptTemplateFromMarkdown(templateMarkdown);

  const allowedPriorities = new Set(options.priorities ?? ["S", "A", "B", "C"]);
  const sortedPrograms = sortProgramRecords(programs).filter((program) =>
    allowedPriorities.has(program.priority),
  );

  const limitedPrograms =
    options.limit && options.limit > 0
      ? sortedPrograms.slice(0, options.limit)
      : sortedPrograms;

  await mkdir(outputDir, { recursive: true });

  const artifacts: PromptArtifact[] = [];

  for (const [index, program] of limitedPrograms.entries()) {
    const fileName = `${String(index + 1).padStart(2, "0")}-${toSafeSlug(program.programName)}.md`;
    const filePath = path.join(outputDir, fileName);
    const internalLinkThemes = buildInternalLinkThemes(program);
    const prompt = renderProgramPrompt(program, templatePromptBody, internalLinkThemes);

    const artifact: PromptArtifact = {
      program,
      fileName,
      filePath,
      internalLinkThemes,
      prompt,
    };

    const markdown = buildArtifactMarkdown(
      generatedDate,
      artifact,
      options.sourcePath,
      options.templatePath,
    );

    await writeFile(filePath, markdown, "utf8");
    artifacts.push(artifact);
  }

  const indexPath = path.join(outputDir, "index.md");
  const indexMarkdown = buildIndexMarkdown(
    generatedDate,
    options.sourcePath,
    options.templatePath,
    artifacts,
  );
  await writeFile(indexPath, indexMarkdown, "utf8");

  return {
    outputDir,
    indexPath,
    artifacts,
  };
}
