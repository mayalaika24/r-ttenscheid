"use client";
import { useEffect, useRef, useState } from "react";

function Svg({
  d,
  duration = "1.5",
  variant = "secondary",
}: {
  d: string;
  duration?: string;
  variant?: "secondary" | "primary";
}) {
  const pathRef = useRef<SVGPathElement | null>(null);
  const containerRef = useRef<SVGSVGElement | null>(null);
  const [inView, setInView] = useState(false);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setInView(true);
          observer.disconnect();
        }
      },
      { threshold: 1 },
    );

    if (containerRef.current) observer.observe(containerRef.current);

    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    if (!inView) return;
    const path = pathRef.current;
    if (!path) return;

    const length = path.getTotalLength();
    path.style.strokeDasharray = `${length}`;
    path.style.strokeDashoffset = `${length}`;
    path.style.animation = `drawPath ${duration}s ease forwards`;
  }, [inView, duration]);

  return (
    <svg
      ref={containerRef}
      className="animate-svg"
      xmlns="http://www.w3.org/2000/svg"
      viewBox="0 0 500 150"
      preserveAspectRatio="none"
    >
      <path
        stroke={variant === "secondary" ? "var(--yellow)" : "var(--primary)"}
        ref={pathRef}
        d={d}
        fill="transparent"
        strokeWidth="2"
      />
    </svg>
  );
}

export default Svg;
