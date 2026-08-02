export type MarkdownInline =
  { type: "text"; text: string } | { type: "bold"; text: string };

export const parseInlineMarkdown = (text: string): MarkdownInline[] => {
  const parts = text.split(/(\*\*.*?\*\*)/g);

  return parts.filter(Boolean).map((part) => {
    if (part.startsWith("**") && part.endsWith("**")) {
      return {
        type: "bold",
        text: part.slice(2, -2),
      };
    }

    return {
      type: "text",
      text: part,
    };
  });
};
