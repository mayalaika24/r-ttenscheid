import type { DynamicIconType } from "../../types";
import DynamicIcon from "./dynamic-icon";
function Icon({
  icon,
  size = 40,
  color = "var(--primary)",
}: {
  icon: DynamicIconType;
  size?: number;
  color?: string;
}) {
  return (
    <DynamicIcon
      className="font-semibold"
      size={size}
      color={color}
      name={icon}
    />
  );
}

export default Icon;
