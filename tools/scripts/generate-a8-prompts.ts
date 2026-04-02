import path from "node:path";
import { pathToFileURL } from "node:url";
import {
  generateA8PromptArtifacts,
  type ProgramPriority,
} from "./lib/a8-prompt-generator";

type CliOptions = {
  source: string;
  template: string;
  output: string;
  priorities: ProgramPriority[];
  limit?: number;
};

const DEFAULT_SOURCE = "docs/a8-approved-programs.xlsx";
const DEFAULT_TEMPLATE = "tools/prompts/a8-article-generation.md";
const DEFAULT_OUTPUT = "tools/generated/a8-prompts";
const ALL_PRIORITIES: ProgramPriority[] = ["S", "A", "B", "C"];

function printHelp() {
  console.log(`Usage: npm run generate:a8-prompts -- [options]

Options:
  --source <path>       xlsx source path (default: ${DEFAULT_SOURCE})
  --template <path>     markdown template path (default: ${DEFAULT_TEMPLATE})
  --output <path>       output root path (default: ${DEFAULT_OUTPUT})
  --priorities <list>   comma separated priorities (S,A,B,C)
  --limit <number>      max number of programs to generate
  --help                show this help
`);
}

function parsePriorities(raw: string): ProgramPriority[] {
  const values = raw
    .split(",")
    .map((value) => value.trim().toUpperCase())
    .filter(Boolean);

  if (values.length === 0) {
    throw new Error("--priorities requires at least one value.");
  }

  const normalized = Array.from(new Set(values));

  for (const value of normalized) {
    if (!ALL_PRIORITIES.includes(value as ProgramPriority)) {
      throw new Error(`Unknown priority: ${value}`);
    }
  }

  return normalized as ProgramPriority[];
}

function parseArgs(argv: string[]): CliOptions {
  const options: CliOptions = {
    source: DEFAULT_SOURCE,
    template: DEFAULT_TEMPLATE,
    output: DEFAULT_OUTPUT,
    priorities: ALL_PRIORITIES,
  };

  for (let index = 0; index < argv.length; index += 1) {
    const arg = argv[index];

    if (arg === "--help" || arg === "-h") {
      printHelp();
      process.exit(0);
    }

    if (arg === "--source") {
      const value = argv[index + 1];
      if (!value) {
        throw new Error("--source requires a path value.");
      }
      options.source = value;
      index += 1;
      continue;
    }

    if (arg.startsWith("--source=")) {
      options.source = arg.slice("--source=".length);
      continue;
    }

    if (arg === "--template") {
      const value = argv[index + 1];
      if (!value) {
        throw new Error("--template requires a path value.");
      }
      options.template = value;
      index += 1;
      continue;
    }

    if (arg.startsWith("--template=")) {
      options.template = arg.slice("--template=".length);
      continue;
    }

    if (arg === "--output") {
      const value = argv[index + 1];
      if (!value) {
        throw new Error("--output requires a path value.");
      }
      options.output = value;
      index += 1;
      continue;
    }

    if (arg.startsWith("--output=")) {
      options.output = arg.slice("--output=".length);
      continue;
    }

    if (arg === "--priorities") {
      const value = argv[index + 1];
      if (!value) {
        throw new Error("--priorities requires values.");
      }
      options.priorities = parsePriorities(value);
      index += 1;
      continue;
    }

    if (arg.startsWith("--priorities=")) {
      options.priorities = parsePriorities(arg.slice("--priorities=".length));
      continue;
    }

    if (arg === "--limit") {
      const value = argv[index + 1];
      if (!value) {
        throw new Error("--limit requires a numeric value.");
      }

      const parsed = Number.parseInt(value, 10);
      if (!Number.isFinite(parsed) || parsed <= 0) {
        throw new Error("--limit must be a positive integer.");
      }

      options.limit = parsed;
      index += 1;
      continue;
    }

    if (arg.startsWith("--limit=")) {
      const value = arg.slice("--limit=".length);
      const parsed = Number.parseInt(value, 10);
      if (!Number.isFinite(parsed) || parsed <= 0) {
        throw new Error("--limit must be a positive integer.");
      }

      options.limit = parsed;
      continue;
    }

    throw new Error(`Unknown argument: ${arg}`);
  }

  return options;
}

export async function runCli(argv: string[]) {
  const parsed = parseArgs(argv);

  const result = await generateA8PromptArtifacts({
    sourcePath: path.resolve(process.cwd(), parsed.source),
    templatePath: path.resolve(process.cwd(), parsed.template),
    outputRoot: path.resolve(process.cwd(), parsed.output),
    priorities: parsed.priorities,
    limit: parsed.limit,
  });

  console.log(`Generated ${result.artifacts.length} prompts.`);
  console.log(`Output directory: ${result.outputDir}`);
  console.log(`Index: ${result.indexPath}`);
}

if (import.meta.url === pathToFileURL(process.argv[1] ?? "").href) {
  void runCli(process.argv.slice(2)).catch((error: unknown) => {
    console.error("A8 prompt generation failed.");
    console.error(error);
    process.exit(1);
  });
}
