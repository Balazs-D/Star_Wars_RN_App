import { parseMarkdown } from "@/features/Readme/domain/parseMarkdown";
import { readmeContent } from "@/core/presentation/content/readmeContent";

export const useReadmeScreenViewModel = () => {
  const blocks = parseMarkdown(readmeContent);

  return {
    blocks,
  };
};
