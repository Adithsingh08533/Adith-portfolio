import { motion } from 'framer-motion'
import { useInView } from 'react-intersection-observer'
import { Github, ExternalLink, /*ArrowRight*/ } from 'lucide-react'
import Button from '@/components/ui/Button'
//import Card from '@/components/ui/Card'

import visionpathThumb from '@/assets/visionpath_thumb.png'
import bridgeguardThumb from '@/assets/bridgeguard_thumb.png'
import quickbiteThumb from '@/assets/quickbite_thumb.png'
import taskmanagerThumb from '@/assets/taskmanager_thumb.png'
import expenseThumb from '@/assets/expense_thumb.png'
import dogbreedThumb from '@/assets/dogbreed_thumb.png'

const projects = [
  {
    id: 1,
    title: 'QuickBite',
    subtitle: 'Full Stack Food Delivery',
    description: 'A scalable food delivery platform featuring real-time order tracking, secure payments, and a responsive restaurant dashboard.',
    features: ['Real-time tracking', 'Payment gateway', 'Restaurant Admin Panel'],
    challenges: 'Ensuring real-time state synchronization across thousands of active orders.',
    architecture: 'React frontend, Node.js/Express API, PostgreSQL with Redis caching.',
    achievements: 'Handled 500+ concurrent user sessions in load testing.',
    image: quickbiteThumb,
    tags: ['React', 'Node.js', 'PostgreSQL', 'JWT', 'Full Stack'],
    github: 'https://github.com/Adithsingh08533/quickbite-food-delivery.git',
    live: 'https://quickbite-food-delivery-opal.vercel.app'
  },

  {
    id: 2,
    title: 'Team Task Manager',
    subtitle: 'Collaborative Workspace',
    description: 'A robust project management tool with Kanban boards, role-based access control, and team collaboration features.',
    features: ['Kanban boards', 'RBAC', 'Activity logging'],
    challenges: 'Designing a flexible database schema for dynamic task workflows.',
    architecture: 'React frontend with Express/MySQL backend.',
    achievements: 'Adopted by 3 student organizations for project management.',
    image: taskmanagerThumb,
    tags: ['React', 'Express', 'MySQL', 'Authentication'],
    github: 'https://github.com/Adithsingh08533/taskmanager-fullstack.git',
    live: 'https://taskmanager-fullstack-roan.vercel.app'
  },

  {
    id: 3,
    title: 'Expense Tracker',
    subtitle: 'Financial Dashboard',
    description: 'A personal finance application providing insightful charts, budget tracking, and automated categorization of expenses.',
    features: ['Interactive charts', 'Budget alerts', 'Data export'],
    challenges: 'Rendering complex financial visualizations smoothly on mobile.',
    architecture: 'MERN Stack (MongoDB, Express, React, Node.js) with Chart.js.',
    achievements: 'Zero-latency UI updates using optimistic rendering.',
    image: expenseThumb,
    tags: ['MERN Stack', 'Charts', 'Authentication'],
    github: 'https://github.com/Adithsingh08533/expense-tracker.git',
    live: 'https://expense-tracker-eight-livid-90.vercel.app'
  },

  {
    id: 4,
    title: 'VisionPath',
    subtitle: 'AI Navigation Assistant',
    description: 'An intelligent navigation assistant utilizing computer vision to detect obstacles and provide real-time audio feedback for visually impaired users.',
    features: ['Real-time object detection', 'Audio feedback engine', 'Low-latency processing'],
    challenges: 'Optimizing YOLOv8 for edge devices with limited compute.',
    architecture: 'Python backend with OpenCV and YOLOv8, integrated with a lightweight frontend.',
    achievements: 'Achieved 30FPS inference on edge devices.',
    image: visionpathThumb,
    tags: ['YOLOv8', 'OpenCV', 'Python', 'Computer Vision'],
    github: 'https://github.com/Adithsingh08533/VisionPath-AI.git',
    live: 'https://demo.com'
  },

  {
    id: 5,
    title: 'BridgeGuard AI',
    subtitle: 'Bridge Defect Detection',
    description: 'A deep learning system that analyzes drone imagery of bridges to detect structural defects like cracks and corrosion with high accuracy.',
    features: ['High-res image processing', 'Defect classification', 'Automated reporting'],
    challenges: 'Handling massive 4K drone imagery without memory overflow.',
    architecture: 'Custom CNN architecture trained on structural data.',
    achievements: '94% accuracy in crack detection, deployed for field testing.',
    image: bridgeguardThumb,
    tags: ['YOLOv8', 'Deep Learning', 'Computer Vision', 'Python'],
    github: 'https://github.com/Adithsingh08533/BridgeDefect.git',
    live: 'https://demo.com'
  },

  {
    id: 6,
    title: 'Dog Breed Detection',
    subtitle: 'ML Classifier App',
    description: 'An interactive web application that classifies dog breeds from user-uploaded images using a custom-trained Convolutional Neural Network.',
    features: ['Drag & drop upload', 'Confidence scores', 'Breed information'],
    challenges: 'Fine-tuning the model to distinguish visually similar breeds.',
    architecture: 'TensorFlow/Keras model served via a Flask REST API.',
    achievements: 'Classifies over 120 breeds with 89% top-1 accuracy.',
    image: dogbreedThumb,
    tags: ['CNN', 'TensorFlow', 'Flask', 'Python'],
    github: 'https://github.com/Adithsingh08533/Dog-Breed-Detection-And-Game.git',
    live: 'https://dog-breed-detector.streamlit.app'
  }
]

const Projects = () => {
  const [ref, inView] = useInView({ threshold: 0.05, triggerOnce: true })

  return (
    <section id="projects" className="py-24 bg-gray-50 dark:bg-background-dark relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          ref={ref}
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
        >
          <div className="text-center mb-20">
            <h2 className="text-4xl font-extrabold text-gray-900 dark:text-white mb-4 tracking-tight font-display">
              Featured <span className="text-gradient">Projects</span>
            </h2>
            <div className="w-24 h-1 bg-linear-to-r from-primary-500 to-secondary-500 mx-auto rounded-full mb-6"></div>
            <p className="text-lg text-gray-600 dark:text-gray-400 max-w-2xl mx-auto">
              A selection of my best work across full-stack development and artificial intelligence, showcasing my problem-solving approach.
            </p>
          </div>

          <div className="space-y-24">
            {projects.map((project, index) => {
              const isEven = index % 2 === 0
              return (
                <motion.div
                  key={project.id}
                  className={`flex flex-col ${isEven ? 'lg:flex-row' : 'lg:flex-row-reverse'} gap-12 items-center`}
                  initial={{ opacity: 0, y: 50 }}
                  animate={inView ? { opacity: 1, y: 0 } : {}}
                  transition={{ duration: 0.7, delay: index * 0.15 }}
                >
                  {/* Image Container */}
                  <div className="w-full lg:w-1/2 group relative rounded-2xl overflow-hidden shadow-premium dark:shadow-none bg-[#111]">
                    <div className="absolute inset-0 bg-primary-500/10 group-hover:bg-transparent transition-colors duration-500 z-10"></div>
                    <img
                      src={project.image}
                      alt={`${project.title} screenshot`}
                      loading="lazy"
                      className="w-full h-auto object-cover transform group-hover:scale-105 transition-transform duration-700 ease-in-out"
                    />
                  </div>

                  {/* Content Container */}
                  <div className="w-full lg:w-1/2 space-y-6">
                    <div>
                      <p className="text-primary-600 dark:text-primary-400 font-bold uppercase tracking-wider text-sm mb-1">
                        {project.subtitle}
                      </p>
                      <h3 className="text-3xl font-extrabold text-gray-900 dark:text-white mb-4">
                        {project.title}
                      </h3>
                      <p className="text-gray-600 dark:text-gray-300 text-lg leading-relaxed bg-white dark:bg-[#111] p-6 rounded-xl border border-slate-200/80 dark:border-gray-800 shadow-premium dark:shadow-sm relative z-20 ml-0 lg:-ml-12 lg:mr-0 xl:w-[110%]">
                        {project.description}
                      </p>
                    </div>

                    {/* Tech Stack */}
                    <div className="flex flex-wrap gap-2 pt-2">
                      {project.tags.map(tag => (
                        <span key={tag} className="px-3 py-1 bg-slate-50 dark:bg-gray-800 text-slate-700 dark:text-gray-300 text-sm font-semibold rounded-lg border border-slate-200 dark:border-gray-700 hover:-translate-y-0.5 hover:shadow-sm transition-all cursor-default">
                          {tag}
                        </span>
                      ))}
                    </div>

                    {/* Deep Dive Details */}
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-sm text-gray-600 dark:text-gray-400 pt-4 border-t border-gray-200 dark:border-gray-800">
                      <div>
                        <strong className="text-gray-900 dark:text-white block mb-1">Key Features:</strong>
                        <ul className="list-disc pl-4 space-y-1">
                          {project.features.map(f => <li key={f}>{f}</li>)}
                        </ul>
                      </div>
                      <div className="space-y-3">
                        <div>
                          <strong className="text-gray-900 dark:text-white block">Architecture:</strong>
                          <span>{project.architecture}</span>
                        </div>
                        <div>
                          <strong className="text-gray-900 dark:text-white block">Achievement:</strong>
                          <span className="text-primary-600 dark:text-primary-400 font-medium">{project.achievements}</span>
                        </div>
                      </div>
                    </div>

                    {/* Actions */}
                    <div className="flex gap-4 pt-4">
                      {project.github && (
                        <Button
                          onClick={() => window.open(project.github, '_blank')}
                          aria-label={`View ${project.title} source code on GitHub`}
                          className="flex items-center gap-2"
                        >
                          <Github size={18} />
                          Source Code
                        </Button>
                      )}
                      {project.live && (
                        <Button
                          variant="outline"
                          onClick={() => window.open(project.live, '_blank')}
                          aria-label={`View ${project.title} live demo`}
                          className="flex items-center gap-2"
                        >
                          <ExternalLink size={18} />
                          Live Demo
                        </Button>
                      )}
                    </div>
                  </div>
                </motion.div>
              )
            })}
          </div>
        </motion.div>
      </div>
    </section>
  )
}

export default Projects