import { motion } from 'framer-motion'
import { useInView } from 'react-intersection-observer'
import CertificateCard from '@/components/CertificateCard'
import { certificates } from '@/data/certificates'

const Certifications = () => {
  const [ref, inView] = useInView({ threshold: 0.05, triggerOnce: true })

  return (
    <section id="certifications" className="py-24 bg-background-light dark:bg-background-dark relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          ref={ref}
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
        >
          <div className="text-center mb-16">
            <h2 className="text-4xl font-extrabold text-gray-900 dark:text-white mb-4 tracking-tight font-display">
              Licenses & <span className="text-gradient">Certifications</span>
            </h2>
            <div className="w-24 h-1 bg-gradient-to-r from-primary-500 to-secondary-500 mx-auto rounded-full mb-6"></div>
            <p className="text-lg text-gray-600 dark:text-gray-400 max-w-2xl mx-auto">
              Continuous learning is core to my development philosophy. Here are my professional certifications and training accomplishments.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-6 sm:gap-8">
            {certificates.map((cert, index) => (
              <CertificateCard 
                key={cert.id} 
                certificate={cert} 
                index={index} 
              />
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  )
}

export default Certifications
