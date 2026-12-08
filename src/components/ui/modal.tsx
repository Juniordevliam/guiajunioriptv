import { useEffect, useId, useRef, type ReactNode } from 'react'
import { X } from 'lucide-react'
import { Button } from './button'

export function Modal({ open, onClose, title, children }: { open: boolean; onClose: () => void; title: string; children: ReactNode }) {
  const ref = useRef<HTMLDialogElement>(null)
  const titleId = useId()
  useEffect(() => {
    const dialog = ref.current
    if (!dialog) return
    if (open && !dialog.open) dialog.showModal()
    if (!open && dialog.open) dialog.close()
    return () => { if (dialog.open) dialog.close() }
  }, [open])
  return <dialog ref={ref} aria-labelledby={titleId} onCancel={onClose} className="w-[calc(100%-2rem)] max-w-lg rounded-2xl border bg-card p-6 text-foreground shadow-soft">
    <div className="mb-5 flex items-center justify-between gap-4"><h2 id={titleId} className="text-xl font-semibold">{title}</h2><Button variant="outline" aria-label="Fechar janela" onClick={onClose}><X size={18} /></Button></div>
    {children}
  </dialog>
}
