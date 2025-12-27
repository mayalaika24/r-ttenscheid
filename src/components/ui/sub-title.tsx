import type { ChildrenType, ClassNameType } from "../../types";
interface SubTitleType extends ChildrenType, ClassNameType {
  theme?: "white" | "black";
}
function SubTitle({ children, className = "", theme = "black" }: SubTitleType) {
  return (
    <h3 className={`flex items-center gap-2 uppercase ${className}`}>
      <div
        className={`h-px w-15 ${theme === "white" ? "bg-white" : "bg-black"}`}
      ></div>{" "}
      {children}
    </h3>
  );
}
export default SubTitle;
