import { motion } from 'framer-motion'
import { useInView } from 'react-intersection-observer'
import Card from '@/components/ui/Card'
import { Briefcase, Calendar } from 'lucide-react'

const experiences = [
  {
    id: 1,
    role: "Software Engineering Intern",
    company: "Tech Solutions Inc.",
    duration: "May 2024 - Present",
    description: "Developed scalable backend services using Node.js and PostgreSQL. Improved API response time by 30% through query optimization and caching.",
    skills: ["Node.js", "Express", "PostgreSQL", "Redis"]
  },
  {
    id: 2,
    role: "AI/ML Developer Intern",
    company: "Innovate AI",
    duration: "Jan 2024 - Apr 2024",
    description: "Built and deployed computer vision models using YOLOv8 for real-time object detection. Integrated models into a React frontend.",
    skills: ["Python", "PyTorch", "YOLOv8", "React"]
  }
]

const Experience = () => {
  const [ref, inView] = useInView({ threshold: 0.1, triggerOnce: true })

  return (
    <section id="experience" className="py-24 bg-background-light dark:bg-background-dark relative">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          ref={ref}
          initial={{ opacity: 0, y: 50 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
        >
          <div className="text-center mb-16">
            <h2 className="text-4xl font-extrabold text-gray-900 dark:text-white mb-4 tracking-tight">
              Professional <span className="text-gradient">Experience</span>
            </h2>
            <div className="w-24 h-1 bg-gradient-to-r from-primary-500 to-secondary-500 mx-auto rounded-full mb-6"></div>
          </div>

          <div className="space-y-8 relative before:absolute before:inset-0 before:ml-5 before:-translate-x-px md:before:mx-auto md:before:translate-x-0 before:h-full before:w-0.5 before:bg-gradient-to-b before:from-transparent before:via-gray-300 dark:before:via-gray-700 before:to-transparent">
            {experiences.map((exp, index) => (
              <motion.div
                key={exp.id}
                className={`relative flex items-center justify-between md:justify-normal md:odd:flex-row-reverse group is-active`}
                initial={{ opacity: 0, y: 50 }}
                animate={inView ? { opacity: 1, y: 0 } : {}}
                transition={{ duration: 0.5, delay: index * 0.2 }}
              >
                {/* Timeline Icon */}
                <div className="flex items-center justify-center w-10 h-10 rounded-full border-4 border-white dark:border-background-dark bg-primary-500 text-white shadow shrink-0 md:order-1 md:group-odd:-translate-x-1/2 md:group-even:translate-x-1/2 z-10">
                  <Briefcase size={16} />
                </div>
                
                {/* Content */}
                <Card className="w-[calc(100%-4rem)] md:w-[calc(50%-2.5rem)] p-6 glass-card hover:-translate-y-1 transition-transform duration-300">
                  <div className="flex flex-col sm:flex-row sm:items-center justify-between mb-2">
                    <h3 className="text-xl font-bold text-gray-900 dark:text-white">{exp.role}</h3>
                    <div className="flex items-center text-primary-600 dark:text-primary-400 text-sm font-medium mt-1 sm:mt-0">
                      <Calendar size={14} className="mr-1" />
                      {exp.duration}
                    </div>
                  </div>
                  <h4 className="text-lg font-medium text-gray-700 dark:text-gray-300 mb-4">{exp.company}</h4>
                  <p className="text-gray-600 dark:text-gray-400 mb-4">{exp.description}</p>
                  
                  <div className="flex flex-wrap gap-2 mt-4">
                    {exp.skills.map(skill => (
                      <span key={skill} className="px-3 py-1 bg-primary-50 dark:bg-primary-900/30 text-primary-600 dark:text-primary-400 rounded-full text-xs font-semibold">
                        {skill}
                      </span>
                    ))}
                  </div>
                </Card>
              </motion.div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  )
}

export default Experience
