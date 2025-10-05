import { BrowserRouter as Router, Routes, Route } from 'react-router-dom'
import Header from '@/components/layout/Header'
import Footer from '@/components/layout/Footer'
import Hero from '@/components/sections/Hero'
import About from '@/components/sections/About'
import Projects from '@/components/sections/Projects'
import Skills from '@/components/sections/Skills'
import Testimonials from '@/components/sections/Testimonials'
import Resume from '@/components/sections/Resume'
import Contact from '@/components/sections/Contact'
import BackToTop from '@/components/BackToTop'
import NotFound from '@/pages/NotFound'

const HomePage = () => (
  <>
    <Hero />
    <About />
    <Projects />
    <Skills />
    <Testimonials />
    <Resume />
    <Contact />
  </>
)

function App() {
  return (
    <Router>
      <div className="App">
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