const base = {
  width: 28,
  height: 28,
  viewBox: '0 0 24 24',
  fill: 'none',
  stroke: 'currentColor',
  strokeWidth: 2,
  strokeLinecap: 'round',
  strokeLinejoin: 'round',
  'aria-hidden': true,
}
const cloud = 'M7 18a4.5 4.5 0 0 1-.6-8.96A6 6 0 0 1 17.9 8.5 4 4 0 0 1 17 18H7z'

export const CheckIcon = (p) => (<svg {...base} {...p}><path d="M5 12.5l4.5 4.5L19 7.5" /></svg>)
export const BellIcon = (p) => (<svg {...base} {...p}><path d="M6 9a6 6 0 1 1 12 0c0 5 2 6 2 6H4s2-1 2-6" /><path d="M10 19a2 2 0 0 0 4 0" /></svg>)
export const ListIcon = (p) => (<svg {...base} {...p}><path d="M9 6h11M9 12h11M9 18h11" /><path d="M4 6l1 1 2-2M4 12l1 1 2-2M4 18l1 1 2-2" /></svg>)
export const ClockIcon = (p) => (<svg {...base} {...p}><circle cx="12" cy="12" r="8.5" /><path d="M12 7.5V12l3 2" /></svg>)
export const AlertIcon = (p) => (<svg {...base} {...p}><path d="M12 4l9 16H3z" /><path d="M12 10v4M12 17.5v.01" /></svg>)
export const BoltIcon = (p) => (<svg {...base} {...p}><path d="M13 3L5 14h6l-1 7 8-11h-6z" /></svg>)
export const CloudOffIcon = (p) => (<svg {...base} {...p}><path d={cloud} /><path d="M4 4l16 16" /></svg>)
export const CloudCheckIcon = (p) => (<svg {...base} {...p}><path d={cloud} /><path d="M9.5 13l2 2 3.5-4" /></svg>)
export const PlusIcon = (p) => (<svg {...base} {...p}><path d="M12 5v14M5 12h14" /></svg>)
