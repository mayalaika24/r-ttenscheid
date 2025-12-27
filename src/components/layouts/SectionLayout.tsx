import type { ChildrenType, ClassNameType } from "../../types";
function SectionLayout({
  children,
  className = "",
  blockPaddingClass = "py-block",
  id = undefined,
}: ChildrenType & ClassNameType & { blockPaddingClass?: string; id?: string }) {
  return (
    <section
      className={`flex flex-col gap-6 max-w-[1250px] xl:px-0 sm:px-6 px-4 w-full mx-auto ${className} ${blockPaddingClass}`}
      id={id}
    >
      {children}
    </section>
  );
}

export default SectionLayout;
