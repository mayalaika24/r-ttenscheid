import * as Icons from "iconsax-reactjs";
type IconProps = {
  name:
    | "DirectInbox"
    | "Flash"
    | "Truck"
    | "CloudConnection"
    | "Diagram"
    | "Whatsapp"
    | "Message"
    | "Calendar1"
    | "Timer1"
    | "Location"
    | "CallCalling";
  size?: number;
  color?: string;
  variant?: string;
  className?: string;
};

function DynamicIcon({
  name,
  size = 24,
  color = "currentColor",
  className = "",
}: IconProps) {
  const IconComponent = Icons[name];
  if (!IconComponent) return null;
  return <IconComponent className={className} size={size} color={color} />;
}

export default DynamicIcon;
