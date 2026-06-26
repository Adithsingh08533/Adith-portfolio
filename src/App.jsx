import { BrowserRouter as Router, Routes, Route } from 'react-router-dom'
import Header from '@/components/layout/Header'
import Footer from '@/components/layout/Footer'
import Hero from '@/components/sections/Hero'
import About from '@/components/sections/About'
import Projects from '@/components/sections/Projects'
import Skills from '@/components/sections/Skills'
import Experience from '@/components/sections/Experience'
import Achievements from '@/components/sections/Achievements'
import Certifications from '@/components/sections/Certifications'
import Contact from '@/components/sections/Contact'
import BackToTop from '@/components/BackToTop'
import NotFound from '@/pages/NotFound'

const HomePage = () => (
  <>
    <Hero />
    <About />
    <Skills />
    <Experience />
    <Projects />
    <Achievements />
    <Certifications />
    <Contact />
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
          <Route path="*" element={<NotFound />} />
        </Routes>
      </div>
    </Router>
  )
}

export default App