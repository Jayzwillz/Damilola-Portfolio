import { motion } from 'framer-motion'
import { Headphones, Users, TrendingUp, BookOpen, Shield, MessageCircle } from 'lucide-react'

const Services = () => {
  const services = [
    {
      icon: Headphones,
      title: "Customer Support Excellence",
      description: "Comprehensive customer service solutions including multi-channel support, issue resolution, and customer satisfaction optimization.",
      features: [
        "24/7 Customer Support",
        "Multi-channel Communication",
        "Issue Escalation Management",
        "Customer Satisfaction Tracking"
      ],
      color: "blue"
    },
    {
      icon: Users,
      title: "Team Training & Development",
      description: "Professional training programs designed to enhance customer service skills and build high-performing support teams.",
      features: [
        "Customer Service Training",
        "Soft Skills Development",
        "Performance Coaching",
        "Team Building Workshops"
      ],
      color: "green"
    },
    {
      icon: TrendingUp,
      title: "Process Improvement",
      description: "Strategic analysis and optimization of customer service processes to increase efficiency and customer satisfaction.",
      features: [
        "Process Analysis",
        "Workflow Optimization",
        "Quality Assurance",
        "Performance Metrics"
      ],
      color: "purple"
    },
    {
      icon: BookOpen,
      title: "Consultation & Strategy",
      description: "Expert consultation on customer service strategy, best practices, and implementation of customer-centric solutions.",
      features: [
        "Customer Service Strategy",
        "Best Practice Implementation",
        "Customer Journey Mapping",
        "Service Level Agreements"
      ],
      color: "orange"
    },
    {
      icon: Shield,
      title: "Quality Assurance",
      description: "Comprehensive quality assurance programs to ensure consistent service delivery and continuous improvement.",
      features: [
        "Service Quality Monitoring",
        "Customer Feedback Analysis",
        "Performance Evaluations",
        "Improvement Recommendations"
      ],
      color: "teal"
    },
    {
      icon: MessageCircle,
      title: "Customer Relationship Management",
      description: "Building and maintaining strong customer relationships through personalized service and proactive communication.",
      features: [
        "Relationship Building",
        "Customer Retention Strategies",
        "Personalized Service",
        "Loyalty Program Development"
      ],
      color: "pink"
    }
  ]

  const specializations = [
    {
      title: "Conflict Resolution",
      description: "Expert in de-escalating difficult situations and finding mutually beneficial solutions",
      icon: Shield
    },
    {
      title: "Customer Retention",
      description: "Proven strategies to increase customer loyalty and reduce churn rates",
      icon: Users
    },
    {
      title: "Team Leadership",
      description: "Experience in leading and motivating customer service teams to excellence",
      icon: TrendingUp
    },
    {
      title: "Process Optimization",
      description: "Identifying inefficiencies and implementing streamlined workflows",
      icon: BookOpen
    }
  ]

  const getColorClasses = (color: string) => {
    const colors = {
      blue: "from-blue-500 to-blue-600",
      green: "from-green-500 to-green-600",
      purple: "from-purple-500 to-purple-600",
      orange: "from-orange-500 to-orange-600",
      teal: "from-teal-500 to-teal-600",
      pink: "from-pink-500 to-pink-600"
    }
    return colors[color as keyof typeof colors] || colors.blue
  }

  const getBorderColor = (color: string) => {
    const colors = {
      blue: "border-blue-500/20 hover:border-blue-500/40",
      green: "border-green-500/20 hover:border-green-500/40",
      purple: "border-purple-500/20 hover:border-purple-500/40",
      orange: "border-orange-500/20 hover:border-orange-500/40",
      teal: "border-teal-500/20 hover:border-teal-500/40",
      pink: "border-pink-500/20 hover:border-pink-500/40"
    }
    return colors[color as keyof typeof colors] || colors.blue
  }

  return (
    <section id="services" className="py-20 bg-gray-900">
      <div className="container mx-auto px-6">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl md:text-5xl font-bold mb-6">
            Services & <span className="text-blue-400">Specializations</span>
          </h2>
          <p className="text-xl text-gray-400 max-w-3xl mx-auto">
            Comprehensive customer service solutions tailored to meet your organization's unique needs and goals
          </p>
        </motion.div>

        {/* Main Services */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8 mb-16">
          {services.map((service, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.1 * index }}
              viewport={{ once: true }}
              className={`bg-gray-800/50 backdrop-blur-sm rounded-lg border ${getBorderColor(service.color)} p-6 hover:shadow-lg transition-all duration-300 group`}
            >
              <div className={`bg-gradient-to-r ${getColorClasses(service.color)} w-14 h-14 rounded-lg flex items-center justify-center mb-6 group-hover:scale-110 transition-transform duration-300`}>
                <service.icon className="w-7 h-7 text-white" />
              </div>

              <h3 className="text-xl font-bold text-white mb-4">{service.title}</h3>
              <p className="text-gray-300 mb-6 leading-relaxed">{service.description}</p>

              <div className="space-y-2">
                <h4 className="text-sm font-semibold text-blue-400 mb-3">Key Features:</h4>
                {service.features.map((feature, featureIndex) => (
                  <div key={featureIndex} className="flex items-center gap-2 text-gray-300 text-sm">
                    <div className={`w-2 h-2 rounded-full bg-gradient-to-r ${getColorClasses(service.color)}`}></div>
                    {feature}
                  </div>
                ))}
              </div>
            </motion.div>
          ))}
        </div>

        {/* Specializations */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.4 }}
          viewport={{ once: true }}
          className="mb-16"
        >
          <h3 className="text-3xl font-bold text-white text-center mb-8">Core Specializations</h3>
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            {specializations.map((spec, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, scale: 0.9 }}
                whileInView={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.6, delay: 0.1 * index }}
                viewport={{ once: true }}
                className="bg-gradient-to-br from-blue-500/10 to-purple-500/10 p-6 rounded-lg border border-blue-500/20 hover:border-blue-500/40 transition-colors text-center group"
              >
                <div className="bg-blue-500/20 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4 group-hover:bg-blue-500/30 transition-colors">
                  <spec.icon className="w-8 h-8 text-blue-400" />
                </div>
                <h4 className="text-lg font-semibold text-white mb-3">{spec.title}</h4>
                <p className="text-gray-400 text-sm">{spec.description}</p>
              </motion.div>
            ))}
          </div>
        </motion.div>

        {/* Service Approach */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.6 }}
          viewport={{ once: true }}
          className="bg-gradient-to-r from-blue-500/10 to-purple-500/10 rounded-lg border border-blue-500/20 p-8 mb-16"
        >
          <div className="grid md:grid-cols-2 gap-8 items-center">
            <div>
              <h3 className="text-2xl font-bold text-white mb-4">My Service Approach</h3>
              <p className="text-gray-300 mb-6 leading-relaxed">
                I believe in a customer-first approach that combines empathy with efficiency. Every service I provide 
                is tailored to meet the specific needs of your organization while maintaining the highest standards 
                of professionalism and quality.
              </p>
              <div className="space-y-3">
                <div className="flex items-center gap-3">
                  <div className="w-2 h-2 bg-blue-400 rounded-full"></div>
                  <span className="text-gray-300">Personalized solutions for every client</span>
                </div>
                <div className="flex items-center gap-3">
                  <div className="w-2 h-2 bg-green-400 rounded-full"></div>
                  <span className="text-gray-300">Data-driven insights and recommendations</span>
                </div>
                <div className="flex items-center gap-3">
                  <div className="w-2 h-2 bg-purple-400 rounded-full"></div>
                  <span className="text-gray-300">Continuous improvement and optimization</span>
                </div>
              </div>
            </div>
            <div className="text-center">
              <div className="bg-gray-800/50 backdrop-blur-sm rounded-lg p-6 border border-gray-700">
                <h4 className="text-xl font-semibold text-blue-400 mb-4">Service Guarantee</h4>
                <p className="text-gray-300 mb-4">
                  I'm committed to delivering exceptional results that exceed expectations and drive measurable improvements 
                  in customer satisfaction and operational efficiency.
                </p>
                <div className="text-3xl font-bold text-white mb-2">100%</div>
                <div className="text-gray-400">Client Satisfaction</div>
              </div>
            </div>
          </div>
        </motion.div>

        {/* Call to Action */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.8 }}
          viewport={{ once: true }}
          className="text-center"
        >
          <h3 className="text-2xl font-bold text-white mb-4">Ready to Enhance Your Customer Service?</h3>
          <p className="text-gray-300 mb-8 max-w-2xl mx-auto">
            Let's discuss how my expertise can help your organization deliver exceptional customer experiences
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <button
              onClick={() => {
                const element = document.getElementById('contact')
                if (element) element.scrollIntoView({ behavior: 'smooth' })
              }}
              className="bg-gradient-to-r from-blue-500 to-purple-600 hover:from-blue-600 hover:to-purple-700 text-white px-8 py-3 rounded-full font-semibold transition-all duration-300 flex items-center justify-center gap-2 transform hover:-translate-y-1 hover:shadow-lg"
            >
              <MessageCircle className="w-5 h-5" />
              Start a Conversation
            </button>
            <button
              onClick={() => {
                const element = document.getElementById('testimonials')
                if (element) element.scrollIntoView({ behavior: 'smooth' })
              }}
              className="border-2 border-blue-400 text-blue-400 hover:bg-blue-400 hover:text-white px-8 py-3 rounded-full font-semibold transition-all duration-300 flex items-center justify-center gap-2 transform hover:-translate-y-1"
            >
              View Testimonials
            </button>
          </div>
        </motion.div>
      </div>
    </section>
  )
}

export default Services
