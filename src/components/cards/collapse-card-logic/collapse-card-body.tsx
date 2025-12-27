import { useCollapseCardProvider } from "../../../contexts/useToggleCollapseCard";
import type { ChildrenType, ClassNameType } from "../../../types";
function CollapseCardBody({
  children,
  className = "",
}: ChildrenType & ClassNameType) {
  const { isOpen } = useCollapseCardProvider();
  return (
    <div className={`wrapper ${className} ${isOpen ? "is-open" : ""}`}>
      <div className="overflow-hidden">{children}</div>
    </div>
  );
}

export default CollapseCardBody;
