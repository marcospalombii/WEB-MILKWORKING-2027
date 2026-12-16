interface ScrollProgressBarProps {
  progress: number;
}

export function ScrollProgressBar({ progress }: ScrollProgressBarProps) {
  return (
    <div
      aria-hidden="true"
      className="pointer-events-none fixed inset-x-0 top-0 z-50 h-[2.5px] bg-[#0B1F3A]/8"
    >
      <div
        className="h-full w-full origin-left bg-gradient-to-r from-[#0082C8] to-[#0EA5E9] will-change-transform"
        style={{ transform: `scaleX(${progress})` }}
      />
    </div>
  );
}
