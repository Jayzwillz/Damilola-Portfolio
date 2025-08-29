import { motion } from 'framer-motion'
import { Users, Award, Heart, Target, CheckCircle } from 'lucide-react'

const About = () => {
  const values = [
    {
      icon: Heart,
      title: "Empathy",
      description: "Understanding and connecting with customers on a personal level"
    },
    {
      icon: Target,
      title: "Excellence",
      description: "Striving for the highest standards in every customer interaction"
    },
    {
      icon: Users,
      title: "Collaboration",
      description: "Working seamlessly with teams to deliver exceptional results"
    },
    {
      icon: Award,
      title: "Integrity",
      description: "Building trust through honest and transparent communication"
    }
  ]

  const achievements = [
    "Consistently exceeded customer satisfaction targets by 15%",
    "Led training programs for 20+ new customer service representatives",
    "Implemented process improvements that reduced response time by 30%",
    "Recognized as 'Employee of the Month' multiple times",
    "Maintained 98% positive feedback rating from customers"
  ]

  return (
    <section id="about" className="py-20 bg-gray-800">
      <div className="container mx-auto px-6">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl md:text-5xl font-bold mb-6">
            About <span className="text-blue-400">Damilola</span>
          </h2>
          <p className="text-xl text-gray-400 max-w-3xl mx-auto">
            A dedicated customer service professional with a passion for excellence and a proven track record of success
          </p>
        </motion.div>

        <div className="grid lg:grid-cols-2 gap-12 items-center">
          {/* Left Column - Story */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            viewport={{ once: true }}
            className="space-y-6"
          >
            <h3 className="text-3xl font-bold text-white mb-6">My Journey</h3>
            <p className="text-gray-300 text-lg leading-relaxed">
              With over 5 years of experience in customer service, I've had the privilege of helping thousands of 
              customers navigate their challenges and find solutions. My journey began with a simple belief: 
              every customer interaction is an opportunity to make someone's day better.
            </p>
            <p className="text-gray-300 text-lg leading-relaxed">
              Throughout my career, I've developed expertise in conflict resolution, team leadership, and process 
              optimization. I believe in the power of active listening, clear communication, and going the extra 
              mile to ensure customer satisfaction.
            </p>
            <p className="text-gray-300 text-lg leading-relaxed">
              My approach combines empathy with efficiency, ensuring that customers not only get their issues 
              resolved but feel heard and valued throughout the process.
            </p>

            {/* Achievements */}
            <div className="mt-8">
              <h4 className="text-xl font-semibold text-blue-400 mb-4">Key Achievements</h4>
              <ul className="space-y-3">
                {achievements.map((achievement, index) => (
                  <motion.li
                    key={index}
                    initial={{ opacity: 0, x: -20 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    transition={{ duration: 0.5, delay: 0.1 * index }}
                    viewport={{ once: true }}
                    className="flex items-start gap-3 text-gray-300"
                  >
                    <CheckCircle className="w-5 h-5 text-green-400 mt-1 flex-shrink-0" />
                    <span>{achievement}</span>
                  </motion.li>
                ))}
              </ul>
            </div>
          </motion.div>

          {/* Right Column - Values */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8, delay: 0.4 }}
            viewport={{ once: true }}
            className="space-y-6"
          >
            <h3 className="text-3xl font-bold text-white mb-6">Core Values</h3>
            <div className="grid gap-6">
              {values.map((value, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.6, delay: 0.1 * index }}
                  viewport={{ once: true }}
                  className="bg-gray-900/50 backdrop-blur-sm p-6 rounded-lg border border-gray-700 hover:border-blue-500 transition-colors group"
                >
                  <div className="flex items-start gap-4">
                    <div className="bg-blue-500/20 p-3 rounded-lg group-hover:bg-blue-500/30 transition-colors">
                      <value.icon className="w-6 h-6 text-blue-400" />
                    </div>
                    <div>
                      <h4 className="text-xl font-semibold text-white mb-2">{value.title}</h4>
                      <p className="text-gray-400">{value.description}</p>
                    </div>
                  </div>
                </motion.div>
              ))}
            </div>

            {/* Personal Touch */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.6 }}
              viewport={{ once: true }}
              className="bg-gradient-to-r from-blue-500/10 to-purple-500/10 p-6 rounded-lg border border-blue-500/20 mt-8"
            >
              <h4 className="text-xl font-semibold text-blue-400 mb-3">Personal Mission</h4>
              <p className="text-gray-300 italic">
                "To transform every customer interaction into a positive experience that builds trust, 
                loyalty, and lasting relationships."
              </p>
            </motion.div>
          </motion.div>
        </div>
      </div>
    </section>
  )
}

export default About
