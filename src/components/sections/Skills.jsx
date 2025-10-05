import { motion } from 'framer-motion'
import { useInView } from 'react-intersection-observer'
import Card from '@/components/ui/Card'

const Skills = () => {
  const [ref, inView] = useInView({ threshold: 0.1, triggerOnce: true })

  const skillCategories = [
    {
      title: 'Programming Languages',
      skills: [
        { name: 'C/C++', level: 85, color: 'from-blue-500 to-blue-600' },
        { name: 'Python', level: 80, color: 'from-yellow-500 to-yellow-600' },
        { name: 'Java', level: 75, color: 'from-red-500 to-red-600' },
        { name: 'Dart', level: 70, color: 'from-cyan-500 to-cyan-600' },
      ],
    },
    {
      title: 'Web Technologies',
      skills: [
        { name: 'HTML', level: 90, color: 'from-orange-500 to-orange-600' },
        { name: 'CSS', level: 85, color: 'from-blue-500 to-blue-600' },
        { name: 'JavaScript', level: 88, color: 'from-yellow-500 to-yellow-600' },
        { name: 'React', level: 85, color: 'from-cyan-500 to-cyan-600' },
      ],
    },
    {
      title: 'Backend & Database',
      skills: [
        { name: 'Node.js', level: 80, color: 'from-green-500 to-green-600' },
        { name: 'Express.js', level: 78, color: 'from-pink-600 to-pink-700' },
        { name: 'MongoDB', level: 75, color: 'from-green-600 to-green-700' },
        { name: 'SQLite', level: 70, color: 'from-blue-600 to-blue-700' },
      ],
    },
    {
      title: 'Tools & Frameworks',
      skills: [
        { name: 'Tailwind CSS', level: 88, color: 'from-teal-500 to-teal-600' },
        { name: 'Git', level: 85, color: 'from-orange-600 to-orange-700' },
        { name: 'VS Code', level: 90, color: 'from-blue-500 to-blue-600' },
        { name: 'Figma', level: 75, color: 'from-purple-500 to-purple-600' },
      ],
    },
  ]

  const ProgressBar = ({ skill, index, categoryIndex }) => (
    <motion.div
      key={skill.name}
      className="mb-6"
      initial={{ opacity: 0, x: -50 }}
      animate={inView ? { opacity: 1, x: 0 } : {}}
      transition={{ 
        duration: 0.6, 
        delay: 0.4 + categoryIndex * 0.2 + index * 0.1 
      }}
    >
      <div className="flex justify-between items-center mb-2">
        <span className="text-sm font-medium text-gray-700 dark:text-gray-300">
          {skill.name}
        </span>
        <span className="text-sm text-gray-500 dark:text-gray-400">
          {skill.level}%
        </span>
      </div>
      <div className="w-full bg-gray-200 dark:bg-gray-700 rounded-full h-2">
        <motion.div
          className={`h-2 rounded-full bg-gradient-to-r ${skill.color}`}
          initial={{ width: 0 }}
          animate={inView ? { width: `${skill.level}%` } : { width: 0 }}
          transition={{ 
            duration: 1.5, 
            delay: 0.6 + categoryIndex * 0.2 + index * 0.1,
            ease: "easeOut"
          }}
        />
      </div>
    </motion.div>
  )

  return (
    <section id="skills" className="py-20 bg-white dark:bg-gray-900">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          ref={ref}
          initial={{ opacity: 0, y: 50 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
        >
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-gray-900 dark:text-white mb-4">
              Skills & Technologies
            </h2>
            <div className="w-24 h-1 bg-gradient-to-r from-primary-500 to-secondary-500 mx-auto mb-6"></div>
            <p className="text-lg text-gray-600 dark:text-gray-300 max-w-3xl mx-auto">
              Here are the technologies and tools I work with to bring ideas to life.
              I&apos;m constantly learning and exploring new technologies to stay current.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {skillCategories.map((category, categoryIndex) => (
              <motion.div
                key={category.title}
                initial={{ opacity: 0, y: 30 }}
                animate={inView ? { opacity: 1, y: 0 } : {}}
                transition={{ duration: 0.6, delay: 0.2 + categoryIndex * 0.1 }}
              >
                <Card className="p-6 h-full">
                  <h3 className="text-xl font-semibold text-gray-900 dark:text-white mb-6 flex items-center">
                    <div className="w-3 h-3 bg-gradient-to-r from-primary-500 to-secondary-500 rounded-full mr-3"></div>
                    {category.title}
                  </h3>
                  <div>
                    {category.skills.map((skill, index) => (
                      <ProgressBar 
                        key={skill.name}
                        skill={skill} 
                        index={index} 
                        categoryIndex={categoryIndex}
                      />
                    ))}
                  </div>
                </Card>
              </motion.div>
            ))}
          </div>

          {/* Additional Skills */}
          <motion.div
            className="mt-16 text-center"
            initial={{ opacity: 0, y: 30 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.6, delay: 0.8 }}
          >
            <h3 className="text-2xl font-semibold text-gray-900 dark:text-white mb-6">
              Other Skills
            </h3>
            <div className="flex flex-wrap justify-center gap-3">
              {[
                'Responsive Design',
                'RESTful APIs',
                'Agile Methodology',
                'Problem Solving',
                'Team Collaboration',
                'Code Review',
                'Testing',
                'Deployment',
                'Performance Optimization',
                'UI/UX Design',
              ].map((skill, index) => (
                <motion.span
                  key={skill}
                  className="px-4 py-2 bg-gradient-to-r from-primary-100 to-secondary-100 dark:from-primary-900/30 dark:to-secondary-900/30 text-gray-700 dark:text-gray-300 rounded-full text-sm font-medium"
                  initial={{ opacity: 0, scale: 0 }}
                  animate={inView ? { opacity: 1, scale: 1 } : {}}
                  transition={{ duration: 0.3, delay: 0.9 + index * 0.05 }}
                >
                  {skill}
                </motion.span>
              ))}
            </div>
          </motion.div>
        </motion.div>
      </div>
    </section>
  )
}

export default Skills