interface CircleTextProps {
  text: string;
  radius?: number; // radius of the circle in px
  className?: string;
}

const CircleText: React.FC<CircleTextProps> = ({
  text,
  radius = 80,
  className = "",
}) => {
  const letters = text.split("");
  const deg = 360 / letters.length;

  return (
    <div
      className={`relative w-[${radius * 2}px] h-[${radius * 2}px] ${className}`}
      style={{ width: radius * 2, height: radius * 2 }}
    >
      {letters.map((letter, i) => {
        const rotation = i * deg;
        return (
          <span
            key={i}
            className="absolute left-1/2 top-1/2 transform -translate-x-1/2 -translate-y-1/2"
            style={{
              transform: `rotate(${rotation}deg) translate(${radius}px) rotate(-${rotation}deg)`,
            }}
          >
            {letter}
          </span>
        );
      })}
    </div>
  );
};

export default CircleText;
