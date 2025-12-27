interface Props {
  title: string;
  description: string;
  image: string;
  theme?: "blue" | "default";
}
function Card({
  image,
  title,
  description,
  theme = "default",
  ...props
}: Props) {
  return (
    <div
      className={`flex items-center lg:gap-12 md:gap-8 gap-4 sm:p-6 p-4 rounded-xl ${theme === "blue" ? "bg-alice-blue sm:flex-row flex-col" : "sm:flex-row-reverse flex-col"}`}
      {...props}
    >
      <img
        src={image}
        className="lg:w-[300px] md:w-[280px] sm:w-[260px] w-full sm:aspect-240/320 object-cover rounded-xl"
      />
      <div>
        <h3 className="text-lg font-semibold mb-2">{title}</h3>
        <p className="text-slate-gray text-justify">{description}</p>
      </div>
    </div>
  );
}

export default Card;
