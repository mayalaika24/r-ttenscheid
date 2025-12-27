import React, { useContext, useState, useRef, useEffect } from "react";
type ContextType = {
  isOpen: boolean;
  handleToggleOpen: () => void;
};

const PopoverContext = React.createContext<ContextType | null>(null);

export const useToggleProvider = () => {
  const context = useContext(PopoverContext);
  if (!context) {
    throw new Error("useToggleProvider must be used within PopoverProvider");
  }
  return context;
};

export function PopoverProvider({ children }: { children: React.ReactNode }) {
  const ref = useRef<HTMLDivElement | null>(null);
  const [isOpen, setIsOpen] = useState<boolean>(false);
  const handleToggleOpen = () => {
    setIsOpen((prev) => !prev);
  };
  useEffect(() => {
    function handleClickOutside(event: MouseEvent) {
      if (ref.current && !ref.current.contains(event.target as Node)) {
        setIsOpen(false);
      }
    }
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);
  return (
    <PopoverContext.Provider value={{ isOpen, handleToggleOpen }}>
      <div ref={ref} className="relative inline-block">
        {children}
      </div>
    </PopoverContext.Provider>
  );
}
