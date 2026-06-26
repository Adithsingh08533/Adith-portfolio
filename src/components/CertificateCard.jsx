import { memo } from 'react'
import { motion } from 'framer-motion'
import { FileText, ExternalLink, Calendar, Award } from 'lucide-react'
import Card from '@/components/ui/Card'
import Button from '@/components/ui/Button'

const CertificateCard = ({ certificate, index }) => {
  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-50px" }}
      transition={{ duration: 0.5, delay: index * 0.1 }}
      className="h-full"
    >
      <Card className="h-full flex flex-col p-6 glass-card hover:-translate-y-2 hover:shadow-premium-hover transition-all duration-300 group overflow-hidden relative">
        {/* Animated Gradient Accent */}
        <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-primary-500 via-secondary-500 to-primary-500 bg-[length:200%_100%] animate-[gradient_3s_linear_infinite] opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
        
        {/* Category Badge */}
        <div className="flex justify-between items-start mb-6">
          <span className="px-3 py-1 bg-primary-50 dark:bg-primary-900/20 text-primary-600 dark:text-primary-400 text-xs font-semibold uppercase tracking-wider rounded-full border border-primary-100 dark:border-primary-800/30">
            {certificate.category}
          </span>
          <div className="w-10 h-10 rounded-full bg-white dark:bg-[#111] flex items-center justify-center text-slate-400 group-hover:text-primary-500 group-hover:scale-110 transition-all duration-300 shadow-sm border border-slate-200 dark:border-gray-800">
            <FileText size={18} />
          </div>
        </div>

        {/* Content */}
        <div className="flex-grow">
          <h3 className="text-xl font-bold text-gray-900 dark:text-white mb-2 group-hover:text-primary-500 transition-colors">
            {certificate.title}
          </h3>
          
          <div className="flex items-center text-gray-600 dark:text-gray-400 text-sm font-medium mb-4 gap-2">
            <Award size={14} className="text-secondary-500" />
            {certificate.organization}
          </div>
          
          <p className="text-gray-600 dark:text-gray-400 text-sm leading-relaxed mb-6">
            {certificate.description}
          </p>
        </div>

        {/* Footer & Action */}
        <div className="mt-auto pt-6 border-t border-gray-100 dark:border-gray-800/60 flex items-center justify-between">
          <div className="flex items-center text-gray-500 dark:text-gray-500 text-xs font-medium gap-1.5">
            <Calendar size={12} />
            {certificate.date}
          </div>
          
          <Button 
            onClick={() => window.open(certificate.fileUrl, '_blank', 'noopener,noreferrer')}
            aria-label={`View ${certificate.title} certificate PDF`}
            variant="outline" 
            size="sm"
            className="flex items-center gap-1.5 px-3 py-1.5 text-xs bg-white dark:bg-[#0a0a0a] group-hover:bg-primary-50 dark:group-hover:bg-primary-900/20 transition-colors"
          >
            <ExternalLink size={14} />
            View Certificate
          </Button>
        </div>
      </Card>
    </motion.div>
  )
}

export default memo(CertificateCard)
