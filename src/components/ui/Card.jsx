import { memo } from 'react'
import { motion } from 'framer-motion'

const Card = ({ 
  children, 
  className = '', 
  hover = false, 
  ...props 
}) => {
  return (
    <motion.div
      className={`bg-white dark:bg-[#111] rounded-2xl shadow-premium dark:shadow-none border border-slate-200/80 dark:border-gray-800 transition-all duration-300 ${className}`}
      whileHover={hover ? { 
        y: -4, 
        shadow: '0 20px 25px -5px rgb(0 0 0 / 0.1), 0 8px 10px -6px rgb(0 0 0 / 0.1)' 
      } : {}}
      transition={{ duration: 0.2 }}
      {...props}
    >
      {children}
    </motion.div>
  )
}

export default memo(Card)