import { motion } from 'framer-motion'
import { MessageCircle, Users, TrendingUp, Shield, Monitor, Award } from 'lucide-react'

const Skills = () => {
  const skillCategories = [
    {
      title: "Communication Skills",
      icon: MessageCircle,
      color: "blue",
      skills: [
        { name: "Active Listening", level: 98 },
        { name: "Clear Communication", level: 95 },
        { name: "Multilingual Support", level: 90 },
        { name: "Written Communication", level: 93 }
      ]
    },
    {
      title: "Technical Skills",
      icon: Monitor,
      color: "green",
      skills: [
        { name: "CRM Systems", level: 92 },
        { name: "Help Desk Software", level: 88 },
        { name: "Data Analysis", level: 85 },
        { name: "Microsoft Office Suite", level: 95 }
      ]
    },
    {
      title: "Customer Relations",
      icon: Users,
      color: "purple",
      skills: [
        { name: "Problem Resolution", level: 96 },
        { name: "Conflict Management", level: 92 },
        { name: "Customer Retention", level: 89 },
        { name: "Relationship Building", level: 94 }
      ]
    },
    {
      title: "Leadership & Training",
      icon: TrendingUp,
      color: "orange",
      skills: [
        { name: "Team Leadership", level: 87 },
        { name: "Training & Development", level: 90 },
        { name: "Process Improvement", level: 85 },
        { name: "Quality Assurance", level: 88 }
      ]
    }
  ]

  const certifications = [
    {
      title: "Customer Service Excellence",
      issuer: "International Customer Service Association",
      year: "2023",
      icon: Award
    },
    {
      title: "Conflict Resolution Specialist",
      issuer: "Professional Development Institute",
      year: "2022",
      icon: Shield
    },
    {
      title: "Team Leadership Certification",
      issuer: "Leadership Academy",
      year: "2023",
      icon: Users
    }
  ]

  const tools = [
    { name: "Zendesk", category: "Help Desk" },
    { name: "Salesforce", category: "CRM" },
    { name: "Microsoft Teams", category: "Communication" },
    { name: "Slack", category: "Collaboration" },
    { name: "Freshdesk", category: "Support" },
    { name: "HubSpot", category: "CRM" },
    { name: "LiveChat", category: "Chat Support" },
    { name: "Jira", category: "Issue Tracking" }
  ]

  const getColorClasses = (color: string) => {
    const colors = {
      blue: "from-blue-500 to-blue-600",
      green: "from-green-500 to-green-600",
      purple: "from-purple-500 to-purple-600",
      orange: "from-orange-500 to-orange-600"
    }
    return colors[color as keyof typeof colors] || colors.blue
  }

  return (
    <section id="skills" className="py-20 bg-gray-800">
      <div className="container mx-auto px-6">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl md:text-5xl font-bold mb-6">
            Skills & <span className="text-blue-400">Expertise</span>
          </h2>
          <p className="text-xl text-gray-400 max-w-3xl mx-auto">
            A comprehensive skill set developed through years of hands-on experience in customer service excellence
          </p>
        </motion.div>

        {/* Skills Categories */}
        <div className="grid md:grid-cols-2 gap-8 mb-16">
          {skillCategories.map((category, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.1 * index }}
              viewport={{ once: true }}
              className="bg-gray-900/50 backdrop-blur-sm rounded-lg border border-gray-700 p-6 hover:border-blue-500 transition-colors"
            >
              <div className="flex items-center gap-3 mb-6">
                <div className={`bg-gradient-to-r ${getColorClasses(category.color)} p-3 rounded-lg`}>
                  <category.icon className="w-6 h-6 text-white" />
                </div>
                <h3 className="text-xl font-bold text-white">{category.title}</h3>
              </div>

              <div className="space-y-4">
                {category.skills.map((skill, skillIndex) => (
                  <div key={skillIndex}>
                    <div className="flex justify-between items-center mb-2">
                      <span className="text-gray-300 font-medium">{skill.name}</span>
                      <span className="text-blue-400 font-semibold">{skill.level}%</span>
                    </div>
                    <div className="w-full bg-gray-700 rounded-full h-2">
                      <motion.div
                        initial={{ width: 0 }}
                        whileInView={{ width: `${skill.level}%` }}
                        transition={{ duration: 1, delay: 0.2 * skillIndex }}
                        viewport={{ once: true }}
                        className={`bg-gradient-to-r ${getColorClasses(category.color)} h-2 rounded-full`}
                      />
                    </div>
                  </div>
                ))}
              </div>
            </motion.div>
          ))}
        </div>

        {/* Tools & Technologies */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.2 }}
          viewport={{ once: true }}
          className="mb-16"
        >
          <h3 className="text-3xl font-bold text-white text-center mb-8">Tools & Technologies</h3>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            {tools.map((tool, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, scale: 0.9 }}
                whileInView={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.5, delay: 0.05 * index }}
                viewport={{ once: true }}
                className="bg-gray-900/50 backdrop-blur-sm p-4 rounded-lg border border-gray-700 hover:border-blue-500 transition-colors text-center group"
              >
                <div className="text-white font-semibold mb-1 group-hover:text-blue-400 transition-colors">
                  {tool.name}
                </div>
                <div className="text-gray-400 text-sm">{tool.category}</div>
              </motion.div>
            ))}
          </div>
        </motion.div>

        {/* Certifications */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.4 }}
          viewport={{ once: true }}
        >
          <h3 className="text-3xl font-bold text-white text-center mb-8">Certifications</h3>
          <div className="grid md:grid-cols-3 gap-6">
            {certifications.map((cert, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: 0.1 * index }}
                viewport={{ once: true }}
                className="bg-gradient-to-br from-blue-500/10 to-purple-500/10 p-6 rounded-lg border border-blue-500/20 hover:border-blue-500/40 transition-colors text-center"
              >
                <div className="bg-blue-500/20 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
                  <Shield className="w-8 h-8 text-blue-400" />
                </div>
                <h4 className="text-lg font-semibold text-white mb-2">{cert.title}</h4>
                <p className="text-gray-400 mb-2">{cert.issuer}</p>
                <span className="text-blue-400 font-medium">{cert.year}</span>
              </motion.div>
            ))}
          </div>
        </motion.div>

        {/* Skills Summary */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.6 }}
          viewport={{ once: true }}
          className="mt-16 text-center"
        >
          <div className="bg-gradient-to-r from-blue-500/10 to-purple-500/10 p-8 rounded-lg border border-blue-500/20">
            <h3 className="text-2xl font-bold text-white mb-4">Continuous Learning</h3>
            <p className="text-gray-300 max-w-2xl mx-auto">
              I'm committed to staying updated with the latest customer service trends, technologies, and best practices. 
              My goal is to continuously improve and deliver exceptional value to both customers and organizations.
            </p>
          </div>
        </motion.div>
      </div>
    </section>
  )
}

export default Skills
