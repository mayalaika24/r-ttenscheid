import { CollapseProvider } from "../../../contexts/useToggleCollapseCard";
import type { ChildrenType } from "../../../types";
function CollapseCard({ children }: ChildrenType) {
  return <CollapseProvider>{children}</CollapseProvider>;
}

export default CollapseCard;
