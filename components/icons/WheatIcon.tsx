type WheatIconProps = {
  className?: string;
  "aria-hidden"?: boolean | "true" | "false";
};

export default function WheatIcon({ className, ...rest }: WheatIconProps) {
  return (
    <svg
      viewBox="0 0 48 64"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-hidden={rest["aria-hidden"] ?? "true"}
    >
      <path
        d="M24 6V58"
        stroke="currentColor"
        strokeWidth="2.5"
        strokeLinecap="round"
      />
      {[10, 18, 26, 34].map((y) => (
        <g key={y}>
          <path
            d={`M24 ${y} C16 ${y - 6} 10 ${y - 4} 6 ${y - 10} C12 ${y - 12} 18 ${y - 10} 24 ${y}`}
            fill="currentColor"
          />
          <path
            d={`M24 ${y} C32 ${y - 6} 38 ${y - 4} 42 ${y - 10} C36 ${y - 12} 30 ${y - 10} 24 ${y}`}
            fill="currentColor"
          />
        </g>
      ))}
      <path
        d="M24 4 C21 8 21 12 24 16 C27 12 27 8 24 4Z"
        fill="currentColor"
      />
    </svg>
  );
}
