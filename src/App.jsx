import { Suspense, lazy } from 'react'
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom'
import Header from '@/components/layout/Header'
import Footer from '@/components/layout/Footer'
import Hero from '@/components/sections/Hero'
import About from '@/components/sections/About'
import BackToTop from '@/components/BackToTop'
import { Loader2 } from 'lucide-react'

const Skills = lazy(() => import('@/components/sections/Skills'))
const Experience = lazy(() => import('@/components/sections/Experience'))
const Projects = lazy(() => import('@/components/sections/Projects'))
const Achievements = lazy(() => import('@/components/sections/Achievements'))
const Certifications = lazy(() => import('@/components/sections/Certifications'))
const Contact = lazy(() => import('@/components/sections/Contact'))
const NotFound = lazy(() => import('@/pages/NotFound'))

const PageLoader = () => (
  <div className="flex items-center justify-center min-h-[400px] w-full">
    <Loader2 className="animate-spin text-primary-500" size={40} />
  </div>
)

const HomePage = () => (
  <>
    <Hero />
    <About />
    <Suspense fallback={<PageLoader />}>
      <Skills />
      <Experience />
      <Projects />
      <Achievements />
      <Certifications />
      <Contact />
    </Suspense>
  </>
)

function App() {
  return (
    <Router>
      <div className="App bg-background-light dark:bg-background-dark min-h-screen text-gray-900 dark:text-gray-100 font-sans selection:bg-primary-500/30 selection:text-primary-900 dark:selection:text-primary-100">
        <Routes>
          <Route
            path="/"
            element={
              <>
                <Header />
                <main>
                  <HomePage />
                </main>
                <Footer />
                <BackToTop />
              </>
            }
          />
          <Route path="*" element={
            <Suspense fallback={<PageLoader />}>
              <NotFound />
            </Suspense>
          } />
        </Routes>
      </div>
    </Router>
  )
}

export default App