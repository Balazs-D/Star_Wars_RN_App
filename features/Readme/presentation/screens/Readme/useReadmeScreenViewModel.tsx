import { parseMarkdown } from "@/features/Readme/domain/parseMarkdown";
import { readmeContent } from "@/core/presentation/content/readmeContent";
import { parseInlineMarkdown } from "@/features/Readme/domain/inlineParser";

export const useReadmeScreenViewModel = () => {
  const blocks = parseMarkdown(readmeContent);

  const renderInlineParts = (text: string) => parseInlineMarkdown(text);

  return {
    blocks,
    renderInlineParts,
  };
};
