import { useEffect } from 'react'
import { Route, Routes, useLocation } from 'react-router-dom'
import Layout from './Layout.tsx'
import Home from './pages/Home.tsx'
import Calendar from './pages/Calendar.tsx'
import Join from './pages/Join.tsx'
import Faq from './pages/Faq.tsx'
import Contact from './pages/Contact.tsx'
import NotFound from './pages/NotFound.tsx'

// Scrolls to the top on normal route changes, or scrolls to and focuses the target element
// for hash links (paired with usePage, which skips focusing <h1> when a hash is present).
function HashScroll() {
  const { pathname, hash } = useLocation()
  useEffect(() => {
    if (!hash) {
      window.scrollTo(0, 0)
      return
    }
    const el = document.getElementById(hash.slice(1))
    if (el) {
      el.scrollIntoView()
      el.focus({ preventScroll: true })
    }
  }, [pathname, hash])
  return null
}

export default function App() {
  return (
    <>
      <HashScroll />
      <Routes>
        <Route element={<Layout />}>
          <Route index element={<Home />} />
          <Route path="calendar" element={<Calendar />} />
          <Route path="join" element={<Join />} />
          <Route path="faq" element={<Faq />} />
          <Route path="contact" element={<Contact />} />
          <Route path="*" element={<NotFound />} />
        </Route>
      </Routes>
    </>
  )
}
