import type { ChildrenType } from "../../../types";
import SectionLayout from "../SectionLayout";
function SliderLayout({ children }: ChildrenType) {
  return (
    <div className="h-[calc(100vh-var(--nav-height))] max-h-[800px] w-full relative">
      <SectionLayout
        blockPaddingClass="py-4"
        className="h-full w-full rounded-4xl relative"
      >
        <div className="relative w-full h-full">{children}</div>
      </SectionLayout>
    </div>
  );
}

export default SliderLayout;
