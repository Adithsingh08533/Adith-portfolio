import { motion } from 'framer-motion'
import { ChevronDown, Download, Mail } from 'lucide-react'
import { useTypingEffect } from '@/hooks/useTypingEffect'
import Button from '@/components/ui/Button'
import munnar from '@/assets/munnar.jpg'

const Hero = () => {
  const typedText = useTypingEffect(
    ['Frontend Developer', 'Full Stack Enthusiast', 'Problem Solver'],
    100,
    50,
    2000
  )

  const scrollToAbout = () => {
    document.querySelector('#about')?.scrollIntoView({ behavior: 'smooth' })
  }

  const scrollToContact = () => {
    document.querySelector('#contact')?.scrollIntoView({ behavior: 'smooth' })
  }

  return (
    <section
      id="hero"
      className="min-h-screen flex items-center justify-center bg-gradient-to-br from-primary-50 to-secondary-50 dark:from-gray-900 dark:to-gray-800 relative overflow-hidden"
    >
      {/* Background Animation */}
      <div className="absolute inset-0">
        <div className="absolute top-20 left-10 w-72 h-72 bg-primary-200 dark:bg-primary-900/30 rounded-full mix-blend-multiply filter blur-xl opacity-70 animate-pulse"></div>
        <div
          className="absolute top-40 right-10 w-72 h-72 bg-secondary-200 dark:bg-secondary-900/30 rounded-full mix-blend-multiply filter blur-xl opacity-70 animate-pulse"
          style={{ animationDelay: '2s' }}
        ></div>
        <div
          className="absolute -bottom-8 left-20 w-72 h-72 bg-accent-200 dark:bg-accent-900/30 rounded-full mix-blend-multiply filter blur-xl opacity-70 animate-pulse"
          style={{ animationDelay: '4s' }}
        ></div>
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, ease: 'easeOut' }}
        >
          {/* Profile Image */}
          <motion.div
            className="mx-auto mt-20 mb-8 w-48 h-48 rounded-full border-4 border-primary-500 overflow-hidden shadow-lg transform transition-transform duration-300 hover:scale-110"
            initial={{ scale: 0 }}
            animate={{ scale: 1.05 }}
            transition={{ duration: 0.5, delay: 0.2 }}
          >
            <img
              src={munnar} // your image import
              alt="Profile"
              className="w-full h-full object-cover"
            />
          </motion.div>

          {/* Name */}
          <motion.h1
            className="text-5xl md:text-7xl font-bold text-gray-900 dark:text-white mb-4"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.4 }}
          >
            Adith Singh
          </motion.h1>

          {/* Subtitle */}
          <motion.p
            className="text-xl md:text-2xl text-gray-600 dark:text-gray-300 mb-6"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.6 }}
          >
            Final Year B.Tech CSE
          </motion.p>

          {/* Typing Animation */}
          <motion.div
            className="text-2xl md:text-3xl font-semibold mb-8 h-12"
            style={{
              background: 'linear-gradient(to right, #4f46e5, #ec4899)',
              WebkitBackgroundClip: 'text',
              WebkitTextFillColor: 'transparent',
            }}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.8 }}
          >
            <span className="inline-block border-r-2 border-current pr-1">
              {typedText}
            </span>
          </motion.div>

          {/* Description */}
          <motion.p
            className="text-lg text-gray-600 dark:text-gray-300 mb-12 max-w-3xl mx-auto"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 1.0 }}
          >
            Passionate about creating innovative web solutions and exploring
            cutting-edge technologies. I love turning complex problems into
            simple, beautiful designs.
          </motion.p>

          {/* CTA Buttons */}
          <motion.div
            className="flex flex-col sm:flex-row gap-4 justify-center items-center"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 1.2 }}
          >
            <Button
              onClick={scrollToContact}
              className="flex items-center gap-2"
              size="lg"
            >
              <Mail size={20} />
              Get In Touch
            </Button>
            <Button
              onClick={() => {
                const resumeUrl =
                  import.meta.env.VITE_RESUME_PDF_URL || '/resume.pdf'
                window.open(resumeUrl, '_blank')
              }}
              variant="outline"
              className="flex items-center gap-2"
              size="lg"
            >
              <Download size={20} />
              Download Resume
            </Button>
          </motion.div>
        </motion.div>

        {/* Scroll Indicator */}
        <motion.div
          className="absolute bottom-8 left-1/2 transform -translate-x-1/2"
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 1.4 }}
        >
          <motion.button
            onClick={scrollToAbout}
            className="text-gray-600 dark:text-gray-400 hover:text-primary-600 dark:hover:text-primary-400 transition-colors"
            animate={{ y: [0, 10, 0] }}
            transition={{ duration: 2, repeat: Infinity }}
          >
            <ChevronDown size={32} />
          </motion.button>
        </motion.div>
      </div>
    </section>
  )
}

export default Hero
