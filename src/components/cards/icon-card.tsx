"use client";
interface Props {
  icon: string;
  text: string;
}
function IconCard({ icon, text }: Props) {
  return (
    <div className="flex items-center gap-3">
      <div className="w-12 h-12 bg-[rgba(255,255,255,.5)] backdrop-blur-2xl flex items-center justify-center border-2 border-primary rounded-full">
        <div
          className="w-7 h-7 flex items-center justify-center"
          dangerouslySetInnerHTML={{ __html: icon }}
        ></div>
      </div>
      <span className="flex-1 xs:text-lg">{text}</span>
    </div>
  );
}

export default IconCard;
