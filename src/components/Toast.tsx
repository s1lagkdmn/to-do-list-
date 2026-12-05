import { useEffect } from 'react'

interface ToastProps {
  message: string
  id: number // aynı yazı tekrar gelince de yeniden gösterilsin
  onDone: () => void
}

// Ekranın altında kısa süre görünen küçük kağıt
export default function Toast({ message, id, onDone }: ToastProps) {
  useEffect(() => {
    const t = window.setTimeout(onDone, 2600)
    return () => window.clearTimeout(t)
  }, [id, onDone])

  return (
    <div
      key={id}
      role="status"
      className="paper toast-in fixed bottom-6 left-1/2 z-50 -translate-x-1/2 -rotate-1 px-6 py-2 font-script text-2xl font-bold whitespace-nowrap"
    >
      {message}
    </div>
  )
}
