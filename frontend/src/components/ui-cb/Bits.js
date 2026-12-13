import { Play } from "lucide-react";

export const Placeholder = ({ text, className = "", testId }) => (
  <span data-testid={testId} className={`ph-block ${className}`}>{text}</span>
);

export const Eyebrow = ({ children, className = "" }) => (
  <p className={`label-mono flex items-center gap-3 text-[#FFB800] ${className}`}>
    <Play size={10} fill="currentColor" strokeWidth={0} />
    {children}
  </p>
);

const corner = "absolute h-5 w-5 border-[#FFB800]";
export const Corners = ({ className = "", inset = "0", color = "" }) => (
  <span aria-hidden className={`pointer-events-none absolute ${className}`} style={{ inset }}>
    <span className={`${corner} ${color} left-0 top-0 border-l border-t`} />
    <span className={`${corner} ${color} right-0 top-0 border-r border-t`} />
    <span className={`${corner} ${color} bottom-0 left-0 border-b border-l`} />
    <span className={`${corner} ${color} bottom-0 right-0 border-b border-r`} />
  </span>
);

export const Rec = ({ label = "REC" }) => (
  <span className="label-mono inline-flex items-center gap-2 text-white">
    <span className="rec-dot h-2 w-2 rounded-full bg-[#FF3B30]" />
    {label}
  </span>
);

export const PlayDisc = ({ size = 64 }) => (
  <span
    className="grid place-items-center rounded-full border border-[#FFB800]/60 bg-black/50 text-[#FFB800] backdrop-blur-md transition-transform duration-500 group-hover:scale-110"
    style={{ width: size, height: size }}
  >
    <Play size={size * 0.32} fill="currentColor" strokeWidth={0} className="translate-x-[2px]" />
  </span>
);

export const BeeMark = ({ className = "" }) => (
  <svg viewBox="0 0 64 48" className={className} fill="none" aria-hidden>
    <path d="M10 18c-6 0-7-8-1-9 5-1 9 4 11 12" stroke="currentColor" strokeWidth="3" strokeLinecap="round" />
    <path d="M22 40c-4-12-2-28 6-33 7-4 11 6 6 16" stroke="currentColor" strokeWidth="3" strokeLinecap="round" />
    <path d="M36 26c4-10 14-16 20-12 6 5-2 14-14 14z" fill="#FFB800" />
    <path d="M38 32c8-2 18 2 17 9-1 6-12 4-17-5z" fill="#FFB800" />
    <circle cx="20" cy="42" r="3" stroke="currentColor" strokeWidth="3" />
  </svg>
);
