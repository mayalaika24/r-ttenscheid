import { createContext, useContext, useState } from "react";
import type { ChildrenType } from "../types";
interface CollapseCardProviderType {
  isOpen: boolean;
  handleToggle: () => void;
}
const CollapseCard = createContext<CollapseCardProviderType | undefined>({
  isOpen: false,
  handleToggle: () => {},
});

export const useCollapseCardProvider = () => {
  const context = useContext(CollapseCard);
  if (!context)
    throw new Error("useCollapseCard must be used within CollapseCardProvider");
  return context;
};

export function CollapseProvider({ children }: ChildrenType) {
  const [isOpen, setIsOpen] = useState<boolean>(false);
  const handleToggle = () => {
    setIsOpen((prevState) => !prevState);
  };
  return (
    <CollapseCard.Provider value={{ isOpen, handleToggle }}>
      {children}
    </CollapseCard.Provider>
  );
}
