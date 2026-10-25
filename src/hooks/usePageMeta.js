import { useEffect } from 'react'

export function usePageMeta(title, description) {
  useEffect(() => {
    if (!title) return undefined

    const previousTitle = document.title
    document.title = title

    const meta = document.querySelector('meta[name="description"]')
    const previousDescription = meta?.getAttribute('content')

    if (meta && description) meta.setAttribute('content', description)

    return () => {
      document.title = previousTitle
      if (meta && previousDescription) meta.setAttribute('content', previousDescription)
    }
  }, [title, description])
}
