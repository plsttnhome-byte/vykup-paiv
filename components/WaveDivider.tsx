export default function WaveDivider() {
  return (
    <div className="pointer-events-none absolute inset-x-0 bottom-0 z-10 leading-[0]">
      <svg
        viewBox="0 0 1440 110"
        preserveAspectRatio="none"
        className="h-[56px] w-full sm:h-[84px] md:h-[110px]"
        xmlns="http://www.w3.org/2000/svg"
      >
        <path
          d="M0,58 C220,110 460,0 720,28 C980,56 1220,104 1440,44 L1440,110 L0,110 Z"
          fill="#FAF6EC"
        />
      </svg>
    </div>
  );
}
