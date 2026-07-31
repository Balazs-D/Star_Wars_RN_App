import { BasePage } from "@/core/presentation/components/templates/BasePage/BasePage";
import { BaseContainer } from "@/core/presentation/components/templates/BaseContainer/BaseContainer";
import { PageContentScroll } from "@/core/presentation/components/templates/PageContentScroll/PageContentScroll";
import { ReadmeScreen } from "@/features/Readme/presentation/screens/Readme/ReadmeScreen";

export default function ReadmePage() {
  return (
    <BasePage edges={["top"]}>
      <PageContentScroll>
        <BaseContainer>
          <ReadmeScreen />
        </BaseContainer>
      </PageContentScroll>
    </BasePage>
  );
}
