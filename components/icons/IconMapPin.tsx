type IconProps = {
  className?: string;
};

export default function IconMapPin({ className }: IconProps) {
  return (
    <svg
      viewBox="0 0 40 40"
      className={className}
      fill="none"
      stroke="currentColor"
      strokeWidth={1.6}
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <path d="M20 36s12-11.7 12-20.4A12 12 0 1 0 8 15.6C8 24.3 20 36 20 36Z" />
      <circle cx="20" cy="15.6" r="4.4" />
    </svg>
  );
}
