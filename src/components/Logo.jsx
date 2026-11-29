import { APP_NAME } from '../config'

export default function Logo({ className = '' }) {
  return (
    <span className={`inline-flex items-center gap-2.5 font-display text-2xl font-extrabold tracking-tight ${className}`}>
      <svg viewBox="0 0 64 64" className="h-9 w-9" aria-hidden="true">
        <rect width="64" height="64" rx="14" fill="#fff" />
        <rect x="10" y="12" width="11" height="6" rx="3" fill="#1B4DFF" />
        <rect x="23" y="12" width="11" height="6" rx="3" fill="#12B76A" />
        <rect x="36" y="12" width="11" height="6" rx="3" fill="#FF7A00" />
        <rect x="49" y="12" width="5" height="6" rx="2.5" fill="#E5173F" />
        <path d="M18 38l9 9 19-20" fill="none" stroke="#0B1020" strokeWidth="6" strokeLinecap="round" strokeLinejoin="round" />
      </svg>
      {APP_NAME}
    </span>
  )
}
