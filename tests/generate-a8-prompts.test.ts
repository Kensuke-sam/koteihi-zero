import { mkdtemp, readFile, rm } from "node:fs/promises";
import os from "node:os";
import path from "node:path";
import { describe, expect, it } from "vitest";
import {
  buildInternalLinkThemes,
  extractPromptTemplateFromMarkdown,
  generateA8PromptArtifacts,
  readProgramRecordsFromXlsx,
  renderProgramPrompt,
  sortProgramRecords,
  type ProgramRecord,
} from "../tools/scripts/lib/a8-prompt-generator";

function createProgram(overrides: Partial<ProgramRecord>): ProgramRecord {
  return {
    no: 1,
    category: "通信回線",
    advertiser: "テスト広告主",
    programName: "テスト案件",
    reward: "1,000円",
    epcRaw: "10.00",
    epc: 10,
    approvalRateRaw: "50.00%",
    approvalRate: 50,
    priority: "A",
    articleCandidate: "○",
    ...overrides,
  };
}

describe("A8 prompt generator", () => {
  it("reads required columns from xlsx and returns 23 programs", async () => {
    const sourcePath = path.resolve(process.cwd(), "docs/a8-approved-programs.xlsx");

    const programs = await readProgramRecordsFromXlsx(sourcePath);

    expect(programs).toHaveLength(23);
    expect(programs[0]).toEqual(
      expect.objectContaining({
        category: expect.any(String),
        advertiser: expect.any(String),
        programName: expect.any(String),
        reward: expect.any(String),
        priority: expect.stringMatching(/^[SABC]$/),
      }),
    );
  });

  it("sorts by priority, EPC desc, then approval rate desc with nulls last", () => {
    const sample: ProgramRecord[] = [
      createProgram({ programName: "s-null", priority: "S", epcRaw: "-", epc: null, approvalRateRaw: "90%", approvalRate: 90 }),
      createProgram({ programName: "s-epc-10-rate-20", priority: "S", epcRaw: "10", epc: 10, approvalRateRaw: "20%", approvalRate: 20 }),
      createProgram({ programName: "s-epc-10-rate-80", priority: "S", epcRaw: "10", epc: 10, approvalRateRaw: "80%", approvalRate: 80 }),
      createProgram({ programName: "a-epc-999", priority: "A", epcRaw: "999", epc: 999, approvalRateRaw: "99%", approvalRate: 99 }),
    ];

    const sorted = sortProgramRecords(sample).map((item) => item.programName);

    expect(sorted).toEqual([
      "s-epc-10-rate-80",
      "s-epc-10-rate-20",
      "s-null",
      "a-epc-999",
    ]);
  });

  it("builds 2-3 internal link themes including cross-category guidance", () => {
    const links = buildInternalLinkThemes(
      createProgram({
        category: "通信回線",
        programName: "GMOとくとくBB ドコモ光",
      }),
    );

    expect(links.length).toBeGreaterThanOrEqual(2);
    expect(links.length).toBeLessThanOrEqual(3);
    expect(links.some((link) => link.includes("電力"))).toBe(true);
  });

  it("renders prompt with required notes and CTA marker", async () => {
    const templatePath = path.resolve(
      process.cwd(),
      "tools/prompts/a8-article-generation.md",
    );
    const templateMarkdown = await readFile(templatePath, "utf8");
    const templatePrompt = extractPromptTemplateFromMarkdown(templateMarkdown);

    const links = [
      "一人暮らしの回線比較（ドコモ光 / GMO光アクセス / WiMAX）",
      "通信費を下げた次にやる電力会社乗り換え（ドコモでんき / アルカナエナジー）",
    ];

    const prompt = renderProgramPrompt(
      createProgram({
        category: "通信回線",
        advertiser: "GMOインターネット",
        programName: "GMOとくとくBB ドコモ光",
        reward: "9,000〜13,000円",
        approvalRateRaw: "61.55%",
      }),
      templatePrompt,
      links,
    );

    expect(prompt).toContain("- 案件名: GMOとくとくBB ドコモ光");
    expect(prompt).toContain("- 広告主: GMOインターネット");
    expect(prompt).toContain("- 成果報酬: 9,000〜13,000円");
    expect(prompt).toContain("PR");
    expect(prompt).toContain("薬機法・景表法");
    expect(prompt).toContain("※2026年4月時点の情報です");
    expect(prompt).toContain("[CTA]");
    expect(prompt).toContain(links[0]);
  });

  it("generates index and prompt markdown files in dated directory", async () => {
    const tempDir = await mkdtemp(path.join(os.tmpdir(), "a8-prompts-"));

    try {
      const result = await generateA8PromptArtifacts({
        sourcePath: path.resolve(process.cwd(), "docs/a8-approved-programs.xlsx"),
        templatePath: path.resolve(
          process.cwd(),
          "tools/prompts/a8-article-generation.md",
        ),
        outputRoot: tempDir,
        priorities: ["S"],
        limit: 2,
        generatedDate: "2026-04-02",
      });

      expect(result.outputDir).toBe(path.resolve(tempDir, "20260402"));
      expect(result.artifacts).toHaveLength(2);

      const index = await readFile(result.indexPath, "utf8");
      expect(index).toContain("対象件数: 2件");

      for (const artifact of result.artifacts) {
        const content = await readFile(artifact.filePath, "utf8");
        expect(content).toContain("## Claude投入用プロンプト");
        expect(content).toContain("## 内部リンク候補（自動提案）");
      }
    } finally {
      await rm(tempDir, { recursive: true, force: true });
    }
  });
});
