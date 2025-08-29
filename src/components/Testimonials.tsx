import { motion } from 'framer-motion'
import { Star, Quote, Building, Calendar } from 'lucide-react'

const Testimonials = () => {
  const testimonials = [
    {
      id: 1,
      name: "Sarah Johnson",
      position: "Customer Service Manager",
      company: "TechSolutions Inc.",
      image: null,
      rating: 5,
      date: "March 2024",
      testimonial: "Damilola consistently exceeded our expectations with her exceptional customer service skills. Her ability to handle difficult situations with grace and find solutions quickly made her an invaluable team member. She trained our entire support team and improved our customer satisfaction scores by 25%.",
      highlight: "Improved customer satisfaction by 25%"
    },
    {
      id: 2,
      name: "Michael Chen",
      position: "Operations Director",
      company: "GlobalConnect Solutions",
      image: null,
      rating: 5,
      date: "January 2024",
      testimonial: "Working with Damilola was a game-changer for our customer service department. Her leadership skills and attention to detail helped us streamline our processes and reduce response times significantly. She's professional, reliable, and truly cares about customer satisfaction.",
      highlight: "Reduced response times by 35%"
    },
    {
      id: 3,
      name: "Emily Rodriguez",
      position: "Team Lead",
      company: "RetailPro Services",
      image: null,
      rating: 5,
      date: "November 2023",
      testimonial: "Damilola's training programs transformed our team's approach to customer service. Her methods are practical, effective, and easy to implement. The positive feedback from both team members and customers has been overwhelming. I highly recommend her expertise.",
      highlight: "Trained 20+ team members successfully"
    },
    {
      id: 4,
      name: "David Thompson",
      position: "Customer Experience Manager",
      company: "InnovateCorp",
      image: null,
      rating: 5,
      date: "September 2023",
      testimonial: "Damilola brought a fresh perspective to our customer service challenges. Her analytical approach and innovative solutions helped us identify pain points we hadn't noticed before. The improvements she implemented are still benefiting our organization today.",
      highlight: "Identified and solved critical service gaps"
    },
    {
      id: 5,
      name: "Lisa Wang",
      position: "HR Director",
      company: "ServiceFirst Ltd.",
      image: null,
      rating: 5,
      date: "August 2023",
      testimonial: "As someone who values both technical skills and emotional intelligence, I was impressed by Damilola's balanced approach. She not only delivers results but also creates a positive work environment that motivates the entire team to excel.",
      highlight: "Created positive team culture"
    },
    {
      id: 6,
      name: "James Mitchell",
      position: "CEO",
      company: "CustomerFirst Solutions",
      image: null,
      rating: 5,
      date: "June 2023",
      testimonial: "Damilola's expertise in customer relationship management is unparalleled. She helped us develop strategies that not only improved customer satisfaction but also increased customer retention rates. Her insights are invaluable for any business focused on customer success.",
      highlight: "Increased customer retention by 30%"
    }
  ]

  const stats = [
    {
      number: "25+",
      label: "Client Testimonials",
      description: "Positive feedback from satisfied clients"
    },
    {
      number: "98%",
      label: "Client Satisfaction",
      description: "Consistently high satisfaction ratings"
    },
    {
      number: "30%",
      label: "Average Improvement",
      description: "In customer satisfaction metrics"
    },
    {
      number: "100%",
      label: "Project Success Rate",
      description: "All projects completed successfully"
    }
  ]

  const renderStars = (rating: number) => {
    return Array.from({ length: 5 }, (_, index) => (
      <Star
        key={index}
        className={`w-5 h-5 ${
          index < rating ? 'text-yellow-400 fill-current' : 'text-gray-400'
        }`}
      />
    ))
  }

  const getInitials = (name: string) => {
    return name.split(' ').map(n => n[0]).join('').toUpperCase()
  }

  return (
    <section id="testimonials" className="py-20 bg-gray-800">
      <div className="container mx-auto px-6">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl md:text-5xl font-bold mb-6">
            Client <span className="text-blue-400">Testimonials</span>
          </h2>
          <p className="text-xl text-gray-400 max-w-3xl mx-auto">
            Hear what clients and colleagues have to say about working with me and the results we've achieved together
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
              className="bg-gray-900/50 backdrop-blur-sm p-6 rounded-lg border border-gray-700 text-center hover:border-blue-500 transition-colors"
            >
              <div className="text-3xl font-bold text-blue-400 mb-2">{stat.number}</div>
              <div className="text-white font-semibold mb-1">{stat.label}</div>
              <div className="text-gray-400 text-sm">{stat.description}</div>
            </div>
          ))}
        </motion.div>

        {/* Testimonials Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8 mb-16">
          {testimonials.map((testimonial, index) => (
            <motion.div
              key={testimonial.id}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.1 * index }}
              viewport={{ once: true }}
              className="bg-gray-900/50 backdrop-blur-sm rounded-lg border border-gray-700 p-6 hover:border-blue-500 transition-all duration-300 hover:shadow-lg hover:shadow-blue-500/10 relative"
            >
              {/* Quote Icon */}
              <div className="absolute -top-3 -left-3 bg-blue-500 w-8 h-8 rounded-full flex items-center justify-center">
                <Quote className="w-4 h-4 text-white" />
              </div>

              {/* Rating */}
              <div className="flex items-center gap-1 mb-4">
                {renderStars(testimonial.rating)}
              </div>

              {/* Testimonial Text */}
              <p className="text-gray-300 mb-6 leading-relaxed text-sm">
                "{testimonial.testimonial}"
              </p>

              {/* Highlight */}
              <div className="bg-gradient-to-r from-blue-500/20 to-purple-500/20 p-3 rounded-lg mb-6 border border-blue-500/20">
                <p className="text-blue-300 text-sm font-medium text-center">
                  ⭐ {testimonial.highlight}
                </p>
              </div>

              {/* Author Info */}
              <div className="flex items-center gap-3">
                <div className="w-12 h-12 bg-gradient-to-r from-blue-400 to-purple-500 rounded-full flex items-center justify-center text-white font-bold">
                  {getInitials(testimonial.name)}
                </div>
                <div className="flex-1">
                  <h4 className="text-white font-semibold">{testimonial.name}</h4>
                  <p className="text-gray-400 text-sm">{testimonial.position}</p>
                  <div className="flex items-center gap-2 text-gray-500 text-xs mt-1">
                    <Building className="w-3 h-3" />
                    {testimonial.company}
                  </div>
                </div>
                <div className="text-gray-500 text-xs">
                  <Calendar className="w-3 h-3 mb-1" />
                  {testimonial.date}
                </div>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Bottom CTA */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.4 }}
          viewport={{ once: true }}
          className="text-center"
        >
          <div className="bg-gradient-to-r from-blue-500/10 to-purple-500/10 p-8 rounded-lg border border-blue-500/20">
            <h3 className="text-2xl font-bold text-white mb-4">Want to Share Your Experience?</h3>
            <p className="text-gray-300 mb-6 max-w-2xl mx-auto">
              If you've worked with me or would like to discuss how I can help your organization, 
              I'd love to hear from you.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <button
                onClick={() => {
                  const element = document.getElementById('contact')
                  if (element) element.scrollIntoView({ behavior: 'smooth' })
                }}
                className="bg-gradient-to-r from-blue-500 to-purple-600 hover:from-blue-600 hover:to-purple-700 text-white px-8 py-3 rounded-full font-semibold transition-all duration-300 transform hover:-translate-y-1 hover:shadow-lg"
              >
                Get In Touch
              </button>
              <button
                onClick={() => {
                  const element = document.getElementById('experience')
                  if (element) element.scrollIntoView({ behavior: 'smooth' })
                }}
                className="border-2 border-blue-400 text-blue-400 hover:bg-blue-400 hover:text-white px-8 py-3 rounded-full font-semibold transition-all duration-300 transform hover:-translate-y-1"
              >
                View My Experience
              </button>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  )
}

export default Testimonials
