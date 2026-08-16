import { motion } from 'framer-motion'
import { useInView } from 'react-intersection-observer'
import { Code2, Brain, Database, Cpu } from 'lucide-react'

const highlights = [
  {
    icon: Brain,
    title: 'AI & Machine Learning',
    description: 'Designing intelligent systems using computer vision and deep learning to solve complex real-world problems.'
  },
  {
    icon: Code2,
    title: 'Full Stack Engineering',
    description: 'Architecting scalable and resilient web applications from highly interactive frontends to robust backends.'
  },
  {
    icon: Database,
    title: 'Backend Systems',
    description: 'Building optimized APIs, microservices, and database architectures for high-performance applications.'
  },
  {
    icon: Cpu,
    title: 'Problem Solving',
    description: 'Applying advanced algorithms and system design principles to optimize performance and scalability.'
  }
]

const About = () => {
  const [ref, inView] = useInView({ threshold: 0.1, triggerOnce: true })

  return (
    <section id="about" className="py-24 bg-gray-50 dark:bg-background-dark relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          ref={ref}
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
        >
          <div className="text-center mb-16">
            <h2 className="text-4xl font-extrabold text-gray-900 dark:text-white mb-4 tracking-tight font-display">
              About <span className="text-gradient">Me</span>
            </h2>
            <div className="w-24 h-1 bg-linear-to-r from-primary-500 to-secondary-500 mx-auto rounded-full mb-6"></div>
          </div>

          <div className="grid lg:grid-cols-2 gap-16 items-center">
            {/* Left Column: Professional Summary */}
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              animate={inView ? { opacity: 1, x: 0 } : {}}
              transition={{ duration: 0.6, delay: 0.2 }}
              className="space-y-6 text-lg text-gray-600 dark:text-gray-300 leading-relaxed"
            >
              <p className="text-lg text-gray-600 dark:text-gray-300 leading-relaxed">
                I’m a Software Engineer and AI/ML Developer who enjoys building
                practical software and exploring how technology can solve
                real-world problems. My main interests are full-stack
                development, artificial intelligence, and computer vision, with
                a focus on creating applications that are useful, reliable, and
                easy to use.
              </p>

              <p className="text-lg text-gray-600 dark:text-gray-300 leading-relaxed">
                I’ve worked with{' '}
                <strong className="text-gray-900 dark:text-white">
                  React, Node.js, Express, Python, and SQL
                </strong>{' '}
                to build full-stack applications, REST APIs, and database-driven
                systems. Alongside web development, I’ve worked on{' '}
                <strong className="text-gray-900 dark:text-white">
                  Computer Vision and Deep Learning
                </strong>{' '}
                projects using technologies such as YOLO, PyTorch, and OpenCV.
                These projects have given me experience in both developing
                software and working with machine learning models.
              </p>

              <p className="text-lg text-gray-600 dark:text-gray-300 leading-relaxed">
                I learn best by building and solving problems hands-on. I enjoy
                taking an idea from the initial concept to a working
                application, whether that means designing the frontend,
                developing the backend, working with databases, training an ML
                model, or deploying the final product. I’m always looking to
                improve my technical skills, write better code, and take on
                problems that challenge me to learn something new.
              </p>

              {/* Quick stats or signature */}
              <div className="pt-6 mt-6 border-t border-gray-200 dark:border-gray-800 grid grid-cols-3 gap-4 text-center">
                <div>
                  <div className="text-3xl font-bold text-gray-900 dark:text-white font-display">
                    5+
                  </div>
                  <div className="text-sm text-gray-500 mt-1 uppercase tracking-wide">
                    Projects Built
                  </div>
                </div>
                <div>
                  <div className="text-3xl font-bold text-gray-900 dark:text-white">
                    2026
                  </div>
                  <div className="text-sm text-gray-500 mt-1 uppercase tracking-wide">
                    B.Tech Graduate
                  </div>
                  {/*<div className="text-3xl font-bold text-gray-900 dark:text-white font-display">Fresher</div>
                  <div className="text-sm text-gray-500 mt-1 uppercase tracking-wide">Years Exp.</div>*/}
                </div>
                <div>
                  <div className="text-3xl font-bold text-gray-900 dark:text-white font-display">
                    3
                  </div>
                  <div className="text-sm text-gray-500 mt-1 uppercase tracking-wide">
                    Hackathon Wins
                  </div>
                </div>
              </div>
            </motion.div>

            {/* Right Column: Key Competencies */}
            <motion.div
              initial={{ opacity: 0, x: 30 }}
              animate={inView ? { opacity: 1, x: 0 } : {}}
              transition={{ duration: 0.6, delay: 0.4 }}
              className="grid sm:grid-cols-2 gap-6"
            >
              {highlights.map((item, index) => {
                const Icon = item.icon
                return (
                  <div
                    key={index}
                    className="p-6 bg-white dark:bg-[#111] rounded-2xl border border-gray-100 dark:border-gray-800 shadow-xl shadow-gray-200/20 dark:shadow-none hover:-translate-y-1 hover:border-primary-500/30 transition-all duration-300 group"
                  >
                    <div className="w-12 h-12 rounded-xl bg-primary-50 dark:bg-primary-900/20 flex items-center justify-center mb-4 text-primary-600 dark:text-primary-400 group-hover:scale-110 transition-transform">
                      <Icon size={24} />
                    </div>
                    <h3 className="text-xl font-bold text-gray-900 dark:text-white mb-2">
                      {item.title}
                    </h3>
                    <p className="text-gray-600 dark:text-gray-400 text-sm leading-relaxed">
                      {item.description}
                    </p>
                  </div>
                )
              })}
            </motion.div>
          </div>
        </motion.div>
      </div>
    </section>
  )
}

export default About
