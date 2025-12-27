import type { ElementType, ReactNode } from "react";
import { Link } from "react-router-dom";
interface Sizes {
  sm: string;
  md: string;
}
interface ButtonProps {
  as?: ElementType;
  href?: string;
  children: ReactNode;
  className?: string;
  size?: keyof Sizes;
  onClick?: () => void;
}
const sizes = {
  sm: "py-2 px-4 text-sm",
  md: "py-3 px-6",
};
function Button({
  as: Component = "button",
  href,
  children,
  className = "",
  size = "md",
  onClick = () => {},
  ...props
}: ButtonProps) {
  const baseStyles = `bg-primary text-white flex items-center justify-center gap-1.5 rounded-full ${sizes[size]} ${className}`;

  if (Component === Link) {
    return (
      <Link to={href ?? "#"} className={baseStyles}>
        {children}
      </Link>
    );
  }

  return (
    <Component {...props} onClick={onClick} className={baseStyles}>
      {children}
    </Component>
  );
}

export default Button;
