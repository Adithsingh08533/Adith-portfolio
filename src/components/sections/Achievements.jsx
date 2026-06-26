import { motion } from 'framer-motion'
import { useInView } from 'react-intersection-observer'
import Card from '@/components/ui/Card'
import { Trophy, Award, Star } from 'lucide-react'

const achievementsList = [
  {
    id: 1,
    title: "Hackathon Winner - AI Track",
    organization: "Global Tech Summit 2023",
    description: "Secured 1st place among 50+ teams by building an innovative computer vision application for accessibility.",
    icon: Trophy,
    color: "from-yellow-400 to-orange-500"
  },
  {
    id: 2,
    title: "AWS Certified Developer",
    organization: "Amazon Web Services",
    description: "Demonstrated proficiency in developing, deploying, and debugging cloud-based applications using AWS.",
    icon: Award,
    color: "from-blue-400 to-indigo-500"
  },
  {
    id: 3,
    title: "Open Source Contributor",
    organization: "TensorFlow & React",
    description: "Recognized contributor to major open-source repositories, focusing on performance optimizations and bug fixes.",
    icon: Star,
    color: "from-purple-400 to-pink-500"
  }
]

const Achievements = () => {
  const [ref, inView] = useInView({ threshold: 0.1, triggerOnce: true })

  return (
    <section id="achievements" className="py-24 bg-gray-50 dark:bg-[#0f0f0f] relative overflow-hidden">
      {/* Decorative background element */}
      <div className="absolute top-0 right-0 -mr-40 -mt-40 w-96 h-96 rounded-full bg-secondary-500/10 dark:bg-secondary-500/5 blur-3xl"></div>
      <div className="absolute bottom-0 left-0 -ml-40 -mb-40 w-96 h-96 rounded-full bg-primary-500/10 dark:bg-primary-500/5 blur-3xl"></div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <motion.div
          ref={ref}
          initial={{ opacity: 0, y: 50 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
        >
          <div className="text-center mb-16">
            <h2 className="text-4xl font-extrabold text-gray-900 dark:text-white mb-4 tracking-tight">
              Awards & <span className="text-gradient">Achievements</span>
            </h2>
            <div className="w-24 h-1 bg-gradient-to-r from-primary-500 to-secondary-500 mx-auto rounded-full mb-6"></div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {achievementsList.map((item, index) => {
              const Icon = item.icon
              return (
                <motion.div
                  key={item.id}
                  initial={{ opacity: 0, y: 30 }}
                  animate={inView ? { opacity: 1, y: 0 } : {}}
                  transition={{ duration: 0.5, delay: index * 0.15 }}
                >
                  <Card className="h-full p-8 glass-card hover:-translate-y-2 hover:shadow-2xl hover:shadow-primary-500/10 transition-all duration-300 group">
                    <div className={`w-14 h-14 rounded-2xl bg-gradient-to-br ${item.color} flex items-center justify-center mb-6 text-white shadow-lg transform group-hover:scale-110 transition-transform duration-300`}>
                      <Icon size={28} />
                    </div>
                    <h3 className="text-xl font-bold text-gray-900 dark:text-white mb-2 group-hover:text-primary-500 dark:group-hover:text-primary-400 transition-colors">
                      {item.title}
                    </h3>
                    <p className="text-sm font-semibold text-gray-500 dark:text-gray-400 mb-4 uppercase tracking-wider">
                      {item.organization}
                    </p>
                    <p className="text-gray-600 dark:text-gray-300 leading-relaxed">
                      {item.description}
                    </p>
                  </Card>
                </motion.div>
              )
            })}
          </div>
        </motion.div>
      </div>
    </section>
  )
}

export default Achievements
