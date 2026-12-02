import { useEffect, useRef } from 'react'
import { useLocation } from 'react-router-dom'

let lastPath: string | null = null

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
