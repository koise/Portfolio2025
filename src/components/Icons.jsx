const base = { viewBox: '0 0 24 24', width: '1em', height: '1em', 'aria-hidden': true, focusable: false }
const line = { ...base, fill: 'none', stroke: 'currentColor', strokeWidth: 2.25, strokeLinecap: 'round', strokeLinejoin: 'round' }

export const PlayIcon = () => <svg {...base} fill="currentColor"><path d="M6 3.5v17l14-8.5z" /></svg>
export const CloseIcon = () => <svg {...line}><path d="M5 5l14 14M19 5L5 19" /></svg>
export const SunIcon = () => <svg {...line}><circle cx="12" cy="12" r="4" /><path d="M12 2v2M12 20v2M2 12h2M20 12h2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4" /></svg>
export const MoonIcon = () => <svg {...line}><path d="M20 14.5A8.5 8.5 0 0 1 9.5 4a8.5 8.5 0 1 0 10.5 10.5z" /></svg>
