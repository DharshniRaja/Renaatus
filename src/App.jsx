import { useEffect } from 'react'
import { BrowserRouter, Route, Routes, useLocation } from 'react-router-dom'
import { gsap } from './animations/gsap'
import Navbar from './components/Navbar'
import Footer from './components/Footer'
import Chatbot from './components/Chatbot'
import QuickContact from './components/QuickContact'
import Cursor from './components/Cursor'
import Preloader from './components/Preloader'
import Home from './pages/Home'
import About from './pages/About'
import Projects from './pages/Projects'
import ProjectDetails from './pages/ProjectDetails'
import Manufacturing from './pages/Manufacturing'
import Contact from './pages/Contact'
import Journey from './pages/Journey'
import ProjectStatus from './pages/ProjectStatus'
import NotFound from './pages/NotFound'

function ScrollManager() {
  const location = useLocation()

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'instant' })
    if (!window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      gsap.fromTo(
        '.page-shell',
        { autoAlpha: 0, y: 18 },
        {
          autoAlpha: 1,
          y: 0,
          duration: 0.7,
          ease: 'power3.out',
          immediateRender: false,
        },
      )
    }
  }, [location.pathname])

  return null
}

function AppLayout() {
  const location = useLocation()

  return (
    <>
      <Preloader />
      <Cursor />
      <ScrollManager />
      <Navbar />
      <div className="page-shell">
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/about" element={<About />} />
          <Route path="/projects" element={<Projects />} />
          <Route path="/projects/:id" element={<ProjectDetails />} />
          <Route path="/manufacturing" element={<Manufacturing />} />
          <Route path="/journey" element={<Journey />} />
          <Route path="/project-status" element={<ProjectStatus />} />
          <Route path="/contact" element={<Contact />} />
          <Route path="*" element={<NotFound />} />
        </Routes>
      </div>
      <div className="project-transition" aria-hidden="true">
        <span>RENAATUS</span>
        <i />
      </div>
      <Footer />
      {location.pathname === '/contact' && <QuickContact />}
      <Chatbot />
    </>
  )
}

export default function App() {
  return (
    <BrowserRouter basename={import.meta.env.BASE_URL}>
      <AppLayout />
    </BrowserRouter>
  )
}
