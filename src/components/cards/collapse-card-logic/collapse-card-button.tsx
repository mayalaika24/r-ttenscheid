import { useCollapseCardProvider } from "../../../contexts/useToggleCollapseCard";
import React from "react";
interface Props {
  children: (val: boolean) => React.ReactNode;
}
function CollapseCardButton({ children }: Props) {
  const { handleToggle, isOpen } = useCollapseCardProvider();
  return (
    <button className="w-full" onClick={handleToggle}>
      {children(isOpen)}
    </button>
  );
}

export default CollapseCardButton;
