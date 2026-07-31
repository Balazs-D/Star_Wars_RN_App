import { BasePage } from "@/core/presentation/components/templates/BasePage/BasePage";
import { PageContentScroll } from "@/core/presentation/components/templates/PageContentScroll/PageContentScroll";
import { BaseText } from "@/core/presentation/components/atoms/BaseText/BaseText";
import { BaseContainer } from "@/core/presentation/components/templates/BaseContainer/BaseContainer";

export const CategoryScreen = () => {
  return (
    <BasePage edges={["top"]}>
      <PageContentScroll>
        <BaseContainer>
          <BaseText>Test</BaseText>
        </BaseContainer>
      </PageContentScroll>
    </BasePage>
  );
};
