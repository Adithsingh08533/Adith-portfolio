import { motion } from 'framer-motion'
import { useInView } from 'react-intersection-observer'
import { Download, FileText, ExternalLink } from 'lucide-react'
import Button from '@/components/ui/Button'
import Card from '@/components/ui/Card'

const Resume = () => {
  const [ref, inView] = useInView({ threshold: 0.1, triggerOnce: true })
  
  const resumeUrl = import.meta.env.VITE_RESUME_PDF_URL || '/resume.pdf'

  const handleDownload = () => {
    const link = document.createElement('a')
    link.href = resumeUrl
    link.download = 'Adith_Singh_Resume.pdf'
    link.click()
  }

  const handleView = () => {
    window.open(resumeUrl, '_blank')
  }

  return (
    <section id="resume" className="py-20 bg-white dark:bg-gray-900">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          ref={ref}
          initial={{ opacity: 0, y: 50 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
        >
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-gray-900 dark:text-white mb-4">
              Resume
            </h2>
            <div className="w-24 h-1 bg-gradient-to-r from-primary-500 to-secondary-500 mx-auto mb-6"></div>
            <p className="text-lg text-gray-600 dark:text-gray-300 max-w-3xl mx-auto">
              Download my resume or view it online to learn more about my experience, 
              education, and professional journey.
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            {/* Resume Actions */}
            <motion.div
              className="lg:col-span-1"
              initial={{ opacity: 0, x: -50 }}
              animate={inView ? { opacity: 1, x: 0 } : {}}
              transition={{ duration: 0.6, delay: 0.2 }}
            >
              <Card className="p-6">
                <div className="text-center mb-6">
                  <div className="w-16 h-16 bg-gradient-to-r from-primary-500 to-secondary-500 rounded-full flex items-center justify-center mx-auto mb-4">
                    <FileText className="text-white" size={24} />
                  </div>
                  <h3 className="text-xl font-semibold text-gray-900 dark:text-white mb-2">
                    My Resume
                  </h3>
                  <p className="text-gray-600 dark:text-gray-300 text-sm">
                    Updated November 2024
                  </p>
                </div>

                <div className="space-y-4">
                  <Button
                    onClick={handleDownload}
                    className="w-full flex items-center justify-center gap-2"
                  >
                    <Download size={20} />
                    Download PDF
                  </Button>
                  
                  <Button
                    onClick={handleView}
                    variant="outline"
                    className="w-full flex items-center justify-center gap-2"
                  >
                    <ExternalLink size={20} />
                    View Online
                  </Button>
                </div>

                {/* Quick Stats */}
                <div className="mt-8 pt-6 border-t border-gray-200 dark:border-gray-700">
                  <h4 className="font-semibold text-gray-900 dark:text-white mb-4">
                    Quick Overview
                  </h4>
                  <div className="space-y-3 text-sm">
                    <div className="flex justify-between">
                      <span className="text-gray-600 dark:text-gray-400">Education:</span>
                      <span className="text-gray-900 dark:text-white font-medium">B.Tech CSE</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-gray-600 dark:text-gray-400">Experience:</span>
                      <span className="text-gray-900 dark:text-white font-medium">2+ Years</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-gray-600 dark:text-gray-400">Projects:</span>
                      <span className="text-gray-900 dark:text-white font-medium">15+</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-gray-600 dark:text-gray-400">Skills:</span>
                      <span className="text-gray-900 dark:text-white font-medium">Full Stack</span>
                    </div>
                  </div>
                </div>
              </Card>
            </motion.div>

            {/* Resume Preview */}
            <motion.div
              className="lg:col-span-2"
              initial={{ opacity: 0, x: 50 }}
              animate={inView ? { opacity: 1, x: 0 } : {}}
              transition={{ duration: 0.6, delay: 0.4 }}
            >
              <Card className="p-0 overflow-hidden h-96 lg:h-[600px]">
                <div className="h-full bg-gray-100 dark:bg-gray-800 flex items-center justify-center">
                  <iframe
                    src={`${resumeUrl}#toolbar=0`}
                    title="Resume Preview"
                    className="w-full h-full border-none"
                    onError={() => {
                      // Fallback if iframe fails to load
                      console.log('PDF preview failed to load')
                    }}
                  >
                    <div className="text-center p-8">
                      <FileText size={48} className="text-gray-400 mx-auto mb-4" />
                      <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-2">
                        Resume Preview
                      </h3>
                      <p className="text-gray-600 dark:text-gray-300 mb-4">
                        Unable to display PDF preview in this browser.
                      </p>
                      <Button onClick={handleView} className="flex items-center gap-2">
                        <ExternalLink size={16} />
                        View Full Resume
                      </Button>
                    </div>
                  </iframe>
                </div>
              </Card>
            </motion.div>
          </div>

          {/* Additional Information */}
          <motion.div
            className="mt-12 text-center"
            initial={{ opacity: 0, y: 30 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.6, delay: 0.6 }}
          >
            <p className="text-gray-600 dark:text-gray-300 mb-4">
              Have questions about my background or experience?
            </p>
            <Button
              onClick={() => {
                document.querySelector('#contact')?.scrollIntoView({ behavior: 'smooth' })
              }}
              variant="outline"
            >
              Let&apos;s Talk
            </Button>
          </motion.div>
        </motion.div>
      </div>
    </section>
  )
}

export default Resume