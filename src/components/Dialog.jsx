import { useEffect, useLayoutEffect, useRef } from 'react'
import { CloseIcon } from './Icons'

// Native <dialog>: the browser handles focus trapping, Escape, and returning focus.
export default function Dialog({ title, onClose, children }) {
  const ref = useRef(null)

  // Layout effect: it must close before React removes it, or focus isn't returned.
  useLayoutEffect(() => {
    const dialog = ref.current
    if (!dialog.open) dialog.showModal()
    document.documentElement.classList.add('is-locked')
    return () => {
      document.documentElement.classList.remove('is-locked')
      dialog.close()
    }
  }, [])

  // Changing project keeps the dialog mounted, so start again from the top.
  useEffect(() => { ref.current.scrollTop = 0 }, [title])

  return (
    <dialog
      ref={ref}
      className="dialog"
      aria-labelledby="dialog-title"
      onCancel={(e) => { e.preventDefault(); onClose() }}
      onClick={(e) => { if (e.target === ref.current) onClose() }}
    >
      <div className="dialog__sheet">
        <div className="dialog__head">
          <h2 id="dialog-title">{title}</h2>
          <button type="button" className="dialog__close" onClick={onClose} aria-label="Close"><CloseIcon /></button>
        </div>
        {children}
      </div>
    </dialog>
  )
}
