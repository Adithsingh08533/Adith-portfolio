import { useState } from 'react'
import { motion } from 'framer-motion'
import { useInView } from 'react-intersection-observer'
import { Mail, MapPin, Phone, Send, Loader2, CheckCircle2, XCircle } from 'lucide-react'
import emailjs from 'emailjs-com'
import Button from '@/components/ui/Button'
import Card from '@/components/ui/Card'

const Contact = () => {
  const [ref, inView] = useInView({ threshold: 0.1, triggerOnce: true })
  const [status, setStatus] = useState('idle') // idle, loading, success, error
  const [formData, setFormData] = useState({ name: '', email: '', message: '' })

  const handleSubmit = async (e) => {
    e.preventDefault()
    setStatus('loading')

    try {
      // Configure with your actual EmailJS credentials
      // await emailjs.sendForm('YOUR_SERVICE_ID', 'YOUR_TEMPLATE_ID', e.target, 'YOUR_USER_ID')

      // Simulate API call for now
      await new Promise(resolve => setTimeout(resolve, 1500))

      setStatus('success')
      setFormData({ name: '', email: '', message: '' })
      setTimeout(() => setStatus('idle'), 3000)
    } catch (error) {
      setStatus('error')
      setTimeout(() => setStatus('idle'), 3000)
    }
  }

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value })
  }

  return (
    <section id="contact" className="py-24 bg-background-light dark:bg-background-dark relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <motion.div
          ref={ref}
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
        >
          <div className="text-center mb-16">
            <h2 className="text-4xl font-extrabold text-gray-900 dark:text-white mb-4 tracking-tight font-display">
              Get In <span className="text-gradient">Touch</span>
            </h2>
            <div className="w-24 h-1 bg-gradient-to-r from-primary-500 to-secondary-500 mx-auto rounded-full mb-6"></div>
            <p className="text-lg text-gray-600 dark:text-gray-400 max-w-2xl mx-auto">
              Whether you have a question, a project proposal, or just want to say hi, my inbox is always open.
            </p>
          </div>

          <div className="grid lg:grid-cols-5 gap-12 items-start">
            {/* Contact Info */}
            <motion.div
              className="lg:col-span-2 space-y-6"
              initial={{ opacity: 0, x: -30 }}
              animate={inView ? { opacity: 1, x: 0 } : {}}
              transition={{ duration: 0.6, delay: 0.2 }}
            >
              <Card className="p-8 bg-gradient-to-br from-primary-600 via-primary-500 to-secondary-500 text-white border-none relative overflow-hidden shadow-premium">
                <div className="absolute top-0 right-0 -mt-16 -mr-16 w-48 h-48 bg-white/10 rounded-full blur-2xl"></div>
                <div className="absolute bottom-0 left-0 -mb-16 -ml-16 w-48 h-48 bg-black/10 rounded-full blur-2xl"></div>

                <h3 className="text-2xl font-bold mb-6 relative z-10">Contact Information</h3>

                <div className="space-y-6 relative z-10">
                  <div className="flex items-start gap-4">
                    <Mail className="w-6 h-6 text-primary-100 mt-1" />
                    <div>
                      <p className="font-semibold text-lg">Email</p>
                      <a href="mailto:adithsingh08533@gmail.com" className="text-primary-100 hover:text-white transition-colors">
                        adithsingh08533@gmail.com
                      </a>
                    </div>
                  </div>
                  <div className="flex items-start gap-4">
                    <Phone className="w-6 h-6 text-primary-100 mt-1" />
                    <div>
                      <p className="font-semibold text-lg">Phone</p>
                      <p className="text-primary-100">+91 9392983145</p>
                    </div>
                  </div>
                  <div className="flex items-start gap-4">
                    <MapPin className="w-6 h-6 text-primary-100 mt-1" />
                    <div>
                      <p className="font-semibold text-lg">Location</p>
                      <p className="text-primary-100">India</p>
                    </div>
                  </div>
                </div>
              </Card>
            </motion.div>

            {/* Contact Form */}
            <motion.div
              className="lg:col-span-3"
              initial={{ opacity: 0, x: 30 }}
              animate={inView ? { opacity: 1, x: 0 } : {}}
              transition={{ duration: 0.6, delay: 0.4 }}
            >
              <Card className="p-8 glass-card border border-gray-200 dark:border-gray-800">
                <form onSubmit={handleSubmit} className="space-y-6">
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div className="relative">
                      <input
                        type="text"
                        name="name"
                        id="name"
                        value={formData.name}
                        onChange={handleChange}
                        required
                        className="peer w-full bg-white dark:bg-[#111] text-gray-900 dark:text-white border-2 border-slate-200 dark:border-gray-800 rounded-xl px-4 py-3 placeholder-transparent focus:border-primary-500 focus:ring-4 focus:ring-primary-500/10 dark:focus:ring-0 transition-all"
                        placeholder="Name"
                      />
                      <label
                        htmlFor="name"
                        className="absolute left-4 -top-2.5 bg-white dark:bg-[#111] px-1 text-sm font-medium text-gray-600 dark:text-gray-400 transition-all peer-placeholder-shown:text-base peer-placeholder-shown:text-gray-400 peer-placeholder-shown:top-3.5 peer-focus:-top-2.5 peer-focus:text-sm peer-focus:text-primary-500"
                      >
                        Your Name
                      </label>
                    </div>
                    <div className="relative">
                      <input
                        type="email"
                        name="email"
                        id="email"
                        value={formData.email}
                        onChange={handleChange}
                        required
                        className="peer w-full bg-white dark:bg-[#111] text-gray-900 dark:text-white border-2 border-slate-200 dark:border-gray-800 rounded-xl px-4 py-3 placeholder-transparent focus:border-primary-500 focus:ring-4 focus:ring-primary-500/10 dark:focus:ring-0 transition-all"
                        placeholder="Email"
                      />
                      <label
                        htmlFor="email"
                        className="absolute left-4 -top-2.5 bg-white dark:bg-[#111] px-1 text-sm font-medium text-gray-600 dark:text-gray-400 transition-all peer-placeholder-shown:text-base peer-placeholder-shown:text-gray-400 peer-placeholder-shown:top-3.5 peer-focus:-top-2.5 peer-focus:text-sm peer-focus:text-primary-500"
                      >
                        Your Email
                      </label>
                    </div>
                  </div>

                  <div className="relative">
                    <textarea
                      name="message"
                      id="message"
                      rows="5"
                      value={formData.message}
                      onChange={handleChange}
                      required
                      className="peer w-full bg-white dark:bg-[#111] text-gray-900 dark:text-white border-2 border-slate-200 dark:border-gray-800 rounded-xl px-4 py-3 placeholder-transparent focus:border-primary-500 focus:ring-4 focus:ring-primary-500/10 dark:focus:ring-0 transition-all resize-none"
                      placeholder="Message"
                    ></textarea>
                    <label
                      htmlFor="message"
                      className="absolute left-4 -top-2.5 bg-white dark:bg-[#111] px-1 text-sm font-medium text-gray-600 dark:text-gray-400 transition-all peer-placeholder-shown:text-base peer-placeholder-shown:text-gray-400 peer-placeholder-shown:top-3.5 peer-focus:-top-2.5 peer-focus:text-sm peer-focus:text-primary-500"
                    >
                      Your Message
                    </label>
                  </div>

                  <Button
                    type="submit"
                    disabled={status === 'loading'}
                    className="w-full flex justify-center items-center gap-2 py-4 text-lg shadow-xl shadow-primary-500/20 hover:shadow-primary-500/40"
                  >
                    {status === 'loading' ? (
                      <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="flex items-center gap-2">
                        <Loader2 className="animate-spin" size={20} />
                        Sending...
                      </motion.div>
                    ) : status === 'success' ? (
                      <motion.div initial={{ opacity: 0, scale: 0.8 }} animate={{ opacity: 1, scale: 1 }} className="flex items-center gap-2 text-green-300">
                        <CheckCircle2 size={20} />
                        Message Sent!
                      </motion.div>
                    ) : status === 'error' ? (
                      <motion.div initial={{ opacity: 0, scale: 0.8 }} animate={{ opacity: 1, scale: 1 }} className="flex items-center gap-2 text-red-300">
                        <XCircle size={20} />
                        Error Sending
                      </motion.div>
                    ) : (
                      <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="flex items-center gap-2">
                        Send Message
                        <Send size={20} />
                      </motion.div>
                    )}
                  </Button>
                </form>
              </Card>
            </motion.div>
          </div>
        </motion.div>
      </div>
    </section>
  )
}

export default Contact