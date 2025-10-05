import { motion } from 'framer-motion'
import { useInView } from 'react-intersection-observer'
import { Code, Laptop, Users, Lightbulb } from 'lucide-react'
import Card from '@/components/ui/Card'
import clgimg from '@/assets/clgimg.jpg'

const About = () => {
  const [ref, inView] = useInView({ threshold: 0.1, triggerOnce: true })

  const highlights = [
    {
      icon: Code,
      title: 'Clean Code',
      description:
        'Writing maintainable, scalable, and well-documented code that follows industry best practices.',
    },
    {
      icon: Laptop,
      title: 'Modern Tech',
      description:
        'Staying updated with the latest technologies and frameworks to deliver cutting-edge solutions.',
    },
    {
      icon: Users,
      title: 'Collaboration',
      description:
        'Strong team player with excellent communication skills and experience in agile development.',
    },
    {
      icon: Lightbulb,
      title: 'Innovation',
      description:
        'Passionate about finding creative solutions to complex problems and continuous learning.',
    },
  ]

  return (
    <section id="about" className="py-20 bg-white dark:bg-gray-900">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          ref={ref}
          initial={{ opacity: 0, y: 50 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
        >
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-gray-900 dark:text-white mb-4">
              About Me
            </h2>
            <div className="w-24 h-1 bg-gradient-to-r from-primary-500 to-secondary-500 mx-auto"></div>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center mb-16">
            <motion.div
              initial={{ opacity: 0, x: -50 }}
              animate={inView ? { opacity: 1, x: 0 } : {}}
              transition={{ duration: 0.6, delay: 0.2 }}
            >
              <div className="relative">
                <div className="w-full h-96 bg-gradient-to-br from-primary-100 to-secondary-100 dark:from-primary-900/30 dark:to-secondary-900/30 rounded-2xl flex items-center justify-center">
                  <img
                    src={clgimg}
                    alt="Big Image"
                    className="max-w-full max-h-full object-contain"
                  />
                </div>
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: 50 }}
              animate={inView ? { opacity: 1, x: 0 } : {}}
              transition={{ duration: 0.6, delay: 0.4 }}
            >
              <h3 className="text-2xl font-semibold text-gray-900 dark:text-white mb-6">
                Hello! I&apos;m Adith Singh
              </h3>
              <div className="prose dark:prose-invert max-w-none">
                <p className="text-gray-600 dark:text-gray-300 mb-4">
                  I&apos;m a final year B.Tech Computer Science Engineering (Artifical Intelligence and Machine Learning)
                  student with a passion for creating innovative web
                  applications and solving complex problems through code. My
                  journey in tech began with curiosity about how things work
                  behind the scenes, and it has evolved into a deep love for
                  full-stack development.
                </p>
                <p className="text-gray-600 dark:text-gray-300 mb-4">
                  Throughout my academic journey, I&apos;ve worked on various
                  projects that have helped me understand the importance of
                  user-centered design, clean architecture, and scalable
                  solutions. I enjoy the entire development process, from
                  ideation and planning to deployment and maintenance.
                </p>
                <p className="text-gray-600 dark:text-gray-300">
                  When I&apos;m not coding, you can find me exploring new
                  technologies, contributing to open-source projects, or
                  learning about emerging trends in software development. I
                  believe in continuous learning and am always excited to take
                  on new challenges.
                </p>
              </div>
            </motion.div>
          </div>

          {/* Highlights */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {highlights.map((item, index) => (
              <motion.div
                key={item.title}
                initial={{ opacity: 0, y: 30 }}
                animate={inView ? { opacity: 1, y: 0 } : {}}
                transition={{ duration: 0.6, delay: 0.6 + index * 0.1 }}
              >
                <Card hover className="p-6 h-full text-center">
                  <div className="flex justify-center mb-4">
                    <div className="w-16 h-16 bg-gradient-to-r from-primary-500 to-secondary-500 rounded-full flex items-center justify-center">
                      <item.icon className="text-white" size={24} />
                    </div>
                  </div>
                  <h4 className="text-xl font-semibold text-gray-900 dark:text-white mb-2">
                    {item.title}
                  </h4>
                  <p className="text-gray-600 dark:text-gray-300 text-sm">
                    {item.description}
                  </p>
                </Card>
              </motion.div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  )
}

export default About
