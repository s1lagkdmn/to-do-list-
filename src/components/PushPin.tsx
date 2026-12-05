import { useId } from 'react'
import type { Priority } from '../interfaces/Todo'

// Raptiye rengi önceliği gösterir
export const PIN_COLORS: Record<Priority, { top: string; dark: string }> = {
  yuksek: { top: '#e5484d', dark: '#9b1c22' },
  orta: { top: '#f5b83d', dark: '#a86d0c' },
  dusuk: { top: '#46a758', dark: '#1f6b2e' },
}

export default function PushPin({ priority, size = 30 }: { priority: Priority; size?: number }) {
  const c = PIN_COLORS[priority]
  // Her raptiyenin kendi renk tanımı olsun (gizli bir raptiye diğerlerini bozmasın)
  const id = `pin-${priority}-${useId().replace(/:/g, '')}`
  return (
    <svg width={size} height={size} viewBox="0 0 32 32" aria-hidden="true">
      <defs>
        <radialGradient id={id} cx="38%" cy="32%" r="70%">
          <stop offset="0%" stopColor="#fff" stopOpacity="0.85" />
          <stop offset="22%" stopColor={c.top} />
          <stop offset="100%" stopColor={c.dark} />
        </radialGradient>
      </defs>
      {/* gölge */}
      <ellipse cx="19" cy="25" rx="7" ry="2.6" fill="rgba(0,0,0,0.28)" />
      {/* iğne */}
      <path d="M16 18 L18.5 26" stroke="#9aa0a6" strokeWidth="1.6" strokeLinecap="round" />
      {/* raptiye başı */}
      <circle cx="16" cy="12" r="8.5" fill={`url(#${id})`} />
      <ellipse cx="13" cy="9" rx="2.6" ry="1.6" fill="#fff" opacity="0.55" />
    </svg>
  )
}
