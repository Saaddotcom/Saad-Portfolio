import { useEffect } from 'react'
import { CloseIcon } from './Icons'

export default function LightboxModal({ isOpen, onClose, imageSrc, title, subtitle }) {
  useEffect(() => {
    if (!isOpen) return undefined
    const handleKeyDown = (e) => {
      if (e.key === 'Escape') onClose()
    }
    window.addEventListener('keydown', handleKeyDown)
    document.body.style.overflow = 'hidden'

    return () => {
      window.removeEventListener('keydown', handleKeyDown)
      document.body.style.overflow = ''
    }
  }, [isOpen, onClose])

  if (!isOpen) return null

  return (
    <div
      className="lightbox-overlay"
      onClick={onClose}
      role="dialog"
      aria-modal="true"
      aria-label={`${title} image inspector`}
    >
      <div className="lightbox-container" onClick={(e) => e.stopPropagation()}>
        <div className="lightbox-bar">
          <div className="lightbox-caption">
            <span className="lightbox-title">{title}</span>
            {subtitle && <span className="lightbox-sub">{subtitle}</span>}
          </div>
          <button
            type="button"
            className="lightbox-close-btn"
            onClick={onClose}
            aria-label="Close image inspection"
          >
            <CloseIcon />
            <span>Close (ESC)</span>
          </button>
        </div>

        <div className="lightbox-image-wrap">
          <img src={imageSrc} alt={title} className="lightbox-img" />
        </div>
      </div>
    </div>
  )
}
