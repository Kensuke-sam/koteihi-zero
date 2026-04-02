import { writeFile } from "node:fs/promises";
import path from "node:path";
import { buildFreshnessRows, type FreshnessRow } from "@/lib/content-freshness";
import { posts } from "@/lib/posts";

type Options = {
  referenceDate: string;
  failOnOverdue: boolean;
  outputPath?: string;
};

const TOKYO_TIMEZONE = "Asia/Tokyo";
const DUE_SOON_DAYS = 7;

function parseArgs(argv: string[]): Options {
  const options: Options = {
    referenceDate: getTodayInTokyo(),
    failOnOverdue: false,
  };

  for (let index = 0; index < argv.length; index += 1) {
    const arg = argv[index];

    if (arg === "--fail-on-overdue") {
      options.failOnOverdue = true;
      continue;
    }

    if (arg === "--date") {
      options.referenceDate = argv[index + 1] ?? options.referenceDate;
      index += 1;
      continue;
    }

    if (arg.startsWith("--date=")) {
      options.referenceDate = arg.slice("--date=".length);
      continue;
    }

    if (arg === "--output") {
      options.outputPath = argv[index + 1];
      index += 1;
      continue;
    }

    if (arg.startsWith("--output=")) {
      options.outputPath = arg.slice("--output=".length);
    }
  }

  return options;
}

function getTodayInTokyo() {
  return new Intl.DateTimeFormat("en-CA", {
    timeZone: TOKYO_TIMEZONE,
    year: "numeric",
    month: "2-digit",
    day: "2-digit",
  }).format(new Date());
}

function formatStatus(row: FreshnessRow) {
  if (row.status === "overdue") {
    return `期限超過 ${Math.abs(row.daysUntilDue)}日`;
  }

  if (row.status === "due_soon") {
    return row.daysUntilDue === 0 ? "期限当日" : `あと${row.daysUntilDue}日`;
  }

  return `余裕あり ${row.daysUntilDue}日`;
}

function buildSection(title: string, rows: FreshnessRow[]) {
  if (rows.length === 0) {
    return `## ${title}\n\n該当なし\n`;
  }

  const lines = rows.map(
    (row) =>
      `| ${row.slug} | ${row.updatedAt} | ${row.refreshCycleDays} | ${row.nextReviewDate} | ${formatStatus(row)} |`,
  );

  return [
    `## ${title}`,
    "",
    "| slug | 最終更新 | 周期(日) | 次回見直し | 状態 |",
    "| --- | --- | ---: | --- | --- |",
    ...lines,
    "",
  ].join("\n");
}

function buildReport(referenceDate: string, rows: FreshnessRow[]) {
  const overdue = rows.filter((row) => row.status === "overdue");
  const dueSoon = rows.filter((row) => row.status === "due_soon");
  const fresh = rows.filter((row) => row.status === "fresh");

  return [
    "# Content Freshness Report",
    "",
    `- 基準日: ${referenceDate} (Asia/Tokyo)`,
    `- 期限超過: ${overdue.length}本`,
    `- 7日以内: ${dueSoon.length}本`,
    `- 余裕あり: ${fresh.length}本`,
    "",
    buildSection("期限超過", overdue),
    buildSection("7日以内", dueSoon),
    buildSection("余裕あり", fresh),
  ].join("\n");
}

async function main() {
  const options = parseArgs(process.argv.slice(2));
  const rows = buildFreshnessRows(posts, options.referenceDate, DUE_SOON_DAYS);
  const report = buildReport(options.referenceDate, rows);

  console.log(report);

  if (options.outputPath) {
    const outputPath = path.resolve(process.cwd(), options.outputPath);
    await writeFile(outputPath, report, "utf8");
  }

  if (options.failOnOverdue) {
    const overdueCount = rows.filter((row) => row.status === "overdue").length;
    if (overdueCount > 0) {
      console.error(`Found ${overdueCount} overdue posts.`);
      process.exit(1);
    }
  }
}

void main().catch((error: unknown) => {
  console.error("Freshness report generation failed.");
  console.error(error);
  process.exit(1);
});
