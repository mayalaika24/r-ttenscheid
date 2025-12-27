import type { ChildrenType, ClassNameType } from "../../types";
import Svg from "./svg";
interface Variant {
  secondary: string;
  primary: string;
}
interface Props extends ChildrenType, ClassNameType {
  d: string;
  variant?: keyof Variant;
}
const variants = {
  secondary: "text-yellow",
  primary: "text-primary",
};
function DesignedTitle({
  children,
  d,
  className = "",
  variant = "secondary",
}: Props) {
  return (
    <span className={`relative  ${variants[variant]} ${className}`}>
      {" "}
      {children} <Svg variant={variant} d={d} />
    </span>
  );
}

export default DesignedTitle;
