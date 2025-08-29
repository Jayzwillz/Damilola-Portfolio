import { motion } from 'framer-motion'
import { Heart, ArrowUp, Mail, Phone, MapPin, Calendar } from 'lucide-react'

const Footer = () => {
  const currentYear = new Date().getFullYear()

  const quickLinks = [
    { name: 'About', href: '#about' },
    { name: 'Experience', href: '#experience' },
    { name: 'Skills', href: '#skills' },
    { name: 'Services', href: '#services' },
    { name: 'Testimonials', href: '#testimonials' },
    { name: 'Contact', href: '#contact' }
  ]

  const services = [
    'Customer Service Consultation',
    'Team Training & Development',
    'Process Improvement',
    'Quality Assurance',
    'Customer Experience Strategy'
  ]

  const contactInfo = [
    {
      icon: Mail,
      text: 'damilola@email.com',
      href: 'mailto:damilola@email.com'
    },
    {
      icon: Phone,
      text: '+234 XXX XXX XXXX',
      href: 'tel:+234XXXXXXXXX'
    },
    {
      icon: MapPin,
      text: 'Lagos, Nigeria',
      href: null
    }
  ]

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' })
  }

  const scrollToSection = (sectionId: string) => {
    const element = document.getElementById(sectionId.replace('#', ''))
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' })
    }
  }

  return (
    <footer className="bg-gray-900 border-t border-gray-800">
      <div className="container mx-auto px-6">
        {/* Main Footer Content */}
        <div className="py-16 grid md:grid-cols-2 lg:grid-cols-4 gap-8">
          {/* Brand Section */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
            className="lg:col-span-1"
          >
            <div className="mb-6">
              <h3 className="text-2xl font-bold text-blue-400 mb-4">Damilola</h3>
              <p className="text-gray-400 leading-relaxed">
                Customer Care Service Agent with 5+ years of experience in delivering exceptional customer experiences 
                and building lasting relationships.
              </p>
            </div>

            {/* Mission Statement */}
            <div className="bg-gradient-to-r from-blue-500/10 to-purple-500/10 p-4 rounded-lg border border-blue-500/20">
              <p className="text-blue-300 text-sm italic">
                "Transforming every customer interaction into a positive experience that builds trust, loyalty, and lasting relationships."
              </p>
            </div>
          </motion.div>

          {/* Quick Links */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.1 }}
            viewport={{ once: true }}
          >
            <h4 className="text-lg font-semibold text-white mb-6">Quick Links</h4>
            <ul className="space-y-3">
              {quickLinks.map((link, index) => (
                <li key={index}>
                  <button
                    onClick={() => scrollToSection(link.href)}
                    className="text-gray-400 hover:text-blue-400 transition-colors duration-300 text-sm"
                  >
                    {link.name}
                  </button>
                </li>
              ))}
            </ul>

            {/* Additional Links */}
            <div className="mt-8">
              <h5 className="text-sm font-semibold text-gray-300 mb-3">Resources</h5>
              <ul className="space-y-2">
                <li>
                  <a href="#" className="text-gray-400 hover:text-blue-400 transition-colors text-sm">
                    Customer Service Tips
                  </a>
                </li>
                <li>
                  <a href="#" className="text-gray-400 hover:text-blue-400 transition-colors text-sm">
                    Industry Insights
                  </a>
                </li>
                <li>
                  <a href="#" className="text-gray-400 hover:text-blue-400 transition-colors text-sm">
                    Training Materials
                  </a>
                </li>
              </ul>
            </div>
          </motion.div>

          {/* Services */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            viewport={{ once: true }}
          >
            <h4 className="text-lg font-semibold text-white mb-6">Services</h4>
            <ul className="space-y-3">
              {services.map((service, index) => (
                <li key={index} className="flex items-start gap-2">
                  <div className="w-2 h-2 bg-blue-400 rounded-full mt-2 flex-shrink-0"></div>
                  <span className="text-gray-400 text-sm">{service}</span>
                </li>
              ))}
            </ul>

            {/* Availability */}
            <div className="mt-8">
              <h5 className="text-sm font-semibold text-gray-300 mb-3 flex items-center gap-2">
                <Calendar className="w-4 h-4" />
                Availability
              </h5>
              <div className="space-y-2 text-sm">
                <div className="text-gray-400">
                  <span className="text-gray-300">Mon-Fri:</span> 9AM - 6PM WAT
                </div>
                <div className="text-gray-400">
                  <span className="text-gray-300">Sat:</span> 10AM - 2PM WAT
                </div>
                <div className="text-gray-400">
                  <span className="text-gray-300">Sun:</span> By Appointment
                </div>
              </div>
            </div>
          </motion.div>

          {/* Contact Info */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.3 }}
            viewport={{ once: true }}
          >
            <h4 className="text-lg font-semibold text-white mb-6">Get In Touch</h4>
            <div className="space-y-4">
              {contactInfo.map((info, index) => (
                <div key={index} className="flex items-start gap-3">
                  <div className="bg-blue-500/20 p-2 rounded">
                    <info.icon className="w-4 h-4 text-blue-400" />
                  </div>
                  <div>
                    {info.href ? (
                      <a
                        href={info.href}
                        className="text-gray-400 hover:text-blue-400 transition-colors text-sm"
                      >
                        {info.text}
                      </a>
                    ) : (
                      <span className="text-gray-400 text-sm">{info.text}</span>
                    )}
                  </div>
                </div>
              ))}
            </div>

            {/* Call to Action */}
            <div className="mt-8">
              <button
                onClick={() => scrollToSection('#contact')}
                className="bg-gradient-to-r from-blue-500 to-purple-600 hover:from-blue-600 hover:to-purple-700 text-white px-6 py-3 rounded-lg font-semibold transition-all duration-300 text-sm transform hover:-translate-y-1 hover:shadow-lg w-full"
              >
                Start a Conversation
              </button>
            </div>

            {/* Response Time */}
            <div className="mt-6 bg-gray-800/50 p-4 rounded-lg border border-gray-700">
              <div className="flex items-center gap-2 mb-2">
                <div className="w-3 h-3 bg-green-400 rounded-full animate-pulse"></div>
                <span className="text-green-400 text-sm font-medium">Available Now</span>
              </div>
              <p className="text-gray-400 text-xs">
                Typically responds within 24 hours
              </p>
            </div>
          </motion.div>
        </div>

        {/* Bottom Footer */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.4 }}
          viewport={{ once: true }}
          className="py-8 border-t border-gray-800"
        >
          <div className="flex flex-col md:flex-row justify-between items-center gap-4">
            {/* Copyright */}
            <div className="flex items-center gap-2 text-gray-400 text-sm">
              <span>© {currentYear} Damilola. Made with</span>
              <Heart className="w-4 h-4 text-red-400 fill-current animate-pulse" />
              <span>for exceptional customer service.</span>
            </div>

            {/* Links */}
            <div className="flex items-center gap-6 text-sm">
              <a href="#" className="text-gray-400 hover:text-blue-400 transition-colors">
                Privacy Policy
              </a>
              <a href="#" className="text-gray-400 hover:text-blue-400 transition-colors">
                Terms of Service
              </a>
              <button
                onClick={scrollToTop}
                className="flex items-center gap-1 text-gray-400 hover:text-blue-400 transition-colors"
              >
                <ArrowUp className="w-4 h-4" />
                Back to Top
              </button>
            </div>
          </div>

          {/* Additional Info */}
          <div className="mt-6 text-center">
            <p className="text-gray-500 text-xs">
              Professional customer service specialist • Lagos, Nigeria • Available for consulting and training
            </p>
          </div>

          {/* Developer Credit */}
          <div className="mt-4 text-center">
            <p className="flex items-center justify-center gap-2 text-gray-500 text-xs">
              <span>Made with</span>
              <Heart className="w-3 h-3 text-red-400 fill-current animate-pulse" />
              <span>by</span>
              <a 
                href="https://jahswill.tech" 
                target="_blank" 
                rel="noopener noreferrer"
                className="text-blue-400 hover:text-blue-300 transition-colors font-medium"
              >
                Jayzwillz
              </a>
            </p>
          </div>
        </motion.div>
      </div>
    </footer>
  )
}

export default Footer
