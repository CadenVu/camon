export function StarLogo({ animate = true }: { animate?: boolean }) {
  const lines = Array.from({ length: 8 }, (_, i) => i);
  return (
    <svg
      width="24"
      height="24"
      viewBox="-12 -12 24 24"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden="true"
    >
      {lines.map((i) => {
        const angle = (i * 45 - 90) * (Math.PI / 180);
        const x2 = Math.cos(angle) * 10;
        const y2 = Math.sin(angle) * 10;
        return (
          <line
            key={i}
            x1={0}
            y1={0}
            x2={x2}
            y2={y2}
            stroke="#E5B96A"
            strokeWidth={1.2}
            strokeLinecap="round"
            style={
              animate
                ? {
                    strokeDasharray: 10,
                    strokeDashoffset: 10,
                    animation: `logoDraw 0.45s ease-out forwards`,
                    animationDelay: `${0.1 + i * 0.06}s`,
                  }
                : undefined
            }
          />
        );
      })}
    </svg>
  );
}
