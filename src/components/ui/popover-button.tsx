import { useToggleProvider } from "../../contexts/useTogglePopover";
import type { ChildrenType, ClassNameType } from "../../types";
interface Data extends ChildrenType, ClassNameType {}
const PopoverButton: React.FC<Data> = ({
  children,
  className = "px-4 py-2 border-2 border-[#EAECF1] rounded-2xl flex items-center gap-2 uppercase",
}) => {
  const { handleToggleOpen } = useToggleProvider();
  return (
    <button onClick={handleToggleOpen} className={className}>
      {children}
    </button>
  );
};

export default PopoverButton;
