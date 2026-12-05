import { useEffect, useRef, useState } from 'react'
import { THEMES } from '../interfaces/Theme'
import type { ThemeInfo, ThemeName } from '../interfaces/Theme'
import { TEXTS } from '../texts'

interface ThemePickerProps {
  theme: ThemeName
  onChange: (theme: ThemeName) => void
}

// Küçük pano önizlemesi: pano rengi ve üstünde iki not
function Swatch({ preview }: { preview: ThemeInfo['preview'] }) {
  return (
    <span className="relative inline-block h-8 w-11 shrink-0 rounded-sm border-2 border-black/20" style={{ background: preview.board }}>
      <span className="absolute top-1 left-1 h-3.5 w-3.5 -rotate-6 shadow-sm" style={{ background: preview.notes[0] }} />
      <span className="absolute right-1 bottom-1 h-3.5 w-3.5 rotate-6 shadow-sm" style={{ background: preview.notes[1] }} />
    </span>
  )
}

export default function ThemePicker({ theme, onChange }: ThemePickerProps) {
  const [open, setOpen] = useState(false)
  const ref = useRef<HTMLDivElement>(null)
  const current = THEMES.find((t) => t.value === theme) ?? THEMES[0]

  useEffect(() => {
    if (!open) return
    const onClick = (e: MouseEvent) => {
      if (ref.current && !ref.current.contains(e.target as Node)) setOpen(false)
    }
    const onKey = (e: KeyboardEvent) => e.key === 'Escape' && setOpen(false)
    document.addEventListener('mousedown', onClick)
    document.addEventListener('keydown', onKey)
    return () => {
      document.removeEventListener('mousedown', onClick)
      document.removeEventListener('keydown', onKey)
    }
  }, [open])

  return (
    <div ref={ref} className="relative">
      <button
        onClick={() => setOpen((o) => !o)}
        aria-expanded={open}
        aria-label="Pano temasını seç"
        className="paper flex rotate-2 items-center gap-2 px-3 py-1.5 text-lg transition hover:rotate-0"
      >
        <Swatch preview={current.preview} />
        {current.label}
      </button>

      {open && (
        <div className="paper absolute right-0 z-40 mt-3 w-72 -rotate-1 p-3">
          <p className="mb-2 font-script text-2xl font-bold">{TEXTS.themeTitle}</p>
          <div className="grid grid-cols-2 gap-1.5">
            {THEMES.map((t) => (
              <button
                key={t.value}
                onClick={() => {
                  onChange(t.value)
                  setOpen(false)
                }}
                className={`flex items-center gap-2 rounded-sm p-1.5 text-left text-base transition ${
                  t.value === theme ? 'bg-black/10' : 'hover:bg-black/5'
                }`}
              >
                <Swatch preview={t.preview} />
                {t.label}
              </button>
            ))}
          </div>
        </div>
      )}
    </div>
  )
}
