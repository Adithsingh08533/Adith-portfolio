import { motion } from 'framer-motion'
import { ChevronDown, Download, Mail, Github, Linkedin } from 'lucide-react'
import Button from '@/components/ui/Button'
import munnar from '@/assets/munnar.jpg'

const Hero = () => {
  const scrollToAbout = () => {
    document.querySelector('#about')?.scrollIntoView({ behavior: 'smooth' })
  }

  const scrollToContact = () => {
    document.querySelector('#contact')?.scrollIntoView({ behavior: 'smooth' })
  }

  return (
    <section
      id="hero"
      className="min-h-screen flex items-center justify-center bg-background-light dark:bg-background-dark relative overflow-hidden"
    >
      {/* Premium Background Elements */}
      <div className="absolute inset-0 z-0">
        <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-primary-500/20 dark:bg-primary-600/10 rounded-full mix-blend-multiply dark:mix-blend-lighten filter blur-3xl animate-pulse-glow"></div>
        <div 
          className="absolute bottom-1/4 right-1/4 w-[30rem] h-[30rem] bg-secondary-500/20 dark:bg-secondary-600/10 rounded-full mix-blend-multiply dark:mix-blend-lighten filter blur-3xl animate-pulse-glow"
          style={{ animationDelay: '1s' }}
        ></div>
        {/* Subtle grid pattern */}
        <div className="absolute inset-0 bg-[url('data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iMjAiIGhlaWdodD0iMjAiIHhtbG5zPSJodHRwOi8vd3d3LnczLm9yZy8yMDAwL3N2ZyI+PGNpcmNsZSBjeD0iMSIgY3k9IjEiIHI9IjEiIGZpbGw9InJnYmEoMTI4LCAxMjgsIDEyOCwgMC4xKSIvPjwvc3ZnPg==')] [mask-image:linear-gradient(to_bottom,white,transparent)]"></div>
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full flex flex-col items-center justify-center text-center mt-16">
        {/* Profile Image (Optional, but kept premium) */}
        <motion.div
          className="mb-10 w-36 h-36 md:w-48 md:h-48 rounded-full border-4 border-white dark:border-[#111] overflow-hidden shadow-premium dark:shadow-2xl relative"
          initial={{ scale: 0, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
        >
          <div className="absolute inset-0 bg-gradient-to-tr from-primary-500/20 to-transparent mix-blend-overlay z-10"></div>
          <img
            src={munnar}
            alt="Adith Singh"
            className="w-full h-full object-cover"
          />
        </motion.div>

        {/* Name */}
        <motion.h1
          className="text-5xl md:text-7xl lg:text-8xl font-extrabold tracking-tight text-gray-900 dark:text-white mb-2 font-display"
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.1, ease: [0.16, 1, 0.3, 1] }}
        >
          Adith Singh
        </motion.h1>

        {/* Headline */}
        <motion.div
          className="text-xl md:text-3xl font-bold mb-6 text-gradient font-display"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.2, ease: [0.16, 1, 0.3, 1] }}
        >
          Software Engineer | AI/ML Developer | Full Stack Developer
        </motion.div>

        {/* Subtitle */}
        <motion.p
          className="text-lg md:text-xl text-slate-600 dark:text-gray-400 max-w-2xl mx-auto mb-12 leading-relaxed font-medium"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.3, ease: [0.16, 1, 0.3, 1] }}
        >
          Building intelligent AI systems and scalable full-stack applications using Python, React, Node.js, Computer Vision, and Machine Learning.
        </motion.p>

        {/* CTA Buttons & Socials */}
        <motion.div
          className="flex flex-col sm:flex-row items-center gap-4 sm:gap-6"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.4, ease: [0.16, 1, 0.3, 1] }}
        >
          <div className="flex gap-4">
            <Button
              onClick={() => {
                const resumeUrl = import.meta.env.VITE_RESUME_PDF_URL || '/resume.pdf'
                window.open(resumeUrl, '_blank')
              }}
              className="flex items-center gap-2"
              size="lg"
            >
              <Download size={20} />
              Resume
            </Button>
            <Button
              onClick={scrollToContact}
              variant="outline"
              className="flex items-center gap-2"
              size="lg"
            >
              <Mail size={20} />
              Contact
            </Button>
          </div>
          
          <div className="flex items-center gap-4 sm:ml-4 border-t sm:border-t-0 sm:border-l border-slate-200 dark:border-gray-800 pt-4 sm:pt-0 sm:pl-6">
            <a 
              href="https://github.com/Adithsingh08533" 
              target="_blank" 
              rel="noopener noreferrer"
              aria-label="GitHub Profile"
              className="p-3 bg-white dark:bg-[#111] rounded-full text-slate-700 dark:text-gray-300 hover:text-primary-600 dark:hover:text-primary-400 hover:-translate-y-1 transition-all shadow-sm hover:shadow-md border border-slate-200 dark:border-gray-800"
            >
              <Github size={22} />
            </a>
            <a 
              href="https://www.linkedin.com/in/adithsingh08533" 
              target="_blank" 
              rel="noopener noreferrer"
              aria-label="LinkedIn Profile"
              className="p-3 bg-white dark:bg-[#111] rounded-full text-slate-700 dark:text-gray-300 hover:text-primary-600 dark:hover:text-primary-400 hover:-translate-y-1 transition-all shadow-sm hover:shadow-md border border-slate-200 dark:border-gray-800"
            >
              <Linkedin size={22} />
            </a>
          </div>
        </motion.div>
      </div>

      {/* Scroll Indicator */}
      <motion.div
        className="absolute bottom-10 left-1/2 transform -translate-x-1/2 cursor-pointer z-20"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 1, delay: 1 }}
        onClick={scrollToAbout}
      >
        <motion.div
          animate={{ y: [0, 8, 0] }}
          transition={{ duration: 1.5, repeat: Infinity, ease: "easeInOut" }}
          className="flex flex-col items-center text-gray-400 hover:text-primary-500 transition-colors"
        >
          <span className="text-xs uppercase tracking-widest font-semibold mb-2">Scroll</span>
          <ChevronDown size={24} />
        </motion.div>
      </motion.div>
    </section>
  )
}

export default Hero
