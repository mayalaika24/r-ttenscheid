import { useToggleProvider } from "../../contexts/useTogglePopover";
import type { ChildrenType, ClassNameType } from "../../types";
interface Data extends ChildrenType, ClassNameType {}
const PopoverBody: React.FC<Data> = ({ children, className = "" }) => {
  const { isOpen } = useToggleProvider();
  return (
    isOpen && (
      <div
        className={`absolute mt-2 w-full p-2 bg-white rounded shadow-xl ${className}`}
      >
        {children}
      </div>
    )
  );
};

export default PopoverBody;
