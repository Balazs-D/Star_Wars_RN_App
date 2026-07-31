import { parseMarkdown } from "@/features/Readme/domain/parseMarkdown";
import { readmeContent } from "@/core/presentation/content/readmeContent";
import { parseInlineMarkdown } from "@/features/Readme/domain/inlineParser";
import { BaseText } from "@/core/presentation/components/atoms/BaseText/BaseText";

export const useReadmeScreenViewModel = () => {
  const blocks = parseMarkdown(readmeContent);

  const renderInlineText = (text: string) =>
    parseInlineMarkdown(text).map((part, index) => {
      if (part.type === "bold") {
        return (
          <BaseText key={index} variant="copySBold">
            {part.text}
          </BaseText>
        );
      }

      return part.text;
    });

  return {
    blocks,
    renderInlineText,
  };
};
