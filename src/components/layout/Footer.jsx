import { motion } from 'framer-motion'
import { Github, Linkedin, Mail, ArrowUp } from 'lucide-react'

const Footer = () => {
  const currentYear = new Date().getFullYear()

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' })
  }

  return (
    <footer className="bg-white dark:bg-[#0a0a0a] border-t border-slate-200 dark:border-gray-900 py-12 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row justify-between items-center gap-6">

          <div className="text-center md:text-left">
            <h3 className="text-2xl font-bold bg-gradient-to-r from-primary-500 to-secondary-500 bg-clip-text text-transparent font-display mb-2">
              Adith Singh
            </h3>
            <p className="text-gray-500 dark:text-gray-400 text-sm">
              Building intelligent systems and scalable applications.
            </p>
          </div>

          <div className="flex gap-4">
            <a href="https://github.com/Adithsingh08533" target="_blank" rel="noopener noreferrer" aria-label="GitHub" className="p-2 text-slate-500 hover:text-primary-600 dark:hover:text-primary-400 transition-colors">
              <Github size={20} />
            </a>
            <a href="https://www.linkedin.com/in/adithsingh08533" target="_blank" rel="noopener noreferrer" aria-label="LinkedIn" className="p-2 text-slate-500 hover:text-primary-600 dark:hover:text-primary-400 transition-colors">
              <Linkedin size={20} />
            </a>
            <a href="mailto:adithsingh08533@gmail.com" aria-label="Email" className="p-2 text-slate-500 hover:text-primary-600 dark:hover:text-primary-400 transition-colors">
              <Mail size={20} />
            </a>
          </div>

        </div>

        <div className="mt-8 pt-8 border-t border-slate-200 dark:border-gray-900 flex flex-col md:flex-row justify-between items-center gap-4 text-sm text-slate-500 dark:text-gray-500">
          <p>
            &copy; {currentYear} Adith Singh. All rights reserved.
          </p>
          
          <p className="font-medium">
            Designed & Developed by Adith Singh
          </p>

          <button
            onClick={scrollToTop}
            className="flex items-center gap-2 text-sm text-gray-500 hover:text-primary-500 transition-colors"
          >
            Back to top <ArrowUp size={16} />
          </button>
        </div>
      </div>
    </footer>
  )
}

export default Footer