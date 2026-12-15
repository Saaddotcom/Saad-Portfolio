import { useEffect, useRef, useState } from 'react'
import { CheckIcon, CopyIcon } from './Icons'

export default function ColorSwatches({ swatches = [] }) {
  const [copiedHex, setCopiedHex] = useState(null)
  const timer = useRef(null)

  useEffect(() => () => clearTimeout(timer.current), [])

  if (!swatches || swatches.length === 0) return null

  const handleCopy = async (hex) => {
    try {
      await navigator.clipboard.writeText(hex)
      setCopiedHex(hex)
      clearTimeout(timer.current)
      timer.current = setTimeout(() => setCopiedHex(null), 2000)
    } catch {
      // fallback
    }
  }

  return (
    <div className="swatches-strip">
      <div className="swatches-header">
        <span className="swatches-title">Color Palette</span>
        <span className="swatches-hint">
          {copiedHex ? `Copied ${copiedHex}!` : 'Click swatch to copy hex'}
        </span>
      </div>
      <div className="swatches-row" role="group" aria-label="Project color palette swatches">
        {swatches.map((hex) => {
          const isCopied = copiedHex === hex
          return (
            <button
              key={hex}
              type="button"
              className={`swatch-btn ${isCopied ? 'is-copied' : ''}`}
              onClick={() => handleCopy(hex)}
              title={`Click to copy ${hex}`}
              aria-label={`Copy color ${hex}`}
            >
              <span className="swatch-color" style={{ backgroundColor: hex }} />
              <span className="swatch-label">
                {isCopied ? <CheckIcon /> : hex}
              </span>
            </button>
          )
        })}
      </div>
    </div>
  )
}
