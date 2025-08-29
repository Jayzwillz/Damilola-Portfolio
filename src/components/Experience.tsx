import { motion } from 'framer-motion'
import { Calendar, MapPin, TrendingUp, Award } from 'lucide-react'

const Experience = () => {
  const experiences = [
    {
      title: "Senior Customer Care Specialist",
      company: "TechSolutions Inc.",
      location: "Lagos, Nigeria",
      period: "2022 - Present",
      type: "Full-time",
      description: "Leading customer service initiatives and mentoring junior staff members while maintaining excellence in customer satisfaction.",
      achievements: [
        "Achieved 98% customer satisfaction rating consistently",
        "Reduced average response time by 35%",
        "Trained and mentored 15+ new team members",
        "Implemented new quality assurance protocols"
      ],
      skills: ["Team Leadership", "Process Improvement", "Quality Assurance", "Training & Development"]
    },
    {
      title: "Customer Service Representative",
      company: "GlobalConnect Solutions",
      location: "Lagos, Nigeria",
      period: "2020 - 2022",
      type: "Full-time",
      description: "Provided exceptional customer support across multiple channels including phone, email, and live chat.",
      achievements: [
        "Handled 50+ customer inquiries daily",
        "Maintained 95% first-call resolution rate",
        "Received 'Employee of the Month' award 3 times",
        "Participated in process improvement initiatives"
      ],
      skills: ["Multi-channel Support", "Conflict Resolution", "CRM Systems", "Data Analysis"]
    },
    {
      title: "Customer Support Associate",
      company: "RetailPro Services",
      location: "Lagos, Nigeria",
      period: "2019 - 2020",
      type: "Full-time",
      description: "Delivered front-line customer service support and resolved complex customer issues with professionalism.",
      achievements: [
        "Processed 40+ customer requests daily",
        "Achieved 92% customer satisfaction score",
        "Collaborated with technical teams for issue resolution",
        "Contributed to knowledge base documentation"
      ],
      skills: ["Customer Relations", "Problem Solving", "Documentation", "Cross-functional Collaboration"]
    }
  ]

  const stats = [
    { label: "Years of Experience", value: "5+", icon: Calendar },
    { label: "Customer Satisfaction", value: "98%", icon: TrendingUp },
    { label: "Team Members Trained", value: "20+", icon: Award },
    { label: "Average Response Time", value: "<2min", icon: TrendingUp }
  ]

  return (
    <section id="experience" className="py-20 bg-gray-900">
      <div className="container mx-auto px-6">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl md:text-5xl font-bold mb-6">
            Professional <span className="text-blue-400">Experience</span>
          </h2>
          <p className="text-xl text-gray-400 max-w-3xl mx-auto">
            A proven track record of excellence in customer service across diverse industries and environments
          </p>
        </motion.div>

        {/* Stats */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.2 }}
          viewport={{ once: true }}
          className="grid grid-cols-2 md:grid-cols-4 gap-6 mb-16"
        >
          {stats.map((stat, index) => (
            <div
              key={index}
              className="bg-gray-800/50 backdrop-blur-sm p-6 rounded-lg border border-gray-700 text-center hover:border-blue-500 transition-colors"
            >
              <stat.icon className="w-8 h-8 text-blue-400 mx-auto mb-3" />
              <div className="text-2xl font-bold text-white mb-1">{stat.value}</div>
              <div className="text-sm text-gray-400">{stat.label}</div>
            </div>
          ))}
        </motion.div>

        {/* Experience Timeline */}
        <div className="space-y-8">
          {experiences.map((exp, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, x: index % 2 === 0 ? -30 : 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8, delay: 0.2 * index }}
              viewport={{ once: true }}
              className="relative"
            >
              <div className="bg-gray-800/50 backdrop-blur-sm rounded-lg border border-gray-700 hover:border-blue-500 transition-all duration-300 hover:shadow-lg hover:shadow-blue-500/10">
                <div className="p-8">
                  {/* Header */}
                  <div className="flex flex-col md:flex-row md:justify-between md:items-start mb-6">
                    <div className="mb-4 md:mb-0">
                      <h3 className="text-2xl font-bold text-white mb-2">{exp.title}</h3>
                      <h4 className="text-xl text-blue-400 font-semibold mb-2">{exp.company}</h4>
                      <div className="flex flex-wrap gap-4 text-gray-400">
                        <div className="flex items-center gap-2">
                          <MapPin className="w-4 h-4" />
                          {exp.location}
                        </div>
                        <div className="flex items-center gap-2">
                          <Calendar className="w-4 h-4" />
                          {exp.period}
                        </div>
                        <span className="bg-blue-500/20 text-blue-400 px-3 py-1 rounded-full text-sm">
                          {exp.type}
                        </span>
                      </div>
                    </div>
                  </div>

                  {/* Description */}
                  <p className="text-gray-300 mb-6 text-lg">{exp.description}</p>

                  {/* Achievements */}
                  <div className="mb-6">
                    <h5 className="text-lg font-semibold text-white mb-3">Key Achievements</h5>
                    <ul className="grid md:grid-cols-2 gap-2">
                      {exp.achievements.map((achievement, achIndex) => (
                        <li
                          key={achIndex}
                          className="flex items-start gap-2 text-gray-300"
                        >
                          <TrendingUp className="w-4 h-4 text-green-400 mt-1 flex-shrink-0" />
                          {achievement}
                        </li>
                      ))}
                    </ul>
                  </div>

                  {/* Skills */}
                  <div>
                    <h5 className="text-lg font-semibold text-white mb-3">Key Skills Used</h5>
                    <div className="flex flex-wrap gap-2">
                      {exp.skills.map((skill, skillIndex) => (
                        <span
                          key={skillIndex}
                          className="bg-gradient-to-r from-blue-500/20 to-purple-500/20 text-blue-300 px-3 py-1 rounded-full text-sm border border-blue-500/20"
                        >
                          {skill}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>

                {/* Timeline Connector */}
                {index < experiences.length - 1 && (
                  <div className="absolute -bottom-4 left-1/2 transform -translate-x-1/2 w-8 h-8 bg-blue-500 rounded-full border-4 border-gray-900 z-10"></div>
                )}
              </div>
            </motion.div>
          ))}
        </div>

        {/* Call to Action */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.4 }}
          viewport={{ once: true }}
          className="text-center mt-16"
        >
          <div className="bg-gradient-to-r from-blue-500/10 to-purple-500/10 p-8 rounded-lg border border-blue-500/20">
            <h3 className="text-2xl font-bold text-white mb-4">Ready to Work Together?</h3>
            <p className="text-gray-300 mb-6 max-w-2xl mx-auto">
              Let's discuss how my experience in customer service can benefit your organization
            </p>
            <button
              onClick={() => {
                const element = document.getElementById('contact')
                if (element) element.scrollIntoView({ behavior: 'smooth' })
              }}
              className="bg-gradient-to-r from-blue-500 to-purple-600 hover:from-blue-600 hover:to-purple-700 text-white px-8 py-3 rounded-full font-semibold transition-all duration-300 transform hover:-translate-y-1 hover:shadow-lg"
            >
              Contact Me
            </button>
          </div>
        </motion.div>
      </div>
    </section>
  )
}

export default Experience
