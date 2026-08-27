import WheatIcon from "./icons/WheatIcon";

export default function SectionDivider() {
  return (
    <div
      aria-hidden
      style={{ transform: "translateY(-50%)" }}
      className="relative z-10 mx-auto flex w-full max-w-5xl items-center justify-center gap-4 px-6 py-0"
    >
      <div className="flex-1 border-t border-[#E3D9C6]" />
      <WheatIcon className="h-6 w-6 shrink-0 text-[#DA913C]" />
      <div className="flex-1 border-t border-[#E3D9C6]" />
    </div>
  );
}
