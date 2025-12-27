import type { ChildrenType, ClassNameType } from "../../types";
import type { ElementType } from "react";
function Title({
  children,
  as: Component = "h2",
  className = "",
  ...props
}: ChildrenType & ClassNameType & { as?: ElementType }) {
  return (
    <Component
      {...props}
      className={`sm:text-4xl xs:text-32 text-2xl font-semibold ${className}`}
    >
      {children}
    </Component>
  );
}

export default Title;
