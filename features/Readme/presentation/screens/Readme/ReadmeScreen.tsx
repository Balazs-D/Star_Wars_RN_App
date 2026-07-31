import { BaseHeadline } from "@/core/presentation/components/atoms/BaseHeadline/BaseHeadline";
import { BaseText } from "@/core/presentation/components/atoms/BaseText/BaseText";
import { makeStyle } from "@/core/presentation/style/makeStyle";
import { useReadmeScreenViewModel } from "@/features/Readme/presentation/screens/Readme/useReadmeScreenViewModel";

export const ReadmeScreen = () => {
  const styles = useStyles();
  const { blocks, renderInlineText } = useReadmeScreenViewModel();

  return (
    <>
      {blocks.map((block, index) => {
        const key = `${block.type}-${index}`;

        if (block.type === "h1") {
          return (
            <BaseHeadline key={key} variant="h1">
              {renderInlineText(block.text)}
            </BaseHeadline>
          );
        }

        if (block.type === "h2") {
          return (
            <BaseHeadline key={key} variant="h2">
              {renderInlineText(block.text)}
            </BaseHeadline>
          );
        }

        if (block.type === "li") {
          return (
            <BaseText key={key} style={styles.listItem}>
              {"- "}
              {renderInlineText(block.text)}
            </BaseText>
          );
        }

        if (block.type === "code") {
          return (
            <BaseText key={key} variant="mono" style={styles.code}>
              {block.text}
            </BaseText>
          );
        }

        return (
          <BaseText key={key} style={styles.paragraph}>
            {renderInlineText(block.text)}
          </BaseText>
        );
      })}
    </>
  );
};

const useStyles = makeStyle((theme) => ({
  paragraph: {
    marginBottom: theme.spacing.s,
  },
  listItem: {
    marginBottom: theme.spacing.s,
  },
  code: {
    marginVertical: theme.spacing.s,
    padding: theme.spacing.s,
    borderRadius: theme.radius.base,
    backgroundColor: theme.colors.info,
  },
}));
