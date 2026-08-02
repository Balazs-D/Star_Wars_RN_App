import { MarkdownBlock } from "@/features/Readme/domain/types";

export const parseMarkdown = (markdown: string): MarkdownBlock[] => {
  const lines = markdown.split("\n");
  const blocks: MarkdownBlock[] = [];

  let inCodeBlock = false;
  let codeLines: string[] = [];

  const flushCodeBlock = () => {
    if (codeLines.length > 0) {
      blocks.push({
        type: "code",
        text: codeLines.join("\n"),
      });

      codeLines = [];
    }
  };

  for (const rawLine of lines) {
    const line = rawLine.trimEnd();
    const trimmed = line.trim();

    if (trimmed.startsWith("```")) {
      if (inCodeBlock) {
        flushCodeBlock();
      }

      inCodeBlock = !inCodeBlock;
      continue;
    }

    if (inCodeBlock) {
      codeLines.push(line);
      continue;
    }

    if (!trimmed) {
      continue;
    }

    if (trimmed.startsWith("# ")) {
      blocks.push({
        type: "h1",
        text: trimmed.slice(2).trim(),
      });
      continue;
    }

    if (trimmed.startsWith("## ")) {
      blocks.push({
        type: "h2",
        text: trimmed.slice(3).trim(),
      });
      continue;
    }

    if (trimmed.startsWith("- ")) {
      blocks.push({
        type: "li",
        text: trimmed.slice(2).trim(),
      });
      continue;
    }

    blocks.push({
      type: "p",
      text: trimmed.replace(/^\d+\.\s+/, ""),
    });
  }

  flushCodeBlock();

  return blocks;
};
