/**
 * A blurred stele. Architecture at a glance, a smudge up close.
 * No interior detail by design.
 */
export default function Monolith() {
  return (
    <svg viewBox="0 0 600 760" className="w-full h-auto">
      <defs>
        <linearGradient id="mono" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#2A2833" />
          <stop offset="48%" stopColor="#17161C" />
          <stop offset="100%" stopColor="#0B0B0E" />
        </linearGradient>
        <filter id="soften" x="-25%" y="-25%" width="150%" height="150%">
          <feGaussianBlur stdDeviation="16" />
        </filter>
      </defs>
      <path d="M200 760 V300 A100 100 0 0 1 400 300 V760 Z" fill="url(#mono)" filter="url(#soften)" />
    </svg>
  )
}
