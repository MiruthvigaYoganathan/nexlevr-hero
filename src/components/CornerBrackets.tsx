type CornerBracketsProps = {
  colorClass?: string;
  sizeClass?: string;
  offsetClass?: string;
};

export default function CornerBrackets({
  colorClass = "border-[#ff5a4e]/70",
  sizeClass = "h-6 w-6 sm:h-8 sm:w-8",
  offsetClass = "-inset-2.5 z-20 sm:-inset-3.5",
}: CornerBracketsProps) {
  return (
    <div
      aria-hidden="true"
      className={`pointer-events-none absolute ${offsetClass}`}
    >
      {/* Top-Left */}
      <span
        className={`absolute top-0 left-0 rounded-tl-[14px] border-t border-l ${colorClass} ${sizeClass}`}
      />
      {/* Top-Right */}
      <span
        className={`absolute top-0 right-0 rounded-tr-[14px] border-t border-r ${colorClass} ${sizeClass}`}
      />
      {/* Bottom-Left */}
      <span
        className={`absolute bottom-0 left-0 rounded-bl-[14px] border-b border-l ${colorClass} ${sizeClass}`}
      />
      {/* Bottom-Right */}
      <span
        className={`absolute bottom-0 right-0 rounded-br-[14px] border-b border-r ${colorClass} ${sizeClass}`}
      />
    </div>
  );
}
