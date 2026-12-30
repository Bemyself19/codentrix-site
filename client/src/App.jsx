import React, { useEffect } from 'react'
import { Routes, Route, Navigate, useLocation } from 'react-router-dom'
import { AnimatePresence } from 'framer-motion'

import SmoothScroll from './components/motion/SmoothScroll'
import NavBar from './components/layout/NavBar'
import Footer from './components/layout/Footer'
import PageTransition from './components/layout/PageTransition'
import { track, installClickTracking } from './lib/track'

import Home from './pages/Home'
import About from './pages/About'
import Services from './pages/Services'
import Products from './pages/Products'
import SehatyNet from './pages/SehatyNet'
import Privacy from './pages/Privacy'
import ProductDetail from './pages/ProductDetail'
import Careers from './pages/Careers'
import Contact from './pages/Contact'
import Apply from './pages/Apply'

const ROUTES = [
  { path: '/', element: <Home /> },
  { path: '/about', element: <About /> },
  { path: '/services', element: <Services /> },
  { path: '/products', element: <Products /> },
  { path: '/products/sehatynet', element: <SehatyNet /> },
  { path: '/products/medform-clinical', element: <ProductDetail productKey="medformClinical" /> },
  { path: '/products/medform-insights', element: <ProductDetail productKey="medformInsights" /> },
  { path: '/careers', element: <Careers /> },
  { path: '/contact', element: <Contact /> },
  { path: '/apply', element: <Apply /> },
  { path: '/privacy', element: <Privacy /> }
]

// Old product URLs stay reachable: links already sent to clients keep working,
// and the query string (?ref=…&utm_…) is carried over so attribution survives.
const LEGACY_REDIRECTS = {
  '/products/medform-pro': '/products/medform-clinical',
  '/products/medform-marketing': '/products/medform-insights'
}

export default function App() {
  const location = useLocation()

  // One page view per route change; the beacon never sets a cookie.
  useEffect(() => {
    if (!LEGACY_REDIRECTS[location.pathname]) track('page_view')
  }, [location.pathname])

  useEffect(() => installClickTracking(), [])

  const legacyTarget = LEGACY_REDIRECTS[location.pathname]
  if (legacyTarget) {
    return <Navigate to={{ pathname: legacyTarget, search: location.search, hash: location.hash }} replace />
  }

  return (
    <SmoothScroll>
      <div className="app-root">
        <NavBar />
        <main id="main">
          {/* `mode="wait"` avoids the two pages overlapping mid-transition,
              which would otherwise double the document height and jump the
              scrollbar. */}
          <AnimatePresence mode="wait" initial={false}>
            <Routes location={location} key={location.pathname}>
              {ROUTES.map(({ path, element }) => (
                <Route key={path} path={path} element={<PageTransition>{element}</PageTransition>} />
              ))}
            </Routes>
          </AnimatePresence>
        </main>
        <Footer />
      </div>
    </SmoothScroll>
  )
}
