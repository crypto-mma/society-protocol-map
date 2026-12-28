type IconProps = { className?: string }

function Stroke({ className = 'size-5', d }: IconProps & { d: string }) {
  return (
    <svg
      viewBox="0 0 24 24"
      className={className}
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <path d={d} />
    </svg>
  )
}

export const ArrowRight = (p: IconProps) => <Stroke {...p} d="M4 12h16M14 6l6 6-6 6" />
export const ArrowLeft = (p: IconProps) => <Stroke {...p} d="M20 12H4M10 6l-6 6 6 6" />
export const ArrowOut = (p: IconProps) => <Stroke {...p} d="M7 17 17 7M9 7h8v8" />
export const Close = (p: IconProps) => <Stroke {...p} d="M6 6l12 12M18 6 6 18" />
export const Check = (p: IconProps) => <Stroke {...p} d="M4.5 12.5l5 5 10-11" />
export const Swap = (p: IconProps) => <Stroke {...p} d="M4 8h15M15 4l4 4-4 4M20 16H5M9 12l-4 4 4 4" />
export const Pause = (p: IconProps) => <Stroke {...p} d="M8 5v14M16 5v14" />
export const Undo = (p: IconProps) => <Stroke {...p} d="M4 5v5h5M4.6 10A8 8 0 1 1 4 14" />
export const ChevronDown = (p: IconProps) => <Stroke {...p} d="M6 9l6 6 6-6" />
