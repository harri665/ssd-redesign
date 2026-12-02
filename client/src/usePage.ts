import { useEffect, useRef } from 'react'
import { useLocation } from 'react-router-dom'

// Track last path at module scope so initial page load doesn't steal focus
let lastPath: string | null = null

// Syncs document title/meta description and moves focus to <h1> on SPA route changes.
// Skips initial load and hash navigations so HashScroll can focus the anchor target instead.
export function usePage(title: string, description: string) {
  const h1Ref = useRef<HTMLHeadingElement>(null)
  const { pathname, hash } = useLocation()
  useEffect(() => {
    document.title = title
    document.querySelector('meta[name="description"]')?.setAttribute('content', description)
    if (lastPath !== null && lastPath !== pathname && !hash) h1Ref.current?.focus()
    lastPath = pathname
  }, [title, description, pathname, hash])
  return h1Ref
}
